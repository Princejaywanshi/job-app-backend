const express = require("express");
const cors = require("cors");
const { jobs } = require("./data/job");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/jobs", (req, res) => {
  res.json(jobs);
});

app.post("/jobs/:id/complete", (req, res) => {
  const { id } = req.params;
  const { note } = req.body;

  if (!note || note.length < 5) {
    return res.status(400).json({ error: "Note must be 5+ chars" });
  }

  const job = jobs.find(j => j.id === id);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  job.status = "completed";
  job.note = note;
  job.completedAt = new Date();

  res.json(job);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});