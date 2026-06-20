import React, { useState, useEffect, useRef } from 'react';

const SKILL_DETAILS = {
  'Java': { experience: '2021', projects: 'Quikart', focus: 'Primary Skill (Enterprise Backend)' },
  'C#': { experience: '2023', projects: 'Enterprise APIs', focus: 'Backend Development' },
  'Python': { experience: '2022', projects: 'Car Price Predictor, AI Security Research', focus: 'Data Engineering & ML' },
  'JavaScript': { experience: '2021', projects: 'Smarty Email Assistant, Quikart', focus: 'Full-Stack Development' },
  'SQL': { experience: '2021', projects: 'Quikart Database', focus: 'Query Tuning & Schema Design' },
  'Spring Boot': { experience: '2022', projects: 'Quikart', focus: 'Microservices & REST APIs' },
  'React.js': { experience: '2022', projects: 'Quikart, Smarty Extension UI', focus: 'Interactive Frontend' },
  '.NET Core': { experience: '2023', projects: 'Backend Web Services', focus: 'Cross-platform Web APIs' },
  'Tailwind CSS': { experience: '2022', projects: 'Portfolio Layout, Smarty UI', focus: 'Modern Responsive Design' },
  'MySQL': { experience: '2021', projects: 'Quikart platform', focus: 'Relational DB Design' },
  'MongoDB': { experience: '2022', projects: 'Document Databases', focus: 'NoSQL Caching & Scalability' },
  'Redis': { experience: '2023', projects: 'Caching Services', focus: 'High-performance Caching' },
  'Docker': { experience: '2023', projects: 'Microservice Containerization', focus: 'Infrastructure & DevOps' },
  'Git & GitHub': { experience: '2020', projects: 'All Repositories', focus: 'Version Control & CI/CD' },
  'OOP & SOLID': { experience: 'Academic & Projects', projects: 'Quikart, .NET APIs', focus: 'Clean & Scalable Code' },
  'System Design': { experience: 'Academic & Projects', projects: 'Distributed Architectures', focus: 'System Scalability' },
  'Microservices': { experience: 'Academic & Projects', projects: 'Quikart Service Registry', focus: 'Decoupling Architectures' },
  'API Design': { experience: 'Academic & Projects', projects: 'RESTful conventions, JWT Security', focus: 'API Integration & Security' }
};

