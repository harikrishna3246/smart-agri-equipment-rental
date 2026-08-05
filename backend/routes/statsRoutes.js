// backend/routes/statsRoutes.js
import express from 'express';

const router = express.Router();

// GET /api/stats
router.get('/', (req, res) => {
  return res.json({
    success: true,
    data: {
      registeredFarmers: '12,480+',
      machinesAvailable: '3,200+',
      districtsCovered: 38,
      costSavedCr: '₹142',
      stateCooperativeActive: true,
      lastAuditSync: new Date().toISOString()
    }
  });
});

export default router;
