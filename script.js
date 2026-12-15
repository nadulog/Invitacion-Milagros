// Cuenta regresiva: 27 de febrero de 2027, 21:30 (hora Argentina)
(function () {
  var EVENT_DATE = new Date("2027-02-27T21:30:00-03:00").getTime();
  var els = {};
  ["days", "hours", "minutes", "seconds"].forEach(function (u) { els[u] = document.querySelector('[data-unit="' + u + '"]'); });
  function pad(n) { return String(n).padStart(2, "0"); }
  function set(el, v) { if (el.textContent !== v) el.textContent = v; }
  function tick() {
    var s = Math.floor(Math.max(0, EVENT_DATE - Date.now()) / 1000);
    set(els.days, String(Math.floor(s / 86400)));
    set(els.hours, pad(Math.floor((s % 86400) / 3600)));
    set(els.minutes, pad(Math.floor((s % 3600) / 60)));
    set(els.seconds, pad(s % 60));
  }
  tick();
  setInterval(tick, 1000);
})();

// Ubicación, copiar alias y avisos
(function () {
  var toast = document.querySelector(".toast"), timer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }

  // Primero el método directo (anda sin https y dentro del toque); si falla, el portapapeles moderno
  function copy(text, done, host) {
    var ta = document.createElement("textarea"), ok = false;
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    host.appendChild(ta);
    ta.focus({ preventScroll: true });
    ta.select();
    ta.setSelectionRange(0, text.length);
    try { ok = document.execCommand("copy"); } catch (_e) {}
    ta.remove();
    if (ok || !navigator.clipboard) return done(ok);
    navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
  }

  var alias = document.querySelector("[data-copy-alias]");
  var gifts = document.querySelector(".gifts-modal");
  var giftsStatus = gifts.querySelector(".location-modal__status");
  document.querySelector("[data-open-gifts]").addEventListener("click", function () { giftsStatus.textContent = ""; gifts.showModal(); });
  gifts.querySelector("[data-close-gifts]").addEventListener("click", function () { gifts.close(); });
  gifts.addEventListener("click", function (e) { if (e.target === gifts) gifts.close(); });
  alias.addEventListener("click", function () {
    copy(alias.getAttribute("data-copy-alias"), function (ok) { giftsStatus.textContent = ok ? "¡Alias copiado!" : "No se pudo copiar. Mantené apretado el alias."; }, gifts);
  });

  // Botones que todavía no tienen link: avisan en vez de no hacer nada
  document.querySelectorAll("[data-pending]").forEach(function (a) {
    function run(e) { if (!a.hasAttribute("href")) { e.preventDefault(); say(a.getAttribute("data-pending")); } }
    a.addEventListener("click", run);
    a.addEventListener("keydown", function (e) { if (e.key === "Enter") run(e); });
  });

  var modal = document.querySelector(".location-modal:not(.gifts-modal)");
  var status = modal.querySelector(".location-modal__status");
  var maps = modal.querySelector(".location-modal__actions a").href;
  document.querySelector("[data-open-location]").addEventListener("click", function () { status.textContent = ""; modal.showModal(); });
  modal.querySelector("[data-close-location]").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  modal.querySelector("[data-copy-location]").addEventListener("click", function () {
    copy("Jano’s Pilar Boutique – " + maps, function (ok) { status.textContent = ok ? "¡Ubicación copiada!" : "No se pudo copiar"; }, modal);
  });
})();
