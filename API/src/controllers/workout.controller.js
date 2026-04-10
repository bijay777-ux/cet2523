let db;

export function initWorkoutController(database) {
  db = database;
}

async function resolveExerciseId(item) {
  if (item.exercise_id) {
    return item.exercise_id;
  }

  if (item.id) {
    return item.id;
  }

  if (!item.name) {
    return 1;
  }

  const existing = await db.get("SELECT id FROM exercises WHERE name = ?", [
    item.name,
  ]);

  if (existing) {
    return existing.id;
  }

  const inserted = await db.run(
    `INSERT INTO exercises (name, category, muscle_group, description)
     VALUES (?, ?, ?, ?)`,
    [item.name, "strength", "FULL_BODY", null],
  );

  return inserted.lastID;
}

async function replaceWorkoutExercises(workoutId, exercises = []) {
  await db.run("DELETE FROM workout_exercises WHERE workout_id = ?", [
    workoutId,
  ]);

  for (const item of exercises) {
    const exerciseId = await resolveExerciseId(item);

    await db.run(
      `INSERT INTO workout_exercises (workout_id, exercise_id, sets, reps, weight, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        workoutId,
        exerciseId,
        item.sets || null,
        item.reps || null,
        item.weight || null,
        item.notes || null,
      ],
    );
  }
}

export async function getAllWorkouts(req, res) {
  try {
    const userId = req.query.userId || 1; // Default to user 1 for now
    const workouts = await db.all(
      `SELECT w.*, COUNT(we.id) as exercise_count FROM workouts w 
       LEFT JOIN workout_exercises we ON w.id = we.workout_id
       WHERE w.user_id = ? 
       GROUP BY w.id
       ORDER BY w.date DESC`,
      [userId],
    );
    res.json({ success: true, data: workouts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getWorkoutById(req, res) {
  try {
    const { id } = req.params;
    const workout = await db.get("SELECT * FROM workouts WHERE id = ?", [id]);

    if (!workout) {
      return res
        .status(404)
        .json({ success: false, error: "Workout not found" });
    }

    const exercises = await db.all(
      `SELECT we.*, e.name, e.muscle_group FROM workout_exercises we
       JOIN exercises e ON we.exercise_id = e.id
       WHERE we.workout_id = ?`,
      [id],
    );

    res.json({ success: true, data: { ...workout, exercises } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function createWorkout(req, res) {
  try {
    const { name, type, date, duration, calories, notes, exercises } = req.body;
    const userId = req.query.userId || 1;

    const result = await db.run(
      `INSERT INTO workouts (user_id, name, type, date, duration, calories, notes) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, name, type, date, duration, calories, notes],
    );

    const workoutId = result.lastID;

    if (Array.isArray(exercises) && exercises.length > 0) {
      await replaceWorkoutExercises(workoutId, exercises);
    }

    const newWorkout = await db.get("SELECT * FROM workouts WHERE id = ?", [
      workoutId,
    ]);
    res.status(201).json({ success: true, data: newWorkout });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function updateWorkout(req, res) {
  try {
    const { id } = req.params;
    const { name, type, date, duration, calories, notes, exercises } = req.body;

    const existingWorkout = await db.get(
      "SELECT id FROM workouts WHERE id = ?",
      [id],
    );

    if (!existingWorkout) {
      return res
        .status(404)
        .json({ success: false, error: "Workout not found" });
    }

    await db.run(
      `UPDATE workouts SET name = ?, type = ?, date = ?, duration = ?, calories = ?, notes = ?
       WHERE id = ?`,
      [name, type, date, duration, calories, notes, id],
    );

    if (Array.isArray(exercises)) {
      await replaceWorkoutExercises(id, exercises);
    }

    const updatedWorkout = await db.get("SELECT * FROM workouts WHERE id = ?", [
      id,
    ]);
    res.json({ success: true, data: updatedWorkout });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function deleteWorkout(req, res) {
  try {
    const { id } = req.params;

    const existingWorkout = await db.get(
      "SELECT id FROM workouts WHERE id = ?",
      [id],
    );

    if (!existingWorkout) {
      return res
        .status(404)
        .json({ success: false, error: "Workout not found" });
    }

    await db.run("DELETE FROM workouts WHERE id = ?", [id]);
    res.json({ success: true, message: "Workout deleted" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
