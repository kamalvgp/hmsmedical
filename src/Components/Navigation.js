// Navigation.js
import React, { useState, useEffect, useRef } from 'react';
import {
  FaUserMd,
  FaHeartbeat,
  FaBriefcaseMedical,
  FaAmbulance,
  FaProcedures,
  FaFileMedical,
  FaClinicMedical,
  FaUser,
  FaUserCircle,
  FaSignInAlt,
  FaUserPlus,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaChevronDown,
  FaHome,
  FaNotesMedical,
  FaUserEdit,
  FaStethoscope,
  FaBaby,
  FaHeart,
  FaXRay,
  FaHospital,
  FaUserNurse,
  FaSignOutAlt,
  FaCaretDown,
  FaCaretRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Navbar, Container, Nav, NavDropdown, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../image/Red Simple Medical Health Logo.png';

export default function Navigation() {
  const [expanded, setExpanded] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState(null);
  const [clickedDropdown, setClickedDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  
  const servicesDropdownRef = useRef(null);
  const accountDropdownRef = useRef(null);

  // Check login state
  const isLoggedIn = !!localStorage.getItem("currentUser");

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (clickedDropdown === 'services' && 
          servicesDropdownRef.current && 
          !servicesDropdownRef.current.contains(event.target)) {
        setClickedDropdown(null);
      }
      if (clickedDropdown === 'account' && 
          accountDropdownRef.current && 
          !accountDropdownRef.current.contains(event.target)) {
        setClickedDropdown(null);
      }
    };

    if (clickedDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [clickedDropdown]);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
    window.location.href = '/Login';
    setExpanded(false);
    setClickedDropdown(null);
  };

  // Toggle dropdown on click
  const toggleDropdown = (dropdownName) => {
    if (clickedDropdown === dropdownName) {
      setClickedDropdown(null);
    } else {
      setClickedDropdown(dropdownName);
      setHoveredDropdown(dropdownName);
    }
  };

  // Services data with icons
  const services = [
    { path: "/AmbulanceBooking", name: "Ambulance Booking", icon: <FaAmbulance />, color: "#dc3545", badge: "24/7" },
    { path: "/Homecare", name: "Home Care", icon: <FaHeartbeat />, color: "#e83e8c" },
    { path: "/SurgicalServices", name: "Surgical Services", icon: <FaProcedures />, color: "#17a2b8" },
    { path: "/DiagnosticImaging", name: "Diagnostic Imaging", icon: <FaXRay />, color: "#007bff", badge: "NEW" },
    { path: "/Pediatrics", name: "Pediatrics", icon: <FaBaby />, color: "#ffc107" },
    { path: "/ExpertConsultation", name: "Expert Consultation", icon: <FaUserMd />, color: "#6c757d" },
    { path: "/Cardiology", name: "Cardiology", icon: <FaHeart />, color: "#dc3545" },
    { path: "/Emergency", name: "Emergency Care", icon: <FaHospital />, color: "#fd7e14", badge: "HOT" },
  ];

  // Navigation items data
  const navItems = [
    { path: "/", name: "Home", icon: <FaHome />, id: "home" },
    { path: "/doctor", name: "Appointment", icon: <FaUserMd />, id: "appointment" },
    { path: "/medicalrecords", name: "Records", icon: <FaNotesMedical />, id: "records" },
    { path: "/profile", name: "Profile", icon: <FaUserEdit />, id: "profile" },
  ];

  // Inline CSS styles
  const styles = `
    /* Main Navbar */
    .custom-navbar {
      background: linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%) !important;
      padding: ${scrolled ? '0.3rem 0' : '0.5rem 0'};
      transition: all 0.3s ease;
      border-bottom: 3px solid #00bcd4;
      box-shadow: ${scrolled ? '0 4px 20px rgba(0, 0, 0, 0.3)' : 'none'};
    }

    /* Logo and Brand */
    .brand-container {
      position: relative;
      transition: transform 0.3s ease;
    }
    
    .brand-container:hover {
      transform: scale(1.02);
    }
    
    .logo-wrapper {
      position: relative;
      width: 45px;
      height: 45px;
    }
    
    .brand-logo {
      height: 100%;
      width: 100%;
      object-fit: contain;
      position: relative;
      z-index: 2;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
    }
    
    .logo-glow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(0, 188, 212, 0.4) 0%, transparent 70%);
      border-radius: 50%;
      animation: pulse-glow 2s infinite;
    }
    
    .brand-text {
      line-height: 1.2;
    }
    
    .brand-title {
      font-size: 1.4rem;
      font-weight: 800;
      background: linear-gradient(45deg, #fff, #e3f2fd);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: 0.5px;
    }
    
    .brand-subtitle {
      font-size: 0.75rem;
      color: #bbdefb !important;
      font-weight: 300;
      letter-spacing: 0.5px;
      margin: 0;
    }

    /* Toggle Button */
    .toggle-button {
      padding: 0.5rem;
      background: transparent !important;
      transition: all 0.3s ease;
      border: none !important;
    }
    
    .toggle-button:hover {
      transform: rotate(90deg);
    }
    
    .toggle-button:focus {
      box-shadow: 0 0 0 0.2rem rgba(0, 188, 212, 0.5) !important;
    }
    
    .hamburger-wrapper {
      position: relative;
      width: 30px;
      height: 30px;
    }
    
    .toggle-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      color: #fff;
    }
    
    .hamburger-icon {
      animation: bounce 2s infinite;
    }
    
    .close-icon {
      animation: spin-in 0.3s ease;
    }

    /* Navigation Links */
    .nav-links-container {
      gap: 0.5rem;
    }
    
    .nav-link-custom {
      position: relative;
      padding: 0.75rem 1rem !important;
      border-radius: 8px;
      transition: all 0.3s ease;
      margin: 0 2px !important;
      color: #fff !important;
      text-decoration: none !important;
      overflow: hidden;
      cursor: pointer;
    }
    
    .nav-link-custom:hover {
      background: rgba(255, 255, 255, 0.1) !important;
      transform: translateY(-2px);
    }
    
    .nav-icon-wrapper {
      position: relative;
      display: inline-block;
      margin-right: 8px;
    }
    
    .nav-icon {
      position: relative;
      z-index: 2;
      transition: all 0.3s ease;
      color: #fff;
    }
    
    .icon-bg {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 30px;
      height: 30px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      opacity: 0;
      transition: all 0.3s ease;
    }
    
    .nav-link-custom:hover .icon-bg {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1.2);
    }
    
    .nav-link-custom:hover .nav-icon {
      transform: scale(1.1);
    }
    
    .nav-text {
      font-weight: 500;
      transition: all 0.3s ease;
    }
    
    .nav-underline {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%) scaleX(0);
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, #00bcd4, #4fc3f7);
      transition: all 0.3s ease;
    }
    
    .nav-link-custom:hover .nav-underline {
      width: 80%;
      transform: translateX(-50%) scaleX(1);
    }

    /* Hover effect for each nav item */
    .nav-link-custom::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, 
        rgba(0, 188, 212, 0.1) 0%,
        rgba(79, 195, 247, 0.1) 50%,
        rgba(0, 188, 212, 0.1) 100%
      );
      opacity: 0;
      transition: opacity 0.3s ease;
      z-index: 1;
      border-radius: 8px;
    }
    
    .nav-link-custom:hover::before {
      opacity: 1;
    }

    /* Individual hover effects */
    .nav-home:hover .nav-icon {
      color: #4CAF50 !important;
      filter: drop-shadow(0 0 8px rgba(76, 175, 80, 0.5));
    }
    
    .nav-appointment:hover .nav-icon {
      color: #2196F3 !important;
      filter: drop-shadow(0 0 8px rgba(33, 150, 243, 0.5));
    }
    
    .nav-records:hover .nav-icon {
      color: #9C27B0 !important;
      filter: drop-shadow(0 0 8px rgba(156, 39, 176, 0.5));
    }
    
    .nav-profile:hover .nav-icon {
      color: #FF9800 !important;
      filter: drop-shadow(0 0 8px rgba(255, 152, 0, 0.5));
    }
    
    /* Active nav link styles */
    .active-nav-link {
      background: rgba(0, 188, 212, 0.15) !important;
    }
    
    .active-nav-link .nav-underline {
      width: 80%;
      transform: translateX(-50%) scaleX(1);
      background: #00bcd4;
    }
    
    .active-nav-link .nav-icon {
      color: #00bcd4 !important;
    }

    /* Dropdown Styles */
    .dropdown-toggle {
      background: transparent !important;
      border: none !important;
      padding: 0.75rem 1rem !important;
      color: #fff !important;
    }
    
    .dropdown-toggle::after {
      display: none !important;
    }
    
    .dropdown-title-wrapper {
      display: flex;
      align-items: center;
      position: relative;
      color: #fff !important;
      cursor: pointer;
    }
    
    .dropdown-arrow {
      margin-left: 4px;
      transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      color: #fff;
    }
    
    .dropdown-arrow.rotated {
      transform: rotate(180deg);
    }

    /* Click animation for dropdown arrows */
    .dropdown-arrow.click-rotate {
      animation: arrow-click 0.3s ease;
    }

    /* Services dropdown hover */
    .nav-services:hover .nav-icon {
      color: #E91E63 !important;
      filter: drop-shadow(0 0 8px rgba(233, 30, 99, 0.5));
    }

    /* Account dropdown hover */
    .nav-account:hover .nav-icon {
      color: #00BCD4 !important;
      filter: drop-shadow(0 0 8px rgba(0, 188, 212, 0.5));
    }

    /* Active dropdown state */
    .dropdown-active {
      background: rgba(0, 188, 212, 0.15) !important;
    }
    
    .dropdown-active .nav-underline {
      width: 80%;
      transform: translateX(-50%) scaleX(1);
    }
    
    .dropdown-active .nav-icon {
      color: #00bcd4 !important;
    }

    /* Dropdown Menu */
    .dropdown-menu {
      border: none !important;
      background: linear-gradient(135deg, #1a237e 0%, #283593 100%) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3) !important;
      border-radius: 12px !important;
      padding: 0.5rem !important;
      margin-top: 10px !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      animation: dropdown-fade 0.3s ease;
    }
    
    /* Click animation variant */
    .dropdown-menu.click-animation {
      animation: dropdown-click 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .dropdown-header {
      padding: 0.75rem 1rem;
      color: #bbdefb;
      font-weight: 600;
      font-size: 0.875rem;
      display: flex;
      align-items: center;
    }
    
    .dropdown-divider {
      border-color: rgba(255, 255, 255, 0.1) !important;
      margin: 0.5rem 0;
    }
    
    .dropdown-item-custom {
      padding: 0.75rem 1rem !important;
      border-radius: 8px !important;
      margin: 2px 0 !important;
      transition: all 0.3s ease !important;
      position: relative;
      overflow: hidden;
      color: #fff !important;
    }
    
    .dropdown-item-custom:hover {
      background: rgba(255, 255, 255, 0.1) !important;
      transform: translateX(5px);
      color: #fff !important;
    }
    
    .dropdown-item-custom::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 3px;
      background: #00bcd4;
      transform: scaleY(0);
      transition: transform 0.3s ease;
    }
    
    .dropdown-item-custom:hover::before {
      transform: scaleY(1);
    }

    /* Service Items */
    .service-item {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .service-icon {
      font-size: 1.2rem;
      transition: transform 0.3s ease;
      min-width: 24px;
    }
    
    .dropdown-item-custom:hover .service-icon {
      transform: scale(1.2);
    }
    
    .service-text {
      flex: 1;
      display: flex;
      align-items: center;
    }
    
    .badge-pulse {
      animation: badge-pulse 2s infinite;
      font-size: 0.65rem;
      padding: 0.25em 0.6em;
    }
    
    .service-arrow {
      color: rgba(255, 255, 255, 0.5);
      transition: all 0.3s ease;
      font-size: 0.875rem;
    }
    
    .dropdown-item-custom:hover .service-arrow {
      color: #fff;
      transform: translateX(3px);
    }

    /* Account Items */
    .account-item {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .logout-item:hover {
      background: rgba(220, 53, 69, 0.15) !important;
    }

    /* Emergency Link */
    .emergency-link {
      background: linear-gradient(135deg, #d32f2f 0%, #f44336 100%) !important;
      border-radius: 50px !important;
      padding: 0.5rem 1.25rem !important;
      margin-left: 1rem !important;
      animation: emergency-pulse 2s infinite;
      color: #fff !important;
    }
    
    .emergency-link:hover {
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 8px 20px rgba(244, 67, 54, 0.4) !important;
    }
    
    .emergency-wrapper {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .phone-icon-wrapper {
      position: relative;
      width: 36px;
      height: 36px;
    }
    
    .phone-icon {
      position: relative;
      z-index: 2;
      color: #fff;
      font-size: 1.2rem;
    }
    
    .phone-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 40px;
      height: 40px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      animation: ring-pulse 2s infinite;
    }
    
    .emergency-text {
      display: flex;
      flex-direction: column;
    }
    
    .emergency-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: #ffcdd2;
      letter-spacing: 0.5px;
    }
    
    .emergency-number {
      font-size: 1rem;
      font-weight: 800;
      color: #fff;
      letter-spacing: 0.5px;
    }

    /* Animations */
    @keyframes pulse-glow {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 0.7; }
    }
    
    @keyframes bounce {
      0%, 100% { transform: translate(-50%, -50%) scale(1); }
      50% { transform: translate(-50%, -50%) scale(1.1); }
    }
    
    @keyframes spin-in {
      0% { transform: translate(-50%, -50%) rotate(0deg) scale(0); }
      100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
    }
    
    @keyframes dropdown-fade {
      0% { opacity: 0; transform: translateY(-10px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    
    /* Click animation for dropdown */
    @keyframes dropdown-click {
      0% { 
        opacity: 0; 
        transform: translateY(-15px) scale(0.95); 
      }
      60% { 
        opacity: 1; 
        transform: translateY(5px) scale(1.02); 
      }
      100% { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
      }
    }
    
    /* Arrow click animation */
    @keyframes arrow-click {
      0% { transform: rotate(0deg); }
      50% { transform: rotate(15deg); }
      100% { transform: rotate(0deg); }
    }
    
    @keyframes slide-in {
      0% { opacity: 0; transform: translateX(-10px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes badge-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
    
    @keyframes emergency-pulse {
      0%, 100% { box-shadow: 0 4px 15px rgba(244, 67, 54, 0.3); }
      50% { box-shadow: 0 4px 25px rgba(244, 67, 54, 0.5); }
    }
    
    @keyframes ring-pulse {
      0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
    }

    /* Slide hover animation */
    .slide-hover {
      position: relative;
      overflow: hidden;
    }
    
    .slide-hover::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
      transition: left 0.5s ease;
      z-index: 2;
    }
    
    .slide-hover:hover::after {
      left: 100%;
    }

    /* Slide in animation for dropdown items */
    .slide-in {
      animation: slide-in 0.3s ease forwards;
      opacity: 0;
    }

    /* Progress bar */
    .nav-progress-bar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, #00bcd4, #4fc3f7);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.3s ease;
      z-index: 9999;
    }

    /* Ripple effect for nav items */
    .ripple-effect {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: scale(0);
      animation: ripple 0.6s linear;
      z-index: 1;
    }

    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }

    /* Dropdown overlay for mobile */
    .dropdown-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1040;
      display: none;
    }
    
    .dropdown-overlay.active {
      display: block;
    }

    /* Responsive Styles */
    @media (max-width: 991.98px) {
      .nav-links-container {
        margin-top: 1rem;
      }
      
      .nav-link-custom {
        margin: 0.25rem 0 !important;
      }
      
      .dropdown-menu {
        background: rgba(26, 35, 126, 0.95) !important;
        backdrop-filter: blur(10px);
      }
      
      .emergency-link {
        margin: 0.5rem 0 !important;
        justify-content: center;
      }
      
      .brand-subtitle {
        display: none;
      }
      
      /* Mobile dropdown improvements */
      .dropdown-overlay {
        display: none;
      }
      
      .dropdown-overlay.active {
        display: block;
      }
      
      .dropdown-menu.click-animation {
        animation: dropdown-mobile 0.3s ease;
      }
      
      @keyframes dropdown-mobile {
        0% { 
          opacity: 0; 
          transform: translateY(-10px); 
        }
        100% { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
    }

    @media (max-width: 576px) {
      .brand-title {
        font-size: 1.2rem;
      }
      
      .logo-wrapper {
        width: 40px;
        height: 40px;
      }
      
      .emergency-number {
        font-size: 0.9rem;
      }
    }

    /* Active state for mobile */
    .navbar-collapse.show {
      padding-bottom: 1rem;
    }
  `;

  // Function to handle nav item hover
  const handleNavHover = (navId) => {
    setHoveredNav(navId);
  };

  const handleNavLeave = () => {
    setHoveredNav(null);
  };

  // Handle dropdown click
  const handleDropdownClick = (dropdownName) => {
    toggleDropdown(dropdownName);
  };

  // Check if dropdown is active
  const isDropdownActive = (dropdownName) => {
    return clickedDropdown === dropdownName || hoveredDropdown === dropdownName;
  };

  return (
    <>
      <style>{styles}</style>
      
      {/* Dropdown overlay for mobile */}
      {(clickedDropdown && expanded) && (
        <div 
          className="dropdown-overlay active" 
          onClick={() => {
            setClickedDropdown(null);
            setHoveredDropdown(null);
          }}
        />
      )}
      
      <Navbar 
        bg="dark" 
        variant="dark" 
        expand="lg" 
        sticky="top"
        expanded={expanded}
        className={`custom-navbar ${scrolled ? 'scrolled' : ''}`}
      >
        <Container fluid="lg">
          {/* Logo and Brand */}
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center brand-container" onClick={() => {
            setExpanded(false);
            setClickedDropdown(null);
            setHoveredDropdown(null);
          }}>
            <div className="logo-wrapper">
              <img 
                src={logo} 
                alt="MedCare Logo" 
                className="brand-logo pulse-animation" 
              />
              <div className="logo-glow"></div>
            </div>
            <div className="brand-text ms-3">
              <h1 className="brand-title mb-0">MEDICAL CLINICS</h1>
              <p className="brand-subtitle mb-0">Your Health, Our Priority</p>
            </div>
          </Navbar.Brand>
      
          {/* Mobile Toggle Button */}
          <Navbar.Toggle 
            aria-controls="basic-navbar-nav" 
            onClick={() => {
              setExpanded(!expanded);
              if (expanded) {
                setClickedDropdown(null);
                setHoveredDropdown(null);
              }
            }}
            className="toggle-button"
          >
            <div className="hamburger-wrapper">
              {expanded ? (
                <FaTimes className="toggle-icon close-icon" />
              ) : (
                <FaBars className="toggle-icon hamburger-icon" />
              )}
            </div>
          </Navbar.Toggle>
      
          {/* Navigation Links */}
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="align-items-lg-center nav-links-container">
              
              {/* Navigation Items */}
              {navItems.map((item) => (
                <Nav.Link 
                  key={item.id}
                  as={Link} 
                  to={item.path} 
                  className={`nav-link-custom slide-hover nav-${item.id} ${hoveredNav === item.id ? 'nav-hovered' : ''}`}
                  onClick={() => {
                    setExpanded(false);
                    setClickedDropdown(null);
                    setHoveredDropdown(null);
                  }}
                  onMouseEnter={() => handleNavHover(item.id)}
                  onMouseLeave={handleNavLeave}
                >
                  <div className="nav-icon-wrapper">
                    {item.icon}
                    <div className="icon-bg"></div>
                  </div>
                  <span className="nav-text">{item.name}</span>
                  <div className="nav-underline"></div>
                </Nav.Link>
              ))}
      
              {/* Services Dropdown */}
              <div ref={servicesDropdownRef}>
                <NavDropdown
                  title={
                    <div 
                      className="dropdown-title-wrapper"
                      onClick={() => handleDropdownClick('services')}
                      onMouseEnter={() => {
                        if (!clickedDropdown) {
                          setHoveredDropdown('services');
                          setHoveredNav('services');
                        }
                      }}
                      onMouseLeave={() => {
                        if (!clickedDropdown) {
                          setHoveredDropdown(null);
                          setHoveredNav(null);
                        }
                      }}
                    >
                      <div className="nav-icon-wrapper">
                        <FaBriefcaseMedical className="nav-icon" />
                        <div className="icon-bg"></div>
                      </div>
                      <span className="nav-text">Services</span>
                      <FaChevronDown 
                        className={`dropdown-arrow ${isDropdownActive('services') ? 'rotated' : ''} ${clickedDropdown === 'services' ? 'click-rotate' : ''}`} 
                      />
                      <div className="nav-underline"></div>
                    </div>
                  }
                  id="services-dropdown"
                  align="end"
                  className={`custom-dropdown nav-services ${isDropdownActive('services') ? 'dropdown-active' : ''} ${hoveredNav === 'services' ? 'nav-hovered' : ''}`}
                  show={isDropdownActive('services')}
                  onMouseEnter={() => {
                    if (!clickedDropdown) {
                      setHoveredDropdown('services');
                      setHoveredNav('services');
                    }
                  }}
                  onMouseLeave={() => {
                    if (!clickedDropdown) {
                      setHoveredDropdown(null);
                      setHoveredNav(null);
                    }
                  }}
                  menuVariant="dark"
                >
                  <div className="dropdown-header">
                    <FaStethoscope className="me-2" />
                    <span>Our Medical Services</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  {services.map((service, index) => (
                    <NavDropdown.Item 
                      key={index}
                      as={Link} 
                      to={service.path} 
                      onClick={() => {
                        setExpanded(false);
                        setClickedDropdown(null);
                        setHoveredDropdown(null);
                        setHoveredNav(null);
                      }}
                      className="dropdown-item-custom slide-in"
                      style={{ 
                        animationDelay: `${index * 0.05}s`,
                        animationFillMode: 'forwards'
                      }}
                    >
                      <div className="service-item">
                        <div className="service-icon" style={{ color: service.color }}>
                          {service.icon}
                        </div>
                        <div className="service-text">
                          <span>{service.name}</span>
                          {service.badge && (
                            <Badge bg="danger" className="ms-2 badge-pulse">
                              {service.badge}
                            </Badge>
                          )}
                        </div>
                        <FaCaretRight className="service-arrow" />
                      </div>
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              </div>
      
              {/* Account Dropdown */}
              <div ref={accountDropdownRef}>
                <NavDropdown
                  title={
                    <div 
                      className="dropdown-title-wrapper"
                      onClick={() => handleDropdownClick('account')}
                      onMouseEnter={() => {
                        if (!clickedDropdown) {
                          setHoveredDropdown('account');
                          setHoveredNav('account');
                        }
                      }}
                      onMouseLeave={() => {
                        if (!clickedDropdown) {
                          setHoveredDropdown(null);
                          setHoveredNav(null);
                        }
                      }}
                    >
                      <div className="nav-icon-wrapper">
                        <FaUserCircle className="nav-icon" />
                        <div className="icon-bg"></div>
                      </div>
                      <span className="nav-text">Account</span>
                      <FaChevronDown 
                        className={`dropdown-arrow ${isDropdownActive('account') ? 'rotated' : ''} ${clickedDropdown === 'account' ? 'click-rotate' : ''}`} 
                      />
                      <div className="nav-underline"></div>
                    </div>
                  }
                  id="account-dropdown"
                  align="end"
                  className={`nav-account ${isDropdownActive('account') ? 'dropdown-active' : ''} ${hoveredNav === 'account' ? 'nav-hovered' : ''}`}
                  show={isDropdownActive('account')}
                  onMouseEnter={() => {
                    if (!clickedDropdown) {
                      setHoveredDropdown('account');
                      setHoveredNav('account');
                    }
                  }}
                  onMouseLeave={() => {
                    if (!clickedDropdown) {
                      setHoveredDropdown(null);
                      setHoveredNav(null);
                    }
                  }}
                >
                  <div className="dropdown-header">
                    <FaUser className="me-2" />
                    <span>Account Management</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  
                  {!isLoggedIn ? (
                    <>
                      <NavDropdown.Item 
                        as={Link} 
                        to="/login" 
                        onClick={() => {
                          setExpanded(false);
                          setClickedDropdown(null);
                          setHoveredDropdown(null);
                          setHoveredNav(null);
                        }}
                        className="dropdown-item-custom slide-in"
                        style={{ animationDelay: '0s' }}
                      >
                        <div className="account-item">
                          <FaSignInAlt className="me-2 text-success" />
                          <span>Login</span>
                        </div>
                      </NavDropdown.Item>
                      <NavDropdown.Item 
                        as={Link} 
                        to="/signup" 
                        onClick={() => {
                          setExpanded(false);
                          setClickedDropdown(null);
                          setHoveredDropdown(null);
                          setHoveredNav(null);
                        }}
                        className="dropdown-item-custom slide-in"
                        style={{ animationDelay: '0.05s' }}
                      >
                        <div className="account-item">
                          <FaUserPlus className="me-2 text-primary" />
                          <span>Sign Up</span>
                        </div>
                      </NavDropdown.Item>
                    </>
                  ) : (
                    <>
                      <NavDropdown.Item 
                        as={Link} 
                        to="/profile" 
                        onClick={() => {
                          setExpanded(false);
                          setClickedDropdown(null);
                          setHoveredDropdown(null);
                          setHoveredNav(null);
                        }}
                        className="dropdown-item-custom slide-in"
                        style={{ animationDelay: '0s' }}
                      >
                        <div className="account-item">
                          <FaUserCircle className="me-2 text-info" />
                          <span>My Profile</span>
                        </div>
                      </NavDropdown.Item>
                      <NavDropdown.Item 
                        onClick={() => {
                          handleLogout();
                          setHoveredDropdown(null);
                          setHoveredNav(null);
                        }}
                        className="dropdown-item-custom slide-in logout-item"
                        style={{ animationDelay: '0.05s' }}
                      >
                        <div className="account-item">
                          <FaSignOutAlt className="me-2 text-danger" />
                          <span>Logout</span>
                        </div>
                      </NavDropdown.Item>
                    </>
                  )}
                </NavDropdown>
              </div>
      
              {/* Emergency Contact */}
              <Nav.Link
                href="tel:1234567890"
                className="nav-link-custom emergency-link pulse-glow"
                onClick={() => {
                  setExpanded(false);
                  setClickedDropdown(null);
                  setHoveredDropdown(null);
                }}
                onMouseEnter={() => setHoveredNav('emergency')}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <div className="emergency-wrapper">
                  <div className="phone-icon-wrapper">
                    <FaPhoneAlt className="phone-icon" />
                    <div className="phone-ring"></div>
                  </div>
                  <div className="emergency-text">
                    <div className="emergency-label">Emergency</div>
                    <div className="emergency-number">044-24935566</div>
                  </div>
                </div>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}