// Yandex Cloud Function: CORS proxy for Yandex AI Studio (for MyCoach PWA)
// 1) Create a function in Yandex Cloud Console (Node.js 18+)
// 2) Paste this code as index.js
// 3) Make the function public (allow unauthenticated invocation)
// 4) Copy the function URL
// 5) In MyCoach settings set Base URL to that function URL (without /v1)

module.exports.handler = async function (event) {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, OpenAI-Project, x-folder-id, X-YC-Api-Key',
    'Access-Control-Max-Age': '86400',
  };

  const method = event.httpMethod || 'POST';
  if (method === 'OPTIONS') {
    return { statusCode: 204, headers: cors, body: '' };
  }

  const inHeaders = event.headers || {};
  const headers = {};
  let ycApiKey = '';

  for (const [k, v] of Object.entries(inHeaders)) {
    const lk = String(k).toLowerCase();
    if (['content-type', 'authorization', 'openai-project', 'x-folder-id'].includes(lk)) {
      headers[lk] = v;
    }
    if (lk === 'x-yc-api-key') {
      ycApiKey = String(v || '').trim();
    }
  }

  // Yandex Cloud Functions platform may intercept Authorization header.
  // MyCoach sends the Yandex API key via X-YC-Api-Key in that case.
  if (ycApiKey && !headers['authorization']) {
    headers['authorization'] = `Bearer ${ycApiKey}`;
  }

  if (!headers['content-type']) headers['content-type'] = 'application/json';

  let body = event.body || '';
  if (event.isBase64Encoded && body) {
    body = Buffer.from(body, 'base64').toString('utf-8');
  }

  try {
    const resp = await fetch('https://llm.api.cloud.yandex.net/v1/chat/completions', {
      method: 'POST',
      headers,
      body
    });
    const text = await resp.text();
    return {
      statusCode: resp.status,
      headers: { ...cors, 'Content-Type': resp.headers.get('content-type') || 'application/json' },
      body: text
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { ...cors, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: { message: String(err && err.message ? err.message : err) } })
    };
  }
};
