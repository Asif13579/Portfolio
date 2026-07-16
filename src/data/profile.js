// ============================================================================
//  👋 PERSONAL INFORMATION
// ============================================================================

export const profile = {
  // ---- Basic Identity ----
  name: "Asif Ahmad",

  // Typing animation in Hero section
  titles: [
    "AI Engineer",
    "Generative AI Developer",
    "Data Engineer",
    "Python Backend Developer",
    "PySpark & Databricks Specialist",
  ],

  location: "Delhi, India",

  email: "asifahmad561@gmail.com",

  phone: "+91 9650122272",

  // Place your resume inside public/resume.pdf
  resumeUrl: "/resume.pdf",

  // Place your image inside public/profile.jpg
  photo: "/profile.jpg",

  // ---- Social Links ----
  socials: {
    github: "https://github.com/Asif13579",
    linkedin: "https://www.linkedin.com/in/asif-ahmad-2632b41b6/",
    twitter: "",
  },

  githubUsername: "Asif13579",

  // ---- Hero Tagline ----
  tagline:
    "AI Engineer | Data Engineer | Python Developer specializing in Generative AI, RAG Applications, LangChain, PySpark, Databricks and AWS Cloud.",

  // ---- Career Summary ----
  objective:
    "Results-driven AI Engineer and Data Engineer with 9+ years of experience building enterprise-scale data platforms, scalable ETL pipelines, cloud-native analytics solutions and Generative AI applications. Experienced in LangChain, LangGraph, OpenAI, FastAPI, PySpark, Databricks and AWS for developing production-ready AI and data solutions.",
};


// ============================================================================
// ABOUT SECTION
// ============================================================================

export const about = {
  intro:
    "I'm passionate about building intelligent AI applications and scalable data platforms. My expertise spans Generative AI, Retrieval-Augmented Generation (RAG), LangChain, FastAPI, PySpark, Databricks and AWS. I enjoy solving complex engineering problems by combining modern AI technologies with robust data engineering practices.",

  highlights: [
    {
      title: "Generative AI",
      text:
        "Develop production-ready AI applications using LangChain, LangGraph, OpenAI, Gemini and RAG architectures.",
    },

    {
      title: "Data Engineering",
      text:
        "Build scalable ETL pipelines using PySpark, Databricks and SQL processing more than 5 million records daily.",
    },

    {
      title: "Cloud & Big Data",
      text:
        "Design cloud-native Data Lake architectures using AWS S3, Athena, Glue, EMR and Redshift.",
    },

    {
      title: "Backend Development",
      text:
        "Develop REST APIs using FastAPI and Flask for AI-powered enterprise applications.",
    },
  ],

  // Statistics shown on homepage

  stats: [
    {
      label: "Experience",
      value: "9+ Years",
    },

    {
      label: "Records Processed",
      value: "5M+/Day",
    },

    {
      label: "AI Projects",
      value: "10+",
    },

    {
      label: "Technologies",
      value: "30+",
    },
  ],
};

// ---- Skills (value = proficiency % for the progress bar) ----
export const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", value: 92 },
      { name: "SQL", value: 90 },
      { name: "PySpark", value: 90 },
      { name: "Spark SQL", value: 88 },
    ],
  },

  {
    category: "Data Engineering",
    items: [
      { name: "Databricks", value: 90 },
      { name: "Apache Spark", value: 90 },
      { name: "Delta Lake", value: 88 },
      { name: "ETL / ELT Pipelines", value: 92 },
      { name: "Data Lake", value: 88 },
    ],
  },

  {
    category: "Generative AI",
    items: [
      { name: "LangChain", value: 88 },
      { name: "LangGraph", value: 85 },
      { name: "OpenAI", value: 85 },
      { name: "Google Gemini", value: 82 },
      { name: "Prompt Engineering", value: 88 },
      { name: "RAG", value: 85 },
      { name: "Vector Databases", value: 82 },
    ],
  },

  {
    category: "Backend Development",
    items: [
      { name: "FastAPI", value: 88 },
      { name: "Flask", value: 85 },
      { name: "REST APIs", value: 90 },
      { name: "Pydantic", value: 82 },
    ],
  },

  {
    category: "Cloud & Big Data",
    items: [
      { name: "AWS S3", value: 88 },
      { name: "AWS Glue", value: 85 },
      { name: "AWS Athena", value: 85 },
      { name: "AWS Lambda", value: 82 },
      { name: "Amazon EMR", value: 85 },
      { name: "Redshift", value: 82 },
    ],
  },

  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", value: 85 },
      { name: "MySQL", value: 85 },
      { name: "SQL Server", value: 82 },
      { name: "Snowflake", value: 80 },
      { name: "SQLite", value: 82 },
    ],
  },

  {
    category: "DevOps & Orchestration",
    items: [
      { name: "Apache Airflow", value: 88 },
      { name: "Docker", value: 82 },
      { name: "Git", value: 90 },
      { name: "GitHub", value: 90 },
      { name: "Azure DevOps", value: 80 },
      { name: "CI/CD", value: 80 },
    ],
  },

  {
    category: "Development Tools",
    items: [
      { name: "VS Code", value: 92 },
      { name: "PyCharm", value: 88 },
      { name: "Jupyter Notebook", value: 90 },
      { name: "Postman", value: 88 },
      { name: "Linux", value: 82 },
    ],
  },
];

