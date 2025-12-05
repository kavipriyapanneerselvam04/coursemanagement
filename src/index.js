import React, { Fragment } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
import Navigate from './Router/Navigate';
import Homepage from './CourseManagement/Homepage';
import Loginpage from './CourseManagement/Loginpage';
import Registerpage from './CourseManagement/Registerpage';
//import { Dashboard, HevcOutlined, Home, Language } from '@mui/icons-material';
import Navigatepage from './CourseManagement/Navigatepage';
import Lifecycle from './Lifecycle/Lifecycle';
import Task4 from './Lifecycle/Task4';
import Person1 from './HOC/Person1';
import Person2 from './HOC/Person22';
import Person22 from './HOC/Person22';
import Useeff from './Useeffect/Useeff';
import Useref from './Useeffect/Useref';
import Portfolioppg from './Portfoliopppg/Portfolioppg';
import Post from './Axios/Post';
import Get from './Axios/Get';
import Task5 from './Axios/Task5';
import Errors from './Errors/Errors';
import Static from './Input/Static';
import Drop from './Input/Drop';
import RealApplication from './Input/RealApplication';
//import AdminUserPage from './CourseManagement/AdminUserPage';
//import AnnouncementsPage from './CourseManagement/AnnouncementsPage';
import AssignmentPage from './CourseManagement/AssignmentPage';
import CertificatesPage from './CourseManagement/CertificatesPage';
import CourseListPage from './CourseManagement/CourseListPage';
//import DiscussionForumPage from './CourseManagement/DiscussionForumPage';
import EnrollmentPage from './CourseManagement/EnrollmentPage';
import FeedbackPage from './CourseManagement/FeedbackPage';
import GradesPage from './CourseManagement/GradesPage';
//import LecturePage from './CourseManagement/LecturePage';
import ProfilePage from './CourseManagement/ProfilePage';
import Home from './Router/Home';
import LecturePage from './CourseManagement/LecturePage';
import Assignment1 from './Assignment/Assignment1';
import Assignment2 from './Assignment/Assignment2';
import Assignment3 from './Assignment/Assignment3';
import Assignment4 from './Assignment/Assignment4';
import Counter from './Modellab/Counter';
import Navigation from './Question1/Navbar';
import App from './Question1/App';
//import RegisterPage from './CourseManagement/Registerpage';
//import InstructorCoursePage from './CourseManagement/InstructorCoursePage';
//import CourseDetailPage from './CourseManagement/CourseDetailPage';

// import Orderlist from './List/Orderlist';
// import UnorderList from './List/UnorderList';
// import Welcome from './Props/States/Welcome';

// import Mat from './Register/Mat';
//import Project from './ProjectReview/Project';
// import { Navigate, Router } from 'react-router-dom';
// import { Reviews } from '@mui/icons-material';
//import { Reviews } from '@mui/icons-material';
//import Task3 from './Props/States/Task3';
//import Style from './Style1/Style';
//import Welcome from './Props/States/Welcome';
//import UnorderList from './List/UnorderList';
// import Orderlist from './List/Orderlist';
// import TicketCounter from './Props/States/TicketCounter';
// import Task2 from './Props/States/task2';
//import List from './List/List';
//import Orderlist from './List/Orderlist';
//import List from './List/List';
//import Listelement from './List/Listelement';

//import Class_Component from './Class_Component/Class_Component';
//import Functional_Component from './Functional_Component/Functional_Component';
//import CompA from './Props/CompA';
//import Parent from './Props/Parent';
//import TicketCounter from './Props/States/TicketCounter';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<React.StrictMode>
  {/* <Useref/> */}
 <Navigatepage/>
</React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
