const cloudinary = require('../config/cloudinary');

exports.uploadImage = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: { code: 400, message: 'No file uploaded' } });
    const result = await cloudinary.uploader.upload_stream({ resource_type: 'image' }, (error, result) => {
      if (error) return next(error);
      res.json({ url: result.secure_url, publicId: result.public_id });
    });
    result.end(req.file.buffer);
  } catch (err) {
    next(err);
  }
};
