// Central content store — all personal data lives here.

export const profile = {
  name: 'Boya Mounika',
  firstName: 'Mounika',
  role: 'Full-Stack Developer & UI/UX Designer',
  tagline:
    'I build clean, responsive, full-stack web experiences — from pixel-perfect interfaces to the Django APIs underneath them.',
  location: 'Bangalore, Karnataka, India',
  email: '189mounika.b@gmail.com',
  phone: '+91 93903 32772',
  github: 'https://github.com/boyamounika9',
  linkedin: 'https://www.linkedin.com/in/boya-mounika-21964b26a/',
  resumeNote: 'B.Tech CSE \u201926 — CGPA 9.16',
}

export const stats = [
  { label: 'Full-stack builds', value: '6+' },
  { label: 'Front-end projects', value: '10+' },
  { label: 'Internships', value: '2' },
  { label: 'CGPA', value: '9.16' },
]

export const about = {
  heading: 'I like turning empty canvases into working products.',
  paragraphs: [
    "I'm a final-year Computer Science student who spends most of her time between Figma and a code editor — designing an interface, then building the React, Django, or vanilla-JS to back it up.",
    "My recent work spans real-time collaborative editors, video-streaming platforms, e-commerce PWAs and learning dashboards. I care about the details that make software feel considered: motion that has a purpose, layouts that breathe, and APIs that don't fall over.",
    "When I'm not shipping side projects, I'm interning — testing, fixing bugs, and shipping UI screens for production systems used by real teams.",
  ],
}

export const skills = [
  {
    group: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Figma'],
  },
  {
    group: 'Backend',
    items: ['Django', 'Python'],
  },
  {
    group: 'Database',
    items: ['SQL', 'MySQL', 'SQLite'],
  },
  {
    group: 'Tooling',
    items: ['Git', 'GitHub', 'Jira'],
  },
]

