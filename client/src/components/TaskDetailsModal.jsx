import React, { useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';

Modal.setAppElement('#root');

export default function TaskDetailsModal({ task, onClose }) {
  const [form, setForm] = useState({ ...task });
  
  const save = async () => {
    await axios.put(`/api/tasks/${task._id}`, form);
    onClose();
  };
  
  const remove = async () => {
    if (!confirm('Delete task?')) return;
    await axios.delete(`/api/tasks/${task._id}`);
    onClose();
  };
  
  return (
    <Modal 
      isOpen={true} 
      onRequestClose={onClose} 
      contentLabel="Edit task details"
      ariaHideApp={true}
      className="max-w-2xl mx-auto my-20 bg-white dark:bg-gray-800 p-6 rounded-md outline-none focus:ring-2 focus:ring-primary"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 id="modal-title" className="text-lg font-semibold">Edit Task</h3>
        <div className="text-sm text-gray-500">{new Date(task.createdAt).toLocaleString()}</div>
      </div>
      <div className="space-y-3" role="form" aria-labelledby="modal-title">
        <input 
          value={form.title} 
          onChange={e=>setForm({...form, title:e.target.value})} 
          placeholder="Task title"
          aria-label="Task title"
          className="w-full px-3 py-2 rounded-md border dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent" 
        />
        <textarea 
          value={form.notes} 
          onChange={e=>setForm({...form, notes:e.target.value})} 
          placeholder="Task notes"
          aria-label="Task notes"
          className="w-full px-3 py-2 rounded-md border dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent" 
          rows="4" 
        />
        <div className="flex gap-2">
          <input 
            value={form.estimateMinutes || ''} 
            onChange={e=>setForm({...form, estimateMinutes: parseInt(e.target.value||0,10)})} 
            placeholder="Estimate minutes" 
            aria-label="Time estimate in minutes"
            type="number"
            min="0"
            className="px-3 py-2 rounded-md border dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent" 
          />
          <select 
            value={form.priority} 
            onChange={e=>setForm({...form, priority:e.target.value})} 
            aria-label="Task priority"
            className="px-3 py-2 rounded-md border dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
        <div className="flex justify-end gap-2">
          <button 
            onClick={remove} 
            className="px-3 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            aria-label="Delete this task permanently"
          >
            Delete
          </button>
          <button 
            onClick={save} 
            className="px-3 py-2 rounded-md bg-primary text-white hover:bg-blue-700 focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Save task changes"
          >
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
}