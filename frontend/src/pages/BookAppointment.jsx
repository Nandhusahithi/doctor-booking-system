import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, Row, Col, DatePicker, TimePicker, Button, Spin, message } from 'antd';
import { UserContext } from '../context/UserContext';
import dayjs from 'dayjs';

const BookAppointment = () => {
  const { doctorId } = useParams();
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [isAvailable, setIsAvailable] = useState(false);

  const getDoctorDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/doctor/getDoctorById',
        { doctorId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (res.data.success) {
        setDoctor(res.data.data);
      } else {
        message.error(res.data.message || 'Failed to fetch doctor details');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong while fetching doctor details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDoctorDetails();
  }, [doctorId]);

  const handleCheckAvailability = async () => {
    if (!date || !time) {
      return message.warning('Please select both Date and Time');
    }
    
    try {
      const token = localStorage.getItem('token');
      const formattedDate = date.format('YYYY-MM-DD');
      const formattedTime = time.format('HH:mm');
      
      const res = await axios.post(
        '/api/user/check-booking-availability',
        { doctorId, date: formattedDate, time: formattedTime },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      if (res.data.success) {
        setIsAvailable(true);
        message.success(res.data.message || 'Doctor is available at this time');
      } else {
        setIsAvailable(false);
        message.error(res.data.message || 'Doctor is NOT available at this time');
      }
    } catch (error) {
      console.error(error);
      message.error('Failed to check availability');
    }
  };

  const handleBookNow = async () => {
    if (!date || !time) {
      return message.warning('Please select both Date and Time');
    }

    try {
      const token = localStorage.getItem('token');
      const formattedDate = date.format('YYYY-MM-DD');
      const formattedTime = time.format('HH:mm');

      const res = await axios.post(
        '/api/user/book-appointment',
        {
          doctorId,
          doctorInfo: doctor,
          userInfo: {
            name: user.name,
            email: user.email
          },
          date: formattedDate,
          time: formattedTime
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (res.data.success) {
        message.success(res.data.message || 'Appointment booked successfully!');
        navigate('/appointments');
      } else {
        message.error(res.data.message || 'Failed to book appointment');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong during booking');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <Spin size="large" tip="Loading doctor profile..." />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div style={{ textAlign: 'center', padding: '50px 0' }}>
        <h3>Doctor profile not found</h3>
      </div>
    );
  }

  let timingsStr = 'N/A';
  if (doctor.timings) {
    if (Array.isArray(doctor.timings) && doctor.timings.length >= 2) {
      timingsStr = `${doctor.timings[0]} - ${doctor.timings[1]}`;
    } else if (typeof doctor.timings === 'object') {
      timingsStr = `${doctor.timings.start || ''} - ${doctor.timings.end || ''}`;
    }
  }

  return (
    <div>
      <h1 className="page-title">Book Appointment</h1>
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card
            title={`Dr. ${doctor.firstName} ${doctor.lastName}`}
            bordered={false}
            style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          >
            <div style={{ fontSize: '15px', lineHeight: '2' }}>
              <p><strong>Specialization:</strong> {doctor.specialization}</p>
              <p><strong>Experience:</strong> {doctor.experience} years</p>
              <p><strong>Fees Per Consultation:</strong> ₹ {doctor.feesPerConsultation}</p>
              <p><strong>Address:</strong> {doctor.address}</p>
              {doctor.website && <p><strong>Website:</strong> <a href={doctor.website} target="_blank" rel="noreferrer">{doctor.website}</a></p>}
              <p><strong>Available Timings:</strong> {timingsStr}</p>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card
            title="Select Booking Slot"
            bordered={false}
            style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <span style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Select Date</span>
                <DatePicker
                  style={{ width: '100%' }}
                  size="large"
                  onChange={(val) => {
                    setDate(val);
                    setIsAvailable(false); // Reset availability check on date change
                  }}
                  disabledDate={(current) => current && current < dayjs().startOf('day')}
                />
              </div>

              <div>
                <span style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Select Time</span>
                <TimePicker
                  style={{ width: '100%' }}
                  size="large"
                  format="HH:mm"
                  onChange={(val) => {
                    setTime(val);
                    setIsAvailable(false); // Reset availability check on time change
                  }}
                />
              </div>

              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Button
                  type="primary"
                  ghost
                  size="large"
                  onClick={handleCheckAvailability}
                >
                  Check Availability
                </Button>
                
                <Button
                  type="primary"
                  size="large"
                  disabled={!isAvailable}
                  onClick={handleBookNow}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BookAppointment;
