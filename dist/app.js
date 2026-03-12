/**
 * app.ts
 * Main application entry point.
 * Wires all services together and manages SPA navigation.
 */
import { StudentService } from './student.js';
import { CourseService } from './course.js';
import { QuizService } from './quiz.js';
import { loadWeather } from './api.js';
/** Campus city for weather display */
const CAMPUS_CITY = 'Bangalore';
class App {
    constructor() {
        this.studentSvc = new StudentService();
        this.courseSvc = new CourseService();
        this.quizSvc = new QuizService();
        // ────────── Tab & Section elements ──────────
        this.tabs = document.querySelectorAll('.nav-tab');
        this.sections = document.querySelectorAll('.section');
        // ────────── Auth section ──────────
        this.authSection = document.getElementById('section-auth');
        this.loginForm = document.getElementById('login-form');
        this.registerForm = document.getElementById('register-form');
        this.showRegisterBtn = document.getElementById('show-register');
        this.showLoginBtn = document.getElementById('show-login');
        this.loginError = document.getElementById('login-error');
        this.registerError = document.getElementById('register-error');
        this.loginPanel = document.getElementById('login-panel');
        this.registerPanel = document.getElementById('register-panel');
        // ────────── Profile section ──────────
        this.profileName = document.getElementById('profile-name');
        this.profileEmail = document.getElementById('profile-email');
        this.profileJoined = document.getElementById('profile-joined');
        this.profileCourseCount = document.getElementById('profile-course-count');
        this.profileEditName = document.getElementById('edit-name');
        this.profileSaveBtn = document.getElementById('save-profile-btn');
        this.profileMsg = document.getElementById('profile-msg');
        this.logoutBtn = document.getElementById('logout-btn');
        // ────────── Courses section ──────────
        this.coursesGrid = document.getElementById('courses-grid');
        // ────────── My Courses section ──────────
        this.enrolledList = document.getElementById('enrolled-list');
        // ────────── Quiz section ──────────
        this.quizContainer = document.getElementById('quiz-container');
        // ────────── Weather section ──────────
        this.weatherContainer = document.getElementById('weather-container');
        this.weatherCityInput = document.getElementById('weather-city');
        this.weatherSearchBtn = document.getElementById('weather-search-btn');
        // ────────── Nav elements ──────────
        this.navBar = document.getElementById('main-nav');
        this.welcomeName = document.getElementById('welcome-name');
        this.init();
    }
    init() {
        const student = this.studentSvc.getCurrentStudent();
        if (student) {
            this.showApp();
        }
        else {
            this.showAuthScreen();
        }
        this.bindEvents();
    }
    // ────────────────────────────────────────────
    // Navigation
    // ────────────────────────────────────────────
    showTab(tabName) {
        this.sections.forEach((s) => s.classList.remove('active'));
        this.tabs.forEach((t) => t.classList.remove('active'));
        const targetSection = document.getElementById(`section-${tabName}`);
        const targetTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (targetSection)
            targetSection.classList.add('active');
        if (targetTab)
            targetTab.classList.add('active');
        // Lazy-load content when switching tabs
        if (tabName === 'courses')
            this.renderCourses();
        if (tabName === 'my-courses')
            this.renderMyCourses();
        if (tabName === 'profile')
            this.renderProfile();
        if (tabName === 'weather')
            this.initWeather();
    }
    showApp() {
        const student = this.studentSvc.getCurrentStudent();
        this.authSection.style.display = 'none';
        this.navBar.style.display = 'flex';
        this.welcomeName.textContent = student.name.split(' ')[0];
        this.showTab('courses');
    }
    showAuthScreen() {
        this.authSection.style.display = 'flex';
        this.navBar.style.display = 'none';
        this.sections.forEach((s) => s.classList.remove('active'));
    }
    // ────────────────────────────────────────────
    // Event Bindings
    // ────────────────────────────────────────────
    bindEvents() {
        // Tab navigation
        this.tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset['tab'];
                this.showTab(tabName);
            });
        });
        // Auth panel switching
        this.showRegisterBtn.addEventListener('click', () => {
            this.loginPanel.style.display = 'none';
            this.registerPanel.style.display = 'block';
        });
        this.showLoginBtn.addEventListener('click', () => {
            this.registerPanel.style.display = 'none';
            this.loginPanel.style.display = 'block';
        });
        // Login form
        this.loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        // Register form
        this.registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });
        // Profile save
        this.profileSaveBtn.addEventListener('click', () => this.handleProfileSave());
        // Logout
        this.logoutBtn.addEventListener('click', () => {
            this.studentSvc.logout();
            this.showAuthScreen();
        });
        // Weather search
        this.weatherSearchBtn.addEventListener('click', () => {
            const city = this.weatherCityInput.value.trim();
            if (city)
                loadWeather(this.weatherContainer, city);
        });
        this.weatherCityInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const city = this.weatherCityInput.value.trim();
                if (city)
                    loadWeather(this.weatherContainer, city);
            }
        });
    }
    // ────────────────────────────────────────────
    // Auth Handlers
    // ────────────────────────────────────────────
    handleLogin() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        this.loginError.textContent = '';
        try {
            this.studentSvc.login({ email, password });
            this.loginForm.reset();
            this.showApp();
        }
        catch (err) {
            this.loginError.textContent = err.message;
        }
    }
    handleRegister() {
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        this.registerError.textContent = '';
        try {
            const student = this.studentSvc.register({ name, email, password });
            // Auto-login after registration
            this.studentSvc.login({ email: student.email, password });
            this.registerForm.reset();
            this.showApp();
        }
        catch (err) {
            this.registerError.textContent = err.message;
        }
    }
    // ────────────────────────────────────────────
    // Courses
    // ────────────────────────────────────────────
    renderCourses() {
        const enrolledIds = this.studentSvc.getEnrolledCourseIds();
        this.courseSvc.renderCourseCards(this.coursesGrid, enrolledIds, (courseId) => {
            this.handleEnroll(courseId);
        });
    }
    handleEnroll(courseId) {
        try {
            this.studentSvc.enrollCourse(courseId);
            this.renderCourses(); // Re-render to show updated enroll state
            this.showToast('Enrolled successfully! 🎉');
        }
        catch (err) {
            this.showToast(err.message, 'error');
        }
    }
    // ────────────────────────────────────────────
    // My Courses
    // ────────────────────────────────────────────
    renderMyCourses() {
        const enrolledIds = this.studentSvc.getEnrolledCourseIds();
        const results = this.quizSvc.getAllResults();
        this.courseSvc.renderEnrolledCourses(this.enrolledList, enrolledIds, results, (courseId) => this.startQuiz(courseId));
    }
    // ────────────────────────────────────────────
    // Quiz
    // ────────────────────────────────────────────
    startQuiz(courseId) {
        const course = this.courseSvc.getCourseById(courseId);
        if (!course)
            return;
        this.showTab('quiz');
        this.quizSvc.renderQuiz(this.quizContainer, courseId, course.name, () => this.showTab('my-courses'));
    }
    // ────────────────────────────────────────────
    // Profile
    // ────────────────────────────────────────────
    renderProfile() {
        const student = this.studentSvc.getCurrentStudent();
        if (!student)
            return;
        this.profileName.textContent = student.name;
        this.profileEmail.textContent = student.email;
        this.profileJoined.textContent = new Date(student.joinedDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        this.profileCourseCount.textContent = String(student.enrolledCourseIds.length);
        this.profileEditName.value = student.name;
        this.profileMsg.textContent = '';
        // Render enrolled course list in profile
        const profileCoursesEl = document.getElementById('profile-courses-list');
        if (profileCoursesEl) {
            if (student.enrolledCourseIds.length === 0) {
                profileCoursesEl.innerHTML = '<p class="empty-notice">No courses enrolled yet.</p>';
            }
            else {
                profileCoursesEl.innerHTML = student.enrolledCourseIds
                    .map((id) => {
                    const c = this.courseSvc.getCourseById(id);
                    return c
                        ? `<div class="profile-course-chip">${c.icon} ${c.name}</div>`
                        : '';
                })
                    .join('');
            }
        }
    }
    handleProfileSave() {
        const newName = this.profileEditName.value.trim();
        try {
            const updated = this.studentSvc.updateProfile(newName);
            this.welcomeName.textContent = updated.name.split(' ')[0];
            this.profileMsg.textContent = '✅ Profile updated successfully!';
            this.profileMsg.className = 'profile-msg success';
            this.renderProfile();
        }
        catch (err) {
            this.profileMsg.textContent = err.message;
            this.profileMsg.className = 'profile-msg error';
        }
    }
    // ────────────────────────────────────────────
    // Weather
    // ────────────────────────────────────────────
    initWeather() {
        this.weatherCityInput.value = CAMPUS_CITY;
        loadWeather(this.weatherContainer, CAMPUS_CITY);
    }
    // ────────────────────────────────────────────
    // Toast Notifications
    // ────────────────────────────────────────────
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
}
// Boot the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => new App());
//# sourceMappingURL=app.js.map