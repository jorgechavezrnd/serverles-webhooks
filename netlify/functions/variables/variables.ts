import type { Config, Context } from '@netlify/functions';

export default async (req: Request, context: Context) => {
  const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;

  if (!myImportantVariable) {
    throw new Error('Missing MY_IMPORTANT_VARIABLE');
  }

  return new Response(JSON.stringify({ myImportantVariable }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const config: Config = {
  path: '/api/variables',
};
