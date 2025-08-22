import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Profile from './Profile';
import Students from './Students';
import StudentDetails from './StudentDetails';

const Dashboard = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <nav>
        <Link to="profile">Profile</Link> | <Link to="students">Students</Link>
      </nav>
      <button onClick={handleLogout}>Logout</button>

      <Routes>
        <Route path="profile" element={<Profile />} />
        <Route path="students" element={<Students />} />
        <Route path="students/:id" element={<StudentDetails />} />
      </Routes>
    </div>
  );
};

export default Dashboard;
