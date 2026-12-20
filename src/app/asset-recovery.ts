// Runs before React. A temporary 503 on a bootstrap chunk would otherwise
// leave an entire visit without navigation or interactive forms.
export const assetRecovery = String.raw`
(() => {
  const attempts = new Map();
  let nextSlot = 0;
  window.addEventListener('error', event => {
    const el = event.target;
    const script = el instanceof HTMLScriptElement;
    const sheet = el instanceof HTMLLinkElement && el.rel === 'stylesheet';
    const image = el instanceof HTMLImageElement;
    if (!script && !sheet && !image) return;

    const src = sheet ? el.href : el.currentSrc || el.src;
    if (!src || !src.startsWith(location.origin + '/_next/')) return;
    if (script && !src.startsWith(location.origin + '/_next/static/chunks/')) return;

    const count = attempts.get(src) || 0;
    if (count >= 3 || attempts.size > 64) return;
    attempts.set(src, count + 1);
    // Space the retries out so the same burst does not hit the proxy again.
    const now = Date.now();
    nextSlot = Math.max(now + (count ? 1200 * count : 650), nextSlot + 250);
    setTimeout(() => {
      if (script) {
        const replacement = document.createElement('script');
        replacement.async = true;
        replacement.nonce = el.nonce;
        if (el.integrity) replacement.integrity = el.integrity;
        if (el.type) replacement.type = el.type;
        if (el.src !== src) return;
        // Turbopack registers chunks by the original relative src attribute.
        replacement.setAttribute('src', el.getAttribute('src'));
        if (el.isConnected) el.replaceWith(replacement);
        else document.head.appendChild(replacement);
      } else if (sheet && !el.sheet && el.isConnected) {
        el.href = src;
      } else if (image && el.isConnected && !el.naturalWidth && el.currentSrc === src) {
        if (el.srcset) el.srcset = el.srcset;
        else el.src = src;
      }
    }, nextSlot - now);
  }, true);
})();
`;
