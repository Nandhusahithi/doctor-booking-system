import React, { useContext } from 'react';
import { Form, Input, Row, Col, TimePicker, Button, message } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const ApplyDoctor = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const onFinishHandler = async (values) => {
    try {
      const token = localStorage.getItem('token');
      // Format timings from TimePicker to HH:mm string format array
      const formattedTimings = [
        values.timings[0].format('HH:mm'),
        values.timings[1].format('HH:mm')
      ];

      const doctorData = {
        ...values,
        userId: user._id,
        timings: formattedTimings
      };

      const res = await axios.post(
        '/api/user/apply-doctor',
        doctorData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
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
      <Form layout="vertical" onFinish={onFinishHandler} className="m-3">
        <h4 style={{ marginBottom: '16px', color: '#1e293b', fontSize: '18px', fontWeight: 500 }}>
          Personal Details
        </h4>
        <Row gutter={24}>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="First Name"
              name="firstName"
              rules={[{ required: true, message: 'Please enter your first name' }]}
            >
              <Input placeholder="Enter first name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Last Name"
              name="lastName"
              rules={[{ required: true, message: 'Please enter your last name' }]}
            >
              <Input placeholder="Enter last name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Phone No"
              name="phone"
              rules={[{ required: true, message: 'Please enter your phone number' }]}
            >
              <Input placeholder="Enter phone number" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <Input placeholder="Enter email address" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item label="Website" name="website">
              <Input placeholder="Enter website url (optional)" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Address"
              name="address"
              rules={[{ required: true, message: 'Please enter clinic/hospital address' }]}
            >
              <Input placeholder="Enter address" />
            </Form.Item>
          </Col>
        </Row>

        <hr style={{ margin: '24px 0', borderColor: '#f0f0f0' }} />

        <h4 style={{ marginBottom: '16px', color: '#1e293b', fontSize: '18px', fontWeight: 500 }}>
          Professional Details
        </h4>
        <Row gutter={24}>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Specialization"
              name="specialization"
              rules={[{ required: true, message: 'Please enter specialization' }]}
            >
              <Input placeholder="E.g. Cardiologist, Dermatologist" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Experience"
              name="experience"
              rules={[{ required: true, message: 'Please enter experience in years' }]}
            >
              <Input placeholder="E.g. 5" type="number" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Fees Per Consultation"
              name="feesPerConsultation"
              rules={[{ required: true, message: 'Please enter consultation fees' }]}
            >
              <Input placeholder="E.g. 500" type="number" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={8}>
            <Form.Item
              label="Timings"
              name="timings"
              rules={[{ required: true, message: 'Please select timings' }]}
            >
              <TimePicker.RangePicker format="HH:mm" style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="primary" htmlType="submit" size="large">
            Submit Application
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default ApplyDoctor;
