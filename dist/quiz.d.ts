/**
 * quiz.ts
 * Manages quiz question banks, rendering, and score calculation.
 */
import type { CourseQuiz, QuizResult } from './models/quiz.js';
export declare class QuizService {
    private currentCourseId;
    private userAnswers;
    /** Get quiz for a specific course */
    getQuiz(courseId: string): CourseQuiz | undefined;
    /** Render quiz questions into a container element */
    renderQuiz(container: HTMLElement, courseId: string, courseName: string, onSubmit: (result: QuizResult) => void): void;
    /** Enable submit button once all questions answered */
    private checkAllAnswered;
    /** Calculate quiz result */
    private calculateResult;
    /** Persist quiz result to localStorage */
    private saveResult;
    /** Get all stored quiz results */
    getAllResults(): Record<string, {
        score: number;
        total: number;
    }>;
    /** Render result screen */
    private renderResult;
}
