import React, { useState, useEffect } from 'react';
import Greeting from './components/Greeting';
import UserInfo from './components/UserInfo';
import TaskForm from './components/TaskForm';
import TaskComponent from './components/TaskComponent';
import Register from './components/Register';
import { useAuth } from './AuthContext';
import { db } from './firebase';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  doc, 
  deleteDoc 
} from 'firebase/firestore';

const appStyles = {
  backgroundColor: '#59797d', 
  color: '#c4c1ff', 
  fontFamily: 'Georgia, serif',
  fontSize: '20px',
  textAlign: 'center',        
  minHeight: '100vh',   
  width: '100x',
  padding: '20px',
  lineHeight: '1.6'
};

function App() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }

    const q = query(
      collection(db, "tasks"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskData = [];
      snapshot.forEach((doc) => {
        taskData.push({ id: doc.id, ...doc.data() });
      });
      setTasks(taskData);
    });

    return () => unsubscribe();
  }, [user]);

  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteDoc(doc(db, "tasks", id));
      } catch (error) {
        console.error("Error deleting task:", error);
      }
    }
  };

  return (
    <div className="App" style={appStyles}> 
      {!user ? (
        <div>
          <h1>Welcome to Task Manager</h1>
          <p>Please register to manage your tasks.</p>
          <Register />
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <Greeting username={user.email} /> 
             <button onClick={() => logout()} style={{ padding: '10px', cursor: 'pointer' }}>Logout</button>
          </div>
          
          <UserInfo name="Melanie Caines" profession="Territory Sales Manager" />
          
          <hr style={{ margin: '20px 0' }} />
          
          <div className="task-section" style={{ marginTop: '20px' }}>
            <TaskForm />
            <TaskComponent tasks={tasks} deleteTask={deleteTask} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;