import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Map, CheckSquare, Square } from 'lucide-react';

const CAREER_GOALS = [
  'Java Developer',
  'MERN Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Python Developer',
  'Data Analyst',
];

const LearningRoadmapPage = () => {
  const [roadmap, setRoadmap] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState('MERN Stack Developer');
  const [loading, setLoading] = useState(true);

  const fetchRoadmap = async () => {
    setLoading(true);
    try {
      const res = await api.get('/roadmap');
      setRoadmap(res.data.roadmap);
    } catch {
      setRoadmap(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const handleCreateRoadmap = async () => {
    try {
      const res = await api.post('/roadmap', { careerGoal: selectedGoal });
      setRoadmap(res.data.roadmap);
    } catch {
      // ignore
    }
  };

  const toggleTopic = async (topic) => {
    if (!roadmap) return;
    const completed = roadmap.completedTopics || [];
    const updated = completed.includes(topic)
      ? completed.filter((t) => t !== topic)
      : [...completed, topic];

    try {
      const res = await api.put(`/roadmap/${roadmap._id}`, {
        completedTopics: updated,
      });
      setRoadmap(res.data.roadmap);
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold mb-1">Learning Roadmap</h3>
          <p className="text-muted small mb-0">
            Track your placement preparation milestones by career goal
          </p>
        </div>

        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm"
            value={selectedGoal}
            onChange={(e) => setSelectedGoal(e.target.value)}
          >
            {CAREER_GOALS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <button className="btn btn-primary btn-sm text-nowrap" onClick={handleCreateRoadmap}>
            {roadmap ? 'Switch Goal' : 'Create Roadmap'}
          </button>
        </div>
      </div>

      {!roadmap ? (
        <div className="card cp-card p-5 text-center">
          <Map size={40} className="text-primary mx-auto mb-3" />
          <h5 className="fw-bold">No Roadmap Selected</h5>
          <p className="text-muted small mb-3">
            Choose a career goal above and click &ldquo;Create Roadmap&rdquo; to begin.
          </p>
        </div>
      ) : (
        <>
          <div className="card cp-card p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="fw-bold mb-0">Goal: {roadmap.careerGoal}</h5>
              <span className="fw-bold text-primary">{roadmap.progress}% Complete</span>
            </div>
            <div className="progress" style={{ height: '10px' }}>
              <div
                className="progress-bar cp-gradient-bg"
                style={{ width: `${roadmap.progress}%` }}
              />
            </div>
          </div>

          <div className="row g-4">
            {roadmap.milestones.map((m, idx) => (
              <div className="col-md-4" key={idx}>
                <div className="card cp-card p-4 h-100">
                  <span className="badge bg-primary bg-opacity-10 text-primary mb-2 w-auto align-self-start">
                    {m.stage}
                  </span>
                  <h5 className="fw-bold mb-1">{m.title}</h5>
                  {m.weeklyGoal && (
                    <p className="text-muted small mb-3">Goal: {m.weeklyGoal}</p>
                  )}

                  <div className="d-flex flex-column gap-2">
                    {m.topics.map((topic) => {
                      const isDone = (roadmap.completedTopics || []).includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleTopic(topic)}
                          className={`btn btn-sm text-start d-flex align-items-center gap-2 ${
                            isDone ? 'btn-success' : 'btn-outline-secondary'
                          }`}
                        >
                          {isDone ? <CheckSquare size={16} /> : <Square size={16} />}
                          <span>{topic}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LearningRoadmapPage;
