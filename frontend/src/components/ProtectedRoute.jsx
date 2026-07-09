import React, { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { Spin } from 'antd';

const ProtectedRoute = ({ children }) => {
  const { user, getUser, loading } = useContext(UserContext);

  useEffect(() => {
    if (localStorage.getItem('token') && !user) {
      getUser();
    }
  }, [user, getUser]);

  if (localStorage.getItem('token')) {
    if (loading) {
      return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <Spin size="large" tip="Loading User..." />
        </div>
      );
    }
    return children;
  } else {
    return <Navigate to="/login" />;
  }
};

export default ProtectedRoute;
