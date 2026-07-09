import React, { useContext } from 'react';
import { Tabs, Card, Button, message, Empty } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const Notifications = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleMarkAllRead = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/user/get-notifications',
        { userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (res.data.success) {
        message.success(res.data.message || 'All notifications marked as read');
        setUser(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to mark read');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong');
    }
  };

  const handleDeleteAllRead = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/user/delete-notifications',
        { userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (res.data.success) {
        message.success(res.data.message || 'Read notifications deleted');
        setUser(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to delete notifications');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong');
    }
  };

  const notificationCardClick = (onClickPath) => {
    if (onClickPath) {
      navigate(onClickPath);
    }
  };

  const unseenTabContent = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
        <Button
          type="link"
          onClick={handleMarkAllRead}
          disabled={!user?.notification || user.notification.length === 0}
          style={{ fontSize: '15px', fontWeight: 500 }}
        >
          Mark all as read
        </Button>
      </div>
      {!user?.notification || user.notification.length === 0 ? (
        <Empty description="No unread notifications" />
      ) : (
        user.notification.map((notif, index) => (
          <Card
            key={index}
            hoverable
            style={{ marginBottom: '12px', borderRadius: '8px' }}
            bodyStyle={{ padding: '16px' }}
            onClick={() => notificationCardClick(notif.onClickPath)}
          >
            <div style={{ fontSize: '14px', color: '#1e293b', fontWeight: 500 }}>
              {notif.message}
            </div>
          </Card>
        ))
      )}
    </div>
  );

  const seenTabContent = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
        <Button
          type="link"
          danger
          onClick={handleDeleteAllRead}
          disabled={!user?.seennotification || user.seennotification.length === 0}
          style={{ fontSize: '15px', fontWeight: 500 }}
        >
          Delete all read
        </Button>
      </div>
      {!user?.seennotification || user.seennotification.length === 0 ? (
        <Empty description="No read notifications" />
      ) : (
        user.seennotification.map((notif, index) => (
          <Card
            key={index}
            hoverable
            style={{ marginBottom: '12px', borderRadius: '8px', backgroundColor: '#fafafa' }}
            bodyStyle={{ padding: '16px' }}
            onClick={() => notificationCardClick(notif.onClickPath)}
          >
            <div style={{ fontSize: '14px', color: '#64748b' }}>{notif.message}</div>
          </Card>
        ))
      )}
    </div>
  );

  const tabItems = [
    {
      key: 'unread',
      label: `Unread (${user?.notification?.length || 0})`,
      children: unseenTabContent,
    },
    {
      key: 'read',
      label: `Read (${user?.seennotification?.length || 0})`,
      children: seenTabContent,
    },
  ];

  return (
    <div>
      <h1 className="page-title">Notifications</h1>
      <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Tabs defaultActiveKey="unread" items={tabItems} />
      </Card>
    </div>
  );
};

export default Notifications;