const STATIC_SKILLS = [
  { id: 1, name: 'Java', category: 'Languages', description: 'Robust, object-oriented language for enterprise backend APIs.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { id: 2, name: 'C#', category: 'Languages', description: 'Modern type-safe language for building scalable web APIs.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
  { id: 3, name: 'Python', category: 'Languages', description: 'Versatile language for AI integrations and data pipelines.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { id: 4, name: 'JavaScript', category: 'Languages', description: 'Dynamic scripting language for web pages.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { id: 5, name: 'SQL', category: 'Languages', description: 'Query language for database schemas, indexing, and optimizations.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { id: 6, name: 'Spring Boot', category: 'Frameworks', description: 'Java framework for building microservices.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
  { id: 7, name: 'React.js', category: 'Frameworks', description: 'JavaScript component library for building interactive user interfaces.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { id: 8, name: '.NET Core', category: 'Frameworks', description: 'Cross-platform framework for building high-performance APIs.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
  { id: 9, name: 'Tailwind CSS', category: 'Frameworks', description: 'Utility-first CSS framework for rapid interface design.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { id: 10, name: 'MySQL', category: 'Databases & Tools', description: 'Structured relational database management system.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { id: 11, name: 'MongoDB', category: 'Databases & Tools', description: 'NoSQL document database for JSON-like storage.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { id: 12, name: 'Redis', category: 'Databases & Tools', description: 'In-memory caching store to optimize endpoint latencies.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  { id: 13, name: 'Docker', category: 'Databases & Tools', description: 'Containerization platform to build, ship, and run services consistently.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { id: 14, name: 'Git & GitHub', category: 'Databases & Tools', description: 'Distributed version control and code collaboration hosting.', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { id: 15, name: 'OOP & SOLID', category: 'Concepts', description: 'Software engineering principles for scalable, clean code.', imageUrl: '' },
  { id: 16, name: 'System Design', category: 'Concepts', description: 'Architecting reliable, load-balanced distributed systems.', imageUrl: '' },
  { id: 17, name: 'Microservices', category: 'Concepts', description: 'Designing independent, decoupled backend service modules.', imageUrl: '' },
  { id: 18, name: 'API Design', category: 'Concepts', description: 'REST conventions, authentication flow, and stateless session design.', imageUrl: '' }
];

const CATEGORY_THEMES = [
  {
    icon: 'fa-code',
    color: 'bg-indigo-950/85 md:bg-indigo-950/75 border-indigo-500/40 text-indigo-400 shadow-lg shadow-indigo-500/15 hover:border-indigo-500/60',
    line: 'border-indigo-500/20',
    textColor: '#5b5bf6',
    shadowColor: 'rgba(91, 91, 246, 0.2)'
  },
  {
    icon: 'fa-cubes',
    color: 'bg-red-950/85 md:bg-red-950/75 border-red-500/40 text-red-400 shadow-lg shadow-red-500/15 hover:border-red-500/60',
    line: 'border-red-500/20',
    textColor: '#ff4e3e',
    shadowColor: 'rgba(255, 78, 62, 0.2)'
  },
  {
    icon: 'fa-database',
    color: 'bg-emerald-950/85 md:bg-emerald-950/75 border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/15 hover:border-emerald-500/60',
    line: 'border-emerald-500/20',
    textColor: '#2fd599',
    shadowColor: 'rgba(47, 213, 153, 0.2)'
  },
  {
    icon: 'fa-brain',
    color: 'bg-amber-950/85 md:bg-amber-950/75 border-amber-500/40 text-amber-400 shadow-lg shadow-amber-500/15 hover:border-amber-500/60',
    line: 'border-amber-500/20',
    textColor: '#fbbf24',
    shadowColor: 'rgba(251, 191, 36, 0.2)'
  },
  {
    icon: 'fa-user-gear',
    color: 'bg-rose-950/85 md:bg-rose-950/75 border-rose-500/40 text-rose-400 shadow-lg shadow-rose-500/15 hover:border-rose-500/60',
    line: 'border-rose-500/20',
    textColor: '#fb7185',
    shadowColor: 'rgba(251, 113, 133, 0.2)'
  },
  {
    icon: 'fa-magnifying-glass-chart',
    color: 'bg-cyan-950/85 md:bg-cyan-950/75 border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/15 hover:border-cyan-500/60',
    line: 'border-cyan-500/20',
    textColor: '#22d3ee',
    shadowColor: 'rgba(34, 211, 238, 0.2)'
  }
];

const getHubCoords = (idx, total) => {
  const angle = (idx * 2 * Math.PI) / total - Math.PI / 4;
  const radius = 28;
  return {
    x: `${(50 + radius * Math.cos(angle)).toFixed(1)}%`,
    y: `${(50 + radius * Math.sin(angle)).toFixed(1)}%`
  };
};

const getCategoryTheme = (category, idx) => {
  const defaultIdx = ['Languages', 'Frameworks', 'Databases & Tools', 'Concepts'].indexOf(category);
  const themeIndex = defaultIdx !== -1 ? defaultIdx : idx;
  return CATEGORY_THEMES[themeIndex % CATEGORY_THEMES.length];
};

const useFetchSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/skills')
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => setSkills(data.length ? data : STATIC_SKILLS))
      .catch(() => setSkills(STATIC_SKILLS))
      .finally(() => setLoading(false));
  }, []);
  return { skills, loading };
};

const SatelliteStyle = (angle, duration, delay) => ({
  left: '0px',
  top: '0px',
  '--angle': `${angle}deg`,
  '--negative-angle': `${-angle}deg`,
  animation: `pulse-node ${duration}s linear infinite`,
  animationDelay: `${delay}s`
});

const SatelliteNode = ({ skill, idx, numSkills, theme, onHoverChange }) => {
  const angle = (idx * 360) / numSkills;
  const duration = 5 + (idx % 3) * 0.8;
  const delay = -(idx * 0.7);

  return (
    <React.Fragment>
      <div 
        className={`absolute h-[1px] border-t border-dashed ${theme.line} origin-left z-10 pointer-events-none`}
        style={{ left: '0px', top: '0px', transform: `rotate(${angle}deg)`, '--angle': `${angle}deg`, animation: `pulse-line ${duration}s linear infinite`, animationDelay: `${delay}s` }}
      />
      <div
        className="absolute w-11 h-11 md:w-14 md:h-14 rounded-full glass-effect flex flex-col items-center justify-center p-1 cursor-pointer z-20 transition-all duration-300 hover:scale-110 select-none shadow-md hover:shadow-emerald-500/5"
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = theme.textColor;
          onHoverChange(skill, e, theme);
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = `${theme.textColor}30`;
          onHoverChange(null);
        }}
        style={{
          ...SatelliteStyle(angle, duration, delay),
          border: `1.5px solid ${theme.textColor}30`
        }}
      >
        <div className="w-4 h-4 md:w-5.5 md:h-5.5 flex items-center justify-center pointer-events-none">
          {skill.imageUrl ? <img src={skill.imageUrl} alt={skill.name} className="w-full h-full object-contain" onError={(e) => { e.target.style.display = 'none'; }} /> : <i className={`fa-solid ${skill.category === 'Languages' ? 'fa-code' : skill.category === 'Frameworks' ? 'fa-cubes' : skill.category === 'Databases & Tools' ? 'fa-database' : 'fa-brain'} text-emerald-400 text-[9px] md:text-xs`}></i>}
        </div>
        <span className="text-[6.5px] md:text-[8px] text-gray-300 font-semibold mt-0.5 line-clamp-2 whitespace-normal break-words max-w-[38px] md:max-w-[48px] text-center leading-tight">
          {skill.name}
        </span>
      </div>
    </React.Fragment>
  );
};

const CategoryHub = ({ category, pos, skills, theme, onHoverChange }) => {
  return (
    <div className="absolute w-0 h-0 z-20" style={{ left: pos.x, top: pos.y }}>
      <div className={`absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 rounded-full backdrop-blur-md border ${theme.color} flex flex-col items-center justify-center gap-1 shadow-lg z-30 transition-all duration-300 hover:scale-105`}>
        <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-emerald-500/5 flex items-center justify-center">
          <i className={`fa-solid ${theme.icon} text-xs md:text-sm`} style={{ color: theme.textColor }}></i>
        </div>
        <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider text-center px-1 text-white truncate max-w-full">
          {category === 'Databases & Tools' ? 'DB & Tools' : category}
        </span>
      </div>

      {skills.map((skill, idx) => (
        <SatelliteNode 
          key={skill.id || idx}
          skill={skill}
          idx={idx}
          numSkills={skills.length}
          theme={theme}
          onHoverChange={onHoverChange}
        />
      ))}
    </div>
  );
};

const SkillsCenterNode = () => (
  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center justify-center transition-all duration-300">
    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-emerald-950/90 border border-emerald-500/50 flex flex-col items-center justify-center p-2.5 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:scale-105 transition-all duration-300 select-none">
      <span className="text-[11px] md:text-[14px] font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 bg-clip-text text-transparent text-center leading-tight max-w-[90%]">
        Patan Abubakar
      </span>
      <span className="text-[7px] md:text-[9px] text-gray-300 font-semibold tracking-wider uppercase text-center mt-1">
        Software Engineer
      </span>
    </div>
  </div>
);

const SkillsBackgroundLines = ({ categories }) => {
  const total = categories.length;
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
      {categories.map((category, idx) => {
        const theme = getCategoryTheme(category, idx);
        const coords = getHubCoords(idx, total);
        return (
          <React.Fragment key={category}>
            <line x1="50%" y1="50%" x2={coords.x} y2={coords.y} style={{ stroke: theme.textColor, strokeOpacity: 0.05 }} strokeWidth="4" className="blur-[2px]" />
            <line x1="50%" y1="50%" x2={coords.x} y2={coords.y} style={{ stroke: theme.textColor, strokeOpacity: 0.25 }} strokeWidth="1.5" strokeDasharray="6,6" />
          </React.Fragment>
        );
      })}
    </svg>
  );
};

