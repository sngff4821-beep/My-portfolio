import React, { useState, useEffect } from 'react';

function Navbar() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const hover =
    "relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500 after:transition-all after:duration-300 hover:after:w-full cursor-pointer";

  const navItems = ['Home', 'About', 'Project', 'Skill', 'Contact'];

  return (
    <nav className="w-full sticky top-0 z-50 bg-slate-900 dark:bg-gray-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6 py-4 md:py-6 text-white dark:text-gray-900">
        <a href="#" className="text-lg md:text-2xl font-bold">
          Chhen Chhoeung <span className="text-purple-700">Portfolio</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center text-sm md:text-base">
          {navItems.map((item) => (
            <li key={item} className={hover}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
          <li>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-2 py-1 md:px-3 md:py-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-300"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden p-2 rounded-md hover:bg-gray-700 dark:hover:bg-gray-300"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <ul className="md:hidden bg-slate-900 dark:bg-gray-100 text-white dark:text-gray-900 flex flex-col gap-4 px-4 py-4">
          {navItems.map((item) => (
            <li key={item} className={hover}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
          <li>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-2 py-1 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-300"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;