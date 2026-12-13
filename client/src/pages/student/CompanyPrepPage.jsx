import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Building2, Search, ArrowLeft } from 'lucide-react';

const CompanyPrepPage = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const params = search ? { search } : {};
      const res = await api.get('/companies', { params });
      setCompanies(res.data.companies || []);
    } catch {
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  if (selected) {
    return (
      <div>
        <button
          className="btn btn-outline-secondary btn-sm mb-3 d-inline-flex align-items-center gap-1"
          onClick={() => setSelected(null)}
        >
          <ArrowLeft size={16} /> Back to Companies
        </button>

        <div className="card cp-card p-4">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <h3 className="fw-bold mb-0">{selected.name}</h3>
            {selected.isSampleInfo && (
              <span className="badge bg-info bg-opacity-10 text-info">
                Sample Preparation Guide
              </span>
            )}
          </div>
          <p className="text-muted">{selected.description}</p>

          {selected.eligibility && (
            <div className="mb-3">
              <h6 className="fw-bold">Eligibility Criteria</h6>
              <p className="text-muted small mb-0">{selected.eligibility}</p>
            </div>
          )}

          {selected.recruitmentStages?.length > 0 && (
            <div className="mb-4">
              <h6 className="fw-bold">Recruitment Stages</h6>
              <div className="d-flex flex-wrap gap-2">
                {selected.recruitmentStages.map((stage, i) => (
                  <span key={i} className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                    {i + 1}. {stage}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="row g-3">
            {['aptitude', 'technical', 'coding', 'hr'].map((key) => {
              const items = selected.preparationTopics?.[key] || [];
              if (items.length === 0) return null;
              return (
                <div className="col-md-6" key={key}>
                  <div className="p-3 bg-light rounded-3 h-100">
                    <h6 className="fw-bold text-capitalize mb-2">{key} Preparation</h6>
                    <ul className="small text-muted mb-0 ps-3">
                      {items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="fw-bold mb-1">Company-Specific Preparation</h3>
      <p className="text-muted small mb-4">
        Explore hiring patterns and preparation topics for top campus recruiters
      </p>

      <div className="card cp-card p-3 mb-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchCompanies();
          }}
          className="input-group"
        >
          <input
            type="text"
            className="form-control"
            placeholder="Filter by company name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            <Search size={16} />
          </button>
        </form>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : companies.length === 0 ? (
        <div className="card cp-card p-5 text-center text-muted">
          No company guides available yet.
        </div>
      ) : (
        <div className="row g-4">
          {companies.map((c) => (
            <div className="col-md-6 col-lg-4" key={c._id}>
              <div className="card cp-card p-4 h-100 d-flex flex-column">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <Building2 size={20} className="text-primary" />
                  <h5 className="fw-bold mb-0">{c.name}</h5>
                </div>
                <p className="text-muted small flex-grow-1">{c.description}</p>
                <button
                  className="btn btn-outline-primary btn-sm mt-2"
                  onClick={() => setSelected(c)}
                >
                  View Preparation Guide
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanyPrepPage;
