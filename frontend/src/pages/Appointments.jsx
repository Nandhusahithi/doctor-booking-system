import React, { useState, useEffect, useContext } from 'react';
import { Table, Tag, Button, message, Spin } from 'antd';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const Appointments = () => {
  const { user } = useContext(UserContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  const fetchAppointments = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const endpoint = user.isDoctor
        ? '/api/doctor/getDoctorAppointments'
        : '/api/user/get-appointments';

      const res = await axios.post(endpoint, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setAppointments(res.data.data || []);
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
    fetchAppointments();
  }, [user]);

  const handleStatusUpdate = async (appointmentId, status) => {
    try {
      const res = await axios.post(
        '/api/doctor/updateAppointmentStatus',
        { appointmentId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success(`Appointment ${status}`);
        fetchAppointments();
      } else {
        message.error(res.data.message || 'Failed to update');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong');
    }
  };

  const statusColor = { pending: 'orange', approved: 'green', rejected: 'red', completed: 'blue' };

  // Columns for Patient view
  const patientColumns = [
    {
      title: 'Doctor',
      key: 'doctor',
      render: (_, r) => r.doctorInfo
        ? `Dr. ${r.doctorInfo.firstName} ${r.doctorInfo.lastName}`
        : 'N/A',
    },
    {
      title: 'Specialization',
      key: 'spec',
      render: (_, r) => r.doctorInfo?.specialization || 'N/A',
    },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    { title: 'Time', dataIndex: 'time', key: 'time' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s) => <Tag color={statusColor[s] || 'default'} style={{ textTransform: 'capitalize' }}>{s}</Tag>,
    },
  ];

  // Columns for Doctor view
  const doctorColumns = [
    {
      title: 'Patient',
      key: 'patient',
      render: (_, r) => r.userInfo?.name || 'N/A',
    },
    {
      title: 'Patient Email',
      key: 'email',
      render: (_, r) => r.userInfo?.email || 'N/A',
    },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    { title: 'Time', dataIndex: 'time', key: 'time' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s) => <Tag color={statusColor[s] || 'default'} style={{ textTransform: 'capitalize' }}>{s}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => {
        if (record.status === 'pending') {
          return (
            <div style={{ display: 'flex', gap: 8 }}>
              <Button
                size="small" type="primary"
                style={{ background: '#52c41a', borderColor: '#52c41a' }}
                onClick={() => handleStatusUpdate(record._id, 'approved')}
              >Approve</Button>
              <Button size="small" type="primary" danger
                onClick={() => handleStatusUpdate(record._id, 'rejected')}
              >Reject</Button>
            </div>
          );
        }
        if (record.status === 'approved') {
          return (
            <Button size="small" type="primary"
              onClick={() => handleStatusUpdate(record._id, 'completed')}
            >Mark Completed</Button>
          );
        }
        return <span style={{ color: '#999', fontSize: 13 }}>No actions</span>;
      },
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
        style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
        locale={{ emptyText: 'No appointments found' }}
        pagination={{ pageSize: 10, showSizeChanger: false }}
      />
    </div>
  );
};

export default Appointments;
