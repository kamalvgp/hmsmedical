import React, { useState, useEffect } from "react";
import { 
  Form, 
  Button, 
  Alert, 
  Card, 
  Container, 
  Row, 
  Col, 
  Spinner,
  InputGroup
} from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import { FaGoogle, FaStethoscope, FaUserMd, FaHeartbeat, FaShieldAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import styled, { keyframes, css } from "styled-components";
import axios from "axios";

// Styled Components
const LoginContainer = styled(motion.div)`
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  position: relative;
  overflow: hidden;
  min-height: 100vh;
`;

const ParticlesWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
`;

const Particle = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
  z-index: 0;
  background: linear-gradient(135deg, #4dabf7, #228be6);
`;

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(10deg); }
`;

const GradientHeader = styled(motion.div)`
  background: linear-gradient(90deg, 
    #228be6 0%, 
    #4dabf7 25%, 
    #339af0 50%, 
    #4dabf7 75%, 
    #228be6 100%);
  background-size: 200% 100%;
  position: relative;
  overflow: hidden;
  padding: 1.5rem;
`;

const FloatingIcons = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
`;

const FloatingIcon = styled(FaShieldAlt)`
  position: absolute;
  font-size: 24px;
  opacity: 0.1;
  color: white;
  
  &:nth-child(1) {
    top: 20%;
    left: 10%;
    animation: ${floatAnimation} 20s infinite ease-in-out;
  }
  
  &:nth-child(2) {
    top: 60%;
    right: 15%;
    animation: ${floatAnimation} 25s infinite ease-in-out reverse;
  }
  
  &:nth-child(3) {
    bottom: 30%;
    left: 20%;
    animation: ${floatAnimation} 30s infinite ease-in-out;
  }
`;

const GlassCard = styled(Card)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1;
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.1),
    0 2px 15px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
`;

const rippleAnimation = keyframes`
  0% {
    transform: scale(0, 0);
    opacity: 0.5;
  }
  20% {
    transform: scale(25, 25);
    opacity: 0.3;
  }
  100% {
    opacity: 0;
    transform: scale(40, 40);
  }
`;

const LoginButton = styled(Button)`
  background: linear-gradient(135deg, #228be6, #339af0);
  border: none;
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(34, 139, 230, 0.3);
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 5px;
    height: 5px;
    background: rgba(255, 255, 255, 0.5);
    opacity: 0;
    border-radius: 100%;
    transform: scale(1, 1) translate(-50%);
    transform-origin: 50% 50%;
  }
  
  &:focus:not(:active)::after {
    animation: ${rippleAnimation} 1s ease-out;
  }
`;

const InputGroupCustom = styled(InputGroup)`
  transition: all 0.3s ease;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  
  &:focus-within {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(34, 139, 230, 0.2);
  }
`;

const InputIcon = styled(InputGroup.Text)`
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border: none;
  border-right: 1px solid #dee2e6;
  padding: 12px 15px;
`;

const InputField = styled(Form.Control)`
  border: none;
  border-left: none;
  padding: 12px 15px;
  background: #fff;
  transition: all 0.3s ease;
  
  &:focus {
    box-shadow: none;
    background: #f8f9fa;
  }
`;

const EyeButton = styled(Button)`
  border: none;
  background: #fff;
  padding: 12px 15px;
  transition: all 0.3s ease;
  
  &:hover {
    background: #f8f9fa;
  }
`;

const GoogleButton = styled(Button)`
  border-radius: 12px;
  transition: all 0.3s ease;
  border-width: 2px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(220, 53, 69, 0.2);
  }
`;

const ForgotPasswordLink = styled(Link)`
  color: #228be6;
  position: relative;
  text-decoration: none;
  font-weight: 600;
  
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -2px;
    left: 0;
    background-color: #228be6;
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const SignupLink = styled(Link)`
  color: #228be6;
  font-weight: bold;
  text-decoration: none;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    bottom: -2px;
    left: 0;
    background: linear-gradient(90deg, #228be6, #4dabf7);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.3s ease;
  }
  
  &:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
`;

const shakeAnimation = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
`;

const AlertShake = styled(Alert)`
  animation: ${shakeAnimation} 0.5s ease-in-out;
  border: none;
  border-radius: 12px;
`;

const DemoDivider = styled.hr`
  border: none;
  height: 1px;
  background: linear-gradient(90deg, 
    transparent, 
    #dee2e6, 
    transparent);
`;

const DemoLabel = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  padding: 0 15px;
  color: #6c757d;
  font-weight: 500;
  font-size: 0.9rem;
`;

const demoButtonHover = css`
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(255, 255, 255, 0.3), 
      transparent);
    transition: all 0.6s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const DemoButton = styled(Button)`
  border-radius: 10px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  ${demoButtonHover}
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const SupportLink = styled.a`
  color: #495057;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    color: #228be6;
  }
`;

const pulseAnimation = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const LoadingText = styled.span`
  animation: ${pulseAnimation} 1.5s infinite;
`;

const CheckboxLabel = styled.span`
  cursor: pointer;
  &:hover {
    transform: scale(1.05);
  }
`;

