import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { query } from "./config/db.js";
import { fetchUserStats, generateRoadmap } from "./services/pythonBridge.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => res.send("API Running"));

app.post("/api/test-pipeline", async (req, res) => {
  const { leetcode, codeforces } = req.body;
  try {
    const data = await fetchUserStats(leetcode, codeforces);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/roadmap", async (req, res) => {
  const { leetcode, codeforces } = req.body;
  try {
    const roadmap = await generateRoadmap(leetcode, codeforces);
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ error: "Failed to generate roadmap" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
