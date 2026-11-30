export const PERSONAL_INFO = {
  brandLogo: 'DHEERAJ.DEV',
  shortMark: 'DK',
  intro: "HELLO, I'M",
  firstName: 'Dheeraj',
  lastName: 'Kumar',
  fullName: 'Dheeraj Kumar',
  roleTitle: 'Front-end Engineer | UI/UX Designer',
  heroDescription:
    "I'm a passionate developer and UI/UX designer focused on creating responsive, user-friendly and visually engaging digital experiences. I enjoy transforming ideas into functional web applications through modern technologies and thoughtful design.",
  availabilityText: 'AVAILABLE FOR OPPORTUNITIES',
  email: 'dheerajkumar.4837@gmail.com',
  phone: '+91 9060483787',
  location: 'Patna, Bihar, India',
  education: 'B.Tech – Computer Science Engineering',
  graduationYear: '2025',
  // Drop your portrait image into public/assets/profile.jpg and set '/assets/profile.jpg'
  profileImage: null,
  // Drop your resume PDF into public/assets/Dheeraj-Kumar-Resume.pdf
  resumePath: '/assets/Dheeraj-Kumar-Resume.pdf',
  // Add your verified GitHub & LinkedIn URLs when ready
  socialLinks: {
    github: '',
    linkedin: '',
    email: 'mailto:dheerajkumar.4837@gmail.com',
  },
};

export const NAV_LINKS = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'services', num: '03', label: 'Services' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'projects', num: '05', label: 'Projects' },
  { id: 'testimonials', num: '06', label: 'Testimonials' },
  { id: 'gallery', num: '07', label: 'Gallery' },
  { id: 'contact', num: '08', label: 'Contact' },
];

export const HERO_FLOATING_LABELS = [
  { name: 'React.js', position: 'top-6 -right-4 md:right-2', delay: 0 },
  { name: 'JavaScript', position: 'top-20 -left-4 md:-left-6', delay: 0.4 },
  { name: 'Tailwind CSS', position: 'top-1/2 -right-6 md:-right-10', delay: 0.8 },
  { name: 'Java', position: 'bottom-24 -left-4 md:-left-8', delay: 1.1 },
  { name: 'Spring Boot', position: 'bottom-8 right-0 md:-right-4', delay: 1.4 },
  { name: 'MySQL', position: '-bottom-3 left-1/4', delay: 1.7 },
];

export const ABOUT_INFO = {
  sectionLabel: 'ABOUT ME',
  heading: 'Building Digital Experiences That Make a Difference',
  paragraphs: [
    "I'm Dheeraj Kumar, a Computer Science Engineering graduate and passionate Front-end Engineer and UI/UX Designer. I enjoy developing modern web applications, designing intuitive interfaces and solving real-world problems through technology.",
    'I have worked on full-stack development projects and gained professional experience in technical software support, client onboarding, troubleshooting and software deployment.',
  ],
  details: [
    { label: 'Name', value: 'Dheeraj Kumar' },
    { label: 'Email', value: 'dheerajkumar.4837@gmail.com' },
    { label: 'Location', value: 'Patna, Bihar, India' },
    { label: 'Education', value: 'B.Tech – Computer Science Engineering' },
    { label: 'Graduation', value: '2025' },
  ],
  stats: [
    { number: 3, suffix: '+', label: 'Projects' },
    { number: 50, suffix: '+', label: 'Clients Onboarded' },
    { number: 100, suffix: '+', label: 'System Errors Resolved' },
    { number: 10, suffix: '+', label: 'Software Deployments Supported' },
  ],
};

export const SERVICES = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    description:
      'Building responsive, interactive and modern web interfaces using HTML, CSS, JavaScript, React.js and modern frontend frameworks.',
    highlights: ['React.js & Component Architecture', 'Responsive Cross-Device Layouts', 'Smooth Micro-interactions'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Designing clean, intuitive and user-focused digital experiences using Figma, Photoshop and modern design principles.',
    highlights: ['Wireframing & Prototyping', 'Visual Systems & Typography', 'User-Centered Interface Flows'],
  },
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    description:
      'Developing web application functionality using Java, Spring Boot, REST APIs and MySQL.',
    highlights: ['Java & Spring Boot Backend', 'RESTful API Integration', 'MySQL Schema & Data Management'],
  },
  {
    id: 'web-design',
    title: 'Web Design',
    description:
      'Creating visually appealing, responsive and user-friendly websites with attention to usability and performance.',
    highlights: ['Modern Dark & Light Aesthetics', 'Accessible Semantic Markup', 'Performance-Minded Styling'],
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    items: ['Java', 'HTML', 'CSS', 'JavaScript', 'C'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React.js', 'Bootstrap', 'Tailwind CSS', 'Spring Boot'],
  },
  {
    category: 'Databases',
    items: ['MySQL'],
  },
  {
    category: 'Designing Tools',
    items: ['Adobe Photoshop', 'Adobe Premiere Pro', 'Canva', 'Figma'],
  },
  {
    category: 'Tools & Platforms',
    items: ['VS Code', 'IntelliJ IDEA', 'Spring Tool Suite', 'Git', 'GitHub'],
  },
];

