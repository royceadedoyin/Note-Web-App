const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(express.json());
app.use(express.static(".")); // serve frontend

// connect to database (creates file if not exists)
const db = new sqlite3.Database("./notes.db");

// create table
db.run(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT,
    date TEXT
  )
`);

/* GET NOTES */
app.get("/notes", (req, res) => {
  db.all("SELECT * FROM notes ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

/* ADD NOTE */
app.post("/notes", (req, res) => {
  const { text, date } = req.body;

  db.run(
    "INSERT INTO notes (text, date) VALUES (?, ?)",
    [text, date],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

/* DELETE NOTE */
app.delete("/notes/:id", (req, res) => {
  db.run("DELETE FROM notes WHERE id = ?", [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

/* EDIT NOTE */
app.put("/notes/:id", (req, res) => {
  const { text } = req.body;

  db.run(
    "UPDATE notes SET text = ? WHERE id = ?",
    [text, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});