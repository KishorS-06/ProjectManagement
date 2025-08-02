import React, { useState } from 'react';
import { useAuth } from '../AuthContext';

function ApplyLeave() {
  const { user } = useAuth();
  const username = user?.name;
  const [type, setType] = useState('Annual');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!type || !start || !end || !reason) {
      setError('Please fill in all fields.');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:8082/api/leaves/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: username, type, start, end, reason })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to apply for leave');
      }
      setSuccess('Leave application submitted!');
      setType('Annual');
      setStart('');
      setEnd('');
      setReason('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <h2 className="mb-4">Apply for Leave</h2>
      <div className="card mx-auto" style={{maxWidth: '500px'}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Leave Type</label>
              <select value={type} onChange={e => setType(e.target.value)} className="form-select">
                <option value="Annual">Annual</option>
                <option value="Sick">Sick</option>
                <option value="Casual">Casual</option>
                <option value="Unpaid">Unpaid</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Start Date</label>
              <input type="date" value={start} onChange={e => setStart(e.target.value)} className="form-control" />
            </div>
            <div className="mb-3">
              <label className="form-label">End Date</label>
              <input type="date" value={end} onChange={e => setEnd(e.target.value)} className="form-control" />
            </div>
            <div className="mb-3">
              <label className="form-label">Reason</label>
              <textarea value={reason} onChange={e => setReason(e.target.value)} className="form-control" rows={3} />
            </div>
            {error && <div className="alert alert-danger py-1">{error}</div>}
            {success && <div className="alert alert-success py-1">{success}</div>}
            <button type="submit" className="btn btn-primary w-100">Submit Application</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyLeave; 