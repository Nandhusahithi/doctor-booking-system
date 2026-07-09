import React from 'react';
import { Form, Input, Row, Col, TimePicker, Button, message } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ApplyDoctor = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const onFinishHandler = async (values) => {
    try {
      const formattedTimings = [
        values.timings[0].format('HH:mm'),
        values.timings[1].format('HH:mm'),
      ];

      const res = await axios.post(
        '/api/user/apply-doctor',
        { ...values, timings: formattedTimings },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        message.success(res.data.message || 'Application submitted successfully!');
        navigate('/');
      } else {
        message.error(res.data.message || 'Failed to submit application');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while applying');
    }
  };

  return (
    <div>
      <h1 className="page-title">Apply as a Doctor</h1>
      <Form layout="vertical" onFinish={onFinishHandler}>
        <h4 style={{ marginBottom: 16, fontSize: 18, fontWeight: 500, color: '#1e293b' }}>
          Personal Details
        </h4>
        <Row gutter={24}>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="First Name" name="firstName" rules={[{ required: true }]}>
              <Input placeholder="First name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
              <Input placeholder="Last name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
              <Input placeholder="Phone number" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Email" name="email"
              rules={[{ required: true }, { type: 'email' }]}>
              <Input placeholder="Email address" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Website" name="website">
              <Input placeholder="Website (optional)" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Address" name="address" rules={[{ required: true }]}>
              <Input placeholder="Clinic / Hospital address" />
            </Form.Item>
          </Col>
        </Row>

        <hr style={{ margin: '20px 0', borderColor: '#f0f0f0' }} />

        <h4 style={{ marginBottom: 16, fontSize: 18, fontWeight: 500, color: '#1e293b' }}>
          Professional Details
        </h4>
        <Row gutter={24}>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Specialization" name="specialization" rules={[{ required: true }]}>
              <Input placeholder="e.g. Cardiologist" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Experience (years)" name="experience" rules={[{ required: true }]}>
              <Input type="number" min={0} placeholder="e.g. 5" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Fees Per Consultation (₹)" name="feesPerConsultation" rules={[{ required: true }]}>
              <Input type="number" min={0} placeholder="e.g. 500" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Timings" name="timings" rules={[{ required: true, message: 'Please select timings' }]}>
              <TimePicker.RangePicker format="HH:mm" style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="primary" htmlType="submit" size="large">
            Submit Application
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default ApplyDoctor;
