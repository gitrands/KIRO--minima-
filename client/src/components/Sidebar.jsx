import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiCalendar, FiLayers, FiSettings } from 'react-icons/fi';

const NavItem = ({to, icon, label}) => (
  <NavLink to={to} className={({isActive}) => `flex items-center gap-3 px-3 py-2 rounded-md ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
    <span className="text-xl">{icon}</span>
    <span>{label}</span>
  </NavLink>
);

export default function Sidebar(){
  return (
    <aside className="w-64 hidden lg:block">
      <div className="p-3 space-y-4">
        <div className="text-sm text-gray-500 uppercase">Workspace</div>
        <NavItem to="/dashboard" icon={<FiHome/>} label="Dashboard" />
        <NavItem to="/calendar" icon={<FiCalendar/>} label="Calendar" />
        <NavItem to="/projects" icon={<FiLayers/>} label="Projects" />
        <NavItem to="/settings" icon={<FiSettings/>} label="Settings" />
        <div className="mt-4 p-3 rounded-md bg-white dark:bg-gray-800 border dark:border-gray-700">
          <div className="text-xs text-gray-400">Quick actions</div>
          <div className="mt-2 space-y-2">
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700">+ New Task</button>
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700">+ New Project</button>
          </div>
        </div>
      </div>
    </aside>
  );
}