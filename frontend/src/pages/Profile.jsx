import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';

function Profile() {
  const { user } = useAuth();
  const username = user?.name;
  const [userData, setUserData] = useState(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch(`http://localhost:8082/api/user/profile?name=${encodeURIComponent(username)}`);
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || 'Failed to fetch profile');
        }
        const data = await res.json();
        setUserData(data);
      } catch (err) {
        setError(err.message);
      }
    }
    if (username) fetchProfile();
  }, [username]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      setError('Please fill in both fields.');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:8082/api/user/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: username, oldPassword, newPassword })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to change password');
      }
      setSuccess('Password changed successfully!');
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!userData) return <div>Loading...</div>;

  return (
    <div className="container-fluid mt-4" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4">Profile</h2>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">User Information</h5>
          <ul className="list-group list-group-flush">
            <li className="list-group-item"><strong>Name:</strong> {userData.name}</li>
            <li className="list-group-item"><strong>Email:</strong> {userData.email}</li>
            <li className="list-group-item"><strong>Role:</strong> {userData.role}</li>
            <li className="list-group-item"><strong>Joined:</strong> {userData.joined}</li>
          </ul>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title mb-3">Change Password</h5>
          <form onSubmit={handlePasswordChange}>
            <div className="mb-3">
              <label className="form-label">Old Password</label>
              <input type="password" value={oldPassword} onChange={e => setOldPassword(e.target.value)} className="form-control" />
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="form-control" />
            </div>
            {error && <div className="alert alert-danger py-1">{error}</div>}
            {success && <div className="alert alert-success py-1">{success}</div>}
            <button type="submit" className="btn btn-primary w-100">Change Password</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
