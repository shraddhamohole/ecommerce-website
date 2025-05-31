import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDefaultLogin = () => {
    setEmail('testuser@example.com');
    setPassword('Test@123');
  };

  const handleLogin = () => {
    alert(`Logged in as: ${email}`);
    navigate('/category');
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.formBox}>
        <h2 style={styles.title}>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>
        <button
          onClick={handleDefaultLogin}
          style={{ ...styles.button, backgroundColor: '#6c757d' }}
        >
          Use Default Credentials
        </button>
        <p style={styles.registerText}>
          New user?{' '}
          <span style={styles.link} onClick={() => navigate('/register')}>
            Register here
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundImage: "url('/assets/login.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    height: '100vh',
    width: '100vw',
    fontFamily: 'Inter, Roboto, sans-serif',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    padding: '20px',
  },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#00000060',
    zIndex: 1,
  },
  formBox: {
    zIndex: 2,
    backgroundColor: '#ffffffdd',
    padding: '30px 20px',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '380px',
    minWidth: '260px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
    textAlign: 'center',
    boxSizing: 'border-box',
  },
  title: {
    marginBottom: '20px',
    fontSize: '24px',
  },
  input: {
    width: '100%',
    padding: '12px',
    margin: '10px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '12px',
    margin: '8px 0',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#007bff',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
  },
  registerText: {
    marginTop: '10px',
    fontSize: '14px',
  },
  link: {
    color: '#007bff',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
};

// Inject responsive styles using plain CSS (Optional but cleaner)
const styleSheet = document.createElement("style");
styleSheet.innerHTML = `
  @media (max-width: 480px) {
    .formBox {
      max-width: 90% !important;
      padding: 20px 15px !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default LoginScreen;
