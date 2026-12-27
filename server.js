import app from './app.js';
import { databaseTime } from './repositories/workoutRepository.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  try {
    console.log('PostgreSQL time:', await databaseTime());
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
});
