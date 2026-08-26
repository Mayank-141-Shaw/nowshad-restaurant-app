import express from "express";
import itemRoutes from "./routes/itemRoutes.js";

const app = express();

// Standard middleware
app.use(express.json());

// Enable CORS for testing
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "UP", timestamp: new Date().toISOString() });
});

// App Info welcome endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Standalone Node.js CRUD REST API",
    endpoints: {
      health: "/health",
      items: "/api/items"
    }
  });
});

// Mount routes
app.use("/api/items", itemRoutes);

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Resource not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error Details:", err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong on the server",
    error: process.env.NODE_ENV === "development" ? err.message : null
  });
});

export default app;
