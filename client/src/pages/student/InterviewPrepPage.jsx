import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Star, CheckCircle2, Search } from 'lucide-react';

const INTERVIEW_CATEGORIES = [
  'Java',
  'Database',
  'Web Development',
  'Computer Science',
  'HR Interview',
];

const InterviewPrepPage = () => {
  const [questions, setQuestions] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;
      const res = await api.get('/interviews', { params });
      setQuestions(res.data.questions || []);
      setFavorites(res.data.favorites || []);
      setCompleted(res.data.completed || []);
    } catch {
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [category]);

  const handleToggle = async (id, type) => {
    try {
      const res = await api.post(`/interviews/${id}/toggle`, { type });
      setFavorites(res.data.favorites || []);
      setCompleted(res.data.completed || []);
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Technical &amp; HR Interview Preparation</h3>
          <p className="text-muted small mb-0">
            Completed: {completed.length} &bull; Favorites: {favorites.length}
          </p>
        </div>
      </div>

      <div className="card cp-card p-3 mb-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchQuestions();
          }}
          className="row g-2"
        >
          <div className="col-md-5">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {INTERVIEW_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-7">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search interview questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                <Search size={16} />
              </button>
            </div>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : questions.length === 0 ? (
        <div className="card cp-card p-5 text-center text-muted">
          No interview questions found.
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {questions.map((q) => {
            const isFav = favorites.includes(q._id);
            const isDone = completed.includes(q._id);
            return (
              <div key={q._id} className="card cp-card p-4">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <div className="d-flex gap-2">
                    <span className="badge bg-primary bg-opacity-10 text-primary">
                      {q.category}
                    </span>
                    <span className="badge bg-light text-dark border">{q.topic}</span>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className={`btn btn-sm ${
                        isFav ? 'btn-warning' : 'btn-outline-secondary'
                      }`}
                      onClick={() => handleToggle(q._id, 'favorite')}
                      title="Save Favorite"
                    >
                      <Star size={15} />
                    </button>
                    <button
                      className={`btn btn-sm ${
                        isDone ? 'btn-success' : 'btn-outline-secondary'
                      }`}
                      onClick={() => handleToggle(q._id, 'complete')}
                      title="Mark Completed"
                    >
                      <CheckCircle2 size={15} />
                    </button>
                  </div>
                </div>
                <h6 className="fw-bold mb-2">{q.question}</h6>
                <p className="text-muted small mb-0">{q.answer}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default InterviewPrepPage;
