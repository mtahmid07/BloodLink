import 'dotenv/config';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: ['src/**/*.entity.ts'],
  });

  await dataSource.initialize();
  console.log('Database connected for seeding...');


  console.log('Seeding completed successfully!');
  await dataSource.destroy();
}

bootstrap().catch((error) => {
  console.error('Error during seeding:', error);
  process.exit(1);
});