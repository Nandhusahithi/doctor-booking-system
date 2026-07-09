import React, { useState, useEffect, useContext } from 'react';
import { Table, Tag, Button, message, Spin } from 'antd';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const Appointments = () => {
  const { user } = useContext(UserContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      let res;

      if (user?.isDoctor) {
        res = await axios.post(
          '/api/doctor/getDoctorAppointments',
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        res = await axios.post(
          '/api/user/get-appointments',
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      if (res.data.success) {
        setAppointments(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to fetch appointments');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while fetching appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const handleStatusUpdate = async (appointmentId, status) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/doctor/updateAppointmentStatus',
        { appointmentId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success(`Appointment ${status} successfully`);
        fetchAppointments();
      } else {
        message.error(res.data.message || 'Failed to update status');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while updating status');
    }
  };

  const statusColor = {
    pending: 'orange',
    approved: 'green',
    rejected: 'red',
    completed: 'blue',
  };

  const patientColumns = [
    {
      title: 'Doctor',
      dataIndex: 'doctorInfo',
      key: 'doctorName',
      render: (doctorInfo) =>
        doctorInfo ? `Dr. ${doctorInfo.firstName} ${doctorInfo.lastName}` : 'N/A',
    },
    {
      title: 'Specialization',
      dataIndex: 'doctorInfo',
      key: 'specialization',
      render: (doctorInfo) => doctorInfo?.specialization || 'N/A',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColor[status] || 'default'} style={{ textTransform: 'capitalize' }}>
          {status}
        </Tag>
      ),
    },
  ];

  const doctorColumns = [
    {
      title: 'Patient',
      dataIndex: 'userInfo',
      key: 'patientName',
      render: (userInfo) => userInfo?.name || 'N/A',
    },
    {
      title: 'Patient Email',
      dataIndex: 'userInfo',
      key: 'patientEmail',
      render: (userInfo) => userInfo?.email || 'N/A',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColor[status] || 'default'} style={{ textTransform: 'capitalize' }}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          {record.status === 'pending' && (
            <>
              <Button
                type="primary"
                size="small"
                onClick={() => handleStatusUpdate(record._id, 'approved')}
                style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
              >
                Approve
              </Button>
              <Button
                type="primary"
                danger
                size="small"
                onClick={() => handleStatusUpdate(record._id, 'rejected')}
              >
                Reject
              </Button>
            </>
          )}
          {record.status === 'approved' && (
            <Button
              type="primary"
              size="small"
              onClick={() => handleStatusUpdate(record._id, 'completed')}
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
            >
              Mark Completed
            </Button>
          )}
          {(record.status === 'rejected' || record.status === 'completed') && (
            <span style={{ color: '#999', fontSize: '13px' }}>No actions</span>
          )}
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <Spin size="large" tip="Loading appointments..." />
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">
        {user?.isDoctor ? 'Patient Appointments' : 'My Appointments'}
      </h1>
      <Table
        columns={user?.isDoctor ? doctorColumns : patientColumns}
        dataSource={appointments}
        rowKey="_id"
        bordered={false}
        style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
        pagination={{ pageSize: 10, showSizeChanger: false }}
      />
    </div>
  );
};

export default Appointments;
