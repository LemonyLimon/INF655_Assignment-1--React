import React, { useState } from 'react';

const TaskForm = ({ addTask }) => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !desc) {
      alert("Please fill in both the task name and description.");
      return;
    }
    addTask({ id: Date.now(), name, desc });
    setName('');
    setDesc('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        placeholder="Task Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        placeholder="Description" 
        value={desc} 
        onChange={(e) => setDesc(e.target.value)} 
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default TaskForm;