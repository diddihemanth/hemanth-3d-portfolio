export interface ProjectArtifactTab {
  id: string;
  label: string;
  tag: string;
  caption: string;
  detail: string;
  stats: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  shortTitle: string;
  wordmark: string;
  title: string;
  category: string;
  period: string;
  role: string;
  headline: string;
  tagline: string;
  image: string;
  imageAlt: string;
  accentMode: 'reviewx' | 'backdoor' | 'mlp' | 'vr';
  stack: string[];
  overview: string;
  problem: string;
  solution: string;
  contributions: string[];
  metrics: { label: string; value: string; note?: string }[];
  artifactTabs: ProjectArtifactTab[];
  githubUrl?: string;
  demoUrl?: string;
  repoStatusNote?: string;
  layoutVariant: 'wide-left' | 'tall-right' | 'full-center' | 'wide-right';
}

export interface SkillNode {
  id: string;
  name: string;
  category: 'Languages' | 'Full-Stack' | 'AI / ML' | 'Databases' | 'Developer Tools';
  relatedProjects: string[];
  x: number;
  y: number;
  isCore?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  score: string;
}

export interface AchievementItem {
  metric: string;
  platform: string;
  title: string;
  detail: string;
  url?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  completedDate: string;
  verifyUrl: string;
  fileUrl: string;
  credentialId: string;
  skills: string[];
  summary: string;
}

export interface PublicRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  homepage: string | null;
}

