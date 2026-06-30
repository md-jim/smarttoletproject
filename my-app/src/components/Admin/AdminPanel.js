import React, { useState, useEffect, useCallback } from 'react';
import './AdminPanel.css';

const AdminPanel = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const getToken = () => localStorage.getItem('token');

  const showMessage = (msg, isError = false) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const fetchDashboard = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:8080/api/admin/dashboard', {
        headers: { 'Authorization': `Bearer ${getToken()}` }
      });
      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:8080/api/admin/users', {
        headers: { 'Authorization': `Bearer ${getToken()}` }
      });
      const data = await response.json();
      setUsers(data.users || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchProperties = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:8080/api/admin/properties', {
        headers: { 'Authorization': `Bearer ${getToken()}` }
      });
      const data = await response.json();
      setProperties(data.properties || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchProperties();
  }, [fetchDashboard, fetchUsers, fetchProperties]);

  const updateUserStatus = async (userId, currentStatus) => {
    try {
      await fetch(`http://localhost:8080/api/admin/users/status/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ is_active: !currentStatus })
      });
      showMessage('User status updated');
      fetchUsers();
      fetchDashboard();
    } catch (err) {
      showMessage('Failed to update user', true);
    }
  };

  const makeAdmin = async (userId, isAdmin) => {
    try {
      await fetch(`http://localhost:8080/api/admin/users/makeadmin/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ is_admin: !isAdmin })
      });
      showMessage('Admin status updated');
      fetchUsers();
    } catch (err) {
      showMessage('Failed to update admin', true);
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await fetch(`http://localhost:8080/api/admin/users/delete/${userId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        showMessage('User deleted');
        fetchUsers();
        fetchDashboard();
      } catch (err) {
        showMessage('Failed to delete user', true);
      }
    }
  };

  const approveProperty = async (propertyId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/properties/status/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ status: 'approved' })
      });
      const data = await response.json();
      if (data.success) {
        showMessage('Property approved successfully');
        fetchProperties();
        fetchDashboard();
      }
    } catch (err) {
      showMessage('Failed to approve property', true);
    }
  };

  const rejectProperty = async (propertyId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/properties/status/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ status: 'rejected' })
      });
      const data = await response.json();
      if (data.success) {
        showMessage('Property rejected');
        fetchProperties();
        fetchDashboard();
      }
    } catch (err) {
      showMessage('Failed to reject property', true);
    }
  };

  const deleteProperty = async (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property permanently?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/admin/properties/delete/${propertyId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        const data = await response.json();
        if (data.success) {
          showMessage('Property deleted successfully');
          fetchProperties();
          fetchDashboard();
        }
      } catch (err) {
        showMessage('Failed to delete property', true);
      }
    }
  };

  if (loading) {
    return (
      <div className="admin-overlay">
        <div className="admin-container">
          <div className="admin-loading">Loading Admin Panel...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-container" onClick={(e) => e.stopPropagation()}>
        <div className="admin-header">
          <h2>👑 Admin Control Panel</h2>
          <button className="admin-close" onClick={onClose}>×</button>
        </div>

        {message && <div className={`admin-message ${message.includes('Failed') ? 'error' : 'success'}`}>{message}</div>}

        <div className="admin-tabs">
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
            📊 Dashboard
          </button>
          <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
            👥 Users ({users.length})
          </button>
          <button className={activeTab === 'properties' ? 'active' : ''} onClick={() => setActiveTab('properties')}>
            🏠 Properties ({properties.length})
          </button>
        </div>

        <div className="admin-content">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="dashboard-stats">
              <div className="stat-card"><h3>Total Users</h3><p>{stats.total_users || 0}</p></div>
              <div className="stat-card"><h3>Total Properties</h3><p>{stats.total_properties || 0}</p></div>
              <div className="stat-card"><h3>Pending Approval</h3><p className="pending">{stats.pending_properties || 0}</p></div>
              <div className="stat-card"><h3>Approved</h3><p>{stats.approved_properties || 0}</p></div>
              <div className="stat-card"><h3>Rejected</h3><p>{stats.rejected_properties || 0}</p></div>
              <div className="stat-card"><h3>For Rent</h3><p>{stats.total_rent || 0}</p></div>
              <div className="stat-card"><h3>For Sale</h3><p>{stats.total_sale || 0}</p></div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th><th>Name</th><th>Email</th><th>Status</th><th>Role</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td className={user.is_active ? 'active' : 'inactive'}>
                        {user.is_active ? '🟢 Active' : '🔴 Blocked'}
                      </td>
                      <td>{user.is_admin ? '👑 Admin' : '👤 User'}</td>
                      <td className="action-buttons">
                        <button className="btn-block" onClick={() => updateUserStatus(user.id, user.is_active)}>
                          {user.is_active ? 'Block' : 'Unblock'}
                        </button>
                        {!user.is_admin && (
                          <button className="btn-make-admin" onClick={() => makeAdmin(user.id, user.is_admin)}>
                            Make Admin
                          </button>
                        )}
                        <button className="btn-delete" onClick={() => deleteUser(user.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Properties Tab */}
          {activeTab === 'properties' && (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th><th>Title</th><th>Price</th><th>Location</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map(prop => (
                    <tr key={prop.id}>
                      <td>{prop.id}</td>
                      <td>{prop.title}</td>
                      <td>৳{parseFloat(prop.price).toLocaleString()}</td>
                      <td>{prop.area}, {prop.district}</td>
                      <td className={`status-${prop.status}`}>{prop.status}</td>
                      <td className="action-buttons">
                        {prop.status === 'pending' && (
                          <>
                            <button className="btn-approve" onClick={() => approveProperty(prop.id)}>✅ Approve</button>
                            <button className="btn-reject" onClick={() => rejectProperty(prop.id)}>❌ Reject</button>
                          </>
                        )}
                        <button className="btn-delete" onClick={() => deleteProperty(prop.id)}>🗑 Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;