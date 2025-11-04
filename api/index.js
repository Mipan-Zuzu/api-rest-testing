import express from "express";
import serverless from "serverless-http";

const app = express();

app.use(express.json());

// Route utama
app.get("/", (req, res) => {
  res.send("Halo dari API Express di Vercel 🚀");
});

// Route contoh lain
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Isaka" },
    { id: 2, name: "Lingga" }
  ]);
});

// Export sebagai serverless function
export default serverless(app);