export const PROFILE = {
  fullName: 'Diddi Hemanth',
  displayName: 'HEMANTH DIDDI',
  roleLine: 'Software Engineer | AI/ML Developer | Creative Technologist',
  location: 'AMARAVATI, IN',
  timezone: 'Asia/Kolkata',
  university: 'SRM University AP',
  degree: 'B.Tech in Computer Science and Engineering (AI/ML)',
  cgpa: '8.88/10',
  graduation: '2024 – 2028',
  email: 'diddihemanth28@gmail.com',
  phone: '+91 9849491147',
  socials: {
    github: 'https://github.com/diddihemanth',
    githubUsername: 'diddihemanth',
    linkedin: 'https://www.linkedin.com/in/hemanth-diddi-81797731a/',
    leetcode: 'https://leetcode.com/u/DiddiHemanth/',
    codechef: 'https://www.codechef.com/users/hemanth_2007',
  },
  resumes: {
    sde: {
      label: 'SDE Resume',
      filename: 'Diddi_Hemanth_SDE_Resume.pdf',
      url: '/docs/Diddi_Hemanth_SDE_Resume.pdf',
      focus: 'Full-Stack, FastAPI, React, TypeScript & Systems',
    },
    ml: {
      label: 'ML Resume',
      filename: 'Diddi_Hemanth_ML_Resume.pdf',
      url: '/docs/Diddi_Hemanth_ML_Resume.pdf',
      focus: 'ML Security, LLM Evaluation & PyTorch Research',
    },
  },
  spokenLanguages: [
    { language: 'English', level: 'Fluent' },
    { language: 'Telugu', level: 'Native' },
    { language: 'Tamil', level: 'Conversational' },
    { language: 'Hindi', level: 'Conversational' },
  ],
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Design & Analysis of Algorithms',
  ],
  aboutImage: '/images/about-studio.png',
  bio: 'Computer Science (AI/ML) undergraduate at SRM University AP (CGPA 8.88/10) seeking SDE and Machine Learning internship roles. I build full-stack engineering tools, reproducible ML security & regularization pipelines, LLM evaluation workflows, and interactive VR systems.',
  publicRepoCountVerified: 8,
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'SRM University AP',
    degree: 'B.Tech in Computer Science and Engineering (AI/ML)',
    location: 'Amaravati, AP',
    period: '2024 – 2028',
    score: 'CGPA: 8.88/10',
  },
  {
    institution: 'Sri Chaitanya Junior College',
    degree: 'Intermediate (MPC)',
    location: 'Tirupati, AP',
    period: '2022 – 2024',
    score: 'Score: 90.5%',
  },
  {
    institution: 'Sri Chaitanya Techno School',
    degree: 'Secondary School Certificate (Class X)',
    location: 'Tirupati, AP',
    period: '2021 – 2022',
    score: 'Score: 87.5%',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'reviewx-ai',
    index: '01',
    shortTitle: 'REVIEWX AI',
    wordmark: 'REVIEWX',
    title: 'ReviewX AI',
    category: 'LLM EVALUATION, FULL-STACK, SECURITY',
    period: 'Dec. 2026',
    role: 'Creator & Full-Stack Engineer',
    headline: 'A CODE REVIEW ENGINE BUILT TO VERIFY ITSELF.',
    tagline: 'AST static analysis fused with calibrated multi-agent LLM review & real bug benchmarking.',
    image: '/images/reviewx.jpg',
    imageAlt: 'ReviewX AI editorial artwork showing black cutting mat with vermilion layered geometric prism refracting laser line',
    accentMode: 'reviewx',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Gemini API', 'Docker'],
    overview:
      'Built and deployed a full-stack AI code review and benchmarking platform that combines deterministic AST-based static analysis with multiple specialized LLM review agents.',
    problem:
      'Raw LLM code reviewers often hallucinate bugs, miss real structural issues, and expose sensitive code or secrets when deployed without strict guardrails and quantitative benchmarking.',
    solution:
      'Engineered a layered pipeline pairing AST static checks with multi-agent LLM verification calibration, hardened with upload protections, secret redaction, rate limiting, and GitHub Actions CI backend tests.',
    contributions: [
      'Combined AST-based static analysis with multi-agent LLM review workflows powered by Gemini API.',
      'Calibrated LLM verification to raise function-level F1 from 0.19 to 0.27 across 26 real BugsInPy bugs.',
      'Hardened deployment with upload protections, automated secret redaction, and API rate limiting.',
      'Containerized services with Docker and wired GitHub Actions CI with automated backend testing.',
    ],
    metrics: [
      { label: 'BUGSINPY BENCHMARK', value: '26 BUGS', note: 'Real Python bugs evaluated' },
      { label: 'FUNCTION-LEVEL F1', value: '0.19 → 0.27', note: 'After LLM verification calibration' },
      { label: 'CI & SECURITY', value: 'HARDENED', note: 'Secret redaction + rate limiting' },
    ],
    artifactTabs: [
      {
        id: 'pipeline',
        label: 'HYBRID PIPELINE',
        tag: 'ARCHITECTURE',
        caption: 'Deterministic AST checks gate and ground every multi-agent LLM finding.',
        detail:
          'Source files are first parsed safely for structural and syntactic signals before passing redacted context into review and verification agents, reducing noise while preserving coverage.',
        stats: [
          { label: 'STATIC LAYER', value: 'AST Parser' },
          { label: 'REASONING', value: 'Multi-Agent LLM' },
          { label: 'BACKEND', value: 'FastAPI + Docker' },
        ],
      },
      {
        id: 'calibration',
        label: 'BUGSINPY EVAL',
        tag: 'BENCHMARK',
        caption: 'Quantitative verification calibration improved function-level F1 by +0.08.',
        detail:
          'Benchmarked against 26 real-world bugs from the BugsInPy suite to measure whether agentic verification reduced false positives and retained true defects.',
        stats: [
          { label: 'BASELINE F1', value: '0.19' },
          { label: 'CALIBRATED F1', value: '0.27' },
          { label: 'TEST SUITE', value: '26 Real Bugs' },
        ],
      },
      {
        id: 'security',
        label: 'SECURITY & CI',
        tag: 'HARDENING',
        caption: 'Defense-in-depth protections built directly into upload and inference paths.',
        detail:
          'Implemented upload validation protections, regex-based secret redaction prior to external Gemini API calls, request rate limiting, and automated backend test runs in GitHub Actions.',
        stats: [
          { label: 'SECRETS', value: 'Auto-Redacted' },
          { label: 'ABUSE CONTROL', value: 'Rate Limited' },
          { label: 'DELIVERY', value: 'GitHub Actions CI' },
        ],
      },
    ],
    githubUrl: 'https://github.com/diddihemanth/ReviewX-AI',
    demoUrl: 'https://reviewx-ai.vercel.app',
    layoutVariant: 'wide-left',
  },
  {
    id: 'backdoor-iot',
    index: '02',
    shortTitle: 'BACKDOOR IOT',
    wordmark: 'BACKDOOR',
    title: 'Backdoor Attack & Defense in IoT Intrusion Detection',
    category: 'ML SECURITY, ADVERSARIAL RESEARCH',
    period: 'Research Project',
    role: 'ML Security Researcher',
    headline: 'EXPOSING HIDDEN TRIGGERS INSIDE IOT DEFENDERS.',
    tagline: 'Reproducing 2025 IET Information Security poisoning attacks & BCR-based unlearning on CICIoT2023.',
    image: '/images/backdoor.jpg',
    imageAlt: 'High-contrast monochrome macro server hardware with one vivid vermilion fiber optic anomaly cable',
    accentMode: 'backdoor',
    stack: ['Python', 'XGBoost', 'Scikit-Learn'],
    overview:
      'Reproduced a 2025 IET Information Security research methodology investigating data poisoning and backdoor attacks against machine-learning-based IoT intrusion detection using the CICIoT2023 dataset.',
    problem:
      'IoT intrusion detection models trained on aggregated traffic can appear highly accurate on clean data while silently obeying hidden backdoor triggers planted via poisoned training samples.',
    solution:
      'Built end-to-end experimental pipelines covering trigger injection, model poisoning, BCR-based backdoor detection, and unlearning defenses—systematically auditing clean utility versus attack success.',
    contributions: [
      'Reproduced the 2025 IET Information Security methodology on the CICIoT2023 IoT traffic dataset.',
      'Developed reproducible pipelines for trigger injection and data/model poisoning.',
      'Implemented BCR-based detection and unlearning defense mechanisms to neutralize compromised behavior.',
      'Evaluated robustness across Attack Success Rate (ASR), F1-score, precision, recall, and false positive rate.',
    ],
    metrics: [
      { label: 'REFERENCE PAPER', value: '2025 IET', note: 'IET Information Security' },
      { label: 'DATASET', value: 'CICIOT2023', note: 'IoT intrusion detection traffic' },
      { label: 'EVAL SUITE', value: '5 METRICS', note: 'ASR, F1, Precision, Recall, FPR' },
    ],
    artifactTabs: [
      {
        id: 'attack',
        label: 'POISONING PIPELINE',
        tag: 'OFFENSE',
        caption: 'Controlled trigger injection and model poisoning over CICIoT2023 traffic features.',
        detail:
          'Synthesized stealthy trigger patterns injected into training partitions to induce targeted misclassifications while preserving clean-sample performance.',
        stats: [
          { label: 'DATASET', value: 'CICIoT2023' },
          { label: 'CLASSIFIER', value: 'XGBoost' },
          { label: 'ATTACK TYPE', value: 'Backdoor Trigger' },
        ],
      },
      {
        id: 'defense',
        label: 'BCR & UNLEARNING',
        tag: 'DEFENSE',
        caption: 'Detecting compromised slices and stripping trigger sensitivity.',
        detail:
          'Implemented BCR-based backdoor detection paired with unlearning defenses to suppress Attack Success Rate without collapsing benign detection accuracy.',
        stats: [
          { label: 'DETECTION', value: 'BCR-Based' },
          { label: 'REMEDIATION', value: 'Unlearning' },
          { label: 'TOOLKIT', value: 'Scikit-Learn' },
        ],
      },
      {
        id: 'robustness',
        label: 'ROBUSTNESS AUDIT',
        tag: 'EVALUATION',
        caption: 'Multi-metric verification separating clean utility from adversarial stealth.',
        detail:
          'Evaluated poisoned and defended models side-by-side on Attack Success Rate, F1-score, precision, recall, and false positive rate.',
        stats: [
          { label: 'PRIMARY ATTACK', value: 'ASR' },
          { label: 'CLASS QUALITY', value: 'F1 / P / R' },
          { label: 'NOISE COST', value: 'False Positive Rate' },
        ],
      },
    ],
    repoStatusNote: 'Private research repository — no public URL published yet.',
    layoutVariant: 'tall-right',
  },
  {
    id: 'mlp-regularization',
    index: '03',
    shortTitle: 'MLP STUDY',
    wordmark: 'FACTORIAL',
    title: 'MLP Regularization Study',
    category: 'DEEP LEARNING, EXPERIMENTATION, PYTORCH',
    period: 'Nov. – Dec. 2026',
    role: 'ML Researcher & Dashboard Builder',
    headline: 'NINETY-SIX RUNS. ZERO GUESSWORK.',
    tagline: '2⁴ full-factorial PyTorch ablation of regularization interactions across 3 seeds and 2 datasets.',
    image: '/images/mlp.png',
    imageAlt: 'Sculptural matte black and white topographic acrylic loss landscape contours with vermilion rim light',
    accentMode: 'mlp',
    stack: ['Python', 'PyTorch', 'Streamlit'],
    overview:
      'Designed and executed a controlled empirical study of four regularization techniques—Dropout, Weight Decay, Early Stopping, and Batch Normalization—across 96 full-factorial experiments.',
    problem:
      'Regularization techniques are routinely stacked arbitrarily in neural networks without isolating whether pairwise combinations reinforce, conflict with, or hurt validation generalization.',
    solution:
      'Ran a balanced 2⁴ factorial design across 3 random seeds and 2 tabular benchmarks (Breast Cancer Wisconsin and Dry Bean), surfaced through an interactive Streamlit comparison dashboard.',
    contributions: [
      'Executed 96 controlled PyTorch experiments (4 techniques × 3 seeds × 2 datasets).',
      'Improved Breast Cancer validation accuracy from 96.5% to 98.8% using weight decay and early stopping.',
      'Built an interactive Streamlit dashboard to compare training curves, variance, and configuration trade-offs.',
    ],
    metrics: [
      { label: 'TOTAL RUNS', value: '96 RUNS', note: '2⁴ factorial × 3 seeds × 2 datasets' },
      { label: 'BREAST CANCER ACC', value: '96.5 → 98.8%', note: 'Weight decay + early stopping' },
      { label: 'INTERFACE', value: 'STREAMLIT', note: 'Interactive curve comparison' },
    ],
    artifactTabs: [
      {
        id: 'design',
        label: '2⁴ FACTORIAL',
        tag: 'METHODOLOGY',
        caption: 'Exhaustive combination sweep isolating main and interaction effects.',
        detail:
          'Tested all 16 subsets of Dropout, Weight Decay, Early Stopping, and Batch Normalization across 3 fixed random seeds on both Breast Cancer Wisconsin and Dry Bean datasets.',
        stats: [
          { label: 'TECHNIQUES', value: '4 Factors' },
          { label: 'SEEDS', value: '3 Per Config' },
          { label: 'DATASETS', value: '2 Benchmarks' },
        ],
      },
      {
        id: 'results',
        label: 'ACCURACY GAIN',
        tag: 'FINDINGS',
        caption: 'Combining weight decay with early stopping raised Breast Cancer accuracy to 98.8%.',
        detail:
          'Measured reproducible improvements over the unregularized baseline (96.5% → 98.8%) while tracking generalization gap and stability across seeds.',
        stats: [
          { label: 'BASELINE', value: '96.5%' },
          { label: 'BEST COMBO', value: '98.8%' },
          { label: 'KEY PAIR', value: 'WD + Early Stop' },
        ],
      },
      {
        id: 'dashboard',
        label: 'STREAMLIT UI',
        tag: 'VISUALIZATION',
        caption: 'Interactive experiment explorer for training dynamics and factor comparisons.',
        detail:
          'Built a dedicated Streamlit app letting reviewers filter datasets, inspect configuration overlays, and analyze training behaviour without digging through logs.',
        stats: [
          { label: 'FRAMEWORK', value: 'Streamlit' },
          { label: 'ENGINE', value: 'PyTorch' },
          { label: 'EXPERIMENTS', value: '96 Logged' },
        ],
      },
    ],
    githubUrl: 'https://github.com/diddihemanth/MLP_Regularization_Study',
    layoutVariant: 'wide-right',
  },
  {
    id: 'vr-amblyopia',
    index: '04',
    shortTitle: 'VR AMBLYOPIA',
    wordmark: 'AMBLYOPIA',
    title: 'VR-Based Rehabilitation for Amblyopia',
    category: 'RESEARCH EXPERIENCE, SPATIAL COMPUTING, UNITY',
    period: 'May 2026 – Jul 2026',
    role: 'Research Team Member · SRM University AP',
    headline: 'IMMERSIVE THERAPY BUILT FOR BOTH EYES.',
    tagline: 'Interactive Unity & Meta XR prototype for baseline assessment, adaptive stimulation, and session tracking.',
    image: '/images/vr-amblyopia.png',
    imageAlt: 'Avant-garde black and white studio photograph of a matte black standalone VR headset with concentric optical circles and vermilion light',
    accentMode: 'vr',
    stack: ['C#', 'Unity', 'Meta XR', 'OpenXR'],
    overview:
      'Collaborated in a 5-member research team at SRM University AP to build an interactive virtual reality therapy prototype targeting amblyopia (lazy eye) rehabilitation.',
    problem:
      'Traditional amblyopia exercises can feel repetitive and lack fine-grained per-eye visual modulation, adaptive progression, and structured cross-session data logging.',
    solution:
      'Engineered an interactive Unity / Meta XR application featuring baseline visual assessment, targeted weaker-eye stimulation, adaptive therapy loops, and lightweight JSON session tracking across PC and standalone headsets.',
    contributions: [
      'Collaborated within a 5-member research team building the end-to-end VR therapy prototype in C# and Unity.',
      'Implemented baseline assessment, weaker-eye visual stimulation, adaptive therapy flow, and session tracking.',
      'Configured OpenXR and Meta XR pipelines for seamless PC and standalone headset deployment.',
      'Optimized JSON session data storage for reliable tracking and minimal runtime overhead.',
    ],
    metrics: [
      { label: 'TEAM SIZE', value: '5 MEMBERS', note: 'SRM University AP Research' },
      { label: 'TIMELINE', value: 'MAY–JUL 2026', note: '3-month research sprint' },
      { label: 'RUNTIME', value: 'PC + STANDALONE', note: 'OpenXR / Meta XR pipelines' },
    ],
    artifactTabs: [
      {
        id: 'therapy',
        label: 'THERAPY LOOP',
        tag: 'CLINICAL UX',
        caption: 'Baseline assessment feeding adaptive weaker-eye visual stimulation.',
        detail:
          'Structured the application as a guided progression: initial binocular baseline check, targeted stimulation tuned to the weaker eye, and adaptive session difficulty.',
        stats: [
          { label: 'STEP 01', value: 'Baseline Check' },
          { label: 'STEP 02', value: 'Adaptive Stim' },
          { label: 'STEP 03', value: 'Session Log' },
        ],
      },
      {
        id: 'xr',
        label: 'OPENXR PIPELINE',
        tag: 'HARDWARE',
        caption: 'Configured dual target builds for PC-tethered and standalone VR headsets.',
        detail:
          'Aligned Unity XR Plug-in Management with Meta XR and OpenXR standards so testing worked smoothly across development rigs and untethered headsets.',
        stats: [
          { label: 'ENGINE', value: 'Unity 3D (C#)' },
          { label: 'SDK', value: 'Meta XR' },
          { label: 'STANDARD', value: 'OpenXR' },
        ],
      },
      {
        id: 'storage',
        label: 'SESSION DATA',
        tag: 'PERFORMANCE',
        caption: 'Optimized JSON persistence for clean session history without frame drops.',
        detail:
          'Designed compact JSON serialization for tracking user session metrics across therapy runs on constrained standalone headset storage.',
        stats: [
          { label: 'FORMAT', value: 'Optimized JSON' },
          { label: 'TARGETS', value: 'PC & Quest' },
          { label: 'FOCUS', value: 'Low Overhead' },
        ],
      },
    ],
    githubUrl: 'https://github.com/diddihemanth/VR-Amblyopia',
    layoutVariant: 'wide-left',
  },
];

