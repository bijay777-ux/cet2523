import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import workoutRoutes from "./routes/workouts.routes.js";
import exerciseRoutes from "./routes/exercises.routes.js";
import * as workoutController from "./controllers/workout.controller.js";
import * as exerciseController from "./controllers/exercise.controller.js";

// load env variables
dotenv.config();

const app = express();

// setup cors
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// Initialize database connection and controllers
export function initializeApp(db) {
  workoutController.initWorkoutController(db);
  exerciseController.initExerciseController(db);
}

// health route
app.get("/api/health", (req, res) => {
    res.json({ success: true, message: "API is running" });
});

// API routes
app.use("/api/workouts", workoutRoutes);
app.use("/api/exercises", exerciseRoutes);

// app.use(notFound);
// app.use(errorHandler);

export default app;
