export const personal = {
  name: "Abdullah Mahmood",
  title: "Software Engineer & Quantum ML Researcher",
  location: "Karachi, Pakistan",
  phone: "+92 302 2005341",
  email: "abdullahmahmood12004@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdullah-mahmood-592328273/",
  github: "https://github.com/abdullah5341",
  orcid: "https://orcid.org/0009-0003-3538-4438",
  orcidId: "0009-0003-3538-4438",
  about:
    "Software engineer by day, researcher by ambition. I build scalable .NET, SQL Server and Angular products for international clients, and I'm pursuing research at the edge of quantum machine learning and reliable medical AI: models that are not only accurate, but honest about what they don't know.",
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
    label: "Research",
    skills: [
      "Quantum Machine Learning",
      "Variational Circuits",
      "Reliable AI",
      "Uncertainty & Calibration",
      "Medical AI",
    ],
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
    degree: "M.Sc. Information Systems",
    institute: "INTI International University",
    location: "Nilai, Malaysia",
    start: "Aug 2026",
    end: "Aug 2027 (expected)",
    detail: "Research track: quantum ML & reliable medical AI",
  },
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
  kind: string;
  stack: string;
  start: string;
  end: string;
};

export const projects: Project[] = [
  {
    title: "Smart Inventory and Demand Forecasting",
    kind: "Data / ML",
    stack: "Data-driven inventory forecasting system",
    start: "Jul 2025",
    end: "Present",
  },
  {
    title: "Trend Analyzer",
    kind: "E-commerce",
    stack: "Shopify Development",
    start: "Jun 2025",
    end: "Jul 2025",
  },
  {
    title: "Netflix Clone",
    kind: "Frontend",
    stack: "React JS, Redux, HTML, CSS, API",
    start: "Mar 2024",
    end: "Present",
  },
  {
    title: "Football Club Website",
    kind: "Full stack",
    stack: "PHP, SQLite, JavaScript, HTML, CSS",
    start: "May 2023",
    end: "Jul 2023",
  },
  {
    title: "Mini Car Game",
    kind: "Game dev",
    stack: "Pygame",
    start: "Aug 2022",
    end: "Sep 2022",
  },
  {
    title: "Grocery Store App",
    kind: "Mobile",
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

export const researchFocus = [
  {
    icon: "ψ",
    title: "Quantum Machine Learning",
    blurb:
      "Can variational quantum circuits and quantum kernels earn their place on small, noisy, high-stakes datasets, and where do they honestly beat classical baselines?",
    topics: [
      "Variational quantum classifiers",
      "Quantum kernel methods",
      "Noise-aware training",
      "Fair classical-vs-quantum benchmarking",
    ],
  },
  {
    icon: "±",
    title: "Reliable Medical AI",
    blurb:
      "Clinical AI must know when it doesn't know. I study how to make predictions calibrated, uncertainty-aware, explainable and safe to defer to a human.",
    topics: [
      "Uncertainty quantification & calibration",
      "Selective prediction / abstention",
      "Robustness & failure analysis",
      "Explainability for clinicians",
    ],
  },
];

export const researchQuestions = [
  "Can quantum-enhanced models give useful, well-calibrated predictions when clinical data is scarce?",
  "How should a medical AI signal 'I'm not sure', and when should it hand the case to a human?",
  "What evidence (benchmarks, audits, explanations) is enough to call a clinical model trustworthy?",
];

export const researchStatus = [
  { label: "Now", value: "M.Sc. Information Systems, INTI (Malaysia)" },
  { label: "Next", value: "PhD in quantum ML / trustworthy medical AI" },
  { label: "Always", value: "Shipping production software while I research" },
];
