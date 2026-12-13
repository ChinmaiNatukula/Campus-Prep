import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  ClipboardCheck,
  Award,
  Code2,
  MessageSquareCode,
  TrendingUp,
  Bell,
  ArrowRight,
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/students/dashboard');
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  const stats = data?.stats || {};

  const statCards = [
    {
      label: 'Tests Attempted',
      value: stats.totalTestsAttempted ?? 0,
      icon: <ClipboardCheck size={22} className="text-primary" />,
    },
    {
      label: 'Average Score',
      value: `${stats.averageTestScore ?? 0}%`,
      icon: <Award size={22} className="text-success" />,
    },
    {
      label: 'Coding Solved',
      value: stats.codingProblemsSolved ?? 0,
      icon: <Code2 size={22} className="text-info" />,
    },
    {
      label: 'Interview Prep',
      value: `${stats.interviewPrepProgress ?? 0} Qs`,
      icon: <MessageSquareCode size={22} className="text-warning" />,
    },
    {
      label: 'Placement Readiness',
      value: `${stats.placementReadinessScore ?? 0}%`,
      icon: <TrendingUp size={22} className="text-primary" />,
    },
  ];

  return (
    <div>
      {/* Welcome Banner */}
      <div className="cp-gradient-bg text-white rounded-4 p-4 mb-4 shadow-sm">
        <h3 className="fw-bold mb-1">Welcome back, {user?.name}!</h3>
        <p className="mb-0 text-white-50">
          {user?.department} &bull; {user?.college} &bull; Class of {user?.graduationYear}
        </p>
      </div>

      {/* Stats Row */}
      <div className="row g-3 mb-4">
        {statCards.map((card, idx) => (
          <div className="col-6 col-md-4 col-xl" key={idx}>
            <div className="card cp-card p-3 h-100">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-muted small fw-semibold">{card.label}</span>
                {card.icon}
              </div>
              <h4 className="fw-bold mb-0">{card.value}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Recent Test Results */}
        <div className="col-lg-7">
          <div className="card cp-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Recent Mock Test Results</h5>
              <Link to="/student/results" className="btn btn-sm btn-outline-primary">
                View All
              </Link>
            </div>
            {data?.recentTestResults?.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Test</th>
                      <th>Score</th>
                      <th>Correct</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentTestResults.map((r) => (
                      <tr key={r._id}>
                        <td className="fw-semibold">{r.testTitle}</td>
                        <td>
                          {r.score} / {r.totalMarks}
                        </td>
                        <td>{r.correctCount}</td>
                        <td className="text-muted small">
                          {new Date(r.submittedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted mb-0">
                No mock tests attempted yet.{' '}
                <Link to="/student/mock-tests">Take your first mock test</Link>.
              </p>
            )}
          </div>
        </div>

        {/* Upcoming Mock Tests & Announcements */}
        <div className="col-lg-5 d-flex flex-column gap-4">
          <div className="card cp-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Available Mock Tests</h5>
              <Link to="/student/mock-tests" className="text-primary small fw-semibold text-decoration-none">
                Explore <ArrowRight size={14} />
              </Link>
            </div>
            {data?.upcomingTests?.length > 0 ? (
              <ul className="list-group list-group-flush">
                {data.upcomingTests.map((t) => (
                  <li key={t._id} className="list-group-item px-0 d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-semibold small">{t.title}</div>
                      <small className="text-muted">{t.duration} mins &bull; {t.totalMarks} marks</small>
                    </div>
                    <Link to={`/student/mock-tests`} className="btn btn-sm btn-primary">
                      Start
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted small mb-0">No published mock tests available yet.</p>
            )}
          </div>

          <div className="card cp-card p-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Bell size={18} className="text-primary" />
              <h5 className="fw-bold mb-0">Announcements</h5>
            </div>
            {data?.announcements?.length > 0 ? (
              <div className="d-flex flex-column gap-2">
                {data.announcements.map((a) => (
                  <div key={a._id} className="p-2 bg-light rounded-3">
                    <div className="fw-semibold small">{a.title}</div>
                    <div className="text-muted small">{a.description}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted small mb-0">No announcements at the moment.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
