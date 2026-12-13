import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import { Clock, Flag, CheckCircle2, AlertCircle } from 'lucide-react';

const MockTestsPage = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTest, setActiveTest] = useState(null);
  const [stage, setStage] = useState('list'); // list | instructions | exam | result
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await api.get('/mock-tests');
        setTests(res.data.tests || []);
      } catch {
        setTests([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTests();
    return () => clearInterval(timerRef.current);
  }, []);

  const handleSelectTest = async (testId) => {
    setError('');
    try {
      const res = await api.get(`/mock-tests/${testId}`);
      setActiveTest(res.data.test);
      setStage('instructions');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load mock test');
    }
  };

  const startExam = () => {
    setAnswers({});
    setMarkedForReview({});
    setCurrentIdx(0);
    setConfirmSubmit(false);
    const totalSecs = (activeTest?.duration || 30) * 60;
    setSecondsLeft(totalSecs);
    startTimeRef.current = Date.now();
    setStage('exam');

    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmitExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSubmitExam = async (auto = false) => {
    clearInterval(timerRef.current);
    const timeTaken = Math.round((Date.now() - (startTimeRef.current || Date.now())) / 1000);
    const formattedAnswers = (activeTest?.questions || []).map((q) => ({
      questionId: q._id,
      selectedOption: answers[q._id] || null,
    }));

    try {
      const res = await api.post(`/mock-tests/${activeTest._id}/submit`, {
        answers: formattedAnswers,
        timeTaken,
      });
      setResult({ ...res.data.result, autoSubmitted: auto });
      setStage('result');
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed');
      setStage('list');
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (stage === 'list') {
    return (
      <div>
        <h3 className="fw-bold mb-1">Online Mock Tests</h3>
        <p className="text-muted small mb-4">
          Simulate real placement exams with timed evaluation
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        {tests.length === 0 ? (
          <div className="card cp-card p-5 text-center text-muted">
            No published mock tests available yet.
          </div>
        ) : (
          <div className="row g-4">
            {tests.map((t) => (
              <div className="col-md-6 col-lg-4" key={t._id}>
                <div className="card cp-card p-4 h-100 d-flex flex-column">
                  <h5 className="fw-bold">{t.title}</h5>
                  <p className="text-muted small flex-grow-1">{t.description}</p>
                  <div className="d-flex justify-content-between text-muted small mb-3">
                    <span>Duration: {t.duration} mins</span>
                    <span>Total Marks: {t.totalMarks}</span>
                  </div>
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => handleSelectTest(t._id)}
                  >
                    View Instructions
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (stage === 'instructions') {
    return (
      <div className="card cp-card p-4 p-md-5 mx-auto" style={{ maxWidth: '700px' }}>
        <h3 className="fw-bold mb-2">{activeTest?.title}</h3>
        <p className="text-muted">{activeTest?.description}</p>
        <hr />
        <h6 className="fw-bold mb-3">Test Instructions:</h6>
        <ul className="text-muted d-flex flex-column gap-2 mb-4">
          <li>Total Questions: {activeTest?.questions?.length || 0}</li>
          <li>Duration: {activeTest?.duration} minutes</li>
          <li>Total Marks: {activeTest?.totalMarks}</li>
          <li>The test will auto-submit when the countdown timer reaches 00:00.</li>
          <li>You can mark questions for review and navigate freely before submitting.</li>
        </ul>
        <div className="d-flex gap-3">
          <button className="btn btn-outline-secondary" onClick={() => setStage('list')}>
            Back
          </button>
          <button
            className="btn btn-primary px-4 fw-semibold"
            disabled={!activeTest?.questions?.length}
            onClick={startExam}
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'exam') {
    const questions = activeTest?.questions || [];
    const currentQ = questions[currentIdx];

    return (
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card cp-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <span className="fw-bold text-primary">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span className="badge bg-danger fs-6 d-flex align-items-center gap-1">
                <Clock size={16} /> {formatTime(secondsLeft)}
              </span>
            </div>

            {currentQ && (
              <>
                <h5 className="fw-semibold mb-4">{currentQ.questionText}</h5>
                <div className="d-flex flex-column gap-2 mb-4">
                  {currentQ.options.map((opt, idx) => (
                    <label
                      key={idx}
                      className={`p-3 rounded-3 border d-flex align-items-center gap-2 cursor-pointer ${
                        answers[currentQ._id] === opt
                          ? 'border-primary bg-primary bg-opacity-10'
                          : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={`exam-q-${currentQ._id}`}
                        checked={answers[currentQ._id] === opt}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [currentQ._id]: opt }))
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>

                <div className="d-flex flex-wrap justify-content-between gap-2">
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-secondary"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => i - 1)}
                    >
                      Previous
                    </button>
                    <button
                      className="btn btn-outline-warning"
                      onClick={() =>
                        setMarkedForReview((prev) => ({
                          ...prev,
                          [currentQ._id]: !prev[currentQ._id],
                        }))
                      }
                    >
                      <Flag size={15} className="me-1" />
                      {markedForReview[currentQ._id] ? 'Unmark' : 'Mark for Review'}
                    </button>
                  </div>

                  {currentIdx < questions.length - 1 ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => setCurrentIdx((i) => i + 1)}
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      className="btn btn-success fw-semibold"
                      onClick={() => setConfirmSubmit(true)}
                    >
                      Submit Test
                    </button>
                  )}
                </div>
              </>
            )}

            {confirmSubmit && (
              <div className="alert alert-warning mt-4 mb-0 d-flex justify-content-between align-items-center">
                <span className="small fw-semibold">
                  Are you sure you want to submit your test?
                </span>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => setConfirmSubmit(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => handleSubmitExam(false)}
                  >
                    Confirm Submit
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <div className="col-lg-4">
          <div className="card cp-card p-4">
            <h6 className="fw-bold mb-3">Question Palette</h6>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {questions.map((q, idx) => {
                const isAnswered = !!answers[q._id];
                const isMarked = !!markedForReview[q._id];
                let btnClass = 'btn-outline-secondary';
                if (idx === currentIdx) btnClass = 'btn-primary';
                else if (isMarked) btnClass = 'btn-warning';
                else if (isAnswered) btnClass = 'btn-success';

                return (
                  <button
                    key={q._id}
                    className={`btn btn-sm ${btnClass}`}
                    style={{ width: '40px' }}
                    onClick={() => setCurrentIdx(idx)}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button
              className="btn btn-success w-100 fw-semibold"
              onClick={() => setConfirmSubmit(true)}
            >
              Finish &amp; Submit
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Result stage
  return (
    <div className="card cp-card p-4 p-md-5 mx-auto text-center" style={{ maxWidth: '650px' }}>
      <div className="mb-3">
        {result?.percentage >= 60 ? (
          <CheckCircle2 size={48} className="text-success" />
        ) : (
          <AlertCircle size={48} className="text-warning" />
        )}
      </div>
      <h3 className="fw-bold mb-1">Test Submitted!</h3>
      <p className="text-muted small mb-4">
        {result?.autoSubmitted
          ? 'Time expired — your test was automatically submitted.'
          : 'Your responses have been evaluated on the server.'}
      </p>

      <div className="row g-3 text-start mb-4">
        <div className="col-6">
          <div className="p-3 bg-light rounded-3">
            <small className="text-muted">Score</small>
            <h5 className="fw-bold mb-0">
              {result?.score} / {result?.totalMarks} ({result?.percentage}%)
            </h5>
          </div>
        </div>
        <div className="col-6">
          <div className="p-3 bg-light rounded-3">
            <small className="text-muted">Time Taken</small>
            <h5 className="fw-bold mb-0">{result?.timeTaken}s</h5>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 bg-success bg-opacity-10 rounded-3">
            <small className="text-success">Correct</small>
            <h5 className="fw-bold text-success mb-0">{result?.correctCount}</h5>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 bg-danger bg-opacity-10 rounded-3">
            <small className="text-danger">Incorrect</small>
            <h5 className="fw-bold text-danger mb-0">{result?.incorrectCount}</h5>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 bg-secondary bg-opacity-10 rounded-3">
            <small className="text-secondary">Unanswered</small>
            <h5 className="fw-bold text-secondary mb-0">{result?.unansweredCount}</h5>
          </div>
        </div>
      </div>

      <button className="btn btn-primary px-4" onClick={() => setStage('list')}>
        Back to Mock Tests
      </button>
    </div>
  );
};

export default MockTestsPage;
