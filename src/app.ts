/**
 * app.ts
 * Main application entry point.
 * Wires all services together and manages SPA navigation.
 */

import { StudentService } from './student.js';
import { CourseService } from './course.js';
import { QuizService } from './quiz.js';
import { loadWeather } from './api.js';
import type { QuizResult } from './models/quiz.js';

/** Campus city for weather display */
const CAMPUS_CITY = 'Bangalore';

class App {
  private studentSvc = new StudentService();
  private courseSvc = new CourseService();
  private quizSvc = new QuizService();

  // ────────── Tab & Section elements ──────────
  private tabs = document.querySelectorAll<HTMLElement>('.nav-tab');
  private sections = document.querySelectorAll<HTMLElement>('.section');

  // ────────── Auth section ──────────
  private authSection = document.getElementById('section-auth')!;
  private loginForm = document.getElementById('login-form') as HTMLFormElement;
  private registerForm = document.getElementById('register-form') as HTMLFormElement;
  private showRegisterBtn = document.getElementById('show-register')!;
  private showLoginBtn = document.getElementById('show-login')!;
  private loginError = document.getElementById('login-error')!;
  private registerError = document.getElementById('register-error')!;
  private loginPanel = document.getElementById('login-panel')!;
  private registerPanel = document.getElementById('register-panel')!;

  // ────────── Profile section ──────────
  private profileName = document.getElementById('profile-name')!;
  private profileEmail = document.getElementById('profile-email')!;
  private profileJoined = document.getElementById('profile-joined')!;
  private profileCourseCount = document.getElementById('profile-course-count')!;
  private profileEditName = document.getElementById('edit-name') as HTMLInputElement;
  private profileSaveBtn = document.getElementById('save-profile-btn')!;
  private profileMsg = document.getElementById('profile-msg')!;
  private logoutBtn = document.getElementById('logout-btn')!;

  // ────────── Courses section ──────────
  private coursesGrid = document.getElementById('courses-grid')!;

  // ────────── My Courses section ──────────
  private enrolledList = document.getElementById('enrolled-list')!;

  // ────────── Quiz section ──────────
  private quizContainer = document.getElementById('quiz-container')!;

  // ────────── Weather section ──────────
  private weatherContainer = document.getElementById('weather-container')!;
  private weatherCityInput = document.getElementById('weather-city') as HTMLInputElement;
  private weatherSearchBtn = document.getElementById('weather-search-btn')!;

  // ────────── Nav elements ──────────
  private navBar = document.getElementById('main-nav')!;
  private welcomeName = document.getElementById('welcome-name')!;

  constructor() {
    this.init();
  }

  private init(): void {
    const student = this.studentSvc.getCurrentStudent();
    if (student) {
      this.showApp();
    } else {
      this.showAuthScreen();
    }
    this.bindEvents();
  }

  // ────────────────────────────────────────────
  // Navigation
  // ────────────────────────────────────────────

  private showTab(tabName: string): void {
    this.sections.forEach((s) => s.classList.remove('active'));
    this.tabs.forEach((t) => t.classList.remove('active'));

    const targetSection = document.getElementById(`section-${tabName}`);
    const targetTab = document.querySelector<HTMLElement>(`[data-tab="${tabName}"]`);
    if (targetSection) targetSection.classList.add('active');
    if (targetTab) targetTab.classList.add('active');

    // Lazy-load content when switching tabs
    if (tabName === 'courses') this.renderCourses();
    if (tabName === 'my-courses') this.renderMyCourses();
    if (tabName === 'profile') this.renderProfile();
    if (tabName === 'weather') this.initWeather();
  }

  private showApp(): void {
    const student = this.studentSvc.getCurrentStudent()!;
    this.authSection.style.display = 'none';
    this.navBar.style.display = 'flex';
    this.welcomeName.textContent = student.name.split(' ')[0];
    this.showTab('courses');
  }

  private showAuthScreen(): void {
    this.authSection.style.display = 'flex';
    this.navBar.style.display = 'none';
    this.sections.forEach((s) => s.classList.remove('active'));
  }

  // ────────────────────────────────────────────
  // Event Bindings
  // ────────────────────────────────────────────

