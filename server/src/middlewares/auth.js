const jwt = require('jsonwebtoken');
const User = require('../models/User');

const requireAuth = async (req, res, next) => {
  let token = req.cookies?.accessToken || req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: { code: 401, message: 'No token, authorization denied' } });
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) throw new Error('User not found');
    next();
  } catch (err) {
    return res.status(401).json({ error: { code: 401, message: 'Token is not valid' } });
  }
};

module.exports = requireAuth;
