import React from 'react';
import { FaEdit, FaTrash, FaSearch, FaPlus, FaBars, FaUserMd, FaStethoscope, FaEnvelope, FaPhone, FaCalendarCheck } from 'react-icons/fa';
import { mainContentStyle } from '../Components/SharedStyles';
import AdminNavigation from '../Components/AdminNavigation';

export default function Admindoctor() {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [doctors, setDoctors] = React.useState([
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiology', email: 'sarah.j@example.com', phone: '(555) 123-4567', status: 'Active' },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology', email: 'michael.c@example.com', phone: '(555) 987-6543', status: 'Active' },
    { id: 3, name: 'Dr. Emily Wilson', specialty: 'Pediatrics', email: 'emily.w@example.com', phone: '(555) 456-7890', status: 'On Leave' },
    { id: 4, name: 'Dr. Robert Davis', specialty: 'Orthopedics', email: 'robert.d@example.com', phone: '(555) 789-0123', status: 'Active' },
  ]);
  const [formData, setFormData] = React.useState({
    id: '',
    name: '',
    specialty: '',
    email: '',
    phone: '',
    status: 'Active'
  });
  const [isEditing, setIsEditing] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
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
      setDoctors(doctors.map(doctor => doctor.id === formData.id ? formData : doctor));
    } else {
      const newDoctor = { ...formData, id: doctors.length + 1 };
      setDoctors([...doctors, newDoctor]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      specialty: '',
      email: '',
      phone: '',
      status: 'Active'
    });
    setIsEditing(false);
  };

  const editDoctor = (doctor) => {
    setFormData(doctor);
    setIsEditing(true);
  };

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter(doctor => doctor.id !== id));
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      backgroundColor: '#f8f9fa',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Sidebar */}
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
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '30px',
          padding: '15px 20px',
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
        }}>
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
            Doctor Management
          </h2>
        </div>
        
        {/* Doctor Form - Updated Design */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
          marginBottom: '30px',
          border: '1px solid #e3e6f0'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '25px'
          }}>
            <h3 style={{
              color: '#232f66',
              margin: '0',
              fontSize: '20px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              {isEditing ? <FaEdit style={{ color: '#3a4a8a' }} /> : <FaPlus style={{ color: '#3a4a8a' }} />}
              {isEditing ? 'Edit Doctor Information' : 'Add New Doctor'}
            </h3>
            
            {/* Form Buttons moved here - inside the form section */}
            <div style={{
              display: 'flex',
              gap: '15px'
            }}>
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#f8f9fc',
                    color: '#e74a3b',
                    border: '1px solid #e74a3b',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    minWidth: '120px',
                    justifyContent: 'center'
                  }}
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="submit"
                form="doctorForm"
                style={{
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg, #3a4a8a 0%, #232f66 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  minWidth: '140px',
                  justifyContent: 'center',
                  boxShadow: '0 2px 5px rgba(58, 74, 138, 0.3)',
                  ':hover': {
                    boxShadow: '0 4px 8px rgba(58, 74, 138, 0.4)',
                    transform: 'translateY(-1px)'
                  }
                }}
              >
                {isEditing ? 'Update Doctor' : 'Add New Doctor'}
              </button>
            </div>
          </div>
          
          <form id="doctorForm" onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: windowWidth < 768 ? '1fr' : 'repeat(2, 1fr)',
              gap: '25px',
              marginBottom: '20px'
            }}>
              {/* Name Field */}
              <div style={{
                backgroundColor: '#f8f9fc',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e3e6f0'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #4a6cc9 0%, #3a4a8a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}>
                    <FaUserMd />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#232f66',
                      fontSize: '14px',
                      fontWeight: '600',
                      marginBottom: '5px'
                    }}>
                      Full Name
                    </label>
                    <p style={{
                      margin: 0,
                      color: '#858796',
                      fontSize: '12px'
                    }}>
                      Enter doctor's full name
                    </p>
                  </div>
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Dr. John Smith"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid #d1d3e2',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#fff',
                    ':focus': {
                      outline: 'none',
                      borderColor: '#3a4a8a',
                      boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                    }
                  }}
                />
              </div>
              
              {/* Specialty Field */}
              <div style={{
                backgroundColor: '#f8f9fc',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e3e6f0'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #4a6cc9 0%, #3a4a8a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}>
                    <FaStethoscope />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#232f66',
                      fontSize: '14px',
                      fontWeight: '600',
                      marginBottom: '5px'
                    }}>
                      Specialty
                    </label>
                    <p style={{
                      margin: 0,
                      color: '#858796',
                      fontSize: '12px'
                    }}>
                      Doctor's medical specialty
                    </p>
                  </div>
                </div>
                <input
                  type="text"
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleInputChange}
                  required
                  placeholder="Cardiology, Neurology, etc."
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid #d1d3e2',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#fff'
                  }}
                />
              </div>
              
              {/* Email Field */}
              <div style={{
                backgroundColor: '#f8f9fc',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e3e6f0'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #4a6cc9 0%, #3a4a8a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}>
                    <FaEnvelope />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#232f66',
                      fontSize: '14px',
                      fontWeight: '600',
                      marginBottom: '5px'
                    }}>
                      Email Address
                    </label>
                    <p style={{
                      margin: 0,
                      color: '#858796',
                      fontSize: '12px'
                    }}>
                      Professional email address
                    </p>
                  </div>
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="doctor@hospital.com"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid #d1d3e2',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#fff'
                  }}
                />
              </div>
              
              {/* Phone Field */}
              <div style={{
                backgroundColor: '#f8f9fc',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e3e6f0'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #4a6cc9 0%, #3a4a8a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}>
                    <FaPhone />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#232f66',
                      fontSize: '14px',
                      fontWeight: '600',
                      marginBottom: '5px'
                    }}>
                      Phone Number
                    </label>
                    <p style={{
                      margin: 0,
                      color: '#858796',
                      fontSize: '12px'
                    }}>
                      Contact phone number
                    </p>
                  </div>
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="(555) 123-4567"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid #d1d3e2',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#fff'
                  }}
                />
              </div>
              
              {/* Status Field */}
              <div style={{
                backgroundColor: '#f8f9fc',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e3e6f0',
                gridColumn: windowWidth < 768 ? 'span 1' : 'span 2'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #4a6cc9 0%, #3a4a8a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}>
                    <FaCalendarCheck />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#232f66',
                      fontSize: '14px',
                      fontWeight: '600',
                      marginBottom: '5px'
                    }}>
                      Status
                    </label>
                    <p style={{
                      margin: 0,
                      color: '#858796',
                      fontSize: '12px'
                    }}>
                      Current working status
                    </p>
                  </div>
                </div>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid #d1d3e2',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#fff',
                    maxWidth: '300px'
                  }}
                >
                  <option value="Active">🟢 Active</option>
                  <option value="On Leave">🟡 On Leave</option>
                  <option value="Inactive">🔴 Inactive</option>
                </select>
              </div>
            </div>
          </form>
        </div>
        
        {/* Doctors Table */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e3e6f0'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <h3 style={{
              color: '#232f66',
              margin: '0',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              Doctor List ({filteredDoctors.length})
            </h3>
            
            <div style={{
              position: 'relative',
              width: windowWidth < 768 ? '100%' : '300px'
            }}>
              <input
                type="text"
                placeholder="Search by name, specialty, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 15px 12px 45px',
                  borderRadius: '8px',
                  border: '1px solid #d1d3e2',
                  fontSize: '14px',
                  transition: 'all 0.3s ease',
                  backgroundColor: '#f8f9fc',
                  ':focus': {
                    outline: 'none',
                    borderColor: '#3a4a8a',
                    boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                    backgroundColor: '#fff'
                  }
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
            overflowX: 'auto',
            borderRadius: '8px',
            border: '1px solid #e3e6f0'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              minWidth: '800px'
            }}>
              <thead>
                <tr style={{
                  backgroundColor: '#f8f9fc',
                  borderBottom: '2px solid #e3e6f0'
                }}>
                  <th style={{
                    padding: '15px',
                    textAlign: 'left',
                    color: '#232f66',
                    fontWeight: '600',
                    fontSize: '14px',
                    whiteSpace: 'nowrap'
                  }}>ID</th>
                  <th style={{
                    padding: '15px',
                    textAlign: 'left',
                    color: '#232f66',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Doctor Name</th>
                  <th style={{
                    padding: '15px',
                    textAlign: 'left',
                    color: '#232f66',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Specialty</th>
                  <th style={{
                    padding: '15px',
                    textAlign: 'left',
                    color: '#232f66',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Contact Information</th>
                  <th style={{
                    padding: '15px',
                    textAlign: 'left',
                    color: '#232f66',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Status</th>
                  <th style={{
                    padding: '15px',
                    textAlign: 'center',
                    color: '#232f66',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDoctors.map(doctor => (
                  <tr key={doctor.id} style={{
                    borderBottom: '1px solid #e3e6f0',
                    transition: 'all 0.2s ease',
                    ':hover': {
                      backgroundColor: '#f8f9fc'
                    }
                  }}>
                    <td style={{
                      padding: '15px',
                      color: '#5a5c69',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>#{doctor.id.toString().padStart(3, '0')}</td>
                    <td style={{
                      padding: '15px',
                      color: '#2e3a59',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>{doctor.name}</td>
                    <td style={{
                      padding: '15px',
                      color: '#5a5c69',
                      fontSize: '14px'
                    }}>{doctor.specialty}</td>
                    <td style={{
                      padding: '15px',
                      color: '#5a5c69',
                      fontSize: '14px'
                    }}>
                      <div style={{ fontWeight: '500' }}>{doctor.email}</div>
                      <div style={{ color: '#858796', fontSize: '13px', marginTop: '5px' }}>{doctor.phone}</div>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontWeight: '600',
                        fontSize: '12px',
                        backgroundColor: doctor.status === 'Active' ? '#e7f6ec' : 
                                         doctor.status === 'On Leave' ? '#fff8e1' : '#ffeaea',
                        color: doctor.status === 'Active' ? '#0f5132' : 
                               doctor.status === 'On Leave' ? '#856404' : '#721c24',
                        border: doctor.status === 'Active' ? '1px solid #d1e7dd' : 
                                doctor.status === 'On Leave' ? '1px solid #fff3cd' : '1px solid #f8d7da'
                      }}>
                        {doctor.status === 'Active' ? '🟢' : doctor.status === 'On Leave' ? '🟡' : '🔴'}
                        {doctor.status}
                      </span>
                    </td>
                    <td style={{
                      padding: '15px',
                      textAlign: 'center'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '8px'
                      }}>
                        <button
                          onClick={() => editDoctor(doctor)}
                          style={{
                            backgroundColor: '#e7f0ff',
                            border: '1px solid #4a6cc9',
                            color: '#3a4a8a',
                            borderRadius: '6px',
                            padding: '8px 12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontSize: '13px',
                            fontWeight: '600',
                            ':hover': {
                              backgroundColor: '#3a4a8a',
                              color: '#fff',
                              transform: 'translateY(-1px)'
                            }
                          }}
                        >
                          <FaEdit /> Edit
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${doctor.name}?`)) {
                              deleteDoctor(doctor.id);
                            }
                          }}
                          style={{
                            backgroundColor: '#ffeaea',
                            border: '1px solid #e74a3b',
                            color: '#e74a3b',
                            borderRadius: '6px',
                            padding: '8px 12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontSize: '13px',
                            fontWeight: '600',
                            ':hover': {
                              backgroundColor: '#e74a3b',
                              color: '#fff',
                              transform: 'translateY(-1px)'
                            }
                          }}
                        >
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredDoctors.length === 0 && (
              <div style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: '#858796',
                fontSize: '14px'
              }}>
                No doctors found matching your search criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}