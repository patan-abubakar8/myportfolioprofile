import React from 'react';
import { Link } from 'react-router-dom';

const HeroHeading = () => (
  <div className="space-y-4">
    <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white uppercase leading-none font-sans">
      Patan Abubakar
    </h1>
    <h2 className="text-xl md:text-2xl font-normal text-emerald-500 font-sans">
      Backend Developer
    </h2>
    <p className="text-zinc-400 text-base md:text-lg leading-relaxed mt-4 font-sans">
      Building secure, scalable APIs<br />
      and modern business applications.
    </p>
  </div>
);

const HeroActions = () => (
  <div className="flex flex-wrap gap-6 mt-4">
    <Link to="/projects" className="sans-bracket-btn">
      <span className="bracket bracket-left">[</span>
      <span className="mx-1.5 uppercase text-xs md:text-sm tracking-wider font-semibold">View Projects</span>
      <span className="bracket bracket-right">]</span>
    </Link>
    <a href="#" className="sans-bracket-btn">
      <span className="bracket bracket-left">[</span>
      <span className="mx-1.5 uppercase text-xs md:text-sm tracking-wider font-semibold">Resume</span>
      <span className="bracket bracket-right">]</span>
    </a>
  </div>
);

const HeroSocials = () => (
  <div className="flex flex-col gap-3.5 mt-8">
    <span className="text-gray-500 uppercase tracking-wider font-semibold text-[11px] font-sans">
      Find Me On
    </span>
    <div className="flex items-center gap-6">
      <a
        href="https://github.com/patan-abubakar8"
        target="_blank"
        rel="noreferrer"
        className="social-icon-btn text-2xl"
        aria-label="GitHub"
      >
        <i className="fa-brands fa-github"></i>
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noreferrer"
        className="social-icon-btn text-2xl"
        aria-label="LinkedIn"
      >
        <i className="fa-brands fa-linkedin"></i>
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
        className="social-icon-btn text-2xl"
        aria-label="Instagram"
      >
        <i className="fa-brands fa-instagram"></i>
      </a>
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=patan.abubakar.2002@gmail.com"
        target="_blank"
        rel="noreferrer"
        className="social-icon-btn text-2xl"
        aria-label="Email"
      >
        <i className="fa-solid fa-envelope"></i>
      </a>
    </div>
  </div>
);

const LeftColumn = () => (
  <div className="lg:col-span-7 flex flex-col items-start gap-6 order-2 lg:order-1">
    <HeroHeading />
    <HeroActions />
    <HeroSocials />
  </div>
);

const RightColumn = ({ orbitSkills }) => (
  <div className="lg:col-span-5 flex justify-center items-center py-4 animate-float order-1 lg:order-2">
    <div className="relative w-[280px] h-[280px] md:w-[420px] md:h-[420px] flex items-center justify-center">
      <div className="absolute w-[200px] h-[200px] md:w-[320px] md:h-[320px] bg-emerald-500/5 rounded-full filter blur-3xl opacity-50"></div>
      
      <div className="relative w-[170px] h-[170px] md:w-[270px] md:h-[270px] rounded-full bg-zinc-900/35 border border-white/5 flex items-center justify-center overflow-hidden z-10 shadow-2xl">
        <img
          src="/Hero image.png"
          alt="Patan Abubakar"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 border border-zinc-800/20 rounded-full animate-orbit pointer-events-none">
        {orbitSkills.map((skill, idx) => (
          <div key={idx} className={`absolute pointer-events-auto ${skill.posClass}`}>
            <div className="glass-effect px-2 py-1 md:px-3 md:py-1.5 rounded-full border border-white/5 text-gray-200 text-[10px] md:text-xs font-semibold tracking-wide whitespace-nowrap shadow-md shadow-black/35 hover:border-emerald-500/30 hover:text-white transition-colors animate-counter-orbit">
              {skill.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Home = () => {
  const orbitSkills = [
    { name: 'JWT Auth', posClass: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
    { name: 'Clean Architecture', posClass: 'top-[25%] right-[6.7%] translate-x-1/2 -translate-y-1/2' },
    { name: 'API Design', posClass: 'bottom-[25%] right-[6.7%] translate-x-1/2 translate-y-1/2' },
    { name: 'SQL Optimization', posClass: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
    { name: 'AI Integration', posClass: 'bottom-[25%] left-[6.7%] -translate-x-1/2 translate-y-1/2' },
    { name: 'Microservices', posClass: 'top-[25%] left-[6.7%] -translate-x-1/2 -translate-y-1/2' },
  ];

  return (
    <div className="flex flex-col gap-12 py-4 pb-24 md:pb-4">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <LeftColumn />
        <RightColumn orbitSkills={orbitSkills} />
      </section>
    </div>
  );
};

export default Home;