const SkillsTooltip = ({ hoverState }) => {
  const { skill, pos, theme } = hoverState;
  if (!skill) return null;
  const isYear = !isNaN(Number(SKILL_DETAILS[skill.name]?.experience));
  return (
    <div 
      className="absolute z-50 p-4 rounded-xl glass-effect border pointer-events-none max-w-[240px] md:max-w-[280px] shadow-xl transition-all duration-300"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -100%)',
        borderColor: theme?.textColor + '35',
        boxShadow: `0 8px 30px ${theme?.shadowColor}`
      }}
    >
      <div className="flex items-center gap-2 mb-1.5">
        {skill.imageUrl ? <img src={skill.imageUrl} className="w-5 h-5 object-contain" alt="" /> : <i className={`fa-solid ${theme?.icon} text-xs`} style={{ color: theme?.textColor }}></i>}
        <h3 className="font-bold text-white text-xs md:text-sm leading-none">{skill.name}</h3>
      </div>
      <p className="text-gray-400 text-[10px] md:text-xs mb-2 leading-relaxed">{skill.description}</p>
      <div className="border-t border-white/5 pt-2 flex flex-col gap-1 text-[9px] md:text-[10px]">
        <div><span className="text-gray-500 font-medium">{isYear ? 'Using Since:' : 'Skill Stage:'}</span> <span className="text-gray-300 font-semibold">{SKILL_DETAILS[skill.name]?.experience || '2022'}</span></div>
        {SKILL_DETAILS[skill.name]?.projects && <div><span className="text-gray-500 font-medium">Projects:</span> <span className="text-emerald-400 font-semibold">{SKILL_DETAILS[skill.name]?.projects}</span></div>}
        <div><span className="text-gray-500 font-medium">Focus:</span> <span style={{ color: theme?.textColor }} className="font-semibold">{SKILL_DETAILS[skill.name]?.focus || 'Core Skill'}</span></div>
      </div>
    </div>
  );
};

