(() => {
  "use strict";

  const DEFAULTS = {
    enabled: true,
    coat: "black",
    scale: 0.72,
    hideCursor: true,
    disabledHosts: []
  };

  const enabledEl = document.getElementById("enabled");
  const hideCursorEl = document.getElementById("hideCursor");
  const coatBtns = Array.from(document.querySelectorAll("#coats button"));
  const scaleBtns = Array.from(document.querySelectorAll("#scales button"));
  const hostToggleEl = document.getElementById("hostToggle");

  let state = { ...DEFAULTS };
  let currentHost = "";

  function save(patch) {
    state = { ...state, ...patch };
    render();
    chrome.storage.sync.set(patch);
  }

  function render() {
    enabledEl.checked = !!state.enabled;
    hideCursorEl.checked = !!state.hideCursor;

    for (const btn of coatBtns) {
      btn.setAttribute("aria-pressed", String(btn.dataset.coat === state.coat));
    }
    for (const btn of scaleBtns) {
      const val = Number(btn.dataset.scale);
      btn.setAttribute("aria-pressed", String(Math.abs(val - Number(state.scale)) < 0.05));
    }

    if (currentHost) {
      const disabled = Array.isArray(state.disabledHosts) && state.disabledHosts.includes(currentHost);
      hostToggleEl.hidden = false;
      hostToggleEl.classList.toggle("muted", disabled);
      hostToggleEl.textContent = disabled
        ? `Bật lại trên ${currentHost}`
        : `Tắt riêng trên ${currentHost}`;
    } else {
      hostToggleEl.hidden = true;
    }
  }

  enabledEl.addEventListener("change", () => save({ enabled: enabledEl.checked }));
  hideCursorEl.addEventListener("change", () => save({ hideCursor: hideCursorEl.checked }));

  for (const btn of coatBtns) {
    btn.addEventListener("click", () => save({ coat: btn.dataset.coat }));
  }
  for (const btn of scaleBtns) {
    btn.addEventListener("click", () => save({ scale: Number(btn.dataset.scale) }));
  }

  hostToggleEl.addEventListener("click", () => {
    if (!currentHost) return;
    const list = new Set(Array.isArray(state.disabledHosts) ? state.disabledHosts : []);
    if (list.has(currentHost)) list.delete(currentHost);
    else list.add(currentHost);
    save({ disabledHosts: Array.from(list) });
  });

  chrome.storage.sync.get(DEFAULTS, (res) => {
    state = { ...DEFAULTS, ...(res || {}) };
    render();
  });

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = tabs && tabs[0] && tabs[0].url;
    if (!url) return;
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        currentHost = parsed.hostname;
        render();
      }
    } catch {}
  });
})();
