/**
 * Passive network observer (MAIN world) for redeem.df.garena.sg.
 * Reads JSON responses from the page's own redeem requests and forwards
 * them to the content script so the UI can display exact status messages.
 */
(function () {
  if (window.__DF_REDEEM_NET_HOOK__) return;
  window.__DF_REDEEM_NET_HOOK__ = true;

  const CHANNEL = 'DF_REDEEM_NET_EVENT';

  function emitResult(url, status, bodyText) {
    try {
      let data = null;
      if (typeof bodyText === 'string' && bodyText.trim().startsWith('{')) {
        try {
          data = JSON.parse(bodyText);
        } catch (_) {
          data = null;
        }
      }
      window.postMessage(
        {
          channel: CHANNEL,
          url: String(url || ''),
          httpStatus: status,
          data: data,
          raw: typeof bodyText === 'string' ? bodyText.slice(0, 600) : '',
          timestamp: Date.now()
        },
        window.location.origin
      );
    } catch (_) {
      // Ignore postMessage errors
    }
  }

  // Observe window.fetch
  const origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (...args) {
      const reqUrl = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
      const promise = origFetch.apply(this, args);
      promise
        .then((resp) => {
          try {
            const cloned = resp.clone();
            cloned
              .text()
              .then((text) => emitResult(reqUrl, resp.status, text))
              .catch(() => {});
          } catch (_) {}
        })
        .catch(() => {});
      return promise;
    };
  }

  // Observe XMLHttpRequest
  const OrigXHR = window.XMLHttpRequest;
  if (OrigXHR && OrigXHR.prototype) {
    const origOpen = OrigXHR.prototype.open;
    const origSend = OrigXHR.prototype.send;

    OrigXHR.prototype.open = function (method, url) {
      this.__dfUrl = url;
      return origOpen.apply(this, arguments);
    };

    OrigXHR.prototype.send = function () {
      this.addEventListener('load', function () {
        try {
          if (this.responseType === '' || this.responseType === 'text') {
            emitResult(this.__dfUrl, this.status, this.responseText);
          } else if (this.responseType === 'json' && this.response) {
            emitResult(this.__dfUrl, this.status, JSON.stringify(this.response));
          }
        } catch (_) {}
      });
      return origSend.apply(this, arguments);
    };
  }
})();
