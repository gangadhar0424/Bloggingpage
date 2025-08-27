const requireRole = (role) => (req, res, next) => {
  if (!req.user || req.user.role !== role) {
    return res.status(403).json({ error: { code: 403, message: 'Forbidden: insufficient role' } });
  }
  next();
};

module.exports = requireRole;
