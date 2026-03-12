/**
 * student.ts
 * Handles student registration, authentication, and profile management.
 * Uses localStorage for persistence.
 */
const STUDENTS_KEY = 'scms_students';
const SESSION_KEY = 'scms_current_student';
/**
 * Simple hash function for passwords (demonstration purposes).
 * In production, use bcrypt or similar.
 */
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(16);
}
/** Generates a unique ID */
function generateId() {
    return 'stu_' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}
export class StudentService {
    /** Retrieve all stored students from localStorage */
    getStudents() {
        const raw = localStorage.getItem(STUDENTS_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    /** Persist students array to localStorage */
    saveStudents(students) {
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    }
    /**
     * Register a new student.
     * @throws Error if email already exists or fields are invalid.
     */
    register(data) {
        if (!data.name.trim() || !data.email.trim() || !data.password.trim()) {
            throw new Error('All fields are required.');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            throw new Error('Invalid email address.');
        }
        if (data.password.length < 6) {
            throw new Error('Password must be at least 6 characters.');
        }
        const students = this.getStudents();
        if (students.find((s) => s.email.toLowerCase() === data.email.toLowerCase())) {
            throw new Error('An account with this email already exists.');
        }
        const newStudent = {
            id: generateId(),
            name: data.name.trim(),
            email: data.email.toLowerCase().trim(),
            passwordHash: simpleHash(data.password),
            enrolledCourseIds: [],
            joinedDate: new Date().toISOString(),
        };
        students.push(newStudent);
        this.saveStudents(students);
        return newStudent;
    }
    /**
     * Authenticate an existing student.
     * @throws Error on invalid credentials.
     */
    login(credentials) {
        const students = this.getStudents();
        const student = students.find((s) => s.email.toLowerCase() === credentials.email.toLowerCase());
        if (!student || student.passwordHash !== simpleHash(credentials.password)) {
            throw new Error('Invalid email or password.');
        }
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(student));
        return student;
    }
    /** Log out the current student */
    logout() {
        sessionStorage.removeItem(SESSION_KEY);
    }
    /** Get the currently logged-in student, or null */
    getCurrentStudent() {
        const raw = sessionStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    }
    /** Refresh session from storage (after profile updates) */
    refreshSession(student) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(student));
    }
    /** Enroll current student in a course */
    enrollCourse(courseId) {
        const current = this.getCurrentStudent();
        if (!current)
            throw new Error('Please log in first.');
        const students = this.getStudents();
        const idx = students.findIndex((s) => s.id === current.id);
        if (idx === -1)
            throw new Error('Student not found.');
        if (!students[idx].enrolledCourseIds.includes(courseId)) {
            students[idx].enrolledCourseIds.push(courseId);
            this.saveStudents(students);
            this.refreshSession(students[idx]);
        }
    }
    /** Get enrolled course IDs for current student */
    getEnrolledCourseIds() {
        return this.getCurrentStudent()?.enrolledCourseIds ?? [];
    }
    /** Update profile name (and optionally avatar) */
    updateProfile(name, avatar) {
        if (!name.trim())
            throw new Error('Name cannot be empty.');
        const current = this.getCurrentStudent();
        if (!current)
            throw new Error('Not logged in.');
        const students = this.getStudents();
        const idx = students.findIndex((s) => s.id === current.id);
        students[idx].name = name.trim();
        if (avatar)
            students[idx].avatar = avatar;
        this.saveStudents(students);
        this.refreshSession(students[idx]);
        return students[idx];
    }
}
//# sourceMappingURL=student.js.map