import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";

const app = express();


const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

if (
  process.env.CODESPACE_NAME &&
  process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
) {
  allowedOrigins.push(
    `https://${process.env.CODESPACE_NAME}-5173.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
  );
}

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  },
}));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({ message: "AURA Backend API is running!" });
});

app.use("/api/auth", authRoutes);

app.use((error, _req, res, _next) => {
  console.error("========== BACKEND ERROR ==========");
  console.error(error);
  console.error("Error code:", error.code);
  console.error("Error message:", error.message);
  console.error("===================================");

  const status = error.status || 500;

  res.status(status).json({
    message: status === 500
      ? "An unexpected server error occurred."
      : error.message,
  });
});

export default app;
