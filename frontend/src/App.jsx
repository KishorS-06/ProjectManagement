import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ApplyLeave from './pages/ApplyLeave';
import MyLeaves from './pages/MyLeaves';
import HolidayCalendar from './pages/HolidayCalendar';
import Profile from './pages/Profile';
import Sidebar from './components/Sidebar';
import ApproveLeave from './pages/ApproveLeave';
import { useAuth } from './AuthContext';

function App() {
  const location = useLocation();
  const { user } = useAuth();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (!user && !isAuthPage) {
    return <Navigate to="/login" replace />;
  }
  if (user && isAuthPage) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    isAuthPage ? (
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    ) : (
      <div className="d-flex min-vh-100">
        <Sidebar />
        <div className="flex-grow-1 d-flex flex-column">
          <Navbar />
          <main className="flex-grow-1 p-4 bg-light">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/apply-leave" element={<ApplyLeave />} />
              <Route path="/my-leaves" element={<MyLeaves />} />
              <Route path="/holiday-calendar" element={<HolidayCalendar />} />
              <Route path="/profile" element={<Profile />} />
              {user?.role === 'admin' && (
                <Route path="/admin/approvals" element={<ApproveLeave />} />
              )}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    )
  );
}

export default App;
