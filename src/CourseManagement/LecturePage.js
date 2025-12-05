
import React, { useState, useEffect } from 'react';

const LecturePage = () => {
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const fetchedLectures = [
        {
          id: 1,
          title: 'Introduction to React',
          content: 'Overview of React components and state management.',
          objectives: [
            'Understand the basics of React components',
            'Learn about state management',
            'Set up a simple React project'
          ],
          notes: 'React is a JavaScript library for building user interfaces...',
          relatedResources: [
            { title: 'React Documentation', url: 'https://reactjs.org/docs/getting-started.html' },
            { title: 'State and Lifecycle', url: 'https://reactjs.org/docs/state-and-lifecycle.html' }
          ],
          quiz: [
            { question: 'What is a React component?', options: ['A function', 'An object', 'A class'], correctAnswer: 'A function' },
            { question: 'What hook is used for state management?', options: ['useState', 'useEffect', 'useContext'], correctAnswer: 'useState' },
            { question: 'What command is used to start a new React project?', options: ['npx create-react-app', 'npm start', 'yarn init'], correctAnswer: 'npx create-react-app' },
            { question: 'What is JSX in React?', options: ['JavaScript XML', 'Java Syntax Extension', 'JavaScript Syntax Extension'], correctAnswer: 'JavaScript XML' },
            { question: 'Which method is used to update the DOM in React?', options: ['setState', 'render', 'update'], correctAnswer: 'render' },
          ]
        },
      ];
      setLectures(fetchedLectures);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubmitQuiz = () => {
    let calculatedScore = 0;

    lectures[0].quiz.forEach((q, index) => {
      const selectedOption = document.querySelector(`input[name="question${index}"]:checked`);
      if (selectedOption && selectedOption.value === q.correctAnswer) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);
    setQuizCompleted(true);
    if (calculatedScore >= lectures[0].quiz.length * 0.7) {
      setShowCertificate(true);
    }
  };

  if (loading) {
    return <p style={styles.loading}>Loading lectures...</p>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Your Lectures</h1>
      {lectures.map((lecture) => (
        <div key={lecture.id} style={styles.lectureItem}>
          <h2 style={styles.lectureTitle}>{lecture.title}</h2>
          <p style={styles.lectureContent}>{lecture.content}</p>
          
          <h3 style={styles.subHeader}>Objectives</h3>
          <ul>
            {lecture.objectives.map((objective, index) => (
              <li key={index} style={styles.objectiveItem}>{objective}</li>
            ))}
          </ul>

          <h3 style={styles.subHeader}>Lecture Notes</h3>
          <p style={styles.notesContent}>{lecture.notes}</p>

          <h3 style={styles.subHeader}>Related Resources</h3>
          <ul>
            {lecture.relatedResources.map((resource, index) => (
              <li key={index}><a href={resource.url} target="_blank" rel="noopener noreferrer" style={styles.resourceLink}>{resource.title}</a></li>
            ))}
          </ul>

          <h3 style={styles.subHeader}>Quiz</h3>
          {lecture.quiz.map((q, index) => (
            <div key={index} style={styles.quizItem}>
              <p>{q.question}</p>
              {q.options.map((option, idx) => (
                <label key={idx} style={styles.quizOption}>
                  <input type="radio" name={`question${index}`} value={option} />
                  {option}
                </label>
              ))}
            </div>
          ))}
          <button onClick={handleSubmitQuiz} style={styles.submitButton}>Submit Quiz</button>

          {quizCompleted && (
            <div style={styles.resultSection}>
              <p>Your Score: {score} / {lecture.quiz.length}</p>
              {showCertificate && (
                <div style={styles.certificate}>
                  <h2>Certificate of Completion</h2>
                  <p>Congratulations! You have successfully completed the lecture quiz. get your certificate in certificationpage</p>
                  <p><strong>Score:</strong> {score} / {lecture.quiz.length}</p>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const styles = {
  page: { padding: '40px', backgroundColor: '#f9f9f9', minHeight: '100vh', fontFamily: 'Arial, sans-serif' },
  header: { fontSize: '36px', textAlign: 'center', color: '#2c3e50', marginBottom: '30px' },
  lectureItem: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)', marginBottom: '20px' },
  lectureTitle: { fontSize: '24px', color: '#2980b9', marginBottom: '10px' },
  lectureContent: { fontSize: '16px', color: '#555', marginBottom: '20px' },
  subHeader: { fontSize: '20px', color: '#34495e', margin: '20px 0 10px' },
  objectiveItem: { fontSize: '16px', color: '#555', marginBottom: '5px' },
  notesContent: { fontSize: '16px', color: '#555', marginTop: '10px' },
  resourceLink: { color: '#2980b9', textDecoration: 'none' },
  quizItem: { margin: '15px 0' },
  quizOption: { display: 'block', fontSize: '16px', color: '#555' },
  submitButton: { marginTop: '20px', padding: '10px 20px', backgroundColor: '#2980b9', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  loading: { fontSize: '20px', textAlign: 'center', color: '#2980b9' },
  resultSection: { marginTop: '20px', fontSize: '18px', color: '#2c3e50' },
  certificate: { marginTop: '20px', padding: '20px', backgroundColor: '#eaf2f8', borderRadius: '8px', textAlign: 'center', color: '#2c3e50' },
};

export default LecturePage;
