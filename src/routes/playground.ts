import { Router } from "express";

export const router = Router();

router.get("/", (_req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>API Hub — Playground</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #0a0a0b; color: #fafafa; }
    .container { max-width: 900px; margin: 0 auto; padding: 2rem; }
    h1 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    .subtitle { color: #a1a1aa; font-size: 0.875rem; margin-bottom: 2rem; }
    .endpoint { background: #141416; border: 1px solid #2a2a2e; border-radius: 12px; padding: 1.25rem; margin-bottom: 1rem; }
    .endpoint h3 { font-size: 0.875rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem; }
    .method { background: #22c55e20; color: #22c55e; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
    .path { color: #a1a1aa; font-family: monospace; font-size: 0.875rem; }
    .desc { color: #71717a; font-size: 0.8rem; margin-bottom: 0.75rem; }
    .try-row { display: flex; gap: 0.5rem; align-items: center; }
    input { background: #0a0a0b; border: 1px solid #2a2a2e; color: #fafafa; padding: 0.5rem 0.75rem; border-radius: 8px; font-size: 0.8rem; flex: 1; }
    input:focus { outline: none; border-color: #6366f1; }
    button { background: #6366f1; color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-size: 0.8rem; font-weight: 500; }
    button:hover { background: #818cf8; }
    pre { background: #0a0a0b; border: 1px solid #2a2a2e; border-radius: 8px; padding: 1rem; margin-top: 0.75rem; font-size: 0.8rem; overflow-x: auto; color: #a1a1aa; display: none; max-height: 300px; }
    pre.visible { display: block; }
    .stats { display: flex; gap: 1rem; margin-bottom: 2rem; }
    .stat { background: #141416; border: 1px solid #2a2a2e; border-radius: 8px; padding: 0.75rem 1rem; flex: 1; text-align: center; }
    .stat-value { font-size: 1.25rem; font-weight: 700; color: #6366f1; }
    .stat-label { font-size: 0.7rem; color: #71717a; margin-top: 0.25rem; }
  </style>
</head>
<body>
  <div class="container">
    <h1>API Hub Playground</h1>
    <p class="subtitle">Interactive API explorer with caching, rate limiting, and aggregated endpoints</p>

    <div class="stats">
      <div class="stat"><div class="stat-value">4</div><div class="stat-label">Endpoints</div></div>
      <div class="stat"><div class="stat-value">5min</div><div class="stat-label">Cache TTL</div></div>
      <div class="stat"><div class="stat-value">100/min</div><div class="stat-label">Rate Limit</div></div>
    </div>

    <div class="endpoint">
      <h3><span class="method">GET</span> <span class="path">/api/weather</span></h3>
      <p class="desc">Get weather data for a city</p>
      <div class="try-row">
        <input id="weather-input" placeholder="City name (e.g., London)" value="London">
        <button onclick="tryEndpoint('weather')">Try it</button>
      </div>
      <pre id="weather-result"></pre>
    </div>

    <div class="endpoint">
      <h3><span class="method">GET</span> <span class="path">/api/crypto</span></h3>
      <p class="desc">Get cryptocurrency price data</p>
      <div class="try-row">
        <input id="crypto-input" placeholder="Symbol (e.g., BTC)" value="BTC">
        <button onclick="tryEndpoint('crypto')">Try it</button>
      </div>
      <pre id="crypto-result"></pre>
    </div>

    <div class="endpoint">
      <h3><span class="method">GET</span> <span class="path">/api/news</span></h3>
      <p class="desc">Search news articles</p>
      <div class="try-row">
        <input id="news-input" placeholder="Search query (e.g., technology)" value="technology">
        <button onclick="tryEndpoint('news')">Try it</button>
      </div>
      <pre id="news-result"></pre>
    </div>

    <div class="endpoint">
      <h3><span class="method">GET</span> <span class="path">/api/github/user/:username</span></h3>
      <p class="desc">Get GitHub user profile</p>
      <div class="try-row">
        <input id="github-input" placeholder="Username (e.g., octocat)" value="octocat">
        <button onclick="tryEndpoint('github')">Try it</button>
      </div>
      <pre id="github-result"></pre>
    </div>
  </div>

  <script>
    async function tryEndpoint(name) {
      const input = document.getElementById(name + '-input').value;
      const resultEl = document.getElementById(name + '-result');
      resultEl.classList.add('visible');
      resultEl.textContent = 'Loading...';

      const urls = {
        weather: '/api/weather?city=' + encodeURIComponent(input),
        crypto: '/api/crypto?symbol=' + encodeURIComponent(input),
        news: '/api/news?query=' + encodeURIComponent(input),
        github: '/api/github/user/' + encodeURIComponent(input),
      };

      try {
        const res = await fetch(urls[name]);
        const data = await res.json();
        resultEl.textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        resultEl.textContent = 'Error: ' + err.message;
      }
    }
  </script>
</body>
</html>`);
});
