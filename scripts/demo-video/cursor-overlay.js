// Injected into every page via page.addInitScript() so it survives
// navigations. Draws a fake cursor + click ripple and exposes
// window.__moveCursorTo / window.__clickRipple for the recording script to
// drive, since headless Playwright moves the real cursor instantly and
// invisibly otherwise.
//
// addInitScript runs at document-creation time, before <html>/<body> exist,
// so DOM setup is deferred until DOMContentLoaded while the public
// window.__moveCursorTo/__clickRipple functions are defined immediately
// (and are safe no-ops/queue-free — they just skip the visual if the DOM
// isn't ready yet, which in practice never happens by the time the
// recording script calls them).
(function installCursorOverlay() {
  if (window.__cursorInstalled) return;
  window.__cursorInstalled = true;

  let cursorEl = null;
  let pos = { x: -50, y: -50 };

  function ensureDom() {
    if (cursorEl || !document.documentElement) return;
    const style = document.createElement("style");
    style.textContent = `
      * { cursor: none !important; }
      #__demo-cursor {
        position: fixed; top: 0; left: 0; width: 26px; height: 26px;
        pointer-events: none; z-index: 2147483647; will-change: transform;
        transform: translate(${pos.x}px, ${pos.y}px);
      }
      #__demo-cursor svg { filter: drop-shadow(0 2px 3px rgba(0,0,0,.45)); }
      .__demo-ripple {
        position: fixed; width: 18px; height: 18px; border-radius: 50%;
        background: rgba(57,92,61,0.35); border: 2px solid rgba(57,92,61,0.8);
        pointer-events: none; z-index: 2147483646;
        transform: translate(-50%, -50%) scale(0.3); opacity: 1;
        animation: __demo-ripple-anim 550ms ease-out forwards;
      }
      @keyframes __demo-ripple-anim {
        to { transform: translate(-50%, -50%) scale(3.2); opacity: 0; }
      }
    `;
    (document.head || document.documentElement).appendChild(style);

    cursorEl = document.createElement("div");
    cursorEl.id = "__demo-cursor";
    cursorEl.innerHTML =
      '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M3 2l6.2 18.8 2.4-7.6 7.6-2.4z" fill="#1b1f1c" stroke="white" stroke-width="1.2" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(cursorEl);
  }

  function onDomReady(cb) {
    if (document.documentElement && (document.readyState === "interactive" || document.readyState === "complete")) {
      cb();
    } else {
      document.addEventListener("DOMContentLoaded", cb, { once: true });
      // Fallback poll in case DOMContentLoaded already fired before this
      // listener attached (race at document-start).
      const t = setInterval(() => {
        if (document.documentElement) {
          clearInterval(t);
          cb();
        }
      }, 10);
      setTimeout(() => clearInterval(t), 5000);
    }
  }

  onDomReady(ensureDom);

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  window.__moveCursorTo = (x, y, duration) => {
    ensureDom();
    if (!cursorEl) {
      pos = { x, y };
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const start = { ...pos };
      const startTime = performance.now();
      const dur = duration ?? Math.min(1100, Math.max(350, Math.hypot(x - start.x, y - start.y) * 1.1));
      function frame(now) {
        const t = Math.min(1, (now - startTime) / dur);
        const e = easeOutQuart(t);
        const cx = start.x + (x - start.x) * e;
        const cy = start.y + (y - start.y) * e;
        cursorEl.style.transform = `translate(${cx}px, ${cy}px)`;
        pos = { x: cx, y: cy };
        if (t < 1) requestAnimationFrame(frame);
        else resolve(undefined);
      }
      requestAnimationFrame(frame);
    });
  };

  window.__clickRipple = (x, y) => {
    ensureDom();
    if (!document.documentElement) return;
    const r = document.createElement("div");
    r.className = "__demo-ripple";
    r.style.left = x + "px";
    r.style.top = y + "px";
    document.documentElement.appendChild(r);
    setTimeout(() => r.remove(), 600);
  };
})();
