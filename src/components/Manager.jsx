import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Manager.css'; // Optional, create this for styles

const ManagerComponent = () => {
  const [requests, setRequests] = useState([]);

  const fetchLeaveRequests = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('https://lms-backend-s6i0.onrender.com/api/manager/leaves', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(res.data);
    } catch (error) {
      console.error('Failed to fetch requests', error);
    }
  };

  const handleDecision = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`https://lms-backend-s6i0.onrender.com/api/manager/leave/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchLeaveRequests(); // Refresh list
    } catch (error) {
      console.error('Failed to update request', error);
    }
  };

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Manager Dashboard</h2>
      <h3 className="text-xl font-semibold mb-3">Leave Requests</h3>

      {requests.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="manager-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Employee</th>
                <th>Email</th>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, i) => (
                <tr key={req._id}>
                  <td>{i + 1}</td>
                  <td>{req.user?.name}</td>
                  <td>{req.user?.email}</td>
                  <td>{req.from}</td>
                  <td>{req.to}</td>
                  <td>{req.reason}</td>
                  <td>
                    <span className={`status ${req.status}`}>
                      {req.status}
                    </span>
                  </td>
                  <td>
                    {req.status === 'pending' && (
                      <div className="btn-group">
                        <button
                          onClick={() => handleDecision(req._id, 'approved')}
                          className="btn-approve"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleDecision(req._id, 'rejected')}
                          className="btn-reject"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManagerComponent;
