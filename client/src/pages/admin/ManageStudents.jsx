import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Search } from 'lucide-react';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/students', {
        params: search ? { search } : {},
      });
      setStudents(res.data.students || []);
    } catch {
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleStatusChange = async (id, accountStatus) => {
    try {
      await api.put(`/admin/students/${id}/status`, { accountStatus });
      setStudents((prev) =>
        prev.map((s) => (s._id === id ? { ...s, accountStatus } : s))
      );
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">Manage Students</h3>

      <div className="card cp-card p-3 mb-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchStudents();
          }}
          className="input-group"
        >
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, email, or college..."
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
      ) : (
        <div className="card cp-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>College</th>
                  <th>Dept / Year</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td className="fw-semibold">{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.college}</td>
                    <td>
                      {s.department} ({s.graduationYear})
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm w-auto"
                        value={s.accountStatus}
                        onChange={(e) => handleStatusChange(s._id, e.target.value)}
                      >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                        <option value="SUSPENDED">SUSPENDED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
