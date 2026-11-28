export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TaglineSegment {
  text: string;
  bold?: boolean;
}

export interface SkillItem {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  group: string;
  items: SkillItem[];
}

export interface ExperienceEntry {
  id: string;
  title: string;
  role: string;
  date: string;
  place: string;
  bullets: string[]; // Use **phrase** for bold key phrases
  tags: string[];
}

export interface ProjectWriteupSection {
  heading: string;
  body: string;
}

export interface ProjectWriteup {
  summary: string;
  highlights: string[];
  sections: ProjectWriteupSection[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface WorkProject {
  slug: string;
  index: string;
  year: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  award?: string;
  tags: string[];
  image: string;
  writeup: ProjectWriteup;
}

export interface MoreProject {
  title: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  detail?: string;
  period?: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
}

export const site = {
  name: "Raiyyan Tanweer",
  firstName: "Raiyyan",
  lastName: "Tanweer",
  initials: "RT",
  location: "Mirzapur, India",
  metadata: {
    title: "Raiyyan Tanweer — Portfolio",
    description:
      "Computer science student building data-driven and AI projects that solve real problems.",
  },
  nav: {
    items: [
      { id: "about", label: "About", href: "#about" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "experience", label: "Experience", href: "#experience" },
      { id: "work", label: "Work", href: "#work" },
      { id: "contact", label: "Contact", href: "#contact" },
    ] satisfies NavItem[],
    resumeLabel: "Résumé PDF",
  },
  hero: {
    eyebrow: "MIRZAPUR, INDIA",
    tagline:
      "Computer science student building data-driven and AI projects that solve real problems.",
    taglineSegments: [
      { text: "Computer science student building ", bold: false },
      { text: "data-driven and AI projects", bold: true },
      { text: " that solve real problems.", bold: false },
    ] satisfies TaglineSegment[],
    primaryCta: {
      label: "See the work",
      href: "#work",
    },
    canvasCta: {
      label: "There's a far more fun version of this",
      badge: "highly recommended",
      href: "/canvas",
    },
  },
  email: "raiyyantanweer839@gmail.com",
  phone: "+91 8957354942",
  resumeSummary:
    "Computer Science Engineering student focused on software development, data science, and AI. Experienced in building Python ML forecasting pipelines, Gemini-powered Streamlit applications, full-stack compliance platforms, and Android apps.",
  links: {
    github: "https://github.com/raiyyantanweer",
    linkedin: "https://linkedin.com/in/raiyyan-tanweer-12a84b395",
    resume: "/resume.pdf",
  },
  about: {
    eyebrow: "ABOUT",
    heading: "Hi there!",
    photo: "/me.jpg",
    photoAlt: "Portrait of Raiyyan Tanweer",
    copy: "I'm a computer science student who likes turning ideas into working software. I started with C and competitive programming, and now spend most of my time in Python, data science and AI. I enjoy building voice agents, gesture-based interfaces and small games, anything where a clear idea becomes something people can actually use.",
    quote:
      "Good engineering starts with a clear problem, stays honest about the data, and proves its value when people can actually rely on it.",
  },
  skills: [
    {
      group: "Languages",
      items: [
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "Python", icon: "python" },
        { name: "JavaScript", icon: "javascript" },
      ],
    },
    {
      group: "Frontend",
      items: [
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css3" },
        { name: "React.js", icon: "react" },
      ],
    },
    {
      // TODO confirm: keep only what you actually use
      group: "Data & ML",
      items: [
        { name: "Pandas", icon: "pandas" },
        { name: "NumPy", icon: "numpy" },
        { name: "scikit-learn", icon: "scikitlearn" },
        { name: "MediaPipe", icon: "mediapipe" },
      ],
    },
    {
      group: "AI & Voice",
      items: [
        { name: "LLM APIs" },
        { name: "Voice agents" },
        { name: "Speech recognition" },
      ],
    },
    {
      group: "Tools",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "Firebase", icon: "firebase" },
        { name: "VS Code", icon: "visualstudiocode" },
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      id: "uhack-4",
      title: "UHACK 4.0",
      role: "Hackathon participant",
      date: "TODO", // TODO: add date
      place: "TODO", // TODO: add place/format
      bullets: [
        "Participated in **UHACK 4.0 Hackathon**, working on **open innovation** and **software project ideas**.",
      ],
      tags: ["Hackathon", "Open Innovation"],
    },
    {
      id: "sih",
      title: "Smart India Hackathon",
      role: "Waste-to-Value",
      date: "TODO", // TODO: add date
      place: "TODO", // TODO: add place/format
      bullets: [
        "**AI-driven industrial waste management** for **mining and metallurgy**.",
      ],
      tags: ["AI", "Sustainability"],
    },
    {
      id: "open-source-day-lab",
      title: "Open Source Day lab",
      role: "Contributor", // TODO: confirm role title
      date: "TODO", // TODO: add date
      place: "TODO", // TODO: add place/format
      bullets: [
        "**Knowledge graph** on the **Wikimedia Structured Wikipedia dataset** with a **Streamlit app** that surfaces missing connections.",
      ],
      tags: ["Python", "Streamlit", "Knowledge Graph"],
    },
    {
      id: "technical-gd",
      title: "Technical & group discussion activities",
      role: "Participant", // TODO: confirm role title
      date: "TODO", // TODO: add date
      place: "TODO", // TODO: add place/format
      bullets: [
        "Took part in **technical and group discussion activities**, building **teamwork** and **communication skills**.",
      ],
      tags: ["Communication", "Teamwork"],
    },
  ] satisfies ExperienceEntry[],
  sections: {
    toolbox: {
      eyebrow: "TOOLBOX",
      heading: "What I build with",
    },
    experience: {
      eyebrow: "EXPERIENCE",
      heading: "Where I've been",
    },
    work: {
      eyebrow: "SELECTED WORK",
      heading: "Four things worth opening",
      readMoreLabel: "Read the write-up",
      moreHeading: "More",
    },
    rest: {
      eyebrow: "THE REST OF IT",
      heading: "Education, certifications, links",
      educationLabel: "Education",
      certificationsLabel: "Certifications",
      linksLabel: "Links",
    },
  },
  work: [
    {
      slug: "aqi-forecast",
      index: "01",
      year: "2026",
      category: "Data Science",
      title: "AQI Forecasting",
      tagline: "7-day Air Quality Index forecasts for Indian cities.",
      description:
        "Predicts the Air Quality Index (AQI) of Indian cities up to 7 days ahead from today's pollutant readings and recent AQI history, comparing machine learning models against a baseline in an interactive Streamlit app.",
      tags: ["Python", "Streamlit", "scikit-learn", "XGBoost", "Pandas"],
      image: "/work/aqi-forecast.png",
      writeup: {
        summary:
          "Data science project in Python that predicts the Air Quality Index (AQI) of Indian cities up to 7 days ahead and presents forecasts and model comparisons through an interactive Streamlit app.",
        highlights: [
          "Forecasts AQI up to 7 days ahead for Indian cities including Bengaluru, Hyderabad, Jaipur, and Lucknow.",
          "Compares scikit-learn and XGBoost models against a simple baseline with evaluation figures.",
          "Includes date exploration and manual what-if modes in a live Streamlit deployment.",
        ],
        sections: [
          {
            heading: "Overview",
            body: "AQI Forecasting uses today's pollutant readings and recent AQI history to forecast air quality 1 to 7 days ahead for Indian cities.",
          },
          {
            heading: "Stack & implementation",
            body: "Built with Python, Pandas, NumPy, scikit-learn, XGBoost, Matplotlib, Seaborn, and Joblib, and served as an interactive Streamlit app.",
          },
          {
            heading: "Notes & learnings",
            body: "TODO: Add model evaluation metrics and feature engineering notes.", // TODO: add personal write-up notes
          },
        ],
        liveUrl: "https://aqi-forecast-raiyan.streamlit.app/",
        repoUrl: "https://github.com/raiyyantanweer/aqi-forecast",
      },
    },
    {
      slug: "urban-aqi-assistant",
      index: "02",
      year: "2026",
      category: "GenAI & Air Quality",
      title: "Urban Air Quality Assistant",
      tagline: "GenAI assistant helping families navigate severe winter smog.",
      description:
        "Fetches live local air quality data via Open-Meteo and uses Gemini to suggest personalized low-emission routines, indoor air quality fixes, and sustainable alternatives with English and Hindi support.",
      tags: ["Python", "Streamlit", "Gemini", "Open-Meteo", "Google Cloud Run"],
      image: "/work/urban-aqi-assistant.png",
      writeup: {
        summary:
          "A GenAI-powered Streamlit assistant that helps families and communities navigate severe winter smog with personalized daily routines, indoor air fixes, and clear explanations of each choice's impact.",
        highlights: [
          "Fetches live local AQI and 24-hour outlooks via Open-Meteo Geocoding and Air Quality APIs with manual-AQI fallback.",
          "Tailors guidance to household members, commute mode, home type, air purifier availability, cooking fuel, and heating.",
          "Includes best/worst hours cards, follow-up Q&A chat, English and Hindi output, and shareable Community mode.",
        ],
        sections: [
          {
            heading: "Overview",
            body: "Urban Air Quality Assistant combines live Open-Meteo AQI forecasts with Gemini to generate household-specific daily guidance and indoor air protection steps.",
          },
          {
            heading: "Stack & implementation",
            body: "Built with Python, Streamlit, google-genai, Requests, pytest unit tests, and Docker/Google Cloud Run deployment configuration.",
          },
          {
            heading: "Notes & learnings",
            body: "TODO: Add prompt design choices and deployment notes.", // TODO: add personal write-up notes
          },
        ],
        liveUrl: "https://urban-aqi-assistant.streamlit.app/",
        repoUrl: "https://github.com/raiyyantanweer/urban-aqi-assistant",
      },
    },
    {
      slug: "forgesense",
      index: "03",
      year: "2026",
      category: "Full-Stack SaaS",
      title: "ForgeSense",
      tagline: "Deterministic LCA and compliance platform for Indian metallurgy.",
      description:
        "Automated Life Cycle Assessment (LCA) engine for Indian metallurgy, mining, and steel enterprises to compute SEBI BRSR Core disclosures, verified EPDs, and EU CBAM export margin protection.",
      tags: ["React", "Tailwind CSS", "FastAPI", "SQLAlchemy", "Recharts"],
      image: "/work/forgesense.png",
      writeup: {
        summary:
          "Deterministic Life Cycle Assessment (LCA) and environmental compliance platform built for Indian metallurgy, mining, and steel manufacturing enterprises.",
        highlights: [
          "Computes SEBI BRSR Core Principle 6 disclosures including Scope 1, Scope 2, water withdrawal intensity, and waste recycling.",
          "Models ISO 14040/14044 mass-balance indicators using CEA India regional grid factors and benchmarks EU CBAM exposure in INR.",
          "Generates audit-grade PDF disclosures (ReportLab) and EU CBAM Annex IV Excel packages (openpyxl).",
        ],
        sections: [
          {
            heading: "Overview",
            body: "ForgeSense replaces black-box AI estimates with auditable matrix-based mass balance calculations aligned with SEBI BRSR Core, India's Green Steel Mission, and EU CBAM Regulation (EU) 2023/956.",
          },
          {
            heading: "Stack & architecture",
            body: "React 18, Vite, Tailwind CSS, Lucide React, and Recharts on the frontend with a Python FastAPI, SQLAlchemy, and PyJWT backend.",
          },
          {
            heading: "Notes & learnings",
            body: "TODO: Add architecture notes and personal build highlights.", // TODO: add personal write-up notes
          },
        ],
        repoUrl: "https://github.com/raiyyantanweer/forgeSense",
      },
    },
    {
      slug: "netflix-analysis",
      index: "04",
      year: "TODO", // TODO: confirm year
      category: "Data Story",
      title: "Everything Netflix Added",
      tagline: "A scroll through 6,234 movies and TV shows catalogued from 2008 to 2020.",
      description:
        "Broadcast-style interactive data story exploring Netflix's catalog across release split, acquisition growth, country mix, genres, directors, runtimes, and ratings.",
      tags: ["HTML", "CSS", "JavaScript", "Data Visualization"],
      image: "/work/netflix-analysis.png",
      writeup: {
        summary:
          "Interactive editorial data story analysing all 6,234 movies and TV shows in the Netflix catalog dataset from 2008 through early 2020.",
        highlights: [
          "Breaks down the 6,234 titles across movies (4,265) and TV shows (1,969), representing 293 days of movie runtime.",
          "Visualizes acquisition growth, country distribution (US, India, Japan, South Korea), genre tags, directors, runtimes, and maturity ratings.",
          "Styled as a broadcast timecode-rail story with scroll-linked runtime tracking.",
        ],
        sections: [
          {
            heading: "Overview",
            body: "Everything Netflix Added turns the 2008–2020 Netflix Movies and TV Shows dataset into an eight-chapter scroll-driven data story.",
          },
          {
            heading: "Implementation",
            body: "Built as a broadcast-style interactive web story with a live timecode rail, custom charts, and reduced-motion support.", // TODO: add Python script / chart details if applicable
          },
          {
            heading: "Notes & learnings",
            body: "TODO: Add data cleaning notes and editorial design takeaways.", // TODO: add personal write-up notes
          },
        ],
        liveUrl: "https://6a4e5aa03ab6bc1f59d5d1ba--netflexanalysis13.netlify.app/",
      },
    },
  ] satisfies WorkProject[],
  more: [
    {
      title: "FitPulse",
      description:
        "Android fitness tracker app built with Kotlin, Jetpack Compose, Room persistence, and Gemini integration.",
      tags: ["Kotlin", "Jetpack Compose", "Room", "Gemini"],
      url: "https://github.com/raiyyantanweer/FitPulse",
    },
    {
      title: "FlashcardsQuiz",
      description:
        "Android flashcards quiz app built with Kotlin, Jetpack Compose, and Room local storage.",
      tags: ["Kotlin", "Jetpack Compose", "Room"],
      url: "https://github.com/raiyyantanweer/FlashcardsQuiz",
    },
    {
      title: "MernInnovate — Open Innovation Ecosystem",
      description:
        "Concept project for an open innovation platform connecting corporates, startups, and academic institutions with a structured collaboration workflow and IP management.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    },
    {
      title: "Python Voice Assistant",
      description:
        "Voice-controlled assistant in Python that receives spoken commands and performs a range of tasks.",
      tags: ["Python", "SpeechRecognition", "pyttsx3"],
    },
  ] satisfies MoreProject[],
  education: [
    {
      degree: "B.Tech. Computer Science Engineering",
      institution: "United College of Engineering and Research",
      detail: "CGPA 7.45",
      period: "Aug 2025 – present",
    },
    {
      degree: "Class XII",
      institution: "St. Xavier School, CBSE",
      period: "2024",
    },
    {
      degree: "Class X",
      institution: "St. Xavier School",
      detail: "82.2%",
      period: "2022",
    },
  ] satisfies EducationEntry[],
  certifications: [
    {
      title: "Python for Data Science",
      issuer: "NPTEL",
    },
    {
      title: "Develop Serverless Apps with Firebase",
      issuer: "Google Cloud",
    },
    {
      title: "Amplify Your Communication Skills with Generative AI",
      issuer: "LinkedIn Learning",
    },
    {
      title: "Group Discussion Certification",
      issuer: "TCS",
    },
  ] satisfies CertificationEntry[],
  contact: {
    headingLine1: "Let's build",
    headingLine2: "something.",
    subline:
      "Open to internships, collaborations and interesting problems. Email is the fastest way to reach me.",
    canvasCallout: {
      heading: "Oh, and this page is the boring half.",
      description:
        "Want to explore the same projects and notes on an interactive draggable desk instead of a scrolling page?", // TODO: replace with your own copy if desired
      ctaLabel: "Open the canvas",
      note: "Only desktops supported.",
    },
  },
  footer: {
    left: "Raiyyan Tanweer · Mirzapur, India",
    right: "Thanks for scrolling all the way down :)",
    backToTopLabel: "Back to top",
  },
  canvas: {
    now: {
      eyebrow: "SNAPSHOT",
      items: [
        {
          label: "STUDYING",
          value: "B.Tech. Computer Science Engineering at United College of Engineering and Research",
        },
        {
          label: "BUILDING",
          value: "Data science, GenAI, and full-stack web & Android projects on GitHub",
        },
        {
          label: "OPEN TO",
          value: "Internships, hackathons, and interesting engineering problems",
        },
        // TODO: customize your live "Now" snapshot
      ],
    },
    typingPrompts: [
      "Good engineering starts with a clear problem and stays honest about the data.",
      "Computer science student building data-driven and AI projects that solve real problems.",
      "Drag cards around the desk, zoom with the wheel, or jump from the dock below.",
    ],
  },
} as const;
