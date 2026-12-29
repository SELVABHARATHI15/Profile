// Asks for the visitor's name once per browser and sends it to a Google Sheet.
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxdrxVMJ687c7rRvssUtmjGqqomGI96ikaK2rU8W86ocfIN0gCzUMun1bRU9WsCsLwR/exec';
  var KEY = 'visitorAsked';
  if (ENDPOINT.indexOf('https://') !== 0) return;
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  var style = document.createElement('style');
  style.textContent =
    '.visitor{margin:auto;width:min(360px,calc(100% - 32px));padding:24px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text)}' +
    '.visitor::backdrop{background:rgba(0,0,0,.55)}' +
    '.visitor h2{font-size:1.2rem;margin-bottom:6px}' +
    '.visitor p{color:var(--muted);font-size:.85rem;margin-bottom:14px}' +
    '.visitor input{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:var(--bg);color:var(--text);font:inherit;margin-bottom:14px}' +
    '.visitor div{display:flex;gap:10px;justify-content:flex-end}' +
    '.visitor button{padding:8px 18px;border-radius:8px;border:1px solid var(--accent);background:none;color:var(--accent);font:inherit;font-weight:600;cursor:pointer}' +
    '.visitor button[type=submit]{background:var(--accent);color:var(--on-accent)}';
  document.head.appendChild(style);

  var box = document.createElement('dialog');
  box.className = 'visitor';
  box.setAttribute('aria-labelledby', 'visitorTitle');
  box.innerHTML =
    '<form><h2 id="visitorTitle">Welcome!</h2>' +
    '<p>May I know your name? It will be saved so I know who visited.</p>' +
    '<input name="name" maxlength="60" placeholder="Your name" aria-label="Your name" autocomplete="name">' +
    '<div><button type="button">Skip</button><button type="submit">Continue</button></div></form>';
  document.body.appendChild(box);

  var done = false;
  function finish(name) {
    if (done) return;
    done = true;
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    fetch(ENDPOINT, {
      method: 'POST', mode: 'no-cors', keepalive: true,
      body: new URLSearchParams({ name: name, page: location.pathname })
    }).catch(function () {});
    box.close();
  }
  box.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    finish(e.target.elements.name.value.trim());
  });
  box.querySelector('button[type=button]').addEventListener('click', function () { finish(''); });
  box.addEventListener('cancel', function () { finish(''); });
  box.showModal();
})();
