/**
 * student.ts
 * Handles student registration, authentication, and profile management.
 * Uses localStorage for persistence.
 */
import type { Student, LoginCredentials, RegisterData } from './models/student.js';
export declare class StudentService {
    /** Retrieve all stored students from localStorage */
    private getStudents;
    /** Persist students array to localStorage */
    private saveStudents;
    /**
     * Register a new student.
     * @throws Error if email already exists or fields are invalid.
     */
    register(data: RegisterData): Student;
    /**
     * Authenticate an existing student.
     * @throws Error on invalid credentials.
     */
    login(credentials: LoginCredentials): Student;
    /** Log out the current student */
    logout(): void;
    /** Get the currently logged-in student, or null */
    getCurrentStudent(): Student | null;
    /** Refresh session from storage (after profile updates) */
    private refreshSession;
    /** Enroll current student in a course */
    enrollCourse(courseId: string): void;
    /** Get enrolled course IDs for current student */
    getEnrolledCourseIds(): string[];
    /** Update profile name (and optionally avatar) */
    updateProfile(name: string, avatar?: string): Student;
}
