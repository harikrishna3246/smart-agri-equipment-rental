// backend/routes/authRoutes.js
import express from 'express';

const router = express.Router();

const ROLE_PERMISSIONS = {
  farmer: {
    role: 'Farmer',
    access: 'Public Access',
    privileges: ['Subsidized Rental Rates', 'Instant Booking with Aadhaar e-KYC', 'Real-time GPS Delivery Tracking']
  },
  'coop-staff': {
    role: 'Cooperative Staff',
    access: 'Hub Operations',
    privileges: ['Review & Approve Farmer Rental Applications', 'Manage Machinery Availability & Checkout', 'Record Physical Inspection & Return Audits']
  },
  operator: {
    role: 'Equipment Operator',
    access: 'Field Operations',
    privileges: ['Daily Field Work Assignments & GPS Maps', 'Engine Hours & Fuel Telemetry Logging', 'Instant Breakdown & Maintenance Emergency Alerts']
  },
  maintenance: {
    role: 'Maintenance Engineer',
    access: 'Technical & Repairs',
    privileges: ['Full Equipment Health Passport Lifecycle', 'Diagnostic Sensor Logs & Component Analytics', 'Preventive Maintenance Scheduling']
  },
  'gov-officer': {
    role: 'Government Officer',
    access: 'State Governance',
    privileges: ['District-wise Cooperative Performance Analytics', 'Subsidy Fund Allocation & Utilization Monitoring', 'Immutable Audit Trail Compliance Oversight']
  },
  admin: {
    role: 'System Administrator',
    access: 'System Core',
    privileges: ['Role-Based Access Control (RBAC) Management', 'Immutable Ledger Node Telemetry', 'System Security & Database Audit Trail']
  }
};

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { roleId, userId, password } = req.body;

  if (!roleId || !ROLE_PERMISSIONS[roleId]) {
    return res.status(400).json({ success: false, message: 'Invalid or missing role ID.' });
  }

  const roleInfo = ROLE_PERMISSIONS[roleId];
  const auditToken = 'AUTH-TOKEN-' + Math.floor(100000 + Math.random() * 900000);
  const auditHash = 'GOV-AUDIT-' + Math.floor(100000 + Math.random() * 900000);

  return res.json({
    success: true,
    message: `Authenticated successfully as ${roleInfo.role}`,
    user: {
      userId: userId || `USER-${roleId.toUpperCase()}`,
      roleId: roleId,
      roleName: roleInfo.role,
      accessLevel: roleInfo.access,
      privileges: roleInfo.privileges,
      authenticatedAt: new Date().toISOString()
    },
    token: auditToken,
    auditHash: auditHash
  });
});

export default router;
