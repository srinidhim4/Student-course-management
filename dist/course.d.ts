/**
 * course.ts
 * Manages the course catalog and enrollment UI rendering.
 */
import type { Course } from './models/course.js';
export declare class CourseService {
    /** Return all available courses */
    getAllCourses(): Course[];
    /** Find a course by ID */
    getCourseById(id: string): Course | undefined;
    /** Render course cards into the given container element */
    renderCourseCards(container: HTMLElement, enrolledIds: string[], onEnroll: (courseId: string) => void): void;
    /** Render enrolled course list for My Courses tab */
    renderEnrolledCourses(container: HTMLElement, enrolledIds: string[], quizResults: Record<string, {
        score: number;
        total: number;
    }>, onTakeQuiz: (courseId: string) => void): void;
}
