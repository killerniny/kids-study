/* 우리집 공부방 공용 동기화 — config.js의 KIDS_API(구글 앱스 스크립트)와 통신 */
(function () {
  var API = (window.KIDS_API || (window.parent && window.parent !== window && (function () { try { return window.parent.KIDS_API; } catch (e) { return ''; } })()) || '').trim();
  function get(key) {
    if (!API) return Promise.reject(new Error('no api'));
    return fetch(API + '?action=get&key=' + encodeURIComponent(key), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'fail'); return j.value; });
  }
  function put(key, value) {
    if (!API) return Promise.reject(new Error('no api'));
    return fetch(API, { method: 'POST', body: JSON.stringify({ action: 'put', key: key, value: value }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'fail'); return true; });
  }
  function log(entry, useBeacon) {
    if (!API) return;
    var body = JSON.stringify(Object.assign({ action: 'log' }, entry));
    try {
      if (useBeacon && navigator.sendBeacon) { navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' })); return; }
      fetch(API, { method: 'POST', body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  function logs(days) {
    if (!API) return Promise.reject(new Error('no api'));
    return fetch(API + '?action=logs&days=' + (days || 14), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'fail'); return j.rows || []; });
  }
  window.KidsSync = { enabled: !!API, get: get, put: put, log: log, logs: logs };
})();
