import { Hono } from 'hono';

const protectedRouter = new Hono();

protectedRouter.get('/research', (c) => {
  const query = c.req.query('q') || 'default topic';
  return c.json({
    result: `Deep research on "${query}": This is paid content. You just spent $0.05 USDC.`,
    timestamp: new Date().toISOString(),
  });
});

export default protectedRouter;
