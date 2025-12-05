import React, { useState, useEffect } from 'react';

const CourseListPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [coursesPerPage] = useState(6); // Number of courses per page

  // Sample course data
  const sampleCourses = [
    {
      id: 1,
      title: 'Introduction to React',
      description: 'Learn the basics of React, a popular JavaScript library for building user interfaces.',
      image: 'https://miro.medium.com/v2/resize:fit:522/0*Hdm7hBTZ-hKlbtlV.png',
    },
    {
      id: 2,
      title: 'Advanced JavaScript',
      description: 'Deep dive into JavaScript with advanced topics and techniques.',
      image: 'https://multishoring.com/wp-content/uploads/2024/04/JavaScript-Symbol.png',
    },
    {
      id: 3,
      title: 'CSS Flexbox Guide',
      description: 'Master CSS Flexbox layout for responsive designs.',
      image: 'https://m.media-amazon.com/images/I/61HM9rJGZDL._AC_UF1000,1000_QL80_.jpg',
    },
    {
      id: 4,
      title: 'Node.js for Beginners',
      description: 'Get started with Node.js and build server-side applications.',
      image: 'https://cdn.hashnode.com/res/hashnode/image/upload/v1627409961111/y2RVDXyS7t.png?w=1600&h=840&fit=crop&crop=entropy&auto=compress,format&format=webp',
    },
    {
      id: 5,
      title: 'React Hooks Explained',
      description: 'Understand React Hooks and how to use them effectively.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStIBaRMF2oFIKYPPoLg1nGta4YrefywKZf8w&s',
    },
    {
      id: 6,
      title: 'Python for Data Science',
      description: 'Learn Python and its applications in data science.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1200px-Python-logo-notext.svg.png',
    },
    {
      id: 7,
      title: 'Machine Learning Basics',
      description: 'An introduction to machine learning concepts and algorithms.',
      image: 'https://miro.medium.com/v2/resize:fit:1400/1*cG6U1qstYDijh9bPL42e-Q.jpeg',
    },
    {
      id: 8,
      title: 'Web Development Bootcamp',
      description: 'Full-stack web development course from beginner to advanced.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiw0SCd2N68dsOljU_W96touLJMLBrRYfvUw&s',
    },
  ];

  useEffect(() => {
    
    setTimeout(() => {
      setCourses(sampleCourses);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = filteredCourses.slice(indexOfFirstCourse, indexOfLastCourse);
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return <p style={styles.loading}>Loading courses...</p>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Available Courses</h1>

      <input
        type="text"
        placeholder="Search courses..."
        value={searchTerm}
        onChange={handleSearchChange}
        style={styles.searchInput}
      />

      <div style={styles.courseList}>
        {currentCourses.length > 0 ? (
          currentCourses.map(course => (
            <div key={course.id} style={styles.courseCard}>
              <img src={course.image} alt={course.title} style={styles.courseImage} />
              <h2 style={styles.courseTitle}>{course.title}</h2>
              <p style={styles.courseDescription}>{course.description}</p>
              <button style={styles.enrollButton}>
                <a href={`/courses/${course.id}`} style={styles.link}>
                  View Details
                </a>
              </button>
            </div>
          ))
        ) : (
          <p>No courses found.</p>
        )}
      </div>

      {/* Pagination */}
      <div style={styles.pagination}>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            style={styles.pageButton}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CourseListPage;

const styles = {
  page: {
    padding: '20px',
    fontFamily: '"Montserrat", sans-serif', 
    backgroundColor: '#f8f9fa', 
  },
  header: {
    fontSize: '30px', 
    marginBottom: '20px',
    color: '#343a40', 
  },
  loading: {
    fontSize: '18px',
    color: '#007bff',
  },
  searchInput: {
    padding: '12px',
    marginBottom: '20px',
    width: '100%',
    borderRadius: '5px',
    border: '1px solid #ced4da',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  },
  courseList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'space-between',
  },
  courseCard: {
    border: '1px solid #dee2e6',
    borderRadius: '5px',
    padding: '15px',
    width: 'calc(33% - 20px)',
    boxSizing: 'border-box',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    backgroundColor: '#ffffff', 
  },
  courseImage: {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '5px',
  },
  courseTitle: {
    fontSize: '22px', 
    margin: '10px 0',
    color: '#495057',
  },
  courseDescription: {
    fontSize: '16px',
    marginBottom: '15px',
    color: '#6c757d', 
  },
  enrollButton: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
  pageButton: {
    margin: '0 5px',
    padding: '5px 10px',
    backgroundColor: '#f1f1f1',
    border: '1px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};


styles.enrollButtonHover = {
  ...styles.enrollButton,
  ':hover': {
    backgroundColor: '#0056b3',
  },
};

styles.pageButtonHover = {
  ...styles.pageButton,
  ':hover': {
    backgroundColor: '#e2e6ea',
  },
};
