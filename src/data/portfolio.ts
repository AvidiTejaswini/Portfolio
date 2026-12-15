export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  type: "Full-Time" | "Internship";
  location?: string;
  highlights: string[];
  projects?: { name: string; detail: string }[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  group: "Company" | "Academic" | "Internship";
  category: "Full Stack" | "AI & ML" | "Web & Mobile";
  period?: string;
  featured: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentFrom: string;
  accentTo: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  kind: "Certification" | "Training" | "Course" | "Achievement";
  year?: string;
  detail: string;
}

export const PROFILE = {
  name: "Avidi Tejaswini",
  shortName: "Tejaswini",
  title: "Software Developer | Full Stack Developer | AI Engineer",
  roles: [
    "Software Developer",
    "Full Stack Developer",
    "AI & ML Engineer",
  ],
  company: "Musquare Technologies Pvt. Ltd.",
  currentRole: "Software Developer",
  experiencePeriod: "August 2026 – Present",
  location: "Hyderabad, Telangana, India",
  email: "aviditejaswini@gmail.com",
  phone: "+91-7569597928",
  linkedin: "https://linkedin.com/in/aviditejaswini",
  github: "https://github.com/AvidiTejaswani",
  resumePath: "/resume/Avidi_Tejaswini_Resume.pdf",
  summary:
    "Software Developer working on full-stack application development, building responsive user interfaces, backend APIs, database integrations, and scalable software applications. Passionate about Artificial Intelligence, Machine Learning, Large Language Models, RAG applications, and AI-powered solutions.",
  extendedSummary:
    "Strong foundation in Python, Java, JavaScript, SQL, React.js, Node.js, Express.js, and MongoDB, paired with hands-on experience in AI/ML and NLP using TensorFlow, Scikit-learn, Pandas, and NumPy, and exposure to Generative AI, LLMs, Prompt Engineering, RAG, LangChain, LangGraph, and AI Agents.",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "musquare",
    role: "Software Developer",
    company: "Musquare Technologies Pvt. Ltd.",
    duration: "August 2026 – Present",
    type: "Full-Time",
    location: "Hyderabad, India",
    highlights: [
      "Full-stack application development across frontend interfaces, backend services, REST APIs, and databases.",
      "Backend API development, database operations, validation, debugging, testing, and deployment.",
      "Responsive frontend development focused on usability and cross-device reliability.",
    ],
    projects: [
      {
        name: "SwasthPro – Healthcare & Appointment Platform",
        detail:
          "Connecting patients, hospitals, and doctors through doctor and hospital search, real-time doctor availability, and appointment booking.",
      },
      {
        name: "HRM – Human Resource Management System",
        detail:
          "Contributing to HRM application development including REST APIs, database operations, validation, testing, debugging, and deployment.",
      },
    ],
    tags: ["Full-Stack", "REST APIs", "Databases", "Testing", "Deployment"],
  },
  {
    id: "skill-dzire",
    role: "Web Development Intern",
    company: "Skill Dzire",
    duration: "2025",
    type: "Internship",
    highlights: [
      "Built and styled responsive web application interfaces and practiced modern frontend workflows.",
    ],
    tags: ["Web Development", "Frontend", "Responsive UI"],
  },
  {
    id: "google-android",
    role: "Android Developer Virtual Internship",
    company: "Google for Developers",
    duration: "2024",
    type: "Internship",
    highlights: [
      "Completed structured virtual internship modules covering Android application architecture and mobile UI.",
    ],
    tags: ["Android", "Mobile Development"],
  },
  {
    id: "aws-ai-ml",
    role: "AI-ML Virtual Internship",
    company: "AWS Academy",
    duration: "2024",
    type: "Internship",
    highlights: [
      "Recognized as Top Performer in the AWS Academy AI-ML Virtual Internship.",
      "Applied cloud-based machine learning concepts and model training workflows.",
    ],
    tags: ["AI/ML", "AWS", "Top Performer"],
  },
  {
    id: "blue-prism",
    role: "Intelligent Automation Virtual Internship",
    company: "SS&C Blue Prism",
    duration: "2023",
    type: "Internship",
    highlights: [
      "Explored enterprise process automation concepts and intelligent workflow design.",
    ],
    tags: ["Automation", "Workflows"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "swasthpro",
    title: "SwasthPro",
    subtitle: "Healthcare and Appointment Platform",
    group: "Company",
    category: "Full Stack",
    period: "Aug 2026 – Present",
    featured: true,
    description:
      "Production healthcare platform at Musquare Technologies connecting patients, hospitals, and doctors through doctor/hospital search, real-time availability, and appointment booking.",
    highlights: [
      "Doctor and hospital search with availability-based filtering",
      "End-to-end appointment booking workflow",
      "Real-time doctor availability tracking",
      "Patient and hospital management modules",
      "REST API integration, testing, debugging, and deployment",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "REST APIs", "Databases"],
    accentFrom: "#a97291",
    accentTo: "#eea89b",
  },
  {
    id: "hrm",
    title: "HRM Platform",
    subtitle: "Human Resource Management System",
    group: "Company",
    category: "Full Stack",
    period: "Aug 2026 – Present",
    featured: true,
    description:
      "Enterprise Human Resource Management application developed at Musquare Technologies, covering backend APIs, database operations, validation, testing, debugging, and deployment.",
    highlights: [
      "REST API development and backend integration",
      "Database operations and input validation",
      "Application testing, debugging, and deployment",
      "Responsive frontend workflows for HR operations",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "REST APIs", "SQL / MongoDB"],
    accentFrom: "#c9837f",
    accentTo: "#a97291",
  },
  {
    id: "mushroom-mandi",
    title: "Mushroom Mandi",
    subtitle: "B2B & B2C Marketplace & E-Commerce Platform",
    group: "Company",
    category: "Full Stack",
    period: "2026",
    featured: true,
    description:
      "Full-stack B2B and B2C agri-tech marketplace and e-commerce platform with dedicated Buyer, Seller, and Admin workflows and REST API integration.",
    highlights: [
      "Buyer, Seller, and Admin role-based workflows",
      "Product catalog, order management, and REST API integration",
      "Responsive full-stack frontend and database operations",
    ],
    techStack: ["React.js", "Next.js", "Node.js", "Tailwind CSS"],
    accentFrom: "#a97291",
    accentTo: "#f7b7c2",
  },
  {
    id: "smartkart",
    title: "SmartKart",
    subtitle: "Full-Stack E-Commerce Application",
    group: "Academic",
    category: "Web & Mobile",
    period: "2025",
    featured: true,
    description:
      "A cross-platform e-commerce web and mobile application built with the MERN stack and React Native, featuring secure JWT authentication and full shopping cart workflows.",
    highlights: [
      "JWT-based user authentication and role-based access",
      "Product catalog management and category browsing",
      "Interactive shopping cart and order flow",
      "Cross-platform support with React.js and React Native",
      "REST API integration with MongoDB persistence",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "React Native", "Node.js", "JWT"],
    githubUrl: "https://github.com/AvidiTejaswani/SmartKart--Shopping-Application.git",
    accentFrom: "#c9837f",
    accentTo: "#f7b7c2",
  },
  {
    id: "mental-health-nlp",
    title: "Detecting Mental Disorders Using Social Media",
    subtitle: "NLP & Machine Learning Classification Pipeline",
    group: "Academic",
    category: "AI & ML",
    period: "Nov 2024 – Apr 2025",
    featured: true,
    description:
      "An end-to-end NLP and machine learning pipeline designed to analyze social media text, extract sentiment and TF-IDF features, and classify linguistic patterns related to anorexia.",
    highlights: [
      "Text preprocessing, tokenization, and sentiment analysis pipeline",
      "TF-IDF feature engineering on social media datasets",
      "Trained and evaluated classification models with TensorFlow & Scikit-learn",
      "Focused on identifying linguistic markers associated with anorexia",
    ],
    techStack: ["Python", "NLP", "TensorFlow", "Scikit-learn", "TF-IDF", "Pandas", "NumPy"],
    accentFrom: "#a97291",
    accentTo: "#f6c4e0",
  },
  {
    id: "intern-skill-dzire",
    title: "Web Development Intern",
    subtitle: "Skill Dzire • Virtual Internship",
    group: "Internship",
    category: "Full Stack",
    period: "2025",
    featured: true,
    description:
      "Built and styled responsive web application interfaces and practiced modern frontend development workflows.",
    highlights: [
      "Responsive web UI design and layout implementation",
      "Modern frontend component and styling workflows",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    accentFrom: "#a97291",
    accentTo: "#eea89b",
  },
  {
    id: "intern-google-android",
    title: "Android Developer Virtual Internship",
    subtitle: "Google for Developers",
    group: "Internship",
    category: "Web & Mobile",
    period: "2024",
    featured: true,
    description:
      "Completed structured virtual internship modules covering Android application architecture and mobile user interfaces.",
    highlights: [
      "Android application architecture and lifecycle",
      "Mobile UI layout and interactive components",
    ],
    techStack: ["Android", "Mobile UI", "App Architecture"],
    accentFrom: "#c9837f",
    accentTo: "#f7b7c2",
  },
  {
    id: "intern-aws-aiml",
    title: "AI-ML Virtual Internship",
    subtitle: "AWS Academy • Top Performer",
    group: "Internship",
    category: "AI & ML",
    period: "2024",
    featured: true,
    description:
      "Recognized as Top Performer in the AWS Academy AI-ML Virtual Internship, applying cloud-based machine learning concepts and model training workflows.",
    highlights: [
      "Top Performer recognition in cohort",
      "Cloud-based machine learning and model training workflows",
    ],
    techStack: ["AWS", "Machine Learning", "Python"],
    accentFrom: "#a97291",
    accentTo: "#f6c4e0",
  },
  {
    id: "intern-blue-prism",
    title: "Intelligent Automation Virtual Internship",
    subtitle: "SS&C Blue Prism",
    group: "Internship",
    category: "Full Stack",
    period: "2023",
    featured: false,
    description:
      "Explored enterprise process automation concepts and intelligent workflow design.",
    highlights: [
      "Enterprise process automation fundamentals",
      "Intelligent workflow design and execution",
    ],
    techStack: ["Automation", "Workflows"],
    accentFrom: "#c9837f",
    accentTo: "#eea89b",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "dp-700",
    title: "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
    issuer: "Microsoft",
    kind: "Certification",
    detail: "Implementing Data Engineering Solutions Using Microsoft Fabric.",
  },
  {
    id: "aws-cp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "AWS",
    kind: "Certification",
    detail: "Cloud architecture, core AWS services, security, and cloud concepts.",
  },
  {
    id: "ml-ibm",
    title: "Machine Learning with Python",
    issuer: "IBM",
    kind: "Course",
    detail: "Supervised & unsupervised ML algorithms and Python model evaluation.",
  },
  {
    id: "ds-ibm",
    title: "Data Science",
    issuer: "IBM SkillsBuild",
    kind: "Course",
    detail: "Data analysis, visualization, and foundational data science workflows.",
  },
  {
    id: "spring-boot",
    title: "REST API Implementation with Spring Boot",
    issuer: "Technical Course",
    kind: "Course",
    detail: "Designing and implementing RESTful web services using Java and Spring Boot.",
  },
  {
    id: "novitech-fsd",
    title: "Full-Stack Development",
    issuer: "Novitech R&D Pvt. Ltd.",
    kind: "Training",
    detail: "End-to-end web application development across frontend, backend, and databases.",
  },
  {
    id: "elements-ai",
    title: "Elements of AI",
    issuer: "University of Helsinki",
    kind: "Course",
    detail: "Core principles of artificial intelligence, search, and machine learning.",
  },
  {
    id: "top-performer",
    title: "Top Performer – AWS Academy AI-ML Virtual Internship",
    issuer: "AWS Academy",
    kind: "Achievement",
    year: "2024",
    detail: "Recognized among top-performing participants in the AI-ML virtual internship cohort.",
  },
  {
    id: "web-automation-workshop",
    title: "Led Web Automation Workshop for 80+ Engineering Students",
    issuer: "Technical Leadership",
    kind: "Achievement",
    detail: "Conducted an interactive hands-on workshop teaching web automation to 80+ students.",
  },
];
