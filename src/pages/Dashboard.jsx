import React from 'react';
import EmployeeComponent from '../components/Employee';
import ManagerComponent from '../components/Manager';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const name = localStorage.getItem('name');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Welcome, {name} 👋</h1>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        {role === 'manager' && <ManagerComponent />}
        {role === 'employee' && <EmployeeComponent />}
      </div>
    </div>
  );
};

export default Dashboard;
