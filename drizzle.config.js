import 'dotenv/config';

export default {
  schema: './src/models/**/*.model.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
};