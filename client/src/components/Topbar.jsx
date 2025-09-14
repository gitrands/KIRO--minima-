import React from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiBell, FiSun, FiMoon } from 'react-icons/fi';

export default function Topbar({ theme, setTheme }) {
  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
      <div className="app-container flex items-center justify-between py-3 px-4">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="font-semibold text-lg">Minima</Link>
          <div className="hidden md:block">
            <input placeholder="Search tasks, tags, projects..." className="px-3 py-2 rounded-md border dark:bg-gray-700 dark:border-gray-700 focus:outline-none w-64"/>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button title="Notifications" className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"><FiBell/></button>
          <button title="Toggle theme" onClick={()=> setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
            {theme === 'dark' ? <FiSun/> : <FiMoon/>}
          </button>
        </div>
      </div>
    </header>
  );
}