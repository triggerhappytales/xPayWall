import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { x402Middleware } from './middleware/x402';
import protectedRouter from './routes/protected';
import dotenv from 'dotenv';

dotenv.config();

const app = new Hono();

const configs = [
  {
    path: '/research',
    priceUsd: 0.05,
    description: 'Deep research query',
  },
];

app.use('/api/*', x402Middleware(configs));

app.route('/api', protectedRouter);

app.get('/', (c) => c.text('xPayWall backend running'));

const port = Number(process.env.PORT) || 4000;

serve({
  fetch: app.fetch,
  port,
}, (info) => {
  console.log(`🚀 xPayWall backend listening on http://localhost:${info.port}`);
});
