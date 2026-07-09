import React, { useState, useEffect, useContext } from 'react';
import { Form, Input, Row, Col, TimePicker, Button, message, Spin, Card } from 'antd';
import axios from 'axios';
import dayjs from 'dayjs';
import { UserContext } from '../../context/UserContext';

const DoctorProfile = () => {
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();
  const token = localStorage.getItem('token');

  const getDoctorInfo = async () => {
    try {
      const res = await axios.post(
        '/api/doctor/getDoctorInfo',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success && res.data.data) {
        const d = res.data.data;
        let timingValues;
        if (Array.isArray(d.timings) && d.timings.length >= 2) {
          timingValues = [dayjs(d.timings[0], 'HH:mm'), dayjs(d.timings[1], 'HH:mm')];
        }
        form.setFieldsValue({ ...d, timings: timingValues });
      } else {
        message.error('Doctor profile not found');
      }
    } catch (error) {
      console.error(error);
      message.error('Error loading profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) getDoctorInfo();
  }, [user]);

  const handleUpdate = async (values) => {
    try {
      const formattedTimings = [
        values.timings[0].format('HH:mm'),
        values.timings[1].format('HH:mm'),
      ];
      const res = await axios.post(
        '/api/doctor/updateProfile',
        { ...values, timings: formattedTimings },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success('Profile updated successfully!');
      } else {
        message.error(res.data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong during update');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <Spin size="large" tip="Loading profile..." />
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Doctor Profile</h1>
      <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Form layout="vertical" form={form} onFinish={handleUpdate}>
          <h4 style={{ marginBottom: 16, fontSize: 17, fontWeight: 500, color: '#1e293b' }}>Personal Details</h4>
          <Row gutter={24}>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="First Name" name="firstName" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Email" name="email" rules={[{ required: true }, { type: 'email' }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Website" name="website">
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Address" name="address" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <hr style={{ margin: '20px 0', borderColor: '#f0f0f0' }} />

          <h4 style={{ marginBottom: 16, fontSize: 17, fontWeight: 500, color: '#1e293b' }}>Professional Details</h4>
          <Row gutter={24}>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Specialization" name="specialization" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Experience (years)" name="experience" rules={[{ required: true }]}>
                <Input type="number" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Fees Per Consultation (₹)" name="feesPerConsultation" rules={[{ required: true }]}>
                <Input type="number" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Timings" name="timings" rules={[{ required: true }]}>
                <TimePicker.RangePicker format="HH:mm" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <Button type="primary" htmlType="submit" size="large">Save Profile</Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default DoctorProfile;
