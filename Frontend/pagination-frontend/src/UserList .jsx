import React, { useEffect, useState } from 'react';
import './UserList.css';
import Pagination from './pagination';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const usersPerPage = 10;

  // Fetch users from API
  const fetchUsers = async (page = 0) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`http://localhost:8080/api/users?page=${page}&size=${usersPerPage}`);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      const data = await response.json();
      
      setUsers(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
      setCurrentPage(data.number || 0);
      
    } 
    catch (error) {
      console.error('Error fetching users:', error);
      setError(error.message);
      setUsers([]);
    } 
    finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchUsers(0);
  }, []);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    fetchUsers(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle user actions
  const handleView = (userId) => {
    console.log('View user:', userId);
    // Implement view logic
  };

  const handleEdit = (userId) => {
    console.log('Edit user:', userId);
    // Implement edit logic
  };

  const handleDelete = async (userId) => {
    console.log('Delete user:', userId);
  };

  return (
    <div className="user-list-container">
      {/* Header */}
      <div className="user-list-header">
        <div className="header-content">
          <h1 className="page-title">Team Members</h1>
          <p className="page-subtitle">Manage your team members and their account permissions</p>
        </div>
      </div>

      {/* Results Info */}
      {!loading && users.length > 0 && (
        <div className="results-info">
          <p>
            Showing <strong>{currentPage * usersPerPage + 1}-{Math.min((currentPage + 1) * usersPerPage, totalElements)}</strong> of <strong>{totalElements}</strong> users
          </p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-state">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <h3>Error loading users</h3>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => fetchUsers(currentPage)}>
            Try Again
          </button>
        </div>
      )}

      {/* User Table */}
      {!loading && !error && users.length > 0 && (
        <div className="table-card">
          <div className="table-responsive">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Mobile</th>
                  <th>Status</th>
                  <th>Country</th>
                  <th className="hide-mobile">State</th>
                  <th className="hide-mobile">City</th>
                  <th className="hide-tablet">Pincode</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-cell">
                        <div className="user-avatar-wrapper">
                          <img 
                            src={user.image_path || `https://ui-avatars.com/api/?name=${user.fname}+${user.lname}&background=random`} 
                            alt={`${user.fname} ${user.lname}`} 
                            className="user-avatar"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${user.fname}+${user.lname}&background=random`;
                            }}
                          />
                          <span className={`status-dot ${user.is_active ? 'active' : 'inactive'}`}></span>
                        </div>
                        <div className="user-info">
                          <div className="user-name">{user.fname} {user.lname}</div>
                          <div className="user-email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge role-${user.role?.toLowerCase() || 'user'}`}>
                        {user.role || 'User'}
                      </span>
                    </td>
                    <td>
                      <span className="mobile-text">{user.mobile || 'N/A'}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${user.is_active ? 'status-active' : 'status-inactive'}`}>
                        <span className="status-indicator"></span>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <span className="country-text">{user.country || 'N/A'}</span>
                    </td>
                    <td className="hide-mobile">
                      <span className="location-text">{user.state || 'N/A'}</span>
                    </td>
                    <td className="hide-mobile">
                      <span className="location-text">{user.city || 'N/A'}</span>
                    </td>
                    <td className="hide-tablet">
                      <span className="pincode-text">{user.pincode || 'N/A'}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon btn-icon-view" 
                          title="View Details"
                          onClick={() => handleView(user.id)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        </button>
                        <button 
                          className="btn-icon btn-icon-edit" 
                          title="Edit User"
                          onClick={() => handleEdit(user.id)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </button>
                        <button 
                          className="btn-icon btn-icon-danger" 
                          title="Delete User"
                          onClick={() => handleDelete(user.id)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && users.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <h3>No users found</h3>
          <p>No users available. Add your first team member to get started.</p>
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default UserList;