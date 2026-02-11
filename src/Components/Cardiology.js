import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { 
  FaHeartbeat, 
  FaUserMd, 
  FaProcedures, 
  FaRegCalendarAlt, 
  FaStethoscope, 
  FaHeart,
  FaCheckCircle 
} from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Navigation from './Navigation'; // Add this import

export default function Cardiology() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    concern: ''
  });

  const heroRef = useRef(null);
  const cardsRef = useRef(null);
  const formRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const cardsInView = useInView(cardsRef, { once: true });
  const formInView = useInView(formRef, { once: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
    setFormData({ name: '', email: '', date: '', time: '', concern: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.15)",
      transition: {
        duration: 0.3
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const pulseAnimation = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse"
      }
    }
  };

  const featureCards = [
    {
      icon: FaHeartbeat,
      title: "Heart Checkups",
      text: "Routine cardiac screenings to detect early signs of heart conditions.",
      color: "#dc3545",
      delay: 0.1
    },
    {
      icon: FaUserMd,
      title: "Expert Cardiologists",
      text: "Board-certified cardiologists with years of experience in clinical and surgical care.",
      color: "#007bff",
      delay: 0.2
    },
    {
      icon: FaProcedures,
      title: "Emergency Care",
      text: "24/7 immediate attention for chest pain, palpitations, or other urgent symptoms.",
      color: "#28a745",
      delay: 0.3
    },
    {
      icon: FaRegCalendarAlt,
      title: "Flexible Appointments",
      text: "Schedule in-person or video consultations with ease and flexibility.",
      color: "#ffc107",
      delay: 0.4
    }
  ];

  return (
    <div style={{ 
      backgroundColor: '#f0f4f8',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%)',
      minHeight: '100vh'
    }}>
      {/* Add Navigation component */}
      <Navigation />
      
      {/* Animated Hero Section with Gradient */}
      <motion.div 
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="text-center py-5"
        style={{
          background: 'linear-gradient(135deg, #8b0000 0%, #dc3545 100%)',
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
          paddingBottom: '80px',
          marginTop: '60px' // Add margin for fixed navbar
        }}
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
            transition: {
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }
          }}
        >
          <FaHeart size={80} className="text-white mb-4" opacity={0.8} />
        </motion.div>
        
        <h1 className="display-4 fw-bold text-white mb-4">
          Cardiology <span className="text-warning">Department</span>
        </h1>
        <p className="lead text-white fs-4 mb-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Advanced cardiac care with precision, compassion, and cutting-edge technology
        </p>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto"
          style={{ height: '4px', backgroundColor: '#ffc107', borderRadius: '2px' }}
        />
      </motion.div>

      <Container className="mt-5">
        {/* Description with Animation */}
        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="mb-5 text-center"
        >
          <Row className="justify-content-center">
            <Col lg={10}>
              <Card className="border-0 shadow-lg" style={{ 
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: '20px',
                borderLeft: '5px solid #dc3545'
              }}>
                <Card.Body className="p-5">
                  <FaStethoscope size={40} className="text-danger mb-4" />
                  <h2 className="text-dark mb-4">Your Heart, Our Priority</h2>
                  <p className="fs-5 text-muted">
                    Our world-class cardiology department specializes in diagnosing and treating 
                    heart diseases with unparalleled precision and genuine compassion. Equipped 
                    with state-of-the-art technology and staffed by leading cardiologists, we 
                    provide comprehensive cardiac care—from preventive screenings to complex 
                    interventions—ensuring your heart receives the best possible care at every stage.
                  </p>
                  <motion.div
                    variants={pulseAnimation}
                    animate="animate"
                    className="mt-4"
                  >
                    <Button 
                      variant="outline-danger" 
                      size="lg"
                      onClick={() => document.getElementById('bookingForm').scrollIntoView({ behavior: 'smooth' })}
                    >
                      Book Your Appointment Now
                    </Button>
                  </motion.div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </motion.div>

        {/* Feature Cards with Staggered Animation */}
        <motion.div ref={cardsRef}>
          <Row className="g-4 mb-5">
            {featureCards.map((card, index) => (
              <Col md={6} lg={3} key={index}>
                <motion.div
                  initial="hidden"
                  animate={cardsInView ? "visible" : "hidden"}
                  variants={cardVariants}
                  transition={{ delay: card.delay }}
                  whileHover="hover"
                >
                  <Card className="text-center shadow-sm border-0 h-100" 
                    style={{ 
                      borderRadius: '15px',
                      borderTop: `4px solid ${card.color}`,
                      overflow: 'hidden'
                    }}
                  >
                    <Card.Body className="p-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <card.icon size={50} style={{ color: card.color }} className="mb-3" />
                      </motion.div>
                      <Card.Title className="h5 mb-3 fw-bold">{card.title}</Card.Title>
                      <Card.Text className="text-muted">
                        {card.text}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Booking Form with Enhanced Design */}
        <motion.div 
          ref={formRef}
          initial="hidden"
          animate={formInView ? "visible" : "hidden"}
          variants={fadeInUp}
          id="bookingForm"
        >
          <Row className="justify-content-center mb-5">
            <Col md={10} lg={8}>
              <Card className="shadow-lg border-0 overflow-hidden"
                style={{ 
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)'
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1 }}
                  style={{
                    height: '5px',
                    background: 'linear-gradient(90deg, #dc3545 0%, #8b0000 100%)'
                  }}
                />
                
                <Card.Body className="p-5">
                  <div className="text-center mb-5">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        transition: {
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }
                      }}
                    >
                      <FaRegCalendarAlt size={50} className="text-danger mb-3" />
                    </motion.div>
                    <h2 className="text-dark fw-bold">Book Your Cardiology Appointment</h2>
                    <p className="text-muted">Fill out the form below and we'll contact you shortly</p>
                  </div>

                  {showSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <Alert variant="success" className="d-flex align-items-center">
                        <FaCheckCircle className="me-2" />
                        Appointment request submitted successfully! We'll contact you within 24 hours.
                      </Alert>
                    </motion.div>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Row className="mb-4">
                      <Col md={6}>
                        <Form.Group controlId="name">
                          <Form.Label className="fw-bold">Full Name</Form.Label>
                          <Form.Control 
                            type="text" 
                            placeholder="Enter your full name" 
                            required 
                            value={formData.name}
                            onChange={handleChange}
                            className="p-3 border-primary"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="email">
                          <Form.Label className="fw-bold">Email Address</Form.Label>
                          <Form.Control 
                            type="email" 
                            placeholder="Enter your email" 
                            required 
                            value={formData.email}
                            onChange={handleChange}
                            className="p-3 border-primary"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="mb-4">
                      <Col md={6}>
                        <Form.Group controlId="date">
                          <Form.Label className="fw-bold">Preferred Date</Form.Label>
                          <Form.Control 
                            type="date" 
                            required 
                            value={formData.date}
                            onChange={handleChange}
                            className="p-3 border-primary"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="time">
                          <Form.Label className="fw-bold">Preferred Time</Form.Label>
                          <Form.Control 
                            type="time" 
                            required 
                            value={formData.time}
                            onChange={handleChange}
                            className="p-3 border-primary"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4" controlId="concern">
                      <Form.Label className="fw-bold">Health Concern</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={4} 
                        placeholder="Please describe your symptoms or concerns in detail..."
                        value={formData.concern}
                        onChange={handleChange}
                        className="p-3 border-primary"
                        style={{ resize: 'none' }}
                      />
                      <Form.Text className="text-muted">
                        Please be as detailed as possible to help us prepare for your consultation.
                      </Form.Text>
                    </Form.Group>

                    <motion.div 
                      className="text-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="danger" 
                        type="submit" 
                        size="lg"
                        className="px-5 py-3 fw-bold"
                        style={{
                          background: 'linear-gradient(135deg, #dc3545 0%, #8b0000 100%)',
                          border: 'none',
                          borderRadius: '10px'
                        }}
                      >
                        Submit Appointment Request
                      </Button>
                    </motion.div>

                    <p className="text-center text-muted mt-4">
                      <small>We'll confirm your appointment via email within 24 hours.</small>
                    </p>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </motion.div>

        {/* Floating Heart Animation in Background */}
        <div style={{ position: 'fixed', bottom: 0, right: 0, zIndex: -1, opacity: 0.1 }}>
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                fontSize: '50px',
                color: '#dc3545'
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 100 - 50, 0],
                rotate: [0, 360, 0],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <FaHeart />
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}