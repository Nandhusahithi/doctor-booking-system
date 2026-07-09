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
  MenuUnfoldOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation, Link } from 'react-router-dom';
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

  // Define menus based on user role
  const adminMenu = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: '/admin/users',
      icon: <TeamOutlined />,
      label: 'Users',
    },
    {
      key: '/admin/doctors',
      icon: <SolutionOutlined />,
      label: 'Doctors',
    },
  ];

  const doctorMenu = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: '/appointments',
      icon: <CalendarOutlined />,
      label: 'Appointments',
    },
    {
      key: `/doctor/profile/${user?._id}`,
      icon: <UserOutlined />,
      label: 'Profile',
    },
  ];

  const patientMenu = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: '/appointments',
      icon: <CalendarOutlined />,
      label: 'Appointments',
    },
    {
      key: '/apply-doctor',
      icon: <FileTextOutlined />,
      label: 'Apply Doctor',
    },
  ];

  let menuItems = [];
  if (user?.isAdmin) {
    menuItems = adminMenu;
  } else if (user?.isDoctor) {
    menuItems = doctorMenu;
  } else {
    menuItems = patientMenu;
  }

  // Common logout menu item
  const menuItemsWithLogout = [
    ...menuItems,
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    }
  ];

  const handleMenuClick = (item) => {
    if (item.key === 'logout') return;
    navigate(item.key);
  };

  const notificationCount = user?.notification?.length || 0;

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        breakpoint="lg"
        onCollapse={(value) => setCollapsed(value)}
        width={250}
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
          <h1>{collapsed ? '💊' : '💊 Medical Connect'}</h1>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={handleMenuClick}
          items={menuItemsWithLogout.map(item => ({
            key: item.key,
            icon: item.icon,
            label: item.label,
            onClick: item.onClick,
          }))}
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
            className: 'trigger',
            onClick: () => setCollapsed(!collapsed),
            style: { fontSize: '18px', cursor: 'pointer', color: '#1e293b' },
          })}
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Badge count={notificationCount} size="small" style={{ cursor: 'pointer' }}>
              <NotificationOutlined
                style={{ fontSize: '20px', cursor: 'pointer', color: '#1e293b' }}
                onClick={() => navigate('/notification')}
              />
            </Badge>
            {user && (
              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#1e293b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => {
                  if (user.isDoctor) {
                    navigate(`/doctor/profile/${user._id}`);
                  } else {
                    navigate('/notification');
                  }
                }}
              >
                <UserOutlined /> {user.name}
              </span>
            )}
          </div>
        </Header>
        <Content style={{ margin: '0' }}>
          <div className="layout-content-container">
            {children}
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
