import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import UserNavbar from './components/UserNavbar';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Facilities from './pages/Facilities';
import Admission from './pages/Admission';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import NewApplications from './pages/NewApplications'
import FindStudentPage from './pages/FindStudentPage';
import UpdateStudent from './pages/UpdateStudent';
import DeleteStudentPage from './pages/DeleteStudentPage';
import RoomChangeRequest from './pages/RoomChangeRequest';
import AdminRoomRequests from './pages/AdminRoomRequests';
import Complaint from './pages/Complaint';
import AdminComplaintPage from './pages/AdminComplaintPage';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Pages WITH Navbar */}
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/about" element={<><Navbar /><AboutUs /></>} />
        <Route path="/facilities" element={<><Navbar /><Facilities /></>} />
        <Route path="/admission" element={<><Navbar /><Admission /></>} />
        <Route path="/login" element={<><Navbar /><Login /></>} />

        {/* Admin Pages */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/new-applications" element={<NewApplications />} />
        <Route path="/admin/find-student" element={<FindStudentPage />} />
        <Route path="/admin/update-student" element={<UpdateStudent />} />
        <Route path="/admin/delete-student" element={<DeleteStudentPage />} />
        <Route path="/admin/room-change-requests" element={<AdminRoomRequests />} />
        <Route path="/admin/complaints" element={<AdminComplaintPage />} />

        {/* Student Pages WITH UserNavbar */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/student/room-change" element={<><UserNavbar /><RoomChangeRequest /></>} />
        <Route path="/student-complaint" element={<><UserNavbar /><Complaint /></>} />
      </Routes>
    </Router>
  );
};

export default App;
