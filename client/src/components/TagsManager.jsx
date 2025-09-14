import React from 'react';

export default function TagsManager(){
  return (
    <div className="p-3 rounded-md border dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="font-semibold mb-2">Tags</div>
      <div className="flex flex-wrap gap-2">
        <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">work</span>
        <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">personal</span>
      </div>
    </div>
  );
}