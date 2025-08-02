import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  if (!user) return null; 

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/apply-leave', label: 'Apply Leave' },
    { to: '/my-leaves', label: 'My Leaves' },
    { to: '/holiday-calendar', label: 'Holiday Calendar' },
    { to: '/profile', label: 'Profile' },
  ];

  // Only show approve-leave for admin
  if (user.role === 'admin') {
    navLinks.push({ to: '/admin/approvals', label: 'Approve Leave' });
  }

  return (
    <aside className="sidebar-vibrant d-flex flex-column vh-100 p-3 border-end" style={{ width: '220px' }}>
      <nav>
        <ul className="nav nav-pills flex-column gap-2">
          {navLinks.map(link => (
            <li className="nav-item" key={link.to}>
              <Link
                to={link.to}
                className={`nav-link${location.pathname === link.to ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
