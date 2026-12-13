import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Code2, CheckCircle2, Save, Send, ArrowLeft } from 'lucide-react';

const CATEGORIES = [
  'Arrays',
  'Strings',
  'Searching',
  'Sorting',
  'Recursion',
  'Linked Lists',
  'Stack',
  'Queue',
  'Trees',
  'Basic Algorithms',
];

const LANGUAGES = ['Java', 'Python', 'C', 'C++'];

const CodingPracticePage = () => {
  const [problems, setProblems] = useState([]);
  const [solvedIds, setSolvedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [language, setLanguage] = useState('Java');
  const [sourceCode, setSourceCode] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [feedback, setFeedback] = useState('');

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (difficulty) params.difficulty = difficulty;
      const res = await api.get('/coding/problems', { params });
      setProblems(res.data.problems || []);
      setSolvedIds(res.data.solvedProblemIds || []);
    } catch {
      setProblems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, [category, difficulty]);

  const openProblem = async (problem) => {
    setSelectedProblem(problem);
    setFeedback('');
    setSourceCode(`// Write your ${language} solution for: ${problem.title}\n`);
    try {
      const res = await api.get('/coding/submissions', {
        params: { problemId: problem._id },
      });
      setSubmissions(res.data.submissions || []);
    } catch {
      setSubmissions([]);
    }
  };

  const handleSaveSubmission = async (status) => {
    if (!sourceCode.trim()) return;
    setFeedback('');
    try {
      await api.post('/coding/submissions', {
        problemId: selectedProblem._id,
        language,
        sourceCode,
        status,
      });
      setFeedback(
        status === 'SOLVED'
          ? 'Solution submitted and marked as Solved!'
          : 'Draft saved successfully!'
      );
      const res = await api.get('/coding/submissions', {
        params: { problemId: selectedProblem._id },
      });
      setSubmissions(res.data.submissions || []);
      if (status === 'SOLVED' && !solvedIds.includes(selectedProblem._id)) {
        setSolvedIds((prev) => [...prev, selectedProblem._id]);
      }
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to save submission');
    }
  };

  if (selectedProblem) {
    return (
      <div>
        <button
          className="btn btn-outline-secondary btn-sm mb-3 d-inline-flex align-items-center gap-1"
          onClick={() => setSelectedProblem(null)}
        >
          <ArrowLeft size={16} /> Back to Problems
        </button>

        <div className="row g-4">
          {/* Problem Description */}
          <div className="col-lg-5">
            <div className="card cp-card p-4 h-100">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="badge bg-primary bg-opacity-10 text-primary">
                  {selectedProblem.category}
                </span>
                <span
                  className={`badge ${
                    selectedProblem.difficulty === 'Easy'
                      ? 'bg-success'
                      : selectedProblem.difficulty === 'Medium'
                      ? 'bg-warning text-dark'
                      : 'bg-danger'
                  }`}
                >
                  {selectedProblem.difficulty}
                </span>
              </div>
              <h4 className="fw-bold mb-3">{selectedProblem.title}</h4>
              <p className="text-muted small">{selectedProblem.description}</p>

              {selectedProblem.inputFormat && (
                <div className="mb-2">
                  <strong className="small">Input Format:</strong>
                  <p className="small text-muted mb-1">{selectedProblem.inputFormat}</p>
                </div>
              )}
              {selectedProblem.outputFormat && (
                <div className="mb-2">
                  <strong className="small">Output Format:</strong>
                  <p className="small text-muted mb-1">{selectedProblem.outputFormat}</p>
                </div>
              )}
              {selectedProblem.constraints && (
                <div className="mb-3">
                  <strong className="small">Constraints:</strong>
                  <p className="small text-muted mb-1">{selectedProblem.constraints}</p>
                </div>
              )}

              <div className="bg-light p-3 rounded-3 mb-2">
                <div className="small fw-bold">Sample Input</div>
                <pre className="small mb-2">{selectedProblem.sampleInput || 'N/A'}</pre>
                <div className="small fw-bold">Sample Output</div>
                <pre className="small mb-0">{selectedProblem.sampleOutput || 'N/A'}</pre>
              </div>
            </div>
          </div>

          {/* Safe Code Editor */}
          <div className="col-lg-7">
            <div className="card cp-card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0 d-flex align-items-center gap-2">
                  <Code2 size={18} className="text-primary" /> Code Editor
                </h6>
                <select
                  className="form-select form-select-sm w-auto"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                className="form-control font-monospace bg-dark text-light p-3 mb-3"
                rows={12}
                value={sourceCode}
                onChange={(e) => setSourceCode(e.target.value)}
              />

              {feedback && <div className="alert alert-info py-2 small">{feedback}</div>}

              <div className="d-flex gap-2 mb-4">
                <button
                  className="btn btn-outline-primary d-flex align-items-center gap-1"
                  onClick={() => handleSaveSubmission('SAVED')}
                >
                  <Save size={16} /> Save Draft
                </button>
                <button
                  className="btn btn-success d-flex align-items-center gap-1"
                  onClick={() => handleSaveSubmission('SOLVED')}
                >
                  <Send size={16} /> Submit Solution
                </button>
              </div>

              <h6 className="fw-bold small text-muted mb-2">Your Recent Submissions</h6>
              {submissions.length === 0 ? (
                <p className="text-muted small mb-0">No submissions yet for this problem.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {submissions.slice(0, 5).map((s) => (
                    <li
                      key={s._id}
                      className="list-group-item px-0 d-flex justify-content-between align-items-center small"
                    >
                      <span>
                        <strong>{s.language}</strong> &bull;{' '}
                        {new Date(s.submittedAt).toLocaleString()}
                      </span>
                      <span
                        className={`badge ${
                          s.status === 'SOLVED' ? 'bg-success' : 'bg-secondary'
                        }`}
                      >
                        {s.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="fw-bold mb-1">Coding Practice</h3>
      <p className="text-muted small mb-4">
        Solve programming problems and track your saved solutions
      </p>

      <div className="card cp-card p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-6">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <select
              className="form-select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : problems.length === 0 ? (
        <div className="card cp-card p-5 text-center text-muted">
          No coding problems found.
        </div>
      ) : (
        <div className="card cp-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {problems.map((p) => {
                  const isSolved = solvedIds.includes(p._id);
                  return (
                    <tr key={p._id}>
                      <td className="fw-semibold">{p.title}</td>
                      <td>{p.category}</td>
                      <td>
                        <span
                          className={`badge ${
                            p.difficulty === 'Easy'
                              ? 'bg-success'
                              : p.difficulty === 'Medium'
                              ? 'bg-warning text-dark'
                              : 'bg-danger'
                          }`}
                        >
                          {p.difficulty}
                        </span>
                      </td>
                      <td>
                        {isSolved ? (
                          <span className="text-success small fw-semibold d-inline-flex align-items-center gap-1">
                            <CheckCircle2 size={15} /> Solved
                          </span>
                        ) : (
                          <span className="text-muted small">Unsolved</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => openProblem(p)}
                        >
                          Solve
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodingPracticePage;