export const experience = [
  {
    role: 'Frontend Intern & Tester',
    org: 'Bodha Software Technologies Pvt. Ltd.',
    period: 'Jul 2025 — Mar 2026',
    points: [
      'Designed 15+ UI screens in Figma, improving visual consistency and user navigation flow.',
      'Integrated frontend components with backend REST APIs, enabling real-time data exchange across modules.',
      'Conducted manual testing and resolved bugs, reducing post-deployment issues across the QA cycle.',
    ],
  },
  {
    role: 'SQL Intern',
    org: 'INTRAINZ',
    period: 'May — Jul 2024',
    points: [
      'Designed a relational database schema for an online retail system covering products, orders, and users.',
      'Wrote and optimised SQL queries to retrieve and aggregate data, improving overall query performance.',
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Chadalawada Ramanamma Engineering College (CREC — Autonomous), Tirupati',
    period: '2022 — 2026',
    detail: 'CGPA: 9.16 / 10.0',
  },
  {
    degree: 'Intermediate — MPC',
    school: 'Sri Chaitanya Junior College, Kurnool',
    period: '2020 — 2022',
    detail: 'Percentage: 90.3%',
  },
  {
    degree: 'SSC (10th Grade)',
    school: 'ZPHS, Chennampalli',
    period: '2019 — 2020',
    detail: 'Marks: 560 / 600',
  },
]

// track drives which horizontal row a project appears in: 'fullstack' | 'frontend' | 'uiux'
export const tracks = [
  { id: 'fullstack', label: 'Full-Stack', blurb: 'Front and back end, wired together end to end.' },
  { id: 'frontend', label: 'Frontend Only', blurb: 'Interfaces, interactions, and the JavaScript that drives them.' },
  { id: 'uiux', label: 'UI / UX Design', blurb: 'Figma explorations — palettes, icons, layouts, moods.' },
]

export const projects = [
  {
    slug: 'vidvault',
    name: 'Vidvault',
    category: 'Full-Stack',
    track: 'fullstack',
    description:
      'A full-stack video streaming platform built with a teammate — auth, upload & playback, a dynamic homepage feed, and profile management on a Django backend.',
    tech: ['Django', 'Python', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    image: '/projects/vidvault.jpg',
    github: 'https://github.com/boyamounika9/Video_Hosting_Platform.git',
    live: 'https://video-hosting-platform-zwmb.onrender.com/',
  },
  {
    slug: 'document-editor',
    name: 'DocuFlow — Document Editor',
    category: 'Full-Stack',
    track: 'fullstack',
    description:
      'A real-time collaborative document editor over WebSockets, with live multi-user editing, Firebase/JWT auth, and persistent document storage.',
    tech: ['WebSockets', 'Firebase', 'JWT', 'JavaScript'],
    image: '/projects/document-editor.jpg',
    github: 'https://github.com/boyamounika9/documenteditormouni.git',
    live: 'https://mounikadocumenteditor.netlify.app/',
  },
  {
    slug: 'ecommerce-app',
    name: "Mouni's Shop — E-Commerce PWA",
    category: 'Full-Stack',
    track: 'fullstack',
    description:
      'A mobile-first, installable PWA storefront with offline support via service workers, push notifications, and persisted cart state.',
    tech: ['PWA', 'Service Workers', 'JavaScript'],
    image: '/projects/ecommerce-app.jpg',
    github: 'https://github.com/boyamounika9/shoppingmouni.git',
    live: 'https://mounikashoppingapp.netlify.app/',
  },
  {
    slug: 'online-learning-platform',
    name: 'Edamy — Online Learning Platform',
    category: 'Full-Stack',
    track: 'fullstack',
    description:
      'A learning dashboard with video modules, chapter-wise quizzes, a progress tracker, and Firebase auth — built with React, Node.js and Tailwind.',
    tech: ['React', 'Node.js', 'Firebase', 'Tailwind CSS'],
    image: '/projects/online-learning-platform.jpg',
    github: 'https://github.com/boyamounika9/mounikalearningapp.git',
    live: 'https://mounikalearningapp.netlify.app/',
  },
  {
    slug: 'student-teacher-system',
    name: 'Student–Teacher Management System',
    category: 'Full-Stack',
    track: 'fullstack',
    description: 'A CRUD admin system for managing teacher and student records — add, update, and delete with instant feedback.',
    tech: ['JavaScript', 'CRUD', 'Database'],
    image: '/projects/student-teacher-system.jpg',
    github: 'https://github.com/boyamounika9/student_teacher_management_system.git',
    live: 'https://student-teacher-management-system-01ep.onrender.com',
  },
  {
    slug: 'portfolio-website',
    name: 'Personal Portfolio (v1)',
    category: 'Full-Stack',
    track: 'fullstack',
    description: 'My first personal portfolio site — home, about, projects, resume and contact sections.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/portfolio-website.jpg',
    github: 'https://github.com/boyamounika9/mounikaportfolio.git',
    live: 'https://portfoliomouni.netlify.app/',
  },
  {
    slug: 'quiz-app',
    name: 'Quiz App',
    category: 'JavaScript',
    track: 'frontend',
    description: 'DOM-driven quiz app with answer handling, live score calculation, and a fully interactive UI built from scratch.',
    tech: ['HTML', 'CSS', 'JavaScript', 'DOM'],
    image: '/projects/quiz-app.jpg',
    github: 'https://github.com/boyamounika9/quizapp.git',
    live: 'https://boyamounika9.github.io/quizapp/',
  },
  {
    slug: 'restaurant-landing',
    name: 'CollegeResto — Restaurant Landing Page',
    category: 'JavaScript',
    track: 'frontend',
    description: 'A restaurant landing page using JavaScript to dynamically swap food imagery — DOM manipulation meets design integration.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/restaurant-landing.jpg',
    github: 'https://github.com/boyamounika9/restorentlandingpage.git',
    live: 'https://boyamounika9.github.io/restorentlandingpage/',
  },
  {
    slug: 'todo-list',
    name: "Mounika's To-Do List",
    category: 'JavaScript',
    track: 'frontend',
    description: 'A task list app — add tasks, mark them off, and delete — built while learning core JavaScript fundamentals.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/todo-list.jpg',
    github: 'https://github.com/boyamounika9/todo-list.git',
    live: 'https://boyamounika9.github.io/todo-list/',
  },
  {
    slug: 'mobile-app-landing',
    name: 'MOBAPP — Mobile App Landing Page',
    category: 'HTML / CSS',
    track: 'frontend',
    description: 'A clean, responsive landing page layout focused on typography and a friendly, user-first design.',
    tech: ['HTML', 'CSS'],
    image: '/projects/mobile-app-landing.jpg',
    github: 'https://github.com/boyamounika9/mobapp-landing-page.git',
    live: 'https://mobapplandingpage.netlify.app/',
  },
  {
    slug: 'image-slider',
    name: 'Image Slider',
    category: 'JavaScript',
    track: 'frontend',
    description: 'A simple previous/next image slider exploring how JavaScript controls and updates the DOM.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/image-slider.jpg',
    github: 'https://github.com/boyamounika9/image-slider.git',
    live: 'https://boyamounika9.github.io/image-slider/',
  },
  {
    slug: 'flight-booking',
    name: 'Glitch Airline — Flight Booking Site',
    category: 'HTML / CSS',
    track: 'frontend',
    description: 'A flight booking interface focused on a clean, responsive layout with a bold hero and a simulated booking flow.',
    tech: ['HTML', 'CSS'],
    image: '/projects/flight-booking.jpg',
    github: 'https://github.com/boyamounika9/the-glitch.git',
    live: 'https://boyamounika9.github.io/the-glitch/',
  },
  {
    slug: 'upsc-app',
    name: 'Bodha UPSC — Mobile App Home',
    category: 'React Native',
    track: 'frontend',
    description: 'A React Native home screen for a UPSC prep mobile app — study materials, daily current affairs, mock tests and lesson plans, all one tap away.',
    tech: ['React Native'],
    image: '/projects/upsc-app-poster.jpg',
    video: '/projects/upsc-app.mp4',
    github: 'https://github.com/boyamounika9/Homepage.git',
    live: null,
  },
  {
    slug: 'ui-travel-moodboard',
    name: 'Travel App Mood Board',
    category: 'UI / UX',
    track: 'uiux',
    description: 'Images, fonts and colour curated to evoke adventure and exploration — the visual direction behind a travel app concept.',
    tech: ['Figma', 'Mood Board'],
    image: '/projects/ui-travel-moodboard.jpg',
    github: null,
    live: 'https://drive.google.com/file/d/1Bl7AGJ9h8ENo_p2RA_yXx6r7CK3DtYrc/view?usp=sharing',
  },
  {
    slug: 'ui-landing-concept',
    name: 'FitTrackr — Landing Page Concept',
    category: 'UI / UX',
    track: 'uiux',
    description: 'A functional landing page for a fictional fitness product — strong CTA, clear hierarchy, and a confident hero layout.',
    tech: ['Figma', 'Landing Page'],
    image: '/projects/ui-landing-concept.jpg',
    github: null,
    live: 'https://drive.google.com/file/d/1Bj7MepKrA6kHx_3X0OgjOSolSh2XTdg4/view?usp=sharing',
  },
  {
    slug: 'ui-weather-icons',
    name: 'Weather App Iconography',
    category: 'UI / UX',
    track: 'uiux',
    description: 'An intuitive sun, rain, rainbow and snow icon set designed for instant recognisability at a glance.',
    tech: ['Figma', 'Icon Design'],
    image: '/projects/ui-weather-icons.jpg',
    github: null,
    live: 'https://drive.google.com/file/d/1BrKlJWk8XXwefmhPlSCoXhb2JMYyraJs/view?usp=sharing',
  },
  {
    slug: 'ui-color-palette',
    name: 'Mobile UI Color Palette',
    category: 'UI / UX',
    track: 'uiux',
    description: 'A focused, gradient-driven palette for mobile UI screens, applied to a simple welcome-screen mock to test contrast and clarity.',
    tech: ['Figma', 'Color System'],
    image: '/projects/ui-color-palette.jpg',
    github: null,
    live: 'https://drive.google.com/file/d/1C-GO5zR2Wypm3ujsQyiR6e80vFYmpYpG/view?usp=sharing',
  },
]
