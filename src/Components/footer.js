// Footer Component - Separated from Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaClock, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="py-5" style={{ backgroundColor: '#232f66' }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="text-uppercase mb-4 text-white">About MedCare</h5>
            <p className="text-white-50">
              MedCare Clinic has been providing exceptional healthcare services
              since 2003 with a commitment to excellence in patient care.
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
          </div>
          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase mb-4 text-white">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/Doctor" className="text-white-50 text-decoration-none">Doctors</Link>
              </li>
              <li className="mb-2">
                <Link to="/Medicalrecords" className="text-white-50 text-decoration-none">Records</Link>
              </li>
              <li className="mb-2">
                <Link to="/Profile" className="text-white-50 text-decoration-none">Profile</Link>
              </li>
              <li className="mb-2">
                <Link to="/Login" className="text-white-50 text-decoration-none">Login</Link>
              </li>
              <li>
                <Link to="/Signup" className="text-white-50 text-decoration-none">Sign Up</Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase mb-4 text-white">Our Services</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/ExpertConsultation" className="text-white-50 text-decoration-none">Expert Consultation</a>
              </li>
              <li className="mb-2">
                <a href="/Cardiology" className="text-white-50 text-decoration-none">Cardiology</a>
              </li>
              <li className="mb-2">
                <a href="/EmergencyCare" className="text-white-50 text-decoration-none">Emergency Care</a>
              </li>
              <li className="mb-2">
                <a href="/SurgicalServices" className="text-white-50 text-decoration-none">Surgical Services</a>
              </li>
              <li>
                <a href="/PreventiveCare" className="text-white-50 text-decoration-none">Preventive Care</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="text-uppercase mb-4 text-white">Contact Info</h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2 d-flex align-items-center">
                <FaMapMarkerAlt className="me-2 text-white" />
                <span>123 Medical Drive, Health City</span>
              </li>
              <li className="mb-2 d-flex align-items-center">
                <FaPhoneAlt className="me-2 text-white" />
                <span>(123) 456-7890</span>
              </li>
              <li className="mb-2 d-flex align-items-center">
                <FaClock className="me-2 text-white" />
                <span>Mon-Fri: 8AM - 8PM</span>
              </li>
              <li className="d-flex align-items-center">
                <FaEnvelope className="me-2 text-white" />
                <span>info@medcareclinic.com</span>
              </li>
            </ul>
          </div>
        </div>
        <hr className="my-4 opacity-25 bg-white" />
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0 text-white-50">
              &copy; {new Date().getFullYear()} MedCare Clinic. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0">
              <a href="#" className="text-white-50 text-decoration-none me-3">Privacy Policy</a>
              <a href="#" className="text-white-50 text-decoration-none">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}