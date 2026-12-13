import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Users, ClipboardCheck, HelpCircle, Code2, Award, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setStats(res.data.stats);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  const cards = [
    { label: 'Total Students', value: stats?.totalStudents ?? 0, icon: <Users className="text-primary" /> },
    { label: 'Total Mock Tests', value: stats?.totalMockTests ?? 0, icon: <ClipboardCheck className="text-info" /> },
    { label: 'Total Questions', value: stats?.totalQuestions ?? 0, icon: <HelpCircle className="text-warning" /> },
    { label: 'Coding Problems', value: stats?.totalCodingProblems ?? 0, icon: <Code2 className="text-success" /> },
    { label: 'Tests Attempted', value: stats?.totalTestsAttempted ?? 0, icon: <Activity className="text-danger" /> },
    { label: 'Avg Performance', value: `${stats?.avgStudentPerformance ?? 0}%`, icon: <Award className="text-primary" /> },
  ];

  return (
    <div>
      <h3 className="fw-bold mb-1">Admin Dashboard</h3>
      <p className="text-muted small mb-4">Platform overview from MongoDB</p>

      <div className="row g-3">
        {cards.map((c, idx) => (
          <div className="col-md-4 col-lg-2" key={idx}>
            <div className="card cp-card p-3 h-100">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-muted small fw-semibold">{c.label}</span>
                {c.icon}
              </div>
              <h4 className="fw-bold mb-0">{c.value}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
