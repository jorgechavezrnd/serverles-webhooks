import type { Config, Context } from '@netlify/functions';

const notify = async (message: string) => {
  const body = { content: message };

  const resp = await fetch(process.env.DISCORD_WEBHOOK_URL ?? '', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    console.log('Error sending message to discord');
    return false;
  }

  return true;
}

export default async (req: Request, context: Context) => {
  await notify('Hola Mundo desde Netlify Dev');

  return new Response(JSON.stringify({ message: 'done' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const config: Config = {
  path: '/api/github-discord',
};
