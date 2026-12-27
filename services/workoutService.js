import * as repository from '../repositories/workoutRepository.js';

function workoutError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function getTypeId(name) {
  const type = await repository.findWorkoutType(name);
  if (!type) {
    throw workoutError(400, 'Choose a valid workout type');
  }
  return type.id;
}

export function listWorkoutTypes() {
  return repository.listWorkoutTypes();
}

export async function listWorkouts(query) {
  let typeId = null;
  if (query.type) {
    typeId = await getTypeId(query.type.toLowerCase());
  }
  const workouts = await repository.readWorkouts(typeId, query.search || '');
  const sort = query.sort || 'date';
  const order = query.order || 'asc';
  workouts.sort((a, b) => {
    if (a[sort] === b[sort]) return 0;
    if (order === 'desc') {
      return a[sort] < b[sort] ? 1 : -1;
    }
    return a[sort] > b[sort] ? 1 : -1;
  });

  const page = Number(query.page || 1);
  const limit = Number(query.limit || 5);
  const totalItems = workouts.length;
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    data: workouts.slice(start, end),
    pagination: {
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems / limit)
    }
  };
}

export async function findWorkout(id) {
  const workout = await repository.findById(id);
  if (!workout) {
    throw workoutError(404, `Workout with id ${id} not found`);
  }
  return workout;
}

export async function addWorkout(data) {
  const typeId = await getTypeId(data.type);
  return repository.insertWorkout(typeId, data);
}

export async function updateWorkout(id, data, partial) {
  let typeId = null;
  if (data.type !== undefined) {
    typeId = await getTypeId(data.type);
  }
  if (!partial) {
    data = { ...data, notes: data.notes ?? '' };
  }
  const workout = await repository.updateById(id, typeId, data);
  if (!workout) {
    throw workoutError(404, `Workout with id ${id} not found`);
  }
  return workout;
}

export async function removeWorkout(id) {
  const deleted = await repository.deleteById(id);
  if (!deleted) {
    throw workoutError(404, `Workout with id ${id} not found`);
  }
}
export async function calculateStatistics() {
  const workouts = await repository.readWorkouts();
  let totalDuration = 0;
  let totalCalories = 0;

  for (const workout of workouts) {
    totalDuration += workout.durationMin;
    totalCalories += workout.calories;
  }

  return { totalWorkouts: workouts.length, totalDuration, totalCalories };
}

// Copy the old fields and ask the repository to check for duplicates.
export async function copyWorkout(id, date) {
  const original = await findWorkout(id);
  const typeId = await getTypeId(original.type);
  const workout = await repository.insertRepeat(typeId, { ...original, date });
  if (!workout) {
    throw workoutError(409, 'An identical workout already exists on this date');
  }
  return workout;
}
