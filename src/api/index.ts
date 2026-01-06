import serverless from 'serverless-http';
import app from '../apps/api';

console.log('🔥 Vercel function invoked');

export const handler = serverless(app);
