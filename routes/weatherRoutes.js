import { Router } from 'express';
import { getExternalWeather } from '../controllers/weatherController.js';
import { methodNotAllowed } from '../middleware/errorHandler.js';

const router = Router();

router.route('/')
  .get(getExternalWeather)
  .all(methodNotAllowed('GET'));

export default router;
