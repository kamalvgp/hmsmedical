import React, { useState, useEffect } from 'react';
import { 
  FaEdit, FaTrash, FaSearch, FaPlus, FaNotesMedical, FaPills,
  FaUserInjured, FaUserMd, FaAllergies, FaFilePrescription, FaStethoscope, 
  FaUser, FaCalendarDay, FaDiagnoses, FaCapsules, FaExclamationTriangle, 
  FaClipboard, FaFileMedical, FaHeartbeat, FaChartLine, FaHistory, FaEye, FaFileDownload
} from 'react-icons/fa';
import { mainContentStyle } from '../Components/SharedStyles';
import AdminNavigation from '../Components/AdminNavigation';

export default function Adminmedical() {
  const [medicalRecords, setMedicalRecords] = useState([
    { 
      id: 1, 
      patientName: 'John Smith', 
      doctorName: 'Dr. Sarah Johnson', 
      date: '2023-06-10', 
      diagnosis: 'Hypertension', 
      treatment: 'Lisinopril 10mg daily', 
      medications: 'Lisinopril, Hydrochlorothiazide', 
      allergies: 'Penicillin', 
      notes: 'Follow up in 3 months',
      priority: 'medium'
    },
    { 
      id: 2, 
      patientName: 'Maria Garcia', 
      doctorName: 'Dr. Michael Chen', 
      date: '2023-06-12', 
      diagnosis: 'Type 2 Diabetes', 
      treatment: 'Metformin 500mg twice daily', 
      medications: 'Metformin', 
      allergies: 'None', 
      notes: 'Monitor blood sugar levels',
      priority: 'high'
    },
    { 
      id: 3, 
      patientName: 'David Kim', 
      doctorName: 'Dr. Emily Wilson', 
      date: '2023-06-14', 
      diagnosis: 'Bronchitis', 
      treatment: 'Rest and fluids', 
      medications: 'Albuterol inhaler', 
      allergies: 'Sulfa drugs', 
      notes: 'Return if symptoms worsen',
      priority: 'low'
    },
    { 
      id: 4, 
      patientName: 'Sarah Johnson', 
      doctorName: 'Dr. Robert Davis', 
      date: '2023-06-15', 
      diagnosis: 'Migraine', 
      treatment: 'Sumatriptan as needed', 
      medications: 'Sumatriptan', 
      allergies: 'Codeine', 
      notes: 'Consider preventive therapy if frequent',
      priority: 'medium'
    }
  ]);
  
  const [formData, setFormData] = useState({
    id: '',
    patientName: '',
    doctorName: '',
    date: new Date().toISOString().split('T')[0],
    diagnosis: '',
    treatment: '',
    medications: '',
    allergies: '',
    notes: '',
    priority: 'medium'
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  const [stats, setStats] = useState({
    total: 0,
    highPriority: 0,
    recent: 0,
    uniquePatients: 0
  });

  useEffect(() => {
    updateStats();
  }, [medicalRecords]);

  const updateStats = () => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
    
    setStats({
      total: medicalRecords.length,
      highPriority: medicalRecords.filter(r => r.priority === 'high').length,
      recent: medicalRecords.filter(r => new Date(r.date) >= thirtyDaysAgo).length,
      uniquePatients: new Set(medicalRecords.map(r => r.patientName)).size
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setMedicalRecords(medicalRecords.map(record => record.id === formData.id ? formData : record));
      showNotification('Record updated successfully!', 'success');
    } else {
      const newRecord = { 
        ...formData, 
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      setMedicalRecords([newRecord, ...medicalRecords]);
      showNotification('New record created successfully!', 'success');
    }
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      id: '',
      patientName: '',
      doctorName: '',
      date: new Date().toISOString().split('T')[0],
      diagnosis: '',
      treatment: '',
      medications: '',
      allergies: '',
      notes: '',
      priority: 'medium'
    });
    setIsEditing(false);
  };

  const editRecord = (record) => {
    setFormData(record);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showNotification(`Editing record for ${record.patientName}`, 'info');
  };

  const deleteRecord = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      setMedicalRecords(medicalRecords.filter(record => record.id !== id));
      setDeletingId(null);
      showNotification('Record deleted successfully!', 'warning');
    }, 300);
  };

  const showNotification = (message, type) => {
    // Implementation depends on your notification system
    console.log(`${type}: ${message}`);
  };

  const filteredRecords = medicalRecords.filter(record =>
    record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.medications.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const priorityColors = {
    high: { bg: '#fee2e2', text: '#dc2626', icon: '🚨' },
    medium: { bg: '#fef3c7', text: '#d97706', icon: '⚠️' },
    low: { bg: '#d1fae5', text: '#059669', icon: '✅' }
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      backgroundColor: '#f5f7ff',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflowX: 'hidden'
    }}>
      <AdminNavigation activePage="medical" />
      
      <div style={{
        ...mainContentStyle,
        flex: 1,
        padding: '30px',
        overflowY: 'auto',
        animation: 'fadeIn 0.5s ease-out'
      }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '30px',
          padding: '25px',
          backgroundColor: '#fff',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
          animation: 'slideDown 0.4s ease-out'
        }}>
          <div>
            <h2 style={{ 
              color: '#232f66', 
              margin: '0 0 8px 0',
              fontSize: '32px',
              fontWeight: '800',
              letterSpacing: '-0.5px',
              background: 'linear-gradient(135deg, #232f66 0%, #4a6cc9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Medical Records Management
            </h2>
            <p style={{ 
              color: '#6c757d', 
              margin: 0,
              fontSize: '14px'
            }}>
              Manage patient health records, diagnoses, and treatments
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <div style={{
              display: 'flex',
              gap: '10px',
              backgroundColor: '#f8fafc',
              padding: '8px',
              borderRadius: '12px'
            }}>
              <button
                onClick={() => setViewMode('table')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: viewMode === 'table' ? '#3a4a8a' : 'transparent',
                  color: viewMode === 'table' ? '#fff' : '#6b7280',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  ':hover': {
                    backgroundColor: viewMode === 'table' ? '#3a4a8a' : '#e5e7eb'
                  }
                }}
              >
                Table View
              </button>
              <button
                onClick={() => setViewMode('card')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: viewMode === 'card' ? '#3a4a8a' : 'transparent',
                  color: viewMode === 'card' ? '#fff' : '#6b7280',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  ':hover': {
                    backgroundColor: viewMode === 'card' ? '#3a4a8a' : '#e5e7eb'
                  }
                }}
              >
                Card View
              </button>
            </div>
            
            <button
              onClick={() => {
                resetForm();
                setShowForm(!showForm);
              }}
              style={{
                padding: '14px 28px',
                backgroundColor: showForm ? '#e74a3b' : '#3a4a8a',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: '600',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 4px 12px rgba(58, 74, 138, 0.2)',
                transform: showForm ? 'scale(0.95)' : 'scale(1)',
                ':hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 8px 20px rgba(58, 74, 138, 0.3)'
                }
              }}
            >
              {showForm ? <FaTrash /> : <FaPlus />}
              {showForm ? 'Cancel' : 'New Record'}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          marginBottom: '30px',
          animation: 'slideUp 0.5s ease-out 0.1s both'
        }}>
          {[
            { 
              icon: <FaFileMedical />, 
              label: 'Total Records', 
              value: stats.total, 
              color: '#3a4a8a', 
              bg: '#eef2ff',
              change: '+12%'
            },
            { 
              icon: <FaHeartbeat />, 
              label: 'High Priority', 
              value: stats.highPriority, 
              color: '#dc2626', 
              bg: '#fee2e2',
              change: '+5%'
            },
            { 
              icon: <FaHistory />, 
              label: 'Recent (30d)', 
              value: stats.recent, 
              color: '#10b981', 
              bg: '#ecfdf5',
              change: '+18%'
            },
            { 
              icon: <FaUserInjured />, 
              label: 'Unique Patients', 
              value: stats.uniquePatients, 
              color: '#8b5cf6', 
              bg: '#f5f3ff',
              change: '+8%'
            }
          ].map((stat, index) => (
            <div key={index} style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '25px',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              borderLeft: `4px solid ${stat.color}`,
              animation: `slideUp 0.5s ease-out ${0.2 + index * 0.1}s both`,
              ':hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)'
              }
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  backgroundColor: stat.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px',
                  color: stat.color,
                  fontSize: '20px',
                  animation: 'pulse 2s infinite'
                }}>
                  {stat.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ 
                    color: '#6c757d', 
                    margin: '0 0 5px 0',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    {stat.label}
                  </p>
                  <h3 style={{ 
                    color: '#232f66', 
                    margin: 0,
                    fontSize: '28px',
                    fontWeight: '700'
                  }}>
                    {stat.value}
                  </h3>
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '10px',
                borderTop: '1px solid #e5e7eb'
              }}>
                <span style={{
                  fontSize: '12px',
                  color: '#10b981',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <FaChartLine /> {stat.change}
                </span>
                <span style={{
                  fontSize: '12px',
                  color: '#9ca3af'
                }}>
                  Last 30 days
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Medical Record Form with Animation */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: showForm ? '30px' : '0',
          boxShadow: showForm ? '0 8px 32px rgba(0, 0, 0, 0.08)' : 'none',
          marginBottom: '30px',
          maxHeight: showForm ? '2000px' : '0',
          overflow: 'hidden',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: showForm ? 1 : 0
        }}>
          {showForm && (
            <div style={{ animation: 'slideUp 0.5s ease-out' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '25px',
                paddingBottom: '20px',
                borderBottom: '2px solid #f0f2f5'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #3a4a8a 0%, #4a6cc9 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '20px',
                    animation: 'pulse 2s infinite'
                  }}>
                    {isEditing ? <FaEdit /> : <FaFileMedical />}
                  </div>
                  <div>
                    <h3 style={{
                      color: '#232f66',
                      margin: '0 0 5px 0',
                      fontSize: '22px',
                      fontWeight: '700'
                    }}>
                      {isEditing ? 'Edit Medical Record' : 'Create New Medical Record'}
                    </h3>
                    <p style={{
                      color: '#6c757d',
                      margin: 0,
                      fontSize: '14px'
                    }}>
                      {isEditing ? `Editing record for ${formData.patientName}` : 'Fill in the patient medical details'}
                    </p>
                  </div>
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <span style={{
                      padding: '8px 16px',
                      backgroundColor: priorityColors[formData.priority].bg,
                      color: priorityColors[formData.priority].text,
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      {priorityColors[formData.priority].icon} {formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)} Priority
                    </span>
                  </div>
                )}
              </div>
              
              <form onSubmit={handleSubmit}>
                {/* Patient & Doctor Information Section */}
                <div style={{
                  marginBottom: '30px',
                  padding: '25px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '12px',
                  animation: 'slideRight 0.4s ease-out'
                }}>
                  <h4 style={{
                    color: '#3a4a8a',
                    marginTop: '0',
                    marginBottom: '20px',
                    fontSize: '16px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: '#e0e7ff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#3a4a8a'
                    }}>
                      <FaUser />
                    </div>
                    Patient & Doctor Information
                  </h4>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'
                  }}>
                    {[
                      { icon: <FaUserInjured />, label: 'Patient Name', name: 'patientName', type: 'text', required: true },
                      { icon: <FaUserMd />, label: 'Doctor Name', name: 'doctorName', type: 'text', required: true },
                      { icon: <FaCalendarDay />, label: 'Date', name: 'date', type: 'date', required: true },
                      { 
                        icon: <FaExclamationTriangle />, 
                        label: 'Priority', 
                        name: 'priority', 
                        type: 'select', 
                        options: [
                          { value: 'low', label: 'Low Priority' },
                          { value: 'medium', label: 'Medium Priority' },
                          { value: 'high', label: 'High Priority' }
                        ]
                      }
                    ].map((field, index) => (
                      <div key={index} style={{ animation: `slideRight 0.4s ease-out ${index * 0.1}s both` }}>
                        <label style={{
                          display: 'block',
                          marginBottom: '10px',
                          color: '#5a5c69',
                          fontSize: '14px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          {field.icon}
                          {field.label}
                        </label>
                        {field.type === 'select' ? (
                          <select
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleInputChange}
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                                outline: 'none'
                              }
                            }}
                          >
                            {field.options.map((option, i) => (
                              <option key={i} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleInputChange}
                            required={field.required}
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                                outline: 'none'
                              }
                            }}
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Diagnosis & Treatment Section */}
                <div style={{
                  marginBottom: '30px',
                  padding: '25px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '12px',
                  animation: 'slideRight 0.4s ease-out 0.2s both'
                }}>
                  <h4 style={{
                    color: '#3a4a8a',
                    marginTop: '0',
                    marginBottom: '20px',
                    fontSize: '16px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: '#f0f9ff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#3a4a8a'
                    }}>
                      <FaStethoscope />
                    </div>
                    Diagnosis & Treatment
                  </h4>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'
                  }}>
                    <div style={{ animation: 'slideRight 0.4s ease-out 0.3s both' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '10px',
                        color: '#5a5c69',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaDiagnoses /> Diagnosis
                      </label>
                      <input
                        type="text"
                        name="diagnosis"
                        value={formData.diagnosis}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: '10px',
                          border: '2px solid #e5e7eb',
                          fontSize: '15px',
                          transition: 'all 0.3s ease',
                          ':focus': {
                            borderColor: '#3a4a8a',
                            boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                            outline: 'none'
                          }
                        }}
                        placeholder="Enter diagnosis"
                      />
                    </div>
                    
                    <div style={{ gridColumn: 'span 2', animation: 'slideRight 0.4s ease-out 0.4s both' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '10px',
                        color: '#5a5c69',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaNotesMedical /> Treatment Plan
                      </label>
                      <textarea
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: '10px',
                          border: '2px solid #e5e7eb',
                          fontSize: '15px',
                          transition: 'all 0.3s ease',
                          outline: 'none',
                          minHeight: '120px',
                          resize: 'vertical',
                          ':focus': {
                            borderColor: '#3a4a8a',
                            boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                            outline: 'none'
                          }
                        }}
                        placeholder="Describe the treatment plan in detail"
                      />
                    </div>
                  </div>
                </div>

                {/* Medications & Allergies Section */}
                <div style={{
                  marginBottom: '30px',
                  padding: '25px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '12px',
                  animation: 'slideRight 0.4s ease-out 0.5s both'
                }}>
                  <h4 style={{
                    color: '#3a4a8a',
                    marginTop: '0',
                    marginBottom: '20px',
                    fontSize: '16px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: '#f0fdf4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#3a4a8a'
                    }}>
                      <FaCapsules />
                    </div>
                    Medications & Allergies
                  </h4>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'
                  }}>
                    <div style={{ animation: 'slideRight 0.4s ease-out 0.6s both' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '10px',
                        color: '#5a5c69',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaPills /> Medications
                      </label>
                      <textarea
                        name="medications"
                        value={formData.medications}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: '10px',
                          border: '2px solid #e5e7eb',
                          fontSize: '15px',
                          transition: 'all 0.3s ease',
                          outline: 'none',
                          minHeight: '120px',
                          resize: 'vertical',
                          ':focus': {
                            borderColor: '#3a4a8a',
                            boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                            outline: 'none'
                          }
                        }}
                        placeholder="List prescribed medications with dosages"
                      />
                    </div>
                    
                    <div style={{ animation: 'slideRight 0.4s ease-out 0.7s both' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '10px',
                        color: '#5a5c69',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaAllergies /> Allergies
                      </label>
                      <textarea
                        name="allergies"
                        value={formData.allergies}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: '10px',
                          border: '2px solid #e5e7eb',
                          fontSize: '15px',
                          transition: 'all 0.3s ease',
                          outline: 'none',
                          minHeight: '120px',
                          resize: 'vertical',
                          ':focus': {
                            borderColor: '#3a4a8a',
                            boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                            outline: 'none'
                          }
                        }}
                        placeholder="List any known allergies or adverse reactions"
                      />
                    </div>
                  </div>
                </div>

                {/* Notes Section */}
                <div style={{
                  marginBottom: '30px',
                  padding: '25px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '12px',
                  animation: 'slideRight 0.4s ease-out 0.8s both'
                }}>
                  <h4 style={{
                    color: '#3a4a8a',
                    marginTop: '0',
                    marginBottom: '20px',
                    fontSize: '16px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: '#fefce8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#3a4a8a'
                    }}>
                      <FaClipboard />
                    </div>
                    Additional Notes
                  </h4>
                  
                  <div style={{ animation: 'slideRight 0.4s ease-out 0.9s both' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '10px',
                      color: '#5a5c69',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      Notes & Follow-up Instructions
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '15px',
                        transition: 'all 0.3s ease',
                        outline: 'none',
                        minHeight: '140px',
                        resize: 'vertical',
                        ':focus': {
                          borderColor: '#3a4a8a',
                          boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                          outline: 'none'
                        }
                      }}
                      placeholder="Enter any additional notes, follow-up instructions, or special considerations..."
                    />
                  </div>
                </div>
                
                {/* Form Action Buttons */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '25px',
                  borderTop: '2px solid #f0f2f5'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                  }}>
                    <button
                      type="button"
                      onClick={() => {
                        resetForm();
                        setShowForm(false);
                      }}
                      style={{
                        padding: '14px 28px',
                        backgroundColor: '#f8f9fa',
                        color: '#6c757d',
                        border: '2px solid #e5e7eb',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontSize: '15px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        ':hover': {
                          backgroundColor: '#e9ecef',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                        }
                      }}
                    >
                      Cancel
                    </button>
                    
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this medical record?')) {
                            deleteRecord(formData.id);
                            resetForm();
                            setShowForm(false);
                          }
                        }}
                        style={{
                          padding: '14px 28px',
                          backgroundColor: '#fee2e2',
                          color: '#dc2626',
                          border: '2px solid #dc2626',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          fontSize: '15px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          ':hover': {
                            backgroundColor: '#dc2626',
                            color: '#fff',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)'
                          }
                        }}
                      >
                        <FaTrash /> Delete Record
                      </button>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    style={{
                      padding: '14px 32px',
                      background: 'linear-gradient(135deg, #3a4a8a 0%, #4a6cc9 100%)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      boxShadow: '0 4px 12px rgba(58, 74, 138, 0.2)',
                      ':hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 8px 20px rgba(58, 74, 138, 0.3)'
                      }
                    }}
                  >
                    {isEditing ? (
                      <>
                        <FaEdit /> Update Medical Record
                      </>
                    ) : (
                      <>
                        <FaPlus /> Create Medical Record
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Records Display Section */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: '30px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
          animation: 'slideUp 0.5s ease-out 0.3s both'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '25px'
          }}>
            <div>
              <h3 style={{
                color: '#232f66',
                margin: '0 0 5px 0',
                fontSize: '22px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <FaFileMedical /> Medical Records
                <span style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#6c757d',
                  backgroundColor: '#f8f9fa',
                  padding: '4px 12px',
                  borderRadius: '20px'
                }}>
                  {filteredRecords.length} {filteredRecords.length === 1 ? 'record' : 'records'}
                </span>
              </h3>
              <p style={{
                color: '#6c757d',
                margin: 0,
                fontSize: '14px'
              }}>
                {searchTerm ? `Search results for "${searchTerm}"` : 'All medical records'}
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <div style={{
                position: 'relative',
                width: '320px'
              }}>
                <input
                  type="text"
                  placeholder="Search by patient, doctor, diagnosis, or medications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 48px',
                    borderRadius: '12px',
                    border: '2px solid #e5e7eb',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                    background: '#f8f9fa',
                    ':focus': {
                      borderColor: '#3a4a8a',
                      boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                      outline: 'none',
                      background: '#fff'
                    }
                  }}
                />
                <FaSearch style={{
                  position: 'absolute',
                  left: '18px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af',
                  fontSize: '16px'
                }} />
              </div>
            </div>
          </div>

          {/* Cards View */}
          {viewMode === 'card' && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '20px'
            }}>
              {filteredRecords.map((record, index) => (
                <div 
                  key={record.id}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: `2px solid ${priorityColors[record.priority].bg}`,
                    padding: '25px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    animation: `slideUp 0.4s ease-out ${index * 0.05}s both`,
                    opacity: deletingId === record.id ? 0 : 1,
                    transform: deletingId === record.id ? 'scale(0.9)' : 'scale(1)',
                    ':hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
                    }
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <h4 style={{
                          color: '#232f66',
                          margin: 0,
                          fontSize: '18px',
                          fontWeight: '700'
                        }}>
                          {record.patientName}
                        </h4>
                        <span style={{
                          padding: '4px 10px',
                          backgroundColor: priorityColors[record.priority].bg,
                          color: priorityColors[record.priority].text,
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          {priorityColors[record.priority].icon} {record.priority}
                        </span>
                      </div>
                      <p style={{
                        color: '#6c757d',
                        margin: '0 0 10px 0',
                        fontSize: '14px'
                      }}>
                        <FaUserMd style={{ marginRight: '8px' }} /> {record.doctorName}
                      </p>
                      <p style={{
                        color: '#6c757d',
                        margin: 0,
                        fontSize: '13px'
                      }}>
                        <FaCalendarDay style={{ marginRight: '8px' }} /> {record.date}
                      </p>
                    </div>
                    <div style={{
                      fontSize: '24px',
                      color: '#3a4a8a',
                      opacity: 0.7
                    }}>
                      📋
                    </div>
                  </div>

                  <div style={{
                    marginBottom: '20px',
                    padding: '15px',
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                      <FaDiagnoses style={{ color: '#3a4a8a', marginRight: '10px' }} />
                      <strong style={{ color: '#3a4a8a' }}>Diagnosis:</strong>
                    </div>
                    <p style={{
                      color: '#374151',
                      margin: 0,
                      fontSize: '14px',
                      lineHeight: 1.5
                    }}>
                      {record.diagnosis}
                    </p>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    marginBottom: '20px',
                    fontSize: '13px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FaPills style={{ color: '#6c757d' }} />
                      <span style={{ color: '#6c757d' }}>Medications:</span>
                    </div>
                    <div style={{ color: '#374151', fontWeight: '500' }}>
                      {record.medications || 'None'}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FaAllergies style={{ color: '#6c757d' }} />
                      <span style={{ color: '#6c757d' }}>Allergies:</span>
                    </div>
                    <div style={{ color: '#374151', fontWeight: '500' }}>
                      {record.allergies || 'None'}
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '15px',
                    borderTop: '1px solid #e5e7eb'
                  }}>
                    <button
                      onClick={() => editRecord(record)}
                      style={{
                        padding: '10px 20px',
                        backgroundColor: '#eef2ff',
                        color: '#3a4a8a',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        ':hover': {
                          backgroundColor: '#3a4a8a',
                          color: '#fff',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <FaEdit /> Edit
                    </button>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => setSelectedRecord(record)}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#f8f9fa',
                          color: '#6b7280',
                          border: '1px solid #e5e7eb',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.3s ease',
                          ':hover': {
                            backgroundColor: '#e5e7eb'
                          }
                        }}
                      >
                        <FaEye /> View
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete record for ${record.patientName}?`)) {
                            deleteRecord(record.id);
                          }
                        }}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#fee2e2',
                          color: '#dc2626',
                          border: '1px solid #dc2626',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.3s ease',
                          ':hover': {
                            backgroundColor: '#dc2626',
                            color: '#fff'
                          }
                        }}
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Table View */}
          {viewMode === 'table' && (
            <div style={{
              overflowX: 'auto',
              borderRadius: '12px',
              border: '1px solid #e5e7eb'
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: '1000px'
              }}>
                <thead>
                  <tr style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
                    borderBottom: '2px solid #e5e7eb'
                  }}>
                    {['ID', 'Patient', 'Doctor', 'Date', 'Diagnosis', 'Medications', 'Priority', 'Actions'].map((header, index) => (
                      <th key={index} style={{
                        padding: '18px 20px',
                        textAlign: 'left',
                        color: '#4b5563',
                        fontWeight: '700',
                        fontSize: '14px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record, index) => (
                    <tr 
                      key={record.id} 
                      style={{
                        borderBottom: '1px solid #e5e7eb',
                        transition: 'all 0.3s ease',
                        opacity: deletingId === record.id ? 0 : 1,
                        transform: deletingId === record.id ? 'translateX(-20px)' : 'translateX(0)',
                        animation: `slideRight 0.4s ease-out ${index * 0.05}s both`,
                        ':hover': {
                          backgroundColor: '#f8fafc',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px',
                        fontWeight: '500',
                        fontFamily: "'SF Mono', monospace"
                      }}>#{record.id}</td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#374151',
                        fontSize: '15px',
                        fontWeight: '600'
                      }}>{record.patientName}</td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px'
                      }}>{record.doctorName}</td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px'
                      }}>{record.date}</td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#374151',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}>{record.diagnosis}</td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px',
                        maxWidth: '200px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {record.medications || '—'}
                      </td>
                      <td style={{ padding: '18px 20px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontWeight: '600',
                          fontSize: '12px',
                          backgroundColor: priorityColors[record.priority].bg,
                          color: priorityColors[record.priority].text,
                          transition: 'all 0.3s ease',
                          ':hover': {
                            transform: 'scale(1.05)'
                          }
                        }}>
                          {priorityColors[record.priority].icon} {record.priority}
                        </span>
                      </td>
                      <td style={{
                        padding: '18px 20px',
                        textAlign: 'right'
                      }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => editRecord(record)}
                            style={{
                              backgroundColor: '#eef2ff',
                              border: 'none',
                              color: '#3a4a8a',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              cursor: 'pointer',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '40px',
                              height: '40px',
                              ':hover': {
                                backgroundColor: '#3a4a8a',
                                color: '#fff',
                                transform: 'rotate(5deg) scale(1.1)'
                              }
                            }}
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete record for ${record.patientName}?`)) {
                                deleteRecord(record.id);
                              }
                            }}
                            style={{
                              backgroundColor: '#fef2f2',
                              border: 'none',
                              color: '#ef4444',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              cursor: 'pointer',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '40px',
                              height: '40px',
                              ':hover': {
                                backgroundColor: '#ef4444',
                                color: '#fff',
                                transform: 'rotate(-5deg) scale(1.1)'
                              }
                            }}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredRecords.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#9ca3af'
            }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '20px',
                opacity: 0.5,
                animation: 'pulse 2s infinite'
              }}>
                🏥
              </div>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '10px',
                color: '#6b7280'
              }}>
                No medical records found
              </h4>
              <p style={{
                fontSize: '14px',
                color: '#9ca3af'
              }}>
                {searchTerm ? 'Try a different search term' : 'Create your first medical record to get started'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Global CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        
        .shimmer {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }
      `}</style>
    </div>
  );
}