export type LinkStatus = {
  url: string;
  available: boolean;
};

export const PROFILE = {
  name: "Pratik Pawar",
  fullName: "Pratik Pawar",
  role: "Computer Engineering Student",
  tagline: "Aspiring Software Developer",
  location: "Maharashtra, India",
  email: "pawarpratik11102006@gmail.com",
  cgpa: "7.45 / 10",
  semester: "4th Semester",
  graduation: "2028",
  status: "Available for Internship",
  github: { url: "#", available: false } satisfies LinkStatus,
  linkedin: { url: "#", available: false } satisfies LinkStatus,
  resume: { url: "#", available: false } satisfies LinkStatus,
};

export const TYPING_ROLES = [
  "Building Secure & Scalable Web Applications",
  "Full Stack Developer",
  "Computer Engineering Student",
  "DSA & Problem Solver",
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Experience", href: "#experience" },
  { label: "Focus", href: "#focus" },
  { label: "Contact", href: "#contact" },
];

export const IDENTITY_SCAN = [
  { label: "Name", value: PROFILE.fullName },
  { label: "Education", value: "B.Tech, Computer Engineering" },
  { label: "Current Semester", value: PROFILE.semester },
  { label: "CGPA", value: PROFILE.cgpa },
  { label: "Career Goal", value: "Software Engineering Internship" },
  { label: "Current Status", value: PROFILE.status },
];

export const ABOUT_PARAGRAPHS = [
  "I am a Computer Engineering student with a strong interest in software development and modern web technologies. I enjoy building practical applications, solving real-world problems, and continuously learning new technologies.",
  "Currently I am improving my skills in Full Stack Development, Data Structures & Algorithms, and building scalable web applications while preparing for Software Engineering opportunities.",
];

export type SkillCategory = {
  title: string;
  accent: string;
  skills: { name: string; level: number }[];
};

export const SKILLS: SkillCategory[] = [
  {
    title: "Programming",
    accent: "primary",
    skills: [
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "C", level: 87 },
      { name: "Java", level: 80 },
      { name: "C++", level: 76 },
    ],
  },
  {
    title: "Frontend",
    accent: "secondary",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "React", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "GSAP", level: 82 },
    ],
  },
  {
    title: "Backend",
    accent: "accent",
    skills: [
      { name: "REST APIs", level: 90 },
      { name: "Flask", level: 80 },
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 70 },
    ],
  },
  {
    title: "Database",
    accent: "primary",
    skills: [
      { name: "SQL", level: 87 },
      { name: "MongoDB", level: 85 },
      { name: "Firebase", level: 75 },
    ],
  },
  {
    title: "Tools",
    accent: "secondary",
    skills: [
      { name: "VS Code", level: 95 },
      { name: "Git", level: 92 },
      { name: "Linux", level: 88 },
      { name: "Figma", level: 85 },
      { name: "Docker", level: 80 },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  features: string[];
  role: string;
  github: LinkStatus;
  demo: LinkStatus;
  featured: boolean;
  status: "In Development" | "Deployed" | "Archived";
};

export const PROJECTS: Project[] = [
  {
    id: "lost-and-found",
    title: "College Lost & Found Management System",
    description:
      "A full-stack web application that streamlines reporting and managing lost and found items within a college campus. Students can securely report lost or found items while administrators manage reports through a centralized dashboard.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Multer",
      "Nodemailer",
    ],
    features: [
      "Secure JWT authentication",
      "Password encryption with bcrypt",
      "Image upload for item reports",
      "Admin dashboard",
      "Lost item reporting",
      "Found item reporting",
      "Search & filtering",
      "Responsive UI",
      "Email notifications",
    ],
    role: "Full Stack Developer",
    github: { url: "#", available: false },
    demo: { url: "#", available: false },
    featured: true,
    status: "In Development",
  },
];

export type EducationItem = {
  id: string;
  title: string;
  institution: string;
  period: string;
  detail: string;
  current?: boolean;
};

export const EDUCATION: EducationItem[] = [
  {
    id: "ssc",
    title: "SSC (10th Grade)",
    institution: "Maharashtra State Board",
    period: "Completed",
    detail: "Scored 83.60%.",
  },
  {
    id: "hsc",
    title: "HSC (12th Grade)",
    institution: "Maharashtra State Board",
    period: "Completed",
    detail: "Scored 79.50%.",
  },
  {
    id: "be",
    title: "B.Tech, Computer Engineering",
    institution: "R. C. Patel Institute of Technology, Shirpur",
    period: `${PROFILE.semester} · Expected Graduation ${PROFILE.graduation}`,
    detail: `Currently in the ${PROFILE.semester.toLowerCase()}, with a CGPA of ${PROFILE.cgpa}.`,
    current: true,
  },
];

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
};

export const CERTIFICATES: Certificate[] = [];

export type FocusArea = {
  id: string;
  category: "Learning" | "Building" | "Practicing" | "Goal";
  title: string;
  detail: string;
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "focus-1",
    category: "Building",
    title: "Full Stack Development",
    detail:
      "Designing and shipping complete web applications end-to-end, from database schema to deployed UI.",
  },
  {
    id: "focus-2",
    category: "Practicing",
    title: "Data Structures & Algorithms",
    detail:
      "Sharpening problem-solving fundamentals to write efficient, well-reasoned code.",
  },
  {
    id: "focus-3",
    category: "Learning",
    title: "Scalable Web Applications",
    detail:
      "Studying architecture and best practices for building applications that hold up under real usage.",
  },
  {
    id: "focus-4",
    category: "Goal",
    title: `Software Engineering Placements, ${PROFILE.graduation}`,
    detail:
      "Preparing consistently — coursework, projects, and practice — toward a Software Engineering internship.",
  },
];

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  detail: string;
};

export const EXPERIENCE: ExperienceItem[] = [];
