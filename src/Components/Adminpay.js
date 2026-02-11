import React from 'react';
import { FaEdit, FaTrash, FaSearch, FaPlus, FaFileInvoice, FaDollarSign, FaCalendarAlt, FaUser, FaCreditCard, FaFileMedical } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { mainContentStyle } from '../Components/SharedStyles';
import AdminNavigation from '../Components/AdminNavigation';

export default function Adminpay() {
  const [bills, setBills] = React.useState([
    { 
      id: 1, 
      patientName: 'John Smith', 
      invoiceNumber: 'INV-2023-001', 
      date: '2023-06-10', 
      amount: 150.00, 
      status: 'Paid', 
      paymentMethod: 'Credit Card', 
      services: 'Consultation, Blood Test' 
    },
    { 
      id: 2, 
      patientName: 'Maria Garcia', 
      invoiceNumber: 'INV-2023-002', 
      date: '2023-06-12', 
      amount: 275.50, 
      status: 'Pending', 
      paymentMethod: '', 
      services: 'X-Ray, Follow-up' 
    },
    { 
      id: 3, 
      patientName: 'David Kim', 
      invoiceNumber: 'INV-2023-003', 
      date: '2023-06-14', 
      amount: 420.75, 
      status: 'Partially Paid', 
      paymentMethod: 'Insurance', 
      services: 'MRI Scan, Specialist Consultation' 
    },
    { 
      id: 4, 
      patientName: 'Sarah Johnson', 
      invoiceNumber: 'INV-2023-004', 
      date: '2023-06-15', 
      amount: 95.00, 
      status: 'Paid', 
      paymentMethod: 'Cash', 
      services: 'Vaccination' 
    }
  ]);
  
  const [formData, setFormData] = React.useState({
    id: '',
    patientName: '',
    invoiceNumber: '',
    date: '',
    amount: '',
    status: 'Pending',
    paymentMethod: '',
    services: ''
  });
  
  const [isEditing, setIsEditing] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [showForm, setShowForm] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setBills(bills.map(bill => bill.id === formData.id ? formData : bill));
    } else {
      const newBill = { 
        ...formData, 
        id: Date.now(),
        invoiceNumber: `INV-${new Date().getFullYear()}-${String(bills.length + 1).padStart(3, '0')}`
      };
      setBills([newBill, ...bills]);
    }
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      id: '',
      patientName: '',
      invoiceNumber: '',
      date: '',
      amount: '',
      status: 'Pending',
      paymentMethod: '',
      services: ''
    });
    setIsEditing(false);
  };

  const editBill = (bill) => {
    setFormData(bill);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteBill = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      setBills(bills.filter(bill => bill.id !== id));
      setDeletingId(null);
    }, 300);
  };

  const filteredBills = bills.filter(bill =>
    bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: bills.length,
    paid: bills.filter(b => b.status === 'Paid').length,
    pending: bills.filter(b => b.status === 'Pending').length,
    totalAmount: bills.reduce((sum, bill) => sum + bill.amount, 0)
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      backgroundColor: '#f5f7ff',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflowX: 'hidden'
    }}>
      <AdminNavigation activePage="billing" />
      
      <div style={{
        ...mainContentStyle,
        flex: 1,
        padding: '30px',
        overflowY: 'auto',
        animation: 'fadeIn 0.5s ease-out'
      }}>
        {/* Header with Stats */}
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
              Billing Management
            </h2>
            <p style={{ 
              color: '#6c757d', 
              margin: 0,
              fontSize: '14px'
            }}>
              Manage patient invoices and payments
            </p>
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
            {showForm ? 'Cancel' : 'New Invoice'}
          </button>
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
            { icon: <FaFileInvoice />, label: 'Total Invoices', value: stats.total, color: '#3a4a8a', bg: '#eef2ff' },
            { icon: <FaDollarSign />, label: 'Total Amount', value: `$${stats.totalAmount.toFixed(2)}`, color: '#10b981', bg: '#ecfdf5' },
            { icon: <FaCalendarAlt />, label: 'Paid', value: stats.paid, color: '#10b981', bg: '#ecfdf5' },
            { icon: <FaUser />, label: 'Pending', value: stats.pending, color: '#f59e0b', bg: '#fffbeb' }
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
                  fontSize: '20px'
                }}>
                  {stat.icon}
                </div>
                <div>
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
            </div>
          ))}
        </div>

        {/* Billing Form with Slide Animation */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: showForm ? '30px' : '0',
          boxShadow: showForm ? '0 8px 32px rgba(0, 0, 0, 0.08)' : 'none',
          marginBottom: '30px',
          maxHeight: showForm ? '1000px' : '0',
          overflow: 'hidden',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: showForm ? 1 : 0
        }}>
          {showForm && (
            <>
              <h3 style={{
                color: '#232f66',
                marginTop: '0',
                marginBottom: '25px',
                fontSize: '22px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#eef2ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#3a4a8a'
                }}>
                  {isEditing ? <FaEdit /> : <FaPlus />}
                </div>
                {isEditing ? 'Edit Invoice' : 'Create New Invoice'}
              </h3>
              
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '25px',
                  marginBottom: '30px'
                }}>
                  {[
                    { icon: <FaUser />, label: 'Patient Name', name: 'patientName', type: 'text', required: true },
                    { icon: <FaCalendarAlt />, label: 'Date', name: 'date', type: 'date', required: true },
                    { icon: <FaDollarSign />, label: 'Amount ($)', name: 'amount', type: 'number', min: '0', step: '0.01', required: true },
                    { icon: <FaCreditCard />, label: 'Payment Method', name: 'paymentMethod', type: 'select', options: ['', 'Cash', 'Credit Card', 'Insurance', 'Bank Transfer'] },
                    { icon: <FaFileMedical />, label: 'Services', name: 'services', type: 'textarea' },
                    { icon: null, label: 'Status', name: 'status', type: 'select', options: ['Pending', 'Paid', 'Partially Paid', 'Cancelled'] }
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
                            <option key={i} value={option}>
                              {option || 'Select Method'}
                            </option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <textarea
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
                            minHeight: '100px',
                            resize: 'vertical',
                            ':focus': {
                              borderColor: '#3a4a8a',
                              boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                              outline: 'none'
                            }
                          }}
                        />
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          required={field.required}
                          min={field.min}
                          step={field.step}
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
                        />
                      )}
                    </div>
                  ))}
                </div>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '15px',
                  paddingTop: '20px',
                  borderTop: '1px solid #e5e7eb'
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
                      ':hover': {
                        backgroundColor: '#e9ecef',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{
                      padding: '14px 28px',
                      background: 'linear-gradient(135deg, #3a4a8a 0%, #4a6cc9 100%)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontSize: '15px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 12px rgba(58, 74, 138, 0.2)',
                      ':hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 8px 20px rgba(58, 74, 138, 0.3)'
                      }
                    }}
                  >
                    {isEditing ? 'Update Invoice' : 'Create Invoice'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Billing Table */}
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
            <h3 style={{
              color: '#232f66',
              margin: '0',
              fontSize: '22px',
              fontWeight: '700'
            }}>
              Invoice Records
            </h3>
            
            <div style={{
              position: 'relative',
              width: '320px'
            }}>
              <input
                type="text"
                placeholder="Search invoices by patient, invoice #, or status..."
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
                  {['ID', 'Invoice #', 'Patient', 'Date', 'Amount', 'Status', 'Payment', 'Actions'].map((header, index) => (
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
                {filteredBills.map((bill, index) => (
                  <tr 
                    key={bill.id} 
                    style={{
                      borderBottom: '1px solid #e5e7eb',
                      transition: 'all 0.3s ease',
                      opacity: deletingId === bill.id ? 0 : 1,
                      transform: deletingId === bill.id ? 'translateX(-20px)' : 'translateX(0)',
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
                      fontWeight: '500'
                    }}>{bill.id}</td>
                    <td style={{
                      padding: '18px 20px',
                      color: '#232f66',
                      fontSize: '14px',
                      fontWeight: '700',
                      fontFamily: "'SF Mono', monospace"
                    }}>{bill.invoiceNumber}</td>
                    <td style={{
                      padding: '18px 20px',
                      color: '#374151',
                      fontSize: '15px',
                      fontWeight: '600'
                    }}>{bill.patientName}</td>
                    <td style={{
                      padding: '18px 20px',
                      color: '#6b7280',
                      fontSize: '14px'
                    }}>{bill.date}</td>
                    <td style={{
                      padding: '18px 20px',
                      color: '#232f66',
                      fontSize: '16px',
                      fontWeight: '700',
                      textAlign: 'right'
                    }}>${bill.amount.toFixed(2)}</td>
                    <td style={{ padding: '18px 20px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontWeight: '600',
                        fontSize: '13px',
                        backgroundColor: 
                          bill.status === 'Paid' ? '#d1fae5' :
                          bill.status === 'Pending' ? '#fef3c7' :
                          bill.status === 'Partially Paid' ? '#dbeafe' : '#fee2e2',
                        color: 
                          bill.status === 'Paid' ? '#065f46' :
                          bill.status === 'Pending' ? '#92400e' :
                          bill.status === 'Partially Paid' ? '#1e40af' : '#991b1b',
                        transition: 'all 0.3s ease',
                        ':hover': {
                          transform: 'scale(1.05)'
                        }
                      }}>
                        {bill.status}
                      </span>
                    </td>
                    <td style={{
                      padding: '18px 20px',
                      color: '#6b7280',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      {bill.paymentMethod || '—'}
                    </td>
                    <td style={{
                      padding: '18px 20px',
                      textAlign: 'right'
                    }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => editBill(bill)}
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
                            if (window.confirm(`Are you sure you want to delete invoice ${bill.invoiceNumber}?`)) {
                              deleteBill(bill.id);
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
          
          {filteredBills.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#9ca3af'
            }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '20px',
                opacity: 0.5
              }}>
                📄
              </div>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '10px',
                color: '#6b7280'
              }}>
                No invoices found
              </h4>
              <p style={{
                fontSize: '14px',
                color: '#9ca3af'
              }}>
                {searchTerm ? 'Try a different search term' : 'Create your first invoice to get started'}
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
        
        .status-badge {
          animation: pulse 2s infinite;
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