export const SKILL_CATEGORIES = [
  {
    name: 'Programming Languages',
    filterKey: 'Languages' as const,
    items: ['C', 'C++', 'Python', 'C#', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'],
  },
  {
    name: 'Full-Stack Development',
    filterKey: 'Full-Stack' as const,
    items: ['React', 'Node.js', 'Express.js', 'FastAPI', 'Streamlit'],
  },
  {
    name: 'AI / Machine Learning',
    filterKey: 'AI / ML' as const,
    items: ['PyTorch', 'Scikit-Learn', 'XGBoost', 'pandas', 'NumPy', 'Matplotlib'],
  },
  {
    name: 'Databases',
    filterKey: 'Databases' as const,
    items: ['MongoDB', 'MySQL'],
  },
  {
    name: 'Developer Tools',
    filterKey: 'Developer Tools' as const,
    items: ['Git', 'GitHub Actions', 'Docker', 'VS Code', 'Unity 3D', 'OpenXR', 'Meta XR', 'Linux'],
  },
];

export const SKILL_CONSTELLATION: SkillNode[] = [
  // Core Hubs
  { id: 'python', name: 'Python', category: 'Languages', relatedProjects: ['reviewx-ai', 'backdoor-iot', 'mlp-regularization'], x: 48, y: 42, isCore: true },
  { id: 'typescript', name: 'TypeScript', category: 'Languages', relatedProjects: ['reviewx-ai'], x: 24, y: 28, isCore: true },
  { id: 'cpp', name: 'C / C++', category: 'Languages', relatedProjects: [], x: 14, y: 66 },
  { id: 'csharp', name: 'C#', category: 'Languages', relatedProjects: ['vr-amblyopia'], x: 80, y: 64, isCore: true },
  { id: 'js', name: 'JavaScript', category: 'Languages', relatedProjects: ['reviewx-ai'], x: 18, y: 44 },
  { id: 'sql', name: 'SQL', category: 'Languages', relatedProjects: [], x: 68, y: 82 },
  { id: 'htmlcss', name: 'HTML/CSS', category: 'Languages', relatedProjects: ['reviewx-ai'], x: 10, y: 26 },

  // Full-Stack
  { id: 'react', name: 'React', category: 'Full-Stack', relatedProjects: ['reviewx-ai'], x: 30, y: 16, isCore: true },
  { id: 'fastapi', name: 'FastAPI', category: 'Full-Stack', relatedProjects: ['reviewx-ai'], x: 38, y: 28, isCore: true },
  { id: 'node', name: 'Node.js', category: 'Full-Stack', relatedProjects: [], x: 24, y: 58 },
  { id: 'express', name: 'Express.js', category: 'Full-Stack', relatedProjects: [], x: 34, y: 72 },
  { id: 'streamlit', name: 'Streamlit', category: 'Full-Stack', relatedProjects: ['mlp-regularization'], x: 56, y: 22 },

  // AI / ML
  { id: 'pytorch', name: 'PyTorch', category: 'AI / ML', relatedProjects: ['mlp-regularization'], x: 64, y: 34, isCore: true },
  { id: 'xgboost', name: 'XGBoost', category: 'AI / ML', relatedProjects: ['backdoor-iot'], x: 62, y: 58, isCore: true },
  { id: 'sklearn', name: 'Scikit-Learn', category: 'AI / ML', relatedProjects: ['backdoor-iot'], x: 50, y: 68, isCore: true },
  { id: 'pandas', name: 'pandas', category: 'AI / ML', relatedProjects: ['backdoor-iot', 'mlp-regularization'], x: 74, y: 46 },
  { id: 'numpy', name: 'NumPy', category: 'AI / ML', relatedProjects: ['mlp-regularization', 'backdoor-iot'], x: 72, y: 24 },
  { id: 'matplotlib', name: 'Matplotlib', category: 'AI / ML', relatedProjects: ['mlp-regularization'], x: 84, y: 36 },

  // Databases
  { id: 'mongodb', name: 'MongoDB', category: 'Databases', relatedProjects: [], x: 46, y: 84 },
  { id: 'mysql', name: 'MySQL', category: 'Databases', relatedProjects: [], x: 58, y: 88 },

  // Developer Tools
  { id: 'docker', name: 'Docker', category: 'Developer Tools', relatedProjects: ['reviewx-ai'], x: 40, y: 12 },
  { id: 'gha', name: 'GitHub Actions', category: 'Developer Tools', relatedProjects: ['reviewx-ai'], x: 14, y: 14 },
  { id: 'git', name: 'Git', category: 'Developer Tools', relatedProjects: ['reviewx-ai', 'mlp-regularization', 'vr-amblyopia'], x: 34, y: 48 },
  { id: 'linux', name: 'Linux', category: 'Developer Tools', relatedProjects: ['reviewx-ai'], x: 26, y: 82 },
  { id: 'unity', name: 'Unity 3D', category: 'Developer Tools', relatedProjects: ['vr-amblyopia'], x: 88, y: 54, isCore: true },
  { id: 'openxr', name: 'OpenXR', category: 'Developer Tools', relatedProjects: ['vr-amblyopia'], x: 84, y: 76 },
  { id: 'metaxr', name: 'Meta XR', category: 'Developer Tools', relatedProjects: ['vr-amblyopia'], x: 74, y: 72 },
  { id: 'vscode', name: 'VS Code', category: 'Developer Tools', relatedProjects: [], x: 90, y: 20 },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    metric: '200+',
    platform: 'LEETCODE',
    title: 'Problems Solved in C/C++',
    detail: 'Focused on dynamic programming, trees, graphs, and algorithmic problem solving.',
    url: 'https://leetcode.com/u/DiddiHemanth/',
  },
  {
    metric: '246',
    platform: 'CODECHEF',
    title: 'Bronze Problem Solver · 50-Day Streak',
    detail: 'Consistent daily practice earning both Bronze Problem Solver and 50-Day Streak badges.',
    url: 'https://www.codechef.com/users/hemanth_2007',
  },
  {
    metric: '8.88',
    platform: 'SRM UNIVERSITY AP',
    title: 'B.Tech CSE (AI/ML) CGPA',
    detail: 'Strong grounding across DSA, OOP, DBMS, and Design & Analysis of Algorithms.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'advanced-java-coursera',
    title: 'Advanced Java Concepts',
    issuer: 'Authorized by Edureka',
    platform: 'Coursera',
    completedDate: 'October 14, 2026',
    verifyUrl: 'https://coursera.org/verify/ZW8E30KKXB94',
    fileUrl: '/docs/Advanced_Java_Concepts_Certificate.pdf',
    credentialId: 'ZW8E30KKXB94',
    skills: ['Java', 'OOP', 'Concurrency & APIs'],
    summary:
      'Identity-verified course completion certificate signed by Sreedevi Sreekumar, CEO, Edureka.',
  },
];

