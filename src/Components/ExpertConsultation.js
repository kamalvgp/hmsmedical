import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Alert } from 'react-bootstrap';
import { FaUserMd, FaLaptopMedical, FaClock, FaComments, FaCalendarAlt, FaStethoscope, FaShieldAlt, FaVideo, FaMobileAlt, FaCheckCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './Navigation'; // Import the Navigation component

export default function ExpertConsultation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialty: '',
    date: '',
    concern: '',
    contactMethod: 'video'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id.replace('form', '').toLowerCase()]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 500);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      specialty: '',
      date: '',
      concern: '',
      contactMethod: 'video'
    });
  };

  const features = [
    {
      icon: <FaUserMd className="feature-icon" />,
      title: 'Board-Certified Doctors',
      text: 'Connect with licensed specialists from various medical fields.',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: <FaLaptopMedical className="feature-icon" />,
      title: 'Virtual Appointments',
      text: 'Consult via secure video or chat from any device.',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: <FaClock className="feature-icon" />,
      title: '24/7 Scheduling',
      text: 'Flexible appointment slots including evenings and weekends.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: <FaComments className="feature-icon" />,
      title: 'Ongoing Support',
      text: 'Ask questions or get follow-ups through secure chat.',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -10,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%)',
      minHeight: '100vh'
    }}>
      {/* Navigation Bar */}
      <Navigation />
      
      {/* Hero Section with Animation */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-5 text-white"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          position: 'relative',
          overflow: 'hidden',
          marginTop: '56px' /* Offset for fixed navbar */
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10">
          <FaStethoscope size={200} className="position-absolute" style={{ top: '20%', left: '10%' }} />
          <FaUserMd size={150} className="position-absolute" style={{ top: '60%', right: '15%' }} />
        </div>
        
        <Container>
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="display-4 fw-bold mb-4"
          >
            Expert Consultation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lead mb-4"
          >
            Connect with top medical specialists—anytime, anywhere
          </motion.p>
          <Badge bg="light" text="primary" className="fs-6 p-3 mb-3">
            <FaShieldAlt className="me-2" /> Secure & HIPAA Compliant
          </Badge>
        </Container>
      </motion.section>

      {/* Intro Section */}
      <Container className="mt-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Row className="mb-4 text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="fw-bold mb-3" style={{ color: '#2c3e50' }}>
                Personalized Virtual Healthcare
              </h2>
              <p className="fs-5 text-muted mb-4">
                Our Expert Consultation service connects patients with board-certified doctors across specialties. 
                Receive personalized care via secure video calls, chat, and follow-ups—all from the comfort of your home.
              </p>
            </Col>
          </Row>
        </motion.div>

        {/* Features Section with Animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-5"
        >
          <h3 className="text-center fw-bold mb-4" style={{ color: '#34495e' }}>
            Why Choose Our Service
          </h3>
          <Row className="g-4">
            {features.map((item, idx) => (
              <Col md={6} lg={3} key={idx}>
                <motion.div
                  variants={itemVariants}
                  whileHover="hover"
                  variant={cardHoverVariants}
                >
                  <Card className="h-100 border-0 text-center p-4"
                    style={{
                      background: item.gradient,
                      color: 'white',
                      borderRadius: '20px',
                      overflow: 'hidden'
                    }}
                  >
                    <div className="position-absolute top-0 end-0 p-3 opacity-25">
                      {item.icon}
                    </div>
                    <Card.Body className="position-relative z-1">
                      <motion.div
                        animate={{ rotate: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="mb-4"
                      >
                        {React.cloneElement(item.icon, { size: 50 })}
                      </motion.div>
                      <Card.Title className="fw-bold h4 mb-3">{item.title}</Card.Title>
                      <Card.Text>{item.text}</Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Consultation Form with Animation */}
        <Row className="justify-content-center mb-5">
          <Col md={10} lg={8} xl={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-lg border-0 overflow-hidden">
                <Card.Header className="py-4" style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white'
                }}>
                  <h3 className="text-center mb-0 fw-bold">
                    <FaCalendarAlt className="me-2" />
                    Book Your Consultation
                  </h3>
                  <p className="text-center mb-0 mt-2 opacity-75">
                    Fill out the form below and we'll contact you within 24 hours
                  </p>
                </Card.Header>
                
                <Card.Body className="p-4">
                  <AnimatePresence>
                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <Alert variant="success" className="d-flex align-items-center">
                          <FaCheckCircle className="me-2" size={24} />
                          <div>
                            <h5 className="alert-heading mb-1">Request Submitted!</h5>
                            <p className="mb-0">We'll contact you shortly to confirm your appointment.</p>
                          </div>
                        </Alert>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Form onSubmit={handleSubmit} className="mt-4">
                    <Row className="mb-3">
                      <Col md={6}>
                        <Form.Group controlId="formName" className="mb-3">
                          <Form.Label className="fw-bold">Full Name</Form.Label>
                          <Form.Control 
                            type="text" 
                            placeholder="Enter your full name" 
                            required 
                            value={formData.name}
                            onChange={handleChange}
                            className="border-start-0 border-end-0 border-top-0 rounded-0 border-bottom border-primary"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="formEmail" className="mb-3">
                          <Form.Label className="fw-bold">Email</Form.Label>
                          <Form.Control 
                            type="email" 
                            placeholder="Enter your email" 
                            required 
                            value={formData.email}
                            onChange={handleChange}
                            className="border-start-0 border-end-0 border-top-0 rounded-0 border-bottom border-primary"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="mb-3">
                      <Col md={6}>
                        <Form.Group controlId="formSpecialty" className="mb-3">
                          <Form.Label className="fw-bold">Specialty</Form.Label>
                          <Form.Select 
                            required 
                            value={formData.specialty}
                            onChange={handleChange}
                            className="border-primary"
                          >
                            <option value="">Select a specialty</option>
                            <option>Cardiology</option>
                            <option>Dermatology</option>
                            <option>Neurology</option>
                            <option>Psychiatry</option>
                            <option>Pediatrics</option>
                            <option>Internal Medicine</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="formDate" className="mb-3">
                          <Form.Label className="fw-bold">Preferred Date</Form.Label>
                          <Form.Control 
                            type="date" 
                            required 
                            value={formData.date}
                            onChange={handleChange}
                            className="border-primary"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-bold">Preferred Contact Method</Form.Label>
                      <div className="d-flex gap-3">
                        {[
                          { value: 'video', icon: <FaVideo />, label: 'Video Call' },
                          { value: 'phone', icon: <FaMobileAlt />, label: 'Phone Call' },
                          { value: 'chat', icon: <FaComments />, label: 'Chat' }
                        ].map(method => (
                          <motion.div
                            key={method.value}
                            whileTap={{ scale: 0.95 }}
                            className="flex-grow-1"
                          >
                            <Form.Check
                              type="radio"
                              id={method.value}
                              name="contactMethod"
                              value={method.value}
                              checked={formData.contactMethod === method.value}
                              onChange={handleChange}
                              label={
                                <span className="d-flex align-items-center justify-content-center">
                                  {method.icon}
                                  <span className="ms-2">{method.label}</span>
                                </span>
                              }
                              className="border p-3 rounded text-center"
                            />
                          </motion.div>
                        ))}
                      </div>
                    </Form.Group>

                    <Form.Group className="mb-4" controlId="formConcern">
                      <Form.Label className="fw-bold">Health Concern</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={4} 
                        placeholder="Please describe your health concern..." 
                        value={formData.concern}
                        onChange={handleChange}
                        className="border-primary"
                      />
                      <Form.Text className="text-muted">
                        Please provide as much detail as possible for better consultation.
                      </Form.Text>
                    </Form.Group>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-center"
                    >
                      <Button 
                        type="submit" 
                        size="lg"
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          border: 'none',
                          padding: '12px 40px',
                          fontSize: '1.1rem'
                        }}
                      >
                        <FaStethoscope className="me-2" />
                        Submit Request
                      </Button>
                    </motion.div>
                  </Form>
                </Card.Body>
                
                <Card.Footer className="text-center text-muted py-3">
                  <small>
                    <FaShieldAlt className="me-1" />
                    All consultations are secure and HIPAA compliant
                  </small>
                </Card.Footer>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center py-5"
          style={{
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '20px'
          }}
        >
          <Row className="g-4">
            {[
              { value: '500+', label: 'Certified Doctors' },
              { value: '24/7', label: 'Availability' },
              { value: '15 min', label: 'Average Response' },
              { value: '98%', label: 'Satisfaction Rate' }
            ].map((stat, idx) => (
              <Col md={3} key={idx}>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2, delay: idx * 0.2 }}
                >
                  <h2 className="fw-bold text-primary">{stat.value}</h2>
                  <p className="text-muted mb-0">{stat.label}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Container>
    </div>
  );
}