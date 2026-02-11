import React, { useState, useEffect } from "react";
import {
  Card,
  Button,
  Row,
  Col,
  Container,
  Modal,
  Form,
  Table,
  Badge,
  Alert,
  Spinner,
  Tab,
  Tabs,
  InputGroup,
  FormControl,
  Accordion,
  Carousel
} from "react-bootstrap";
import {
  FaUserMd,
  FaPhoneAlt,
  FaStethoscope,
  FaCalendarAlt,
  FaClock,
  FaNotesMedical,
  FaHeartbeat,
  FaBrain,
  FaTooth,
  FaEye,
  FaBone,
  FaStar,
  FaRegStar,
  FaHome,
  FaSignInAlt,
  FaUserPlus,
  FaUserEdit,
  FaBars,
  FaTimes,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaSearch,
  FaFilter,
  FaChevronDown,
  FaChevronUp,
  FaUserCircle,
  FaBriefcaseMedical,
  FaAmbulance,
  FaProcedures,
  FaFileMedical,
  FaClinicMedical,
  FaUser,
  FaSignOutAlt,
  FaHospital,
  FaMedal,
  FaGraduationCap,
  FaLanguage,
  FaGlobeAmericas
} from "react-icons/fa";
import { MdPsychology, MdVerified, MdCancel, MdWork } from "react-icons/md";
import { BsFillAwardFill, BsCalendarCheck, BsHospital } from "react-icons/bs";
import { Link } from "react-router-dom";
import Navigation from './Navigation'; // Import the Navigation component

