import React, { useContext } from 'react';
import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const Login = () => {
  const navigate = useNavigate();
  const { getUser } = useContext(UserContext);

  const onFinishHandler = async (values) => {
    try {
      const res = await axios.post('/api/user/login', values);
      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        message.success('Login successful!');
        await getUser(); // fetch user state into context
        navigate('/');
      } else {
        message.error(res.data.message || 'Invalid email or password');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong during login');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">💊</div>
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle">Login to manage appointments and profiles</p>
        </div>
        <Form layout="vertical" onFinish={onFinishHandler}>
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
              Login
            </Button>
          </Form.Item>
          <div style={{ textAlign: 'center' }}>
            Not registered? <Link to="/register">Create an account</Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Login;
