import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Trash2, Plus } from 'lucide-react';

const ManageQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({
    questionText: '',
    opt1: '',
    opt2: '',
    opt3: '',
    opt4: '',
    correctAnswer: '',
    explanation: '',
    category: 'Quantitative Aptitude',
    topic: 'Percentages',
    difficulty: 'Medium',
  });

  const fetchQuestions = async () => {
    try {
      const res = await api.get('/questions', { params: { limit: 50 } });
      setQuestions(res.data.questions || []);
    } catch {
      setQuestions([]);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/questions', {
        questionText: form.questionText,
        options: [form.opt1, form.opt2, form.opt3, form.opt4],
        correctAnswer: form.correctAnswer,
        explanation: form.explanation,
        category: form.category,
        topic: form.topic,
        difficulty: form.difficulty,
      });
      setForm({
        ...form,
        questionText: '',
        opt1: '',
        opt2: '',
        opt3: '',
        opt4: '',
        correctAnswer: '',
        explanation: '',
      });
      fetchQuestions();
    } catch {
      // ignore
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/questions/${id}`);
      setQuestions((prev) => prev.filter((q) => q._id !== id));
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">Manage Aptitude Questions</h3>

      <div className="card cp-card p-4 mb-4">
        <h6 className="fw-bold mb-3">Add New Question</h6>
        <form onSubmit={handleCreate} className="row g-2">
          <div className="col-md-4">
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="Quantitative Aptitude">Quantitative Aptitude</option>
              <option value="Logical Reasoning">Logical Reasoning</option>
              <option value="Verbal Ability">Verbal Ability</option>
            </select>
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Topic (e.g. Percentages)"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              required
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div className="col-12">
            <input
              type="text"
              className="form-control"
              placeholder="Question text"
              value={form.questionText}
              onChange={(e) => setForm({ ...form, questionText: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Option 1"
              value={form.opt1}
              onChange={(e) => setForm({ ...form, opt1: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Option 2"
              value={form.opt2}
              onChange={(e) => setForm({ ...form, opt2: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Option 3"
              value={form.opt3}
              onChange={(e) => setForm({ ...form, opt3: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Option 4"
              value={form.opt4}
              onChange={(e) => setForm({ ...form, opt4: e.target.value })}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Exact Correct Answer"
              value={form.correctAnswer}
              onChange={(e) => setForm({ ...form, correctAnswer: e.target.value })}
              required
            />
          </div>
          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="Explanation"
              value={form.explanation}
              onChange={(e) => setForm({ ...form, explanation: e.target.value })}
            />
          </div>
          <div className="col-12">
            <button className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1" type="submit">
              <Plus size={16} /> Add Question
            </button>
          </div>
        </form>
      </div>

      <div className="card cp-card p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Question</th>
                <th>Category</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q) => (
                <tr key={q._id}>
                  <td className="small">{q.questionText}</td>
                  <td>{q.category}</td>
                  <td>{q.topic}</td>
                  <td>{q.difficulty}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(q._id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageQuestions;