const MobileSkillCard = ({ skill, theme, active, onClick }) => {
  const isYear = !isNaN(Number(SKILL_DETAILS[skill.name]?.experience));
  return (
    <div 
      onClick={onClick}
      className="flex flex-col p-3 rounded-xl border bg-zinc-900/40 cursor-pointer transition-all duration-300 active:scale-[0.98] select-none"
      style={{
        borderColor: active ? theme.textColor : 'rgba(255, 255, 255, 0.05)',
        boxShadow: active ? `0 0 12px ${theme.shadowColor}` : 'none'
      }}
    >
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 flex items-center justify-center">
          {skill.imageUrl ? <img src={skill.imageUrl} alt="" className="w-full h-full object-contain" /> : <i className={`fa-solid ${theme.icon} text-[10px]`} style={{ color: theme.textColor }}></i>}
        </div>
        <span className="text-xs font-semibold text-gray-200">{skill.name}</span>
      </div>
      {active && (
        <div className="mt-2.5 pt-2.5 border-t border-white/5 flex flex-col gap-1 text-[9px] text-gray-400">
          <p className="leading-relaxed mb-1">{skill.description}</p>
          <div><span className="text-gray-500 font-medium">{isYear ? 'Using Since:' : 'Skill Stage:'}</span> <span className="text-gray-300 font-semibold">{SKILL_DETAILS[skill.name]?.experience || '2022'}</span></div>
          {SKILL_DETAILS[skill.name]?.projects && <div><span className="text-gray-500 font-medium">Projects:</span> <span className="text-emerald-400 font-semibold">{SKILL_DETAILS[skill.name]?.projects}</span></div>}
          <div><span className="text-gray-500 font-medium">Focus:</span> <span style={{ color: theme.textColor }} className="font-semibold">{SKILL_DETAILS[skill.name]?.focus || 'Core Skill'}</span></div>
        </div>
      )}
    </div>
  );
};

const MobileSkillsView = ({ skills, categories, activeSkillId, setActiveSkillId }) => (
  <div className="flex flex-col gap-6 md:hidden pb-12">
    {categories.map((category, idx) => {
      const theme = getCategoryTheme(category, idx);
      return (
        <div key={category} className="glass-effect rounded-2xl p-4 border border-white/5 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: theme.textColor }} />
          <div className="flex items-center gap-2 mb-4 pl-1">
            <i className={`fa-solid ${theme.icon} text-sm`} style={{ color: theme.textColor }}></i>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">{category}</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {skills.filter(s => s.category === category).map(skill => (
              <MobileSkillCard 
                key={skill.id} 
                skill={skill} 
                theme={theme} 
                active={activeSkillId === skill.id} 
                onClick={() => setActiveSkillId(activeSkillId === skill.id ? null : skill.id)} 
              />
            ))}
          </div>
        </div>
      );
    })}
  </div>
);

const Skills = () => {
  const { skills, loading } = useFetchSkills();
  const containerRef = useRef(null);
  const [hoverState, setHoverState] = useState({ skill: null, pos: { x: 0, y: 0 }, theme: null });
  const [activeSkillId, setActiveSkillId] = useState(null);

  const handleHover = (skill, e, theme) => {
    if (!skill || !e) return setHoverState({ skill: null, pos: { x: 0, y: 0 }, theme: null });
    const nRect = e.currentTarget.getBoundingClientRect();
    const cRect = containerRef.current.getBoundingClientRect();
    setHoverState({
      skill,
      pos: { x: nRect.left - cRect.left + nRect.width / 2, y: nRect.top - cRect.top - 8 },
      theme
    });
  };

  const categories = skills.length ? [...new Set(skills.map(s => s.category))] : ['Languages', 'Frameworks', 'Databases & Tools', 'Concepts'];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-normal text-white">My <span className="text-emerald-500">Skills</span></h1>
      {loading ? <div className="text-gray-500 text-sm animate-pulse">Loading skills...</div> : (
        <React.Fragment>
          {/* Desktop View */}
          <div ref={containerRef} className="hidden md:block relative w-full aspect-[1.5/1] max-w-5xl mx-auto constellation-container overflow-visible select-none">
            <SkillsBackgroundLines categories={categories} />
            <SkillsCenterNode />
            {categories.map((category, idx) => (
              <CategoryHub key={category} category={category} pos={getHubCoords(idx, categories.length)} skills={skills.filter(s => s.category === category)} theme={getCategoryTheme(category, idx)} onHoverChange={handleHover} />
            ))}
            <SkillsTooltip hoverState={hoverState} />
          </div>
          {/* Mobile View */}
          <MobileSkillsView skills={skills} categories={categories} activeSkillId={activeSkillId} setActiveSkillId={setActiveSkillId} />
        </React.Fragment>
      )}
    </div>
  );
};

export default Skills;
