import React from 'react';

export default function FiltersBar({onChange}){
  return (
    <div className="flex items-center gap-3 mb-3">
      <select className="px-3 py-2 rounded-md border dark:bg-gray-700" onChange={onChange}>
        <option value="">All</option>
        <option value="today">Today</option>
        <option value="week">This week</option>
        <option value="overdue">Overdue</option>
      </select>
      <select className="px-3 py-2 rounded-md border dark:bg-gray-700" onChange={onChange}>
        <option value="">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <div className="ml-auto text-sm text-gray-500">Sort: Smart</div>
    </div>
  );
}