import { Context, Next } from 'hono';
import { HTTPException } from 'hono/http-exception';

export const x402Middleware = (config: { path: string; priceUsd: number; description?: string }[]) => {
  return async (c: Context, next: Next) => {
    let path = c.req.path;
    if (path.startsWith('/api')) {
      path = path.replace(/^\/api/, '') || '/';
    }

    const matching = config.find(c => c.path === path || path.startsWith(c.path));
    if (!matching) return next();

    // Check for proof header (x402 spec: X-402-Proof or Authorization Bearer)
    const proofHeader = c.req.header('x-402-proof') || c.req.header('authorization')?.replace('Bearer ', '');

    if (!proofHeader || !proofHeader.startsWith('paid:')) {  // dummy for now; later verify tx/proof
      throw new HTTPException(402, {
        message: 'Payment Required',
        res: await c.json({
          error: 'Payment Required',
          required: {
            amount: matching.priceUsd,
            currency: 'USDC',
            network: 'eip155:84532',
            payTo: process.env.RECEIVING_WALLET,
            description: matching.description || 'Protected endpoint',
            // Add more spec headers if needed (X-402-Version, etc.)
          }
        }, 402)
      });
    }

    // "Paid" → proceed (real: verify proof against facilitator or on-chain)
    console.log('Payment proof received:', proofHeader);
    await next();
  };
};
