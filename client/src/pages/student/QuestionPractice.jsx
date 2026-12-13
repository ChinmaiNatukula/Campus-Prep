import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Search, CheckCircle2, XCircle } from 'lucide-react';

const TOPICS_BY_CATEGORY = {
  'Quantitative Aptitude': [
    'Percentages',
    'Profit and Loss',
    'Time and Work',
    'Time, Speed and Distance',
    'Simple Interest',
    'Compound Interest',
    'Ratio and Proportion',
    'Averages',
    'Number Systems',
    'Probability',
  ],
  'Logical Reasoning': [
    'Number Series',
    'Coding and Decoding',
    'Blood Relations',
    'Direction Sense',
    'Seating Arrangements',
    'Puzzles',
    'Syllogisms',
    'Analogies',
  ],
  'Verbal Ability': [
    'Grammar',
    'Vocabulary',
    'Synonyms',
    'Antonyms',
    'Reading Comprehension',
    'Sentence Correction',
    'Para Jumbles',
  ],
};

const QuestionPractice = ({ category }) => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [search, setSearch] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [results, setResults] = useState({});

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = { category };
      if (topic) params.topic = topic;
      if (difficulty) params.difficulty = difficulty;
      if (search) params.search = search;

      const res = await api.get('/questions', { params });
      setQuestions(res.data.questions || []);
    } catch {
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setTopic('');
    setDifficulty('');
    setSearch('');
  }, [category]);

  useEffect(() => {
    fetchQuestions();
  }, [category, topic, difficulty]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchQuestions();
  };

  const handleCheckAnswer = async (questionId) => {
    const selectedOption = selectedAnswers[questionId];
    if (!selectedOption) return;

    try {
      const res = await api.post(`/questions/${questionId}/check`, { selectedOption });
      setResults((prev) => ({ ...prev, [questionId]: res.data }));
    } catch {
      // ignore
    }
  };

  const topics = TOPICS_BY_CATEGORY[category] || [];

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold mb-1">{category}</h3>
          <p className="text-muted small mb-0">
            Practice topic-wise questions with instant explanations
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card cp-card p-3 mb-4">
        <form onSubmit={handleSearchSubmit} className="row g-2 align-items-center">
          <div className="col-md-4">
            <select
              className="form-select"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="">All Topics</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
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
          <div className="col-md-5">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search questions..."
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

      {/* Questions List */}
      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : questions.length === 0 ? (
        <div className="card cp-card p-5 text-center text-muted">
          No questions found for the selected filters.
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {questions.map((q, idx) => {
            const result = results[q._id];
            return (
              <div key={q._id} className="card cp-card p-4">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="badge bg-primary bg-opacity-10 text-primary">
                    {q.topic}
                  </span>
                  <span
                    className={`badge ${
                      q.difficulty === 'Easy'
                        ? 'bg-success'
                        : q.difficulty === 'Medium'
                        ? 'bg-warning text-dark'
                        : 'bg-danger'
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </div>

                <h6 className="fw-bold mb-3">
                  Q{idx + 1}. {q.questionText}
                </h6>

                <div className="d-flex flex-column gap-2 mb-3">
                  {q.options.map((opt, oIdx) => (
                    <label
                      key={oIdx}
                      className={`p-2 px-3 rounded-3 border d-flex align-items-center gap-2 cursor-pointer ${
                        selectedAnswers[q._id] === opt
                          ? 'border-primary bg-primary bg-opacity-10'
                          : 'border-light-subtle'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q._id}`}
                        value={opt}
                        checked={selectedAnswers[q._id] === opt}
                        onChange={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q._id]: opt }))
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>

                <div className="d-flex align-items-center gap-3">
                  <button
                    className="btn btn-primary btn-sm px-3"
                    disabled={!selectedAnswers[q._id]}
                    onClick={() => handleCheckAnswer(q._id)}
                  >
                    Submit Answer
                  </button>
                </div>

                {result && (
                  <div
                    className={`alert mt-3 mb-0 ${
                      result.isCorrect ? 'alert-success' : 'alert-danger'
                    }`}
                  >
                    <div className="d-flex align-items-center gap-2 fw-bold mb-1">
                      {result.isCorrect ? (
                        <>
                          <CheckCircle2 size={18} /> Correct!
                        </>
                      ) : (
                        <>
                          <XCircle size={18} /> Incorrect. Correct Answer: {result.correctAnswer}
                        </>
                      )}
                    </div>
                    {result.explanation && (
                      <div className="small mt-1">
                        <strong>Explanation:</strong> {result.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default QuestionPractice;
