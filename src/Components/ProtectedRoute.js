import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Enhanced ProtectedRoute component with:
 * - Authentication checking
 * - Role-based access control
 * - Location state preservation
 * - Custom redirect paths
 */
const ProtectedRoute = ({ children, role, redirectPath = '/login' }) => {
  const location = useLocation();
  
  // Safely parse user data with defaults
  const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
  const isAuthenticated = !!currentUser?.email;
  const userRole = currentUser?.role || '';

  // Authentication check
  if (!isAuthenticated) {
    return (
      <Navigate
        to={redirectPath}
        replace
        state={{ 
          from: location,
          message: 'Please log in to access this page'
        }}
      />
    );
  }

  // Role authorization check
  if (role && userRole !== role) {
    return (
      <Navigate
        to="/unauthorized"
        replace
        state={{
          from: location,
          requiredRole: role,
          userRole: userRole
        }}
      />
    );
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.oneOf(['admin', 'user']),
  redirectPath: PropTypes.string
};

export default ProtectedRoute;