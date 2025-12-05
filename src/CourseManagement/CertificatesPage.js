import React, { useState, useEffect } from 'react';

const CertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    setTimeout(() => {
      const completedCourses = [
        { id: '1', title: 'Introduction to React' },
        { id: '2', title: 'Advanced JavaScript' },
        { id: '3', title: 'CSS Flexbox Guide' },
      ];
      setCourses(completedCourses);
      setLoading(false);
    }, 1000);
  }, []);

  const handleAddCertificate = (event) => {
    event.preventDefault();
    const newCertificate = {
      id: certificates.length + 1, 
      courseId: selectedCourseId,
      studentName,
      issueDate,
    };
    setCertificates([...certificates, newCertificate]);
    setSelectedCourseId('');
    setStudentName('');
    setIssueDate('');
  };

  if (loading) {
    return <p style={styles.loading}>Loading courses...</p>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Certificates</h1>

      <form onSubmit={handleAddCertificate} style={styles.form}>
        <select
          value={selectedCourseId}
          onChange={(e) => setSelectedCourseId(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">Select Completed Course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
        {/* <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          style={styles.input}
          required
        /> */}
        <input
          type="date"
          value={issueDate}
          onChange={(e) => setIssueDate(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.addButton}>Issue Certificate</button>
        <p>certificate send to your mail</p>
      </form>

      <h2 style={styles.subHeader}>Issued Certificates</h2>
      {certificates.length > 0 ? (
        <ul style={styles.certificateList}>
          {certificates.map((cert) => (
            <li key={cert.id} style={styles.certificateItem}>
              <strong>Course ID:</strong> {cert.courseId}, <strong>Student Name:</strong> {cert.studentName}, <strong>Issued On:</strong> {cert.issueDate}
            </li>
          ))}
        </ul>
      ) : (
        <p>No certificates issued yet.</p>
      )}
    </div>
  );
};

export default CertificatesPage;

const styles = {
  page: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    margin: '20px auto',
  },
  header: {
    fontSize: '26px',
    marginBottom: '20px',
    color: '#333',
    textAlign: 'center',
  },
  subHeader: {
    fontSize: '22px',
    marginTop: '30px',
    color: '#007bff',
    textAlign: 'center',
  },
  loading: {
    fontSize: '18px',
    color: '#007bff',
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
    borderRadius: '5px',
    border: '1px solid #ddd',
    width: '100%',
    maxWidth: '300px',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    transition: 'border 0.3s',
  },
  addButton: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    fontSize: '16px',
  },
  addButtonHover: {
    backgroundColor: '#0056b3',
  },
  certificateList: {
    listStyleType: 'none',
    padding: '0',
  },
  certificateItem: {
    border: '1px solid #ddd',
    borderRadius: '5px',
    padding: '15px',
    marginBottom: '10px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  },
};
