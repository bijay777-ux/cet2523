import { connectDb } from "../config/db.js";
import dotenv from "dotenv";

dotenv.config();

async function seedDatabase() {
  try {
    const db = await connectDb();

    await db.run(
      `INSERT OR IGNORE INTO users (id, name, email, password)
       VALUES (1, 'Demo User', 'demo@fitlog.local', 'demo-password')`,
    );

    // Seed exercises
    const exercises = [
      { name: "Barbell Bench Press", category: "strength", muscle_group: "CHEST" },
      { name: "Dumbbell Lunges", category: "strength", muscle_group: "LEGS" },
      { name: "Pull Ups", category: "strength", muscle_group: "BACK" },
      { name: "Overhead Press", category: "strength", muscle_group: "SHOULDERS" },
      { name: "Plank Hold", category: "strength", muscle_group: "CORE" },
      { name: "Deadlifts", category: "strength", muscle_group: "LEGS" },
      { name: "Hammer Curls", category: "strength", muscle_group: "ARMS" },
      { name: "Lateral Raises", category: "strength", muscle_group: "SHOULDERS" },
      { name: "Incline DB Flys", category: "strength", muscle_group: "CHEST" },
      { name: "Tricep Pushdowns", category: "strength", muscle_group: "ARMS" },
      { name: "Leg Press", category: "strength", muscle_group: "LEGS" },
      { name: "Running", category: "cardio", muscle_group: "LEGS" },
      { name: "Swimming", category: "cardio", muscle_group: "FULL_BODY" },
      { name: "Cycling", category: "cardio", muscle_group: "LEGS" },
      { name: "Yoga", category: "flexibility", muscle_group: "FULL_BODY" },
    ];

    for (const exercise of exercises) {
      await db.run(
        "INSERT OR IGNORE INTO exercises (name, category, muscle_group) VALUES (?, ?, ?)",
        [exercise.name, exercise.category, exercise.muscle_group]
      );
    }

    const workoutCount = await db.get(
      "SELECT COUNT(*) as count FROM workouts WHERE user_id = 1",
    );

    if (!workoutCount.count) {
      const workoutRows = [
        {
          name: "Push Day",
          type: "Strength",
          date: "2026-04-08",
          duration: 45,
          calories: 320,
          notes: "Solid pressing session.",
          items: [
            { exerciseName: "Barbell Bench Press", sets: 4, reps: "10" },
            { exerciseName: "Incline DB Flys", sets: 3, reps: "12" },
            { exerciseName: "Tricep Pushdowns", sets: 4, reps: "12" },
          ],
        },
        {
          name: "Leg Day",
          type: "Strength",
          date: "2026-04-06",
          duration: 50,
          calories: 380,
          notes: "Heavy compounds.",
          items: [
            { exerciseName: "Deadlifts", sets: 5, reps: "5" },
            { exerciseName: "Leg Press", sets: 4, reps: "10" },
            { exerciseName: "Dumbbell Lunges", sets: 3, reps: "12" },
          ],
        },
      ];

      for (const workout of workoutRows) {
        const createdWorkout = await db.run(
          `INSERT INTO workouts (user_id, name, type, date, duration, calories, notes)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            1,
            workout.name,
            workout.type,
            workout.date,
            workout.duration,
            workout.calories,
            workout.notes,
          ],
        );

        for (const item of workout.items) {
          const exercise = await db.get(
            "SELECT id FROM exercises WHERE name = ?",
            [item.exerciseName],
          );

          if (!exercise) {
            continue;
          }

          await db.run(
            `INSERT INTO workout_exercises (workout_id, exercise_id, sets, reps)
             VALUES (?, ?, ?, ?)`,
            [createdWorkout.lastID, exercise.id, item.sets, item.reps],
          );
        }
      }
    }

    console.log("✅ Database seeded successfully!");
    await db.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seedDatabase();
