import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Employee.css'; // Optional: create this for styling if you want

const EmployeeComponent = () => {
  const [profile, setProfile] = useState({});
  const [leaveStatus, setLeaveStatus] = useState([]);
  const [leaveForm, setLeaveForm] = useState({ from: '', to: '', reason: '' });

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');

      const res1 = await axios.get('https://lms-backend-s6i0.onrender.com/api/employee/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res1.data);

      const res2 = await axios.get('https://lms-backend-s6i0.onrender.com/api/employee/leaves', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeaveStatus(res2.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const applyLeave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://lms-backend-s6i0.onrender.com/api/employee/leave', leaveForm, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeaveForm({ from: '', to: '', reason: '' });
      fetchData();
    } catch (error) {
      console.error('Error applying leave:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Employee Dashboard</h2>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Profile</h3>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
      </div>

      <div className="leave-form-box">
  <h3 className="form-title">Apply for Leave</h3>

  <div className="form-row">
    <label>From Date:</label>
    <input
      type="date"
      value={leaveForm.from}
      onChange={(e) => setLeaveForm({ ...leaveForm, from: e.target.value })}
      className="form-input"
    />
  </div>

  <div className="form-row">
    <label>To Date:</label>
    <input
      type="date"
      value={leaveForm.to}
      onChange={(e) => setLeaveForm({ ...leaveForm, to: e.target.value })}
      className="form-input"
    />
  </div>

  <div className="form-row full-width">
    <label>Reason:</label>
    <input
      type="text"
      placeholder="Reason for leave"
      value={leaveForm.reason}
      onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
      className="form-input"
    />
  </div>

  <button onClick={applyLeave} className="apply-btn">
    Apply
  </button>
</div>

      <div>
        <h3 className="text-xl font-semibold mb-2">Leave Status</h3>
        {leaveStatus.length === 0 ? (
          <p>No leave requests found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaveStatus.map((leave, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{leave.from}</td>
                    <td>{leave.to}</td>
                    <td>{leave.reason}</td>
                    <td>{leave.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeComponent;
