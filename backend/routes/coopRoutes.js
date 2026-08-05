// backend/routes/coopRoutes.js
import express from 'express';
import { initialEquipmentData } from '../data/equipment.js';

const router = express.Router();

// Cooperative Hub Equipment Inventory Data Store
let coopEquipmentList = initialEquipmentData.map(item => ({
  ...item,
  location: item.location || 'Ludhiana Central Hub #1',
  condition: item.condition || 'good',
  status: item.status || 'Available',
  manufacturer: item.manufacturer || 'Mahindra & Mahindra',
  operatingHours: item.operatingHours || 142.5,
  serialNumber: 'EQ-SN-' + Math.floor(100000 + Math.random() * 900000)
}));

// GET /api/cooperative/equipment
router.get('/equipment', (req, res) => {
  const { status, search, category } = req.query;
  let items = [...coopEquipmentList];

  if (status && status !== 'All') {
    items = items.filter(e => e.status.toLowerCase() === status.toLowerCase());
  }

  if (category && category !== 'All') {
    items = items.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    items = items.filter(e => 
      e.name.toLowerCase().includes(q) || 
      e.category.toLowerCase().includes(q) || 
      (e.manufacturer && e.manufacturer.toLowerCase().includes(q))
    );
  }

  return res.json({
    success: true,
    count: items.length,
    data: items
  });
});

// GET /api/cooperative/equipment/:id
router.get('/equipment/:id', (req, res) => {
  const item = coopEquipmentList.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  return res.json({
    success: true,
    data: item
  });
});

// POST /api/cooperative/equipment - Add Equipment
router.post('/equipment', (req, res) => {
  const { name, category, price, location, condition, status, imageUrl, manufacturer, specs } = req.body;

  if (!name || !category || !price) {
    return res.status(400).json({ success: false, message: 'Equipment name, category, and daily price are required.' });
  }

  const newId = 'eq-' + Date.now();
  const newEquipment = {
    id: newId,
    name,
    category,
    price: parseFloat(price) || 800,
    pricePerDay: parseFloat(price) || 800,
    unit: 'day',
    location: location || 'Ludhiana Central Hub #1',
    condition: condition || 'good',
    status: status || 'Available',
    imageUrl: imageUrl || 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
    manufacturer: manufacturer || 'Standard Agri',
    operatingHours: 0,
    serialNumber: 'EQ-SN-' + Math.floor(100000 + Math.random() * 900000),
    specs: specs || { power: '50 HP', fuel: 'Diesel', type: 'Subsidized' },
    createdAt: new Date().toISOString()
  };

  coopEquipmentList.unshift(newEquipment);

  return res.status(201).json({
    success: true,
    message: 'Equipment added successfully to Cooperative Hub inventory.',
    data: newEquipment
  });
});

// PUT /api/cooperative/equipment/:id - Edit Equipment
router.put('/equipment/:id', (req, res) => {
  const item = coopEquipmentList.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  const { name, category, price, location, condition, status, imageUrl, manufacturer, specs } = req.body;

  if (name) item.name = name;
  if (category) item.category = category;
  if (price) {
    item.price = parseFloat(price);
    item.pricePerDay = parseFloat(price);
  }
  if (location) item.location = location;
  if (condition) item.condition = condition;
  if (status) item.status = status;
  if (imageUrl) item.imageUrl = imageUrl;
  if (manufacturer) item.manufacturer = manufacturer;
  if (specs) item.specs = { ...item.specs, ...specs };

  return res.json({
    success: true,
    message: 'Equipment details updated successfully.',
    data: item
  });
});

// DELETE /api/cooperative/equipment/:id - Delete Equipment
router.delete('/equipment/:id', (req, res) => {
  const index = coopEquipmentList.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  const deletedItem = coopEquipmentList.splice(index, 1)[0];

  return res.json({
    success: true,
    message: 'Equipment deleted from hub inventory.',
    data: deletedItem
  });
});

// PATCH /api/cooperative/equipment/:id/status - Mark Available / Under Maintenance / Rented
router.patch('/equipment/:id/status', (req, res) => {
  const item = coopEquipmentList.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ success: false, message: 'Status is required.' });
  }

  item.status = status;

  return res.json({
    success: true,
    message: `Equipment status updated to '${status}'.`,
    data: item
  });
});

// PATCH /api/cooperative/equipment/:id/condition - Update Equipment Condition
router.patch('/equipment/:id/condition', (req, res) => {
  const item = coopEquipmentList.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  const { condition } = req.body;
  if (!condition) {
    return res.status(400).json({ success: false, message: 'Condition is required.' });
  }

  item.condition = condition;

  return res.json({
    success: true,
    message: `Equipment condition updated to '${condition}'.`,
    data: item
  });
});

// POST /api/cooperative/equipment/:id/image - Upload Equipment Image
router.post('/equipment/:id/image', (req, res) => {
  const item = coopEquipmentList.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  const { imageUrl } = req.body;
  if (!imageUrl) {
    return res.status(400).json({ success: false, message: 'Image URL is required.' });
  }

  item.imageUrl = imageUrl;

  return res.json({
    success: true,
    message: 'Equipment image updated successfully.',
    data: item
  });
});

// GET /api/cooperative/stats - Cooperative Hub Stats
router.get('/stats', (req, res) => {
  const total = coopEquipmentList.length;
  const available = coopEquipmentList.filter(e => e.status === 'Available').length;
  const maintenance = coopEquipmentList.filter(e => e.status === 'Under Maintenance').length;
  const rented = coopEquipmentList.filter(e => e.status === 'Rented').length;

  return res.json({
    success: true,
    data: {
      totalEquipment: total,
      availableEquipment: available,
      underMaintenance: maintenance,
      activeRentals: rented,
      hubName: 'Ludhiana Central Hub #1'
    }
  });
});

export default router;
