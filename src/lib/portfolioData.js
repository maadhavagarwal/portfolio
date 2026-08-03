export const navLinks = [
    { href: '#about', label: 'About', idx: '01' },
    { href: '#skills', label: 'Stack', idx: '02' },
    { href: '#experience', label: 'Work', idx: '03' },
    { href: '#projects', label: 'Projects', idx: '04' },
    { href: '#education', label: 'Edu', idx: '05' },
    { href: '#contact', label: 'Contact', idx: '06' },
];

export const heroRoles = ['Full Stack Developer', 'ML Engineer', 'MERN Specialist', 'Problem Solver'];

export const heroStats = [
    { label: 'Projects shipped', value: '19+', accent: 'accent-v' },
    { label: 'Internships', value: '04' },
    { label: 'NJCL rank', value: '82/16.5k', accent: 'teal-v' },
    { label: 'Events led', value: '140+' },
    { label: 'Status', value: 'ONLINE', accent: 'accent-v' },
];

export const skillGroups = [
    { category: 'Frontend', color: '#ff5a2e', icon: '▣', skills: ['React.js', 'Next.js', 'HTML/CSS', 'JavaScript', 'TypeScript', 'Responsive Design'] },
    { category: 'Backend', color: '#37d6c4', icon: '▤', skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Web Hosting'] },
    { category: 'Languages', color: '#ffb347', icon: '▥', skills: ['JavaScript', 'Python', 'Java', 'C', 'C++'] },
    { category: 'AI / ML', color: '#ff5a2e', icon: '▦', skills: ['Machine Learning', 'Pandas', 'NumPy', 'Matplotlib', 'Data Analysis', 'Speech AI'] },
    { category: 'Tools', color: '#37d6c4', icon: '▧', skills: ['Git & GitHub', 'SolidWorks', 'Figma', 'VS Code', 'Postman'] },
    { category: 'Concepts', color: '#ffb347', icon: '▨', skills: ['DSA', 'OOP', 'System Design', 'Troubleshooting', 'Agile'] },
];

export const proficiencies = [
    { label: 'Full Stack (MERN)', pct: 88 },
    { label: 'Python & ML', pct: 78 },
    { label: 'React.js', pct: 85 },
    { label: 'Java / C++', pct: 70 },
    { label: 'Data Structures', pct: 75 },
    { label: 'UI / UX Design', pct: 72 },
];

export const experiences = [
    {
        role: 'Business Development Intern',
        org: 'Galaxy Home Automation',
        period: '2026',
        type: 'Internship',
        color: '#ffb347',
        icon: '◈',
        points: [
            'Supported business development and client outreach for smart-home and IoT automation solutions',
            'Assisted in market research, lead generation, and proposal preparation',
            'Coordinated with technical teams to align client requirements with product capability',
        ],
    },
    {
        role: 'Executive — Research & Development',
        org: 'Microsoft Student Club, MPSTME',
        period: '2025 – 2026',
        type: 'Leadership',
        color: '#ff5a2e',
        icon: '◆',
        points: [
            'Applied research methodologies in tech-driven initiatives',
            'Collaborated on Microsoft-backed student projects',
        ],
    },
    {
        role: 'Technical Head',
        org: 'Thakur Polytechnic — IIC',
        period: '2024 – 2025',
        type: 'Leadership',
        color: '#37d6c4',
        icon: '◇',
        points: [
            'Led 140+ technical and non-technical events',
            'Applied responsive design on real-world web projects',
            'Managed hosting, event coordination, and team leadership',
        ],
    },
    {
        role: 'Web Development & ML Intern',
        org: 'Static Int',
        period: 'Jun 2024 – Aug 2024',
        type: 'Internship',
        color: '#ffb347',
        icon: '●',
        points: [
            'Built and tested multiple full-stack MERN apps',
            'Engaged in ML projects, enhancing algorithmic thinking',
            'Strengthened problem-solving across cross-functional teams',
        ],
    },
    {
        role: 'Software Testing Intern',
        org: 'Horizon View',
        period: 'May 2024 – Aug 2024',
        type: 'Internship',
        color: '#ff5a2e',
        icon: '○',
        points: ['Performed end-to-end testing on production software', 'Identified critical bugs via QA best practices'],
    },
    {
        role: 'Management Intern',
        org: 'Agastya Tutorials',
        period: 'Mar 2022 – Jun 2022',
        type: 'Internship',
        color: '#37d6c4',
        icon: '▪',
        points: ['Oversaw day-to-day operations and team coordination', 'Developed project management and communication skills'],
    },
];

export const projects = [
    { title: 'Parkvox — Smart Parking', desc: 'IoT-based real-time parking detection using ESP32-CAM and sensors with a live web dashboard.', tags: ['IoT', 'ESP32', 'Python', 'Web'], icon: '▣', featured: true },
    { title: 'AI Sales Call Analyzer', desc: 'Detects customer sentiment in real-time sales calls, provides feedback, and auto-generates documents.', tags: ['AI', 'Python', 'NLP', 'MERN'], icon: '▤', featured: true },
    { title: 'Certi-AI Certificate Checker', desc: 'AI-powered system to verify and validate certificates using image recognition and ML.', tags: ['AI', 'Python', 'ML', 'React'], icon: '▥', featured: true },
    { title: 'AI Voice Assistant', desc: 'Voice-controlled assistant for automation using speech recognition and NLP pipeline.', tags: ['Python', 'NLP', 'Speech'], icon: '▦', featured: true },
    { title: 'AI Travel Planner', desc: 'Intelligent system suggesting optimized travel routes and schedules using AI recommendations.', tags: ['AI', 'Python', 'React'], icon: '▧', featured: false },
    { title: 'Gram Panchayat Portal', desc: 'Digital village service system with user, staff, and admin modules for e-governance.', tags: ['MERN', 'MongoDB', 'React'], icon: '▨', featured: false },
    { title: 'E-Commerce Website', desc: 'Full online shopping system with cart, checkout, and order management.', tags: ['MERN', 'MongoDB', 'React'], icon: '▩', featured: false },
    { title: 'Advanced Weather App', desc: 'Real-time weather forecasting with location analytics and 7-day forecast charts.', tags: ['React', 'API', 'Charts'], icon: '◈', featured: false },
    { title: 'Social Media Scheduler', desc: 'Tool for scheduling, managing, and analyzing social media engagement.', tags: ['MERN', 'API', 'Automation'], icon: '◇', featured: false },
    { title: 'Farmers Support Platform', desc: 'Agricultural information and government schemes portal for rural farmers.', tags: ['React', 'Node.js', 'MongoDB'], icon: '◆', featured: false },
    { title: 'Expense Tracker', desc: 'Record, categorize, and analyze daily expenses with visual chart breakdowns.', tags: ['React', 'Charts', 'MongoDB'], icon: '●', featured: false },
    { title: 'HTML Car Driving Game', desc: 'Interactive browser game with physics-based controls using HTML, CSS and JS.', tags: ['HTML', 'CSS', 'JavaScript'], icon: '○', featured: false },
];

export const education = [
    {
        degree: 'MBAtech — Computer Engineering',
        institution: 'NMIMS (MPSTME), Mumbai',
        period: '2025 – 2029',
        grade: 'Ongoing',
        color: '#ff5a2e',
        icon: '◆',
        highlights: ['Full Stack and AI specialization', 'Microsoft Student Club Executive', 'Building enterprise-grade projects'],
    },
    {
        degree: 'Diploma in Computer Engineering',
        institution: 'Thakur Polytechnic, Mumbai',
        period: '2022 – 2025',
        grade: '80.91%',
        color: '#37d6c4',
        icon: '◇',
        highlights: ['Technical Head — IIC', '140+ events hosted', 'State-level project exhibition runner-up'],
    },
    {
        degree: 'IGCSE Board — Commerce',
        institution: 'D.G. Khetan International School',
        period: '2021 – 2022',
        grade: '66%',
        color: '#ffb347',
        icon: '○',
        highlights: ['International curriculum foundation', 'Commerce and business fundamentals'],
    },
];

export const achievements = [
    { icon: '🥇', title: 'Rank 82 / 16,500+', sub: 'National Junior Coding League 2024 — Newton School' },
    { icon: '🥈', title: '1st Runner-Up', sub: 'State-Level Project Exhibition' },
    { icon: '🚀', title: 'DataAstra Yatri', sub: '1st Round Qualifier — Hackathon' },
    { icon: '⚡', title: 'Google Build & Grow', sub: 'Google Hackathon Participant' },
    { icon: '💡', title: 'Internal Hackathon', sub: 'Thakur Polytechnic' },
    { icon: '🏆', title: 'National Coding League', sub: 'by Scaler — 2024' },
];

export const contactLinks = [
    { label: 'Email', value: 'amaadhav938@gmail.com', href: 'mailto:amaadhav938@gmail.com', icon: '✉' },
    { label: 'Phone', value: '+91 98339 78177', href: 'tel:+919833978177', icon: '☎' },
    { label: 'GitHub', value: 'github.com/maadhavagarwal', href: 'https://github.com/maadhavagarwal', icon: '◈' },
    { label: 'Location', value: 'Mumbai, India', href: null, icon: '◎' },
];

export const footerLinks = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];
