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

const attachmentModel = require('../models/attachmentModel');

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

const uploadAttachment = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const travel = await travelModel.getTravelById(req.params.id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    if (travel.user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    const saved = await attachmentModel.createAttachment({ travelId: req.params.id, filename: req.file.originalname, filepath: req.file.path, uploadedBy: req.userId });
    res.status(201).json(saved);
  } catch (err) { next(err); }
};

const listAttachments = async (req, res, next) => {
  try {
    const travel = await travelModel.getTravelById(req.params.id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    if (travel.user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    const files = await attachmentModel.getAttachmentsByTravel(req.params.id);
    res.json(files);
  } catch (err) { next(err); }
};

const deleteAttachment = async (req, res, next) => {
  try {
    const att = await attachmentModel.getAttachmentById(req.params.attId);
    if (!att) return res.status(404).json({ error: 'Not found' });
    const travel = await travelModel.getTravelById(att.travel_id);
    if (!travel) return res.status(404).json({ error: 'Not found' });
    if (travel.user_id !== req.userId && (await userModel.findById(req.userId)).role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    // remove physical file
    const fs = require('fs').promises;
    try { await fs.unlink(att.filepath); } catch (e) { /* ignore missing file */ }
    const deleted = await attachmentModel.deleteAttachment(req.params.attId);
    res.json(deleted);
  } catch (err) { next(err); }
};

module.exports = { create, list, get, update, remove, approve, uploadAttachment, listAttachments, deleteAttachment };
