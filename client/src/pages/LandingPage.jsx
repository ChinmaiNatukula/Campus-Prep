import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Brain,
  Code2,
  ClipboardCheck,
  Building2,
  TrendingUp,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Mail,
} from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Brain size={26} className="text-primary" />,
      title: 'Aptitude & Reasoning',
      desc: 'Topic-wise quantitative aptitude, logical reasoning, and verbal ability practice with detailed explanations.',
    },
    {
      icon: <Code2 size={26} className="text-primary" />,
      title: 'Coding Practice',
      desc: 'Solve curated programming problems across Java, Python, C, and C++ with saved submissions.',
    },
    {
      icon: <ClipboardCheck size={26} className="text-primary" />,
      title: 'Online Mock Tests',
      desc: 'Timed examination engine with question palette, mark-for-review, and instant backend evaluation.',
    },
    {
      icon: <Briefcase size={26} className="text-primary" />,
      title: 'Technical & HR Interviews',
      desc: 'Structured Q&A for Core Java, SQL, MERN Stack, OS, Networks, and HR rounds.',
    },
    {
      icon: <Building2 size={26} className="text-primary" />,
      title: 'Company Preparation',
      desc: 'Dedicated guides for Infosys, TCS, Wipro, Cognizant, Accenture, Deloitte, and more.',
    },
    {
      icon: <TrendingUp size={26} className="text-primary" />,
      title: 'Analytics & Roadmap',
      desc: 'Track placement readiness, test score trends, and personalized career milestones.',
    },
  ];

  const companies = [
    'Infosys',
    'TCS',
    'Wipro',
    'Cognizant',
    'Accenture',
    'Capgemini',
    'Deloitte',
    'Tech Mahindra',
    'HCLTech',
  ];

  return (
    <div className="bg-white">
      {/* 1. Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark cp-hero-bg sticky-top py-3 shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2 fs-4" to="/">
            <GraduationCap size={28} className="text-info" />
            <span>CampusPrep</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#landingNav"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="landingNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
              <li className="nav-item">
                <a className="nav-link text-white" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white-50" href="#features">Features</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white-50" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white-50" href="#contact">Contact</a>
              </li>
            </ul>
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-outline-light px-3">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary px-3 fw-semibold">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="home" className="cp-hero-bg text-white py-5">
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge bg-primary bg-opacity-25 text-info px-3 py-2 rounded-pill mb-3">
                Smart Campus Placement Preparation Platform
              </span>
              <h1 className="display-4 fw-bold lh-sm mb-4">
                Crack Your Dream Campus Placement with Confidence
              </h1>
              <p className="lead text-white-50 mb-4">
                Master aptitude, coding rounds, technical interviews, and company-specific tests
                in one centralized MERN-powered preparation platform.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/register" className="btn btn-primary btn-lg px-4 fw-semibold d-flex align-items-center gap-2">
                  Start Preparing Free <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4">
                  Student / Admin Login
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card bg-white bg-opacity-10 border-0 rounded-4 p-4 text-white">
                <h5 className="fw-bold mb-3">Everything You Need to Get Placed</h5>
                <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={20} className="text-info" />
                    <span>Quantitative, Logical &amp; Verbal Practice</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={20} className="text-info" />
                    <span>Timed Online Mock Tests with Auto-Evaluation</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={20} className="text-info" />
                    <span>Coding Problems &amp; Technical Interview Q&amp;A</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={20} className="text-info" />
                    <span>Personalized Career Roadmap &amp; Analytics</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Platform Introduction */}
      <section id="about" className="py-5 bg-light">
        <div className="container py-4 text-center" style={{ maxWidth: '820px' }}>
          <h2 className="fw-bold mb-3">Why CampusPrep?</h2>
          <p className="text-muted fs-5 mb-0">
            Campus placements require structured preparation across multiple rounds. CampusPrep
            brings together practice questions, timed mock exams, coding challenges, interview
            guides, and real-time performance analytics so students can track their placement
            readiness every day.
          </p>
        </div>
      </section>

      {/* 4. Main Features */}
      <section id="features" className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Platform Features</h2>
            <p className="text-muted">Built for end-to-end campus recruitment readiness</p>
          </div>
          <div className="row g-4">
            {features.map((f, idx) => (
              <div className="col-md-6 col-lg-4" key={idx}>
                <div className="card cp-card h-100 p-4">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10 p-3 mb-3" style={{ width: 'fit-content' }}>
                    {f.icon}
                  </div>
                  <h5 className="fw-bold">{f.title}</h5>
                  <p className="text-muted small mb-0">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold">How It Works</h2>
            <p className="text-muted">Three simple steps to accelerate your placement journey</p>
          </div>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card cp-card p-4 h-100">
                <span className="display-6 fw-bold text-primary mb-2">01</span>
                <h5 className="fw-bold">Create Your Profile</h5>
                <p className="text-muted small mb-0">
                  Register with your college details and choose your target career goal.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card cp-card p-4 h-100">
                <span className="display-6 fw-bold text-primary mb-2">02</span>
                <h5 className="fw-bold">Practice &amp; Take Mock Tests</h5>
                <p className="text-muted small mb-0">
                  Solve aptitude, coding, and interview questions, then test yourself under timed conditions.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card cp-card p-4 h-100">
                <span className="display-6 fw-bold text-primary mb-2">03</span>
                <h5 className="fw-bold">Track Readiness</h5>
                <p className="text-muted small mb-0">
                  Review backend-verified scores, analytics charts, and roadmap milestones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Preparation Categories */}
      <section className="py-5">
        <div className="container py-4">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Preparation Categories</h2>
          </div>
          <div className="row g-3 justify-content-center">
            {[
              'Quantitative Aptitude',
              'Logical Reasoning',
              'Verbal Ability',
              'Data Structures & Algorithms',
              'Core Java & MERN Stack',
              'SQL & DBMS',
              'HR Interview Rounds',
            ].map((cat, i) => (
              <div className="col-auto" key={i}>
                <span className="badge bg-primary bg-opacity-10 text-primary fs-6 fw-semibold px-4 py-2 rounded-pill">
                  {cat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Company Preparation */}
      <section className="py-5 bg-light">
        <div className="container py-4 text-center">
          <h2 className="fw-bold mb-2">Company-Specific Preparation</h2>
          <p className="text-muted mb-4">
            Prepare for top campus recruiters with structured hiring stages and topic guides
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {companies.map((c, idx) => (
              <div key={idx} className="card cp-card px-4 py-3 fw-bold text-dark">
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials (Sample Content) */}
      <section className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Student Stories</h2>
            <p className="text-muted small">
              Note: The following testimonials are sample content for demonstration purposes.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card cp-card p-4 h-100">
                <p className="text-muted fst-italic">
                  &ldquo;The timed mock tests and topic-wise aptitude practice helped me improve my speed before campus drives.&rdquo;
                </p>
                <div className="fw-bold mt-auto">Ananya S. (Sample Student)</div>
                <small className="text-muted">B.Tech CSE</small>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card cp-card p-4 h-100">
                <p className="text-muted fst-italic">
                  &ldquo;Having Java, SQL, and HR interview questions organized in one place made revision effortless.&rdquo;
                </p>
                <div className="fw-bold mt-auto">Rahul K. (Sample Student)</div>
                <div className="text-muted small">B.E. IT</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card cp-card p-4 h-100">
                <p className="text-muted fst-italic">
                  &ldquo;The learning roadmap kept my weekly goals clear from beginner fundamentals to mock interviews.&rdquo;
                </p>
                <div className="fw-bold mt-auto">Priya M. (Sample Student)</div>
                <small className="text-muted">MCA</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Call to Action */}
      <section className="cp-gradient-bg text-white py-5">
        <div className="container py-3 text-center">
          <h2 className="fw-bold mb-3">Ready to Boost Your Placement Readiness?</h2>
          <p className="mb-4 text-white-50">
            Join CampusPrep today and start practicing with real-time progress tracking.
          </p>
          <Link to="/register" className="btn btn-light btn-lg fw-semibold px-5">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* 10. Footer */}
      <footer id="contact" className="cp-hero-bg text-white-50 py-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-2 text-white fw-semibold">
            <GraduationCap size={20} className="text-info" />
            <span>CampusPrep &copy; {new Date().getFullYear()}</span>
          </div>
          <div className="d-flex align-items-center gap-2 small">
            <Mail size={16} />
            <span>support@campusprep.edu</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
