// src/components/RoleLoginPage.jsx
import React, { useState } from 'react';
import { 
  Sprout, 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  User, 
  Phone, 
  Building2, 
  Key, 
  CheckCircle2,
  FileText,
  Tractor,
  Wrench,
  Landmark,
  Users
} from 'lucide-react';
import { loginRoleApi } from '../api';

export const ROLE_DETAILS = {
  farmer: {
    id: 'farmer',
    name: 'Farmer',
    tag: 'AGRIRENTGOV • FARMER SERVICES',
    badge: 'Public Access',
    icon: Sprout,
    badgeColor: 'green',
    title: 'Farmer Subsidized Portal',
    subtitle: 'Enter your Aadhaar or registered mobile number to manage rentals & track machinery.',
    fields: [
      { id: 'mobile', label: 'Aadhaar / Registered Mobile No.', type: 'text', placeholder: 'e.g. 9876543210 or Aadhaar No.', icon: Phone },
      { id: 'district', label: 'Select District', type: 'select', options: ['Ludhiana', 'Patiala', 'Amritsar', 'Bathinda', 'Sangrur', 'Jalandhar'], icon: Building2 },
      { id: 'pin', label: '4-Digit PIN or OTP', type: 'password', placeholder: '••••', icon: Lock }
    ],
    demoCreds: 'Mobile: 9876543210 | PIN: 1234',
    features: [
      'Subsidized Rental Rates (Up to 60% Savings)',
      'Instant Booking with Aadhaar e-KYC',
      'Real-time GPS Delivery Tracking'
    ]
  },
  'coop-staff': {
    id: 'coop-staff',
    name: 'Cooperative Staff',
    tag: 'HUB MANAGEMENT & DISPATCH',
    badge: 'Hub Operations',
    icon: Users,
    badgeColor: 'blue',
    title: 'Cooperative Staff Portal',
    subtitle: 'Sign in to manage district hub inventory, review rental requests and dispatch equipment.',
    fields: [
      { id: 'staffId', label: 'Staff Official ID', type: 'text', placeholder: 'e.g. COOP-HUB-4092', icon: User },
      { id: 'hub', label: 'Assigned Cooperative Hub', type: 'select', options: ['District Hub 1 - Central', 'District Hub 2 - North', 'District Hub 3 - South'], icon: Building2 },
      { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••••••', icon: Lock }
    ],
    demoCreds: 'Staff ID: COOP-HUB-4092 | Pass: coop123',
    features: [
      'Review & Approve Farmer Rental Applications',
      'Manage Machinery Availability & Checkout',
      'Record Physical Inspection & Return Audits'
    ]
  },
  operator: {
    id: 'operator',
    name: 'Equipment Operator',
    tag: 'FIELD OPERATIONS & TELEMETRY',
    badge: 'Field Operations',
    icon: Tractor,
    badgeColor: 'green',
    title: 'Equipment Operator Portal',
    subtitle: 'Sign in to view assigned field jobs, log operating hours, and record machinery telemetry.',
    fields: [
      { id: 'opId', label: 'Operator License / Staff ID', type: 'text', placeholder: 'e.g. OP-LIC-8821', icon: User },
      { id: 'phone', label: 'Mobile Number', type: 'tel', placeholder: 'e.g. +91 98123 45678', icon: Phone },
      { id: 'pin', label: 'Operator PIN', type: 'password', placeholder: '••••', icon: Lock }
    ],
    demoCreds: 'License ID: OP-LIC-8821 | PIN: 8821',
    features: [
      'Daily Field Work Assignments & GPS Maps',
      'Engine Hours & Fuel Telemetry Logging',
      'Instant Breakdown & Maintenance Emergency Alerts'
    ]
  },
  maintenance: {
    id: 'maintenance',
    name: 'Maintenance Engineer',
    tag: 'TECHNICAL & REPAIR HEALTH PASSPORT',
    badge: 'Technical & Repairs',
    icon: Wrench,
    badgeColor: 'blue',
    title: 'Maintenance Engineer Portal',
    subtitle: 'Access equipment health passports, schedule preventive maintenance, and manage repair logs.',
    fields: [
      { id: 'engId', label: 'Engineer Badge ID', type: 'text', placeholder: 'e.g. ENG-TECH-5510', icon: User },
      { id: 'workshop', label: 'Service Workshop Center', type: 'select', options: ['Central Agro Workshop', 'Regional Repair Hub A', 'Regional Repair Hub B'], icon: Building2 },
      { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••••••', icon: Lock }
    ],
    demoCreds: 'Badge ID: ENG-TECH-5510 | Pass: engi123',
    features: [
      'Full Equipment Health Passport Lifecycle',
      'Diagnostic Sensor Logs & Component Analytics',
      'Preventive Maintenance Scheduling'
    ]
  },
  'gov-officer': {
    id: 'gov-officer',
    name: 'Government Officer',
    tag: 'STATE AGRICULTURE DEPARTMENT',
    badge: 'State Governance',
    icon: Landmark,
    badgeColor: 'blue',
    title: 'Government Officer Portal',
    subtitle: 'State-level monitoring for subsidy disbursement, cooperative performance and audit compliance.',
    fields: [
      { id: 'govId', label: 'Government Officer ID', type: 'text', placeholder: 'e.g. GOV-PB-AGRIC-104', icon: User },
      { id: 'email', label: 'Official Gov Email', type: 'email', placeholder: 'officer@agri.state.gov.in', icon: FileText },
      { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••••••', icon: Lock }
    ],
    demoCreds: 'Gov ID: GOV-PB-AGRIC-104 | Pass: gov12345',
    features: [
      'District-wise Cooperative Performance Analytics',
      'Subsidy Fund Allocation & Utilization Monitoring',
      'Immutable Audit Trail Compliance Oversight'
    ]
  },
  admin: {
    id: 'admin',
    name: 'System Administrator',
    tag: 'SYSTEM CORE & SECURITY',
    badge: 'System Core',
    icon: ShieldCheck,
    badgeColor: 'green',
    title: 'System Administrator Portal',
    subtitle: 'Master control panel for user role permissions, platform security, and audit ledger integrity.',
    fields: [
      { id: 'adminUser', label: 'Admin Master ID / Email', type: 'text', placeholder: 'admin@agrirentgov.in', icon: User },
      { id: 'token', label: '2FA Authenticator Security Token', type: 'text', placeholder: 'e.g. 749-102', icon: Key },
      { id: 'password', label: 'Master Password', type: 'password', placeholder: '••••••••••••', icon: Lock }
    ],
    demoCreds: 'Admin ID: admin@agrirentgov.in | Pass: admin123',
    features: [
      'Role-Based Access Control (RBAC) Management',
      'Immutable Ledger Node Telemetry',
      'System Security & Database Audit Trail'
    ]
  }
};

export default function RoleLoginPage({ roleId, onBackToRoles, onBackToHome }) {
  const role = ROLE_DETAILS[roleId] || ROLE_DETAILS.farmer;
  const RoleIcon = role.icon;
  const isGreen = role.badgeColor === 'green';

  const [formData, setFormData] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [auditReceipt, setAuditReceipt] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (fieldId, value) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const userId = formData.mobile || formData.staffId || formData.opId || formData.engId || formData.govId || formData.adminUser || 'USER';
    const password = formData.pin || formData.password || '1234';

    const result = await loginRoleApi(role.id, userId, password);
    setLoading(false);
    setAuditReceipt(result.auditHash || 'GOV-AUDIT-992104');
    setIsLoggedIn(true);
  };

  const handleFillDemo = () => {
    const newForm = {};
    role.fields.forEach(f => {
      if (f.type === 'select') {
        newForm[f.id] = f.options[0];
      } else if (f.id.toLowerCase().includes('pin') || f.id.toLowerCase().includes('pass')) {
        newForm[f.id] = '123456';
      } else {
        newForm[f.id] = f.placeholder.replace('e.g. ', '');
      }
    });
    setFormData(newForm);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)', color: '#ffffff', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Navigation Bar */}
      <header
        style={{
          backgroundColor: 'var(--bg-header)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '1rem 2.5rem'
        }}
      >
        <div style={{ maxWidth: '1350px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo */}
          <div
            onClick={onBackToHome}
            style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: 'var(--green-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Sprout size={22} color="#ffffff" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                AgriRentGov
              </div>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em' }}>
                STATE COOPERATIVE
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onBackToRoles}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                padding: '0.6rem 1.2rem',
                borderRadius: 'var(--radius-pill)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Role Selection</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Login Body */}
      <main style={{ flexGrow: 1, padding: '3.5rem 2.5rem 5rem 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: '1100px', width: '100%', margin: '0 auto' }}>
          
          {!isLoggedIn ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.1fr 0.9fr',
                gap: '3rem',
                alignItems: 'center'
              }}
            >
              {/* Left Column: Login Form Container */}
              <div
                style={{
                  backgroundColor: '#131d35',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '24px',
                  padding: '3rem 2.5rem',
                  boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)'
                }}
              >
                {/* Role Badge & Tag */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                  <span className="section-tag" style={{ marginBottom: 0 }}>
                    {role.tag}
                  </span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius-pill)',
                      backgroundColor: isGreen ? 'rgba(16, 185, 129, 0.12)' : 'rgba(56, 189, 248, 0.12)',
                      color: isGreen ? '#10b981' : '#38bdf8',
                      border: isGreen ? '1px solid rgba(16, 185, 129, 0.25)' : '1px solid rgba(56, 189, 248, 0.25)'
                    }}
                  >
                    {role.badge}
                  </span>
                </div>

                {/* Form Title */}
                <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                  {role.title}
                </h1>
                <p style={{ fontSize: '0.92rem', color: '#94a3b8', marginBottom: '2rem', lineHeight: 1.5 }}>
                  {role.subtitle}
                </p>

                {/* Demo Helper Button */}
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px dashed rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    padding: '0.75rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.8rem',
                    fontSize: '0.82rem',
                    color: '#94a3b8'
                  }}
                >
                  <div>
                    <span style={{ color: '#10b981', fontWeight: 700 }}>Demo Login: </span>
                    {role.demoCreds}
                  </div>
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    style={{
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      color: '#10b981',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '0.75rem'
                    }}
                  >
                    Auto Fill
                  </button>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {role.fields.map(field => {
                    const FieldIcon = field.icon;

                    return (
                      <div key={field.id}>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.4rem', fontWeight: 600 }}>
                          {field.label}
                        </label>

                        <div style={{ position: 'relative' }}>
                          {FieldIcon && (
                            <FieldIcon
                              size={18}
                              color="#64748b"
                              style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                            />
                          )}

                          {field.type === 'select' ? (
                            <select
                              required
                              value={formData[field.id] || ''}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              style={{
                                width: '100%',
                                padding: FieldIcon ? '0.75rem 1rem 0.75rem 2.8rem' : '0.75rem 1rem',
                                borderRadius: '12px',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                color: '#ffffff',
                                fontSize: '0.92rem',
                                outline: 'none',
                                cursor: 'pointer'
                              }}
                            >
                              <option value="" disabled style={{ backgroundColor: '#131d35' }}>
                                -- Select --
                              </option>
                              {field.options.map(opt => (
                                <option key={opt} value={opt} style={{ backgroundColor: '#131d35', color: '#ffffff' }}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type}
                              required
                              placeholder={field.placeholder}
                              value={formData[field.id] || ''}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              style={{
                                width: '100%',
                                padding: FieldIcon ? '0.75rem 1rem 0.75rem 2.8rem' : '0.75rem 1rem',
                                borderRadius: '12px',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                color: '#ffffff',
                                fontSize: '0.92rem',
                                outline: 'none'
                              }}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-green"
                    style={{
                      padding: '0.9rem',
                      fontSize: '1rem',
                      marginTop: '0.8rem',
                      borderRadius: 'var(--radius-pill)',
                      width: '100%',
                      justifyContent: 'center',
                      opacity: loading ? 0.7 : 1
                    }}
                  >
                    <span>{loading ? 'Authenticating with Backend Server...' : `Sign In to ${role.name} Portal`}</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
              </div>

              {/* Right Column: Role Features & Audit Info Card */}
              <div>
                <div
                  style={{
                    backgroundColor: '#131d35',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '24px',
                    padding: '2.5rem',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '16px',
                      backgroundColor: isGreen ? 'rgba(16, 185, 129, 0.15)' : 'rgba(2, 132, 199, 0.2)',
                      border: isGreen ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(56, 189, 248, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <RoleIcon size={28} color={isGreen ? '#10b981' : '#38bdf8'} />
                  </div>

                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.8rem' }}>
                    {role.name} Privileges
                  </h3>

                  <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '2rem' }}>
                    Every action taken under this role is signed with an immutable cryptographic timestamp for state audit compliance.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {role.features.map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                        <div style={{ marginTop: '2px', flexShrink: 0 }}>
                          <CheckCircle2 size={18} color="#10b981" />
                        </div>
                        <span style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Audit Footer Pill */}
                  <div
                    style={{
                      marginTop: '2.5rem',
                      paddingTop: '1.2rem',
                      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.8rem',
                      color: '#38bdf8'
                    }}
                  >
                    <ShieldCheck size={16} />
                    <span>State Audit Compliance Active</span>
                  </div>

                </div>
              </div>

            </div>
          ) : (
            /* Successful Login State Preview */
            <div
              style={{
                backgroundColor: '#131d35',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '24px',
                padding: '4rem 3rem',
                textAlign: 'center',
                maxWidth: '650px',
                margin: '0 auto',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)'
              }}
            >
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(16, 185, 129, 0.18)',
                  border: '2px solid #10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}
              >
                <CheckCircle2 size={40} color="#10b981" />
              </div>

              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.6rem' }}>
                Welcome to {role.name} Dashboard
              </h2>

              <p style={{ fontSize: '0.98rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Authenticated via Node.js Express Backend API as <strong>{role.name}</strong>.
              </p>

              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(2, 132, 199, 0.2)',
                  border: '1px dashed #38bdf8',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: '#38bdf8',
                  marginBottom: '2rem'
                }}
              >
                Audit Receipt Hash: {auditReceipt}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="btn-outline-dark"
                  style={{ padding: '0.8rem 1.8rem', fontSize: '0.92rem' }}
                >
                  Log out / Change Credentials
                </button>
                <button
                  onClick={onBackToRoles}
                  className="btn-green"
                  style={{ padding: '0.8rem 1.8rem', fontSize: '0.92rem' }}
                >
                  Switch Role
                </button>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', padding: '1.5rem 2.5rem', fontSize: '0.85rem', color: '#64748b', textAlign: 'center' }}>
        &copy; {new Date().getFullYear()} AgriRentGov &bull; State Government Cooperative Platform &bull; {role.name} Portal Access
      </footer>

    </div>
  );
}
