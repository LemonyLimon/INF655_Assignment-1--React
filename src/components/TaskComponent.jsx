import React, { useState } from 'react';

const TaskComponent = ({ tasks, deleteTask }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [displayTasks, setDisplayTasks] = useState(tasks);

  // Sync internal state with props
  React.useEffect(() => {
    setDisplayTasks(tasks);
  }, [tasks]);

  const handleSort = () => {
    const sorted = [...displayTasks].sort((a, b) => a.name.localeCompare(b.name));
    setDisplayTasks(sorted);
  };

  const filteredTasks = displayTasks.filter(task =>
    task.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input 
        placeholder="Search tasks..." 
        onChange={(e) => setSearchTerm(e.target.value)} 
      />
      <button onClick={handleSort}>Sort by Name</button>
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
  <strong>{task.name}</strong>: {task.desc}
  <button onClick={() => deleteTask(task.id)}>Delete</button>
</li>
        ))}
      </ul>
    </div>
  );
};

export default TaskComponent;