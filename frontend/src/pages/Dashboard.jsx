import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';

function Dashboard() {
  const { user } = useAuth();
  const [balance, setBalance] = useState(0);
  const [holidays, setHolidays] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (!user?.name) return;

    // Fetch leave balance
    fetch(`http://localhost:8082/api/leaves/balance?name=${user.name}`)
      .then(res => res.json())
      .then(data => setBalance(data.balance || 0))
      .catch(err => console.error("Leave balance error:", err));

    // Fetch upcoming holidays
    fetch(`http://localhost:8082/api/holidays/upcoming`)
      .then(res => res.json())
      .then(data => setHolidays(data))
      .catch(err => console.error("Holiday fetch error:", err));

    // Fetch pending leave count
    fetch(`http://localhost:8082/api/leaves/pending/count`)
      .then(res => res.json())
      .then(data => setPendingCount(data.count || 0))
      .catch(err => console.error("Pending count error:", err));
  }, [user?.name]);

  return (
    <div className="container-fluid mt-4">
      <h2 className="mb-4">Dashboard</h2>
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Leave Balance</h5>
              <p className="card-text display-6">{balance} days</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Upcoming Holidays</h5>
              <ul className="list-unstyled mb-0">
                {holidays.length > 0 ? (
                  holidays.slice(0, 3).map((h, i) => (
                    <li key={i}>{new Date(h.date).toLocaleDateString()}: {h.name}</li>
                  ))
                ) : (
                  <li>No upcoming holidays</li>
                )}
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-dark bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">Pending Requests</h5>
              <p className="card-text display-6">{pendingCount}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Welcome to your Leave & Holiday Planner dashboard!</h5>
          <p className="card-text">Here you can quickly view your leave stats, upcoming holidays, and manage your requests.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;