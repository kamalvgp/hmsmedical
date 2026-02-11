import React, { useState } from "react";
import { Form, Button, Card, Container, Row, Col, Alert } from "react-bootstrap";
import { IoPersonAddSharp } from "react-icons/io5";
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaCheckCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
 // We'll create this CSS file

export default function SignupForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
    if (name === "password") {
      setPasswordStrength(checkPasswordStrength(value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (form.password !== form.password_confirmation) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        password_confirmation: form.password_confirmation,
      });

      setSuccess("Account created successfully!");
      
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
      }

    } catch (err) {
      if (err.response && err.response.data.errors) {
        const errorMessages = Object.values(err.response.data.errors).flat();
        setError(errorMessages.join(' '));
      } else if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("An error occurred during registration. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Card className="p-4 signup-card">
                <motion.div 
                  className="text-center mb-4"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="icon-wrapper mb-3">
                    <IoPersonAddSharp size={50} className="text-primary" />
                  </div>
                  <h3 className="gradient-text">Join Our Community</h3>
                  <p className="text-muted">Create your account and start your journey</p>
                </motion.div>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <Alert variant="danger" className="border-0 shadow-sm">
                        {error}
                      </Alert>
                    </motion.div>
                  )}
                  
                  {success && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <Alert variant="success" className="border-0 shadow-sm">
                        <FaCheckCircle className="me-2" />
                        {success}
                      </Alert>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        <FaUser className="me-2" />
                        Full Name
                      </Form.Label>
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Form.Control
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className="form-control-custom"
                          placeholder="Enter your full name"
                        />
                      </motion.div>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        <FaEnvelope className="me-2" />
                        Email Address
                      </Form.Label>
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Form.Control
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className="form-control-custom"
                          placeholder="your@email.com"
                        />
                      </motion.div>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        <FaLock className="me-2" />
                        Password
                      </Form.Label>
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Form.Control
                          type="password"
                          name="password"
                          value={form.password}
                          onChange={handleChange}
                          required
                          className="form-control-custom"
                          placeholder="Create a strong password"
                        />
                      </motion.div>
                      
                      {form.password && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-2"
                        >
                          <div className="password-strength">
                            <div className="strength-bar">
                              <motion.div 
                                className="strength-fill"
                                style={{
                                  width: `${passwordStrength}%`,
                                  backgroundColor: 
                                    passwordStrength < 50 ? "#ff4444" :
                                    passwordStrength < 75 ? "#ffbb33" : "#00C851"
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${passwordStrength}%` }}
                                transition={{ duration: 0.3 }}
                              />
                            </div>
                            <small className="text-muted">
                              {passwordStrength < 50 ? "Weak" :
                               passwordStrength < 75 ? "Medium" : "Strong"} password
                            </small>
                          </div>
                        </motion.div>
                      )}
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        <FaLock className="me-2" />
                        Confirm Password
                      </Form.Label>
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Form.Control
                          type="password"
                          name="password_confirmation"
                          value={form.password_confirmation}
                          onChange={handleChange}
                          required
                          className="form-control-custom"
                          placeholder="Confirm your password"
                        />
                      </motion.div>
                      
                      {form.password_confirmation && form.password === form.password_confirmation && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="mt-2"
                        >
                          <small className="text-success">
                            <FaCheckCircle className="me-1" />
                            Passwords match
                          </small>
                        </motion.div>
                      )}
                    </Form.Group>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        type="submit" 
                        variant="primary" 
                        className="w-100 gradient-btn"
                        disabled={loading}
                        size="lg"
                      >
                        {loading ? (
                          <div className="spinner-container">
                            <div className="spinner"></div>
                            <span className="ms-2">Creating Account...</span>
                          </div>
                        ) : (
                          <>
                            <FaUserPlus className="me-2" />
                            Sign Up Free
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </Form>

                  <motion.div 
                    className="mt-4 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <p className="mb-0">
                      Already have an account?{" "}
                      <motion.a 
                        href="/login"
                        className="login-link"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Sign In
                      </motion.a>
                    </p>
                  </motion.div>
                </motion.div>
              </Card>
            </motion.div>

            <motion.div 
              className="text-center mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <small className="text-muted">
                By signing up, you agree to our Terms & Conditions and Privacy Policy
              </small>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
}