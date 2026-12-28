export const profile = {
  name: 'Udit Narayan Sahoo',
  brand: 'UDIT.DEV',
  title: 'Front-End Developer | WordPress Developer',
  heroTitle: 'Front-End Developer & WordPress Developer',
  intro:
    'I build responsive, user-friendly websites and modern web experiences using React.js, JavaScript, and WordPress.',
  about:
    "I'm a Front-End Developer and WordPress Developer with 2+ years of experience in building, maintaining, and managing responsive websites. I enjoy creating clean user interfaces, developing modern web experiences, and solving real-world problems through technology.",
  experienceYears: '2+',
  location: 'Bhubaneswar, Odisha, India',
  email: 'Uditbabul@gmail.com',
  resumeFile: '/Udit_Narayan_Sahoo_Frontend_WordPress_Resume_Updated.docx',
  socials: {
    github: 'https://github.com/udit0777',
    linkedin: 'https://www.linkedin.com/in/udit-narayan-sahoo-482b29279/ ',
  },
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navLinks.map((link) => link.id)

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    title: 'CMS',
    skills: [
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'Elementor', icon: 'layout' },
      { name: 'Theme Customization', icon: 'palette' },
    ],
  },
  {
    title: 'Backend & Database',
    skills: [
      { name: 'PHP', icon: 'php' },
      { name: 'MongoDB', icon: 'database' },
      { name: 'MySQL', icon: 'server' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'code' },
      { name: 'Cursor AI', icon: 'sparkles' },
      { name: 'Cloudflare', icon: 'cloud' },
    ],
  },
]

export const projects = [
  {
    id: 'react-business',
    title: 'React Business Website',
    description:
      'A responsive business website built using React.js, JavaScript, and modern CSS.',
    tech: ['React.js', 'JavaScript', 'CSS3'],
    image: '/projects/project-1.svg',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'wordpress-business',
    title: 'WordPress Business Website',
    description:
      'A professional business website developed using WordPress with customized layouts and responsive design.',
    tech: ['WordPress', 'PHP', 'Elementor'],
    image: '/projects/project-2.svg',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio',
    description:
      'A personal developer portfolio showcasing projects, technical skills, and professional experience.',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion'],
    image: '/projects/project-3.svg',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'react-dashboard',
    title: 'React Dashboard',
    description:
      'A modern dashboard interface with reusable components and responsive layouts.',
    tech: ['React.js', 'JavaScript', 'CSS3'],
    image: '/projects/project-4.svg',
    liveUrl: '',
    githubUrl: '',
  },
]

export const experience = {
  title: 'Web Developer',
  company: 'AutoomStudio Pvt. Ltd.',
  period: '2+ Years',
  responsibilities: [
    'Developed and maintained WordPress websites.',
    'Created responsive website layouts using HTML, CSS, and JavaScript.',
    'Customized WordPress themes and plugins.',
    'Fixed frontend issues and website bugs.',
    'Managed website domains and DNS through Cloudflare.',
    'Assisted with website deployment and maintenance.',
    'Used Cursor AI to improve development workflows.',
  ],
}
