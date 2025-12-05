import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Registerpage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registered:', { name, email, password });
    navigate('/login');
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h2 style={styles.title}>Register</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Register</button>
        </form>
        <p style={styles.link}>
          Already have an account? <span onClick={() => navigate('/login')} style={styles.linkText}>Login here</span>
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
  linkText: {
    color: '#1976d2', 
    cursor: 'pointer',
    textDecoration: 'underline',
  },
};

export default Registerpage;
