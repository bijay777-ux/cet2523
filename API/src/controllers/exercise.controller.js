let db;

export function initExerciseController(database) {
  db = database;
}

export async function getAllExercises(req, res) {
  try {
    const exercises = await db.all("SELECT * FROM exercises ORDER BY name ASC");
    res.json({ success: true, data: exercises });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getExerciseById(req, res) {
  try {
    const { id } = req.params;
    const exercise = await db.get("SELECT * FROM exercises WHERE id = ?", [id]);

    if (!exercise) {
      return res
        .status(404)
        .json({ success: false, error: "Exercise not found" });
    }

    res.json({ success: true, data: exercise });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function createExercise(req, res) {
  try {
    const { name, category, muscle_group, description } = req.body;

    const result = await db.run(
      `INSERT INTO exercises (name, category, muscle_group, description)
       VALUES (?, ?, ?, ?)`,
      [name, category, muscle_group, description],
    );

    const newExercise = await db.get("SELECT * FROM exercises WHERE id = ?", [
      result.lastID,
    ]);
    res.status(201).json({ success: true, data: newExercise });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function updateExercise(req, res) {
  try {
    const { id } = req.params;
    const { name, category, muscle_group, description } = req.body;

    await db.run(
      `UPDATE exercises SET name = ?, category = ?, muscle_group = ?, description = ?
       WHERE id = ?`,
      [name, category, muscle_group, description, id],
    );

    const updatedExercise = await db.get(
      "SELECT * FROM exercises WHERE id = ?",
      [id],
    );
    res.json({ success: true, data: updatedExercise });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function deleteExercise(req, res) {
  try {
    const { id } = req.params;
    await db.run("DELETE FROM exercises WHERE id = ?", [id]);
    res.json({ success: true, message: "Exercise deleted" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
