import { DataSource } from 'typeorm';
import { ALL_ENTITIES } from '../db/index.js';
import { seedM2 } from './seeds/m2.seed.js';

try {
  process.loadEnvFile();
} catch {
  // no .env file found: use the environment as it is
}

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'postgres',
  password: process.env.DB_PASSWORD ?? 'admin',
  database: process.env.DB_NAME ?? 'bloodlink',
  entities: ALL_ENTITIES,
  synchronize: false,
});

async function runSeed() {
  await dataSource.initialize();
  try {
    await seedM2(dataSource);
  } finally {
    await dataSource.destroy();
  }
}

void runSeed();