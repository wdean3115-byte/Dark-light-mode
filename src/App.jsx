import { useState } from 'react';

export default function DarkModeSwitch() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: isDark ? '#1a1a1a' : '#f5f5f5',
      transition: 'background-color 0.3s'
    }}>
      <div style={{
        padding: '40px',
        borderRadius: '10px',
        backgroundColor: isDark ? '#2d2d2d' : '#ffffff',
        boxShadow: isDark ? 'none' : '0 4px 6px rgba(0,0,0,0.1)',
        textAlign: 'center',
        transition: 'all 0.3s'
      }}>
        <h1 style={{
          color: isDark ? '#ffffff' : '#000000',
          marginBottom: '30px',
          fontSize: '28px'
        }}>
          Sleep Mode 
        </h1>
        
        <button
          onClick={() => setIsDark(!isDark)}
          style={{
            width: '60px',
            height: '30px',
            borderRadius: '15px',
            backgroundColor: isDark ? '#4a90e2' : '#cccccc',
            border: 'none',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
        >
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            position: 'absolute',
            top: '3px',
            left: isDark ? '33px' : '3px',
            transition: 'left 0.3s'
          }} />
        </button>
        
        <p style={{
          color: isDark ? '#cccccc' : '#666666',
          marginTop: '20px',
          fontSize: '16px'
        }}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </p>
      </div>
    </div>
  );
}