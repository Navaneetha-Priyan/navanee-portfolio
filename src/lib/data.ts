export interface NavItem {
  name: string;
  href: string;
}

export interface SkillItem {
  name: string;
  iconPath: string; // Devicon path relative to the cdn.jsdelivr.net URL
}

export interface SkillGroup {
  label: string;
  skills: SkillItem[];
}

export interface ProjectRow {
  number: string;
  title: string;
  description: string;
  techStack: string; // Plain text separated by " · "
  github: string;
}

export interface StatItem {
  number: string;
  label: string;
}

// ----------------------------------------------------
// Minimal Static Portfolio Datasets
// ----------------------------------------------------

export const navItems: NavItem[] = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const aboutParagraphs: string[] = [
  "I'm Navaneetha Priyan K, a Computer Science & Design undergraduate at Sri Krishna College of Engineering and Technology, Coimbatore, maintaining a CGPA of 8.3. I'm passionate about building purposeful software that bridges thoughtful design with reliable engineering.",
  "I specialize in full-stack web development — designing responsive, component-driven frontends with React and Next.js, and engineering backend systems using FastAPI and Spring Boot. I take pride in writing clean, maintainable code and building products that solve real problems.",
  "I reached the national finals of the Uzhavu Hackathon organized by IIT Madras, where I led frontend development for a livestock health prediction system. Beyond coding, I enjoy content creation, video editing, and exploring new tools at the intersection of design and technology."
];

export const aboutStats: StatItem[] = [
  { number: "8.3", label: "CGPA" },
  { number: "5", label: "Projects Built" },
  { number: "4", label: "Certifications" },
  { number: "1", label: "National Hackathon Final" }
];

export const skillsGroups: SkillGroup[] = [
  {
    label: "Technologies",
    skills: [
      { name: "Java", iconPath: "java/java-original.svg" },
      { name: "C++", iconPath: "cplusplus/cplusplus-original.svg" },
      { name: "Python", iconPath: "python/python-original.svg" },
      { name: "JavaScript", iconPath: "javascript/javascript-original.svg" },
      { name: "React.js", iconPath: "react/react-original.svg" },
      { name: "Next.js", iconPath: "nextjs/nextjs-original.svg" },
      { name: "Flutter", iconPath: "flutter/flutter-original.svg" },
      { name: "SpringBoot", iconPath: "spring/spring-original.svg" },
      { name: "FastAPI", iconPath: "fastapi/fastapi-original.svg" },
      { name: "MySQL", iconPath: "mysql/mysql-original.svg" },
      { name: "PostgreSQL", iconPath: "postgresql/postgresql-original.svg" },
      { name: "MongoDB", iconPath: "mongodb/mongodb-original.svg" },
    ],
  },
  {
    label: "Tools",
    skills: [
      { name: "Git", iconPath: "git/git-original.svg" },
      { name: "GitHub", iconPath: "github/github-original.svg" },
      { name: "Blender", iconPath: "blender/blender-original.svg" },
      { name: "Figma", iconPath: "figma/figma-original.svg" },
      { name: "Docker", iconPath: "docker/docker-original.svg" },
      { name: "Postman", iconPath: "postman/postman-original.svg" },
      { name: "Android Studio", iconPath: "androidstudio/androidstudio-original.svg" },
    ],
  },
];

export const projectList: ProjectRow[] = [
  {
    number: "01",
    title: "Chatbot-Based Ticketing System",
    description: "Full-stack chatbot ticket booking with real-time seat locking, JWT auth, QR e-tickets",
    techStack: "Flutter · FastAPI · MySQL",
    github: "https://github.com/karthikraja2612/conversational-ticket-booking-system",
  },
  {
    number: "02",
    title: "Livestock Health & Disease Prediction",
    description: "ML-powered disease prediction platform with real-time health insights",
    techStack: "React · FastAPI · Machine Learning",
    github: "https://github.com/karthikraja2612/LIVESTOCK-HEALTH-MANAGEMENT",
  },
  {
    number: "03",
    title: "CRM System for E-Commerce",
    description: "Customer and sales management platform with secure REST APIs",
    techStack: "Spring Boot · React · MySQL",
    github: "https://github.com/Navaneetha-Priyan/APP_DEVELOPMENT",
  },
  {
    number: "04",
    title: "Event Management System",
    description: "A web-based event management platform supporting end-to-end event creation, registration, and admin workflows with a structured REST API backend.",
    techStack: "React · Spring Boot · REST APIs · MySQL",
    github: "https://github.com/Navaneetha-Priyan/REST_API_PROJECT",
  },
  {
    number: "05",
    title: "Online Grocery Shop",
    description: "A responsive e-commerce grocery shopping website with reusable UI components, product filtering, authentication, and a persistent shopping cart.",
    techStack: "React · Styled Components · Authentication",
    github: "https://github.com/Navaneetha-Priyan/React-Project-Online-Grocery-Shop-",
  },
];
