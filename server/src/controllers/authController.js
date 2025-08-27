const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwtUtil = require('../utils/jwt');
const { registerSchema, loginSchema } = require('../utils/validators');

exports.register = async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    const exists = await User.findOne({ email: data.email });
    if (exists) return res.status(400).json({ error: { code: 400, message: 'Email already in use' } });
    const hash = await bcrypt.hash(data.password, 10);
    const user = await User.create({ ...data, password: hash });
    res.status(201).json({ user: { id: user._id, username: user.username, email: user.email } });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email }).select('+password');
    if (!user) return res.status(400).json({ error: { code: 400, message: 'Invalid credentials' } });
    const match = await bcrypt.compare(data.password, user.password);
    if (!match) return res.status(400).json({ error: { code: 400, message: 'Invalid credentials' } });
    const accessToken = jwtUtil.signAccessToken({ id: user._id });
    const refreshToken = jwtUtil.signRefreshToken({ id: user._id });
    res.cookie('accessToken', accessToken, { httpOnly: true, sameSite: 'lax' });
    res.cookie('refreshToken', refreshToken, { httpOnly: true, sameSite: 'lax' });
    res.json({ user: { id: user._id, username: user.username, email: user.email } });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.refresh = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken || req.body.refreshToken;
    if (!token) return res.status(401).json({ error: { code: 401, message: 'No refresh token' } });
    const decoded = jwtUtil.verifyRefreshToken(token);
    const accessToken = jwtUtil.signAccessToken({ id: decoded.id });
    const refreshToken = jwtUtil.signRefreshToken({ id: decoded.id });
    res.cookie('accessToken', accessToken, { httpOnly: true, sameSite: 'lax' });
    res.cookie('refreshToken', refreshToken, { httpOnly: true, sameSite: 'lax' });
    res.json({ accessToken, refreshToken });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out' });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    res.json({ user: req.user });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.socialLogin = async (req, res, next) => {
  try {
    // Implement Google/GitHub OAuth logic here
    res.status(501).json({ error: { code: 501, message: 'Social login not implemented' } });
  } catch (err) {
    console.error(err);
    next(err);
  }
};
