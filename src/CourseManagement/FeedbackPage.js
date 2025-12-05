
import React, { useState } from 'react';

const SimpleFeedbackForm = () => {
  const [feedback, setFeedback] = useState('');
  const [feedbackList, setFeedbackList] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedbackList([...feedbackList, feedback]);
    setFeedback(''); // Clear input field after submission
  };

  return (
    <div style={styles.container}>
      
      <h1 style={styles.header}>Feedback</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="What did you think about the course?"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Submit</button>
      </form>

      <h2 style={styles.subHeader}>Previous Feedback</h2>
      {feedbackList.length > 0 ? (
        <ul style={styles.feedbackList}>
          {feedbackList.map((feedback, index) => (
            <li key={index} style={styles.feedbackItem}>{feedback}</li>
          ))}
        </ul>
      ) : (
        <p>No feedback yet.</p>
      )}
    </div>
  );
};

export default SimpleFeedbackForm;

const styles = {
  container: {
    padding: '20px',
    maxWidth: '400px',
    margin: 'auto',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    fontSize: '24px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '10px',
    fontSize: '16px',
    color: '#fff',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  subHeader: {
    fontSize: '20px',
    textAlign: 'center',
    marginTop: '20px',
  },
  feedbackList: {
    listStyleType: 'none',
    padding: '0',
  },
  feedbackItem: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginBottom: '5px',
  },
};
