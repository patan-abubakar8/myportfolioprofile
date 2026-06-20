import React, { useState, useEffect } from 'react';

const STATIC_PROJECTS = [
  {
    title: 'Smarty - AI Email Assistant',
    category: 'Chrome Extension',
    icon: 'fa-solid fa-wand-magic-sparkles',
    description: 'Developed an AI-powered Chrome extension to automatically generate professional, contextual email responses within Gmail. Features seamless integration via a one-click "AI Reply" button, improving productivity.',
    tags: ['React', 'JavaScript', 'AI', 'OpenAI', 'Chrome Extension'],
    linkText: 'View Code',
    linkUrl: 'https://github.com/patan-abubakar8/smarty-email-assistant'
  },
  {
    title: 'Quikart',
    category: 'E-commerce Platform',
    icon: 'fa-solid fa-cart-shopping',
    description: 'Developed a complete full-stack e-commerce platform from scratch. Implemented role-based authentication using JWT security, secured REST APIs, product catalog management, shopping cart, and auto-generated billing.',
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'JWT'],
    linkText: 'View Code',
    linkUrl: 'https://github.com/patan-abubakar8/Quikart'
  },
  {
    title: 'Securing Data with AI and Blockchain',
    category: 'Security Research',
    icon: 'fa-solid fa-shield-halved',
    description: 'Implemented a secure data storage solution utilizing blockchain technology. Developed smart contracts for integrity and access control, integrated machine learning algorithms to detect anomalies in data access patterns.',
    tags: ['Blockchain', 'Smart Contracts', 'Machine Learning', 'Python'],
    linkText: 'Case Study',
    linkUrl: '#'
  },
  {
    title: 'Car Price Predictor',
    category: 'Machine Learning',
    icon: 'fa-solid fa-car',
    description: 'Developed a machine learning model to predict car values based on parameters like make, model, mileage, and year. Handled data preprocessing, model selection, training, and evaluation.',
    tags: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Jupyter'],
    linkText: 'View Details',
    linkUrl: '#'
  }
];

const RICH_DETAILS_MAP = {
  smarty: {
    goal: 'Build an AI-powered browser assistant that integrates directly into Gmail, using advanced LLMs to draft context-appropriate responses and cut email writing time by up to 80%.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Chrome Extension API', 'OpenAI API', 'Vite', 'Webpack'],
    videoUrl: 'https://www.youtube.com/embed/EngW7tLk6r8',
    repoUrl: 'https://github.com/patan-abubakar8/smarty-email-assistant',
    demoType: 'video'
  },
  quikart: {
    goal: 'Develop a highly secure and scalable full-stack e-commerce engine with JWT role-based security, comprehensive catalog searching, automated invoice billing, and cart persistence.',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL', 'JWT Security', 'REST APIs', 'Hibernate', 'Tailwind CSS'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    repoUrl: 'https://github.com/patan-abubakar8/Quikart',
    demoType: 'video'
  },
  securing: {
    goal: 'Investigate and build a hybrid security model for cloud data stores, hashing records on an Ethereum ledger for tamper-proofing, and running scikit-learn algorithms on server logs to detect unauthorized access patterns.',
    stack: ['Solidity', 'Ethereum Core', 'Web3.js', 'Python', 'Flask API', 'scikit-learn', 'Pandas'],
    videoUrl: null,
    repoUrl: '#',
    demoType: 'security'
  },
  price: {
    goal: 'Train a high-accuracy regression model on multi-variable automobile data, performing feature scaling and model comparisons, to deliver a simple web form interface for valuation.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask API', 'Chart.js', 'HTML5/CSS3'],
    videoUrl: null,
    repoUrl: '#',
    demoType: 'ml'
  }
};

