/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import app from "./app";

// Load environment variables (mostly for local use)
dotenv.config({ path: ['.env.local', '.env'] });

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// -------------------------------------------------------------
// VITE MIDDLEWARE AND STATIC SERVING
// -------------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode: Integrate Vite development server
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted as middleware");
  } else {
    // Production mode: Serve the built static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static build output will be served from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StartupGPT Server successfully running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
