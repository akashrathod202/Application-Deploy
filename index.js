
import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", async (req, res) => {
  try {
    const html = await readFile(
      path.join(__dirname, "index.html"),
      "utf-8"
    );

    res.send(html);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load homepage");
  }
});

const PORT = 8080;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
