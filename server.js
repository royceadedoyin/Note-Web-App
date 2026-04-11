const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static(".")); // serve frontend

const FILE = "./data.json";

/* READ DATA */
function readData(){
  return JSON.parse(fs.readFileSync(FILE));
}

/* WRITE DATA */
function writeData(data){
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

/* GET NOTES */
app.get("/notes", (req, res) => {
  res.json(readData());
});

/* ADD NOTE */
app.post("/notes", (req, res) => {
  const data = readData();
  data.push(req.body);
  writeData(data);
  res.json({ success: true });
});

/* DELETE NOTE */
app.delete("/notes/:id", (req, res) => {
  const data = readData();
  data.splice(req.params.id, 1);
  writeData(data);
  res.json({ success: true });
});

/* EDIT NOTE */
app.put("/notes/:id", (req, res) => {
  const data = readData();
  data[req.params.id].text = req.body.text;
  writeData(data);
  res.json({ success: true });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});