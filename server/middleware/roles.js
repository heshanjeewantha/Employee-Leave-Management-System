exports.requireRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });
  if (req.user.role !== role) return res.status(403).json({ msg: 'Forbidden - insufficient role' });
  next();
};
