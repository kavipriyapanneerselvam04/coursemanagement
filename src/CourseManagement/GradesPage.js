import React, { useState, useEffect } from 'react';

const GradesPage = () => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      const fetchedGrades = [
        { id: 1, courseTitle: 'Introduction to React', grade: 'A' },
        { id: 2, courseTitle: 'Advanced JavaScript', grade: 'B+' },
        { id: 3, courseTitle: 'CSS Flexbox Guide', grade: 'A-' },
      ];
      setGrades(fetchedGrades);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <p style={styles.loading}>Loading grades...</p>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Your Grades</h1>

      {grades.length > 0 ? (
        <ul style={styles.gradeList}>
          {grades.map((grade) => (
            <li key={grade.id} style={styles.gradeItem}>
              <strong>{grade.courseTitle}</strong>: {grade.grade}
            </li>
          ))}
        </ul>
      ) : (
        <p style={styles.noGrades}>No grades available.</p>
      )}
    </div>
  );
};

export default GradesPage;

const styles = {
  page: {
    padding: '40px',
    fontFamily: '"Montserrat", sans-serif',
    backgroundColor: '#f0f4f8', 
    textAlign: 'center',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  header: {
    fontSize: '32px',
    marginBottom: '30px',
    color: '#3b5998', 
    textTransform: 'uppercase',
    letterSpacing: '1px',
    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.1)',
  },
  loading: {
    fontSize: '20px',
    color: '#777', 
    textAlign: 'center',
    fontWeight: '600',
  },
  gradeList: {
    listStyleType: 'none',
    padding: '0',
    margin: '0 auto',
    display: 'inline-block',
    maxWidth: '600px',
  },
  gradeItem: {
    border: '1px solid #d1e7dd', 
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '15px',
    backgroundColor: '#ffffff', 
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    color: '#495057',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer',
    fontSize: '18px',
  },
  noGrades: {
    fontSize: '18px',
    color: '#6c757d', 
    fontStyle: 'italic',
  },
};


const hoverEffect = {
  ':hover': {
    transform: 'scale(1.03)',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.2)',
  },
};


Object.assign(styles.gradeItem, hoverEffect);
