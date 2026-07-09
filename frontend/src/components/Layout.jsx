import React, { useContext, useState } from 'react';
import { Layout as AntLayout, Menu, Badge, message } from 'antd';
import {
  HomeOutlined,
  UserOutlined,
  CalendarOutlined,
  FileTextOutlined,
  NotificationOutlined,
  LogoutOutlined,
  TeamOutlined,
  SolutionOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const { Header, Sider, Content } = AntLayout;

const Layout = ({ children }) => {
  const { user, setUser } = useContext(UserContext);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    message.success('Logged out successfully');
    navigate('/login');
  };

  const getMenuItems = () => {
    const common = [];

    if (user?.isAdmin) {
      return [
        { key: '/', icon: <HomeOutlined />, label: 'Home' },
        { key: '/admin/users', icon: <TeamOutlined />, label: 'Users' },
        { key: '/admin/doctors', icon: <SolutionOutlined />, label: 'Doctors' },
        { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true },
      ];
    }

    if (user?.isDoctor) {
      return [
        { key: '/', icon: <HomeOutlined />, label: 'Home' },
        { key: '/appointments', icon: <CalendarOutlined />, label: 'Appointments' },
        { key: `/doctor/profile/${user?._id}`, icon: <UserOutlined />, label: 'Profile' },
        { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true },
      ];
    }

    // Patient
    return [
      { key: '/', icon: <HomeOutlined />, label: 'Home' },
      { key: '/appointments', icon: <CalendarOutlined />, label: 'Appointments' },
      { key: '/apply-doctor', icon: <FileTextOutlined />, label: 'Apply Doctor' },
      { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true },
    ];
  };

  const handleMenuClick = ({ key }) => {
    if (key === 'logout') {
      handleLogout();
      return;
    }
    navigate(key);
  };

  // Compute active key: for doctor profile route match the prefix
  const getSelectedKey = () => {
    if (location.pathname.startsWith('/doctor/profile')) {
      return `/doctor/profile/${user?._id}`;
    }
    return location.pathname;
  };

  const notificationCount = user?.notification?.length || 0;

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        theme="dark"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'sticky',
          top: 0,
          left: 0,
        }}
      >
        <div className="sider-logo">
          {collapsed ? <span style={{ fontSize: 22 }}>💊</span> : <h1>💊 Medical Connect</h1>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          onClick={handleMenuClick}
          items={getMenuItems()}
        />
      </Sider>

      <AntLayout>
        <Header
          style={{
            padding: '0 24px',
            background: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgba(0,21,41,.08)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
        >
          {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
            onClick: () => setCollapsed(!collapsed),
            style: { fontSize: '18px', cursor: 'pointer', color: '#1e293b' },
          })}

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Badge count={notificationCount} size="small">
              <NotificationOutlined
                style={{ fontSize: '20px', cursor: 'pointer', color: '#1e293b' }}
                onClick={() => navigate('/notification')}
              />
            </Badge>
            {user && (
              <span style={{ fontSize: '15px', fontWeight: 500, color: '#1e293b', cursor: 'pointer' }}>
                <UserOutlined style={{ marginRight: 6 }} />
                {user.name}
              </span>
            )}
          </div>
        </Header>

        <Content>
          <div className="layout-content-container">{children}</div>
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
