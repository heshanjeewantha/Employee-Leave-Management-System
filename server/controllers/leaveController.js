const { validationResult } = require('express-validator');
const Leave = require('../models/Leave');
const AuditLog = require('../models/AuditLog');

function calcTotalDays(start, end) {
  const s = new Date(start);
  const e = new Date(end);
  // calculate difference in days, inclusive
  const diff = Math.floor((e - s) / (1000 * 60 * 60 * 24)) + 1;
  return diff >= 0 ? diff : 0;
}

exports.createLeave = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { startDate, endDate, reason } = req.body;
  try {
    const s = new Date(startDate);
    const e = new Date(endDate);
    if (e < s) return res.status(400).json({ msg: 'End date cannot be before start date' });

    const totalDays = calcTotalDays(s, e);

    const leave = new Leave({ user: req.user._id, startDate: s, endDate: e, reason, totalDays });
    await leave.save();
    res.status(201).json({ msg: 'Leave requested', leave });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ leaves });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate('user', 'name email role').sort({ createdAt: -1 });
    res.json({ leaves });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.updateStatus = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { id } = req.params;
  const { status } = req.body;
  try {
    const leave = await Leave.findById(id);
    if (!leave) return res.status(404).json({ msg: 'Leave not found' });

    leave.status = status;
    await leave.save();

    // create audit log
    const log = new AuditLog({ action: `Leave ${status}`, admin: req.user._id, leave: leave._id, message: `${req.user.name} ${status} leave ${leave._id}` });
    await log.save();

    res.json({ msg: `Leave ${status.toLowerCase()}`, leave });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};
