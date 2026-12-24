async function tryFetch(label, url, headers) {
  var out = { label: label, url: url };
  try {
    var r = await fetch(url, { headers: headers || {}, redirect: 'manual' });
    out.status = r.status;
    out.ct = r.headers.get('content-type');
    var t = await r.text();
    out.body = t.slice(0, 120);
  } catch (e) {
    out.err = String(e && e.message ? e.message : e);
  }
  return out;
}
export async function onRequest(context) {
  var r = [];
  r.push(await tryFetch('nip82', 'http://101.133.162.94.nip.io:82/prod-api/captchaImage'));
  r.push(await tryFetch('nip82-lsdjwl', 'http://101.133.162.94:82/prod-api/captchaImage', { Host: 'lsdjwl.com' }));
  r.push(await tryFetch('nip82-lsdjwl-host', 'http://101.133.162.94.nip.io:82/prod-api/captchaImage', { Host: 'lsdjwl.com' }));
  r.push(await tryFetch('nip8080-lsdjwl', 'http://101.133.162.94.nip.io:8080/captchaImage', { Host: 'lsdjwl.com' }));
  r.push(await tryFetch('example80', 'http://example.com/'));
  r.push(await tryFetch('ip82-lsdjwl', 'http://101.133.162.94:82/prod-api/captchaImage', { Host: 'lsdjwl.com' }));
  return new Response(JSON.stringify(r), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
