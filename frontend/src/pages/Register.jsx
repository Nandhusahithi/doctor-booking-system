import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();

  const onFinishHandler = async (values) => {
    try {
      const res = await axios.post('/api/user/register', values);
      if (res.data.success) {
        message.success(res.data.message || 'Registered successfully!');
        navigate('/login');
      } else {
        message.error(res.data.message || 'Registration failed');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong during registration');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">💊</div>
          <h2 className="auth-title">Medical Connect</h2>
          <p className="auth-subtitle">Create a patient account to book appointments</p>
        </div>
        <Form layout="vertical" onFinish={onFinishHandler}>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please enter your full name' }]}
          >
            <Input placeholder="Enter your full name" size="large" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email address' }
            ]}
          >
            <Input placeholder="Enter your email" size="large" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password placeholder="Enter your password" size="large" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" block>
              Register
            </Button>
          </Form.Item>
          <div style={{ textAlign: 'center' }}>
            Already a user? <Link to="/login">Login here</Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Register;
