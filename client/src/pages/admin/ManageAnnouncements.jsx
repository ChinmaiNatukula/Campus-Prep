import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Trash2, Plus } from 'lucide-react';

const ManageAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get('/announcements');
      setAnnouncements(res.data.announcements || []);
    } catch {
      setAnnouncements([]);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/announcements', { title, description, status: 'PUBLISHED' });
      setTitle('');
      setDescription('');
      fetchAnnouncements();
    } catch {
      // ignore
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/announcements/${id}`);
      setAnnouncements((prev) => prev.filter((a) => a._id !== id));
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">Manage Announcements</h3>

      <div className="card cp-card p-4 mb-4">
        <form onSubmit={handleCreate} className="row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Announcement Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-1" type="submit">
              <Plus size={16} /> Publish
            </button>
          </div>
        </form>
      </div>

      <div className="d-flex flex-column gap-3">
        {announcements.map((a) => (
          <div key={a._id} className="card cp-card p-3 d-flex flex-row justify-content-between align-items-center">
            <div>
              <h6 className="fw-bold mb-1">{a.title}</h6>
              <p className="text-muted small mb-0">{a.description}</p>
            </div>
            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(a._id)}>
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageAnnouncements;