const DoctorProfiles = () => {
  // State management
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    reason: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [showFilters, setShowFilters] = useState(false);

  // Check authentication
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const isLoggedIn = !!currentUser;

  // Sample data - Expanded with more doctors
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      experience: "12 years",
      rating: 4.8,
      reviews: 124,
      availability: "Mon-Fri, 9am-5pm",
      phone: "(555) 123-4567",
      email: "sarah.johnson@medical.com",
      bio: "Board-certified cardiologist with extensive experience in treating heart conditions and performing diagnostic procedures. Specializes in interventional cardiology and preventive heart care.",
      education: "MD, Harvard Medical School",
      hospital: "City Heart Center",
      languages: ["English", "Spanish"],
      awards: ["Top Cardiologist 2022", "Patient's Choice Award 2021"],
      icon: <FaHeartbeat size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurology",
      experience: "15 years",
      rating: 4.9,
      reviews: 187,
      availability: "Tue-Thu, 8am-4pm",
      phone: "(555) 234-5678",
      email: "michael.chen@neuro.com",
      bio: "Neurology specialist with expertise in treating complex neurological disorders. Focuses on personalized treatment plans for each patient's unique needs.",
      education: "MD, Johns Hopkins University",
      hospital: "NeuroCare Institute",
      languages: ["English", "Mandarin"],
      awards: ["Best Neurologist Award 2023", "Research Excellence Prize"],
      icon: <FaBrain size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrics",
      experience: "8 years",
      rating: 4.7,
      reviews: 92,
      availability: "Mon-Wed-Fri, 10am-6pm",
      phone: "(555) 345-6789",
      email: "emily.rodriguez@pediatrics.com",
      bio: "Pediatrician dedicated to providing compassionate care for children from infancy through adolescence. Special interest in childhood nutrition and development.",
      education: "MD, Stanford University",
      hospital: "Children's Wellness Center",
      languages: ["English", "Spanish", "French"],
      awards: ["Pediatric Care Excellence 2022"],
      icon: <FaUser size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Orthopedics",
      experience: "18 years",
      rating: 4.9,
      reviews: 215,
      availability: "Mon-Thu, 7am-3pm",
      phone: "(555) 456-7890",
      email: "james.wilson@ortho.com",
      bio: "Orthopedic surgeon specializing in sports medicine and joint replacement. Committed to helping patients regain mobility and return to active lifestyles.",
      education: "MD, Mayo Clinic College of Medicine",
      hospital: "Advanced Orthopedic Center",
      languages: ["English", "German"],
      awards: ["Top Orthopedic Surgeon 2021-2023", "Innovation in Surgery Award"],
      icon: <FaBone size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/men/75.jpg"
    },
    {
      id: 5,
      name: "Dr. Aisha Patel",
      specialty: "Dermatology",
      experience: "10 years",
      rating: 4.6,
      reviews: 156,
      availability: "Tue-Fri, 9am-5pm",
      phone: "(555) 567-8901",
      email: "aisha.patel@derm.com",
      bio: "Board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology. Special focus on skin cancer prevention and treatment.",
      education: "MD, University of Pennsylvania",
      hospital: "Skin Health Institute",
      languages: ["English", "Hindi", "Gujarati"],
      awards: ["Dermatology Excellence Award 2022"],
      icon: <FaUserCircle size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/women/63.jpg"
    },
    {
      id: 6,
      name: "Dr. Robert Kim",
      specialty: "Ophthalmology",
      experience: "14 years",
      rating: 4.8,
      reviews: 178,
      availability: "Mon-Wed-Fri, 8am-4pm",
      phone: "(555) 678-9012",
      email: "robert.kim@eye.com",
      bio: "Ophthalmologist specializing in cataract surgery, LASIK, and treatment of retinal diseases. Dedicated to preserving and improving vision.",
      education: "MD, Yale School of Medicine",
      hospital: "Vision Care Center",
      languages: ["English", "Korean"],
      awards: ["Top Ophthalmologist 2023", "Surgical Excellence Award"],
      icon: <FaEye size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      id: 7,
      name: "Dr. Lisa Thompson",
      specialty: "Psychiatry",
      experience: "11 years",
      rating: 4.7,
      reviews: 142,
      availability: "Mon-Tue-Thu, 10am-6pm",
      phone: "(555) 789-0123",
      email: "lisa.thompson@psych.com",
      bio: "Psychiatrist specializing in mood disorders, anxiety, and PTSD. Uses a combination of medication management and psychotherapy for comprehensive care.",
      education: "MD, Columbia University",
      hospital: "Mind Wellness Center",
      languages: ["English", "French"],
      awards: ["Mental Health Advocate Award 2022"],
      icon: <MdPsychology size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/women/28.jpg"
    },
    {
      id: 8,
      name: "Dr. David Nguyen",
      specialty: "Dentistry",
      experience: "9 years",
      rating: 4.5,
      reviews: 118,
      availability: "Wed-Sat, 8am-5pm",
      phone: "(555) 890-1234",
      email: "david.nguyen@dental.com",
      bio: "General and cosmetic dentist with expertise in restorative dentistry and smile makeovers. Focuses on pain-free dental experiences.",
      education: "DDS, University of California",
      hospital: "Bright Smile Dental",
      languages: ["English", "Vietnamese"],
      awards: ["Patient Comfort Award 2021-2023"],
      icon: <FaTooth size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/men/22.jpg"
    },
    {
      id: 9,
      name: "Dr. Maria Garcia",
      specialty: "Endocrinology",
      experience: "13 years",
      rating: 4.8,
      reviews: 165,
      availability: "Mon-Thu, 9am-4pm",
      phone: "(555) 901-2345",
      email: "maria.garcia@endocrine.com",
      bio: "Endocrinologist specializing in diabetes management, thyroid disorders, and hormonal imbalances. Committed to helping patients achieve metabolic health.",
      education: "MD, University of Miami",
      hospital: "Metabolic Health Institute",
      languages: ["English", "Spanish", "Portuguese"],
      awards: ["Endocrinology Research Prize 2022"],
      icon: <FaHeartbeat size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/women/33.jpg"
    },
    {
      id: 10,
      name: "Dr. Kevin Brown",
      specialty: "Gastroenterology",
      experience: "16 years",
      rating: 4.9,
      reviews: 203,
      availability: "Tue-Fri, 7am-3pm",
      phone: "(555) 012-3456",
      email: "kevin.brown@gi.com",
      bio: "Gastroenterologist with expertise in digestive disorders, endoscopy, and liver diseases. Focuses on minimally invasive diagnostic and therapeutic procedures.",
      education: "MD, University of Chicago",
      hospital: "Digestive Health Center",
      languages: ["English"],
      awards: ["Gastroenterology Excellence Award 2023", "Top Doctor 2021-2023"],
      icon: <FaStethoscope size={30} />,
      verified: true,
      image: "https://randomuser.me/api/portraits/men/41.jpg"
    }
  ];

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: "Dr. Sarah Johnson",
      doctorId: 1,
      date: "2023-06-15",
      time: "10:00 AM",
      status: "Confirmed",
      specialty: "Cardiology",
      reason: "Annual heart checkup"
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      doctorId: 2,
      date: "2023-06-20",
      time: "2:30 PM",
      status: "Pending",
      specialty: "Neurology",
      reason: "Migraine consultation"
    },
    {
      id: 3,
      doctor: "Dr. Emily Rodriguez",
      doctorId: 3,
      date: "2023-05-10",
      time: "11:15 AM",
      status: "Completed",
      specialty: "Pediatrics",
      reason: "Child's annual checkup"
    }
  ]);

  // Filter doctors based on search and specialty
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = specialtyFilter === "All" || doctor.specialty === specialtyFilter;
    return matchesSearch && matchesSpecialty;
  });

  // Handle appointment booking
  const handleBookAppointment = (doctor) => {
    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }
    setSelectedDoctor(doctor);
    setFormData({
      name: currentUser?.name || "John Doe",
      email: currentUser?.email || "john.doe@example.com",
      phone: currentUser?.phone || "(555) 987-6543",
      date: "",
      time: "",
      reason: "",
    });
    setShowModal(true);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Submit appointment form
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const newAppointment = {
        id: appointments.length + 1,
        doctor: selectedDoctor.name,
        doctorId: selectedDoctor.id,
        date: formData.date,
        time: formData.time,
        status: "Pending",
        specialty: selectedDoctor.specialty,
        reason: formData.reason
      };
      
      setAppointments([...appointments, newAppointment]);
      setShowModal(false);
      setLoading(false);
      alert(`Appointment booked with ${selectedDoctor.name} on ${formData.date} at ${formData.time}`);
    }, 1500);
  };

  // Cancel an appointment
  const handleCancelAppointment = (appointmentId) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      setAppointments(appointments.filter(appt => appt.id !== appointmentId));
    }
  };

  // Render star ratings
  const renderRatingStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      i < Math.floor(rating) ? 
        <FaStar key={i} className="text-warning" /> : 
        (i === Math.floor(rating) && rating % 1 >= 0.5 ? 
          <FaStar key={i} className="text-warning" /> : 
          <FaRegStar key={i} className="text-warning" />)
    ));
  };

  // Get unique specialties for filter
  const specialties = ["All", ...new Set(doctors.map(doctor => doctor.specialty))];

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

      {/* Main Content */}
      <Container className="py-5">
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="fw-bold mb-3" style={{ color: '#232f66' }}>Find Your Specialist Doctor</h1>
          <p className="lead text-muted mb-4">
            Connect with our board-certified specialists for personalized care and treatment plans
          </p>
        </div>

        {/* Specialties Carousel */}
        <div className="mb-5">
          <h3 className="text-center mb-4 fw-bold">Our Medical Specialties</h3>
          <Carousel indicators={false} className="specialty-carousel">
            <Carousel.Item>
              <div className="d-flex justify-content-center">
                {specialties.slice(1, 6).map((specialty, index) => (
                  <div key={index} className="specialty-card mx-2">
                    <div className="specialty-icon">
                      {doctors.find(d => d.specialty === specialty)?.icon}
                    </div>
                    <div className="specialty-name">{specialty}</div>
                  </div>
                ))}
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="d-flex justify-content-center">
                {specialties.slice(6).map((specialty, index) => (
                  <div key={index} className="specialty-card mx-2">
                    <div className="specialty-icon">
                      {doctors.find(d => d.specialty === specialty)?.icon}
                    </div>
                    <div className="specialty-name">{specialty}</div>
                  </div>
                ))}
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
        
        {/* Search and Filter Section */}
        <div className="mb-4">
          <Row className="g-3">
            <Col md={8}>
              <InputGroup>
                <InputGroup.Text>
                  <FaSearch />
                </InputGroup.Text>
                <FormControl
                  placeholder="Search doctors by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={4}>
              <Button 
                variant="outline-primary" 
                className="w-100 d-flex align-items-center justify-content-center btn-md"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FaFilter className="me-2" />
                Filters
                {showFilters ? <FaChevronUp className="ms-2" /> : <FaChevronDown className="ms-2" />}
              </Button>
            </Col>
          </Row>
          
          {/* Expanded Filters */}
          {showFilters && (
            <Row className="mt-3 g-3">
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Specialty</Form.Label>
                  <div className="d-flex flex-wrap gap-2">
                    {specialties.map(specialty => (
                      <Button
                        key={specialty}
                        variant={specialtyFilter === specialty ? "primary" : "outline-primary"}
                        onClick={() => setSpecialtyFilter(specialty)}
                        className="btn-md"
                      >
                        {specialty}
                      </Button>
                    ))}
                  </div>
                </Form.Group>
              </Col>
            </Row>
          )}
        </div>
        
        {/* Appointments Section */}
        <div className="mb-5">
          <h2 className="mb-4 fw-bold">Your Appointments</h2>
          
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k)}
            className="mb-3"
          >
            <Tab eventKey="upcoming" title="Upcoming">
              {appointments.filter(a => a.status !== "Completed").length > 0 ? (
                <Table striped bordered hover responsive className="shadow-sm">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th>Doctor</th>
                      <th>Specialty</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments
                      .filter(appointment => appointment.status !== "Completed")
                      .map((appointment) => (
                        <tr key={appointment.id}>
                          <td>
                            <Link to={`/doctors/${appointment.doctorId}`} className="text-decoration-none">
                              {appointment.doctor}
                            </Link>
                          </td>
                          <td>{appointment.specialty}</td>
                          <td>{appointment.date}</td>
                          <td>{appointment.time}</td>
                          <td>
                            <Badge
                              bg={
                                appointment.status === "Confirmed"
                                  ? "success"
                                  : appointment.status === "Pending"
                                  ? "warning"
                                  : "secondary"
                              }
                            >
                              {appointment.status}
                            </Badge>
                          </td>
                          <td>
                            <Button 
                              variant="outline-danger" 
                              onClick={() => handleCancelAppointment(appointment.id)}
                              className="btn-md"
                            >
                              <MdCancel className="me-1" />
                              Cancel
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </Table>
              ) : (
                <Alert variant="info">
                  You don't have any upcoming appointments. Book one with our specialists!
                </Alert>
              )}
            </Tab>
            <Tab eventKey="past" title="Past Appointments">
              {appointments.filter(a => a.status === "Completed").length > 0 ? (
                <Accordion>
                  {appointments
                    .filter(appointment => appointment.status === "Completed")
                    .map((appointment) => (
                      <Accordion.Item key={appointment.id} eventKey={appointment.id}>
                        <Accordion.Header>
                          <div className="d-flex justify-content-between w-100 pe-3">
                            <div>
                              <strong>{appointment.doctor}</strong> - {appointment.specialty}
                            </div>
                            <div>
                              {appointment.date} at {appointment.time}
                            </div>
                          </div>
                        </Accordion.Header>
                        <Accordion.Body>
                          <p><strong>Reason:</strong> {appointment.reason}</p>
                          <Button variant="outline-primary" className="btn-md">
                            View Details
                          </Button>
                          <Button variant="outline-success" className="ms-2 btn-md">
                            Book Again
                          </Button>
                        </Accordion.Body>
                      </Accordion.Item>
                    ))}
                </Accordion>
              ) : (
                <Alert variant="info">
                  You don't have any past appointments.
                </Alert>
              )}
            </Tab>
          </Tabs>
        </div>

        {/* Doctors Cards Section */}
        {filteredDoctors.length > 0 ? (
          <Row xs={1} md={2} lg={3} className="g-4 mb-5">
            {filteredDoctors.map((doctor) => (
              <Col key={doctor.id}>
                <Card className="h-100 shadow-sm border-0 doctor-card">
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="doctor-icon bg-primary bg-opacity-10 p-3 rounded-circle">
                        {doctor.icon}
                      </div>
                      {doctor.verified && (
                        <Badge bg="success" className="d-flex align-items-center">
                          <MdVerified className="me-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <img 
                        src={doctor.image} 
                        alt={doctor.name} 
                        className="rounded-circle me-3" 
                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                      />
                      <div>
                        <Card.Title className="mb-0 fw-bold">{doctor.name}</Card.Title>
                        <Card.Subtitle className="text-muted">
                          <FaStethoscope className="me-2" /> {doctor.specialty}
                        </Card.Subtitle>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      {renderRatingStars(doctor.rating)}
                      <span className="ms-2 text-muted">
                        {doctor.rating} ({doctor.reviews} reviews)
                      </span>
                    </div>
                    
                    {/* Additional Doctor Info */}
                    <div className="doctor-details mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <FaHospital className="me-2 text-primary" />
                        <span>{doctor.hospital}</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <FaGraduationCap className="me-2 text-primary" />
                        <span>{doctor.education}</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <MdWork className="me-2 text-primary" />
                        <span>{doctor.experience} experience</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <FaClock className="me-2 text-primary" />
                        <span>{doctor.availability}</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <FaLanguage className="me-2 text-primary" />
                        <span>{doctor.languages.join(", ")}</span>
                      </div>
                    </div>
                    
                    <Card.Text className="text-muted mb-4">{doctor.bio}</Card.Text>
                    
                    {/* Awards Section */}
                    {doctor.awards && doctor.awards.length > 0 && (
                      <div className="mb-3">
                        <h6 className="fw-bold mb-2">Awards & Recognition</h6>
                        <div className="d-flex flex-wrap gap-2">
                          {doctor.awards.map((award, index) => (
                            <Badge key={index} bg="light" text="dark" className="d-flex align-items-center">
                              <FaMedal className="me-1 text-warning" />
                              {award}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="d-flex justify-content-between align-items-center">
                      <Button
                        variant="primary"
                        onClick={() => handleBookAppointment(doctor)}
                        className="btn-md"
                      >
                        <FaCalendarAlt className="me-2" />
                        Book Appointment
                      </Button>
                      <div className="d-flex">
                        <Button variant="link" className="p-0 me-2 text-muted" title={doctor.phone}>
                          <FaPhoneAlt />
                        </Button>
                        <Button variant="link" className="p-0 text-muted" title={doctor.email}>
                          <FaEnvelope />
                        </Button>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Alert variant="info" className="text-center">
            No doctors found matching your search criteria.
          </Alert>
        )}
      </Container>

      {/* Book Appointment Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center">
            <BsCalendarCheck className="me-2" />
            Book Appointment with {selectedDoctor?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedDoctor && (
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Your Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Doctor</Form.Label>
                    <Form.Control
                      type="text"
                      value={selectedDoctor.name}
                      disabled
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Appointment Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Appointment Time</Form.Label>
                    <Form.Control
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group className="mb-4">
                <Form.Label>Reason for Visit</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  placeholder="Please describe the reason for your visit..."
                />
              </Form.Group>
              
              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2 btn-md" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" disabled={loading} className="btn-md">
                  {loading ? (
                    <>
                      <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                      Booking...
                    </>
                  ) : (
                    "Confirm Appointment"
                  )}
                </Button>
              </div>
            </Form>
          )}
        </Modal.Body>
      </Modal>

      {/* Footer Section */}
      <footer className="py-5" style={{ backgroundColor: '#232f66' }}>
        <Container>
          <Row>
            <Col lg={4} md={6} className="mb-4 mb-lg-0">
              <h5 className="text-white mb-4">About MedCare</h5>
              <p className="text-white-50">
                MedCare Clinic provides secure and confidential medical record 
                management with a commitment to patient privacy and data security.
              </p>
              <div className="mt-4">
                <a href="https://www.facebook.com/" className="text-white me-3">
                  <FaFacebook size={20} />
                </a>
                <a href="https://x.com/?lang=en-id" className="text-white me-3">
                  <FaTwitter size={20} />
                </a>
                <a href="https://www.instagram.com/" className="text-white me-3">
                  <FaInstagram size={20} />
                </a>
                <a href="https://www.linkedin.com/home" className="text-white">
                  <FaLinkedin size={20} />
                </a>
              </div>
            </Col>

            <Col lg={2} md={6} className="mb-4 mb-md-0">
              <h5 className="text-white mb-4">Quick Links</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
                </li>
                <li className="mb-2">
                  <Link to="/doctors" className="text-white-50 text-decoration-none">Appointment</Link>
                </li>
                <li className="mb-2">
                  <Link to="/medicalrecords" className="text-white-50 text-decoration-none">Records</Link>
                </li>
                <li className="mb-2">
                  <Link to="/profile" className="text-white-50 text-decoration-none">Profile</Link>
                </li>
                <li>
                  <Link to="/login" className="text-white-50 text-decoration-none">Login</Link>
                </li>
              </ul>
            </Col>

            <Col lg={3} md={6} className="mb-4 mb-md-0">
              <h5 className="text-white mb-4">Medical Services</h5>
              <ul className="list-unstyled text-white-50">
                <a href="/ExpertConsultation"><li className="mb-2">Expert Consultation</li></a>
                <a href="/Cardiology"><li className="mb-2">Cardiology</li></a>
                <a href="/EmergencyCare"><li className="mb-2">Emergency Care</li></a>
                <a href="/SurgicalServices"><li className="mb-2">Surgical Services</li></a>
                <a href="/PreventiveCare"><li className="mb-2">Preventive Care</li></a>
              </ul>
            </Col>

            <Col lg={3} md={6}>
              <h5 className="text-white mb-4">Contact Info</h5>
              <ul className="list-unstyled text-white-50">
                <li className="mb-3 d-flex align-items-start">
                  <FaMapMarkerAlt className="me-2 mt-1 text-white" />
                  <span>123 Medical Drive, Health City, HC 12345</span>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <FaPhoneAlt className="me-2 mt-1 text-white" />
                  <span>(123) 456-7890</span>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <FaEnvelope className="me-2 mt-1 text-white" />
                  <span>records@medcareclinic.com</span>
                </li>
                <li className="d-flex align-items-start">
                  <FaClock className="me-2 mt-1 text-white" />
                  <span>Mon-Fri: 8AM - 8PM</span>
                </li>
              </ul>
            </Col>
          </Row>

          <hr className="my-4 bg-white-50" />

          <Row className="align-items-center">
            <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
              <p className="mb-0 text-white-50">
                &copy; {new Date().getFullYear()} MedCare Clinic. All rights reserved.
              </p>
            </Col>
            <Col md={6} className="text-center text-md-end">
              <p className="mb-0">
                <a href="#" className="text-white-50 text-decoration-none me-3">Privacy Policy</a>
                <a href="#" className="text-white-50 text-decoration-none">Terms of Service</a>
              </p>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* Custom CSS */}
      <style>{`
        .doctor-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-radius: 10px;
        }
        .doctor-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1) !important;
        }
        .doctor-icon {
          color: #232f66;
          transition: all 0.3s ease;
        }
        .doctor-card:hover .doctor-icon {
          background-color: #232f66 !important;
          color: white !important;
        }
        
        /* WhatsApp Floating Button */
        .whatsapp-float {
          position: fixed;
          bottom: 25px;
          right: 25px;
          z-index: 9999;
          background: white;
          border-radius: 50%;
          padding: 10px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .whatsapp-float:hover {
          transform: scale(1.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .whatsapp-icon {
          width: 56px;
          height: 56px;
        }

        /* Specialty Carousel */
        .specialty-carousel {
          background-color: #f8f9fa;
          border-radius: 10px;
          padding: 20px 0;
        }
        .specialty-card {
          background: white;
          border-radius: 8px;
          padding: 15px;
          width: 180px;
          text-align: center;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }
        .specialty-card:hover {
          transform: translateY(-5px);
        }
        .specialty-icon {
          color: #232f66;
          font-size: 24px;
          margin-bottom: 10px;
        }
        .specialty-name {
          font-weight: 500;
        }

        /* Doctor Details */
        .doctor-details {
          background-color: #f8f9fa;
          border-radius: 8px;
          padding: 12px;
          margin-bottom: 15px;
        }

        /* Medium button size styling */
        .btn-md {
          padding: 0.5rem 1rem;
          font-size: 1rem;
          line-height: 1.5;
        }
      `}</style>
    </>
  );
};

export default DoctorProfiles;