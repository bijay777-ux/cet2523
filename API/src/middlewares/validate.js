import { body, validationResult, param } from "express-validator";

export const bookRules = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("author").trim().notEmpty().withMessage("Author is required"),
  body("genre").trim().notEmpty().withMessage("Genre is required"),
  body("published_year").isInt({ min: 1000, max: 2100 }),
  body("price").isFloat({ min: 0 }),
  body("in_stock").isInt({ min: 0, max: 1 }),
];

export const workoutRules = [
  body("name").trim().notEmpty().withMessage("Workout name is required"),
  body("type").trim().notEmpty().withMessage("Workout type is required"),
  body("date").trim().notEmpty().withMessage("Workout date is required"),
  body("duration")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Duration must be a positive number"),
  body("calories")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Calories must be a positive number"),
];

export const exerciseRules = [
  body("name").trim().notEmpty().withMessage("Exercise name is required"),
  body("category")
    .trim()
    .notEmpty()
    .withMessage("Exercise category is required"),
  body("muscle_group")
    .trim()
    .notEmpty()
    .withMessage("Muscle group is required"),
];

export function validate(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.array(),
    });
  }
  next();
}

export const validateWorkout = [...workoutRules, validate];
export const validateExercise = [...exerciseRules, validate];
