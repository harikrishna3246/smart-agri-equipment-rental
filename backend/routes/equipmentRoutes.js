// backend/routes/equipmentRoutes.js
import express from 'express';
import { initialEquipmentData } from '../data/equipment.js';

const router = express.Router();
let equipmentCatalog = [...initialEquipmentData];

// GET /api/equipment
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let result = equipmentCatalog;

  if (category && category !== 'All') {
    result = result.filter(item => item.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(item => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q));
  }

  return res.json({
    success: true,
    count: result.length,
    data: result
  });
});

// GET /api/equipment/:id
router.get('/:id', (req, res) => {
  const item = equipmentCatalog.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Equipment not found.' });
  }

  return res.json({
    success: true,
    data: item,
    healthPassport: {
      status: 'OPTIMAL',
      operatingHours: 124.5,
      lastMaintenanceDate: '2026-07-28',
      nextScheduledService: '2026-09-01',
      districtHub: 'Ludhiana Central Hub #1'
    }
  });
});

export default router;
