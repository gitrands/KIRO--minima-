import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function StatsDashboard(){
  const [tasks, setTasks] = useState([]);
  
  useEffect(()=>{
    axios.get('/api/tasks').then(r=>setTasks(r.data));
  }, []);
  
  const byPriority = ['high','medium','low'].map(p=>({ name:p, value: tasks.filter(t=>t.priority===p).length }));
  const byStatus = ['todo','in-progress','done'].map(s=>({ name:s, value: tasks.filter(t=>t.status===s).length }));
  
  return (
    <div className="p-3 rounded-md border dark:border-gray-700 bg-white dark:bg-gray-800 space-y-4">
      <div className="font-semibold">Stats</div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={byPriority} dataKey="value" nameKey="name" innerRadius={30} outerRadius={50}>
              {byPriority.map((_,i)=> <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={byStatus}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#8884d8" /></BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}