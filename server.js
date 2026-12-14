const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));

let notes = [];
let nextId = 1;

app.get("/api/notes", (req, res) => res.json(notes));

app.post("/api/notes", (req, res) => {
  const note = { id: nextId++, text: req.body.text };
  notes.push(note);
  res.json(note);
});

app.delete("/api/notes/:id", (req, res) => {
  notes = notes.filter(n => n.id != req.params.id);
  res.json({ ok: true });
});

app.listen(process.env.PORT || 3000, () => console.log("Server running"));
