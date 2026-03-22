export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "API Hub",
    version: "1.0.0",
    description: "Unified API aggregator with caching, rate limiting, and auto-generated documentation",
  },
  servers: [{ url: "http://localhost:4000" }],
  paths: {
    "/api/weather": {
      get: {
        summary: "Get weather data",
        parameters: [
          { name: "city", in: "query", required: true, schema: { type: "string" }, description: "City name" },
        ],
        responses: {
          "200": { description: "Weather data", content: { "application/json": { schema: { type: "object" } } } },
        },
      },
    },
    "/api/crypto": {
      get: {
        summary: "Get cryptocurrency price",
        parameters: [
          { name: "symbol", in: "query", required: true, schema: { type: "string" }, description: "Crypto symbol (BTC, ETH)" },
        ],
        responses: {
          "200": { description: "Crypto price data", content: { "application/json": { schema: { type: "object" } } } },
        },
      },
    },
    "/api/news": {
      get: {
        summary: "Search news articles",
        parameters: [
          { name: "query", in: "query", required: true, schema: { type: "string" }, description: "Search query" },
        ],
        responses: {
          "200": { description: "News articles", content: { "application/json": { schema: { type: "object" } } } },
        },
      },
    },
    "/api/github/user/{username}": {
      get: {
        summary: "Get GitHub user profile",
        parameters: [
          { name: "username", in: "path", required: true, schema: { type: "string" }, description: "GitHub username" },
        ],
        responses: {
          "200": { description: "GitHub user data", content: { "application/json": { schema: { type: "object" } } } },
        },
      },
    },
    "/health": {
      get: {
        summary: "Health check",
        responses: {
          "200": { description: "Server health status" },
        },
      },
    },
  },
};
