import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import BackgroundDecorations from '../common/BackgroundDecorations';

const Layout = () => {
  const [isLight, setIsLight] = useState(false);
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initialize theme from local storage or browser preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const isLightMode = savedTheme === 'light';
    setIsLight(isLightMode);
    if (isLightMode) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, []);

  // Sync login status on route changes
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('adminToken'));
  }, [location]);

  // Toggle theme callback
  const toggleTheme = () => {
    const newMode = !isLight;
    setIsLight(newMode);
    if (newMode) {
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
    }
  };

  const baseNavItems = [
    { to: '/', icon: 'fa-solid fa-house', label: 'Home' },
    { to: '/about', icon: 'fa-solid fa-user', label: 'About' },
    { to: '/skills', icon: 'fa-solid fa-code', label: 'Skills' },
    { to: '/projects', icon: 'fa-solid fa-table-cells-large', label: 'Projects' },
    { to: '/journey', icon: 'fa-solid fa-route', label: 'Journey' },
    { to: '/updates', icon: 'fa-solid fa-pen-nib', label: 'Updates' },
    { to: '/contact', icon: 'fa-solid fa-envelope', label: 'Contact' },
  ];

  const navItems = isLoggedIn
    ? [
        ...baseNavItems.slice(0, 6),
        { to: '/dashboard', icon: 'fa-solid fa-gauge', label: 'Dashboard' },
        baseNavItems[6]
      ]
    : baseNavItems;


  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-emerald-500 selection:text-white pb-24 md:pb-0">
      {/* Background Random Floating Shapes/Icons */}
      <BackgroundDecorations />


      {/* Floating Theme Switcher Button */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer theme-toggle-btn"
        aria-label="Toggle Theme"
      >
        <i className={`fa-solid ${isLight ? 'fa-moon' : 'fa-sun'} text-base`}></i>
      </button>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-6xl mx-2 md:mx-10 px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <Outlet />
      </main>

      {/* Floating Navigation Dock */}
      <nav className="fixed z-50 transition-all duration-300
        bottom-6 left-1/2 -translate-x-1/2 flex flex-row gap-1.5 p-1.5 rounded-full glass-effect
        md:bottom-auto md:left-auto md:right-8 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:flex-col md:p-3 md:gap-4"
      >
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            aria-label={item.label}
            className={({ isActive }) => `w-8.5 h-8.5 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer group relative
              ${isActive
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20 scale-105'
                : 'bg-zinc-900/60 text-gray-400 hover:text-white border border-white/5 hover:border-emerald-500/30'
              }`}
          >
            {/* CSS Tooltip (Desktop: Left, Mobile: Top) */}
            <div className="pointer-events-none scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200
              absolute bg-zinc-950/95 border border-zinc-800/80 text-gray-200 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1.5 rounded-lg shadow-2xl whitespace-nowrap z-50
              bottom-full mb-3 left-1/2 -translate-x-1/2
              md:bottom-auto md:mb-0 md:top-1/2 md:-translate-y-1/2 md:right-full md:left-auto md:translate-x-0 md:mr-3"
            >
              {item.label}
            </div>

            <i className={`${item.icon} text-xs md:text-base`}></i>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
