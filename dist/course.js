/**
 * course.ts
 * Manages the course catalog and enrollment UI rendering.
 */
/** Pre-defined course catalog */
const COURSE_CATALOG = [
    {
        id: 'c001',
        name: 'Full-Stack Web Development',
        instructor: 'Dr. Sarah Mitchell',
        description: 'Master HTML, CSS, JavaScript, React, Node.js and databases to build complete web applications from scratch.',
        category: 'Web Development',
        duration: '12 weeks',
        level: 'Intermediate',
        icon: '🌐',
    },
    {
        id: 'c002',
        name: 'Python for Data Science',
        instructor: 'Prof. Alan Chen',
        description: 'Learn Python fundamentals, NumPy, Pandas, Matplotlib, and machine learning basics with Scikit-Learn.',
        category: 'Data Science',
        duration: '10 weeks',
        level: 'Beginner',
        icon: '🐍',
    },
    {
        id: 'c003',
        name: 'Machine Learning & AI',
        instructor: 'Dr. Priya Sharma',
        description: 'Deep dive into supervised/unsupervised learning, neural networks, and building real-world AI models.',
        category: 'Artificial Intelligence',
        duration: '14 weeks',
        level: 'Advanced',
        icon: '🤖',
    },
    {
        id: 'c004',
        name: 'UI/UX Design Principles',
        instructor: 'Ms. Elena Rodriguez',
        description: 'Understand user research, wireframing, prototyping, Figma and design systems for modern interfaces.',
        category: 'Design',
        duration: '8 weeks',
        level: 'Beginner',
        icon: '🎨',
    },
    {
        id: 'c005',
        name: 'Java & Spring Boot',
        instructor: 'Prof. James Okafor',
        description: 'Build enterprise-grade applications using Java OOP principles and the Spring Boot framework with REST APIs.',
        category: 'Backend Development',
        duration: '12 weeks',
        level: 'Intermediate',
        icon: '☕',
    },
    {
        id: 'c006',
        name: 'Cloud Computing & AWS',
        instructor: 'Mr. Kevin Park',
        description: 'Explore cloud concepts, AWS services (EC2, S3, Lambda), DevOps pipelines, and deployment best practices.',
        category: 'Cloud & DevOps',
        duration: '10 weeks',
        level: 'Advanced',
        icon: '☁️',
    },
];
export class CourseService {
    /** Return all available courses */
    getAllCourses() {
        return COURSE_CATALOG;
    }
    /** Find a course by ID */
    getCourseById(id) {
        return COURSE_CATALOG.find((c) => c.id === id);
    }
    /** Render course cards into the given container element */
    renderCourseCards(container, enrolledIds, onEnroll) {
        container.innerHTML = '';
        COURSE_CATALOG.forEach((course) => {
            const isEnrolled = enrolledIds.includes(course.id);
            const card = document.createElement('div');
            card.className = 'course-card';
            card.innerHTML = `
        <div class="course-icon">${course.icon}</div>
        <div class="course-badge level-${course.level.toLowerCase()}">${course.level}</div>
        <h3 class="course-title">${course.name}</h3>
        <p class="course-instructor">👤 ${course.instructor}</p>
        <p class="course-desc">${course.description}</p>
        <div class="course-meta">
          <span class="meta-tag">📁 ${course.category}</span>
          <span class="meta-tag">⏱ ${course.duration}</span>
        </div>
        <button
          class="btn-enroll ${isEnrolled ? 'enrolled' : ''}"
          data-course-id="${course.id}"
          ${isEnrolled ? 'disabled' : ''}
        >
          ${isEnrolled ? '✅ Enrolled' : '+ Enroll Now'}
        </button>
      `;
            if (!isEnrolled) {
                const btn = card.querySelector('.btn-enroll');
                btn.addEventListener('click', () => onEnroll(course.id));
            }
            container.appendChild(card);
        });
    }
    /** Render enrolled course list for My Courses tab */
    renderEnrolledCourses(container, enrolledIds, quizResults, onTakeQuiz) {
        container.innerHTML = '';
        if (enrolledIds.length === 0) {
            container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📚</div>
          <h3>No courses enrolled yet</h3>
          <p>Head to the Courses tab to find something you love!</p>
        </div>`;
            return;
        }
        enrolledIds.forEach((id) => {
            const course = this.getCourseById(id);
            if (!course)
                return;
            const result = quizResults[id];
            const card = document.createElement('div');
            card.className = 'enrolled-card';
            card.innerHTML = `
        <div class="enrolled-icon">${course.icon}</div>
        <div class="enrolled-info">
          <h3>${course.name}</h3>
          <p>👤 ${course.instructor} &nbsp;|&nbsp; ⏱ ${course.duration}</p>
          ${result
                ? `<div class="quiz-score ${result.score / result.total >= 0.6 ? 'pass' : 'fail'}">
                  Quiz: ${result.score}/${result.total} (${Math.round((result.score / result.total) * 100)}%)
                 </div>`
                : '<div class="quiz-score pending">Quiz not attempted</div>'}
        </div>
        <button class="btn-quiz" data-course-id="${course.id}">
          ${result ? '🔄 Retry Quiz' : '📝 Take Quiz'}
        </button>
      `;
            const btn = card.querySelector('.btn-quiz');
            btn.addEventListener('click', () => onTakeQuiz(course.id));
            container.appendChild(card);
        });
    }
}
//# sourceMappingURL=course.js.map