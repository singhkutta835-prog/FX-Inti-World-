/* Opened from the FX Inti World website with ?fs=1: offer one click to enter full screen. */
(function () {
  'use strict';
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('fs') !== '1') return;
    var standalone = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
    var big = window.outerWidth >= screen.availWidth - 24 && window.outerHeight >= screen.availHeight - 24;
    if (standalone || document.fullscreenElement || !document.documentElement.requestFullscreen) return;
    if (big && window.opener) return;
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(5,7,12,.82);backdrop-filter:blur(10px);font:500 15px Inter,system-ui,sans-serif;color:#e5e9f2';
    box.innerHTML = '<div style="text-align:center;max-width:380px;padding:32px 28px;border-radius:18px;background:#0f1521;border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 90px -30px #000"><img src="fx_logo_normal.png" alt="" width="56" height="56" style="border-radius:14px"><h2 style="margin:16px 0 6px;font-size:21px;font-weight:600;color:#fff">FxFine Replay terminal</h2><p style="margin:0 0 20px;color:#8b95a7;line-height:1.5">Open the terminal on your full screen for the best chart view. Press Esc any time to leave full screen.</p><button id="fxfs" style="cursor:pointer;border:0;border-radius:999px;padding:12px 26px;font:600 15px Inter,system-ui,sans-serif;color:#fff;background:#3b82f6">Enter full screen</button><div><button id="fxfs-skip" style="margin-top:12px;cursor:pointer;border:0;background:none;color:#8b95a7;font:500 13px Inter,system-ui,sans-serif">Continue in this window</button></div></div>';
    function done() { if (box.parentNode) box.parentNode.removeChild(box); }
    function add() { document.body.appendChild(box);
      box.querySelector('#fxfs').onclick = function () { var p = document.documentElement.requestFullscreen(); done(); if (p && p.catch) p.catch(function () {}); };
      box.querySelector('#fxfs-skip').onclick = done; }
    if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
  } catch (e) {}
})();
