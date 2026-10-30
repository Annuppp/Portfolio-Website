export const personalInfo = {
  name: "Anup Bhattachan",
  domain: "anup.dev",
  role: "Full-Stack Developer",
  statusBadge: "Available for full-time & freelance projects",
  email: "anupbhattachan@gmail.com",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  bioHeadline: {
    start: "Full-Stack",
    emphasis: "Developer",
  },
  bioDescription: {
    lead: "I build secure, high-performance web applications. Focused on engineering resilient backend architectures with",
    backendTech: "Node.js & Express",
    connector: "and crafting scalable, reactive interfaces with",
    frontendTech: "React",
  },
};

export const navLinks = [
  { label: "// 01. about", href: "#about" },
  { label: "// 02. stack", href: "#stack" },
  { label: "// 03. projects", href: "#projects" },
  { label: "// 04. contact", href: "#contact" },
];

export const quickFacts = [
  {
    label: "Specialization",
    value: "MERN Stack Developer",
    detail: "Node • React • MongoDB",
    iconType: "code",
  },
  {
    label: "Experience",
    value: "Intern @ E-Prabidhi",
    detail: "Full-Stack Engineering",
    iconType: "briefcase",
  },
  {
    label: "Location",
    value: "Nepal",
    detail: "Available Worldwide (Remote)",
    iconType: "mapPin",
  },
  {
    label: "Seeking",
    value: "Full-Time & Freelance",
    detail: "Open for Opportunities",
    iconType: "compass",
  },
];

export const techCategories = [
  {
    title: "Frontend Engineering",
    iconType: "code",
    skills: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "HTML5 & Modern CSS",
      "Responsive UI/UX",
    ],
  },
  {
    title: "Backend & Databases",
    iconType: "server",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "RESTful API Design",
      "JWT Authentication",
      "Multer (Multipart)",
    ],
  },
  {
    title: "Tools & Environment",
    iconType: "terminal",
    skills: [
      "Git & GitHub",
      "Postman",
      "macOS (Apple Silicon)",
      "zsh / Terminal",
      "VS Code",
      "npm & Vite Build",
    ],
  },
];

export const projectsData = [
  {
    id: "news-management-system",
    title: "News Management System",
    tagline: "Internship Project • E-Prabidhi Pvt. Ltd.",
    browserUrl: "news-admin.eprabidhi.com",
    githubUrl: "#",
    liveUrl: "#",
    description:
      "A full-stack editorial platform built during my internship at E-Prabidhi Pvt. Ltd. Engineered to handle secure article CRUD operations with high-throughput multipart media processing.",
    dashboardStats: [
      {
        label: "Articles Managed",
        value: "1,420+",
        badge: "✓ Full CRUD Active",
        badgeStyle: "emerald",
      },
      {
        label: "Auth Session Security",
        value: "HTTP-Only",
        badge: "Stateless JWT Cookies",
        badgeStyle: "orange",
      },
      {
        label: "Media Processing",
        value: "Multer Engine",
        badge: "Multipart Streams",
        badgeStyle: "emerald",
      },
    ],
    highlights: [
      {
        codeHighlight: "HTTP-only",
        beforeText: "Implemented stateless JWT authentication stored securely in ",
        afterText: " cookies with CSRF defense.",
      },
      {
        codeHighlight: "Multer",
        beforeText: "Engineered multipart/form-data image upload pipelines using ",
        afterText: " with validation and local storage workflows.",
      },
      {
        beforeText:
          "Integrated Open Graph dynamic metadata rendering to ensure rich social media link previews across platforms.",
      },
    ],
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Multer",
    ],
  },
];
