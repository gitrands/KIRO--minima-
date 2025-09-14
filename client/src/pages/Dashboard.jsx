import React, { useEffect, useState } from 'react';
import QuickAdd from '../components/QuickAdd';
import FiltersBar from '../components/FiltersBar';
import TaskList from '../components/TaskList';
import StatsDashboard from './StatsDashboard';

export default function Dashboard(){
  const [refreshKey, setRefreshKey] = useState(0);
  
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1">
          <QuickAdd onTaskCreated={()=> setRefreshKey(k=>k+1)} />
          <FiltersBar onChange={()=> setRefreshKey(k=>k+1)} />
          <TaskList key={refreshKey} />
        </div>
        <aside className="w-80">
          <StatsDashboard />
        </aside>
      </div>
    </div>
  );
}