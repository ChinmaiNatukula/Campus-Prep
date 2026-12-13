import { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from 'recharts';

const ResultsAnalyticsPage = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get('/mock-tests/results');
        setResults(res.data.results || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  const chartData = results
    .slice()
    .reverse()
    .map((r, idx) => {
      const total = r.testId?.totalMarks || 1;
      return {
        name: r.testId?.title ? r.testId.title.slice(0, 14) : `Test ${idx + 1}`,
        percentage: Math.round((r.score / total) * 100),
        correct: r.correctCount,
        incorrect: r.incorrectCount,
      };
    });

  const avgPercent =
    chartData.length > 0
      ? Math.round(chartData.reduce((a, b) => a + b.percentage, 0) / chartData.length)
      : 0;

  return (
    <div>
      <h3 className="fw-bold mb-1">My Results &amp; Performance Analytics</h3>
      <p className="text-muted small mb-4">
        Analytics computed from your actual mock test submissions in MongoDB
      </p>

      {results.length === 0 ? (
        <div className="card cp-card p-5 text-center text-muted">
          No test attempts recorded yet. Complete a mock test to view your analytics.
        </div>
      ) : (
        <>
          <div className="row g-4 mb-4">
            <div className="col-lg-6">
              <div className="card cp-card p-4 h-100">
                <h6 className="fw-bold mb-3">Test Score Trend (%)</h6>
                <div style={{ width: '100%', height: 260 }}>
                  <ResponsiveContainer>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="percentage"
                        stroke="#2563eb"
                        strokeWidth={3}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card cp-card p-4 h-100">
                <h6 className="fw-bold mb-3">Correct vs Incorrect Answers</h6>
                <div style={{ width: '100%', height: 260 }}>
                  <ResponsiveContainer>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="correct" fill="#16a34a" name="Correct" />
                      <Bar dataKey="incorrect" fill="#dc2626" name="Incorrect" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          <div className="card cp-card p-4 mb-4">
            <h6 className="fw-bold mb-2">Improvement Suggestion</h6>
            <p className="text-muted small mb-0">
              {avgPercent >= 75
                ? 'Great consistency! Focus on timed Hard-level coding problems and company-specific mock interviews.'
                : avgPercent >= 50
                ? 'Good foundation. Review incorrect answers in your recent tests and practice weak aptitude topics.'
                : 'Focus on Beginner roadmap topics and topic-wise aptitude practice before taking full-length mock tests.'}
            </p>
          </div>

          <div className="card cp-card p-4">
            <h6 className="fw-bold mb-3">Test History</h6>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Test Title</th>
                    <th>Score</th>
                    <th>Correct</th>
                    <th>Incorrect</th>
                    <th>Unanswered</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={r._id}>
                      <td className="fw-semibold">{r.testId?.title || 'Mock Test'}</td>
                      <td>
                        {r.score} / {r.testId?.totalMarks || 0}
                      </td>
                      <td className="text-success">{r.correctCount}</td>
                      <td className="text-danger">{r.incorrectCount}</td>
                      <td>{r.unansweredCount}</td>
                      <td className="text-muted small">
                        {new Date(r.submittedAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultsAnalyticsPage;
