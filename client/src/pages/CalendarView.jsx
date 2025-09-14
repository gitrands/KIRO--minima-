import React, { useEffect, useState } from 'react';
import { startOfMonth, endOfMonth, eachDayOfInterval, format } from 'date-fns';
import axios from 'axios';

export default function CalendarView(){
  const [tasks, setTasks] = useState([]);
  
  useEffect(()=>{
    axios.get('/api/tasks').then(r=>setTasks(r.data));
  }, []);
  
  const start = startOfMonth(new Date());
  const days = eachDayOfInterval({ start, end: endOfMonth(start) });
  
  const tasksByDay = {};
  tasks.forEach(t=>{
    if (!t.due) return;
    const day = format(new Date(t.due),'yyyy-MM-dd');
    tasksByDay[day] ||= [];
    tasksByDay[day].push(t);
  });
  
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Calendar</h2>
      <div className="grid grid-cols-7 gap-2">
        {days.map(d=>{
          const key = format(d,'yyyy-MM-dd');
          return (
            <div key={key} className="p-2 min-h-[90px] rounded-md border dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="text-xs text-gray-400">{format(d,'d')}</div>
              <div className="mt-2 text-sm space-y-1">
                {(tasksByDay[key] || []).slice(0,3).map(t=> <div key={t._id} className="text-sm truncate">{t.title}</div>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}