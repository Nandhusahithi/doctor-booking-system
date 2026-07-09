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
  const [checking, setChecking] = useState(false);
  const [booking, setBooking] = useState(false);

  const token = localStorage.getItem('token');

  const getDoctorDetails = async () => {
    try {
      const res = await axios.post(
        '/api/doctor/getDoctorById',
        { doctorId },
        { headers: { Authorization: `Bearer ${token}` } }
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
    if (!date || !time) return message.warning('Please select both Date and Time first');
    setChecking(true);
    try {
      const res = await axios.post(
        '/api/user/check-booking-availability',
        {
          doctorId,
          date: date.format('YYYY-MM-DD'),
          time: time.format('HH:mm'),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setIsAvailable(true);
        message.success('✅ ' + (res.data.message || 'Doctor is available!'));
      } else {
        setIsAvailable(false);
        message.error('❌ ' + (res.data.message || 'Doctor is not available at this time'));
      }
    } catch (error) {
      console.error(error);
      message.error('Failed to check availability');
    } finally {
      setChecking(false);
    }
  };

  const handleBookNow = async () => {
    if (!date || !time) return message.warning('Please select both Date and Time');
    if (!isAvailable) return message.warning('Please check availability first');
    setBooking(true);
    try {
      const res = await axios.post(
        '/api/user/book-appointment',
        {
          userId: user._id,       // ← required by appointmentModel
          doctorId,
          doctorInfo: doctor,
          userInfo: {
            name: user.name,
            email: user.email,
            userId: user._id,
          },
          date: date.format('YYYY-MM-DD'),
          time: time.format('HH:mm'),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        message.success('Appointment booked successfully!');
        navigate('/appointments');
      } else {
        message.error(res.data.message || 'Failed to book appointment');
      }
    } catch (error) {
      console.error(error);
      message.error('Something went wrong during booking');
    } finally {
      setBooking(false);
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
    return <div style={{ textAlign: 'center', padding: '50px 0' }}><h3>Doctor not found</h3></div>;
  }

  let timingsStr = 'N/A';
  if (Array.isArray(doctor.timings) && doctor.timings.length >= 2) {
    timingsStr = `${doctor.timings[0]} - ${doctor.timings[1]}`;
  } else if (doctor.timings?.start) {
    timingsStr = `${doctor.timings.start} - ${doctor.timings.end}`;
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
            <p><strong>Specialization:</strong> {doctor.specialization}</p>
            <p><strong>Experience:</strong> {doctor.experience} years</p>
            <p><strong>Consultation Fees:</strong> ₹ {doctor.feesPerConsultation}</p>
            <p><strong>Address:</strong> {doctor.address}</p>
            {doctor.website && <p><strong>Website:</strong> <a href={doctor.website} target="_blank" rel="noreferrer">{doctor.website}</a></p>}
            <p><strong>Available Timings:</strong> {timingsStr}</p>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card
            title="Select Appointment Slot"
            bordered={false}
            style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>Select Date</div>
                <DatePicker
                  style={{ width: '100%' }}
                  size="large"
                  onChange={(val) => { setDate(val); setIsAvailable(false); }}
                  disabledDate={(current) => current && current < dayjs().startOf('day')}
                />
              </div>
              <div>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>Select Time</div>
                <TimePicker
                  style={{ width: '100%' }}
                  size="large"
                  format="HH:mm"
                  onChange={(val) => { setTime(val); setIsAvailable(false); }}
                />
              </div>
              <Button
                type="default"
                size="large"
                onClick={handleCheckAvailability}
                loading={checking}
                block
              >
                Check Availability
              </Button>
              <Button
                type="primary"
                size="large"
                disabled={!isAvailable}
                loading={booking}
                onClick={handleBookNow}
                block
              >
                Book Now
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BookAppointment;
