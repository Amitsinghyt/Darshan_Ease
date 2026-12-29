import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { User, Phone, MapPin, Lock, Save, ArrowLeft, CheckCircle } from 'lucide-react';

const UserProfile = () => {
  const { userInfo, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name,    setName]    = useState(userInfo?.name    || '');
  const [phone,   setPhone]   = useState(userInfo?.phone   || '');
  const [address, setAddress] = useState(userInfo?.address || '');
  const [oldPwd,  setOldPwd]  = useState('');
  const [newPwd,  setNewPwd]  = useState('');
  const [msg,     setMsg]     = useState('');
  const [error,   setError]   = useState('');
  const [saving,  setSaving]  = useState(false);

  if (!userInfo) { navigate('/login'); return null; }

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true); setMsg(''); setError('');
    try {
      const { data } = await API.put('/auth/profile', { name, phone, address });
      setUserInfo({ ...userInfo, name: data.name, phone: data.phone, address: data.address });
      setMsg('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!oldPwd || !newPwd) { setError('Please fill in both password fields.'); return; }
    if (newPwd.length < 6)  { setError('New password must be at least 6 characters.'); return; }
    setSaving(true); setMsg(''); setError('');
    try {
      await API.put('/auth/password', { oldPassword: oldPwd, newPassword: newPwd });
      setMsg('Password changed successfully!');
      setOldPwd(''); setNewPwd('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container page-section profile-page fade-in" style={{ maxWidth: '640px' }}>
      <button className="btn btn-ghost" onClick={() => navigate('/dashboard')} style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <h1 className="page-title">My Profile</h1>

      {msg   && <div className="alert alert-success"><CheckCircle size={16} /> {msg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {/* ── Profile Info ── */}
      <div className="card profile-card">
        <div className="profile-avatar-lg">{userInfo?.name?.[0]?.toUpperCase() || 'U'}</div>
        <div className="profile-user-info">
          <h2>{userInfo.name}</h2>
          <p>{userInfo.email}</p>
          <span className={`status-badge status-${userInfo.role?.toLowerCase()}`}>{userInfo.role}</span>
        </div>
      </div>

      {/* ── Edit Form ── */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ marginBottom: '1.25rem' }}>Personal Information</h3>
        <form onSubmit={handleProfileSave} className="profile-form">
          <div className="form-group">
            <label><User size={14} /> Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="form-input" required />
          </div>
          <div className="form-group">
            <label><Phone size={14} /> Phone Number</label>
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="form-input" />
          </div>
          <div className="form-group">
            <label><MapPin size={14} /> Address</label>
            <textarea value={address} onChange={e => setAddress(e.target.value)} className="form-input" rows={3} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={saving} style={{ width: '100%' }}>
            <Save size={16} /> {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* ── Change Password ── */}
      <div className="card" style={{ padding: '1.5rem', marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1.25rem' }}><Lock size={16} /> Change Password</h3>
        <form onSubmit={handlePasswordChange} className="profile-form">
          <div className="form-group">
            <label>Current Password</label>
            <input type="password" value={oldPwd} onChange={e => setOldPwd(e.target.value)} className="form-input" />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input type="password" value={newPwd} onChange={e => setNewPwd(e.target.value)} className="form-input" />
          </div>
          <button type="submit" className="btn btn-outline" disabled={saving} style={{ width: '100%' }}>
            <Lock size={16} /> {saving ? 'Updating…' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;
