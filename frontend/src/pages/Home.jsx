import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Spin, Empty, message } from 'antd';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getApprovedDoctors = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/user/get-all-approved-doctors', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.data.success) {
        setDoctors(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to fetch doctors list');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while fetching doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getApprovedDoctors();
  }, []);

  return (
    <div>
      <h1 className="page-title">Available Doctors</h1>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px 0' }}>
          <Spin size="large" tip="Loading available doctors..." />
        </div>
      ) : doctors.length === 0 ? (
        <Empty description="No doctors available at the moment" style={{ margin: '40px 0' }} />
      ) : (
        <Row gutter={[24, 24]}>
          {doctors.map((doctor) => {
            // Render timings safely
            let timingsStr = 'N/A';
            if (doctor.timings) {
              if (Array.isArray(doctor.timings) && doctor.timings.length >= 2) {
                timingsStr = `${doctor.timings[0]} - ${doctor.timings[1]}`;
              } else if (typeof doctor.timings === 'object') {
                timingsStr = `${doctor.timings.start || ''} - ${doctor.timings.end || ''}`;
              }
            }

            return (
              <Col xs={24} sm={12} md={8} lg={6} key={doctor._id}>
                <div
                  className="doctor-card"
                  onClick={() => navigate(`/book-appointment/${doctor._id}`)}
                >
                  <div className="doctor-card-name">
                    Dr. {doctor.firstName} {doctor.lastName}
                  </div>
                  <div className="doctor-card-item">
                    <span className="doctor-card-label">Specialization:</span>
                    <span className="doctor-card-value">{doctor.specialization}</span>
                  </div>
                  <div className="doctor-card-item">
                    <span className="doctor-card-label">Experience:</span>
                    <span className="doctor-card-value">{doctor.experience} years</span>
                  </div>
                  <div className="doctor-card-item">
                    <span className="doctor-card-label">Consultation Fees:</span>
                    <span className="doctor-card-value">₹ {doctor.feesPerConsultation}</span>
                  </div>
                  <div className="doctor-card-item">
                    <span className="doctor-card-label">Timings:</span>
                    <span className="doctor-card-value">{timingsStr}</span>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
      )}
    </div>
  );
};

export default Home;
