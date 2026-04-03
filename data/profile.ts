export type Highlight = {
  title: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  summary: string;
  skills: string[];
};

export type ExperienceItem = {
  title: string;
  organization: string;
  period: string;
  responsibilities: string[];
};

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Publication = {
  title: string;
  authors: string;
  journal: string;
  year: string;
  href?: string;
};

export type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

export type ProfileMetric = {
  value: string;
  label: string;
  detail: string;
};

export type ProfileProject = {
  title: string;
  category: "Research" | "Teaching" | "Software";
  summary: string;
  outcome: string;
  stack: string[];
  href?: string;
};

export type CollaborationTrack = {
  title: string;
  audience: string;
  summary: string;
  points: string[];
};

export const profile = {
  name: "Camillus Ekene Njoku",
  location: "Enugu State, Nigeria",
  roles: ["Assistant Lecturer", "PhD Candidate", "Computer Engineer"],
  tagline: "AI research, computer engineering, and teaching shaped for measurable institutional impact.",
  summary:
    "I build and teach intelligent computing systems that connect machine learning research, secure infrastructure, and dependable software delivery for universities, research teams, and operational environments.",
  intro:
    "My work spans university teaching, applied AI research, and engineering implementation, with a focus on explainable intelligent systems, secure digital platforms, and collaborations that move from theory to usable outcomes.",
  availability:
    "Available for research collaborations, visiting academic engagements, grant-linked partnerships, and carefully selected software initiatives in AI, secure computing, and higher education technology.",
  heroMetrics: [
    {
      value: "4",
      label: "Peer-reviewed publications",
      detail: "Published work spanning intelligent systems, fraud detection, and secure networked computing.",
    },
    {
      value: "3",
      label: "Core university courses",
      detail: "Programming, problem solving, and operating systems taught with a practice-led approach.",
    },
    {
      value: "6+",
      label: "Years across academia and industry",
      detail: "Experience spanning teaching, software delivery, aviation operations, and applied research support.",
    },
  ] satisfies ProfileMetric[],
  about: {
    title: "A research-led professional profile built for universities, labs, and serious delivery teams.",
    description:
      "I combine academic depth with implementation discipline, translating machine learning, cybersecurity, and software engineering into systems that are useful, understandable, and dependable.",
    narrative: [
      "As an Assistant Lecturer and PhD Candidate in Computer Engineering, I work at the intersection of teaching, experimentation, and technical delivery. My academic path is shaped by intelligent systems research and a commitment to making complex ideas operational.",
      "Across classroom instruction, research assistance, and software development, I have built a practice that values clarity, structure, and measurable usefulness. That means turning theory into tools, models into decisions, and digital systems into dependable services.",
      "I am especially interested in intelligent systems, cybersecurity, predictive modelling, and the kinds of data-driven platforms that strengthen education, institutions, and critical operations.",
    ],
    highlights: [
      {
        title: "Research credibility",
        description:
          "My publications and postgraduate work focus on intrusion detection, predictive modelling, optimization, and intelligent decision systems with practical institutional relevance.",
      },
      {
        title: "Teaching with applied depth",
        description:
          "I teach programming, problem solving, and operating systems with an emphasis on fundamentals, real examples, and confident, transferable student capability.",
      },
      {
        title: "Engineering delivery",
        description:
          "From PHP-based web applications to analytical systems, I bring a builder's mindset to software that has to work outside the lab and beyond the prototype stage.",
      },
    ] satisfies Highlight[],
  },
  collaborationTracks: [
    {
      title: "Academic partnerships",
      audience: "Universities and research centres",
      summary:
        "A strong fit for interdisciplinary teaching, co-authored research, postgraduate supervision support, and curriculum-informed technical projects.",
      points: [
        "Lecture delivery grounded in core computer science and engineering fundamentals.",
        "Research interests aligned with intelligent systems, secure computing, and predictive modelling.",
        "Comfortable contributing to publications, seminars, and institution-facing technical initiatives.",
      ],
    },
    {
      title: "Industry collaboration",
      audience: "Labs, startups, and engineering teams",
      summary:
        "Able to contribute research thinking, systems awareness, and practical software execution to applied AI and secure digital products.",
      points: [
        "Experience connecting experimental work to deployable software and operational constraints.",
        "Comfortable in analytical, full-stack, and infrastructure-aware problem spaces.",
        "Strong communicator for mixed technical and non-technical stakeholder environments.",
      ],
    },
    {
      title: "International engagement",
      audience: "Global collaborators and visiting partners",
      summary:
        "Prepared for cross-border collaboration where clarity, rigor, and dependable communication are as important as technical skill.",
      points: [
        "Research profile designed to be legible to academic, institutional, and international audiences.",
        "Available for collaboration conversations, remote partnership, and scholarly exchange.",
        "Interested in work that advances education, institutional resilience, and intelligent systems adoption.",
      ],
    },
  ] satisfies CollaborationTrack[],
  interests: [
    "Machine Learning & Deep Learning",
    "Secure & Intelligent Computing",
    "Network Intrusion Detection Systems",
    "Predictive Modeling & Optimization Algorithms",
    "Software-Defined Networks (SDN)",
    "Data Science & Analytical Systems",
  ],
  skillGroups: [
    {
      title: "AI & Data Science",
      summary:
        "Tools and workflows for experimentation, model development, and evidence-based analysis in research and applied settings.",
      skills: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Predictive Modelling"],
    },
    {
      title: "Software Engineering",
      summary:
        "Frontend and backend web technologies used to ship responsive, practical application experiences with maintainable delivery patterns.",
      skills: ["PHP", "JavaScript", "HTML", "CSS", "Responsive Web Development"],
    },
    {
      title: "Computer Engineering",
      summary:
        "Programming and systems foundations applied across teaching, prototypes, technical diagnostics, and engineering reasoning.",
      skills: ["C++", "Operating Systems", "Problem Solving", "System Diagnostics", "Hardware Support"],
    },
    {
      title: "Research & Tooling",
      summary:
        "Supporting tools for structured data, version control, reproducible experimentation, and engineering workflow.",
      skills: ["MySQL", "Git", "Jupyter Notebook", "VS Code", "Technical Documentation"],
    },
    {
      title: "Cybersecurity & Infrastructure",
      summary:
        "Operational and support capabilities shaped by work in aviation systems, networked environments, and secure computing research.",
      skills: ["Intrusion Detection", "IT Risk Assessment", "Network Security", "Hardware Installation"],
    },
    {
      title: "Teaching & Leadership",
      summary:
        "Human-centered capabilities that help technical work land clearly in classrooms, teams, and institutions.",
      skills: ["Mentorship", "Technical Writing", "Curriculum Delivery", "Research Communication"],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      title: "Assistant Lecturer",
      organization: "Godfrey Okoye University, Nigeria",
      period: "2024-Present",
      responsibilities: [
        "Teaching CSC 102 - Introduction to Problem Solving.",
        "Teaching CSC 101 - Introduction to Programming with Python and C++.",
        "Teaching CSC 308 - Operating System.",
        "Mentoring students in foundational computer science, logical thinking, and algorithm design.",
      ],
    },
    {
      title: "PhD Research - Intelligent Systems for Predictive Modelling",
      organization: "Enugu State University of Science and Technology",
      period: "2023-Present",
      responsibilities: [
        "Developing machine-learning-based secure computing systems.",
        "Investigating intrusion detection and predictive automation methods for practical deployment contexts.",
      ],
    },
    {
      title: "Research Assistant",
      organization: "Destinet Smart Technologies, Enugu",
      period: "2022-Present",
      responsibilities: [
        "Conducting literature reviews and data-driven system analysis.",
        "Supporting ML model development, experimentation, and research documentation.",
      ],
    },
    {
      title: "Full-Stack Developer",
      organization: "Digital Dream ICT Academy",
      period: "2019-2021",
      responsibilities: [
        "Built responsive PHP-based web applications.",
        "Managed deployment, debugging, and iterative improvements for web systems.",
      ],
    },
    {
      title: "NYSC Intern",
      organization: "Nigerian Airspace Management Agency (Control Tower)",
      period: "2018-2019",
      responsibilities: [
        "Compiled meteorological flight reports and supported runway inspections.",
        "Troubleshot communication and network-related operational systems.",
      ],
    },
    {
      title: "SIWES Intern",
      organization: "NAMA ICT & Radar Unit",
      period: "2016",
      responsibilities: [
        "Maintained radar and flight control equipment.",
        "Performed system diagnostics and PC troubleshooting.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      title: "PhD in Computer Engineering (Intelligent Systems)",
      institution: "Enugu State University of Science and Technology",
      period: "2023-Present",
    },
    {
      title: "M.Eng. in Computer Engineering (Software Engineering)",
      institution: "Enugu State University of Science and Technology",
      period: "2021-2023",
      detail: "Distinction",
    },
    {
      title: "B.Eng. in Computer Engineering",
      institution: "Michael Okpara University of Agriculture, Umudike",
      period: "2012-2017",
      detail: "Second Class Honors - Upper Division",
    },
    {
      title: "SSCE",
      institution: "Mater Ecclesiae Seminary School, Nguru Aboh Mbaise, Imo State",
      period: "2004-2010",
    },
    {
      title: "FSLC",
      institution: "Ikenegbu Layout Nursery and Primary School, Owerri, Imo State",
      period: "1998-2004",
    },
  ] satisfies EducationItem[],
  publications: [
    {
      title:
        "Improving the quality of service on wireless networks using an artificial neural network-based firewall intrusion system",
      authors: "Njoku, C. E., Nwobodo, L. O., & Sada, S. M.",
      journal: "Explorematics Journal, 5(1), Article 006",
      year: "2024",
      href: "https://www.explorematicsjournal.org.ng/doc/2024/05/EXJ-V-05-N01-006.pdf",
    },
    {
      title:
        "Certificate fraud verification model using a cluster-based classification approach",
      authors: "Mohammed, S., Nwobodo, L. O., & Njoku, C. E.",
      journal: "Explorematics Journal, 5(1), Article 007",
      year: "2024",
      href: "https://www.explorematicsjournal.org.ng/doc/2024/05/EXJ-V-05-N01-007.pdf",
    },
    {
      title:
        "Greedy feature selection and decision tree algorithms for DDoS attack detection in software software-defined network",
      authors: "Nwobodo-Nzeribe, N. H., Njoku, C. E., & Shamsudeen, M. S.",
      journal: "International Journal of Research Publication and Reviews, 6(4), 204-209",
      year: "2025",
      href: "https://ijrpr.com/uploads/V6ISSUE4/IJRPR41337.pdf",
    },
    {
      title:
        "Development of a monkeypox prediction model using deep learning and Grey Wolf Optimization (GWO) algorithm",
      authors: "Nwobodo-Nzeribe, N. H., Mohammed, S. S., & Njoku, C. E.",
      journal: "International Journal of Research Publication and Reviews, 6(4), 195-203",
      year: "2025",
      href: "https://ijrpr.com/uploads/V6ISSUE4/IJRPR41336.pdf",
    },
  ] satisfies Publication[],
  projects: [
    {
      title: "Machine-learning intrusion detection research",
      category: "Research",
      summary:
        "Ongoing doctoral and publication-backed work focused on secure computing systems, DDoS detection, and firewall intelligence for modern network environments.",
      outcome:
        "Built a visible research direction around predictive security systems with peer-reviewed outputs and practical deployment relevance.",
      stack: ["Machine Learning", "Network Security", "Python", "Predictive Modelling"],
    },
    {
      title: "Certificate fraud verification modelling",
      category: "Research",
      summary:
        "A research initiative exploring cluster-based classification techniques for certificate fraud verification in data-driven validation workflows.",
      outcome:
        "Contributed to publishable fraud detection research with clear institutional relevance for trust and verification workflows.",
      stack: ["Classification", "Data Analysis", "Fraud Detection", "Research Writing"],
    },
    {
      title: "University computing instruction and mentorship",
      category: "Teaching",
      summary:
        "Structured delivery of programming, problem solving, and operating systems coursework with emphasis on clarity, foundations, and confidence-building.",
      outcome:
        "Created stronger learner support through guided instruction, practical examples, and concept-to-implementation teaching.",
      stack: ["Python", "C++", "Operating Systems", "Mentorship"],
    },
    {
      title: "Responsive web application delivery",
      category: "Software",
      summary:
        "Professional web development work building and maintaining PHP-based applications with responsive layouts and production debugging.",
      outcome:
        "Delivered usable software systems and supported deployment reliability in real operating environments outside a purely academic setting.",
      stack: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
    },
  ] satisfies ProfileProject[],
  contact: {
    description:
      "If you are planning a research collaboration, academic engagement, curriculum initiative, or software project with a strong analytical angle, I would be glad to hear about it.",
    items: [
      {
        label: "Email",
        value: "camillusnjoku@gmail.com",
        href: "mailto:camillusnjoku@gmail.com",
      },
      {
        label: "Academic Email",
        value: "camillus.njoku@gouni.edu.ng",
        href: "mailto:camillus.njoku@gouni.edu.ng",
      },
      {
        label: "Phone",
        value: "08068383476",
        href: "tel:08068383476",
      },
      {
        label: "Alt. Phone",
        value: "09014922848",
        href: "tel:09014922848",
      },
      {
        label: "Location",
        value: "Enugu State, Nigeria",
      },
      {
        label: "Referees",
        value: "Available upon request",
      },
    ] satisfies ContactItem[],
  },
} as const;
