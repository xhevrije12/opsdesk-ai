
import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";

const app = express();

// Allow requests from our local React frontend.
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Parse incoming JSON requests.
app.use(express.json({ limit: "1mb" }));

// API routes.
app.use("/health", healthRoutes);

// Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
  });
});

export default app;
