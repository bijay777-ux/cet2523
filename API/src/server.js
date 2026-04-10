import dotenv from "dotenv";
import app, { initializeApp } from "./app.js";
import { connectDb } from "./config/db.js";

dotenv.config();
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    const db = await connectDb();
    initializeApp(db);

    app.listen(PORT, () =>
      console.log(`API listening on http://localhost:${PORT}`),
    );
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
