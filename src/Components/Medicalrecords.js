import React from "react";
import "../css/medicalrecord.css";
import { Container, Button, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { 
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock
} from "react-icons/fa";
import Navigation from './Navigation';
import Footer from '../Components/footer'; // Import the Footer component

function MedicalRecords() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("currentUser");

  const records = [
    // Example records (add your own or leave empty)
    // {
    //   id: 1,
    //   date: "2024-05-01",
    //   patient: "John Doe",
    //   doctor: "Dr. Sarah Johnson",
    //   diagnosis: "Hypertension",
    //   prescription: "Amlodipine 5mg daily"
    // }
  ];

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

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

      <div className="medical-records-container">
        <div className="medical-card">
          <div className="card-header">
            <h2>Medical Records</h2>
            <p>Patient health history and treatment details</p>
          </div>
          
          <div className="table-container">
            <table className="medical-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Diagnosis</th>
                  <th>Prescription</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record, index) => (
                  <tr 
                    key={record.id}
                    className="table-row"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <td>{record.date}</td>
                    <td className="patient-cell">{record.patient}</td>
                    <td>{record.doctor}</td>
                    <td>
                      <span className={`diagnosis-tag diagnosis-${record.diagnosis.replace(/\s+/g, '-').toLowerCase()}`}>
                        {record.diagnosis}
                      </span>
                    </td>
                    <td className="prescription-cell">
                      <div className="prescription-content">
                        {record.prescription}
                        <span className="prescription-icon">💊</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {records.length === 0 && (
            <div className="empty-state">
              <p>No medical records found</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer - Now imported as separate component */}
      <Footer />

      <style>{`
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
      `}</style>
    </>
  );
}

export default MedicalRecords;