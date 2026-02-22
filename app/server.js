const express = require("express");
const { Pool } = require("pg");
const path = require("path");

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

app.get("/", async (_req, res) => {

  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/todos", async (_req, res) => {
  const result = await pool.query("SELECT id, text, created_at FROM todos ORDER BY id DESC;");
  res.json(result.rows);
});

app.post("/todos", async (req, res) => {
  const text = (req.body?.text || "").trim();
  if (!text) return res.status(400).json({ error: "text ist Pflicht" });

  const result = await pool.query(
    "INSERT INTO todos(text) VALUES($1) RETURNING id, text, created_at;",
    [text]
  );
  res.status(201).json(result.rows[0]);
});

const port = Number(process.env.PORT || 3000);

initDb()
  .then(() => app.listen(port, () => console.log(`Web läuft auf Port ${port}`)))
  .catch((err) => {
    console.error("DB Init Fehler:", err);
    process.exit(1);
  });
