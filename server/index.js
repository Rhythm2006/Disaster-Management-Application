import app from './app.js';
import { connectDatabase } from './config/db.js';
import { env, validateRequiredEnv } from './config/env.js';
import { seedCareersIfEmpty } from './services/recommendationService.js';

async function bootstrap() {
  validateRequiredEnv();
  await connectDatabase();
  await seedCareersIfEmpty();

  app.listen(env.port, () => {
    console.log(`API server running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start API server:', error);
  process.exit(1);
});
