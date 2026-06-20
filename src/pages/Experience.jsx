import React from 'react';

const Experience = () => {
  const certifications = [
    {
      title: 'Full Stack Web Developer - Java',
      issuer: 'Tap Academy',
      icon: 'fa-solid fa-laptop-code'
    },
    {
      title: 'Responsive Web Design',
      issuer: 'FreeCodeCamp',
      icon: 'fa-solid fa-desktop'
    },
    {
      title: 'UI/UX Design',
      issuer: 'Shripathi Educational Institutes',
      icon: 'fa-solid fa-palette'
    }
  ];

  return (
    <div className="flex flex-col gap-10">
      
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-normal text-white">
          Education & <span className="text-emerald-500">Certifications</span>
        </h1>
        <p className="text-gray-400 mt-2 text-base">
          Milestones, academic background, and professional training programs.
        </p>
      </div>

      {/* Main Container */}
      <div className="glass-effect rounded-2xl p-6 md:p-8 flex flex-col gap-10 pb-12">
        
        {/* Education Timeline Section */}
        <div>
          <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-2">
            <i className="fa-solid fa-graduation-cap text-emerald-400"></i> Education
          </h3>
          
          <div className="relative pl-6 border-l-2 border-zinc-800">
            {/* Active timeline bullet */}
            <span className="absolute left-[-6px] top-1.5 w-3 h-3 rounded-full bg-emerald-500 shadow-md shadow-emerald-500/50"></span>
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
              <h4 className="text-lg font-medium text-white">B.Tech in Computer Science Engineering</h4>
              <span className="px-3 py-1 rounded bg-zinc-950/60 border border-white/5 text-emerald-400 text-xs font-semibold self-start sm:self-auto">
                2020 - 2024
              </span>
            </div>
            
            <p className="text-gray-300 text-sm font-medium">
              R K College of Engineering, Vijayawada
            </p>
            <p className="text-gray-500 text-xs font-medium mt-1">
              Andhra Pradesh, India
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-zinc-950/60 border border-white/5 text-gray-400 text-xs font-medium">
              <span className="text-emerald-400">CGPA:</span> 7.52
            </div>
          </div>
        </div>

        <hr className="border-zinc-800/80" />

        {/* Certifications Section */}
        <div>
          <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-2">
            <i className="fa-solid fa-award text-emerald-400"></i> Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {certifications.map((cert, idx) => (
              <div 
                key={idx} 
                className="bg-zinc-950/40 border border-white/5 hover:border-emerald-500/20 rounded-xl p-5 flex flex-col gap-4 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <i className={`${cert.icon} text-base`}></i>
                </div>
                
                <div>
                  <h5 className="font-medium text-white text-sm md:text-base leading-snug mb-1">
                    {cert.title}
                  </h5>
                  <p className="text-gray-500 text-xs font-semibold tracking-wide uppercase">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Experience;
