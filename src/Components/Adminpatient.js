import React from 'react';
import { FaEdit, FaTrash, FaSearch, FaPlus, FaIdCard, FaTransgender, FaBirthdayCake, FaPhone, FaMapMarkerAlt, FaPrint, FaBars, FaFileInvoiceDollar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { mainContentStyle } from '../Components/SharedStyles';
import AdminNavigation from '../Components/AdminNavigation'; // Import AdminNavigation
import '../image/Red Simple Medical Health Logo.png';

export default function Adminpatient() { // Changed function name to Adminpatient
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [patients, setPatients] = React.useState([
    { id: 1, name: 'John Smith', gender: 'Male', dob: '1985-03-15', address: '123 Main St, City', phone: '(555) 123-4567', email: 'john.smith@example.com', bloodType: 'A+', insurance: 'Blue Cross' },
    { id: 2, name: 'Maria Garcia', gender: 'Female', dob: '1990-07-22', address: '456 Oak Ave, Town', phone: '(555) 987-6543', email: 'maria.g@example.com', bloodType: 'O-', insurance: 'Medicare' },
    { id: 3, name: 'David Kim', gender: 'Male', dob: '1978-11-30', address: '789 Pine Rd, Village', phone: '(555) 456-7890', email: 'david.k@example.com', bloodType: 'B+', insurance: 'United Health' },
    { id: 4, name: 'Sarah Johnson', gender: 'Female', dob: '1995-05-10', address: '321 Elm Blvd, County', phone: '(555) 789-0123', email: 'sarah.j@example.com', bloodType: 'AB+', insurance: 'Aetna' },
  ]);
  const [formData, setFormData] = React.useState({
    id: '',
    name: '',
    gender: 'Male',
    dob: '',
    address: '',
    phone: '',
    email: '',
    bloodType: 'A+',
    insurance: ''
  });
  const [isEditing, setIsEditing] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedPatient, setSelectedPatient] = React.useState(null);
  const [showBill, setShowBill] = React.useState(false);
  
  // Add window width state for responsive sidebar
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setPatients(patients.map(patient => patient.id === formData.id ? formData : patient));
    } else {
      const newPatient = { ...formData, id: patients.length + 1 };
      setPatients([...patients, newPatient]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      gender: 'Male',
      dob: '',
      address: '',
      phone: '',
      email: '',
      bloodType: 'A+',
      insurance: ''
    });
    setIsEditing(false);
  };

  const editPatient = (patient) => {
    setFormData(patient);
    setIsEditing(true);
  };

  const deletePatient = (id) => {
    setPatients(patients.filter(patient => patient.id !== id));
  };

  const generateBill = (patient) => {
    setSelectedPatient(patient);
    setShowBill(true);
  };

  const printBill = () => {
    const printContent = document.getElementById('bill-content').innerHTML;
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    setShowBill(false);
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sample bill data
  const billItems = [
    { id: 1, description: 'Consultation Fee', amount: 150.00 },
    { id: 2, description: 'Blood Test', amount: 75.50 },
    { id: 3, description: 'X-Ray', amount: 120.00 },
    { id: 4, description: 'Medication', amount: 45.25 },
  ];

  const subtotal = billItems.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      backgroundColor: '#f8f9fa',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Sidebar - Using AdminNavigation component */}
      <AdminNavigation 
        sidebarCollapsed={sidebarCollapsed}
        windowWidth={windowWidth}
        setSidebarCollapsed={setSidebarCollapsed}
      />

      {/* Main Content Area */}
      <div style={{
        ...mainContentStyle,
        flex: 1,
        padding: windowWidth < 768 ? '15px' : '30px',
        overflowY: 'auto',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        marginLeft: windowWidth < 768 && !sidebarCollapsed ? '280px' : '0',
        transition: 'margin-left 0.3s ease'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center', 
          marginBottom: '30px',
          padding: '15px 20px',
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              style={{
                background: 'linear-gradient(135deg, #3a4a8a 0%, #232f66 100%)',
                border: 'none',
                cursor: 'pointer',
                marginRight: '20px',
                fontSize: '18px',
                color: '#fff',
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 5px rgba(58, 74, 138, 0.3)',
                transition: 'all 0.2s ease'
              }}
            >
              <FaBars />
            </button>
            <h2 style={{ 
              color: '#232f66', 
              margin: 0,
              fontSize: windowWidth < 768 ? '22px' : '28px',
              fontWeight: '700',
              background: 'linear-gradient(to right, #3a4a8a, #4a6cc9)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Patient Management
            </h2>
          </div>
        </div>
        
        {/* Patient Form */}
        <div style={{
          marginBottom: '30px'
        }}>
          {/* Form Card */}
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '25px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
            width: '100%'
          }}>
            <h3 style={{
              color: '#232f66',
              margin: '0 0 20px 0',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              {isEditing ? "Edit Patient" : "Add New Patient"}
            </h3>
            
            <form onSubmit={handleSubmit}>
              {/* First Row */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: windowWidth < 768 ? '1fr' : 'repeat(3, 1fr)',
                gap: '15px',
                marginBottom: '15px'
              }}>
                <div>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </div>
                
                <div>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      backgroundColor: '#fff',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </div>
              </div>
              
              {/* Second Row */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: windowWidth < 768 ? '1fr' : 'repeat(2, 1fr)',
                gap: '15px',
                marginBottom: '15px'
              }}>
                <div>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="(555) 123-4567"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </div>
                
                <div>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john.doe@example.com"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </div>
              </div>
              
              {/* Third Row */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: windowWidth < 768 ? '1fr' : 'repeat(3, 1fr)',
                gap: '15px',
                marginBottom: '20px'
              }}>
                <div>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Blood Type</label>
                  <select
                    name="bloodType"
                    value={formData.bloodType}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      backgroundColor: '#fff',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
                
                <div style={{ gridColumn: windowWidth < 768 ? '1' : 'span 2' }}>
                  <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Insurance Provider</label>
                  <input
                    type="text"
                    name="insurance"
                    value={formData.insurance}
                    onChange={handleInputChange}
                    placeholder="Blue Cross Blue Shield"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d3e2',
                      marginTop: '5px',
                      fontSize: '14px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </div>
              </div>
              
              {/* Address Field (Full Width) */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontWeight: 600, color: '#3a4a8a', fontSize: '14px' }}>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  placeholder="123 Main St, City, State ZIP"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #d1d3e2',
                    marginTop: '5px',
                    fontSize: '14px',
                    transition: 'all 0.3s ease'
                  }}
                />
              </div>
              
              {/* Form Action Buttons */}
              <div style={{ 
                display: 'flex', 
                gap: '12px', 
                marginTop: '25px',
                paddingTop: '20px',
                borderTop: '1px solid #e3e6f0'
              }}>
                <button
                  type="submit"
                  style={{
                    padding: '12px 28px',
                    background: 'linear-gradient(135deg, #3a4a8a 0%, #232f66 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <FaPlus style={{ fontSize: '14px' }} />
                  {isEditing ? "Update Patient" : "Add Patient"}
                </button>
                
                {isEditing && (
                  <button
                    type="button"
                    onClick={resetForm}
                    style={{
                      padding: '12px 28px',
                      backgroundColor: '#fff',
                      color: '#e74a3b',
                      border: '2px solid #e74a3b',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '15px',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
                
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    padding: '12px 20px',
                    backgroundColor: '#fff',
                    color: '#5a5c69',
                    border: '1px solid #d1d3e2',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                    marginLeft: 'auto'
                  }}
                >
                  Clear Form
                </button>
              </div>
            </form>
          </div>
        </div>
        {/* End Patient Form */}

        {/* Patients Table */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: windowWidth < 768 ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: windowWidth < 768 ? 'flex-start' : 'center',
            marginBottom: '20px',
            gap: windowWidth < 768 ? '15px' : '0'
          }}>
            <div>
              <h3 style={{
                color: '#232f66',
                margin: '0',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                Patient Records
              </h3>
              <p style={{ color: '#6c757d', fontSize: '14px', marginTop: '5px' }}>
                Total Patients: <span style={{ color: '#1cc88a', fontWeight: '600' }}>{patients.length}</span>
              </p>
            </div>
            
            <div style={{
              position: 'relative',
              width: windowWidth < 768 ? '100%' : '300px'
            }}>
              <input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 15px 10px 40px',
                  borderRadius: '8px',
                  border: '1px solid #d1d3e2',
                  fontSize: '14px',
                  transition: 'all 0.3s ease'
                }}
              />
              <FaSearch style={{
                position: 'absolute',
                left: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#5a5c69'
              }} />
            </div>
          </div>
          
          <div style={{
            overflowX: 'auto'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{
                  backgroundColor: '#f8f9fc',
                  borderBottom: '1px solid #e3e6f0'
                }}>
                  <th style={{
                    padding: '12px 15px',
                    textAlign: 'left',
                    color: '#5a5c69',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>ID</th>
                  <th style={{
                    padding: '12px 15px',
                    textAlign: 'left',
                    color: '#5a5c69',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Patient Name</th>
                  <th style={{
                    padding: '12px 15px',
                    textAlign: 'left',
                    color: '#5a5c69',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Details</th>
                  <th style={{
                    padding: '12px 15px',
                    textAlign: 'left',
                    color: '#5a5c69',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Contact</th>
                  <th style={{
                    padding: '12px 15px',
                    textAlign: 'left',
                    color: '#5a5c69',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Medical Info</th>
                  <th style={{
                    padding: '12px 15px',
                    textAlign: 'right',
                    color: '#5a5c69',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map(patient => (
                  <tr key={patient.id} style={{
                    borderBottom: '1px solid #e3e6f0'
                  }}>
                    <td style={{
                      padding: '12px 15px',
                      color: '#5a5c69',
                      fontSize: '14px'
                    }}>{patient.id}</td>
                    <td style={{
                      padding: '12px 15px',
                      color: '#2e3a59',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>{patient.name}</td>
                    <td style={{
                      padding: '12px 15px',
                      color: '#5a5c69',
                      fontSize: '14px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                        <FaTransgender style={{ color: '#858796' }} />
                        <span>{patient.gender}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaBirthdayCake style={{ color: '#858796' }} />
                        <span>{patient.dob}</span>
                      </div>
                    </td>
                    <td style={{
                      padding: '12px 15px',
                      color: '#5a5c69',
                      fontSize: '14px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                        <FaPhone style={{ color: '#858796' }} />
                        <span>{patient.phone}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                        <FaIdCard style={{ color: '#858796' }} />
                        <span>{patient.email}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaMapMarkerAlt style={{ color: '#858796' }} />
                        <span>{patient.address}</span>
                      </div>
                    </td>
                    <td style={{
                      padding: '12px 15px',
                      fontSize: '14px'
                    }}>
                      <div style={{ marginBottom: '5px' }}>
                        <span style={{ fontWeight: '600' }}>Blood Type: </span>
                        <span style={{
                          display: 'inline-block',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: '#f8d7da',
                          color: '#842029'
                        }}>
                          {patient.bloodType}
                        </span>
                      </div>
                      <div>
                        <span style={{ fontWeight: '600' }}>Insurance: </span>
                        <span>{patient.insurance || 'None'}</span>
                      </div>
                    </td>
                    <td style={{
                      padding: '12px 15px',
                      textAlign: 'right'
                    }}>
                      <button
                        onClick={() => editPatient(patient)}
                        style={{
                          backgroundColor: '#f8f9fc',
                          border: '1px solid #d1d3e2',
                          color: '#3a4a8a',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          marginRight: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => deletePatient(patient.id)}
                        style={{
                          backgroundColor: '#f8f9fc',
                          border: '1px solid #d1d3e2',
                          color: '#e74a3b',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <FaTrash />
                      </button>
                      <button
                        onClick={() => generateBill(patient)}
                        style={{
                          backgroundColor: '#f8f9fc',
                          border: '1px solid #d1d3e2',
                          color: '#1cc88a',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          marginLeft: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <FaFileInvoiceDollar />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bill Modal */}
      {showBill && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            width: '80%',
            maxWidth: '800px',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '30px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)'
          }}>
            <div id="bill-content">
              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h2 style={{ color: '#3a4a8a', marginBottom: '5px' }}>Medical Center</h2>
                <p style={{ color: '#6c757d', marginTop: '0' }}>123 Hospital St, Medical City</p>
                <p style={{ color: '#6c757d' }}>Phone: (555) 123-4567 | Email: info@medicalcenter.com</p>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <div>
                  <h3 style={{ color: '#3a4a8a', marginBottom: '10px' }}>Patient Information</h3>
                  <p style={{ margin: '5px 0' }}><strong>Name:</strong> {selectedPatient.name}</p>
                  <p style={{ margin: '5px 0' }}><strong>Gender:</strong> {selectedPatient.gender}</p>
                  <p style={{ margin: '5px 0' }}><strong>DOB:</strong> {selectedPatient.dob}</p>
                  <p style={{ margin: '5px 0' }}><strong>Insurance:</strong> {selectedPatient.insurance || 'None'}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <h3 style={{ color: '#3a4a8a', marginBottom: '10px' }}>Invoice</h3>
                  <p style={{ margin: '5px 0' }}><strong>Invoice #:</strong> {Math.floor(Math.random() * 10000)}</p>
                  <p style={{ margin: '5px 0' }}><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                  <p style={{ margin: '5px 0' }}><strong>Due Date:</strong> {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div style={{ marginBottom: '30px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fc', borderBottom: '2px solid #e3e6f0' }}>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Item</th>
                      <th style={{ padding: '12px', textAlign: 'right' }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {billItems.map(item => (
                      <tr key={item.id} style={{ borderBottom: '1px solid #e3e6f0' }}>
                        <td style={{ padding: '12px' }}>{item.description}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>${item.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div style={{ textAlign: 'right', marginBottom: '30px' }}>
                <p style={{ margin: '5px 0' }}><strong>Subtotal:</strong> ${subtotal.toFixed(2)}</p>
                <p style={{ margin: '5px 0' }}><strong>Tax (8%):</strong> ${tax.toFixed(2)}</p>
                <p style={{ margin: '5px 0', fontSize: '18px', fontWeight: 'bold', color: '#3a4a8a' }}>
                  <strong>Total:</strong> ${total.toFixed(2)}
                </p>
              </div>
              
              <div style={{ borderTop: '1px dashed #dee2e6', paddingTop: '20px', marginBottom: '20px' }}>
                <p style={{ color: '#6c757d', textAlign: 'center' }}>
                  Thank you for choosing our medical services. Please make payment within 30 days.
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
              <button
                onClick={() => setShowBill(false)}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#e74a3b',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
              >
                Close
              </button>
              <button
                onClick={printBill}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#3a4a8a',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FaPrint /> Print Bill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}