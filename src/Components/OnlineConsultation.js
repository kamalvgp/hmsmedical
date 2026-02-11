import React, { useState, useRef, useEffect } from 'react';
import { Tabs, Tab, Form, Button, Card, ListGroup } from 'react-bootstrap';
import { FaVideo, FaMicrophone, FaPhoneSlash, FaCalendarAlt, FaUserMd, FaFileMedical } from 'react-icons/fa';

export default function OnlineConsultation() {
  const [key, setKey] = useState('form');
  const videoRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [stream, setStream] = useState(null);

  // Toggle Camera On/Off
  const toggleCamera = async () => {
    if (!cameraOn) {
      try {
        const currentStream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = currentStream;
        setStream(currentStream);
        setCameraOn(true);
      } catch (err) {
        console.error("Camera access denied:", err);
      }
    } else {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }
      setCameraOn(false);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Online Consultation</h2>
      <p className="text-center text-muted">
        Book your consultation and connect with a doctor via secure video call.
      </p>

      {/* Feature Cards */}
      <div className="row text-center mb-5">
        <div className="col-md-3">
          <Card className="p-3 shadow-sm">
            <FaUserMd size={40} className="mb-3 text-primary" />
            <h5>Choose a Doctor</h5>
            <p>Select the right specialist for your health needs.</p>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="p-3 shadow-sm">
            <FaCalendarAlt size={40} className="mb-3 text-success" />
            <h5>Book Appointment</h5>
            <p>Pick a suitable time that works best for you.</p>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="p-3 shadow-sm">
            <FaVideo size={40} className="mb-3 text-danger" />
            <h5>Start Video Call</h5>
            <p>Connect with your doctor in a private call.</p>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="p-3 shadow-sm">
            <FaFileMedical size={40} className="mb-3 text-info" />
            <h5>Get Prescription</h5>
            <p>Receive a digital prescription after consultation.</p>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        activeKey={key}
        onSelect={(k) => setKey(k)}
        className="mb-4 justify-content-center"
      >
        {/* Appointment Form */}
        <Tab eventKey="form" title="Book Appointment">
          <div className="row">
            <div className="col-md-6">
              <Card className="p-4 shadow-sm">
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control type="email" placeholder="Enter your email" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control type="text" placeholder="Enter phone number" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Select Doctor</Form.Label>
                    <Form.Select>
                      <option>Dr. Sharma - General Physician</option>
                      <option>Dr. Reddy - Cardiologist</option>
                      <option>Dr. Mehta - Dermatologist</option>
                      <option>Dr. Kapoor - Neurologist</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Time</Form.Label>
                    <Form.Control type="datetime-local" />
                  </Form.Group>

                  <Button variant="primary" type="submit">Book Consultation</Button>
                </Form>
              </Card>
            </div>

            {/* Doctor List */}
            <div className="col-md-6">
              <Card className="p-3 shadow-sm">
                <h5>Available Doctors</h5>
                <ListGroup variant="flush">
                  <ListGroup.Item>👨‍⚕️ Dr. Sharma - General Physician</ListGroup.Item>
                  <ListGroup.Item>👨‍⚕️ Dr. Reddy - Cardiologist</ListGroup.Item>
                  <ListGroup.Item>👨‍⚕️ Dr. Mehta - Dermatologist</ListGroup.Item>
                  <ListGroup.Item>👨‍⚕️ Dr. Kapoor - Neurologist</ListGroup.Item>
                </ListGroup>
              </Card>
            </div>
          </div>
        </Tab>

        {/* Video Call Tab */}
        <Tab eventKey="video" title="Join Video Call">
          <Card className="p-4 shadow-sm text-center">
            <h4>Live Video Consultation</h4>

            <div className="my-4 mx-auto" style={{
              width: '100%',
              maxWidth: '600px',
              height: '350px',
              border: '2px dashed #ccc',
              borderRadius: '10px',
              overflow: 'hidden',
              backgroundColor: '#000',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {!cameraOn && <p className="text-white position-absolute">Camera is Off</p>}
            </div>

            <div className="d-flex justify-content-center gap-3">
              <Button variant={cameraOn ? "secondary" : "success"} onClick={toggleCamera}>
                <FaVideo className="me-2" />
                {cameraOn ? 'Stop Camera' : 'Start Camera'}
              </Button>
              <Button variant="secondary">
                <FaMicrophone className="me-2" />
                Mute
              </Button>
              <Button variant="danger">
                <FaPhoneSlash className="me-2" />
                End Call
              </Button>
            </div>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
}
