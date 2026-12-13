import { useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Save, KeyRound } from 'lucide-react';

const StudentProfile = () => {
  const { user, updateUser } = useAuth();
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    college: user?.college || '',
    department: user?.department || '',
    graduationYear: user?.graduationYear || new Date().getFullYear(),
    phone: user?.phone || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMsg({ type: '', text: '' });
    try {
      const res = await api.put('/students/profile', {
        ...profileForm,
        graduationYear: Number(profileForm.graduationYear),
      });
      updateUser(res.data.user);
      setProfileMsg({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setProfileMsg({
        type: 'danger',
        text: err.response?.data?.message || 'Failed to update profile',
      });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMsg({ type: '', text: '' });
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      setPasswordMsg({ type: 'danger', text: 'New passwords do not match' });
      return;
    }
    try {
      await api.put('/auth/change-password', passwordForm);
      setPasswordMsg({ type: 'success', text: 'Password changed successfully!' });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err) {
      setPasswordMsg({
        type: 'danger',
        text: err.response?.data?.message || 'Failed to change password',
      });
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card cp-card p-4">
          <h4 className="fw-bold mb-3">My Profile</h4>
          {profileMsg.text && (
            <div className={`alert alert-${profileMsg.type} py-2 small`}>{profileMsg.text}</div>
          )}
          <form onSubmit={handleProfileSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Email (Read-only)</label>
                <input type="email" className="form-control" value={user?.email || ''} disabled />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">College</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileForm.college}
                  onChange={(e) => setProfileForm({ ...profileForm, college: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Department</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileForm.department}
                  onChange={(e) => setProfileForm({ ...profileForm, department: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Graduation Year</label>
                <input
                  type="number"
                  className="form-control"
                  value={profileForm.graduationYear}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, graduationYear: e.target.value })
                  }
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Phone</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary mt-4 d-flex align-items-center gap-2">
              <Save size={16} /> Save Changes
            </button>
          </form>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card cp-card p-4">
          <h4 className="fw-bold mb-3">Change Password</h4>
          {passwordMsg.text && (
            <div className={`alert alert-${passwordMsg.type} py-2 small`}>{passwordMsg.text}</div>
          )}
          <form onSubmit={handlePasswordSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Current Password</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label small fw-semibold">New Password</label>
              <input
                type="password"
                className="form-control"
                minLength={6}
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Confirm New Password</label>
              <input
                type="password"
                className="form-control"
                minLength={6}
                value={passwordForm.confirmNewPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })
                }
                required
              />
            </div>
            <button type="submit" className="btn btn-outline-primary d-flex align-items-center gap-2">
              <KeyRound size={16} /> Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
