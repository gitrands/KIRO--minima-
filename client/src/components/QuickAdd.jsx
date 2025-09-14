import React, {useState} from 'react';
import axios from 'axios';

export default function QuickAdd({onTaskCreated}){
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const submit = async (e) => {
    e && e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const parseRes = await axios.post('/api/parse', { text });
      const parsed = parseRes.data;
      // prepare object for server
      const payload = {
        title: parsed.title || text,
        notes: parsed.notes || '',
        due: parsed.due,
        estimateMinutes: parsed.estimateMinutes,
        priority: parsed.priority,
        tags: parsed.tags || []
      };
      await axios.post('/api/tasks', payload);
      setText('');
      onTaskCreated && onTaskCreated();
    } catch (err) {
      console.error(err);
      alert('Failed to add task');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={submit} style={{display:'flex', gap:8, marginBottom:16}}>
      <input
        value={text}
        onChange={e=>setText(e.target.value)}
        placeholder={"Quick add — e.g. 'Email Alice tomorrow 9am #work 30min urgent'"}
        style={{flex:1, padding:10, borderRadius:8, border:'1px solid #ddd'}}
      />
      <button type="submit" disabled={loading} style={{padding:'10px 14px', borderRadius:8}}>
        Add
      </button>
    </form>
  );
}
