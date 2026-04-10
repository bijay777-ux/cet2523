import express from "express";
import * as workoutController from "../controllers/workout.controller.js";
import { validateWorkout } from "../middlewares/validate.js";

const router = express.Router();

// Get all workouts for a user
router.get("/", workoutController.getAllWorkouts);

// Get single workout by ID
router.get("/:id", workoutController.getWorkoutById);

// Create new workout
router.post("/", validateWorkout, workoutController.createWorkout);

// Update workout
router.put("/:id", validateWorkout, workoutController.updateWorkout);

// Delete workout
router.delete("/:id", workoutController.deleteWorkout);

export default router;
