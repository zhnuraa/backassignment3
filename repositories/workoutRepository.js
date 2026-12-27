import { pool } from '../config/db.js';

// Keep the field names already used by the dashboard.
const workoutFields = `w.id, t.name AS type, w.date::text AS date,
  w.duration_min AS "durationMin", w.calories, w.notes`;

const savedFields = `id, (SELECT name FROM workout_types WHERE id = workout_type_id) AS type,
  date::text AS date, duration_min AS "durationMin", calories, notes`;

export async function databaseTime() {
  const { rows } = await pool.query('SELECT NOW() AS time');
  return rows[0].time;
}

export async function listWorkoutTypes() {
  const { rows } = await pool.query('SELECT id, name FROM workout_types ORDER BY id');
  return rows;
}

export async function findWorkoutType(name) {
  const { rows } = await pool.query(
    'SELECT id FROM workout_types WHERE name = $1',
    [name]
  );
  return rows[0] ?? null;
}

export async function readWorkouts(typeId = null, search = '') {
  const { rows } = await pool.query(
    `SELECT ${workoutFields}
     FROM workouts w
     JOIN workout_types t ON t.id = w.workout_type_id
     WHERE ($1::integer IS NULL OR w.workout_type_id = $1)
       AND (strpos(lower(t.name), lower($2)) > 0
         OR strpos(lower(w.notes), lower($2)) > 0)
     ORDER BY w.id`,
    [typeId, search]
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${workoutFields}
     FROM workouts w
     JOIN workout_types t ON t.id = w.workout_type_id
     WHERE w.id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function insertWorkout(typeId, data, client = pool) {
  const { rows } = await client.query(
    `INSERT INTO workouts (workout_type_id, date, duration_min, calories, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${savedFields}`,
    [typeId, data.date, data.durationMin, data.calories, data.notes ?? '']
  );
  return rows[0];
}

export async function updateById(id, typeId, data) {
  // For PATCH, a missing field is a SQL NULL and COALESCE keeps the old value.
  const { rows } = await pool.query(
    `UPDATE workouts
     SET workout_type_id = COALESCE($2, workout_type_id),
         date = COALESCE($3, date),
         duration_min = COALESCE($4, duration_min),
         calories = COALESCE($5, calories),
         notes = COALESCE($6, notes)
     WHERE id = $1
     RETURNING ${savedFields}`,
    [id, typeId, data.date ?? null, data.durationMin ?? null, data.calories ?? null, data.notes ?? null]
  );
  return rows[0] ?? null;
}

export async function deleteById(id) {
  const result = await pool.query('DELETE FROM workouts WHERE id = $1', [id]);
  return result.rowCount > 0;
}

export async function insertRepeat(typeId, data) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Keep the duplicate check and insert together when two users repeat at once.
    await client.query('LOCK TABLE workouts IN SHARE ROW EXCLUSIVE MODE');
    const duplicate = await client.query(
      `SELECT id FROM workouts
       WHERE workout_type_id = $1 AND date = $2 AND duration_min = $3
         AND calories = $4 AND notes = $5
       LIMIT 1`,
      [typeId, data.date, data.durationMin, data.calories, data.notes]
    );
    let workout = null;
    if (duplicate.rowCount === 0) {
      workout = await insertWorkout(typeId, data, client);
    }
    await client.query('COMMIT');
    return workout;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
