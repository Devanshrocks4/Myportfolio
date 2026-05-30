import {
  fullstackDev, uiUxDesign, aiTraining, performingArts,
  javascript, typescript, html, css, reactjs, python,
  tailwind, nodejs, mongodb, git, cpp, java, threejs,
  express, firebase, figma, php,
  fluentVoices, outlier,
  doorLock,
  mindeaseLogo, dynogixLogo, sustainNest,
  College, Primary,
  resume, res, specializedres, specializedresume,
  one, two, three, four, five, six, seven, eight, nine,
  ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen,
  seventeen, eighteen, twenty, twentyone, twentytwo,
  twentythree, twentyfour, twentyfive, twentysix,
} from "../assets";

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
const navLinks = [
  { id: "about",        title: "About"       },
  { id: "experience",   title: "Experience"  },
  { id: "tech",         title: "Tech Stack"  },
  { id: "softskills",   title: "Soft Skills" },
  { id: "project",      title: "Projects"    },
  { id: "education",    title: "Education"   },
  { id: "resume",       title: "Resume"      },
  { id: "achievements", title: "Achievements"},
  { id: "certificate",  title: "Certificates"},
  { id: "contact",      title: "Contact"     },
];

// ─── SERVICES (About cards) ───────────────────────────────────────────────────
const services = [
  { title: "Full Stack Developer",    icon: fullstackDev  },
  { title: "UI/UX Designer",          icon: uiUxDesign    },
  { title: "AI Training Specialist",  icon: aiTraining    },
  { title: "Acting / Singing",        icon: performingArts},
];

// ─── TECH STACK ───────────────────────────────────────────────────────────────
const technologies = [
  { name: "HTML 5",      icon: html,       category: "Frontend"              },
  { name: "CSS 3",       icon: css,        category: "Frontend"              },
  { name: "JavaScript",  icon: javascript, category: "Frontend"              },
  { name: "TypeScript",  icon: typescript, category: "Frontend"              },
  { name: "React JS",    icon: reactjs,    category: "Frontend"              },
  { name: "Tailwind CSS",icon: tailwind,   category: "Frontend"              },
  { name: "Node JS",     icon: nodejs,     category: "Backend"               },
  { name: "Express JS",  icon: express,    category: "Backend"               },
  { name: "MongoDB",     icon: mongodb,    category: "Backend"               },
  { name: "Firebase",    icon: firebase,   category: "Backend"               },
  { name: "Python",      icon: python,     category: "Programming Languages" },
  { name: "C++",         icon: cpp,        category: "Programming Languages" },
  { name: "Java",        icon: java,       category: "Programming Languages" },
  { name: "PHP",         icon: php,        category: "Programming Languages" },
  { name: "Three JS",    icon: threejs,    category: "Tools & Libraries"     },
  { name: "Git",         icon: git,        category: "Tools & Libraries"     },
  { name: "Figma",       icon: figma,      category: "Tools & Libraries"     },
];

