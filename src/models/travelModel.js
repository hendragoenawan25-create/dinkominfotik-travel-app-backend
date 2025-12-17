const db = require('../utils/db');

const createTravel = async ({ userId, title, purpose, start_date, end_date, destination }) => {
  const q = `INSERT INTO travels (user_id, title, purpose, start_date, end_date, destination) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`;
  const { rows } = await db.query(q, [userId, title, purpose, start_date, end_date, destination]);
  return rows[0];
};

const getTravelsByUser = async (userId) => {
  const { rows } = await db.query('SELECT * FROM travels WHERE user_id=$1 ORDER BY created_at DESC', [userId]);
  return rows;
};

const getTravelById = async (id) => {
  const { rows } = await db.query('SELECT * FROM travels WHERE id=$1', [id]);
  return rows[0];
};

const updateTravel = async (id, fields) => {
  const keys = Object.keys(fields);
  const values = Object.values(fields);
  const set = keys.map((k, i) => `${k}=$${i + 1}`).join(', ');
  const q = `UPDATE travels SET ${set} WHERE id=$${keys.length + 1} RETURNING *`;
  const { rows } = await db.query(q, [...values, id]);
  return rows[0];
};

const deleteTravel = async (id) => {
  const { rows } = await db.query('DELETE FROM travels WHERE id=$1 RETURNING *', [id]);
  return rows[0];
};

module.exports = { createTravel, getTravelsByUser, getTravelById, updateTravel, deleteTravel };