const getRichDetails = (proj) => {
  const title = (proj.title || '').toLowerCase();
  const key = Object.keys(RICH_DETAILS_MAP).find(k => title.includes(k));
  const baseTags = typeof proj.tags === 'string' ? proj.tags.split(',') : (proj.tags || []);
  return RICH_DETAILS_MAP[key] || {
    goal: proj.description || 'No goal specified.',
    stack: baseTags,
    videoUrl: null,
    repoUrl: proj.linkUrl || '#',
    demoType: 'terminal'
  };
};

const TERMINAL_DATA = {
  security: [
    '# systemctl start secure-vault.service',
    '[INFO] Connecting to Ethereum node...',
    '[SUCCESS] Connected to Web3 RPC on port 8545',
    '[BLOCKCHAIN] Integrity check: Match found',
    '[AI] Fetching anomaly detection model...',
    '[SUCCESS] Model loaded. RBF Kernel active.',
    '[MONITOR] Listening for file access events...',
    '[SUCCESS] System fully secure.'
  ],
  ml: [
    '$ python train_predictor.py',
    '[DATA] Parsing car_data.csv (24,850 rows)',
    '[TRAIN] Splitting train/test (80/20)...',
    '[MODEL] Fitting Random Forest Regressor...',
    '[TRAIN] Epoch 10/10 - loss: 0.0124',
    '[VAL] Evaluating on validation set...',
    '[SUCCESS] R² Score: 0.9482',
    '[SUCCESS] Model exported to model.pkl'
  ]
};

const getTerminalContent = (type) => TERMINAL_DATA[type] || [
  '$ npm run dev',
  '[VITE] ready in 340ms',
  '  ➜  Local: http://localhost:3000/',
  '[VITE] hmr update /src/main.jsx',
  '[SUCCESS] Compilation successful'
];

const getCategoryColors = (category) => {
  const cat = (category || '').toLowerCase();
  if (cat.includes('chrome') || cat.includes('extension')) {
    return {
      text: 'text-amber-500 dark:text-amber-400',
      border: 'border-amber-500/20',
      bgLight: 'bg-amber-500/10',
      gradient: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/20'
    };
  }
  if (cat.includes('commerce') || cat.includes('cart') || cat.includes('platform')) {
    return {
      text: 'text-sky-500 dark:text-sky-400',
      border: 'border-sky-500/20',
      bgLight: 'bg-sky-500/10',
      gradient: 'from-blue-500 to-sky-600',
      shadow: 'shadow-sky-500/20'
    };
  }
  if (cat.includes('security') || cat.includes('research') || cat.includes('shield')) {
    return {
      text: 'text-purple-500 dark:text-purple-400',
      border: 'border-purple-500/20',
      bgLight: 'bg-purple-500/10',
      gradient: 'from-purple-500 to-indigo-600',
      shadow: 'shadow-purple-500/20'
    };
  }
  return {
    text: 'text-emerald-500 dark:text-emerald-400',
    border: 'border-emerald-500/20',
    bgLight: 'bg-emerald-500/10',
    gradient: 'from-emerald-500 to-rose-500',
    shadow: 'shadow-emerald-500/20'
  };
};

const STACK_ICON_MAP = {
  react: 'fa-brands fa-react text-sky-400',
  js: 'fa-brands fa-js text-yellow-400',
  javascript: 'fa-brands fa-js text-yellow-400',
  python: 'fa-brands fa-python text-blue-500',
  java: 'fa-brands fa-java text-orange-500',
  spring: 'fa-solid fa-leaf text-emerald-500',
  chrome: 'fa-brands fa-chrome text-red-400',
  ai: 'fa-solid fa-brain text-purple-400',
  blockchain: 'fa-solid fa-cubes text-indigo-400',
  mysql: 'fa-solid fa-database text-blue-500',
  tailwind: 'fa-solid fa-wind text-teal-400',
  jwt: 'fa-solid fa-key text-amber-400',
  vite: 'fa-solid fa-bolt text-yellow-400',
  webpack: 'fa-solid fa-box text-sky-500',
  flask: 'fa-solid fa-pepper-hot text-red-500',
  solidity: 'fa-solid fa-link text-indigo-400',
  ethereum: 'fa-solid fa-cubes text-purple-400',
  chart: 'fa-solid fa-chart-line text-pink-400',
  html: 'fa-brands fa-html5 text-orange-600',
  css: 'fa-brands fa-css3-alt text-blue-400',
  api: 'fa-solid fa-network-wired text-cyan-400'
};

