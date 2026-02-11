import React, { useState, useEffect } from "react";
import "../css/profile.css";
import {
  Card,
  Button,
  Form,
  Container,
  Row,
  Col,
  Image,
  ListGroup,
  Badge,
  Table,
  Modal,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaUserEdit,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaSave,
  FaPlusCircle,
  FaUser,
  FaCreditCard,
  FaHeartbeat,
  FaComments,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaUserCircle,
  FaClinicMedical,
  FaBriefcaseMedical,
  FaFileMedical,
  FaAmbulance,
  FaSignOutAlt,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Navigation from '../Components/Navigation';
import Footer from '../Components/footer'; // Import the Footer component

// PaymentPage component
function PaymentPage({ payments, handlePayNow, onBack }) {
  return (
    
    <Card className="shadow-sm border-0 rounded-4 mb-4">
      <Card.Body>
        <h3 className="mb-4 fw-bold">Make a Payment</h3>
        <div className="table-responsive mb-4">
          <Table hover>
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Pay</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.date}</td>
                  <td>${payment.amount.toFixed(2)}</td>
                  <td>
                    <Badge
                      bg={payment.status === "Paid" ? "success" : "warning"}
                    >
                      {payment.status}
                    </Badge>
                  </td>
                  <td>
                    {payment.status === "Unpaid" ? (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handlePayNow(payment.id)}
                      >
                        Pay Now
                      </Button>
                    ) : (
                      <span className="text-success">Paid</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
        <Button variant="secondary" onClick={onBack}>
          Back to Payments
        </Button>
      </Card.Body>
    </Card>
  );
}

export default function UserProfile() {
  const [editMode, setEditMode] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showPaymentPage, setShowPaymentPage] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showServiceDetailsModal, setShowServiceDetailsModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [errors, setErrors] = useState({}); // Added missing errors state
  
  const [serviceForm, setServiceForm] = useState({
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  // Check authentication
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const isLoggedIn = !!currentUser;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [user, setUser] = useState({
    username: currentUser?.username || "user",
    fullName: currentUser?.name || currentUser?.fullName || "user",
    email: currentUser?.email || "john@example.com",
    phone: currentUser?.phone || "123-456-7890",
    address: currentUser?.address || "123 Main St, Cityville",
    avatar: currentUser?.avatar || "https://ui-avatars.com/api/?name=John+Doe&background=007bff&color=fff&size=128",
  });

  const [formData, setFormData] = useState(user);
  const [healthData, setHealthData] = useState([
    { date: "2025-01", weight: 70, bp: 120 },
    { date: "2025-02", weight: 69.5, bp: 119 },
    { date: "2025-03", weight: 69, bp: 117 },
    { date: "2025-04", weight: 68.5, bp: 116 },
    { date: "2025-05", weight: 68, bp: 115 },
  ]);
  const [newHealth, setNewHealth] = useState({ date: "", weight: "", bp: "" });
  const [newAppointment, setNewAppointment] = useState({
    doctorName: "",
    appointmentDate: "",
    reason: "",
  });

  const [payments, setPayments] = useState([
    { id: 1, date: "2025-04-10", amount: 50.0, status: "Paid" },
    { id: 2, date: "2025-05-10", amount: 75.0, status: "Unpaid" },
    { id: 3, date: "2025-06-10", amount: 100.0, status: "Unpaid" },
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: "John Doe",
      doctorName: "Dr. Smith",
      appointmentDate: "2025-06-01",
      status: "Scheduled",
      reason: "Annual Checkup",
    },
    {
      id: 2,
      patientName: "Jane Roe",
      doctorName: "Dr. Jane",
      appointmentDate: "2025-06-15",
      status: "Completed",
      reason: "Follow-up",
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Dr. Smith",
      message: "Your test results look good. Let me know if you have questions.",
      date: "2025-05-20",
    },
    {
      id: 2,
      sender: "Dr. Jane",
      message: "Don't forget about your appointment next week.",
      date: "2025-05-25",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const [serviceRequests, setServiceRequests] = useState([
    {
      id: 1,
      serviceType: "Ambulance",
      preferredDate: "2025-07-10",
      preferredTime: "09:30",
      requestDate: "2025-06-25T14:30:00",
      status: "Confirmed",
      notes: "Need transport for post-surgery follow-up",
      details: {
        pickupLocation: "123 Main St",
        emergencyType: "Non-emergency",
        patientCondition: "Stable"
      }
    },
    {
      id: 2,
      serviceType: "Home Care",
      preferredDate: "2025-07-15",
      preferredTime: "10:00",
      requestDate: "2025-06-26T11:45:00",
      status: "Pending",
      notes: "Weekly checkup for elderly patient",
      details: {
        service: "Elderly Care",
        frequency: "Weekly",
        duration: "2 hours"
      }
    },
    {
      id: 3,
      serviceType: "Diagnostic Imaging",
      preferredDate: "2025-07-20",
      preferredTime: "14:30",
      requestDate: "2025-06-27T09:15:00",
      status: "Scheduled",
      notes: "MRI scan for lower back pain",
      details: {
        scanType: "MRI",
        bodyPart: "Lower back",
        preparation: "No fasting required"
      }
    }
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors && errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSave = () => {
    setUser(formData);
    setEditMode(false);
  };

  const handleHealthInputChange = (e) => {
    const { name, value } = e.target;
    setNewHealth((prev) => ({ ...prev, [name]: value }));
  };

  const addHealthData = () => {
    if (newHealth.date && newHealth.weight && newHealth.bp) {
      setHealthData((prev) => [
        ...prev,
        {
          ...newHealth,
          weight: parseFloat(newHealth.weight),
          bp: parseInt(newHealth.bp),
        },
      ]);
      setNewHealth({ date: "", weight: "", bp: "" });
      setShowHealthModal(false);
    }
  };

  const handlePayNow = (id) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Paid" } : p))
    );
  };

  const handleAppointmentInputChange = (e) => {
    const { name, value } = e.target;
    setNewAppointment((prev) => ({ ...prev, [name]: value }));
  };

  const addAppointment = () => {
    if (newAppointment.doctorName && newAppointment.appointmentDate) {
      setAppointments((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          patientName: user.fullName,
          doctorName: newAppointment.doctorName,
          appointmentDate: newAppointment.appointmentDate,
          status: "Scheduled",
          reason: newAppointment.reason || "General Checkup",
        },
      ]);
      setNewAppointment({ doctorName: "", appointmentDate: "", reason: "" });
      setShowAppointmentModal(false);
    }
  };

  const cancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "Cancelled" } : a
      )
    );
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "You",
          message: newMessage,
          date: new Date().toISOString().split("T")[0],
        },
      ]);
      setNewMessage("");
    }
  };

  const handleServiceInputChange = (e) => {
    const { name, value } = e.target;
    setServiceForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitServiceRequest = () => {
    if (serviceForm.serviceType && serviceForm.preferredDate && serviceForm.preferredTime) {
      const newRequest = {
        ...serviceForm,
        id: Date.now(),
        status: "Pending",
        requestDate: new Date().toISOString(),
        details: {}
      };

      switch(serviceForm.serviceType) {
        case "Ambulance":
          newRequest.details = {
            pickupLocation: "",
            emergencyType: "General",
            patientCondition: "Stable"
          };
          break;
        case "Home Care":
          newRequest.details = {
            service: "Elderly Care",
            frequency: "Once",
            duration: "1 hour"
          };
          break;
        case "Diagnostic Imaging":
          newRequest.details = {
            scanType: "X-Ray",
            bodyPart: "",
            preparation: "None"
          };
          break;
        default:
          newRequest.details = {};
      }

      setServiceRequests((prev) => [...prev, newRequest]);
      setServiceForm({ 
        serviceType: "", 
        preferredDate: "", 
        preferredTime: "",
        notes: "" 
      });
      setShowServiceModal(false);
    }
  };

  const viewServiceDetails = (service) => {
    setSelectedService(service);
    setShowServiceDetailsModal(true);
  };

  const cancelServiceRequest = (id) => {
    setServiceRequests(prev => 
      prev.map(service => 
        service.id === id ? { ...service, status: "Cancelled" } : service
      )
    );
  };

  const renderSection = () => {
    if (showPaymentPage) {
      return (
        <PaymentPage
          payments={payments}
          handlePayNow={handlePayNow}
          onBack={() => setShowPaymentPage(false)}
        />
      );
    }

    switch (activeSection) {
      case "profile":
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0 fw-bold">Profile Information</h5>
                {editMode ? (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleSave}
                    className="d-flex align-items-center"
                  >
                    <FaSave className="me-2" />
                    Save
                  </Button>
                ) : (
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => setEditMode(true)}
                    className="d-flex align-items-center"
                  >
                    <FaUserEdit className="me-2" />
                    Edit
                  </Button>
                )}
              </div>

              <Row>
                <Col md={4} className="text-center mb-4 mb-md-0">
                  <Image
                    src={user.avatar}
                    roundedCircle
                    width={120}
                    height={120}
                    className="mb-3 shadow avatar-img"
                  />
                  {editMode && (
                    <Form.Group controlId="formAvatar" className="mb-3">
                      <Form.Label>Avatar URL</Form.Label>
                      <Form.Control
                        type="text"
                        name="avatar"
                        value={formData.avatar}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  )}
                </Col>
                <Col md={8}>
                  {editMode ? (
                    <Form>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formUsername">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                              type="text"
                              name="username"
                              value={formData.username}
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formFullName">
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formEmail">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formPhone">
                            <Form.Label>Phone</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Form.Group controlId="formAddress" className="mb-3">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={2}
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Form>
                  ) : (
                    <div className="profile-details">
                      <div className="d-flex align-items-center mb-3">
                        <FaUserCircle className="me-3 text-primary" size={20} />
                        <div>
                          <small className="text-muted">Username</small>
                          <h6 className="mb-0">{user.username}</h6>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <FaUser className="me-3 text-primary" size={20} />
                        <div>
                          <small className="text-muted">Full Name</small>
                          <h6 className="mb-0">{user.fullName}</h6>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <FaEnvelope className="me-3 text-primary" size={20} />
                        <div>
                          <small className="text-muted">Email</small>
                          <h6 className="mb-0">{user.email}</h6>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <FaPhone className="me-3 text-primary" size={20} />
                        <div>
                          <small className="text-muted">Phone</small>
                          <h6 className="mb-0">{user.phone}</h6>
                        </div>
                      </div>
                      <div className="d-flex align-items-center">
                        <FaMapMarkerAlt className="me-3 text-primary" size={20} />
                        <div>
                          <small className="text-muted">Address</small>
                          <h6 className="mb-0">{user.address}</h6>
                        </div>
                      </div>
                    </div>
                  )}
                </Col>
              </Row>
            </Card.Body>
          </Card>
        );

      case "health":
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0 fw-bold">Health Records</h5>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowHealthModal(true)}
                  className="d-flex align-items-center"
                >
                  <FaPlusCircle className="me-2" />
                  Add Record
                </Button>
              </div>

              <div className="chart-container mb-4">
                <h6 className="mb-3 fw-bold">Weight & Blood Pressure Trend</h6>
                <div style={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={healthData}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="weight"
                        stackId="1"
                        stroke="#8884d8"
                        fill="#8884d8"
                        name="Weight (kg)"
                      />
                      <Area
                        type="monotone"
                        dataKey="bp"
                        stackId="2"
                        stroke="#82ca9d"
                        fill="#82ca9d"
                        name="Blood Pressure"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="table-responsive">
                <Table hover>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Weight (kg)</th>
                      <th>Blood Pressure</th>
                    </tr>
                  </thead>
                  <tbody>
                    {healthData.map((data, index) => (
                      <tr key={index}>
                        <td>{data.date}</td>
                        <td>{data.weight}</td>
                        <td>{data.bp}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        );

      case "payment":
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0 fw-bold">Payment History</h5>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowPaymentPage(true)}
                  className="d-flex align-items-center"
                >
                  <FaMoneyBillWave className="me-2" />
                  Make Payment
                </Button>
              </div>

              <div className="table-responsive">
                <Table hover>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id}>
                        <td>{payment.date}</td>
                        <td>${payment.amount.toFixed(2)}</td>
                        <td>
                          <Badge
                            bg={payment.status === "Paid" ? "success" : "warning"}
                          >
                            {payment.status}
                          </Badge>
                        </td>
                        <td>
                          {payment.status === "Unpaid" && (
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => setShowPaymentPage(true)}
                            >
                              Pay Now
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        );

      case "chat":
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <h5 className="mb-4 fw-bold">Messages</h5>
              
              <div className="chat-container mb-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`message ${
                      msg.sender === "You" ? "sent" : "received"
                    }`}
                  >
                    <div className="message-header">
                      <strong>{msg.sender}</strong>
                      <span className="ms-2 text-muted">{msg.date}</span>
                    </div>
                    <div className="message-content">{msg.message}</div>
                  </div>
                ))}
              </div>

              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Type your message here..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
              </Form.Group>
              <Button variant="primary" onClick={sendMessage}>
                Send Message
              </Button>
            </Card.Body>
          </Card>
        );

      case "appointments":
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0 fw-bold">Appointments</h5>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    if (!isLoggedIn) {
                      window.location.href = "/login";
                    } else {
                      setShowAppointmentModal(true);
                    }
                  }}
                  className="d-flex align-items-center"
                >
                  <FaPlusCircle className="me-2" />
                  New Appointment
                </Button>
              </div>

              <div className="table-responsive">
                <Table hover>
                  <thead>
                    <tr>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment) => (
                      <tr key={appointment.id}>
                        <td>{appointment.doctorName}</td>
                        <td>{appointment.appointmentDate}</td>
                        <td>{appointment.reason}</td>
                        <td>
                          <Badge
                            bg={
                              appointment.status === "Scheduled"
                                ? "info"
                                : appointment.status === "Completed"
                                ? "success"
                                : "secondary"
                            }
                          >
                            {appointment.status}
                          </Badge>
                        </td>
                        <td>
                          {appointment.status === "Scheduled" && (
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => cancelAppointment(appointment.id)}
                            >
                              Cancel
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        );

      case "service":
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0 fw-bold">Service Requests</h5>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowServiceModal(true)}
                  className="d-flex align-items-center"
                >
                  <FaPlusCircle className="me-2" />
                  Request Service
                </Button>
              </div>

              {serviceRequests.length === 0 ? (
                <div className="text-center py-4">
                  <p>No service requests yet.</p>
                  <Button 
                    variant="primary" 
                    onClick={() => setShowServiceModal(true)}
                  >
                    Request a Service
                  </Button>
                </div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="service-requests-table">
                    <thead>
                      <tr>
                        <th>Service Type</th>
                        <th>Requested Date</th>
                        <th>Scheduled For</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {serviceRequests.map((request) => (
                        <tr key={request.id}>
                          <td>
                            {request.serviceType === "Ambulance" && <FaAmbulance className="me-2 text-danger" />}
                            {request.serviceType === "Home Care" && <FaHeartbeat className="me-2 text-primary" />}
                            {request.serviceType === "Diagnostic Imaging" && <FaFileMedical className="me-2 text-info" />}
                            {request.serviceType}
                          </td>
                          <td>{new Date(request.requestDate).toLocaleDateString()}</td>
                          <td>
                            {request.preferredDate} at {request.preferredTime}
                          </td>
                          <td>
                            <Badge 
                              bg={
                                request.status === "Completed" 
                                  ? "success" 
                                  : request.status === "Cancelled" 
                                  ? "secondary" 
                                  : request.status === "Confirmed"
                                  ? "primary"
                                  : "warning"
                              }
                              className="status-badge"
                            >
                              {request.status}
                            </Badge>
                          </td>
                          <td>
                            <Button 
                              variant="outline-primary" 
                              size="sm"
                              onClick={() => viewServiceDetails(request)}
                              className="me-2"
                            >
                              View
                            </Button>
                            {request.status === "Pending" && (
                              <Button 
                                variant="outline-danger" 
                                size="sm"
                                onClick={() => cancelServiceRequest(request.id)}
                              >
                                Cancel
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        );

      default:
        return (
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body>
              <h5 className="mb-0 fw-bold">Welcome, {user.fullName}</h5>
              <p className="text-muted">Select a section from the sidebar</p>
            </Card.Body>
          </Card>
        );
    }
  };

  return (
    <>
      {/* Navigation Component */}
      <Navigation />

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <img
          src="https://img.icons8.com/color/96/000000/whatsapp--v1.png"
          alt="WhatsApp Chat"
          className="whatsapp-icon"
        />
      </a>

      <Container fluid className="profile-container">
        <Row>
          <Col md={3} className="mb-4">
            <Card className="shadow-sm border-0 rounded-4 sidebar-card">
              <Card.Body className="p-3">
                <div className="text-center mb-4">
                  <Image
                    src={user.avatar}
                    roundedCircle
                    width={80}
                    height={80}
                    className="mb-3 shadow avatar-sidebar"
                  />
                  <h6 className="fw-bold">{user.fullName}</h6>
                  <small className="text-muted">Patient</small>
                </div>
                <ListGroup variant="flush" className="sidebar-menu">
                  <ListGroup.Item
                    action
                    active={activeSection === "profile"}
                    onClick={() => { setActiveSection("profile"); setShowPaymentPage(false); }}
                    className="d-flex align-items-center rounded-3 mb-2"
                  >
                    <FaUser className="me-3" />
                    <span>Profile</span>
                  </ListGroup.Item>
                  <ListGroup.Item
                    action
                    active={activeSection === "health"}
                    onClick={() => { setActiveSection("health"); setShowPaymentPage(false); }}
                    className="d-flex align-items-center rounded-3 mb-2"
                  >
                    <FaHeartbeat className="me-3" />
                    <span>Health</span>
                  </ListGroup.Item>
                  <ListGroup.Item
                    action
                    active={activeSection === "payment"}
                    onClick={() => { setActiveSection("payment"); setShowPaymentPage(false); }}
                    className="d-flex align-items-center rounded-3 mb-2"
                  >
                    <FaCreditCard className="me-3" />
                    <span>Payments</span>
                  </ListGroup.Item>
                  <ListGroup.Item
                    action
                    active={activeSection === "chat"}
                    onClick={() => { setActiveSection("chat"); setShowPaymentPage(false); }}
                    className="d-flex align-items-center rounded-3 mb-2"
                  >
                    <FaComments className="me-3" />
                    <span>Chat</span>
                  </ListGroup.Item>
                  <ListGroup.Item
                    action
                    active={activeSection === "appointments"}
                    onClick={() => { setActiveSection("appointments"); setShowPaymentPage(false); }}
                    className="d-flex align-items-center rounded-3 mb-2"
                  >
                    <FaCalendarAlt className="me-3" />
                    <span>Appointments</span>
                  </ListGroup.Item>
                  <ListGroup.Item
                    action
                    active={activeSection === "service"}
                    onClick={() => { setActiveSection("service"); setShowPaymentPage(false); }}
                    className="d-flex align-items-center rounded-3"
                  >
                    <FaBriefcaseMedical className="me-3" />
                    <span>Services</span>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>
          <Col md={9}>{renderSection()}</Col>
        </Row>
      </Container>

      {/* Health Data Modal */}
      <Modal show={showHealthModal} onHide={() => setShowHealthModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Health Data</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="month"
                name="date"
                value={newHealth.date}
                onChange={handleHealthInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Weight (kg)</Form.Label>
              <Form.Control
                type="number"
                name="weight"
                value={newHealth.weight}
                onChange={handleHealthInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Blood Pressure</Form.Label>
              <Form.Control
                type="number"
                name="bp"
                value={newHealth.bp}
                onChange={handleHealthInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowHealthModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={addHealthData}>
            Save Data
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Appointment Modal */}
      <Modal show={showAppointmentModal} onHide={() => setShowAppointmentModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>New Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Doctor Name</Form.Label>
              <Form.Control
                type="text"
                name="doctorName"
                value={newAppointment.doctorName}
                onChange={handleAppointmentInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Appointment Date</Form.Label>
              <Form.Control
                type="datetime-local"
                name="appointmentDate"
                value={newAppointment.appointmentDate}
                onChange={handleAppointmentInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Reason</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="reason"
                value={newAppointment.reason}
                onChange={handleAppointmentInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAppointmentModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={addAppointment}>
            Book Appointment
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Service Request Modal */}
      <Modal show={showServiceModal} onHide={() => setShowServiceModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Request Service</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Service Type *</Form.Label>
              <Form.Select
                name="serviceType"
                value={serviceForm.serviceType}
                onChange={handleServiceInputChange}
                required
              >
                <option value="">Select a service</option>
                <option value="Ambulance">Ambulance</option>
                <option value="Home Care">Home Care</option>
                <option value="Diagnostic Imaging">Diagnostic Imaging</option>
                <option value="Preventive Care">Preventive Care</option>
                <option value="Surgical Services">Surgical Services</option>
                <option value="Expert Consultation">Expert Consultation</option>
              </Form.Select>
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Preferred Date *</Form.Label>
              <Form.Control
                type="date"
                name="preferredDate"
                value={serviceForm.preferredDate}
                onChange={handleServiceInputChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Preferred Time *</Form.Label>
              <Form.Control
                type="time"
                name="preferredTime"
                value={serviceForm.preferredTime}
                onChange={handleServiceInputChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Additional Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={serviceForm.notes}
                onChange={handleServiceInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowServiceModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submitServiceRequest}>
            Submit Request
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Service Details Modal */}
      <Modal show={showServiceDetailsModal} onHide={() => setShowServiceDetailsModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Service Request Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedService && (
            <div>
              <div className="row mb-4">
                <div className="col-md-6">
                  <h5 className="fw-bold">Service Information</h5>
                  <div className="mb-3">
                    <p className="mb-1 text-muted">Service Type</p>
                    <p className="fw-bold">
                      {selectedService.serviceType === "Ambulance" && <FaAmbulance className="me-2 text-danger" />}
                      {selectedService.serviceType === "Home Care" && <FaHeartbeat className="me-2 text-primary" />}
                      {selectedService.serviceType === "Diagnostic Imaging" && <FaFileMedical className="me-2 text-info" />}
                      {selectedService.serviceType}
                    </p>
                  </div>
                  <div className="mb-3">
                    <p className="mb-1 text-muted">Request Date</p>
                    <p className="fw-bold">{new Date(selectedService.requestDate).toLocaleString()}</p>
                  </div>
                  <div className="mb-3">
                    <p className="mb-1 text-muted">Scheduled Date & Time</p>
                    <p className="fw-bold">{selectedService.preferredDate} at {selectedService.preferredTime}</p>
                  </div>
                  <div className="mb-3">
                    <p className="mb-1 text-muted">Status</p>
                    <p>
                      <Badge 
                        bg={
                          selectedService.status === "Completed" 
                            ? "success" 
                            : selectedService.status === "Cancelled" 
                            ? "secondary" 
                            : selectedService.status === "Confirmed"
                            ? "primary"
                            : "warning"
                        }
                      >
                        {selectedService.status}
                      </Badge>
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <h5 className="fw-bold">Service Details</h5>
                  {selectedService.serviceType === "Ambulance" && (
                    <>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Pickup Location</p>
                        <p className="fw-bold">{selectedService.details.pickupLocation || "Not specified"}</p>
                      </div>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Emergency Type</p>
                        <p className="fw-bold">{selectedService.details.emergencyType}</p>
                      </div>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Patient Condition</p>
                        <p className="fw-bold">{selectedService.details.patientCondition}</p>
                      </div>
                    </>
                  )}
                  {selectedService.serviceType === "Home Care" && (
                    <>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Service Type</p>
                        <p className="fw-bold">{selectedService.details.service}</p>
                      </div>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Frequency</p>
                        <p className="fw-bold">{selectedService.details.frequency}</p>
                      </div>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Duration</p>
                        <p className="fw-bold">{selectedService.details.duration}</p>
                      </div>
                    </>
                  )}
                  {selectedService.serviceType === "Diagnostic Imaging" && (
                    <>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Scan Type</p>
                        <p className="fw-bold">{selectedService.details.scanType}</p>
                      </div>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Body Part</p>
                        <p className="fw-bold">{selectedService.details.bodyPart || "Not specified"}</p>
                      </div>
                      <div className="mb-3">
                        <p className="mb-1 text-muted">Preparation Required</p>
                        <p className="fw-bold">{selectedService.details.preparation}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
              
              <div className="mb-3">
                <p className="mb-1 text-muted">Additional Notes</p>
                <p className="fw-bold">{selectedService.notes || "No additional notes provided"}</p>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowServiceDetailsModal(false)}>
            Close
          </Button>
          {selectedService?.status === "Pending" && (
            <Button 
              variant="danger" 
              onClick={() => {
                cancelServiceRequest(selectedService.id);
                setShowServiceDetailsModal(false);
              }}
            >
              Cancel Request
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      {/* Footer - Now imported as separate component */}
      <Footer />

      {/* Include all your existing styles here */}
      <style>{`
        .profile-container {
          min-height: calc(100vh - 72px);
          padding: 2rem;
        }
        @media (max-width: 768px) {
          .profile-container {
            padding: 1rem;
          }
        }
        .sidebar-card {
          height: 100%;
          background-color: #f8f9fa;
        }
        .avatar-img {
          object-fit: cover;
          border: 3px solid #e9ecef;
        }
        .avatar-sidebar {
          object-fit: cover;
          border: 3px solid #e9ecef;
        }
        .sidebar-menu .list-group-item {
          border: none;
          padding: 0.75rem 1rem;
          background-color: transparent;
          transition: all 0.3s ease;
        }
        .sidebar-menu .list-group-item.active {
          background-color: #e9ecef;
          color: #232f66;
          font-weight: 600;
        }
        .sidebar-menu .list-group-item:not(.active):hover {
          background-color: #e9ecef;
        }
        .stats-card {
          background-color: #f8f9fa;
        }
        .stats-card .stat-item {
          display: flex;
          align-items: center;
          padding: 0.75rem 0;
          border-bottom: 1px solid #eee;
        }
        .stats-card .stat-item:last-child {
          border-bottom: none;
        }
        .stats-card .stat-icon {
          font-size: 1.5rem;
          margin-right: 1rem;
          flex-shrink: 0;
        }
        .chart-container {
          background-color: #fff;
          padding: 1rem;
          border-radius: 0.5rem;
          box-shadow: 0 0 15px rgba(0, 0, 0, 0.05);
        }
        .chat-container {
          max-height: 400px;
          overflow-y: auto;
          padding: 1rem;
          background-color: #f8f9fa;
          border-radius: 0.5rem;
        }
        .message {
          margin-bottom: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          max-width: 80%;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        .message.sent {
          background-color: #e3f2fd;
          margin-left: auto;
        }
        .message.received {
          background-color: #f5f5f5;
          margin-right: auto;
        }
        .message-header {
          display: flex;
          align-items: center;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }
        .message-content {
          word-wrap: break-word;
        }
        .profile-details > div {
          padding: 0.75rem;
          border-radius: 0.5rem;
          transition: all 0.3s ease;
        }
        .profile-details > div:hover {
          background-color: #f8f9fa;
        }
        .footer {
          background: linear-gradient(135deg, #232f66 0%, #232f66 100%);
        }
        .footer-text {
          color: rgba(255, 255, 255, 0.7);
        }
        .footer-link {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: white;
          text-decoration: none;
        }
        .footer-divider {
          background-color: rgba(255, 255, 255, 0.1);
        }
        .login-btn, .signup-btn {
          min-width: 100px;
        }
        @media (max-width: 768px) {
          .sidebar-card, .stats-card {
            margin-bottom: 1rem;
          }
          .message {
            max-width: 90%;
          }
        }
        
        .whatsapp-float {
          position: fixed;
          width: 60px;
          height: 60px;
          bottom: 40px;
          right: 40px;
          background-color: #25d366;
          color: #FFF;
          border-radius: 50px;
          text-align: center;
          font-size: 30px;
          box-shadow: 2px 2px 3px #999;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .whatsapp-float:hover {
          background-color: #128C7E;
          transform: scale(1.1);
        }

        .whatsapp-icon {
          width: 40px;
          height: 40px;
        }

        @media (max-width: 768px) {
          .whatsapp-float {
            width: 50px;
            height: 50px;
            bottom: 20px;
            right: 20px;
          }
          
          .whatsapp-icon {
            width: 30px;
            height: 30px;
          }
        }
      `}</style>
    </>
  );
}