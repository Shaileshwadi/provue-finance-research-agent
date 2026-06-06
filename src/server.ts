import express from "express";
import { agent } from "../agent/agent";

const app = express();

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("Finance Agent API is running");
});

// Ask endpoint
app.post("/ask", async (req, res) => {
  try {
    console.log("Request Body:", req.body);

    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        error: "Question is required"
      });
    }

    const answer = await agent(question);

    console.log("Answer:", answer);

    res.json({
      answer
    });

  } catch (error: any) {
    console.error("SERVER ERROR:", error);

    res.status(500).json({
      error: "Internal Server Error",
      message: error.message
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});