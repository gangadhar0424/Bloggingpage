const Notification = require('../models/Notification');

exports.createNotification = async (userId, type, message, link) => {
  return Notification.create({ user: userId, type, message, link });
};
