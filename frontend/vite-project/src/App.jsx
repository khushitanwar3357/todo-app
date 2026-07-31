import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Nevbar from "./Components/Nevbar";
import AddTask from "./Components/AddTask";
import TaskList from "./Components/TaskList";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import About from './Components/About';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStatus = localStorage.getItem('isLoggedIn');
    if (userStatus === 'true') {
      setIsLoggedIn(true);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  return (
    <>
      <Nevbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {isLoggedIn && (
        <h1 style={{ 
          textAlign: 'center', 
          marginTop: '30px', 
          marginBottom: '10px',
          color: '#1e293b',
          fontSize: '32px',
          fontWeight: '800',
          letterSpacing: '1px'
        }}>
          TODO APP
        </h1>
      )}

      <Routes>
        <Route 
          path="/login" 
          element={isLoggedIn ? <Navigate to="/" /> : <Login onLoginSuccess={() => setIsLoggedIn(true)} />} 
        />
        <Route 
          path="/signup" 
          element={isLoggedIn ? <Navigate to="/" /> : <Signup />} 
        />

        <Route 
          path="/" 
          element={
            isLoggedIn ? (
              <TaskList />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        
        <Route 
          path="/add" 
          element={isLoggedIn ? <AddTask /> : <Navigate to="/login" />} 
        />
        
        <Route 
  path="/about" 
  element={isLoggedIn ? <About /> : <Navigate to="/login" />} 
/>


        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
