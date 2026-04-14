import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../AuthContext';

const TaskForm = () => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !desc) {
      alert("Please fill in both the task name and description.");
      return;
    }

    try {
      await addDoc(collection(db, "tasks"), {
        userId: user.uid,
        name: name,
        desc: desc,
        createdAt: serverTimestamp()
      });
      setName('');
      setDesc('');
    } catch (error) {
      console.error("Error adding task:", error);
    }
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