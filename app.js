// install.cheerlights.com: the page follows the live CheerLights color, marks the picked device, and copies commands.
// All three are additions: the page reads and works without them.
"use strict";

const FEED = "https://wss.cheerlights.com";  // CheerLights Live: JSON over Server-Sent Events
const DARK_INK = "#16181d", LIGHT_INK = "#f3f1e8";
const $ = (id) => document.getElementById(id);

// WCAG relative luminance and contrast, to pick the ink that reads best on the live color.
function luminance(hex) {
  const c = hex.slice(1).match(/../g).map((h) => parseInt(h, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function show({ color, hex }) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return;
  const name = color || hex;
  const root = document.documentElement.style;
  root.setProperty("--live", hex);
  root.setProperty("--live-ink", contrast(hex, DARK_INK) >= contrast(hex, LIGHT_INK) ? DARK_INK : LIGHT_INK);
  $("now").innerHTML = 'Right now, the CheerLights color is <strong></strong> <span class="hex"></span>.';
  $("now").querySelector("strong").textContent = name;
  $("now").querySelector(".hex").textContent = hex;
}

// EventSource reconnects by itself after a network blip or a server restart.
function follow() {
  const feed = new EventSource(FEED);
  feed.onmessage = (e) => { try { show(JSON.parse(e.data)); } catch { /* not JSON: ignore */ } };
}

// The picked device: its tile in the picker gets the lit bulb too.
function markPicked() {
  const id = location.hash.slice(1);
  document.querySelectorAll(".picker a").forEach((a) => {
    if (a.getAttribute("href") === `#${id}`) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($(button.dataset.copy).textContent);
      button.textContent = "Copied";
    } catch {
      // No clipboard access (an old browser, or a page opened from a file): select the text for a manual copy.
      const range = document.createRange();
      range.selectNodeContents($(button.dataset.copy));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      button.textContent = "Selected";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
});

addEventListener("hashchange", markPicked);
markPicked();
follow();
