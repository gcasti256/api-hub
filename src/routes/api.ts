import { Router, Request, Response } from "express";
import { getCached, setCache, getCacheStats } from "../lib/cache";

export const router = Router();

// --- Weather API ---
router.get("/weather", async (req: Request, res: Response) => {
  const city = (req.query.city as string) || "London";
  const cacheKey = `weather:${city.toLowerCase()}`;

  const cached = getCached(cacheKey);
  if (cached) return res.json({ ...cached as object, _cached: true });

  // Simulated weather data (replace with real API in production)
  const data = {
    city,
    temperature: Math.round(15 + Math.random() * 20),
    humidity: Math.round(40 + Math.random() * 40),
    condition: ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"][Math.floor(Math.random() * 4)],
    wind_speed: Math.round(5 + Math.random() * 25),
    timestamp: new Date().toISOString(),
  };

  setCache(cacheKey, data, 600);
  res.json(data);
});

// --- Crypto API ---
router.get("/crypto", async (req: Request, res: Response) => {
  const symbol = ((req.query.symbol as string) || "BTC").toUpperCase();
  const cacheKey = `crypto:${symbol}`;

  const cached = getCached(cacheKey);
  if (cached) return res.json({ ...cached as object, _cached: true });

  const basePrices: Record<string, number> = {
    BTC: 67000,
    ETH: 3500,
    SOL: 180,
    DOGE: 0.15,
  };

  const basePrice = basePrices[symbol] || 100;
  const data = {
    symbol,
    price: +(basePrice * (0.95 + Math.random() * 0.1)).toFixed(2),
    change_24h: +((Math.random() - 0.5) * 10).toFixed(2),
    market_cap: +(basePrice * 1000000 * (0.9 + Math.random() * 0.2)).toFixed(0),
    volume_24h: +(basePrice * 100000 * Math.random()).toFixed(0),
    timestamp: new Date().toISOString(),
  };

  setCache(cacheKey, data, 60);
  res.json(data);
});

// --- News API ---
router.get("/news", async (req: Request, res: Response) => {
  const query = (req.query.query as string) || "technology";
  const cacheKey = `news:${query.toLowerCase()}`;

  const cached = getCached(cacheKey);
  if (cached) return res.json({ ...cached as object, _cached: true });

  const data = {
    query,
    total_results: 5,
    articles: Array.from({ length: 5 }, (_, i) => ({
      title: `${query.charAt(0).toUpperCase() + query.slice(1)} News Article ${i + 1}`,
      source: ["TechCrunch", "Wired", "The Verge", "Ars Technica", "Hacker News"][i],
      published_at: new Date(Date.now() - i * 3600000).toISOString(),
      url: `https://example.com/article-${i + 1}`,
      summary: `Latest developments in ${query} industry. This article covers recent trends and breakthroughs.`,
    })),
    timestamp: new Date().toISOString(),
  };

  setCache(cacheKey, data, 1800);
  res.json(data);
});

// --- GitHub API (proxied) ---
router.get("/github/user/:username", async (req: Request, res: Response) => {
  const { username } = req.params;
  const cacheKey = `github:${username}`;

  const cached = getCached(cacheKey);
  if (cached) return res.json({ ...cached as object, _cached: true });

  try {
    const response = await fetch(`https://api.github.com/users/${username}`, {
      headers: { "User-Agent": "API-Hub/1.0" },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: `GitHub API error: ${response.status}` });
    }

    const user = (await response.json()) as Record<string, unknown>;
    const data = {
      username: user.login,
      name: user.name,
      bio: user.bio,
      avatar_url: user.avatar_url,
      public_repos: user.public_repos,
      followers: user.followers,
      following: user.following,
      created_at: user.created_at,
      html_url: user.html_url,
      timestamp: new Date().toISOString(),
    };

    setCache(cacheKey, data, 3600);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch GitHub user data" });
  }
});

// --- Cache stats ---
router.get("/cache/stats", (_req: Request, res: Response) => {
  res.json(getCacheStats());
});
