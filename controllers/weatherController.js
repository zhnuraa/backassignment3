import { getWeather } from '../services/weatherService.js';

export async function getExternalWeather(req, res) {
  const weather = await getWeather(req.query.query);
  return res.status(200).json(weather);
}
