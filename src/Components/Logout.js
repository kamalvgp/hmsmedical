import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any authentication data here if needed
    localStorage.clear();
    sessionStorage.clear();
    // Redirect to login page after logout
    navigate('/Login');
  }, [navigate]);

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      color: '#232f66'
    }}>
      Logging out...
    </div>
  );
}