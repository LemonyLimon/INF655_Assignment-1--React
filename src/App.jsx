import React, { useState } from 'react';
import Greeting from './components/Greeting';
import UserInfo from './components/UserInfo';
import TaskForm from './components/TaskForm';
import TaskComponent from './components/TaskComponent';

const appStyles = {
  backgroundColor: '#59797d', 
  color: '#c4c1ff', 
  fontFamily: 'Georgia, serif',
  fontSize: '20px',
  textAlign: 'center',        
  minHeight: '100vh',   
  width: '100vw',
  padding: '20px',
  lineHeight: '1.6'
};


function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: 'Buy groceries', desc: 'Milk and eggs' },
    { id: 2, name: 'Midterm project', desc: 'Complete React tasks' }
  ]);

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  return (
    <div className="App" style={appStyles}> 
      
      
      <Greeting username="Melanie" />
      <UserInfo name="Melanie Caines" profession="Territory Sales Manager" />
      
      <hr style={{ margin: '20px 0' }} />
      
      <div className="task-section" style={{ marginTop: '20px' }}>
        <TaskForm addTask={addTask} />
        <TaskComponent tasks={tasks} deleteTask={deleteTask} />
      </div>

    </div>
  );
}

export default App;