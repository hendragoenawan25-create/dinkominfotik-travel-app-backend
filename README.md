# dinkominfotik-travel-app-backend
A simple Express + PostgreSQL backend for a Business Travel Management app.

Prerequisites
- Node.js (>=18)
- PostgreSQL database

Setup
1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:

```bash
npm install
```

3. Initialize database (example SQL):

```sql
CREATE TABLE users (
	id SERIAL PRIMARY KEY,
	name TEXT NOT NULL,
	email TEXT UNIQUE NOT NULL,
	password_hash TEXT NOT NULL,
	role TEXT DEFAULT 'user',
	created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE travels (
	id SERIAL PRIMARY KEY,
	user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
	title TEXT,
	purpose TEXT,
	destination TEXT,
	start_date DATE,
	end_date DATE,
	created_at TIMESTAMP DEFAULT now()
);
```

Run

```bash
npm run dev
```

API
- `POST /api/auth/register` — register
- `POST /api/auth/login` — login
- Protected routes (Authorization: `Bearer <token>`):
	- `POST /api/travels` — create travel
	- `GET /api/travels` — list travels for user
	- `GET /api/travels/:id` — get travel
	- `PUT /api/travels/:id` — update travel
	- `DELETE /api/travels/:id` — delete travel

