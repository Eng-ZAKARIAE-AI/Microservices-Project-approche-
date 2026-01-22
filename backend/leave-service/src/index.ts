import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import leaveRoutes from "./routes/leaveRoutes";

// Load environment variables
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(leaveRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "Leave Service is running" });
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Leave Service running on port ${PORT}`);
});
