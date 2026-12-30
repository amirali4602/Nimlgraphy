import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.resolve(here, "../frontend")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "nimlgraphy-api" });
});

app.listen(port, () => {
  console.log(`Nimlgraphy is running on http://localhost:${port}`);
});
