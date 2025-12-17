const db = require('../utils/db');

const createAttachment = async ({ travelId, filename, filepath, uploadedBy }) => {
  const q = `INSERT INTO attachments (travel_id, filename, filepath, uploaded_by) VALUES ($1,$2,$3,$4) RETURNING *`;
  const { rows } = await db.query(q, [travelId, filename, filepath, uploadedBy]);
  return rows[0];
};

const getAttachmentsByTravel = async (travelId) => {
  const { rows } = await db.query('SELECT * FROM attachments WHERE travel_id=$1 ORDER BY created_at DESC', [travelId]);
  return rows;
};

const deleteAttachment = async (id) => {
  const { rows } = await db.query('DELETE FROM attachments WHERE id=$1 RETURNING *', [id]);
  return rows[0];
};

const getAttachmentById = async (id) => {
  const { rows } = await db.query('SELECT * FROM attachments WHERE id=$1', [id]);
  return rows[0];
};

module.exports = { createAttachment, getAttachmentsByTravel, deleteAttachment, getAttachmentById };
