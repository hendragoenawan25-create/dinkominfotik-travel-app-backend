const userModel = require('../models/userModel');

module.exports = (requiredRole) => async (req, res, next) => {
  try {
    const user = await userModel.findById(req.userId);
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    if (user.role !== requiredRole) return res.status(403).json({ error: 'Forbidden' });
    next();
  } catch (err) {
    next(err);
  }
};
