import React, { useState, useEffect } from 'react';

const STATIC_JOURNEY_ITEMS = [
  {
    grade: 'Trainee Software Developer',
    institution: 'Star Knowledge',
    score: 'Full-time Work',
    location: 'Bengaluru, India',
    period: '2025 Nov - Present',
    icon: 'fa-solid fa-briefcase'
  },
  {
    grade: 'Software Intern',
    institution: 'Tap Academy',
    score: 'Internship',
    location: 'Bengaluru, India',
    period: '2024 Feb - 2025 Jan',
    icon: 'fa-solid fa-briefcase'
  },
  {
    grade: 'B.Tech - Computer Science Engineering',
    institution: 'R K College of Engineering',
    score: '7.5/10 (70%)',
    location: 'Vijayawada, AP, India',
    period: '2020 - 2024',
    icon: 'fa-solid fa-graduation-cap'
  },
  {
    grade: '12th Grade (Intermediate)',
    institution: 'Sri Sai Junior College',
    score: '10/10 (96%)',
    location: 'Bapatla, AP, India',
    period: '2018 - 2020',
    icon: 'fa-solid fa-school'
  },
  {
    grade: '10th Grade (SSC)',
    institution: 'Akshar Vidya Bhavan High School',
    score: '10/10 (95%)',
    location: 'Bapatla, AP, India',
    period: '2018 Passed',
    icon: 'fa-solid fa-book-open'
  }
];

const JourneyItem = ({ item, isLast }) => {
  return (
    <div className="relative pl-8 pb-10">
      {!isLast && <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-zinc-800"></div>}
      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-zinc-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-md shadow-emerald-500/10">
        <i className={`${item.icon || 'fa-solid fa-graduation-cap'} text-[10px]`}></i>
      </div>
      <div className="glass-effect rounded-2xl p-5 hover:border-emerald-500/15 transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
          <div>
            <h3 className="text-lg font-medium text-white">{item.grade}</h3>
            <p className="text-gray-300 text-sm mt-0.5">{item.institution}</p>
          </div>
          <span className="px-3 py-1 rounded bg-zinc-950/60 border border-white/5 text-emerald-400 text-xs font-medium self-start sm:self-auto">{item.period}</span>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-gray-400 mt-4 border-t border-zinc-900/50 pt-3">
          <div><span className="text-emerald-400 font-medium">Type/Score:</span> {item.score}</div>
          <div><span className="text-emerald-400 font-medium">Location:</span> {item.location}</div>
        </div>
      </div>
    </div>
  );
};

const Journey = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/journey')
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(d => setItems(d.length ? d : STATIC_JOURNEY_ITEMS))
      .catch(() => setItems(STATIC_JOURNEY_ITEMS))
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="flex flex-col gap-10 max-w-4xl mx-auto">
      <div>
        <h1 className="text-4xl font-normal text-white">My Career & <span className="text-emerald-500">Journey</span></h1>
      </div>
      {loading ? <div className="text-gray-500 text-sm animate-pulse">Loading journey...</div> : (
        <div className="mt-4">
          {items.map((item, idx) => <JourneyItem key={item.id || idx} item={item} isLast={idx === items.length - 1} />)}
        </div>
      )}
    </div>
  );
};

export default Journey;
