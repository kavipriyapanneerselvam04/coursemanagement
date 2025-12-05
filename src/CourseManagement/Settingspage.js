import React, { useState } from 'react';

const SettingsPage = () => {
  const [username, setUsername] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [notifications, setNotifications] = useState(true);
  const [password, setPassword] = useState('');
  const [language, setLanguage] = useState('English');
  const [theme, setTheme] = useState('light');
  const [privacy, setPrivacy] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    
    console.log('Settings saved:', { 
      username, 
      email, 
      notifications, 
      password, 
      language, 
      theme, 
      privacy 
    });
    alert('Settings saved successfully!');
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.title}>Settings</h2>
        <form onSubmit={handleSave} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>
              Notifications:
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                style={styles.checkbox}
              />
            </label>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Language:</label>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)} 
              style={styles.input}
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Theme:</label>
            <select 
              value={theme} 
              onChange={(e) => setTheme(e.target.value)} 
              style={styles.input}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>
              Privacy Mode:
              <input
                type="checkbox"
                checked={privacy}
                onChange={() => setPrivacy(!privacy)}
                style={styles.checkbox}
              />
            </label>
          </div>
          <button type="submit" style={styles.button}>Save Settings</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(to right, #e1f5fe, #bbdefb)', 
  },
  formContainer: {
    background: '#ffffff', 
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', 
    width: '100%',
    maxWidth: '500px', 
  },
  title: {
    marginBottom: '20px',
    fontSize: '28px', 
    fontWeight: '600',
    color: '#0d47a1', 
    textAlign: 'center', 
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  field: {
    marginBottom: '15px', 
    width: '100%',
  },
  label: {
    marginBottom: '5px',
    fontSize: '16px', 
    color: '#555',
  },
  input: {
    padding: '12px', 
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '16px',
    width: '100%',
    outline: 'none', 
  },
  checkbox: {
    marginLeft: '10px',
  },
  button: {
    padding: '12px',
    backgroundColor: '#2196f3',
    color: '#ffffff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.2s', 
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)', 
  },
};

export default SettingsPage;
