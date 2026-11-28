
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>My First Deployed Website</title>
      </head>
      <body>
        <h1>Welcome to my website!</h1>
        <p>This website is running on an AWS EC2 server.</p>
      </body>
    </html>
  `);
});

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
