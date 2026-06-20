import React from 'react';

const About = () => {
  const interests = [
    { name: 'Coding', icon: 'fa-solid fa-code' },
    { name: 'Photography', icon: 'fa-solid fa-camera' },
    { name: 'Travel', icon: 'fa-solid fa-plane' },
    { name: 'Writing', icon: 'fa-solid fa-pen-fancy' },
    { name: 'Cricket', icon: 'fa-solid fa-award' },
  ];

  return (
    <div className="flex flex-col gap-16 md:gap-20 py-6 md:py-12">

      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-normal text-white">
          About <span className="text-emerald-500">Me</span>
        </h1>
        {/* <p className="text-gray-400 mt-2 text-base">
          Who I am, my educational background, my hobbies, and what drives my career.
        </p> */}
      </div>

      {/* Primary Section: Who I Am & Image */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-medium text-white flex items-center gap-2">
              <i className="fa-solid fa-user text-emerald-400 text-lg"></i> Who I Am
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              I'm a Software Engineer with a Computer Science background and experience building backend systems using Java Spring Boot and C# .NET. I enjoy designing scalable APIs, solving complex problems, and creating products that deliver real business value.
            </p>
          </div>

          {/* Career Goal Block */}
          <div className="glass-effect rounded-2xl p-6 border-l-4 border-emerald-500 relative overflow-hidden">
            <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">Career Goal</h3>
            <p className="text-gray-300 text-base leading-relaxed">
              Seeking Software Engineer opportunities focused on Backend Development, Full Stack Engineering, and Cloud Technologies.
            </p>
          </div>
        </div>

        {/* Right Photo Column */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-full max-w-[300px] aspect-square flex items-center justify-center">
            {/* Soft background glow */}
            <div className="absolute inset-0 bg-emerald-500/5 rounded-full filter blur-3xl opacity-60"></div>

            {/* Circle backdrop frame */}
            <div className="absolute w-[240px] h-[240px] rounded-full bg-zinc-900/40 border border-white/5 shadow-xl"></div>

            {/* Transparent profile image floating */}
            <img
              src="/image_1198-removebg-preview-Picsart-AiImageEnhancer.png"
              alt="Patan Abubakar"
              className="absolute bottom-0 w-[260px] h-auto max-h-[300px] object-contain drop-shadow-[0_8px_16px_rgba(16,185,129,0.1)]"
            />
          </div>
        </div>
      </section>

      {/* Secondary Section: Education & Interests Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-900">

        {/* Education Card */}
        <div className="glass-effect rounded-2xl p-6 flex flex-col gap-5 hover:border-emerald-500/20 transition-all duration-300">
          <h3 className="text-lg font-medium text-white flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <i className="fa-solid fa-graduation-cap text-sm"></i>
            </div>
            Education
          </h3>

          <div className="space-y-1">
            <h4 className="font-medium text-white text-base">B.Tech in Computer Science Engineering</h4>
            <p className="text-gray-300 text-sm">R K College of Engineering</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-3 py-1 rounded bg-zinc-950/60 border border-white/5 text-gray-400 text-xs font-semibold">
                Graduated 2024
              </span>
              <span className="px-3 py-1 rounded bg-zinc-950/60 border border-white/5 text-emerald-400 text-xs font-semibold">
                CGPA: 7.52
              </span>
            </div>
          </div>
        </div>

        {/* Interests Card */}
        <div className="glass-effect rounded-2xl p-6 flex flex-col gap-5 hover:border-emerald-500/20 transition-all duration-300">
          <h3 className="text-lg font-medium text-white flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <i className="fa-solid fa-heart text-sm"></i>
            </div>
            Interests
          </h3>

          <div className="flex flex-wrap gap-2.5">
            {interests.map((interest, idx) => (
              <span
                key={idx}
                className="px-3.5 py-2 rounded-xl bg-zinc-950/40 border border-white/5 text-gray-300 text-sm font-medium flex items-center gap-2 hover:border-emerald-500/10 hover:bg-emerald-500/5 transition-colors"
              >
                <i className={`${interest.icon} text-emerald-400 text-xs`}></i>
                {interest.name}
              </span>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
};

export default About;
