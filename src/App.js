import React from "react";
import { BrowserRouter as Router, Routes, Route,  } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from "./Components/Home";
import Doctor from "./Components/Doctor";
import MedicalRecords from "./Components/Medicalrecords";
import Profile from "./Components/Profile";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Nav from "./Components/Navigation";
import Footer from "./Components/footer";
import Adminhome from "./Components/Adminhome"; 
import Adminpatient from "./Components/Adminpatient";
import Admindoctor from "./Components/Admindoctor";
import Adminappiontment from "./Components/Adminappiontment"; 
import Adminpay from "./Components/Adminpay"; 
import Adminmedical from "./Components/Adminmedical";
import ProtectedRoute from "./Components/ProtectedRoute";
import ExpertConsultation from "./Components/ExpertConsultation";
import Cardiology from "./Components/Cardiology";
import EmergencyCare from "./Components/EmergencyCare";
import SurgicalServices from "./Components/SurgicalServices";
import AmbulanceBooking from "./Components/AmbulanceBooking";
import Pediatrics from "./Components/Pediatrics";
import DiagnosticImaging from "./Components/DiagnosticImaging";
import OnlineConsultation from "./Components/OnlineConsultation";
import Homecare from "./Components/Homecare";
import Logout from "./Components/Logout";
import axios from "axios";
import './App.css';

function App() {
  return (
    
    <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nav" element={<Nav />} />
          <Route path="/doctor" element={<Doctor />} />
          <Route path="/medicalrecords" element={<MedicalRecords />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/adminhome" element={<Adminhome />} />
          <Route path="/adminpatient" element={<Adminpatient />} />
          <Route path="/admindoctor" element={<Admindoctor />} />
          <Route path="/adminappiontment" element={<Adminappiontment />} />
          <Route path="/adminpay" element={<Adminpay />} />
          <Route path="/adminmedical" element={<Adminmedical />} />
          <Route path="/expertconsultation" element={<ExpertConsultation />} />
          <Route path="/cardiology" element={<Cardiology />} />
          <Route path="/emergencycare" element={<EmergencyCare />} />
          <Route path="/surgicalservices" element={<SurgicalServices />} />
          <Route path="/ProtectedRoute" element={<ProtectedRoute />}/>
          <Route path="/ambulancebooking" element={<AmbulanceBooking />} />
          <Route path="/pediatrics" element={<Pediatrics />} />
          <Route path="/diagnosticimaging" element={<DiagnosticImaging />} />
          <Route path="/onlineconsultation" element={<OnlineConsultation />} />
          <Route path="/homecare" element={<Homecare />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/footer" element={<Footer />} />
        </Routes>
    </Router>

    
  );
}

export default App;