export const TECH_STACK_GRID = [
  { name: 'HTML5', key: 'html5', accent: '#E34F26' },
  { name: 'CSS3', key: 'css3', accent: '#1572B6' },
  { name: 'JavaScript', key: 'javascript', accent: '#F7DF1E' },
  { name: 'React.js', key: 'react', accent: '#61DAFB' },
  { name: 'Java', key: 'java', accent: '#ED8B00' },
  { name: 'Spring Boot', key: 'springboot', accent: '#6DB33F' },
  { name: 'Bootstrap', key: 'bootstrap', accent: '#7952B3' },
  { name: 'Tailwind CSS', key: 'tailwind', accent: '#38BDF8' },
  { name: 'MySQL', key: 'mysql', accent: '#4479A1' },
  { name: 'Git', key: 'git', accent: '#F05032' },
  { name: 'GitHub', key: 'github', accent: '#F5F5F5' },
  { name: 'Figma', key: 'figma', accent: '#F24E1E' },
  { name: 'Photoshop', key: 'photoshop', accent: '#31A8FF' },
  { name: 'Canva', key: 'canva', accent: '#00C4CC' },
];

export const PROJECTS = [
  {
    id: 'nou-e-gyan-portal',
    title: 'NOU E-Gyan Portal',
    category: 'Full-Stack Web Application',
    description:
      'Developed a full-stack educational web application featuring student learning, study materials, feedback, complaints, enquiries and login management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Java', 'Spring Boot', 'MySQL'],
    features: [
      '6+ core modules.',
      'Student and course management.',
      'Study material management.',
      'Login management.',
      'Feedback and complaint management.',
    ],
    // Add real screenshot path in public/projects/ and verified URLs when available
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
    accent: '#F59E0B',
  },
  {
    id: 'investiq-website',
    title: 'InvestIQ Website',
    category: 'Frontend & Interactive UI',
    description:
      'Designed and developed a responsive stock market website with interactive components, attractive visual effects and modern layouts.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive desktop and mobile layouts.',
      '5+ visual effects and animations.',
      'Interactive user interface.',
    ],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
    accent: '#FBBF24',
  },
  {
    id: 'blog-website',
    title: 'Blog Website',
    category: 'Secure Web Platform',
    description:
      'Developed a technology-focused blog website inspired by social media platforms, featuring user authentication and responsive pages.',
    technologies: ['HTML', 'CSS', 'Bootstrap 5', 'Spring Security'],
    features: [
      'Sign-in and sign-up.',
      'User account creation.',
      '15+ responsive web pages.',
      'Protected application data.',
    ],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
    accent: '#D97706',
  },
];

// Clearly marked editable placeholders until genuine client reviews are supplied.
export const TESTIMONIALS = [
  {
    id: 'placeholder-1',
    isPlaceholder: true,
    name: 'Client Name [Editable]',
    initials: 'C1',
    designation: 'Designation / Company [Editable Placeholder]',
    quote:
      'Editable testimonial slot 01 — Replace this text with a verified review from a client, teammate, or project stakeholder you have collaborated with.',
    rating: null,
  },
  {
    id: 'placeholder-2',
    isPlaceholder: true,
    name: 'Client Name [Editable]',
    initials: 'C2',
    designation: 'Designation / Company [Editable Placeholder]',
    quote:
      'Editable testimonial slot 02 — Replace this text with genuine feedback covering UI/UX design quality, frontend delivery, or software support.',
    rating: null,
  },
  {
    id: 'placeholder-3',
    isPlaceholder: true,
    name: 'Client Name [Editable]',
    initials: 'C3',
    designation: 'Designation / Company [Editable Placeholder]',
    quote:
      'Editable testimonial slot 03 — Add verified client quotes, roles, profile avatars, and ratings in src/data/portfolioData.js when ready.',
    rating: null,
  },
];