const getStackIcon = (tag) => {
  const t = (tag || '').toLowerCase();
  const key = Object.keys(STACK_ICON_MAP).find(k => t.includes(k));
  return STACK_ICON_MAP[key] || 'fa-solid fa-code text-zinc-400';
};

const ProjectCardIcon = ({ icon }) => (
  <div className="new-project-icon-box shadow-sm">
    <i className={icon || 'fa-solid fa-code'} />
  </div>
);

const ProjectCardContent = ({ category, title, description }) => (
  <div className="flex-1 min-w-0">
    <div className="new-project-card-category">{category}</div>
    <h3 className="new-project-card-title">{title}</h3>
    <p className="new-project-card-desc">{description}</p>
  </div>
);

const ProjectCardTags = ({ tags }) => {
  const list = typeof tags === 'string'
    ? tags.split(',').map(t => t.trim())
    : (tags || []);
  return (
    <div className="new-project-tags-container">
      {list.map((tag, i) => (
        <span
          key={i}
          className={i === 0 ? 'new-project-tag new-project-tag-filled' : 'new-project-tag new-project-tag-outlined'}
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

const ProjectCard = ({ proj, idx, onViewDetails }) => {
  return (
    <div
      onClick={() => onViewDetails(proj)}
      className="new-project-card group"
    >
      <div className="flex flex-row gap-5 items-start">
        <ProjectCardIcon icon={proj.icon} />
        <ProjectCardContent
          category={proj.category}
          title={proj.title}
          description={proj.description}
        />
      </div>
      <ProjectCardTags tags={proj.tags} />
    </div>
  );
};


const ProjectsHeader = () => (
  <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
    <div>
      <h1 className="text-4xl font-normal text-white">
        Featured <span className="text-emerald-500">Projects</span>
      </h1>
    </div>
    <a
      href="https://github.com/patan-abubakar8"
      target="_blank"
      rel="noreferrer"
      className="text-emerald-400 hover:text-emerald-300 font-semibold text-sm tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors self-start md:self-auto"
    >
      All Repositories <i className="fa-solid fa-arrow-up-right text-xs"></i>
    </a>
  </div>
);

const ProjectModalBackdrop = ({ children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
    <div className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md transition-opacity" onClick={onClose} />
    <div className="relative w-full max-w-4xl project-card-bg border project-card-border rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col animate-modal-in">
      {children}
    </div>
  </div>
);

const ProjectModalHeader = ({ proj, colors, onClose }) => (
  <div className="flex justify-between items-start p-6 pb-4 border-b project-card-border">
    <div>
      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${colors.bgLight} ${colors.text}`}>
        {proj.category}
      </span>
      <h2 className="text-2xl font-bold text-white mt-2">{proj.title}</h2>
    </div>
    <button
      onClick={onClose}
      className="p-1.5 rounded-full project-modal-close-btn transition-colors cursor-pointer"
    >
      <i className="fa-solid fa-xmark text-lg"></i>
    </button>
  </div>
);

const ProjectModalGoal = ({ goal }) => (
  <div>
    <h4 className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">The Goal</h4>
    <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 text-sm leading-relaxed font-normal">
      {goal}
    </p>
  </div>
);

const ProjectModalStackList = ({ stack }) => (
  <div>
    <h4 className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-3">The Stack</h4>
    <div className="flex flex-wrap gap-3">
      {stack.map((tag, i) => (
        <div
          key={i}
          className="project-stack-item flex flex-col items-center justify-center p-2 text-center transition-all duration-300 hover:scale-105"
        >
          <i className={`${getStackIcon(tag)} text-xl`}></i>
          <span className="text-[9px] font-bold tracking-wide uppercase mt-2 truncate max-w-full select-none">
            {tag}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const TerminalDemo = ({ type, colors }) => {
  const [lines, setLines] = useState([]);
  const content = getTerminalContent(type);
  useEffect(() => {
    setLines([content[0]]);
    const timers = content.slice(1).map((line, i) => 
      setTimeout(() => setLines(prev => [...prev, line]), (i + 1) * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, [type]);
  return (
    <div className="bg-zinc-950 border project-card-border rounded-2xl p-4 font-mono text-[11px] text-zinc-300 h-48 overflow-y-auto flex flex-col gap-1.5 shadow-inner">
      <div className="flex gap-1.5 mb-2 border-b border-zinc-800/40 pb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
      </div>
      {lines.map((l, i) => (
        <div key={i} className={l.startsWith('[ERR]') ? 'text-red-400' : l.startsWith('[SUCCESS]') ? colors.text : 'text-zinc-400'}>
          {l}
        </div>
      ))}
    </div>
  );
};

const ProjectModalDemo = ({ details, colors }) => {
  if (details.demoType === 'video' && details.videoUrl) {
    return (
      <div className="relative aspect-video rounded-2xl overflow-hidden border project-card-border bg-black">
        <iframe
          className="absolute inset-0 w-full h-full border-0"
          src={details.videoUrl}
          title="Project Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return <TerminalDemo type={details.demoType} colors={colors} />;
};

const ProjectModalContent = ({ proj, details, colors }) => (
  <div className="p-6 overflow-y-auto flex flex-col md:flex-row gap-6">
    <div className="flex-1 flex flex-col gap-6">
      <ProjectModalGoal goal={details.goal} />
      <ProjectModalStackList stack={details.stack} />
      <div className="mt-2">
        <a
          href={details.repoUrl}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm bg-gradient-to-r ${colors.gradient} hover:opacity-90 transition-all ${colors.shadow} shadow-lg`}
        >
          <i className="fa-brands fa-github text-base"></i> View Repository
        </a>
      </div>
    </div>
    <div className="w-full md:w-[360px] flex flex-col gap-4">
      <h4 className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Demonstration</h4>
      <ProjectModalDemo details={details} colors={colors} />
    </div>
  </div>
);

const ProjectModal = ({ proj, onClose }) => {
  if (!proj) return null;
  const colors = getCategoryColors(proj.category);
  const details = getRichDetails(proj);
  return (
    <ProjectModalBackdrop onClose={onClose}>
      <ProjectModalHeader proj={proj} colors={colors} onClose={onClose} />
      <ProjectModalContent proj={proj} details={details} colors={colors} />
    </ProjectModalBackdrop>
  );
};

const normalizeProject = (proj) => {
  if (!proj) return null;
  return {
    id: proj.id ?? proj.Id,
    title: proj.title ?? proj.Title ?? '',
    category: proj.category ?? proj.Category ?? '',
    icon: proj.icon ?? proj.Icon ?? '',
    description: proj.description ?? proj.Description ?? '',
    tags: proj.tags ?? proj.Tags ?? '',
    linkText: proj.linkText ?? proj.LinkText ?? '',
    linkUrl: proj.linkUrl ?? proj.LinkUrl ?? ''
  };
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(d => setProjects((d.length ? d : STATIC_PROJECTS).map(normalizeProject)))
      .catch(() => setProjects(STATIC_PROJECTS.map(normalizeProject)))
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="flex flex-col gap-10">
      <ProjectsHeader />
      {loading ? <div className="text-zinc-500 text-sm animate-pulse">Loading...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.id || i} proj={p} idx={i} onViewDetails={setActiveProject} />
          ))}
        </div>
      )}
      <ProjectModal proj={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
};

export default Projects;

