import React from 'react';
import { Link } from 'react-router-dom';

const Homepage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Welcome to Your Dashboard</h1>
        <div style={styles.navLinks}>
          <Link to="/settings" style={styles.link}>Settings</Link>
          <Link to="/profile" style={styles.link}>Profile</Link>
        </div>
      </div>

      <div style={styles.navigation}>
        <Link to="/courselist" style={styles.link}>
          <div style={styles.card}>Course List</div>
        </Link>
        <Link to="/enrollment" style={styles.link}>
          <div style={styles.card}>Enrollment</div>
        </Link>
        {/* <Link to="/assignment" style={styles.link}>
          <div style={styles.card}>Assignments</div>
        </Link> */}
        <Link to="/grades" style={styles.link}>
          <div style={styles.card}>Grades</div>
        </Link>
        <Link to="/certificates" style={styles.link}>
          <div style={styles.card}>Certificates</div>
        </Link>
        <Link to="/feedback" style={styles.link}>
          <div style={styles.card}>Feedback</div>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#F0F4F8',
    padding: '40px',
    borderRadius: '20px',
    fontFamily: "'Poppins', sans-serif",
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    padding: '20px',
    alignItems: 'center',
    borderBottom: '3px solid #007BFF',
    marginBottom: '30px',
  },
  title: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#333',
    margin: '0',
    textAlign: 'center',
  },
  navLinks: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    textDecoration: 'none',
    color: '#007BFF',
    fontSize: '18px',
    fontWeight: '500',
    transition: 'color 0.3s',
  },
  navigation: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    width: '100%',
    justifyContent: 'center',
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    width: '200px',
    height: '100px',
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
};

// Add hover effect for cards
const hoverStyles = {
  card: {
    transform: 'translateY(-3px)',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
  },
};

export default Homepage;
