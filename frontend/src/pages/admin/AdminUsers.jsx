import React, { useState, useEffect } from 'react';
import { Table, Tag, message, Spin } from 'antd';
import axios from 'axios';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/admin/getAllUsers',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to fetch users');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while fetching users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name) => <strong>{name}</strong>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Doctor Status',
      dataIndex: 'isDoctor',
      key: 'isDoctor',
      render: (isDoctor) =>
        isDoctor ? (
          <Tag color="green">Approved Doctor</Tag>
        ) : (
          <Tag color="default">Patient</Tag>
        ),
    },
    {
      title: 'Admin',
      dataIndex: 'isAdmin',
      key: 'isAdmin',
      render: (isAdmin) =>
        isAdmin ? <Tag color="purple">Admin</Tag> : <Tag color="default">No</Tag>,
    },
    {
      title: 'Joined',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => date ? new Date(date).toLocaleDateString() : 'N/A',
    },
  ];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <Spin size="large" tip="Loading users..." />
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">All Users</h1>
      <Table
        columns={columns}
        dataSource={users}
        rowKey="_id"
        bordered={false}
        style={{
          background: '#fff',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}
        pagination={{ pageSize: 10, showSizeChanger: false }}
      />
    </div>
  );
};

export default AdminUsers;
