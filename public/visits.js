/* Counts this visit for the shop's private /stats page: when, a rough location,
   the kind of device and the site it came from. No cookies and no names. */
(() => {
  const KEY = "sister-sips-visit";
  const BEAT = 30_000;
  const NEW_VISIT = 30 * 60_000; // away this long counts as a new visit

  // A link ending in ?from=name labels the visit. The label is then removed
  // from the address, so it isn't passed on if the visitor shares the page.
  const url = new URL(location.href);
  const from = url.searchParams.get("from") || "";
  if (from) {
    url.searchParams.delete("from");
    history.replaceState(null, "", url);
  }

  let visit = {};
  try {
    if (localStorage.getItem("sister-sips-not-counted")) return; // set by /stats
    visit = JSON.parse(sessionStorage.getItem(KEY)) || {};
  } catch { /* storage is blocked: count this page view on its own */ }
  if (navigator.webdriver) return; // automated browsers

  let ref = "";
  try {
    ref = new URL(document.referrer).hostname;
  } catch { /* opened directly */ }
  if (ref === location.hostname) ref = "";

  let on = false;
  let timer;

  function send(here) {
    if (!visit.id || Date.now() - visit.at > NEW_VISIT) visit = { id: crypto.randomUUID() };
    visit.at = Date.now();
    try {
      sessionStorage.setItem(KEY, JSON.stringify(visit));
    } catch { /* storage is blocked */ }
    const body = JSON.stringify({ id: visit.id, here, ref, from, touch: navigator.maxTouchPoints > 1 });
    if (!here) {
      navigator.sendBeacon("/api/visit", body);
      return;
    }
    fetch("/api/visit", { method: "POST", body, keepalive: true })
      .then((r) => [403, 404, 405, 501].includes(r.status) && clearInterval(timer)) // no counter here
      .catch(() => {});
  }

  function arrive() {
    if (on || document.hidden) return;
    on = true;
    send(true);
    timer = setInterval(() => send(true), BEAT);
  }
  function leave() {
    if (!on) return;
    on = false;
    clearInterval(timer);
    send(false);
  }

  document.addEventListener("visibilitychange", () => (document.hidden ? leave() : arrive()));
  addEventListener("pagehide", leave);
  addEventListener("pageshow", arrive);
  arrive();
})();
