
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Loginpage from './Loginpage';
import Registerpage from './Registerpage';
import Homepage from './Homepage';
import CourseListPage from './CourseListPage';
import GradesPage from './GradesPage';
import AssignmentPage from './AssignmentPage';
import CertificatesPage from './CertificatesPage';
import EnrollmentPage from './EnrollmentPage';
import FeedbackPage from './FeedbackPage';
import Settingspage from './Settingspage';
import ProfilePage from './ProfilePage';
import LecturePage from './LecturePage'; 
const Navigatepage = () => {
  return (
    <Router>
      <div style={styles.container}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<Registerpage />} />
          <Route path="/login" element={<Loginpage />} />
          <Route path="/home" element={<Homepage />} />
          <Route path="/courselist" element={<CourseListPage />} />
          <Route path="/grades" element={<GradesPage />} />
          <Route path="/assignment" element={<AssignmentPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/enrollment" element={<EnrollmentPage />} />
          <Route path="/lecture" element={<LecturePage />} /> {/* Add LecturePage route */}
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/settings" element={<Settingspage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
};

const styles = {};

export default Navigatepage;
