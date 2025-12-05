import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Loginpage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/home');
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Login</h1>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <p style={styles.link}>
          Don't have an account? <Link to="/register" style={styles.registerLink}>Register here</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh', 
    backgroundColor: '#f0f4f8',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    borderRadius: '15px',
    backgroundColor: 'white',
    width: '100%',
    maxWidth: '500px', 
    transition: 'all 0.3s ease',
  },
  title: {
    marginBottom: '20px',
    fontSize: '36px',
    fontWeight: '700',
    color: '#0d47a1', 
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  input: {
    padding: '15px',
    margin: '10px 0',
    borderRadius: '10px',
    border: '1px solid #bbdefb',
    fontSize: '16px',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s ease',
  },
  button: {
    padding: '15px',
    marginTop: '20px',
    backgroundColor: '#1976d2', 
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.2s',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
    width: '100%',
  },
  link: {
    marginTop: '20px',
    fontSize: '16px',
    color: '#555',
    textAlign: 'center',
  },
  registerLink: {
    color: '#1976d2', 
    textDecoration: 'underline',
    cursor: 'pointer',
  },
};


const mediaQueries = {
  '@media (min-width: 768px)': {
    container: {
      maxWidth: '600px',
    },
    title: {
      fontSize: '40px', 
    },
    button: {
      width: '80%',
    },
  },
  '@media (min-width: 1024px)': {
    container: {
      maxWidth: '700px', 
    },
    button: {
      width: '70%', 
    },
  },
};

export default Loginpage;
