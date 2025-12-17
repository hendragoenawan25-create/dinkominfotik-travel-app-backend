const db = require('../utils/db');

const createUser = async ({ name, email, passwordHash, role = 'user' }) => {
  const q = `INSERT INTO users (name, email, password_hash, role) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role`;
  const { rows } = await db.query(q, [name, email, passwordHash, role]);
  return rows[0];
};

const findByEmail = async (email) => {
  const { rows } = await db.query('SELECT * FROM users WHERE email=$1', [email]);
  return rows[0];
};

const findById = async (id) => {
  const { rows } = await db.query('SELECT id, name, email, role FROM users WHERE id=$1', [id]);
  return rows[0];
};

module.exports = { createUser, findByEmail, findById };