// Main Component
export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [particles, setParticles] = useState([]);
  const navigate = useNavigate();

  // Particle animation for background
  useEffect(() => {
    const createParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1,
          duration: Math.random() * 10 + 10,
          delay: Math.random() * 5
        });
      }
      setParticles(newParticles);
    };
    createParticles();
  }, []);

  // Initialize demo users
  useEffect(() => {
    if (!localStorage.getItem("users")) {
      const demoUsers = [
        {
          email: "admin@example.com",
          password: "adminpass",
          role: "admin",
          name: "Admin User"
        },
        {
          email: "user@example.com",
          password: "userpass",
          role: "user",
          name: "Regular User"
        },
      ];
      localStorage.setItem("users", JSON.stringify(demoUsers));
    }

    const rememberedEmail = localStorage.getItem("rememberedEmail");
    if (rememberedEmail) {
      setForm(prev => ({ ...prev, email: rememberedEmail }));
      setRememberMe(true);
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const matchedUser = users.find(
        user => user.email === form.email && user.password === form.password
      );

      if (matchedUser) {
        if (rememberMe) {
          localStorage.setItem("rememberedEmail", form.email);
        } else {
          localStorage.removeItem("rememberedEmail");
        }

        localStorage.setItem("currentUser", JSON.stringify({
          email: matchedUser.email,
          role: matchedUser.role,
          name: matchedUser.name
        }));

        setSuccessMessage(`Welcome back, ${matchedUser.name || matchedUser.email}!`);
        
        setTimeout(() => {
          navigate(matchedUser.role === "admin" ? "/adminhome" : "/");
        }, 1500);
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An error occurred during login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleDemoLogin = (role) => {
    const demoUsers = {
      admin: { 
        email: "admin@example.com", 
        password: "adminpass", 
        role: "admin", 
        name: "Admin User" 
      },
      user: { 
        email: "user@example.com", 
        password: "userpass", 
        role: "user", 
        name: "Regular User" 
      }
    };
    
    const user = demoUsers[role];
    setForm({ email: user.email, password: user.password });
    setRememberMe(true);

    setTimeout(() => {
      localStorage.setItem("currentUser", JSON.stringify({
        email: user.email,
        role: user.role,
        name: user.name
      }));
      
      setSuccessMessage(`Logged in as demo ${role}. Redirecting...`);
      
      setTimeout(() => {
        navigate(user.role === "admin" ? "/adminhome" : "/");
      }, 1000);
    }, 300);
  };

  const handleGoogleLogin = () => {
    alert("Google login would be implemented here");
  };

  return (
    <LoginContainer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background particles */}
      <ParticlesWrapper>
        {particles.map(particle => (
          <Particle
            key={particle.id}
            initial={{ 
              x: `${particle.x}vw`, 
              y: `${particle.y}vh`,
              opacity: 0
            }}
            animate={{ 
              y: [`${particle.y}vh`, `${particle.y - 20}vh`, `${particle.y}vh`],
              opacity: [0, 0.3, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`
            }}
          />
        ))}
      </ParticlesWrapper>

      <Container className="d-flex align-items-center justify-content-center min-vh-100">
        <Row className="w-100 justify-content-center">
          <Col md={10} lg={8} xl={6}>
            {/* Animated header */}
            <motion.div 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="text-center mb-4"
            >
              <motion.div 
                className="d-inline-block p-4 rounded-circle bg-primary bg-opacity-10 mb-4"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.div
                  animate={{ 
                    y: [0, -3, 0]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <FaHeartbeat size={50} className="text-primary" />
                </motion.div>
              </motion.div>
              
              <motion.h2 
                className="fw-bold text-dark mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                MedCare <span className="text-primary">Portal</span>
              </motion.h2>
              
              <motion.p 
                className="text-muted mb-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Secure access to your medical dashboard
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            >
              <GlassCard className="border-0 overflow-hidden">
                {/* Gradient header with animation */}
                <GradientHeader
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{ backgroundPosition: "100% 50%" }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity, 
                    repeatType: "reverse",
                    ease: "linear"
                  }}
                >
                  <FloatingIcons>
                    <FloatingIcon as={FaShieldAlt} />
                    <FloatingIcon as={FaStethoscope} />
                    <FloatingIcon as={FaHeartbeat} />
                  </FloatingIcons>
                  
                  <h4 className="mb-1 fw-semibold text-white">
                    <motion.span
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Welcome Back
                    </motion.span>
                  </h4>
                  <p className="mb-0 opacity-85">Sign in to continue to your account</p>
                </GradientHeader>

                <Card.Body className="p-4 p-md-5">
                  <AnimatePresence mode="wait">
                    {error && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <AlertShake 
                          variant="danger" 
                          className="mb-4"
                          dismissible
                          onClose={() => setError("")}
                        >
                          <div className="d-flex align-items-center">
                            <motion.span 
                              animate={{ rotate: [0, 10, -10, 0] }}
                              transition={{ duration: 0.5 }}
                              className="fs-5 me-2"
                            >
                              ⚠️
                            </motion.span>
                            <span>{error}</span>
                          </div>
                        </AlertShake>
                      </motion.div>
                    )}
                    
                    {successMessage && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <Alert 
                          variant="success" 
                          className="border-0 rounded-3 shadow-sm mb-4"
                        >
                          <div className="d-flex align-items-center">
                            <motion.span 
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.5 }}
                              className="fs-5 me-2"
                            >
                              ✅
                            </motion.span>
                            <span>{successMessage}</span>
                          </div>
                        </Alert>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Form onSubmit={handleSubmit}>
                    {/* Email Input */}
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-dark mb-2">
                          Email Address
                        </Form.Label>
                        <InputGroupCustom>
                          <InputIcon>
                            <span className="text-primary">✉️</span>
                          </InputIcon>
                          <InputField
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="name@example.com"
                            autoFocus
                          />
                        </InputGroupCustom>
                      </Form.Group>
                    </motion.div>

                    {/* Password Input */}
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-dark mb-2">
                          Password
                        </Form.Label>
                        <InputGroupCustom>
                          <InputIcon>
                            <span className="text-primary">🔒</span>
                          </InputIcon>
                          <InputField
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={form.password}
                            onChange={handleChange}
                            required
                            placeholder="Enter your password"
                          />
                          <EyeButton 
                            variant="outline-secondary"
                            onClick={togglePasswordVisibility}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                          >
                            {showPassword ? <EyeSlash /> : <Eye />}
                          </EyeButton>
                        </InputGroupCustom>
                      </Form.Group>
                    </motion.div>

                    {/* Remember Me & Forgot Password */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="d-flex justify-content-between align-items-center mb-4"
                    >
                      <Form.Check
                        type="checkbox"
                        id="rememberMe"
                        label={
                          <CheckboxLabel
                            as={motion.span}
                            whileHover={{ scale: 1.05 }}
                          >
                            Remember me
                          </CheckboxLabel>
                        }
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="text-muted"
                      />
                      <ForgotPasswordLink to="/forgot-password">
                        <motion.span
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          Forgot password?
                        </motion.span>
                      </ForgotPasswordLink>
                    </motion.div>

                    {/* Main Login Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <LoginButton 
                        type="submit" 
                        className="w-100 mb-3 py-3 fw-bold"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <Spinner
                              as="span"
                              animation="border"
                              size="sm"
                              role="status"
                              aria-hidden="true"
                              className="me-2"
                            />
                            <LoadingText>
                              Signing in...
                            </LoadingText>
                          </>
                        ) : (
                          <motion.span
                            whileHover={{ scale: 1.05 }}
                          >
                            Sign In
                          </motion.span>
                        )}
                      </LoginButton>
                    </motion.div>

                    {/* Divider */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="text-center mb-3"
                    >
                      <span className="text-muted">or sign in with</span>
                    </motion.div>

                    {/* Google Login */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <GoogleButton
                        variant="outline-danger"
                        className="w-100 mb-4 py-2 border-2 fw-semibold"
                        disabled={loading}
                        onClick={handleGoogleLogin}
                      >
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                          <FaGoogle className="me-2" />
                        </motion.div>
                        Google
                      </GoogleButton>
                    </motion.div>

                    {/* Sign Up Link */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="text-center mb-4 pt-3 border-top"
                    >
                      <p className="text-muted mb-0">
                        Don't have an account?{" "}
                        <SignupLink to="/signup">
                          <motion.span
                            whileHover={{ scale: 1.1 }}
                            className="d-inline-block"
                          >
                            Sign up now
                          </motion.span>
                        </SignupLink>
                      </p>
                    </motion.div>

                    {/* Demo Accounts */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.9 }}
                      className="position-relative my-4"
                    >
                      <DemoDivider />
                      <DemoLabel>
                        Quick Demo Access
                      </DemoLabel>
                    </motion.div>

                    <div className="text-center mb-3">
                      <p className="text-muted small mb-3">Try these demo accounts for testing:</p>
                    </div>

                    <div className="d-flex justify-content-center gap-3 mb-4">
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <DemoButton 
                          variant="outline-primary" 
                          onClick={() => handleDemoLogin("admin")}
                          disabled={loading}
                          className="px-4"
                        >
                          <FaUserMd className="me-2" />
                          Admin Demo
                        </DemoButton>
                      </motion.div>
                      
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <DemoButton 
                          variant="outline-success" 
                          onClick={() => handleDemoLogin("user")}
                          disabled={loading}
                          className="px-4"
                        >
                          <FaUserMd className="me-2" />
                          User Demo
                        </DemoButton>
                      </motion.div>
                    </div>
                  </Form>

                  {/* Security Note */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-center mt-4 pt-3 border-top"
                  >
                    <small className="text-muted">
                      <motion.span
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="d-inline-block me-1"
                      >
                        🔒
                      </motion.span>
                      Your login information is encrypted and secure
                    </small>
                  </motion.div>
                </Card.Body>
              </GlassCard>
            </motion.div>

            {/* Support Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="text-center mt-4"
            >
              <small className="text-muted">
                Need help?{" "}
                <SupportLink href="/contact">
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="d-inline-block"
                  >
                    Contact Support
                  </motion.span>
                </SupportLink>
              </small>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </LoginContainer>
  );
}