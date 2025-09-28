require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");
const config = require("./config");

const { PORT, DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT } = config;

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Conexión única reutilizable
let pool;
async function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      port: DB_PORT ? parseInt(DB_PORT, 10) : 3306,
    });
  }
  return pool;
}

app.get("/", async (req, res) => {
  try {
    const p = await getPool();
    const [rows] = await p.query("SELECT * FROM empleados ORDER BY id ASC");
    res.render("index", { rows });
  } catch (err) {
    res.status(500).send("Error interno");
  }
});

app.listen(PORT, () => {
  console.log(
    `App escuchando en http://localhost:${PORT} - conectando a ${DB_HOST}`,
  );
});
