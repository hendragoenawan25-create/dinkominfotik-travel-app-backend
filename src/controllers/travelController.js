const travelModel = require('../models/travelModel');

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

module.exports = { create, list, get, update, remove };
