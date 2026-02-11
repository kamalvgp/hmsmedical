import React from 'react';
import {
  FaHeartbeat,
  FaClinicMedical,
  FaUserMd,
  FaBriefcaseMedical,
  FaQuoteLeft,
  FaStethoscope,
  FaProcedures,
  FaPills,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaHome,
  FaFileMedical,
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaChevronDown,
  FaChevronUp,
  FaAmbulance,
  FaStar,
  FaCheckCircle,
  FaAward,
  FaShieldAlt
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/home.css';
import banner1 from '../image/purple and white Line Modern Medical Care Banner landscape.png';
import banner2 from '../image/Green and White Modern Gradient Health Banner.png';
import banner3 from '../image/Tosca Professional Healthcare & Medical Banner.png';
import Navigation from '../Components/Navigation';
import Footer from '../Components/footer';

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <Navigation />

      {/* WhatsApp Floating Button */}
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

      <div className="home-wrapper">
        {/* Banner Carousel with local images */}
        <Carousel fade controls={false} indicators={false} interval={3000}>
          <Carousel.Item>
            <div className="carousel-content-wrapper">
              <img
                className="d-block w-100"
                src={banner1}
                alt="Quality Healthcare"
                style={{ height: "800px", objectFit: "cover" }}
              />
              <div className="carousel-caption-overlay">
                <motion.h1 
                  className="display-2 fw-bold mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                
                </motion.h1>
                <motion.p 
                  className="lead fs-3 mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
               
                </motion.p>
              </div>
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div className="carousel-content-wrapper">
              <img
                className="d-block w-100"
                src={banner2}
                alt="Expert Doctors"
                style={{ height: "800px", objectFit: "cover" }}
              />
              <div className="carousel-caption-overlay">
                <motion.h1 
                  className="display-2 fw-bold mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  
                </motion.h1>
                <motion.p 
                  className="lead fs-3 mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  
                </motion.p>
              </div>
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div className="carousel-content-wrapper">
              <img
                className="d-block w-100"
                src={banner3}
                alt="Emergency Services"
                style={{ height: "800px", objectFit: "cover" }}
              />
              <div className="carousel-caption-overlay">
                <motion.h1 
                  className="display-2 fw-bold mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                 
                </motion.h1>
                <motion.p 
                  className="lead fs-3 mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                 
                </motion.p>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>

        {/* Welcome Message */}
        <section className="container py-5">
          <motion.div 
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="d-flex justify-content-center align-items-center mb-4">
              <div className="horizontal-line me-3"></div>
              <FaAward className="text-primary fs-1" />
              <div className="horizontal-line ms-3"></div>
            </div>
            <h2 className="display-4 fw-bold text-gradient mb-4">Welcome to MedCare Clinic</h2>
            <p className="fs-3 text-muted mb-4" style={{ lineHeight: '1.6' }}>
              Your trusted partner in health and wellness for over two decades
            </p>
            <div className="welcome-description mx-auto">
              <p className="fs-5 mb-4" style={{ lineHeight: '1.8' }}>
                At MedCare Clinic, we believe that exceptional healthcare should be accessible, 
                compassionate, and comprehensive. Our commitment to excellence is reflected in 
                every aspect of our practice—from our state-of-the-art facilities to our 
                personalized patient care approach.
              </p>
              <p className="fs-5 mb-0" style={{ lineHeight: '1.8' }}>
                We combine medical expertise with genuine care to ensure you receive the 
                highest standard of treatment in a comfortable and supportive environment.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Service Quick Links Section */}
        <section className="container py-5">
          <div className="row g-4 justify-content-center">
            {[
              {
                title: "Book Appointment",
                description: "Schedule an in-person visit with our specialists",
                icon: <FaCalendarAlt className="text-white" size={30} />,
                href: "/Doctor",
                color: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)"
              },
              {
                title: "Find Doctor",
                description: "Browse our team of experienced specialists",
                icon: <FaUserMd className="text-white" size={30} />,
                href: "/Doctor",
                color: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)"
              },
              {
                title: "Consult Online",
                description: "Get virtual consultation from our doctors",
                icon: <FaPhoneAlt className="text-white" size={30} />,
                href: "/OnlineConsultation",
                color: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)"
              }
            ].map((service, index) => (
              <div className="col-md-4 col-lg-4 col-6" key={index}>
                <motion.div
                  className="h-100 p-4 text-white rounded-4 shadow-lg position-relative overflow-hidden service-card"
                  whileHover={{
                    y: -10,
                    boxShadow: "0 15px 30px rgba(0,0,0,0.25)"
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  style={{ 
                    background: service.color,
                    minHeight: '220px'
                  }}
                >
                  <div className="position-absolute opacity-25 service-icon-bg" style={{ 
                    right: '-20px', 
                    bottom: '-20px', 
                    fontSize: '120px',
                    lineHeight: '120px'
                  }}>
                    {service.icon}
                  </div>
                  <Link to={service.href} className="text-decoration-none text-white d-block h-100">
                    <div className="icon-wrapper mb-3 bg-white bg-opacity-25 p-3 rounded-circle d-inline-flex shadow-sm">
                      {service.icon}
                    </div>
                    <h4 className="mb-3 text-white fw-bold">{service.title}</h4>
                    <p className="text-white mb-4 fs-5" style={{ opacity: 0.9, lineHeight: '1.6' }}>{service.description}</p>
                    <div className="d-flex align-items-center text-white fw-bold mt-4">
                      <span>Get Started</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ms-2">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="container py-5 my-5 bg-light rounded-5">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-4 py-3 rounded-pill fs-5">
              <FaShieldAlt className="me-2" /> Why Choose MedCare
            </span>
            <h2 className="display-4 fw-bold mb-4">Our Commitment to Excellence</h2>
            <p className="lead fs-3 text-muted mb-5">Discover what sets us apart in healthcare</p>
          </div>
          <div className="row g-4">
            {[
              {
                icon: <FaAward className="text-primary" size={40} />,
                title: "Award-Winning Care",
                description: "Recognized nationally for exceptional patient outcomes and service excellence",
                features: ["Quality Accreditation", "Patient Safety Awards", "Clinical Excellence"]
              },
              {
                icon: <FaUserMd className="text-primary" size={40} />,
                title: "Expert Specialists",
                description: "Board-certified physicians with advanced training and extensive experience",
                features: ["Fellowship Trained", "Continuous Education", "Multidisciplinary Teams"]
              },
              {
                icon: <FaHeartbeat className="text-primary" size={40} />,
                title: "Patient-Centered Approach",
                description: "Personalized care plans designed around your unique health needs",
                features: ["Individualized Treatment", "Comprehensive Support", "Holistic Care"]
              }
            ].map((item, index) => (
              <div className="col-md-4" key={index}>
                <motion.div
                  className="h-100 p-4 bg-white rounded-4 shadow-sm border border-light"
                  whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <div className="icon-wrapper mb-4 bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex">
                    {item.icon}
                  </div>
                  <h3 className="mb-3 fw-bold fs-2">{item.title}</h3>
                  <p className="text-muted mb-4 fs-5" style={{ lineHeight: '1.7' }}>
                    {item.description}
                  </p>
                  <ul className="list-unstyled">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="mb-2 d-flex align-items-center">
                        <FaCheckCircle className="text-success me-2" />
                        <span className="fs-5">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        <div className="container py-5">
          <div className="row">
            {/* Main Content */}
            <div className="col-12">
              {/* Stats */}
              <section className="stats-section py-5 bg-light rounded-5">
                <div className="container">
                  <div className="row text-center">
                    {[
                      { number: '5000+', label: 'Patients Treated', icon: <FaHeartbeat className="text-primary" size={50} /> },
                      { number: '20+', label: 'Years Experience', icon: <FaClinicMedical className="text-primary" size={50} /> },
                      { number: '15+', label: 'Specialists', icon: <FaUserMd className="text-primary" size={50} /> },
                      { number: '24/7', label: 'Emergency Care', icon: <FaBriefcaseMedical className="text-primary" size={50} /> }
                    ].map((stat, index) => (
                      <div className="col-md-3 col-6 mb-4" key={index}>
                        <motion.div
                          className="p-4 rounded-4 bg-white shadow-lg"
                          whileHover={{ y: -10, boxShadow: "0px 15px 30px rgba(0,0,0,0.15)" }}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <div className="icon-wrapper mb-3">
                            {stat.icon}
                          </div>
                          <h3 className="mt-2 mb-2 fw-bold text-gradient display-4">{stat.number}</h3>
                          <p className="mb-0 text-muted fs-4 fw-medium">{stat.label}</p>
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* About */}
              <section className="container py-5 my-5" id="about">
                <div className="row align-items-center">
                  <div className="col-lg-6 mb-4 mb-lg-0 position-relative">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                      className="position-relative"
                    >
                      <img
                        src="https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg"
                        alt="Doctor"
                        className="img-fluid rounded-4 shadow-lg"
                      />
                      <div className="position-absolute bottom-0 start-0 bg-primary text-white p-4 rounded-end shadow-lg" style={{ width: '80%' }}>
                        <h4 className="mb-1 fw-bold fs-3">Dr. Johnson</h4>
                        <p className="mb-0 fs-5">Chief Medical Officer</p>
                        <div className="mt-2 text-warning">
                          <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  <div className="col-lg-6">
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-4 py-3 rounded-pill fs-5">About Us</span>
                      <h2 className="mb-4 display-3 fw-bold">About MedCare Clinic</h2>
                      <p className="lead text-muted fs-3 mb-4" style={{ lineHeight: '1.6' }}>
                        Providing exceptional healthcare services since 2003
                      </p>
                      <p className="fs-4 mb-4" style={{ lineHeight: '1.8' }}>
                        MedCare Clinic has proudly served the community for over 20 years with an unwavering commitment to excellence in patient care. 
                        Our state-of-the-art facility combines cutting-edge medical technology with compassionate healthcare professionals dedicated to your well-being.
                      </p>
                      <div className="mt-4">
                        {[
                          { icon: <FaStethoscope />, title: 'Advanced Diagnostics', desc: 'Precision testing with latest technology for accurate results' },
                          { icon: <FaProcedures />, title: 'Modern Facilities', desc: 'Comfortable, hygienic environment with advanced equipment' },
                          { icon: <FaPills />, title: 'Personalized Treatment', desc: 'Tailored healthcare plans designed for each patient\'s needs' }
                        ].map((item, i) => (
                          <motion.div
                            className="d-flex mb-3 p-4 bg-light rounded-4 shadow-sm"
                            key={i}
                            whileHover={{ x: 10, backgroundColor: '#f8f9fa' }}
                          >
                            <div className="icon-circle bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-4">
                              {item.icon}
                            </div>
                            <div>
                              <h5 className="mb-2 fw-bold fs-4">{item.title}</h5>
                              <p className="text-muted mb-0 fs-5" style={{ lineHeight: '1.6' }}>{item.desc}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Services */}
              <section className="container py-5 my-5" id="services">
                <div className="text-center mb-5">
                  <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-4 py-3 rounded-pill fs-5">Our Services</span>
                  <h2 className="display-3 fw-bold mb-4">Comprehensive Healthcare Services</h2>
                  <p className="lead text-muted fs-3 mb-5" style={{ lineHeight: '1.6' }}>
                    We offer a wide range of medical services to meet all your healthcare needs with excellence and care
                  </p>
                </div>
                <div className="row g-4 justify-content-center">
                  {[
                    {
                      title: "Expert Consultation",
                      description: "Personalized care from our team of experienced specialists",
                      icon: <FaUserMd className="text-primary" size={35} />,
                      href: "/ExpertConsultation"
                    },
                    {
                      title: "Emergency Care",
                      description: "24/7 emergency services with rapid response times",
                      icon: <FaHeartbeat className="text-primary" size={35} />,
                      href: "/EmergencyCare"
                    },
                    {
                      title: "Cardiology",
                      description: "Advanced heart care and comprehensive diagnostic services",
                      icon: <FaHeartbeat className="text-primary" size={35} />,
                      href: "/Cardiology"
                    },
                    {
                      title: "Surgical Services",
                      description: "State-of-the-art surgical procedures and post-operative care",
                      icon: <FaProcedures className="text-primary" size={35} />,
                      href: "/SurgicalServices"
                    },
                    {
                      title: "Diagnostic Imaging",
                      description: "Advanced imaging technology for precise and accurate diagnosis",
                      icon: <FaFileMedical className="text-primary" size={35} />,
                      href: "/DiagnosticImaging"
                    },
                    {
                      title: "Preventive Care",
                      description: "Comprehensive check-ups and proactive health screenings",
                      icon: <FaClinicMedical className="text-primary" size={35} />,
                      href: "/PreventiveCare"
                    },
                    {
                      title: "Pediatrics",
                      description: "Specialized care for infants, children, and adolescents",
                      icon: <FaUser className="text-primary" size={35} />,
                      href: "/Pediatrics"
                    },
                    {
                      title: "Home Care Services",
                      description: "Professional medical care in the comfort of your home",
                      icon: <FaHome className="text-primary" size={35} />,
                      href: "/HomeCare"
                    }
                  ].map((service, index) => (
                    <div className="col-md-6 col-lg-4 col-xl-3" key={index}>
                      <motion.div
                        className="h-100 p-4 bg-white rounded-4 shadow-lg position-relative border-top border-primary border-4 service-hover-card"
                        whileHover={{
                          y: -15,
                          boxShadow: "0 15px 35px rgba(0,0,0,0.15)"
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Link to={service.href} className="text-decoration-none d-block h-100">
                          <div className="icon-wrapper mb-3 bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex mx-auto">
                            {service.icon}
                          </div>
                          <h4 className="mb-3 text-dark text-center fw-bold fs-3">{service.title}</h4>
                          <p className="text-muted mb-4 text-center fs-5" style={{ lineHeight: '1.6' }}>{service.description}</p>
                          <div className="d-flex align-items-center text-primary fw-bold justify-content-center mt-4">
                            <span>Learn more</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ms-2">
                              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </Link>
                      </motion.div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-5">
                  <motion.button
                    as={Link}
                    to="/Services"
                    className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold fs-4 shadow-lg"
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View All Services
                  </motion.button>
                </div>
              </section>

              {/* Testimonials */}
              <section className="container py-5 my-5 bg-light rounded-5" id="testimonials">
                <div className="text-center mb-5">
                  <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-4 py-3 rounded-pill fs-5">Testimonials</span>
                  <h2 className="display-3 fw-bold mb-4">What Our Patients Say</h2>
                  <p className="lead text-muted fs-3 mb-5" style={{ lineHeight: '1.6' }}>
                    Hear from our satisfied patients about their exceptional healthcare experiences
                  </p>
                </div>
                <div className="row">
                  {[
                    {
                      quote: "The care and attention I received at MedCare was outstanding. Their expert cardiology team changed my life with their precision and compassion throughout my treatment journey.",
                      author: "Jane Doe",
                      role: "Cardiology Patient",
                      img: "https://img.freepik.com/free-photo/young-beautiful-woman-pink-warm-sweater-natural-look-smiling-portrait-isolated-long-hair_285396-896.jpg",
                      rating: 5
                    },
                    {
                      quote: "After my surgery, the follow-up care was exceptional. The nursing staff was incredibly attentive and professional, making my recovery process smooth and comfortable.",
                      author: "Michael Johnson",
                      role: "Surgery Patient",
                      img: "https://img.freepik.com/free-photo/portrait-young-man-with-dark-curly-hair_176532-8137.jpg",
                      rating: 5
                    },
                    {
                      quote: "As a senior patient, I truly appreciate the patience and thorough explanations from all the doctors at MedCare. They take time to listen and ensure I understand every aspect of my care.",
                      author: "Sarah Williams",
                      role: "Geriatric Patient",
                      img: "https://img.freepik.com/free-photo/pleasant-looking-serious-man-stands-profile-has-confident-expression-wears-casual-white-t-shirt_273609-16959.jpg",
                      rating: 4
                    }
                  ].map((testimonial, index) => (
                    <div className="col-md-4 mb-4" key={index}>
                      <motion.div
                        className="h-100 p-4 bg-white rounded-4 shadow-lg position-relative"
                        whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(0,0,0,0.15)" }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <div className="position-absolute top-0 start-50 translate-middle" style={{ marginTop: '-30px' }}>
                          <div className="bg-primary text-white rounded-circle p-3 shadow-lg">
                            <FaQuoteLeft size={25} />
                          </div>
                        </div>
                        <div className="d-flex align-items-center mb-4 mt-3">
                          <img
                            src={testimonial.img}
                            alt={testimonial.author}
                            className="rounded-circle me-3 shadow"
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                          />
                          <div>
                            <h6 className="mb-1 fw-bold fs-4">{testimonial.author}</h6>
                            <small className="text-muted fs-5">{testimonial.role}</small>
                            <div className="mt-2 text-warning">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <FaStar key={i} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="mb-0 fst-italic fs-4" style={{ lineHeight: '1.7' }}>"{testimonial.quote}"</p>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CTA Section */}
              
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <Footer />
      </div>
      <style>{`
        /* WhatsApp Floating Button */
        .whatsapp-float {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 9999;
          background: linear-gradient(135deg, #25D366, #128C7E);
          border-radius: 50%;
          padding: 12px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .whatsapp-float:hover {
          transform: scale(1.15) rotate(5deg);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
        }
        .whatsapp-icon {
          width: 60px;
          height: 60px;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
        }

        /* Carousel Overlay */
        .carousel-content-wrapper {
          position: relative;
        }
        .carousel-caption-overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          color: white;
          text-shadow: 2px 2px 10px rgba(0,0,0,0.5);
          width: 80%;
          max-width: 900px;
        }

        /* Text Gradients */
        .text-gradient {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Horizontal Lines */
        .horizontal-line {
          width: 80px;
          height: 3px;
          background: linear-gradient(to right, transparent, #2575fc, transparent);
        }

        /* Welcome Description */
        .welcome-description {
          max-width: 800px;
          background: linear-gradient(135deg, rgba(106, 17, 203, 0.05), rgba(37, 117, 252, 0.05));
          padding: 30px;
          border-radius: 20px;
          border-left: 5px solid #2575fc;
        }

        /* Service Card Enhancements */
        .service-card {
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }
        .service-card:hover {
          border-color: rgba(255,255,255,0.3);
        }
        .service-icon-bg {
          transition: transform 0.5s ease;
        }
        .service-card:hover .service-icon-bg {
          transform: scale(1.1) rotate(10deg);
        }

        /* Service Hover Card */
        .service-hover-card {
          transition: all 0.3s ease;
        }
        .service-hover-card:hover {
          border-color: #2575fc;
          background: linear-gradient(135deg, rgba(106, 17, 203, 0.02), rgba(37, 117, 252, 0.02));
        }

        /* Icon Wrapper */
        .icon-wrapper {
          transition: transform 0.3s ease;
        }
        .service-hover-card:hover .icon-wrapper {
          transform: scale(1.1) rotate(5deg);
        }

        /* Lead Text Enhancement */
        .lead {
          font-weight: 400 !important;
        }

        /* Badge Enhancement */
        .badge {
          font-weight: 500 !important;
          letter-spacing: 0.5px;
        }

        /* Display Font Responsive */
        @media (max-width: 768px) {
          .display-2, .display-3, .display-4 {
            font-size: 2.5rem !important;
          }
          .fs-3, .fs-4, .fs-5 {
            font-size: 1.1rem !important;
          }
        }
      `}</style>
    </>
  );
}