  private bindEvents(): void {
    // Tab navigation
    this.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const tabName = tab.dataset['tab']!;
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
      if (city) loadWeather(this.weatherContainer, city);
    });
    this.weatherCityInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const city = this.weatherCityInput.value.trim();
        if (city) loadWeather(this.weatherContainer, city);
      }
    });
  }

  // ────────────────────────────────────────────
  // Auth Handlers
  // ────────────────────────────────────────────

  private handleLogin(): void {
    const email = (document.getElementById('login-email') as HTMLInputElement).value;
    const password = (document.getElementById('login-password') as HTMLInputElement).value;
    this.loginError.textContent = '';
    try {
      this.studentSvc.login({ email, password });
      this.loginForm.reset();
      this.showApp();
    } catch (err) {
      this.loginError.textContent = (err as Error).message;
    }
  }

  private handleRegister(): void {
    const name = (document.getElementById('reg-name') as HTMLInputElement).value;
    const email = (document.getElementById('reg-email') as HTMLInputElement).value;
    const password = (document.getElementById('reg-password') as HTMLInputElement).value;
    this.registerError.textContent = '';
    try {
      const student = this.studentSvc.register({ name, email, password });
      // Auto-login after registration
      this.studentSvc.login({ email: student.email, password });
      this.registerForm.reset();
      this.showApp();
    } catch (err) {
      this.registerError.textContent = (err as Error).message;
    }
  }

  // ────────────────────────────────────────────
  // Courses
  // ────────────────────────────────────────────

  private renderCourses(): void {
    const enrolledIds = this.studentSvc.getEnrolledCourseIds();
    this.courseSvc.renderCourseCards(this.coursesGrid, enrolledIds, (courseId) => {
      this.handleEnroll(courseId);
    });
  }

  private handleEnroll(courseId: string): void {
    try {
      this.studentSvc.enrollCourse(courseId);
      this.renderCourses(); // Re-render to show updated enroll state
      this.showToast('Enrolled successfully! 🎉');
    } catch (err) {
      this.showToast((err as Error).message, 'error');
    }
  }

  // ────────────────────────────────────────────
  // My Courses
  // ────────────────────────────────────────────

  private renderMyCourses(): void {
    const enrolledIds = this.studentSvc.getEnrolledCourseIds();
    const results = this.quizSvc.getAllResults();
    this.courseSvc.renderEnrolledCourses(
      this.enrolledList,
      enrolledIds,
      results,
      (courseId) => this.startQuiz(courseId)
    );
  }

  // ────────────────────────────────────────────
  // Quiz
  // ────────────────────────────────────────────

  private startQuiz(courseId: string): void {
    const course = this.courseSvc.getCourseById(courseId);
    if (!course) return;
    this.showTab('quiz');
    this.quizSvc.renderQuiz(
      this.quizContainer,
      courseId,
      course.name,
      () => this.showTab('my-courses')
    );
  }

  // ────────────────────────────────────────────
  // Profile
  // ────────────────────────────────────────────

  private renderProfile(): void {
    const student = this.studentSvc.getCurrentStudent();
    if (!student) return;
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
      } else {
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

  private handleProfileSave(): void {
    const newName = this.profileEditName.value.trim();
    try {
      const updated = this.studentSvc.updateProfile(newName);
      this.welcomeName.textContent = updated.name.split(' ')[0];
      this.profileMsg.textContent = '✅ Profile updated successfully!';
      this.profileMsg.className = 'profile-msg success';
      this.renderProfile();
    } catch (err) {
      this.profileMsg.textContent = (err as Error).message;
      this.profileMsg.className = 'profile-msg error';
    }
  }

  // ────────────────────────────────────────────
  // Weather
  // ────────────────────────────────────────────

  private initWeather(): void {
    this.weatherCityInput.value = CAMPUS_CITY;
    loadWeather(this.weatherContainer, CAMPUS_CITY);
  }

  // ────────────────────────────────────────────
  // Toast Notifications
  // ────────────────────────────────────────────

  private showToast(message: string, type: 'success' | 'error' = 'success'): void {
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
