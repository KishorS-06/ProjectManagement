import React, { useEffect, useState } from 'react';

function ManageLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8082/api/leaves/all')
      .then(res => res.json())
      .then(setLeaves)
      .catch(err => setError('Failed to fetch leaves'));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:8082/api/leaves/update-status/${id}?status=${status}`, {
        method: 'PUT',
      });
      setLeaves(prev => prev.map(leave => leave.id === id ? { ...leave, status } : leave));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Manage Leave Requests</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>User</th>
            <th>Type</th>
            <th>Start</th>
            <th>End</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(leave => (
            <tr key={leave.id}>
              <td>{leave.user?.name}</td>
              <td>{leave.type}</td>
              <td>{leave.start}</td>
              <td>{leave.end}</td>
              <td>{leave.reason}</td>
              <td>
                <span className={`badge ${leave.status === 'Approved' ? 'bg-success' :
                                       leave.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                  {leave.status}
                </span>
              </td>
              <td>
                {leave.status === 'Pending' && (
                  <>
                    <button onClick={() => updateStatus(leave.id, 'Approved')} className="btn btn-success btn-sm me-2">Approve</button>
                    <button onClick={() => updateStatus(leave.id, 'Rejected')} className="btn btn-danger btn-sm">Reject</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageLeaves;
