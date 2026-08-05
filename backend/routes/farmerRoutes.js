// backend/routes/farmerRoutes.js
import express from 'express';

const router = express.Router();

// Mock Farmer Profile Data
const FARMER_USER = {
  name: 'SIVA SUBRAMANI BHARATHI HARI KRISHNA',
  email: 'harikrishnasb3246@gmail.com',
  initials: 'SI',
  role: 'Farmer',
  district: 'Madurai'
};

// Initial Farmer Equipment List (Matching Screenshot 2)
let farmerEquipmentList = [
  {
    id: 'fe-1',
    name: 'Mahindra Tractor 6670',
    category: 'Tractor',
    location: 'Kovilpalayam, Madurai',
    pricePerDay: 5000,
    status: 'Available',
    condition: 'good',
    manufacturer: 'John Deere'
  },
  {
    id: 'fe-2',
    name: 'TAFE Cultivator 1363',
    category: 'Cultivator',
    location: 'Perambalur, Salem',
    pricePerDay: 1500,
    status: 'Available',
    condition: 'fair',
    manufacturer: 'Kubota'
  },
  {
    id: 'fe-3',
    name: 'John Deere Rotavator 84...',
    category: 'Rotavator',
    location: 'Sulur, Erode',
    pricePerDay: 800,
    status: 'Available',
    condition: 'fair',
    manufacturer: 'Massey Ferguson'
  },
  {
    id: 'fe-4',
    name: 'New Holland Rotavator 97...',
    category: 'Rotavator',
    location: 'Kovilpalayam, Salem',
    pricePerDay: 800,
    status: 'Available',
    condition: 'good',
    manufacturer: 'Massey Ferguson'
  },
  {
    id: 'fe-5',
    name: 'Escorts Rotavator 5679',
    category: 'Rotavator',
    location: 'Kovilpalayam, Coimbatore',
    pricePerDay: 1500,
    status: 'Available',
    condition: 'excellent',
    manufacturer: 'Massey Ferguson'
  },
  {
    id: 'fe-6',
    name: 'Massey Ferguson Tractor ...',
    category: 'Tractor',
    location: 'Karur, Tiruchirappalli',
    pricePerDay: 3500,
    status: 'Available',
    condition: 'excellent',
    manufacturer: 'Massey Ferguson'
  },
  {
    id: 'fe-7',
    name: 'Mahindra Thresher 7282',
    category: 'Thresher',
    location: 'Palladam, Tiruchirappalli',
    pricePerDay: 1200,
    status: 'Available',
    condition: 'excellent',
    manufacturer: 'Escorts'
  },
  {
    id: 'fe-8',
    name: 'Mahindra Seed Drill 1480',
    category: 'Seed Drill',
    location: 'Sulur, Erode',
    pricePerDay: 3500,
    status: 'Available',
    condition: 'excellent',
    manufacturer: 'Massey Ferguson'
  }
];

// Stores
let farmerBookings = [];
let farmerComplaints = [];
let farmerNotifications = [];

// GET /api/farmer/profile
router.get('/profile', (req, res) => {
  return res.json({ success: true, data: FARMER_USER });
});

// GET /api/farmer/overview
router.get('/overview', (req, res) => {
  const totalBookings = farmerBookings.length;
  const activeRentals = farmerBookings.filter(b => b.status === 'Approved' || b.status === 'Issued').length;
  const completed = farmerBookings.filter(b => b.status === 'Returned').length;
  const totalSpent = farmerBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const unreadNotifications = farmerNotifications.filter(n => !n.read).length;

  return res.json({
    success: true,
    data: {
      user: FARMER_USER,
      totalBookings,
      activeRentals,
      completed,
      totalSpent,
      unreadNotifications
    }
  });
});

// GET /api/farmer/equipment
router.get('/equipment', (req, res) => {
  const { search, category } = req.query;
  let items = [...farmerEquipmentList];

  if (search) {
    const q = search.toLowerCase();
    items = items.filter(e => e.name.toLowerCase().includes(q) || e.manufacturer.toLowerCase().includes(q) || e.location.toLowerCase().includes(q));
  }

  if (category && category !== 'All categories') {
    items = items.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }

  return res.json({ success: true, count: items.length, data: items });
});

// GET /api/farmer/bookings
router.get('/bookings', (req, res) => {
  const { status } = req.query;
  let items = [...farmerBookings];

  if (status && status !== 'All') {
    items = items.filter(b => b.status.toLowerCase() === status.toLowerCase());
  }

  return res.json({ success: true, count: items.length, data: items });
});

// POST /api/farmer/bookings
router.post('/bookings', (req, res) => {
  const { equipmentId, startDate, durationDays } = req.body;
  const eq = farmerEquipmentList.find(e => e.id === equipmentId) || farmerEquipmentList[0];

  const days = parseInt(durationDays) || 1;
  const amount = eq.pricePerDay * days;

  const newBooking = {
    id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
    equipmentId: eq.id,
    equipmentName: eq.name,
    category: eq.category,
    location: eq.location,
    startDate: startDate || new Date().toISOString().split('T')[0],
    days: days,
    dailyPrice: eq.pricePerDay,
    totalAmount: amount,
    status: 'Pending', // Pending | Approved | Issued | Returned | Cancelled
    createdAt: new Date().toISOString()
  };

  farmerBookings.unshift(newBooking);

  // Add Notification
  farmerNotifications.unshift({
    id: 'NOTIF-' + Date.now(),
    title: 'Booking Request Submitted',
    message: `Your booking request for ${eq.name} has been received and is pending cooperative hub review.`,
    timestamp: new Date().toISOString(),
    read: false
  });

  return res.status(201).json({ success: true, message: 'Booking request created successfully.', data: newBooking });
});

// POST /api/farmer/bookings/:id/cancel
router.post('/bookings/:id/cancel', (req, res) => {
  const booking = farmerBookings.find(b => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  booking.status = 'Cancelled';
  return res.json({ success: true, message: 'Booking cancelled successfully.', data: booking });
});

// GET /api/farmer/complaints
router.get('/complaints', (req, res) => {
  return res.json({ success: true, count: farmerComplaints.length, data: farmerComplaints });
});

// POST /api/farmer/complaints
router.post('/complaints', (req, res) => {
  const { subject, category, description } = req.body;
  if (!subject || !description) {
    return res.status(400).json({ success: false, message: 'Subject and description are required.' });
  }

  const newComplaint = {
    id: 'CMP-' + Math.floor(1000 + Math.random() * 9000),
    subject,
    category: category || 'General Support',
    description,
    farmerName: FARMER_USER.name,
    filedAt: new Date().toISOString().split('T')[0],
    status: 'OPEN', // OPEN | IN_PROGRESS | RESOLVED
    createdAt: new Date().toISOString()
  };

  farmerComplaints.unshift(newComplaint);

  return res.status(201).json({ success: true, message: 'Complaint filed successfully.', data: newComplaint });
});

// GET /api/farmer/notifications
router.get('/notifications', (req, res) => {
  return res.json({ success: true, count: farmerNotifications.length, data: farmerNotifications });
});

export default router;
