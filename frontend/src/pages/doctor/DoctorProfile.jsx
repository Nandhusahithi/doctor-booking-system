import React, { useState, useEffect, useContext } from 'react';
import { Form, Input, Row, Col, TimePicker, Button, message, Spin, Card } from 'antd';
import axios from 'axios';
import dayjs from 'dayjs';
import { UserContext } from '../../context/UserContext';

const DoctorProfile = () => {
  const { user } = useContext(UserContext);
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();

  const getDoctorInfo = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/doctor/getDoctorInfo',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setDoctor(res.data.data);
        const d = res.data.data;
        // Set form fields including timings
        let timingValues = [];
        if (d.timings && Array.isArray(d.timings) && d.timings.length >= 2) {
          timingValues = [dayjs(d.timings[0], 'HH:mm'), dayjs(d.timings[1], 'HH:mm')];
        } else if (d.timings && typeof d.timings === 'object') {
          timingValues = [
            d.timings.start ? dayjs(d.timings.start, 'HH:mm') : null,
            d.timings.end ? dayjs(d.timings.end, 'HH:mm') : null,
          ];
        }
        form.setFieldsValue({
          ...d,
          timings: timingValues.length > 0 ? timingValues : undefined,
        });
      } else {
        message.error(res.data.message || 'Failed to load doctor profile');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while fetching profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) getDoctorInfo();
  }, [user]);

  const handleUpdate = async (values) => {
    try {
      const token = localStorage.getItem('token');
      const formattedTimings = [
        values.timings[0].format('HH:mm'),
        values.timings[1].format('HH:mm'),
      ];

      const res = await axios.post(
        '/api/doctor/updateProfile',
        {
          ...values,
          userId: user._id,
          timings: formattedTimings,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        message.success(res.data.message || 'Profile updated successfully!');
        getDoctorInfo();
      } else {
        message.error(res.data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong during profile update');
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
      <Card
        bordered={false}
        style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
      >
        <Form layout="vertical" form={form} onFinish={handleUpdate}>
          <h4 style={{ marginBottom: '16px', fontSize: '17px', fontWeight: 500, color: '#1e293b' }}>
            Personal Details
          </h4>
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
              <Form.Item label="Phone No" name="phone" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true }, { type: 'email' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Website" name="website">
                <Input placeholder="Optional" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Address" name="address" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <hr style={{ margin: '24px 0', borderColor: '#f0f0f0' }} />

          <h4 style={{ marginBottom: '16px', fontSize: '17px', fontWeight: 500, color: '#1e293b' }}>
            Professional Details
          </h4>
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
              <Form.Item
                label="Fees Per Consultation"
                name="feesPerConsultation"
                rules={[{ required: true }]}
              >
                <Input type="number" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12} lg={8}>
              <Form.Item label="Timings" name="timings" rules={[{ required: true }]}>
                <TimePicker.RangePicker format="HH:mm" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <Button type="primary" htmlType="submit" size="large">
              Save Profile
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default DoctorProfile;
