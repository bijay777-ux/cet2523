import express from "express";
import * as exerciseController from "../controllers/exercise.controller.js";
import { validateExercise } from "../middlewares/validate.js";

const router = express.Router();

// Get all exercises
router.get("/", exerciseController.getAllExercises);

// Get exercise by ID
router.get("/:id", exerciseController.getExerciseById);

// Create new exercise
router.post("/", validateExercise, exerciseController.createExercise);

// Update exercise
router.put("/:id", validateExercise, exerciseController.updateExercise);

// Delete exercise
router.delete("/:id", exerciseController.deleteExercise);

export default router;
