import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Watchmode Proxy APIs
  app.get("/api/watchmode/autocomplete", async (req, res) => {
    const apiKey = process.env.WATCHMODE_API_KEY || "05cah9SVn7qM1wqq77UCCnGCtI0aQMFzYhvXhmYp";
    const targetUrl = new URL("https://api.watchmode.com/v1/autocomplete-search/");
    targetUrl.searchParams.append("apiKey", apiKey);
    targetUrl.searchParams.append("search_type", "1"); // 1 = titles
    if (req.query.search_value) {
      targetUrl.searchParams.append("search_value", req.query.search_value as string);
    }
    try {
      const response = await fetch(targetUrl.toString());
      const data = await response.json();
      res.json(data);
    } catch (e) {
      console.error("Watchmode Autocomplete Proxy Error:", e);
      res.status(500).json({ error: "Failed to fetch data from Watchmode" });
    }
  });

  app.get("/api/watchmode/details", async (req, res) => {
    const apiKey = process.env.WATCHMODE_API_KEY || "05cah9SVn7qM1wqq77UCCnGCtI0aQMFzYhvXhmYp";
    const titleId = req.query.titleId;
    if (!titleId) {
      return res.status(400).json({ error: "Missing titleId" });
    }
    const targetUrl = new URL(`https://api.watchmode.com/v1/title/${titleId}/details/`);
    targetUrl.searchParams.append("apiKey", apiKey);
    targetUrl.searchParams.append("append_to_response", "sources");
    try {
      const response = await fetch(targetUrl.toString());
      const data = await response.json();
      res.json(data);
    } catch (e) {
      console.error("Watchmode Details Proxy Error:", e);
      res.status(500).json({ error: "Failed to fetch details from Watchmode" });
    }
  });

  // OMDB Proxy API
  app.get("/api/omdb", async (req, res) => {
    const apiKey = process.env.OMDB_API_KEY || "81cbd11c";

    const targetUrl = new URL("http://www.omdbapi.com/");
    
    // Add all query params from the original request
    for (const [key, value] of Object.entries(req.query)) {
      if (value) {
        targetUrl.searchParams.append(key, value as string);
      }
    }
    
    // Append the API key
    targetUrl.searchParams.append("apikey", apiKey);

    try {
      const response = await fetch(targetUrl.toString());
      const data = await response.json();
      
      if (data.Response === "False") {
         res.status(400).json(data);
         return;
      }
      
      res.json(data);
    } catch (e) {
      console.error("OMDB Proxy Error:", e);
      res.status(500).json({ error: "Failed to fetch data from OMDB" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Provide a SPA fallback
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
