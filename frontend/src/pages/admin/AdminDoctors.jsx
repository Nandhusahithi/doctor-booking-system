import React, { useState, useEffect } from 'react';
import { Table, Tag, Button, message, Spin } from 'antd';
import axios from 'axios';

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const getDoctors = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/admin/getAllDoctors',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setDoctors(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to fetch doctors');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while fetching doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const handleChangeStatus = async (doctorId, status) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/admin/changeAccountStatus',
        { doctorId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success(`Doctor ${status} successfully`);
        getDoctors();
      } else {
        message.error(res.data.message || 'Failed to update status');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while updating doctor status');
    }
  };

  const statusColors = {
    pending: 'orange',
    approved: 'green',
    rejected: 'red',
  };

  const columns = [
    {
      title: 'Name',
      key: 'name',
      render: (_, record) => (
        <strong>
          Dr. {record.firstName} {record.lastName}
        </strong>
      ),
    },
    {
      title: 'Specialization',
      dataIndex: 'specialization',
      key: 'specialization',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Experience',
      dataIndex: 'experience',
      key: 'experience',
      render: (exp) => `${exp} yrs`,
    },
    {
      title: 'Fees',
      dataIndex: 'feesPerConsultation',
      key: 'feesPerConsultation',
      render: (fees) => `₹ ${fees}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColors[status] || 'default'} style={{ textTransform: 'capitalize' }}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {record.status !== 'approved' && (
            <Button
              type="primary"
              size="small"
              onClick={() => handleChangeStatus(record._id, 'approved')}
              style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
            >
              Approve
            </Button>
          )}
          {record.status !== 'rejected' && (
            <Button
              type="primary"
              danger
              size="small"
              onClick={() => handleChangeStatus(record._id, 'rejected')}
            >
              Reject
            </Button>
          )}
          {record.status === 'approved' && (
            <span style={{ color: '#999', fontSize: '13px', alignSelf: 'center' }}>
              (Already approved)
            </span>
          )}
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <Spin size="large" tip="Loading doctors..." />
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Doctor Applications</h1>
      <Table
        columns={columns}
        dataSource={doctors}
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

export default AdminDoctors;
