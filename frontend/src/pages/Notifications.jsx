import React, { useContext } from 'react';
import { Tabs, Card, Button, message, Empty } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const Notifications = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleMarkAllRead = async () => {
    try {
      const res = await axios.post(
        '/api/user/get-notifications',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success('All notifications marked as read');
        // Update local user state with the returned updated user (minus password)
        setUser((prev) => ({
          ...prev,
          notification: [],
          seennotification: res.data.data?.seennotification || [],
        }));
      } else {
        message.error(res.data.message || 'Failed to mark as read');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong');
    }
  };

  const handleDeleteAllRead = async () => {
    try {
      const res = await axios.post(
        '/api/user/delete-notifications',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success('Read notifications deleted');
        setUser((prev) => ({ ...prev, seennotification: [] }));
      } else {
        message.error(res.data.message || 'Failed to delete');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong');
    }
  };

  const unread = user?.notification || [];
  const read = user?.seennotification || [];

  const tabItems = [
    {
      key: 'unread',
      label: `Unread (${unread.length})`,
      children: (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <Button
              type="link"
              onClick={handleMarkAllRead}
              disabled={unread.length === 0}
            >
              Mark all as read
            </Button>
          </div>
          {unread.length === 0 ? (
            <Empty description="No unread notifications" />
          ) : (
            unread.map((n, i) => (
              <Card
                key={i}
                hoverable
                style={{ marginBottom: 12, borderRadius: 8 }}
                onClick={() => n.onClickPath && navigate(n.onClickPath)}
              >
                <div style={{ fontWeight: 500, color: '#1e293b' }}>{n.message}</div>
                {n.type && <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{n.type}</div>}
              </Card>
            ))
          )}
        </div>
      ),
    },
    {
      key: 'read',
      label: `Read (${read.length})`,
      children: (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <Button
              type="link"
              danger
              onClick={handleDeleteAllRead}
              disabled={read.length === 0}
            >
              Delete all read
            </Button>
          </div>
          {read.length === 0 ? (
            <Empty description="No read notifications" />
          ) : (
            read.map((n, i) => (
              <Card
                key={i}
                hoverable
                style={{ marginBottom: 12, borderRadius: 8, background: '#fafafa' }}
                onClick={() => n.onClickPath && navigate(n.onClickPath)}
              >
                <div style={{ color: '#64748b' }}>{n.message}</div>
              </Card>
            ))
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <h1 className="page-title">Notifications</h1>
      <Card style={{ borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Tabs defaultActiveKey="unread" items={tabItems} />
      </Card>
    </div>
  );
};

export default Notifications;
