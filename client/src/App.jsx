import React, {useState, useEffect} from 'react';
import axios from 'axios';
import QuickAdd from './components/QuickAdd';
import TaskList from './components/TaskList';

export default function App(){
  const [tasks, setTasks] = useState([]);
  
  const fetchTasks = async ()=> {
    const res = await axios.get('/api/tasks');
    setTasks(res.data);
  };
  
  useEffect(()=> { 
    fetchTasks(); 
  }, []);
  
  return (
    <div style={{maxWidth:768, margin:'40px auto', fontFamily:'system-ui, sans-serif'}}>
      <h1 style={{fontSize:28}}>Minima</h1>
      <QuickAdd onTaskCreated={fetchTasks}/>
      <TaskList tasks={tasks} onRefresh={fetchTasks}/>
    </div>
  );
}
