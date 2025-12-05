import React from 'react';


function Hopage() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Language Learning App</h1>
        <nav>
          <a href="#features" style={styles.navLink}>Features</a>
          <a href="#about" style={styles.navLink}>About</a>
          <a href="#contact" style={styles.navLink}>Contact</a>
        </nav>
      </header>

      <section style={styles.heroSection}>
        <h2>Learn Languages Anytime, Anywhere</h2>
        <p>Our app helps you learn new languages fast and effectively.</p>
        <button style={styles.ctaButton}>Get Started</button>
      </section>

      <section id="features" style={styles.section}>
        <h3>Features</h3>
        <ul>
          <li>Interactive Lessons</li>
          <li>Vocabulary Games</li>
          <li>Speech Recognition</li>
          <li>Personalized Learning Plans</li>
        </ul>
      </section>

      <section id="about" style={styles.section}>
        <h3>About Us</h3>
        <p>We are committed to helping people communicate across languages through engaging, fun, and effective learning tools.</p>
      </section>

      <section id="contact" style={styles.section}>
        <h3>Contact</h3>
        <p>Email us at: support@languageapp.com</p>
      </section>

      <footer style={styles.footer}>
        <p>&copy; 2024 Language Learning App. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Simple styles object for inline styling
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    padding: '20px',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: '10px',
    color: 'white',
    marginBottom: '20px',
  },
  navLink: {
    color: 'white',
    marginLeft: '10px',
    textDecoration: 'none',
    fontSize: '16px',
  },
  heroSection: {
    padding: '40px',
    backgroundColor: '#f2f2f2',
    marginBottom: '20px',
  },
  ctaButton: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
  },
  section: {
    padding: '20px',
    marginBottom: '20px',
  },
  footer: {
    padding: '10px',
    backgroundColor: '#333',
    color: 'white',
  },
};

// Render the App component


// Default export the App component
export default Hopage;
