import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import QuestionPractice from './pages/student/QuestionPractice';
import MockTestsPage from './pages/student/MockTestsPage';
import CodingPracticePage from './pages/student/CodingPracticePage';
import InterviewPrepPage from './pages/student/InterviewPrepPage';
import CompanyPrepPage from './pages/student/CompanyPrepPage';
import LearningRoadmapPage from './pages/student/LearningRoadmapPage';
import ResultsAnalyticsPage from './pages/student/ResultsAnalyticsPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageStudents from './pages/admin/ManageStudents';
import ManageQuestions from './pages/admin/ManageQuestions';
import ManageAnnouncements from './pages/admin/ManageAnnouncements';

const ComingSoon = ({ title }) => (
  <div className="card cp-card p-4">
    <h4 className="fw-bold">{title}</h4>
    <p className="text-muted mb-0">This module will be enabled in the next phase.</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Student Routes */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute allowedRoles={['STUDENT']}>
                <StudentLayout>
                  <Routes>
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="profile" element={<StudentProfile />} />
                    <Route path="aptitude" element={<QuestionPractice category="Quantitative Aptitude" />} />
                    <Route path="reasoning" element={<QuestionPractice category="Logical Reasoning" />} />
                    <Route path="verbal" element={<QuestionPractice category="Verbal Ability" />} />
                    <Route path="coding" element={<CodingPracticePage />} />
                    <Route path="interviews" element={<InterviewPrepPage />} />
                    <Route path="companies" element={<CompanyPrepPage />} />
                    <Route path="mock-tests" element={<MockTestsPage />} />
                    <Route path="results" element={<ResultsAnalyticsPage />} />
                    <Route path="roadmap" element={<LearningRoadmapPage />} />
                    <Route path="*" element={<Navigate to="dashboard" replace />} />
                  </Routes>
                </StudentLayout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminLayout>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="students" element={<ManageStudents />} />
                    <Route path="questions" element={<ManageQuestions />} />
                    <Route path="coding" element={<ComingSoon title="Manage Coding Problems" />} />
                    <Route path="interviews" element={<ComingSoon title="Manage Interview Questions" />} />
                    <Route path="companies" element={<ComingSoon title="Manage Companies" />} />
                    <Route path="mock-tests" element={<ComingSoon title="Manage Mock Tests" />} />
                    <Route path="results" element={<ResultsAnalyticsPage />} />
                    <Route path="announcements" element={<ManageAnnouncements />} />
                    <Route path="reports" element={<ResultsAnalyticsPage />} />
                    <Route path="*" element={<Navigate to="dashboard" replace />} />
                  </Routes>
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
