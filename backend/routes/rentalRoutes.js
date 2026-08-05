// backend/routes/rentalRoutes.js
import express from 'express';
import { initialAuditLogs } from '../data/equipment.js';

const router = express.Router();
let rentalsStore = [];
let auditLogsStore = [...initialAuditLogs];

// GET /api/rentals
router.get('/', (req, res) => {
  return res.json({
    success: true,
    count: rentalsStore.length,
    data: rentalsStore
  });
});

// POST /api/rentals
router.post('/', (req, res) => {
  const { equipmentId, equipmentName, fullName, phone, aadhaarNumber, district, startDate, durationDays, dailyPrice } = req.body;

  if (!fullName || !aadhaarNumber || !phone) {
    return res.status(400).json({ success: false, message: 'Full name, phone, and Aadhaar number are required.' });
  }

  const days = parseInt(durationDays) || 1;
  const rate = parseFloat(dailyPrice) || 800;
  const totalAmount = days * rate;

  const auditRef = 'GOV-AUDIT-' + Math.floor(100000 + Math.random() * 900000);
  const bookingId = 'RENTAL-' + Math.floor(10000 + Math.random() * 90000);

  const newRental = {
    id: bookingId,
    equipmentId: equipmentId || 'eq-1',
    equipmentName: equipmentName || 'Tractor',
    farmerName: fullName,
    phone: phone,
    aadhaarNumber: aadhaarNumber.replace(/(\d{4})(\d{4})(\d{4})/, 'XXXX-XXXX-$3'),
    district: district || 'Ludhiana',
    startDate: startDate || new Date().toISOString().split('T')[0],
    durationDays: days,
    totalAmount: totalAmount,
    subsidizedRate: rate,
    status: 'CONFIRMED_AUDITED',
    auditHash: auditRef,
    createdAt: new Date().toISOString()
  };

  rentalsStore.unshift(newRental);

  // Record into audit ledger
  auditLogsStore.unshift({
    id: 'LOG-' + Math.floor(1000 + Math.random() * 9000),
    timestamp: new Date().toISOString(),
    action: 'SUBSIDIZED_RENTAL_CREATED',
    userRole: 'Farmer',
    details: `Booking ${bookingId} for ${fullName} (${district}). Machine: ${newRental.equipmentName} for ${days} days. Total: ₹${totalAmount}`,
    auditHash: auditRef
  });

  return res.status(201).json({
    success: true,
    message: 'Subsidized rental request successfully submitted and logged in state audit trail.',
    data: newRental
  });
});

// GET /api/audit-logs
router.get('/audit-logs', (req, res) => {
  return res.json({
    success: true,
    count: auditLogsStore.length,
    data: auditLogsStore
  });
});

export default router;
