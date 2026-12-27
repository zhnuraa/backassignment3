import { Router } from 'express';
import {
  getWorkouts, getWorkout, createWorkout, replaceWorkout,
  patchWorkout, deleteWorkout, getStatistics, repeatWorkout, getWorkoutTypes
} from '../controllers/workoutController.js';
import { validateWorkout, validateQuery, validateRepeat, validateWorkoutId } from '../middleware/validation.js';
import { methodNotAllowed } from '../middleware/errorHandler.js';

const router = Router();

router.route('/')
  .get(validateQuery, getWorkouts)
  .post(validateWorkout, createWorkout)
  .all(methodNotAllowed('GET, POST'));

router.route('/stats')
  .get(getStatistics)
  .all(methodNotAllowed('GET'));

router.route('/:id/repeat')
  .post(validateWorkoutId, validateRepeat, repeatWorkout)
  .all(methodNotAllowed('POST'));

router.route('/:id')
  .get(validateWorkoutId, getWorkout)
  .put(validateWorkoutId, validateWorkout, replaceWorkout)
  .patch(validateWorkoutId, validateWorkout, patchWorkout)
  .delete(validateWorkoutId, deleteWorkout)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

export default router;

export const workoutTypeRoutes = Router();

workoutTypeRoutes.route('/')
  .get(getWorkoutTypes)
  .all(methodNotAllowed('GET'));
