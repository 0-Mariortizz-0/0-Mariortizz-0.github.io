/**
 * Single source of truth for the whole website (EN + UA).
 *
 * Workflow: edit this file -> run `node scripts/build.js` -> commit the generated
 * index.html, ua/index.html, 404.html, sitemap.xml and robots.txt.
 *
 * Localized values use { en: '...', uk: '...' }; plain strings are used for both languages.
 *
 * EDUCATION ITEM SHAPES
 *  - degree:         { id, type: 'degree', category: 'degrees', date: '2026 - 2030',
 *                      title: {en, uk}, specialty: {en, uk}, issuer: {en, uk} }
 *  - course:         { id, type: 'course', category, date: 'MM.YYYY', title, issuer, verifyUrl,
 *                      skills: ['3-5 English skills'] }
 *  - specialization: { id, type: 'specialization', category, date: 'MM.YYYY', title, issuer, verifyUrl,
 *                      courses: [ { id, title, date, issuer, verifyUrl, skills: [...] } ] }
 * Valid categories: 'degrees' | 'software-development' | 'artificial-intelligence' | 'cybersecurity'.
 * Courses/specializations are sorted newest -> oldest automatically by build.js (degrees stay first).
 */
module.exports = {
    site: {
        domain: 'https://yehor-chornomorets.dev',
        startYear: 2026,
        lastmod: '2026-12-25',
        email: 'yehor.personal.work@gmail.com',
        cv: { path: 'assets/cv/Yehor_Chornomorets_CV.pdf', downloadName: 'Yehor_Chornomorets_CV.pdf' },
        github: { url: 'https://github.com/0-Mariortizz-0', label: 'github.com/0-Mariortizz-0' },
        linkedin: { url: 'https://www.linkedin.com/in/yco/', label: 'linkedin.com/in/yco' },
        ogImage: 'assets/img/og-image.png',
        favicon: 'assets/img/favicon.svg'
    },

    locales: {
        en: {
            lang: 'en',
            ogLocale: 'en_US',
            title: 'Yehor Chornomorets | Technical Lead & Senior Game Developer (C# | Unity)',
            description: 'Personal portfolio and interactive CV of Yehor Chornomorets, Technical Lead & Senior Game Developer (C# | Unity) at Spirehold IDM and Co-founder at Avexo Code.',
            ogImageAlt: 'Yehor Chornomorets - Technical Lead & Senior Game Developer (C# | Unity)',
            ui: {
                skip: 'Skip to main content',
                home: 'Go to homepage',
                navLabel: 'Main navigation',
                menuOpen: 'Open menu',
                menuClose: 'Close menu',
                langEn: 'English version',
                langUk: 'Українська версія',
                nav: {
                    about: 'About',
                    experience: 'Experience',
                    skills: 'Tech Stack & Skills',
                    portfolio: 'Portfolio',
                    certificates: 'Degrees & Certificates',
                    contact: 'Contact'
                },
                headings: {
                    experience: 'Professional Experience',
                    skills: 'Tech Stack & Skills',
                    portfolio: 'My Projects',
                    certificates: 'Degrees & Certificates',
                    contact: 'Contact'
                },
                viewDetails: 'View Details',
                footerRights: 'All rights reserved.',
                emailAria: 'Send an email',
                githubAria: 'Visit GitHub profile',
                linkedinAria: 'Visit LinkedIn profile',
                noscript: 'Certificates are loaded with JavaScript. Please enable it or view my credentials on LinkedIn.',
                noscriptLink: 'Open LinkedIn'
            },
            hero: {
                name: 'Yehor Chornomorets',
                subtitleLines: ['Technical Lead & Senior Game Developer (C# | Unity)', 'Co-founder at Avexo Code'],
                description: 'Specializing in C# & Unity Engine architecture and scalable backend development. As a Technical Lead, my priority is establishing strict engineering standards and driving teams to deliver maintainable, production-ready code.',
                viewPortfolio: 'View Portfolio',
                downloadCv: 'Download CV',
                contactMe: 'Contact Me'
            },
            experience: [
                {
                    title: 'Technical Lead & Senior Game Developer',
                    company: 'Spirehold IDM',
                    date: '25.04.2024 - Present',
                    bullets: [
                        'Own core game architecture in C# and Unity, keeping gameplay systems modular and straightforward to evolve.',
                        'Guide the engineering team through practical coding standards and structured code reviews to keep the codebase clean and maintainable.',
                        'Profile and eliminate critical runtime bottlenecks across target platforms to maintain stable frame pacing and responsiveness.'
                    ]
                },
                {
                    title: 'Co-founder',
                    company: 'Avexo Code',
                    date: '01.01.2027 - Present',
                    bullets: [
                        'Co-founded the agency and lead its technical direction alongside business strategy.',
                        'Design core business logic and end-to-end architecture for client web platforms, taking projects from technical specification to production.',
                        'Build fast, resilient backend architectures for automated chatbots handling responsive client workflows.'
                    ]
                }
            ],
            projects: {
                bfg: 'A 2D grand strategy game built in Unity Engine where you lead a civilization from primitive tribes to modern times.',
                avexo: 'An agency specializing in the development of comprehensive web services, including high-performance websites, automated chatbots, and custom business solutions.',
                site: { title: 'Personal Portfolio Website', description: 'A fast, minimalist bilingual static portfolio built with pure semantic HTML5, CSS3, and vanilla JavaScript.' }
            },
            contact: {
                lead: 'Have a project, role, or architecture challenge in mind? Reach out directly.',
                emailLabel: 'Email',
                copy: 'Copy',
                copied: 'Copied!',
                copyAria: 'Copy email address',
                write: 'Write an email',
                open: 'Open profile'
            },
            education: {
                filters: { all: 'All', degrees: 'Degrees', 'software-development': 'Software Development', 'artificial-intelligence': 'Artificial Intelligence', cybersecurity: 'Cybersecurity' },
                types: { degree: 'Degree', course: 'Course', specialization: 'Specialization' },
                verify: 'Verify',
                skillsToggle: 'Skills',
                skillsHeading: 'Key Skills',
                emptyCategory: 'Certificates in this category are coming soon.',
                coursesCount: ['course', 'courses'],
                toggleCoursesAria: ['Show specialization courses', 'Hide specialization courses'],
                toggleSkillsAria: ['Show acquired skills', 'Hide acquired skills']
            },
            notFound: { title: '404 | Yehor Chornomorets', heading: 'Page not found', text: 'The page you are looking for does not exist or has been moved.', goEn: 'English version', goUk: 'Українська версія' }
        },
        uk: {
            lang: 'uk',
            ogLocale: 'uk_UA',
            title: 'Єгор Чорноморець | Technical Lead & Senior Game Developer (C# | Unity)',
            description: 'Особисте портфоліо та інтерактивне резюме Єгора Чорноморця, Technical Lead & Senior Game Developer (C# | Unity) у Spirehold IDM та Co-founder Avexo Code.',
            ogImageAlt: 'Єгор Чорноморець - Technical Lead & Senior Game Developer (C# | Unity)',
            ui: {
                skip: 'Перейти до основного вмісту',
                home: 'На головну',
                navLabel: 'Головна навігація',
                menuOpen: 'Відкрити меню',
                menuClose: 'Закрити меню',
                langEn: 'English version',
                langUk: 'Українська версія',
                nav: {
                    about: 'Про мене',
                    experience: 'Досвід',
                    skills: 'Навички та Стек',
                    portfolio: 'Портфоліо',
                    certificates: 'Освіта та Сертифікати',
                    contact: 'Контакти'
                },
                headings: {
                    experience: 'Професійний досвід',
                    skills: 'Навички та Стек',
                    portfolio: 'Мої проєкти',
                    certificates: 'Освіта та Сертифікати',
                    contact: 'Контакти'
                },
                viewDetails: 'Детальніше',
                footerRights: 'Всі права захищені.',
                emailAria: 'Надіслати email',
                githubAria: 'Відвідати профіль GitHub',
                linkedinAria: 'Відвідати профіль LinkedIn',
                noscript: 'Сертифікати завантажуються через JavaScript. Увімкніть його або перегляньте мої досягнення на LinkedIn.',
                noscriptLink: 'Відкрити LinkedIn'
            },
            hero: {
                name: 'Єгор Чорноморець',
                subtitleLines: ['Technical Lead & Senior Game Developer (C# | Unity)', 'Co-founder Avexo Code'],
                description: 'Спеціалізуюся на архітектурі C# & Unity Engine та розробці масштабованих бекенд-рішень. Як Technical Lead, своїм пріоритетом вважаю впровадження суворих інженерних стандартів та управління командою для випуску надійних, готових до продакшену продуктів.',
                viewPortfolio: 'Дивитись Портфоліо',
                downloadCv: 'Завантажити CV',
                contactMe: "Зв'язатися"
            },
            experience: [
                {
                    title: 'Technical Lead & Senior Game Developer',
                    company: 'Spirehold IDM',
                    date: '25.04.2024 - Теперішній час',
                    bullets: [
                        'Відповідаю за ключову ігрову архітектуру на C# та Unity: проєктую модульні системи, які легко розвивати й підтримувати.',
                        'Очолюю команду розробників, вибудувавши практичні стандарти коду та системний процес Code Review.',
                        'Профілюю та усуваю критичні вузькі місця продуктивності, забезпечуючи стабільну роботу гри на цільових платформах.'
                    ]
                },
                {
                    title: 'Co-founder',
                    company: 'Avexo Code',
                    date: '01.01.2027 - Теперішній час',
                    bullets: [
                        'Співзаснував агенцію та очолив її технічний напрямок, поєднуючи інженерне бачення зі стратегією розвитку бізнесу.',
                        'Проєктую складну бізнес-логіку та архітектуру клієнтських вебрішень — від технічної специфікації до продакшену.',
                        'Розробляю швидкий і надійний бекенд для автоматизованих чат-ботів із мінімальними затримками у взаємодії з клієнтами.'
                    ]
                }
            ],
            projects: {
                bfg: '2D глобальна стратегія, створена на рушії Unity, де ви самостійно ведете цивілізацію від первісних племен до сучасності.',
                avexo: 'Агенція, що спеціалізується на розробці комплексних вебсервісів, включаючи високопродуктивні вебсайти, автоматизовані чат-боти та кастомні бізнес-рішення.',
                site: { title: 'Особистий сайт-портфоліо', description: 'Швидкий, мінімалістичний двомовний статичний сайт-портфоліо, створений на чистому семантичному HTML5, CSS3 та нативному JavaScript.' }
            },
            contact: {
                lead: 'Маєте проєкт, пропозицію чи архітектурний виклик? Пишіть напряму.',
                emailLabel: 'Email',
                copy: 'Копіювати',
                copied: 'Скопійовано!',
                copyAria: 'Скопіювати адресу email',
                write: 'Написати листа',
                open: 'Відкрити профіль'
            },
            education: {
                filters: { all: 'Все', degrees: 'Дипломи', 'software-development': 'Software Development', 'artificial-intelligence': 'Artificial Intelligence', cybersecurity: 'Cybersecurity' },
                types: { degree: 'Освіта', course: 'Курс', specialization: 'Спеціалізація' },
                verify: 'Перевірити',
                skillsToggle: 'Навички',
                skillsHeading: 'Здобуті навички',
                emptyCategory: "Сертифікати в цій категорії з'являться незабаром.",
                coursesCount: 'uk-plural',
                toggleCoursesAria: ['Показати курси спеціалізації', 'Сховати курси спеціалізації'],
                toggleSkillsAria: ['Показати здобуті навички', 'Сховати здобуті навички']
            },
            notFound: { title: '404 | Єгор Чорноморець', heading: 'Сторінку не знайдено', text: 'Сторінки, яку ви шукаєте, не існує або її було переміщено.', goEn: 'English version', goUk: 'Українська версія' }
        }
    },

    skills: [
        { title: 'Languages & Core', tags: ['C#', 'JavaScript', 'SQL', 'HTML5/CSS3'] },
        { title: 'Game Development', tags: ['Unity Engine (2D/3D)', 'Performance Optimization', 'Project Management'] },
        { title: 'Web & Backend', tags: ['Web Services', 'Chatbots', 'Database Design', 'AI Integration'] },
        { title: 'Leadership & Workflow', tags: ['Team Leadership', 'Code Review', 'Agile / Scrum', 'Resource Management'] }
    ],

    projectCards: [
        { key: 'bfg', title: 'BFG: Bloody Empire', tags: ['C#', 'Unity Engine'], href: '#' },
        { key: 'avexo', title: 'Avexo Code', tags: ['Python', 'HTML/CSS', 'JavaScript', 'SQL', 'AI'], href: '#' },
        { key: 'site', tags: ['HTML5', 'CSS3', 'JavaScript'], href: '#' }
    ],

    education: {
        categories: ['all', 'degrees', 'software-development', 'artificial-intelligence', 'cybersecurity'],
        items: [
            {
                id: 'degree-bachelor-law',
                type: 'degree',
                category: 'degrees',
                date: '2026 - 2030',
                title: { en: 'Bachelor', uk: 'Бакалавр' },
                specialty: { en: 'Law', uk: 'Право' },
                issuer: { en: 'Zhytomyr Polytechnic State University', uk: 'Державний університет «Житомирська політехніка»' }
            },
            {
                id: 'degree-junior-bachelor-se',
                type: 'degree',
                category: 'degrees',
                date: '2024 - 2028',
                title: { en: 'Professional Junior Bachelor', uk: 'Фаховий молодший бакалавр' },
                specialty: { en: 'Software Engineering', uk: 'Інженерія програмного забезпечення' },
                issuer: { en: 'Zhytomyr Cooperative Vocational College of Business and Law', uk: 'Житомирський кооперативний фаховий коледж бізнесу і права' }
            },
            {
                id: 'spec-software-design-architecture',
                type: 'specialization',
                category: 'software-development',
                date: '12.2026',
                title: 'Software Design and Architecture',
                issuer: 'University of Alberta (Coursera)',
                verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/4SF4I5O77KMN',
                courses: [
                    {
                        id: 'course-ood',
                        title: 'Object-Oriented Design',
                        date: '09.2026',
                        issuer: 'University of Alberta (Coursera)',
                        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/RC5P1BQ0IL88',
                        skills: ['System and Solution Architecture Design', 'Object-Oriented Design & Architecture', 'Solution Specification and Requirements Analysis']
                    },
                    {
                        id: 'course-design-patterns',
                        title: 'Design Patterns',
                        date: '10.2026',
                        issuer: 'University of Alberta (Coursera)',
                        verifyUrl: 'https://www.coursera.org/account/accomplishments/records/D302D88C2U9T',
                        skills: ['Software Architecture', 'Software Design Patterns', 'Code Review', 'Object Oriented Design', 'Object-Oriented Programming (OOP)']
                    },
                    {
                        id: 'course-software-architecture',
                        title: 'Software Architecture',
                        date: '11.2026',
                        issuer: 'University of Alberta (Coursera)',
                        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/KMQ760N5C4X2',
                        skills: ['Software Architecture', 'Software Design Patterns', 'Software Architecture Evaluation', 'Architecture Tradeoff Analysis Method', 'Maintenance, Legacy Code, and AI Tools']
                    },
                    {
                        id: 'course-soa',
                        title: 'Service-Oriented Architecture',
                        date: '12.2026',
                        issuer: 'University of Alberta (Coursera)',
                        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/EIFYYKRWW951',
                        skills: ['Service-Oriented Architecture (SOA)', 'RESTful WebServices', 'REST APIs', 'Web Development', 'Microservices']
                    }
                ]
            },
            {
                id: 'course-cs50-sql',
                type: 'course',
                category: 'software-development',
                date: '08.2026',
                title: { en: 'CS50: Introduction to Databases with SQL', uk: 'CS50: Вступ до баз даних та мови SQL' },
                issuer: 'Prometheus',
                verifyUrl: 'https://certs.prometheus.org.ua/cert/cc854e6fa4d648018ada371a29d35f56',
                skills: ['Database Management', 'PostgreSQL', 'MySQL', 'SQLite']
            },
            {
                id: 'course-cs50-business',
                type: 'course',
                category: 'software-development',
                date: '07.2026',
                title: { en: 'CS50: Computer Science for Business Professionals', uk: 'CS50: Основи програмування для бізнес-професіоналів' },
                issuer: 'Prometheus',
                verifyUrl: 'https://certs.prometheus.org.ua/cert/a83e33aa41ab43c996cd6b8449447544',
                skills: ['Programming', 'Database Management', 'System Administration']
            },
            {
                id: 'course-cs50-cybersecurity',
                type: 'course',
                category: 'cybersecurity',
                date: '10.2025',
                title: { en: 'CS50: Introduction to Cybersecurity', uk: 'CS50: Вступ до кібербезпеки' },
                issuer: 'Prometheus',
                verifyUrl: 'https://certs.prometheus.org.ua/cert/ce2f8d2b2a534865860c3b58598f7688',
                skills: ['Cybersecurity']
            }
        ]
    }
};
