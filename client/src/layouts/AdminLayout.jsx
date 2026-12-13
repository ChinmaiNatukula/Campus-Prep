import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  HelpCircle,
  Code2,
  MessageSquareCode,
  Building2,
  ClipboardCheck,
  BarChart3,
  Megaphone,
  FileText,
  LogOut,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { to: '/admin/students', label: 'Manage Students', icon: <Users size={18} /> },
    { to: '/admin/questions', label: 'Manage Aptitude Questions', icon: <HelpCircle size={18} /> },
    { to: '/admin/coding', label: 'Manage Coding Problems', icon: <Code2 size={18} /> },
    { to: '/admin/interviews', label: 'Manage Interview Questions', icon: <MessageSquareCode size={18} /> },
    { to: '/admin/companies', label: 'Manage Companies', icon: <Building2 size={18} /> },
    { to: '/admin/mock-tests', label: 'Manage Mock Tests', icon: <ClipboardCheck size={18} /> },
    { to: '/admin/results', label: 'Manage Results', icon: <BarChart3 size={18} /> },
    { to: '/admin/announcements', label: 'Announcements', icon: <Megaphone size={18} /> },
    { to: '/admin/reports', label: 'Reports', icon: <FileText size={18} /> },
  ];

  return (
    <div className="d-flex min-vh-100">
      <aside className={`cp-sidebar d-flex flex-column p-3 ${sidebarOpen ? 'open' : ''}`}>
        <div className="d-flex align-items-center justify-content-between mb-4 px-2">
          <div className="d-flex align-items-center gap-2 text-white fw-bold fs-5">
            <ShieldCheck size={24} className="text-info" />
            <span>Admin Panel</span>
          </div>
          <button
            className="btn btn-sm btn-outline-light d-lg-none"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="nav flex-column flex-grow-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 mt-3"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      <div className="flex-grow-1 d-flex flex-column min-vh-100">
        <header className="bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between">
          <button
            className="btn btn-outline-secondary d-lg-none"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="ms-auto d-flex align-items-center gap-2">
            <span className="badge bg-primary">ADMIN</span>
            <span className="fw-semibold small">{user?.name}</span>
          </div>
        </header>

        <main className="flex-grow-1 p-4">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
