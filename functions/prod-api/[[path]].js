// 披星客独立站 · /prod-api/* 边缘反代（Cloudflare Pages Functions）
// 浏览器同源请求 https://pkstartent.com/prod-api/xxx -> 阿里云源站 82 端 nginx（剥离前缀）-> 后端 8080
// 目标：兼容 pkstartent.com 挂载的 CDN 静态托管（未知路径会回退 index.html），让独立站可正常调用询盘等后端接口
var ORIGIN = 'http://101.133.162.94.nip.io';

export async function onRequest(context) {
  var req = context.request;
  var url = new URL(req.url);
  var target = ORIGIN + url.pathname + url.search;
  var headers = new Headers(req.headers);
  var cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) {
    headers.set('x-forwarded-for', cfIp);
    headers.set('x-real-ip', cfIp);
  }
  headers.set('accept-encoding', 'identity');
  headers.delete('host');
  headers.delete('content-length');
  var init = { method: req.method, headers: headers, redirect: 'manual' };
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    init.body = req.body;
  }
  try {
    var resp = await fetch(target, init);
    var out = new Headers(resp.headers);
    out.set('cache-control', 'no-store');
    out.delete('content-encoding');
    out.delete('content-length');
    out.delete('transfer-encoding');
    return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers: out });
  } catch (e) {
    return new Response(JSON.stringify({ code: 502, msg: 'api relay error: ' + (e && e.message ? e.message : 'fetch failed') }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
    });
  }
}
