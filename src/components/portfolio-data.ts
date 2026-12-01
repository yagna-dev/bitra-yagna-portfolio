export const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const skillGroups = [
  {
    title: "Languages",
    number: "01",
    skills: ["Java", "Python", "C", "JavaScript (ES6+)", "SQL"],
  },
  {
    title: "Web Technologies",
    number: "02",
    skills: ["React.js", "HTML5", "CSS3", "DOM Manipulation", "REST APIs"],
  },
  {
    title: "Core Concepts",
    number: "03",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOPs)",
      "Operating Systems",
      "RDBMS",
    ],
  },
  {
    title: "Developer Tools",
    number: "04",
    skills: ["Git", "GitHub", "VS Code", "Salesforce Developer Console", "Alteryx Designer"],
  },
] as const;

export const projects = [
  {
    number: "01",
    title: "Placement Eligibility Filter",
    year: "2025",
    visual: "placement",
    tags: ["React.js", "JavaScript"],
    highlights: [
      "Engineered a dynamic filtering web tool to evaluate student eligibility against customizable academic benchmarks.",
      "Implemented complex multi-criteria logical filters in React state, streamlining placement evaluation workflows.",
      "Designed a fully responsive UI delivering seamless interaction across desktop and mobile devices.",
    ],
  },
  {
    number: "02",
    title: "SkillSwap – Student Skill Exchange Platform",
    year: "2025",
    visual: "skillswap",
    tags: ["React.js", "JavaScript"],
    highlights: [
      "Architected a collaborative peer-to-peer web application facilitating technical skill sharing among college students.",
      "Integrated dynamic search indexing and tag-based filtering to match users instantly by domain interests.",
    ],
  },
  {
    number: "03",
    title: "AI Snake Game",
    year: "2025",
    visual: "snake",
    tags: ["React.js", "JavaScript"],
    highlights: [
      "Developed an interactive web application featuring real-time collision detection logic and automated score tracking.",
      "Utilized modular component architecture and efficient React state management for fluid gameplay performance.",
    ],
  },
] as const;

export const internships = [
  {
    title: "AI for Sustainability Virtual Internship",
    organization: "1M1B & IBM SkillsBuild",
    dates: "May – July 2025",
    description:
      "Applied artificial intelligence concepts to analyze and construct predictive models for environmental data metrics.",
  },
  {
    title: "ServiceNow Virtual Internship Program",
    organization: "ServiceNow",
    dates: "May – July 2025",
    description:
      "Configured ITSM modules and explored automated enterprise cloud workflows on the ServiceNow platform.",
  },
  {
    title: "Quantum Computing & AWS Cloud Cohort",
    organization: "CSC India / AWS",
    dates: "May – July 2025",
    description:
      "Studied core quantum algorithms and explored AWS cloud infrastructure for hosting scalable web applications.",
  },
] as const;

export const education = [
  {
    institution: "Pragati Engineering College (Autonomous)",
    dates: "2024 – 2028",
    program: "B.Tech in Computer Science & Engineering",
    result: "CGPA: 8.38/10",
  },
  {
    institution: "Kendriya Vidyalaya",
    dates: "2022 – 2024",
    program: "Intermediate (CBSE)",
    result: "84.0%",
  },
] as const;

export const certifications = [
  { title: "Salesforce Platform Developer I", organization: "Salesforce", year: "2026" },
  { title: "Alteryx Designer Advanced Certification", organization: "Alteryx", year: "2026" },
  { title: "Getting Started With Cybersecurity", organization: "IBM", year: "2026" },
  { title: "Nasscom RDBMS for Data Science", organization: "FutureSkills Prime", year: "2026" },
  { title: "Python with Data Science", organization: "NPTEL", year: "2025" },
  { title: "Programming and Problem Solving", organization: "LearnTube.ai", year: "2025" },
] as const;