// ---- Projects (drawn from the Target Corporation engagement) ----
export const projects = [
  {
    name: "Scalable Retail ETL Pipelines — Target Corporation",
    problem:
      "Designed and maintained a scalable cloud-based data platform to process large volumes of retail sales, customer, and inventory data for enterprise analytics.",
    dataset: "Processed over 5 million records daily from multiple enterprise data sources.",
    tech: ["PySpark","Databricks","SQL","Python","AWS S3","Athena","Redshift","Delta Lake"],
    features: [
      "Developed scalable ETL pipelines using PySpark and Databricks.",
      "Implemented Delta Lake architecture for reliable and efficient data processing.",
      "Built automated data quality validation and monitoring framework.",
      "Optimized Spark jobs using partitioning, caching and query tuning.",
      "Integrated datasets with Redshift and Athena for business analytics."
    ],
    results: "Reduced ETL execution time by 30% while processing over 5 million records every day.",
    impact: "Enabled reliable analytics and reporting across retail business operations.",
    image: "",
    github: "https://github.com/Asif13579/SQL-Agent-using-Langchain-and-OpenAI-",
    demo: "",
  },
  {
    name: "Workflow Automation using Apache Airflow",
    problem:
      "Production ETL jobs required manual execution, dependency management and monitoring, increasing operational effort.",
    dataset: "20+ production workflows running across enterprise data pipelines.",
    tech: ["Apache Airflow","Python","Databricks","Azure DevOps","CI/CD"],
    features: [
      "Designed DAGs for automated scheduling.",
      "Implemented dependency management and retries.",
      "Configured monitoring and failure notifications.",
      "Integrated Airflow with Databricks jobs.",
      "Supported CI/CD deployment pipelines."
    ],
    results: "Reduced manual operational effort by 40% while improving workflow reliability.",
    impact: "Improved maintainability and operational efficiency of enterprise data pipelines.",
    image: "",
    github: "",
    demo: "",
  },
  {
    name: "Enterprise Data Engineering Platform",
    problem:
       "Built enterprise-grade data pipelines supporting analytics, reporting and business intelligence for retail operations.",
    dataset: "Large-scale structured and semi-structured enterprise datasets.",
    tech: ["Python","PySpark","AWS","Databricks","SQL","Git","Azure DevOps"],
    features: [
      "Designed reusable ETL framework.",
      "Implemented Spark performance tuning.",
      "Built production-ready monitoring framework.",
      "Performed SQL optimization.",
      "Collaborated with business and analytics teams."
    ],
    results: "Improved data availability by 30% and significantly reduced execution time across production workloads.",
    impact: "Provided trusted datasets powering enterprise reporting and analytics.",
    image: "",
    github: "",
    demo: "",
  },
];

// ---- Experience timeline ----
export const experience = [
  {
    role: "Data Engineer",
    org: "GlobalLogic Pvt. Ltd · Client: Expedia",
    period: "Sep 2023 — Jul 2025",
    points: [
      "Developed scalable ETL pipelines using PySpark, Databricks and SQL to process more than 5 million records daily.",
      "Designed and maintained AWS S3 Data Lake integrated with Athena and Redshift.",
      "Optimized Spark jobs through partitioning, caching and query optimization, reducing execution time by 30%.",
      "Automated 20+ production workflows using Apache Airflow.",
      "Built data quality validation and monitoring framework for production pipelines.",
      "Collaborated with analytics and business teams to deliver trusted reporting datasets."
    ],
  },
];

// ---- Certifications ----
export const certifications = [
  {
    name: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    year: "2025",
  },
  {
    name: "AWS Certified Data Engineer – Associate",
    issuer: "Amazon Web Services",
    year: "2025",
  },
  // {
  //   name: "Databricks Analyst Associate"
  //   // issuer: "NPTEL · IIT Madras — Silver Medalist 🥈",
  //   // year: "2025",
  // },
  // // {
  //   name: "AWS Certified Data Engineer – Associate",
  //   issuer: "Amazon Web Services (AWS)", // TODO: confirm exact AWS cert name & year
  //   year: "2025",
  // },
  // {
  //   name: "Databricks Certified Data Engineer Associate",
  //   issuer: "Databricks", // TODO: confirm exact Databricks cert name & year
  //   year: "2025",
  // },
];

// ---- Education timeline ----
export const education = [
  {
    degree: "Bachelor of Science (B.Sc.)",
    org: "Chaudhary Charan Singh University, Meerut",
    period: "2006 – 2009",

    points: [
      "Studied Computer Science, Programming, Database Systems and Software Engineering."
    ]
  }
];

// ---- Achievements ----
export const achievements = [
  "Processed over 5 million records daily using distributed PySpark pipelines.",
  "Reduced Spark job execution time by approximately 30% through performance tuning.",
  "Automated more than 20 enterprise workflows using Apache Airflow.",
  "Built production-ready Data Lake architecture on AWS.",
  "Developed reusable ETL frameworks improving engineering productivity.",
  "9+ years of experience across Data Engineering, Analytics and AI."
];

// ---- Blog (future articles) ----
export const blog = [
  {
    title: "Building Multi-Agent AI Applications with LangGraph",
    tag: "Generative AI",
    excerpt: "Design patterns for production-ready multi-agent systems.",
    date: "Coming Soon",
  },
  {
    title: "Building RAG Applications with LangChain & ChromaDB",
    tag: "LLM",
    excerpt: "A practical guide to Retrieval-Augmented Generation.",
    date: "Coming Soon",
  },
  {
    title: "PySpark Performance Optimization",
    tag: "PySpark",
    excerpt: "Real production techniques to optimize Spark jobs.",
    date: "Coming Soon",
  },
  {
    title: "Building Data Lakes on AWS",
    tag: "AWS",
    excerpt: "Designing scalable analytics platforms with S3, Athena and Redshift.",
    date: "Coming Soon",
  },
  {
    title: "FastAPI for AI Applications",
    tag: "Backend",
    excerpt: "Building production APIs for LLM-powered applications.",
    date: "Coming Soon",
  },
];