/**
 * quiz.ts
 * Manages quiz question banks, rendering, and score calculation.
 */
const QUIZ_RESULTS_KEY = 'scms_quiz_results';
/** Question banks for each course */
const QUIZ_BANK = [
    {
        courseId: 'c001',
        questions: [
            {
                question: 'Which HTML tag is used to link an external CSS file?',
                options: ['<style>', '<css>', '<link>', '<script>'],
                correctIndex: 2,
            },
            {
                question: 'Which CSS property controls text size?',
                options: ['font-weight', 'text-size', 'font-size', 'text-style'],
                correctIndex: 2,
            },
            {
                question: 'What does the "D" in DOM stand for?',
                options: ['Dynamic', 'Document', 'Data', 'Design'],
                correctIndex: 1,
            },
            {
                question: 'Which JavaScript method is used to select an element by its ID?',
                options: ['querySelector()', 'getElementById()', 'getElement()', 'selectById()'],
                correctIndex: 1,
            },
            {
                question: 'Which HTTP method is typically used to send data to a server?',
                options: ['GET', 'DELETE', 'POST', 'PATCH'],
                correctIndex: 2,
            },
        ],
    },
    {
        courseId: 'c002',
        questions: [
            {
                question: 'Which Python library is primarily used for data manipulation?',
                options: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
                correctIndex: 1,
            },
            {
                question: 'What does "pip" stand for in Python?',
                options: [
                    'Python Installer Package',
                    'Pip Installs Packages',
                    'Package Index Python',
                    'Python Import Packages',
                ],
                correctIndex: 1,
            },
            {
                question: 'Which data structure in Python is immutable?',
                options: ['List', 'Dictionary', 'Set', 'Tuple'],
                correctIndex: 3,
            },
            {
                question: 'What function is used to read a CSV file in Pandas?',
                options: ['read_csv()', 'load_csv()', 'import_csv()', 'open_csv()'],
                correctIndex: 0,
            },
            {
                question: 'Which NumPy function creates an array of zeros?',
                options: ['np.empty()', 'np.zeros()', 'np.null()', 'np.blank()'],
                correctIndex: 1,
            },
        ],
    },
    {
        courseId: 'c003',
        questions: [
            {
                question: 'What type of learning uses labeled training data?',
                options: [
                    'Unsupervised Learning',
                    'Reinforcement Learning',
                    'Supervised Learning',
                    'Deep Learning',
                ],
                correctIndex: 2,
            },
            {
                question: 'Which algorithm is commonly used for classification?',
                options: ['K-Means', 'Linear Regression', 'Decision Tree', 'PCA'],
                correctIndex: 2,
            },
            {
                question: 'What does "overfitting" mean in ML?',
                options: [
                    'Model performs well on training but poorly on new data',
                    'Model is too simple for the task',
                    'Model has too few parameters',
                    'Model trains too slowly',
                ],
                correctIndex: 0,
            },
            {
                question: 'Which Python library is most popular for deep learning?',
                options: ['Scikit-learn', 'TensorFlow', 'Pandas', 'SciPy'],
                correctIndex: 1,
            },
            {
                question: 'What is a neural network activation function?',
                options: [
                    'A formula that initializes weights',
                    'A function that introduces non-linearity',
                    'A loss measurement tool',
                    'A gradient descent optimizer',
                ],
                correctIndex: 1,
            },
        ],
    },
    {
        courseId: 'c004',
        questions: [
            {
                question: 'What does UX stand for?',
                options: ['User Experience', 'User Extension', 'Unified Experience', 'User Execution'],
                correctIndex: 0,
            },
            {
                question: 'Which tool is widely used for UI prototyping?',
                options: ['Photoshop', 'Visual Studio', 'Figma', 'Illustrator'],
                correctIndex: 2,
            },
            {
                question: 'What is a wireframe in UI/UX design?',
                options: [
                    'A finished visual design',
                    'A skeletal layout showing structure',
                    'A color palette guide',
                    'A coding framework',
                ],
                correctIndex: 1,
            },
            {
                question: 'Which principle ensures design consistency?',
                options: ['Proximity', 'Contrast', 'Design System', 'Whitespace'],
                correctIndex: 2,
            },
            {
                question: 'What is the primary goal of usability testing?',
                options: [
                    'To write code',
                    'To check server performance',
                    'To evaluate user interaction with a product',
                    'To define brand colors',
                ],
                correctIndex: 2,
            },
        ],
    },
    {
        courseId: 'c005',
        questions: [
            {
                question: 'Which keyword declares a constant in Java?',
                options: ['const', 'final', 'static', 'var'],
                correctIndex: 1,
            },
            {
                question: 'What annotation marks a Spring Boot application entry point?',
                options: [
                    '@Controller',
                    '@Component',
                    '@SpringBootApplication',
                    '@RestController',
                ],
                correctIndex: 2,
            },
            {
                question: 'Which HTTP annotation handles GET requests in Spring?',
                options: ['@PostMapping', '@GetMapping', '@RequestParam', '@PutMapping'],
                correctIndex: 1,
            },
            {
                question: 'What is "encapsulation" in OOP?',
                options: [
                    'Creating multiple classes',
                    'Hiding internal state and requiring all interaction through methods',
                    'Inheriting from a parent class',
                    'Defining interfaces',
                ],
                correctIndex: 1,
            },
            {
                question: 'Which collection type maintains insertion order in Java?',
                options: ['HashSet', 'HashMap', 'TreeMap', 'ArrayList'],
                correctIndex: 3,
            },
        ],
    },
    {
        courseId: 'c006',
        questions: [
            {
                question: 'What does "IaaS" stand for in cloud computing?',
                options: [
                    'Internet as a Service',
                    'Infrastructure as a Service',
                    'Integration as a Service',
                    'Instance as a Service',
                ],
                correctIndex: 1,
            },
            {
                question: 'Which AWS service is used for object storage?',
                options: ['EC2', 'RDS', 'S3', 'Lambda'],
                correctIndex: 2,
            },
            {
                question: 'What is "serverless computing"?',
                options: [
                    'Computing without any servers',
                    'Running containers on bare metal',
                    'Executing code without managing server infrastructure',
                    'A type of virtual machine',
                ],
                correctIndex: 2,
            },
            {
                question: 'Which AWS service runs code in response to events without managing servers?',
                options: ['EC2', 'ECS', 'Lambda', 'Elastic Beanstalk'],
                correctIndex: 2,
            },
            {
                question: 'What does CI/CD stand for?',
                options: [
                    'Cloud Integration / Cloud Delivery',
                    'Continuous Integration / Continuous Delivery',
                    'Code Integration / Code Deployment',
                    'Central Integration / Central Deployment',
                ],
                correctIndex: 1,
            },
        ],
    },
];
export class QuizService {
    constructor() {
        this.currentCourseId = null;
        this.userAnswers = [];
    }
    /** Get quiz for a specific course */
    getQuiz(courseId) {
        return QUIZ_BANK.find((q) => q.courseId === courseId);
    }
    /** Render quiz questions into a container element */
    renderQuiz(container, courseId, courseName, onSubmit) {
        const quiz = this.getQuiz(courseId);
        if (!quiz) {
            container.innerHTML = '<p class="error-msg">No quiz found for this course.</p>';
            return;
        }
        this.currentCourseId = courseId;
        this.userAnswers = new Array(quiz.questions.length).fill(-1);
        container.innerHTML = `
      <div class="quiz-header">
        <h2>📝 ${courseName} Quiz</h2>
        <p class="quiz-sub">${quiz.questions.length} questions &nbsp;|&nbsp; Select the best answer</p>
      </div>
      <div class="quiz-questions" id="quiz-questions-list"></div>
      <button id="quiz-submit-btn" class="btn-primary" disabled>Submit Quiz</button>
    `;
        const qList = container.querySelector('#quiz-questions-list');
        quiz.questions.forEach((q, qIdx) => {
            const qDiv = document.createElement('div');
            qDiv.className = 'quiz-question';
            qDiv.innerHTML = `
        <p class="q-text"><span class="q-num">Q${qIdx + 1}.</span> ${q.question}</p>
        <div class="q-options">
          ${q.options
                .map((opt, oIdx) => `
            <label class="q-option" for="q${qIdx}_o${oIdx}">
              <input type="radio" name="q${qIdx}" id="q${qIdx}_o${oIdx}" value="${oIdx}" />
              <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
              ${opt}
            </label>`)
                .join('')}
        </div>
      `;
            qList.appendChild(qDiv);
            // Listen for option selection
            qDiv.querySelectorAll(`input[name="q${qIdx}"]`).forEach((input) => {
                input.addEventListener('change', (e) => {
                    this.userAnswers[qIdx] = parseInt(e.target.value);
                    this.checkAllAnswered(quiz.questions.length, container);
                });
            });
        });
        const submitBtn = container.querySelector('#quiz-submit-btn');
        submitBtn.addEventListener('click', () => {
            const result = this.calculateResult(courseId, courseName, quiz);
            this.saveResult(result);
            this.renderResult(container, result, onSubmit);
        });
    }
    /** Enable submit button once all questions answered */
    checkAllAnswered(total, container) {
        const allAnswered = this.userAnswers.every((a) => a !== -1);
        const btn = container.querySelector('#quiz-submit-btn');
        if (btn)
            btn.disabled = !allAnswered;
    }
    /** Calculate quiz result */
    calculateResult(courseId, courseName, quiz) {
        let score = 0;
        quiz.questions.forEach((q, idx) => {
            if (this.userAnswers[idx] === q.correctIndex)
                score++;
        });
        const total = quiz.questions.length;
        const percentage = Math.round((score / total) * 100);
        return {
            courseId,
            courseName,
            score,
            total,
            percentage,
            date: new Date().toLocaleString(),
            passed: percentage >= 60,
        };
    }
    /** Persist quiz result to localStorage */
    saveResult(result) {
        const all = this.getAllResults();
        all[result.courseId] = { score: result.score, total: result.total };
        localStorage.setItem(QUIZ_RESULTS_KEY, JSON.stringify(all));
    }
    /** Get all stored quiz results */
    getAllResults() {
        const raw = localStorage.getItem(QUIZ_RESULTS_KEY);
        return raw ? JSON.parse(raw) : {};
    }
    /** Render result screen */
    renderResult(container, result, onSubmit) {
        const emoji = result.percentage >= 80 ? '🎉' : result.percentage >= 60 ? '👍' : '😢';
        container.innerHTML = `
      <div class="quiz-result ${result.passed ? 'pass' : 'fail'}">
        <div class="result-emoji">${emoji}</div>
        <h2>${result.passed ? 'Congratulations!' : 'Keep Practicing!'}</h2>
        <p class="result-course">${result.courseName}</p>
        <div class="result-score-ring">
          <span class="score-num">${result.percentage}%</span>
          <span class="score-label">Score</span>
        </div>
        <div class="result-detail">
          <span>✔ Correct: <strong>${result.score}</strong></span>
          <span>✘ Incorrect: <strong>${result.total - result.score}</strong></span>
          <span>📋 Total: <strong>${result.total}</strong></span>
        </div>
        <p class="result-status ${result.passed ? 'pass' : 'fail'}">
          ${result.passed ? '✅ PASSED' : '❌ FAILED (60% required to pass)'}
        </p>
        <button id="back-to-courses" class="btn-primary">Back to My Courses</button>
      </div>
    `;
        onSubmit(result);
        const backBtn = container.querySelector('#back-to-courses');
        backBtn.addEventListener('click', () => onSubmit(result));
    }
}
//# sourceMappingURL=quiz.js.map