async function tryFetch(label, url, headers) {
  var out = { label: label, url: url };
  try {
    var r = await fetch(url, { headers: headers || {}, redirect: 'manual' });
    out.status = r.status;
    out.ct = r.headers.get('content-type');
    var t = await r.text();
    out.body = t.slice(0, 140);
  } catch (e) {
    out.err = String(e && e.message ? e.message : e);
  }
  return out;
}
export async function onRequest(context) {
  var results = [];
  results.push(await tryFetch('ip80', 'http://101.133.162.94/prod-api/captchaImage'));
  results.push(await tryFetch('ip8080', 'http://101.133.162.94:8080/captchaImage'));
  results.push(await tryFetch('nip80', 'http://101.133.162.94.nip.io/prod-api/captchaImage'));
  results.push(await tryFetch('nip80hostip', 'http://101.133.162.94.nip.io/prod-api/captchaImage', { Host: '101.133.162.94' }));
  results.push(await tryFetch('sslip-hostip', 'http://101.133.162.94.sslip.io/prod-api/captchaImage', { Host: '101.133.162.94' }));
  return new Response(JSON.stringify(results), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