// ─── WORK EXPERIENCE ──────────────────────────────────────────────────────────
const experiences = [
  {
    title: "Head of Information Technology",
    company_name: "The Fluent Voices Club",
    icon: fluentVoices,
    iconBg: "#1a0533",
    date: "Apr 2025 – Present",
    points: [
      "Spearheaded the organization's digital transformation, improving platform performance by 30% and SEO visibility by 20%.",
      "Architected and deployed the official Fluent Voices platform using Astro and React.js, scaling to support 500+ active users.",
      "Enhanced accessibility by 40% using Tailwind CSS and Radix UI.",
      "Reduced platform downtime by 25% through optimized Cloudflare deployment pipelines.",
    ],
  },
  {
    title: "AI Trainee",
    company_name: "Outlier",
    icon: outlier,
    iconBg: "#ffffff",
    date: "Dec 2024 – Mar 2025",
    points: [
      "Improved AI model performance through advanced data validation workflows.",
      "Processed over 10,000+ records for AI training pipelines.",
      "Coordinated annotation feedback loops and data quality analysis to enhance machine learning efficiency.",
    ],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const projects = [
  {
    name: "MindEase",
    subtitle: "AI Mental Wellness Platform",
    description: "AI-powered mental wellness platform with secure real-time communication. Features Firebase Authentication, Firestore Database, Socket.IO for real-time interaction, and middleware-based backend request handling.",
    tags: [
      { name: "React.js" },
      { name: "Node.js" },
      { name: "Firebase" },
      { name: "Socket.IO" },
      { name: "Express.js" },
    ],
    image: mindeaseLogo,
    source_code_link: "https://github.com/Devanshrocks4",
    live_demo_link: "https://mindeasewell.netlify.app/",
  },
  {
    name: "DYnoGix",
    subtitle: "AI Workflow Automation Platform",
    description: "Modular SaaS platform reducing manual operational workload by 35% through intelligent workflow automation. Features AI-driven anomaly detection and analytics dashboards improving decision-making speed by 25%.",
    tags: [
      { name: "React.js" },
      { name: "Node.js" },
      { name: "MongoDB" },
      { name: "AI/ML" },
    ],
    image: dynogixLogo,
    source_code_link: "https://github.com/Devanshrocks4",
    live_demo_link: "https://dynogix.netlify.app/",
  },
  {
    name: "Sustain Nest",
    subtitle: "Full-Stack Blogging Platform",
    description: "Scalable full-stack blogging platform supporting 100+ users with secure JWT Authentication and complete CRUD functionality. RESTful APIs and CMS for efficient backend operations.",
    tags: [
      { name: "React.js" },
      { name: "Node.js" },
      { name: "MongoDB" },
      { name: "JWT Auth" },
      { name: "REST APIs" },
    ],
    image: sustainNest,
    source_code_link: "https://github.com/Devanshrocks4",
    live_demo_link: "https://sustain-nest.lovestoblog.com/",
  },
  {
    name: "Fluent Voices",
    subtitle: "Official Club Platform",
    description: "Architected and deployed the official platform for The Fluent Voices Club using Astro and React.js. Scaled to support 500+ active users, improved SEO by 20%, and enhanced accessibility by 40% using Tailwind CSS and Radix UI.",
    tags: [
      { name: "Astro" },
      { name: "React.js" },
      { name: "Tailwind CSS" },
      { name: "Cloudflare" },
      { name: "Radix UI" },
    ],
    image: fluentVoices,
    source_code_link: "https://github.com/Devanshrocks4",
    live_demo_link: "https://fluentvoices.pages.dev/",
  },
  {
    name: "Shivam Beauty",
    subtitle: "E-Commerce Website",
    description: "Responsive e-commerce website for a beauty brand with optimized checkout flow. Product catalog, shopping cart, and mobile-first design with smooth UX.",
    tags: [
      { name: "React.js" },
      { name: "CSS" },
      { name: "Bootstrap" },
    ],
    image: sustainNest,
    source_code_link: "https://github.com/Devanshrocks4",
    live_demo_link: "https://shivambeautycollection.netlify.app/",
  },
  {
    name: "Smart Door Lock",
    subtitle: "IoT Security System",
    description: "IoT-based smart door lock and unlock system with secure authentication, remote access control, and real-time status monitoring. Features role-based access, activity logs, and hardware-software integration.",
    tags: [
      { name: "IoT" },
      { name: "Node.js" },
      { name: "React.js" },
      { name: "Hardware" },
    ],
    image: doorLock,
    source_code_link: "https://github.com/Devanshrocks4",
    live_demo_link: null,
  },
];

// ─── EDUCATION ────────────────────────────────────────────────────────────────
const education = [
  {
    degree: "Bachelor of Technology – Computer Science Engineering",
    institution: "Lovely Professional University, Punjab",
    icon: College,
    iconBg: "#E6DEDD",
    date: "Aug 2022 – Jun 2026",
    points: [
      "Currently pursuing B.Tech in Computer Science and Engineering",
      "Gaining hands-on experience in full-stack web development and AI",
      "Active participant in hackathons and technical competitions",
    ],
  },
  {
    degree: "Higher Secondary (Physics, Chemistry, Mathematics)",
    institution: "Girish Prasad Memorial School, Bareilly",
    icon: Primary,
    iconBg: "#383E56",
    date: "Apr 2020 – Jul 2021",
    points: [
      "Completed Higher Secondary Education",
      "Focused on Physics, Chemistry, and Mathematics",
    ],
  },
];

// ─── RESUME ───────────────────────────────────────────────────────────────────
const cvData = {
  general:  { title: "General Resume",    image: res,           url: resume           },
  fullstack:{ title: "Specialized Resume",image: specializedres, url: specializedresume},
};

// ─── CERTIFICATES ─────────────────────────────────────────────────────────────
const certificates = [
  { name: "Google Project Management",                            issuer: "Google",                      date: "Feb 2026",     download_link: null         },
  { name: "Introduction to Software Engineering",                 issuer: "IBM",                         date: "Aug 2025",     download_link: null         },
  { name: "Deep Learning & Generative AI with LLMs",             issuer: "DeepLearning.AI",             date: "Jul 2025",     download_link: null         },
  { name: "Database Structures with MySQL",                       issuer: "Meta",                        date: "May 2025",     download_link: null         },
  { name: "MongoDB Schema Design",                                issuer: "MongoDB",                     date: "Feb 2025",     download_link: null         },
  { name: "HTML, CSS, and JavaScript for Web Developers",        issuer: "Johns Hopkins University",    date: "Nov 2024",     download_link: twentyfour   },
  { name: "Complete Interview Preparation",                       issuer: "GeeksforGeeks",               date: "Dec 2024",     download_link: null         },
  { name: "ChatGPT Playground for Beginners: Intro to NLP AI",  issuer: "Coursera",                    date: "Dec 2022",     download_link: one          },
  { name: "Python",                                               issuer: "Neo Colab",                   date: "Jan 2023",     download_link: two          },
  { name: "Leadership Through Social Influence",                  issuer: "Coursera",                    date: "Mar 2023",     download_link: three        },
  { name: "NGO Certificate",                                      issuer: "",                            date: "Aug 2023",     download_link: four         },
  { name: "Object Oriented Programming in C++",                   issuer: "Neo Colab",                   date: "Nov 2023",     download_link: five         },
  { name: "Data Structures and Algorithms",                       issuer: "Neo Colab",                   date: "Nov 2023",     download_link: six          },
  { name: "Introduction to Generative AI",                        issuer: "Google",                      date: "Jan 2024",     download_link: seven        },
  { name: "Generative AI for Everyone",                           issuer: "DeepLearning.AI",             date: "Jan 2024",     download_link: eight        },
  { name: "Mastering DSA using C and C++",                        issuer: "Udemy",                       date: "Jan 2024",     download_link: nine         },
  { name: "GenAI for Everyone",                                   issuer: "Coursera",                    date: "Jan 2024",     download_link: ten          },
  { name: "Introduction to Large Language Models",                issuer: "Google",                      date: "Jan 2024",     download_link: eleven       },
  { name: "Generative AI Primer",                                 issuer: "Coursera",                    date: "Jan 2024",     download_link: twelve       },
  { name: "Programming in C++: A Hands-on Introduction",         issuer: "Coursera",                    date: "Feb 2024",     download_link: thirteen     },
  { name: "The Bits and Bytes of Computer Networking",           issuer: "Google",                      date: "Feb 2024",     download_link: fourteen     },
  { name: "Algorithms on Strings",                                issuer: "Coursera",                    date: "Feb 2024",     download_link: fifteen      },
  { name: "Prompt Engineering for ChatGPT",                      issuer: "Coursera",                    date: "Feb 2024",     download_link: sixteen      },
  { name: "Learn to Code with AI",                               issuer: "Coursera",                    date: "Apr 2024",     download_link: seventeen    },
  { name: "ChatGPT for Beginners: Save time with Excel",        issuer: "Coursera",                    date: "Apr 2024",     download_link: eighteen     },
  { name: "Generative AI with Large Language Models",           issuer: "DeepLearning.AI",             date: "Apr 2024",     download_link: twenty       },
  { name: "Dynamic Programming, Greedy Algorithms",             issuer: "Coursera",                    date: "Apr 2024",     download_link: twentyone    },
  { name: "Approximation Algorithms & Linear Programming",      issuer: "Coursera",                    date: "Apr 2024",     download_link: twentytwo    },
  { name: "Server Side JavaScript with Node.js",                issuer: "Coursera",                    date: "May 2024",     download_link: twentythree  },
  { name: "Build AI Apps with ChatGPT, Dall-E & GPT-4",        issuer: "Coursera",                    date: "May 2024",     download_link: twentyfive   },
  { name: "ChatGPT Advanced Data Analysis",                     issuer: "Coursera",                    date: "May 2024",     download_link: twentysix    },
];

export { services, technologies, certificates, experiences, projects, cvData, education, navLinks };
