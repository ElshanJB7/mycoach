// Cloudflare Worker: CORS proxy for Yandex AI Studio (for MyCoach PWA)
// Deploy this as a Cloudflare Worker, then set Base URL in MyCoach to:
// https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev/v1

export default {
  async fetch(request) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, OpenAI-Project, x-folder-id',
      'Access-Control-Max-Age': '86400',
    };

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);

    // Forward to Yandex AI Studio OpenAI-compatible API
    const targetBase = 'https://llm.api.cloud.yandex.net';
    const targetUrl = targetBase + url.pathname + url.search;

    const headers = new Headers();
    for (const name of ['content-type', 'authorization', 'openai-project', 'x-folder-id']) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }

    const init = {
      method: request.method,
      headers,
    };

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = await request.text();
    }

    try {
      const resp = await fetch(targetUrl, init);
      const respBody = await resp.text();
      const responseHeaders = new Headers(corsHeaders);
      responseHeaders.set('Content-Type', resp.headers.get('Content-Type') || 'application/json; charset=utf-8');
      return new Response(respBody, { status: resp.status, headers: responseHeaders });
    } catch (err) {
      return new Response(JSON.stringify({ error: { message: String(err) } }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
      });
    }
  }
};