// Fallback snapshot fetched verbatim from https://api.github.com/users/diddihemanth/repos on Dec 29, 2026.
export const VERIFIED_GITHUB_REPOS_FALLBACK: PublicRepo[] = [
  {
    name: 'VR-Amblyopia',
    html_url: 'https://github.com/diddihemanth/VR-Amblyopia',
    description: 'VR application in C# for amblyopia (lazy eye) exercises.',
    language: 'C#',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-27T00:00:00Z',
    homepage: null,
  },
  {
    name: 'jarvis-ai',
    html_url: 'https://github.com/diddihemanth/jarvis-ai',
    description:
      'Offline voice assistant built with Python, FastAPI and Ollama, featuring wake-word activation, tool calling, PDF question answering with page citations, and long-term memory. No API keys.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-27T00:00:00Z',
    homepage: 'https://diddihemanth.github.io/jarvis-ai/',
  },
  {
    name: 'ReviewX-AI',
    html_url: 'https://github.com/diddihemanth/ReviewX-AI',
    description: 'AI-powered code review, security analysis, and reviewer benchmarking platform',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-26T00:00:00Z',
    homepage: 'https://reviewx-ai.vercel.app',
  },
  {
    name: 'Smart-Route-Optimizer-Python-Desktop-App',
    html_url: 'https://github.com/diddihemanth/Smart-Route-Optimizer-Python-Desktop-App',
    description:
      'Python GUI app that finds shortest paths between Indian cities using Dijkstra (single-source) and Floyd-Warshall (all-pairs) algorithms. Features multi-stop routing and live map visualization via tkinter map view.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-17T00:00:00Z',
    homepage: null,
  },
  {
    name: 'MLP_Regularization_Study',
    html_url: 'https://github.com/diddihemanth/MLP_Regularization_Study',
    description:
      'An empirical investigation of four regularization techniques—Dropout, Weight Decay, Early Stopping, and Batch Normalization—across Breast Cancer Wisconsin and Dry Bean datasets through a 2⁴ factorial experimental design.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-17T00:00:00Z',
    homepage: null,
  },
  {
    name: 'Satellite-Image-Processing',
    html_url: 'https://github.com/diddihemanth/Satellite-Image-Processing',
    description:
      'A Python toolkit for processing and analyzing satellite imagery, built with OpenCV and NumPy — no machine learning required.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-05-02T00:00:00Z',
    homepage: null,
  },
  {
    name: 'Music-Playlist-using-Circular-Linked-List-C-',
    html_url: 'https://github.com/diddihemanth/Music-Playlist-using-Circular-Linked-List-C-',
    description:
      'Implements a music playlist system using a circular linked list in C where each song is stored as a node and loops infinitely.',
    language: 'C',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-12-04T00:00:00Z',
    homepage: null,
  },
  {
    name: 'SRMS-Project',
    html_url: 'https://github.com/diddihemanth/SRMS-Project',
    description: 'Student Record Management System (C)',
    language: 'C',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-12-04T00:00:00Z',
    homepage: null,
  },
];
