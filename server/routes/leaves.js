const express = require('express');
const { body, param } = require('express-validator');
const router = express.Router();
const leaveController = require('../controllers/leaveController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');

// Employee: create leave
router.post(
  '/',
  authenticate,
  requireRole('Employee'),
  [body('startDate').isISO8601(), body('endDate').isISO8601(), body('reason').isLength({ min: 3 })],
  leaveController.createLeave
);

// Employee: view own leaves
router.get('/my-leaves', authenticate, requireRole('Employee'), leaveController.getMyLeaves);

// Admin: view all
router.get('/all', authenticate, requireRole('Admin'), leaveController.getAllLeaves);

// Admin: update status
router.put(
  '/:id/status',
  authenticate,
  requireRole('Admin'),
  [param('id').isMongoId(), body('status').isIn(['Approved', 'Rejected'])],
  leaveController.updateStatus
);

module.exports = router;
