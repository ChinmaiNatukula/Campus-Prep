import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Calculator,
  BrainCircuit,
  BookOpen,
  Code2,
  MessageSquareCode,
  Building2,
  ClipboardCheck,
  BarChart3,
  Map,
  User,
  LogOut,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';

const StudentLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { to: '/student/aptitude', label: 'Aptitude Practice', icon: <Calculator size={18} /> },
    { to: '/student/reasoning', label: 'Logical Reasoning', icon: <BrainCircuit size={18} /> },
    { to: '/student/verbal', label: 'Verbal Ability', icon: <BookOpen size={18} /> },
    { to: '/student/coding', label: 'Coding Practice', icon: <Code2 size={18} /> },
    { to: '/student/interviews', label: 'Technical Interviews', icon: <MessageSquareCode size={18} /> },
    { to: '/student/companies', label: 'Company Preparation', icon: <Building2 size={18} /> },
    { to: '/student/mock-tests', label: 'Mock Tests', icon: <ClipboardCheck size={18} /> },
    { to: '/student/results', label: 'My Results', icon: <BarChart3 size={18} /> },
    { to: '/student/roadmap', label: 'Learning Roadmap', icon: <Map size={18} /> },
    { to: '/student/profile', label: 'My Profile', icon: <User size={18} /> },
  ];

  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <aside className={`cp-sidebar d-flex flex-column p-3 ${sidebarOpen ? 'open' : ''}`}>
        <div className="d-flex align-items-center justify-content-between mb-4 px-2">
          <div className="d-flex align-items-center gap-2 text-white fw-bold fs-5">
            <GraduationCap size={24} className="text-info" />
            <span>CampusPrep</span>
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

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column min-vh-100">
        <header className="bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between">
          <button
            className="btn btn-outline-secondary d-lg-none"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="ms-auto d-flex align-items-center gap-3">
            <div className="text-end">
              <div className="fw-semibold small text-dark">{user?.name}</div>
              <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                {user?.college || 'Student'}
              </div>
            </div>
            <div
              className="rounded-circle cp-gradient-bg text-white d-flex align-items-center justify-content-center fw-bold"
              style={{ width: 38, height: 38 }}
            >
              {user?.name?.charAt(0)?.toUpperCase() || 'S'}
            </div>
          </div>
        </header>

        <main className="flex-grow-1 p-4">{children}</main>
      </div>
    </div>
  );
};

export default StudentLayout;
