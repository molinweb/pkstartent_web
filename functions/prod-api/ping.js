export function onRequest(context) {
  return new Response(JSON.stringify({ ok: true, t: Date.now(), path: new URL(context.request.url).pathname }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}
