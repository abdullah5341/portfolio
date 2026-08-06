export const personal = {
  name: "Abdullah Mahmood",
  title: "Full Stack Developer",
  location: "Karachi, Pakistan",
  phone: "+92 302 2005341",
  email: "abdullahmahmood12004@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdullah-mahmood-592328273/",
  github: "",
  about:
    "Full Stack Developer with strong expertise in .NET and SQL Server, and hands-on experience in React, Flutter, Next.js, and Angular. Also worked as an Implementation Consultant, collaborating with international clients for requirement gathering, product deployment, and issue resolution. Skilled in building scalable architectures, managing state efficiently, and delivering reliable, user-centric applications.",
};

export const skillGroups = [
  {
    label: "Languages",
    skills: ["JavaScript", "Python", "C#", "SQL", "HTML5"],
  },
  {
    label: "Frontend",
    skills: ["React.js", "Next.js", "Angular", "Flutter", "Redux"],
  },
  {
    label: "Backend & Data",
    skills: [".NET", "Node.js", "Express.js", "SQL Server", "RESTful APIs"],
  },
  {
    label: "Tools & Practices",
    skills: [
      "Azure",
      "GitHub",
      "OOP",
      "QA",
      "Project Management",
      "Implementation Consulting",
      "Teaching",
    ],
  },
];

export type Experience = {
  company: string;
  location: string;
  role: string;
  start: string;
  end: string;
  description: string;
  website?: string;
};

export const experience: Experience[] = [
  {
    company: "iSplendid",
    location: "Karachi, Pakistan",
    role: "Software Engineer",
    start: "Nov 2025",
    end: "Present",
    description:
      "Working as a .NET Developer with hands-on experience in Angular and SQL Server, responsible for building scalable web applications, integrating front-end and back-end modules, writing optimized SQL queries, fixing bugs, and ensuring smooth feature delivery across the product lifecycle.",
  },
  {
    company: "Hudasoft",
    location: "Karachi, Pakistan",
    role: "Associate Software Developer",
    start: "Jul 2025",
    end: "Oct 2025",
    description:
      "Worked as a Full Stack Developer, contributing to both front-end and back-end development while also handling quality assurance and Android UI design. Focused on writing clean, efficient code and integrating modern technologies to deliver reliable, scalable solutions, and worked directly with international clients on bugs, features, and requirements.",
    website: "https://www.hudasoft.com/",
  },
  {
    company: "NED University of Engineering and Technology",
    location: "Karachi, Pakistan",
    role: "Visiting Faculty",
    start: "Jul 2025",
    end: "Present",
    description:
      "Serving as visiting faculty, sharing industry experience and technical knowledge with students at NED University.",
  },
  {
    company: "Atlas Honda",
    location: "Karachi, Pakistan",
    role: "Final Year Design Project (FYDP)",
    start: "Apr 2024",
    end: "Apr 2025",
    description:
      "Developed a comprehensive Production Planning and Scheduling System for Atlas Autos' D.I.D Plant, aimed at bridging the gap between Pakistan's traditional industries and global Industry 4.0 standards. Introduced automation and integrated AI-driven decision-making to optimize production workflows.",
  },
  {
    company: "National Center of Artificial Intelligence",
    location: "Karachi, Pakistan",
    role: "Web Application Developer",
    start: "Apr 2024",
    end: "Jun 2024",
    description:
      "Built the front-end of a website related to OCR (Optical Character Recognition).",
  },
  {
    company: "Neuro Computation Lab, NED University",
    location: "Karachi, Pakistan",
    role: "Web Programmer",
    start: "Aug 2023",
    end: "Sep 2023",
    description:
      "Improved code efficiency and performance, making the application faster and smoother.",
  },
];

export type EducationItem = {
  degree: string;
  institute: string;
  location: string;
  start: string;
  end: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor's Degree, Computer and Information Systems",
    institute: "NED University of Engineering and Technology",
    location: "Karachi, Pakistan",
    start: "Oct 2021",
    end: "Jun 2025",
    detail: "First Division",
  },
  {
    degree: "Intermediate",
    institute: "Government Degree Science and Commerce College Block#07",
    location: "Karachi, Pakistan",
    start: "Aug 2019",
    end: "Aug 2021",
  },
  {
    degree: "Matriculation",
    institute: "The Cowasjee School",
    location: "Karachi, Pakistan",
    start: "Aug 2017",
    end: "Aug 2019",
  },
];

export type Project = {
  title: string;
  stack: string;
  start: string;
  end: string;
};

export const projects: Project[] = [
  {
    title: "Smart Inventory and Demand Forecasting",
    stack: "Data-driven inventory forecasting system",
    start: "Jul 2025",
    end: "Present",
  },
  {
    title: "Trend Analyzer",
    stack: "Shopify Development",
    start: "Jun 2025",
    end: "Jul 2025",
  },
  {
    title: "Netflix Clone",
    stack: "React JS, Redux, HTML, CSS, API",
    start: "Mar 2024",
    end: "Present",
  },
  {
    title: "Football Club Website",
    stack: "PHP, SQLite, JavaScript, HTML, CSS",
    start: "May 2023",
    end: "Jul 2023",
  },
  {
    title: "Mini Car Game",
    stack: "Pygame",
    start: "Aug 2022",
    end: "Sep 2022",
  },
  {
    title: "Grocery Store App",
    stack: "JavaScript, Android Studio",
    start: "May 2021",
    end: "Jul 2021",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  {
    title: "Professional Certificate in DevOps",
    issuer: "",
    date: "Jul 2025",
  },
  {
    title: "IC Design Summer School",
    issuer: "",
    date: "Jul – Oct 2024",
  },
  {
    title: "Back-End Web Development using JavaScript, Node.js and Express",
    issuer: "Microsoft",
    date: "Oct – Nov 2024",
  },
  {
    title: "Front-End Web Development using JavaScript and React.js",
    issuer: "GDSC KIIT Chapter",
    date: "Aug 2023",
  },
  {
    title: "Ethical Hacking: Network Exploitation",
    issuer: "Udemy",
    date: "Jun – Jul 2023",
  },
];
