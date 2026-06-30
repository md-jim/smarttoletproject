import React, { useState, useEffect } from 'react';
import { FiUser, FiMail, FiPhone, FiLock, FiEdit2, FiSave, FiX, FiLogOut, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import './UserProfile.css';

const UserProfile = ({ onClose, onLogout }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  const getToken = () => localStorage.getItem('token');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const token = getToken();
    if (!token) {
      setError('Please login first');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.user) {
        setUser(data.user);
        setFormData({
          name: data.user.name || '',
          email: data.user.email || '',
          phone: data.user.phone || ''
        });
      }
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const token = getToken();
    try {
      const response = await fetch('http://localhost:8080/api/profile/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSuccess('Profile updated successfully!');
        setUser(data.user);
        setIsEditing(false);
        // Update localStorage
        localStorage.setItem('user', JSON.stringify(data.user));
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.error || 'Failed to update profile');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (passwordData.new_password !== passwordData.confirm_password) {
      setPasswordError('Passwords do not match');
      return;
    }

    if (passwordData.new_password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    const token = getToken();
    try {
      const response = await fetch('http://localhost:8080/api/profile/changepassword', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          current_password: passwordData.current_password,
          new_password: passwordData.new_password
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setPasswordSuccess('Password changed successfully!');
        setPasswordData({ current_password: '', new_password: '', confirm_password: '' });
        setShowPasswordChange(false);
        setTimeout(() => setPasswordSuccess(''), 3000);
      } else {
        setPasswordError(data.error || 'Failed to change password');
      }
    } catch (err) {
      setPasswordError('Network error');
    }
  };

  if (loading) {
    return (
      <div className="profile-modal-overlay">
        <div className="profile-modal">
          <div className="profile-loading">Loading profile...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <button className="profile-modal-close" onClick={onClose}>
          <FiX />
        </button>

        <div className="profile-header">
          <div className="profile-avatar">
            <FiUser />
          </div>
          <h2>{user?.name || 'User'}</h2>
          <p className="profile-role">{user?.is_admin ? '👑 Admin' : '👤 Member'}</p>
        </div>

        {error && <div className="profile-error">{error}</div>}
        {success && <div className="profile-success">{success}</div>}

        <div className="profile-body">
          {/* Profile Information */}
          <div className="profile-section">
            <div className="profile-section-header">
              <h3>Personal Information</h3>
              {!isEditing ? (
                <button className="btn-edit" onClick={() => setIsEditing(true)}>
                  <FiEdit2 /> Edit
                </button>
              ) : (
                <button className="btn-cancel" onClick={() => setIsEditing(false)}>
                  <FiX /> Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleUpdateProfile}>
              <div className="profile-field">
                <label><FiUser /> Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                ) : (
                  <p>{user?.name}</p>
                )}
              </div>

              <div className="profile-field">
                <label><FiMail /> Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                ) : (
                  <p>{user?.email}</p>
                )}
              </div>

              <div className="profile-field">
                <label><FiPhone /> Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                ) : (
                  <p>{user?.phone || 'Not provided'}</p>
                )}
              </div>

              {isEditing && (
                <button type="submit" className="btn-save-profile">
                  <FiSave /> Save Changes
                </button>
              )}
            </form>
          </div>

          {/* Password Change */}
          <div className="profile-section">
            <div className="profile-section-header">
              <h3><FiLock /> Password</h3>
              {!showPasswordChange ? (
                <button className="btn-edit" onClick={() => setShowPasswordChange(true)}>
                  <FiEdit2 /> Change Password
                </button>
              ) : (
                <button className="btn-cancel" onClick={() => setShowPasswordChange(false)}>
                  <FiX /> Cancel
                </button>
              )}
            </div>

            {showPasswordChange && (
              <form onSubmit={handleChangePassword} className="password-change-form">
                {passwordError && <div className="password-error">{passwordError}</div>}
                {passwordSuccess && <div className="password-success">{passwordSuccess}</div>}

                <div className="profile-field">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={passwordData.current_password}
                    onChange={(e) => setPasswordData({ ...passwordData, current_password: e.target.value })}
                    required
                  />
                </div>

                <div className="profile-field">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={passwordData.new_password}
                    onChange={(e) => setPasswordData({ ...passwordData, new_password: e.target.value })}
                    required
                    minLength="6"
                  />
                </div>

                <div className="profile-field">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordData.confirm_password}
                    onChange={(e) => setPasswordData({ ...passwordData, confirm_password: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn-change-password">
                  <FiLock /> Change Password
                </button>
              </form>
            )}
          </div>

          {/* Account Stats */}
          <div className="profile-section">
            <div className="profile-section-header">
              <h3>Account Information</h3>
            </div>
            <div className="profile-stats">
              <div className="stat-item">
                <span>Member Since</span>
                <strong>{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</strong>
              </div>
              <div className="stat-item">
                <span>Status</span>
                <strong className="status-active">Active</strong>
              </div>
              <div className="stat-item">
                <span>Role</span>
                <strong>{user?.is_admin ? 'Admin' : 'User'}</strong>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <div className="profile-section">
            <button className="btn-logout-profile" onClick={onLogout}>
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;