import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "15mb" }));

app.post("/identify", async (req, res) => {
  try {
    const { imageBase64 } = req.body;

    const response = await fetch(
      "https://api.kindwise.com/v1/identification",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.KINDWISE_API_KEY,
        },
        body: JSON.stringify({
          images: [imageBase64],
          organs: ["leaf"],
          details: [
            "common_names",
            "taxonomy",
            "description",
            "confidence"
          ]
        }),
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (e) {
    res.status(500).json({ error: "Erro na identificação" });
  }
});

app.listen(process.env.PORT, () => {
  console.log("🚀 Backend ativo na porta 3000");
});
