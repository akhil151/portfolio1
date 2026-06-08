export const profileData = {
  name: "AKHILESH M P",
  title: "AI & Full-Stack Systems Engineer",
  tagline: "Engineering production-grade AI systems and full-stack architectures from experimentation to scale.",
  photoUrl: "/profile.jpg", // We will embed the photo from workspace if possible, or render a premium gradient placeholder with his headshot overlaid
  email: "akhilesh.mp2024aiml@sece.ac.in",
  phone: "+91 9791485630",
  githubUrl: "https://github.com/akhil151",
  linkedinUrl: "https://www.linkedin.com/in/akhilesh-m-p/",
  leetcodeUrl: "https://leetcode.com/u/akhil_0025/",
  resumeUrl: "/resume.pdf", // Standard download link
  
  about: {
    statement: "I design and build intelligent systems that bridge the gap between AI experimentation and robust full-stack production software. With a background in Computer Science and AIML, I focus on building responsive collaborative platforms, data-driven ML forecasting systems, and agentic workflows that solve tangible, real-world problems. My engineering philosophy prioritizes architecture cleanlines, performance, and deterministic output in AI applications.",
    snapshotMetrics: [
      { label: "LeetCode Solved", value: "141", detail: "Top 20% consistency" },
      { label: "Git Repositories", value: "37", detail: "Active open-source contributions" },
      { label: "Hackathon Wins", value: "Creatathon 1st Place", detail: "Rapid system prototyping" },
      { label: "Academic Standout", value: "8.23 CGPA", detail: "B.E. CSE (AI & ML)" }
    ]
  },

  projects: [
    {
      id: "nivesh",
      title: "Nivesh.ai",
      repoName: "ai-verse",
      githubUrl: "https://github.com/akhil151/ai-verse",
      demoUrl: "https://nivesh-ai.vercel.app", // Fallback or active
      tagline: "Multilingual AI funding advisor using Gemini-powered RAG for early-stage Indian startups.",
      problem: "Early-stage founders in non-metro regions of India struggle to access professional venture funding advice due to language barriers, complex term-sheet jargon, and fragmented regulatory knowledge.",
      impact: "Developed a multilingual agent that accurately answers regulatory, scaling, and investment questions with zero hallucination. Reduced search friction for legal compliance from days to seconds.",
      techStack: ["Gemini Pro", "LangChain", "Vector Embeddings", "PineconeDB", "React.js", "Node.js", "Express"],
      challenges: [
        "Language Ambiguity: Startups frequently mix Hindi, Tamil, and English (code-switching). Parsing hybrid queries while maintaining accurate retrieval context was a core issue.",
        "Precision in Term Sheets: Legal text chunking often cuts critical validation clauses, leading to wrong funding advice."
      ],
      decisions: [
        "Decision: Replaced standard sentence chunking with parent-document retrieval to preserve legal context.",
        "Decision: Selected Gemini-1.5-Flash for multi-lingual parsing due to its superior multilingual system prompt instructions."
      ],
      learnings: "RAG is 90% data formatting. Clean chunking and metadata filtering outperform complex model tuning.",
      architecture: {
        steps: [
          { name: "User Query", desc: "Multilingual or English code-switched question about funding." },
          { name: "Embedding Pipeline", desc: "Query vectorized using text-embedding-004." },
          { name: "Vector Database", desc: "Similarity search matches semantic nodes in Pinecone." },
          { name: "Context Assembly", desc: "Reconstructs parent clauses for precise regulation context." },
          { name: "Gemini Reasoning", desc: "Executes final synthesis under constraints: no hallucinations." },
          { name: "Final Advice", desc: "Generates step-by-step guidance in founder's native language." }
        ]
      }
    },
    {
      id: "commercialhub",
      title: "CommercialHub",
      repoName: "retail-ai-for-bharat",
      githubUrl: "https://github.com/akhil151/retail-ai-for-bharat",
      demoUrl: "https://commercialhub-demo.vercel.app",
      tagline: "Retail AI stock optimization with drift-aware model governance and rollback registries.",
      problem: "Small and medium retailers lose 15-20% revenue annually due to misaligned inventory (overstocking perishables vs. understocking popular items) and unable to detect shifting demand trends.",
      impact: "Achieved 91.2% demand forecasting accuracy. Implemented automated model retraining triggering when prediction drift exceeds the 0.05 threshold.",
      techStack: ["XGBoost", "Python Scikit-Learn", "FastAPI", "MongoDB", "React", "ChartJS"],
      challenges: [
        "Prediction Drift: Sudden seasonal shifts rendered the demand forecasting models inaccurate, leading to stock discrepancies.",
        "Model Registry Rollbacks: Restoring a previous model manually during failures took hours, causing API downtimes."
      ],
      decisions: [
        "Decision: Implemented Kolmogorov-Smirnov drift test on server metrics to automatically trigger alert hooks.",
        "Decision: Structured an active-passive hot-swappable model directory in MongoDB registry for instant rollbacks."
      ],
      learnings: "Production ML requires model observability. An average model with great drift detection is safer than an unmonitored state-of-the-art model.",
      architecture: {
        steps: [
          { name: "Retail Transactions", desc: "Streams sales and stock metrics in real-time." },
          { name: "Feature Engine", desc: "Aggregates rolling averages and seasonal parameters." },
          { name: "XGBoost Core", desc: "Runs inference to predict next-week inventory demand." },
          { name: "Drift Monitor", desc: "Runs statistical test comparing inference distribution to train data." },
          { name: "Model Registry", desc: "Validates active version. Stores historical rollbacks." },
          { name: "Analytics Dashboard", desc: "Visualizes stock levels, alerts, and model status." }
        ]
      }
    },
    {
      id: "collabspace",
      title: "CollabSpace",
      repoName: "collab1",
      githubUrl: "https://github.com/akhil151/collab1",
      demoUrl: "https://collab1-mu.vercel.app",
      tagline: "High-performance collaborative canvas with real-time whiteboard drawing and task boards.",
      problem: "Traditional task boards lack dynamic, visual layout flexibility, while virtual whiteboards lack project management integrations (Kanban/tasks), forcing teams to bounce between multiple tools.",
      impact: "Supports concurrent drawing and task updates with under 30ms latency. Implemented client-side visual path interpolation to maintain smooth drawings on slow networks.",
      techStack: ["Node.js", "Express", "WebSocket (WS)", "React", "HTML5 Canvas", "MongoDB"],
      challenges: [
        "State Synchronization: Broadcasting every single mouse coordinate created network congestion, dropping socket frames.",
        "Permission Conflict: Concurrent edits to Kanban cards created race conditions on write operations."
      ],
      decisions: [
        "Decision: Designed client-side coordinate throttling (16ms throttle) and bezier curve interpolation to minimize socket payloads.",
        "Decision: Implemented optimistic client updates paired with MongoDB document version locking."
      ],
      learnings: "WebSocket design should focus on data minimization. Throttling and smooth client curves make visual sync beautiful.",
      architecture: {
        steps: [
          { name: "Canvas / Board UI", desc: "React capture of user drawing events and Kanban drag-drops." },
          { name: "Coordinate Throttling", desc: "Throttles drawings to 60hz, interpolating paths locally." },
          { name: "WebSocket Server", desc: "Brokers updates using lightweight JSON packets." },
          { name: "Conflict Resolver", desc: "Resolves workspace race conditions using vector clocks." },
          { name: "MongoDB Persistence", desc: "Periodically flushes board state to prevent DB write-amplification." },
          { name: "Collaborators Sync", desc: "Instantly re-renders changes on other screens within 30ms." }
        ]
      }
    },
    {
      id: "personalllm",
      title: "personalLLM",
      repoName: "personalLLM",
      githubUrl: "https://github.com/akhil151/personalLLM",
      demoUrl: "#",
      tagline: "Local LLM orchestrator and custom agentic workflow builder.",
      problem: "API bills for LLMs can spiral out of control for personal automations, while hosting local LLMs lacks easy visual tools to route agents, use local memory, and interface with system scripts.",
      impact: "Created an agent orchestrator interface supporting Ollama local model routing, achieving zero-cost execution for standard system automation tasks.",
      techStack: ["Ollama", "Llama 3", "TypeScript", "Node.js", "React", "Vector Storage"],
      challenges: [
        "Latency in Local Inference: Local model execution is GPU-heavy and can stall the node pipeline if not managed asynchronously.",
        "Context Memory Management: Local context windows fill up quickly, degrading local model response quality."
      ],
      decisions: [
        "Decision: Decoupled model inference requests using an event-driven worker queue.",
        "Decision: Implemented rolling summarization memory instead of raw historical message dumps."
      ],
      learnings: "Local LLMs are highly viable for utility tasks if you prune their memory and manage context sizes carefully.",
      architecture: {
        steps: [
          { name: "User Prompt", desc: "Triggers execution of an agentic workflow." },
          { name: "Agent Orchestrator", desc: "Determines model tasks and tool requirements." },
          { name: "Tool Router", desc: "Matches tasks to system scripts or local files." },
          { name: "Local LLM Host", desc: "Routes optimized prompts to Ollama (Llama 3)." },
          { name: "Summarized Memory", desc: "Maintains rolling context to save compute resources." },
          { name: "Agent Action", desc: "Executes files edits, web checks, or returns text response." }
        ]
      }
    },
    {
      id: "leafdisease",
      title: "LeafDisease Classifier",
      repoName: "leaf-disease",
      githubUrl: "https://github.com/akhil151/leaf-disease",
      demoUrl: "https://github.com/akhil151/leaf-disease",
      tagline: "Computer vision application for deep-learning crop leaf disease identification.",
      problem: "Farmers lose millions in crop yield due to delayed crop disease diagnosis. Accessible computer vision tools are needed to classify diseases instantly from field photos.",
      impact: "Constructed a convolutional classification pipeline achieving 89.5% categorization accuracy across common crop leaf spots and blights.",
      techStack: ["PyTorch", "CNN", "FastAPI", "TypeScript", "TailwindCSS", "React"],
      challenges: [
        "Image Noise: Farm photos have background dirt, varied lighting, and shadows, which confuse traditional CNNs.",
        "Inference Performance: Running heavy CNN models in real-time web nodes creates load spikes."
      ],
      decisions: [
        "Decision: Built custom preprocessing layers (Contrast Stretching and Otsu's Thresholding) to isolate leaves.",
        "Decision: Exported the PyTorch model to ONNX runtime for ultra-fast, low-memory inference execution on server nodes."
      ],
      learnings: "Image preprocessing is just as critical as model depth. Cleaning image noise improves accuracy by 10-15% without adding parameter weight.",
      architecture: {
        steps: [
          { name: "Leaf Photo Upload", desc: "User uploads leaf image through clean React client." },
          { name: "Preprocessing Layer", desc: "Normalizes contrast, applies thresholding to crop leaf segment." },
          { name: "Feature Extraction", desc: "CNN layers analyze texture, spot shapes, and discoloration." },
          { name: "ONNX Runtime", desc: "Runs light-weight prediction using optimized model weights." },
          { name: "Classification", desc: "Identifies disease category (e.g. Early Blight, Rust, Healthy)." },
          { name: "Treatment Advice", desc: "Displays mitigation procedures and product options." }
        ]
      }
    }
  ],

  githubStats: {
    totalRepos: 37,
    focusBreakdown: [
      { category: "AI & Machine Learning", percentage: 40, count: 15, color: "text-cyber-cyan" },
      { category: "Full-Stack Development", percentage: 40, count: 15, color: "text-cyber-violet" },
      { category: "Systems & Utilities", percentage: 20, count: 7, color: "text-cyber-emerald" }
    ],
    languages: [
      { name: "JavaScript / Node.js", percentage: 35, color: "bg-yellow-500" },
      { name: "TypeScript", percentage: 28, color: "bg-blue-500" },
      { name: "Python (ML Core)", percentage: 22, color: "bg-green-500" },
      { name: "Java", percentage: 10, color: "bg-red-500" },
      { name: "C / C++", percentage: 5, color: "bg-purple-500" }
    ],
    advancedRepos: [
      { name: "leaf-disease", reason: "Complex convolutional deep-learning pipeline with optimized ONNX execution." },
      { name: "retail-ai-for-bharat", reason: "XGBoost deployment with custom drift monitors and model rollbacks." },
      { name: "personalLLM", reason: "Modular local agentic router using Ollama models and context summarization." },
      { name: "DTPapp", reason: "Structured system matching design thinking primings with interactive layouts." }
    ],
    // Activity mockup (we'll draw a beautiful dark grid)
    activityIntensity: [4, 2, 0, 1, 5, 2, 4, 3, 5, 1, 0, 4, 3, 2, 4, 5, 3, 2, 1, 4, 5, 3, 4, 0, 2, 4, 3, 5, 2, 4, 3, 1, 4, 5, 2]
  },

  leetcodeStats: {
    totalSolved: 141,
    easy: 77,
    medium: 55,
    hard: 9,
    acceptanceRate: "76.4%",
    problemSolvingDNA: [
      { skill: "Arrays & Hashing", value: 45, max: 50 },
      { skill: "Two Pointers / Sl. Window", value: 30, max: 40 },
      { skill: "Trees & Graphs (BFS/DFS)", value: 35, max: 40 },
      { skill: "Dynamic Programming", value: 25, max: 40 },
      { skill: "Greedy / Backtracking", value: 18, max: 30 },
      { skill: "Sorting & Search", value: 28, max: 30 }
    ]
  },

  certifications: [
    {
      title: "Deloitte Data Analytics Job Simulation",
      issuer: "Forage",
      year: "2026",
      category: "Professional Development",
      credentialUrl: "#"
    },
    {
      title: "Design Thinking: A Primer (Elite Badge)",
      issuer: "NPTEL, IIT Madras",
      year: "2026",
      score: "80%",
      category: "Professional Development",
      credentialUrl: "#"
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL, IIT Madras",
      year: "2025",
      score: "57%",
      category: "AI & ML",
      credentialUrl: "#"
    },
    {
      title: "Java Learning Explorer Badge",
      issuer: "Oracle",
      year: "2025",
      category: "Programming",
      credentialUrl: "#"
    },
    {
      title: "Introduction to Python",
      issuer: "Udemy",
      year: "2025",
      category: "Programming",
      credentialUrl: "#"
    },
    {
      title: "DSA Basics in C++",
      issuer: "Udemy",
      year: "2025",
      category: "Programming",
      credentialUrl: "#"
    }
  ],

  timeline: [
    {
      id: 1,
      period: "2026 - Present",
      title: "Core AI & ML Development",
      organization: "Sri Eshwar College of Engineering",
      desc: "Deepened engineering credentials with IIT Madras certifications in Machine Learning and Design Thinking. Built advanced AI systems including leaf disease convolutional classifers and local agent orchestrators (personalLLM)."
    },
    {
      id: 2,
      period: "2025",
      title: "Full-Stack Development Internship",
      organization: "EduCentro",
      desc: "Rigorous MERN stack internship. Developed collaborative whiteboard engines (CollabSpace) with custom coordinate throttling and vector-clock sync."
    },
    {
      id: 3,
      period: "2025",
      title: "Creatathon Hackathon - 1st Place",
      organization: "Creatathon",
      desc: "Designed and built a functional full-stack web application in 24 hours under intense resource constraints. Won 1st place for usability and clean code design."
    },
    {
      id: 4,
      period: "2025",
      title: "SCI-FIXX - 3rd Place",
      organization: "SCI-FIXX Competition",
      desc: "National bug-fixing competition. Diagnosed and fixed complex memory leaks, asynchronous race conditions, and logical flaws in pre-existing codebases."
    },
    {
      id: 5,
      period: "2024 - 2028",
      title: "B.E. Computer Science (AI & ML)",
      organization: "Sri Eshwar College of Engineering",
      desc: "Focusing on data structures, algorithms, machine learning models, and production system designs. Maintained a CGPA of 8.23."
    },
    {
      id: 6,
      period: "2023 - 2024",
      title: "Higher Secondary School (HSC) - 92.3%",
      organization: "ST. ANTONY'S Matriculation Higher Secondary School",
      desc: "Achieved high honors in Physics, Chemistry, Mathematics, and Computer Science."
    }
  ]
};
