// import React, { useState, useEffect } from 'react';

// const EnrollmentPage = () => {
//   const [courses, setCourses] = useState([]);
//   const [enrolledCourses, setEnrolledCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
    
//     setTimeout(() => {
//       const fetchedCourses = [
//         { id: '1', title: 'Introduction to React', description: 'Learn the basics of React.js.' },
//         { id: '2', title: 'Advanced JavaScript', description: 'Deep dive into JavaScript features and concepts.' },
//         { id: '3', title: 'CSS Flexbox Guide', description: 'Master CSS Flexbox layout.' },
//       ];
//       setCourses(fetchedCourses);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const handleEnroll = (course) => {
//     if (!enrolledCourses.includes(course.id)) {
//       setEnrolledCourses([...enrolledCourses, course.id]);
//       alert(`Successfully enrolled in ${course.title}!`);
//     } else {
//       alert(`You are already enrolled in ${course.title}.`);
//     }
//   };

//   if (loading) {
//     return <p style={styles.loading}>Loading available courses...</p>;
//   }

//   return (
//     <div style={styles.page}>
//       <h1 style={styles.header}>Enroll in Courses</h1>

//       {courses.length > 0 ? (
//         <ul style={styles.courseList}>
//           {courses.map((course) => (
//             <li key={course.id} style={styles.courseItem}>
//               <h2 style={styles.courseTitle}>{course.title}</h2>
//               <p style={styles.courseDescription}>{course.description}</p>
//               <button
//                 onClick={() => handleEnroll(course)}
//                 style={enrolledCourses.includes(course.id) ? styles.enrolledButton : styles.enrollButton}
//               >
//                 {enrolledCourses.includes(course.id) ? 'Enrolled' : 'Enroll Now'}
//               </button>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No available courses for enrollment.</p>
//       )}
//     </div>
//   );
// };

// export default EnrollmentPage;

// const styles = {
//   page: {
//     padding: '20px',
//     fontFamily: 'Arial, sans-serif',
//     backgroundColor: '#f8f9fa',
//     borderRadius: '10px',
//     boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
//     maxWidth: '600px',
//     margin: '20px auto',
//   },
//   header: {
//     fontSize: '28px',
//     marginBottom: '20px',
//     color: '#333',
//     textAlign: 'center',
//   },
//   loading: {
//     fontSize: '18px',
//     color: '#007bff',
//     textAlign: 'center',
//   },
//   courseList: {
//     listStyleType: 'none',
//     padding: '0',
//   },
//   courseItem: {
//     border: '1px solid #ddd',
//     borderRadius: '8px',
//     padding: '20px',
//     marginBottom: '15px',
//     backgroundColor: '#fff',
//     boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
//     transition: 'transform 0.3s, box-shadow 0.3s',
//   },
//   courseItemHover: {
//     transform: 'scale(1.02)',
//     boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
//   },
//   courseTitle: {
//     fontSize: '22px',
//     margin: '0 0 10px 0',
//     color: '#007bff',
//   },
//   courseDescription: {
//     margin: '0 0 10px 0',
//     color: '#555',
//   },
//   enrollButton: {
//     padding: '10px',
//     backgroundColor: '#007bff',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '5px',
//     cursor: 'pointer',
//     transition: 'background-color 0.3s, transform 0.3s',
//   },
//   enrolledButton: {
//     padding: '10px',
//     backgroundColor: '#28a745',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '5px',
//     cursor: 'not-allowed',
//   },
// };

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const EnrollmentPage = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Initialize navigate hook

  useEffect(() => {
    setTimeout(() => {
      const fetchedCourses = [
        { id: '1', title: 'Introduction to React', description: 'Learn the basics of React.js.' },
        { id: '2', title: 'Advanced JavaScript', description: 'Deep dive into JavaScript features and concepts.' },
        { id: '3', title: 'CSS Flexbox Guide', description: 'Master CSS Flexbox layout.' },
      ];
      setCourses(fetchedCourses);
      setLoading(false);
    }, 1000);
  }, []);

  const handleEnroll = (course) => {
    if (!enrolledCourses.includes(course.id)) {
      setEnrolledCourses([...enrolledCourses, course.id]);
      alert(`Successfully enrolled in ${course.title}!`);
      navigate('/lecture'); // Navigate to LecturePage after enrollment
    } else {
      alert(`You are already enrolled in ${course.title}.`);
    }
  };

  if (loading) {
    return <p style={styles.loading}>Loading available courses...</p>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Enroll in Courses</h1>

      {courses.length > 0 ? (
        <ul style={styles.courseList}>
          {courses.map((course) => (
            <li key={course.id} style={styles.courseItem}>
              <h2 style={styles.courseTitle}>{course.title}</h2>
              <p style={styles.courseDescription}>{course.description}</p>
              <button
                onClick={() => handleEnroll(course)}
                style={enrolledCourses.includes(course.id) ? styles.enrolledButton : styles.enrollButton}
              >
                {enrolledCourses.includes(course.id) ? 'Enrolled' : 'Enroll Now'}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No available courses for enrollment.</p>
      )}
    </div>
  );
};

export default EnrollmentPage;

const styles = {
  page: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    margin: '20px auto',
  },
  header: {
    fontSize: '28px',
    marginBottom: '20px',
    color: '#333',
    textAlign: 'center',
  },
  loading: {
    fontSize: '18px',
    color: '#007bff',
    textAlign: 'center',
  },
  courseList: {
    listStyleType: 'none',
    padding: '0',
  },
  courseItem: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  courseItemHover: {
    transform: 'scale(1.02)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
  },
  courseTitle: {
    fontSize: '22px',
    margin: '0 0 10px 0',
    color: '#007bff',
  },
  courseDescription: {
    margin: '0 0 10px 0',
    color: '#555',
  },
  enrollButton: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.3s',
  },
  enrolledButton: {
    padding: '10px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'not-allowed',
  },
};
