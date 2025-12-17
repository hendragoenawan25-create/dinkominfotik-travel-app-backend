const travelModel = require('../models/travelModel');
const userModel = require('../models/userModel');

const create = async (req, res, next) => {
  try {
    const payload = { userId: req.userId, ...req.body };
    const travel = await travelModel.createTravel(payload);
    res.status(201).json(travel);
  } catch (err) { next(err); }
};

const list = async (req, res, next) => {
  try {
    const travels = await travelModel.getTravelsByUser(req.userId);
    res.json(travels);
  } catch (err) { next(err); }
};

const get = async (req, res, next) => {
  try {
    const travel = await travelModel.getTravelById(req.params.id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    if (travel.user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    res.json(travel);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const travel = await travelModel.getTravelById(req.params.id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    if (travel.user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    const updated = await travelModel.updateTravel(req.params.id, req.body);
    res.json(updated);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const travel = await travelModel.getTravelById(req.params.id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    if (travel.user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    const deleted = await travelModel.deleteTravel(req.params.id);
    res.json(deleted);
  } catch (err) { next(err); }
};

const approve = async (req, res, next) => {
  try {
    const travel = await travelModel.getTravelById(req.params.id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    const user = await userModel.findById(req.userId);
    if (!user || user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const { action, notes } = req.body;
    if (!action || !['approve', 'reject'].includes(action)) return res.status(400).json({ error: 'Invalid action' });
    const status = action === 'approve' ? 'approved' : 'rejected';
    const updated = await travelModel.updateTravel(req.params.id, { status, approver_id: req.userId, approval_date: new Date(), notes });
    res.json(updated);
  } catch (err) { next(err); }
};

module.exports = { create, list, get, update, remove };
