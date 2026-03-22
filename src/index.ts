import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { router as apiRouter } from "./routes/api";
import { router as playgroundRouter } from "./routes/playground";
import { openApiSpec } from "./lib/openapi";

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests, please try again later" },
  })
);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// OpenAPI spec
app.get("/openapi.json", (_req, res) => {
  res.json(openApiSpec);
});

// API routes
app.use("/api", apiRouter);

// Playground UI
app.use("/playground", playgroundRouter);

// Root
app.get("/", (_req, res) => {
  res.json({
    name: "API Hub",
    version: "1.0.0",
    docs: "/playground",
    health: "/health",
    spec: "/openapi.json",
    endpoints: {
      weather: "/api/weather?city=London",
      crypto: "/api/crypto?symbol=BTC",
      news: "/api/news?query=technology",
      github: "/api/github/user/octocat",
    },
  });
});

app.listen(PORT, () => {
  console.log(`API Hub running at http://localhost:${PORT}`);
  console.log(`Playground: http://localhost:${PORT}/playground`);
});
