(() => {
  "use strict";

  if (window.top !== window.self) return;
  if (window.__catCursorExtLoaded) return;
  window.__catCursorExtLoaded = true;

  if (!window.CatRig || !window.CatController) return;

  const DEFAULTS = {
    enabled: true,
    coat: "black",
    scale: 0.72,
    hideCursor: true,
    disabledHosts: []
  };

  const HOST = location.hostname || "";
  const STYLE_ID = "cat-cursor-ext-hide-cursor";
  const CANVAS_ID = "cat-cursor-ext-canvas";

  let settings = { ...DEFAULTS };
  let active = false;
  let rafId = 0;
  let lastTs = 0;
  let hasPointer = false;
  let width = window.innerWidth;
  let height = window.innerHeight;

  const canvas = document.createElement("canvas");
  canvas.id = CANVAS_ID;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "2147483647",
    display: "none",
    margin: "0",
    padding: "0",
    border: "0",
    background: "transparent"
  });

  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(any-pointer: fine)");

  const ctrl = window.CatController.create({
    x: width * 0.5,
    y: height * 0.5,
    scale: settings.scale,
    reducedMotion: reducedMotion.matches
  });
  ctrl.setBounds(width, height);

  function mountCanvas() {
    if (!canvas.isConnected && document.documentElement) {
      document.documentElement.appendChild(canvas);
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(width * dpr);
    const ph = Math.round(height * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctrl.setBounds(width, height);
  }

  function syncCursorStyle() {
    let styleEl = document.getElementById(STYLE_ID);
    const shouldHide = active && settings.hideCursor && finePointer.matches;
    if (shouldHide) {
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = STYLE_ID;
        styleEl.textContent = "html, html *, html *::before, html *::after { cursor: none !important; }";
        (document.head || document.documentElement).appendChild(styleEl);
      }
    } else if (styleEl) {
      styleEl.remove();
    }
  }

  function isEnabledForPage() {
    if (!settings.enabled) return false;
    if (HOST && Array.isArray(settings.disabledHosts) && settings.disabledHosts.includes(HOST)) {
      return false;
    }
    return true;
  }

  function loop(now) {
    if (!active || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = lastTs ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
    lastTs = now;

    ctx.clearRect(0, 0, width, height);
    if (hasPointer) {
      const frame = ctrl.update(dt, now);
      window.CatRig.draw(ctx, frame.pose, {
        x: frame.x,
        y: frame.y,
        scale: frame.scale,
        view: [0, 0, width, height]
      });
    }
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (active) return;
    active = true;
    mountCanvas();
    resize();
    canvas.style.display = "block";
    syncCursorStyle();
    lastTs = 0;
    if (!rafId && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (!active) return;
    active = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    ctx.clearRect(0, 0, width, height);
    canvas.style.display = "none";
    syncCursorStyle();
  }

  function applySettings(next) {
    settings = { ...DEFAULTS, ...next };
    if (window.CatRig.COATS[settings.coat]) {
      window.CatRig.coat = settings.coat;
    }
    ctrl.setScale(Number(settings.scale) || DEFAULTS.scale);

    if (isEnabledForPage()) {
      start();
      syncCursorStyle();
    } else {
      stop();
    }
  }

  function eventTime(e) {
    return e.timeStamp > 0 ? e.timeStamp : performance.now();
  }

  window.addEventListener("pointermove", (e) => {
    if (!active || e.pointerType === "touch") return;
    hasPointer = true;
    const coalesced = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
    if (coalesced && coalesced.length) {
      for (const ce of coalesced) {
        ctrl.pointerMove(ce.clientX, ce.clientY, eventTime(ce));
      }
    } else {
      ctrl.pointerMove(e.clientX, e.clientY, eventTime(e));
    }
  }, { passive: true, capture: true });

  window.addEventListener("pointerdown", (e) => {
    if (!active || e.pointerType === "touch") return;
    hasPointer = true;
    const t = eventTime(e);
    if (e.button === 2 || (e.button === 0 && e.ctrlKey)) {
      ctrl.press("right", e.clientX, e.clientY, t);
    } else if (e.button === 1) {
      ctrl.press("both", e.clientX, e.clientY, t);
    } else if (e.button === 0) {
      ctrl.press("left", e.clientX, e.clientY, t);
    }
  }, { passive: true, capture: true });

  window.addEventListener("wheel", (e) => {
    if (!active || e.ctrlKey) return;
    const mult = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 800 : 1;
    ctrl.scroll(e.deltaX * mult, e.deltaY * mult, eventTime(e));
  }, { passive: true, capture: true });

  document.documentElement.addEventListener("pointerleave", (e) => {
    if (!active || e.pointerType === "touch") return;
    ctrl.pointerLeave();
  }, { passive: true });

  window.addEventListener("blur", () => {
    if (active) ctrl.pointerLeave();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (active) ctrl.pointerLeave();
    } else if (active && !rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  });

  window.addEventListener("resize", () => {
    if (active) resize();
  }, { passive: true });

  reducedMotion.addEventListener("change", (e) => {
    ctrl.setReducedMotion(e.matches);
  });

  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULTS, (res) => {
      applySettings(res || DEFAULTS);
    });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "sync") return;
      const updated = { ...settings };
      for (const key of Object.keys(changes)) {
        updated[key] = changes[key].newValue;
      }
      applySettings(updated);
    });
  } else {
    applySettings(DEFAULTS);
  }
})();
