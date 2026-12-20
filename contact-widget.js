/* Grace for Every Day -- the contact button on every page (added 2026-12-20).
   One file, no library. It adds a "Contact" button at the bottom right; the panel behind it holds a short message form
   and the sign-up for the weekly e-mail. Both post to go.graceforevery.day (the site's own form service):
     - a message is e-mailed to the people behind the site, and a confirmation goes to the writer
     - a sign-up is only complete after the link in the confirmation e-mail was clicked
   Nothing is sent before the visitor presses a button. No cookie is set. See privacy.html, "Messages and the weekly e-mail". */
(function () {
  'use strict';
  if (window.__graceContact) return;
  window.__graceContact = true;

  var API = 'https://go.graceforevery.day';
  var MAIL = 'journey@azurenexus.com';
  var lang = (window.GI && window.GI.lang) || 'en';
  var T = {
    en: {
      open: 'Contact', close: 'Close', title: 'Write to us', lead: 'A person reads every message and answers.',
      name: 'Your name', email: 'Your e-mail', message: 'Your message', send: 'Send message', sending: 'Sending…',
      sent: 'Your message has arrived. We have sent a confirmation to your e-mail address.',
      failed: 'That did not work just now. Please write to us at ',
      newsA: 'One e-mail a week', newsB: 'Start the week with a reading',
      newsLead: 'The week’s readings and one study lesson, on Thursdays. Unsubscribe with one click.',
      subscribe: 'Subscribe', subscribed: 'Almost done: we have sent you an e-mail. Please click the link in it to confirm.',
      privacy: 'What we store', needEmail: 'Please check the e-mail address.', needMessage: 'Please write a few words.'
    },
    es: {
      open: 'Contacto', close: 'Cerrar', title: 'Escríbenos', lead: 'Una persona lee cada mensaje y responde.',
      name: 'Tu nombre', email: 'Tu correo electrónico', message: 'Tu mensaje', send: 'Enviar mensaje', sending: 'Enviando…',
      sent: 'Tu mensaje ha llegado. Te hemos enviado una confirmación por correo electrónico.',
      failed: 'No ha funcionado en este momento. Escríbenos a ',
      newsA: 'Un correo a la semana', newsB: 'Empieza la semana con una lectura',
      newsLead: 'Las lecturas de la semana y una lección de estudio, los jueves. Puedes darte de baja con un clic.',
      subscribe: 'Suscribirme', subscribed: 'Casi listo: te hemos enviado un correo. Haz clic en el enlace para confirmar.',
      privacy: 'Qué guardamos', needEmail: 'Revisa la dirección de correo.', needMessage: 'Escribe unas palabras.'
    }
  };
  var t = T[lang] || T.en;

  /* Where the visitor came from, if a tagged link brought them: kept for this visit only, sent only with a form. */
  var src = '';
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('utm_campaign')) {
      src = [q.get('utm_campaign'), q.get('utm_source') || '', q.get('utm_content') || ''].join('|');
      sessionStorage.setItem('grace_src', src);
    } else {
      src = sessionStorage.getItem('grace_src') || '';
    }
  } catch (e) { /* storage blocked */ }

  /* Two wordings of the sign-up line are compared; which one a visit sees is decided by chance and kept for the visit. */
  var variant = 'a';
  try {
    variant = sessionStorage.getItem('grace_ab') || (Math.random() < 0.5 ? 'a' : 'b');
    sessionStorage.setItem('grace_ab', variant);
  } catch (e) { /* storage blocked */ }
  function count(event) {
    try { fetch(API + '/ab/grace/signup-line/' + variant + '/' + event, { method: 'POST', keepalive: true }).catch(function () {}); } catch (e) { /* not counted */ }
  }

  var css = '' +
    '.gc-btn{position:fixed;right:18px;bottom:18px;z-index:900;display:inline-flex;align-items:center;gap:9px;padding:11px 18px 11px 15px;' +
    'background:#C9A43A;color:#0E1628;border:0;border-radius:999px;font:600 14px/1 "Cinzel",Georgia,serif;letter-spacing:.06em;cursor:pointer;' +
    'box-shadow:0 6px 22px rgba(0,0,0,.45)}' +
    '.gc-btn:hover{background:#E0BC5A}.gc-btn:focus-visible,.gc-panel :focus-visible{outline:2px solid #E0BC5A;outline-offset:3px}' +
    '.gc-btn svg{width:18px;height:18px;flex:none}' +
    '.gc-panel{position:fixed;right:18px;bottom:76px;z-index:901;width:372px;max-width:calc(100vw - 24px);max-height:calc(100vh - 100px);overflow:auto;' +
    'background:#131D35;color:#EFE6D2;border:1px solid rgba(201,164,58,.28);border-radius:14px;padding:22px 22px 18px;' +
    'box-shadow:0 18px 60px rgba(0,0,0,.6);font:17px/1.5 "Cormorant Garamond",Georgia,serif}' +
    '.gc-panel[hidden]{display:none}' +
    '.gc-panel h2{margin:0 0 2px;font:600 17px/1.3 "Cinzel",Georgia,serif;letter-spacing:.05em;color:#E0BC5A}' +
    '.gc-panel p{margin:0 0 12px;color:#C9BFA8;font-size:16px}' +
    '.gc-panel label{display:block;margin:10px 0 4px;font:600 11px/1.2 "Cinzel",Georgia,serif;letter-spacing:.09em;color:#C9BFA8}' +
    '.gc-panel input,.gc-panel textarea{width:100%;box-sizing:border-box;background:#0E1628;color:#F5EEDC;border:1px solid rgba(201,164,58,.25);' +
    'border-radius:8px;padding:10px 12px;font:17px/1.4 "Cormorant Garamond",Georgia,serif}' +
    '.gc-panel textarea{min-height:96px;resize:vertical}' +
    '.gc-go{margin-top:12px;width:100%;padding:12px;background:#C9A43A;color:#0E1628;border:0;border-radius:8px;cursor:pointer;' +
    'font:600 13px/1 "Cinzel",Georgia,serif;letter-spacing:.08em}.gc-go:hover{background:#E0BC5A}.gc-go[disabled]{opacity:.6;cursor:default}' +
    '.gc-x{position:absolute;top:10px;right:10px;width:34px;height:34px;background:none;border:0;color:#C9BFA8;font-size:24px;line-height:1;cursor:pointer;border-radius:8px}' +
    '.gc-x:hover{color:#F5EEDC}.gc-sep{height:1px;background:rgba(201,164,58,.18);margin:20px 0 16px}' +
    '.gc-row{display:flex;gap:8px}.gc-row input{flex:1;min-width:0}.gc-row .gc-go{width:auto;margin:0;padding:0 16px;white-space:nowrap}' +
    '.gc-msg{margin:10px 0 0;font-size:16px;color:#E0BC5A}.gc-msg.gc-err{color:#F0A08C}.gc-msg a{color:inherit}' +
    '.gc-foot{margin:14px 0 0;font-size:14px}.gc-foot a{color:#C9BFA8}.gc-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}' +
    '@media(max-width:520px){.gc-btn{right:12px;bottom:12px;padding:10px 15px 10px 13px}.gc-panel{right:12px;left:12px;bottom:66px;width:auto}}' +
    '@media print{.gc-btn,.gc-panel{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gc-btn';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'gc-panel');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg><span></span>';
  btn.lastChild.textContent = t.open;

  var panel = document.createElement('div');
  panel.className = 'gc-panel';
  panel.id = 'gc-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'gc-title');
  panel.innerHTML =
    '<button type="button" class="gc-x" aria-label="' + t.close + '">×</button>' +
    '<h2 id="gc-title">' + t.title + '</h2><p>' + t.lead + '</p>' +
    '<form id="gc-form" novalidate>' +
    '<label for="gc-name">' + t.name + '</label><input id="gc-name" name="name" autocomplete="name" maxlength="120">' +
    '<label for="gc-email">' + t.email + '</label><input id="gc-email" name="email" type="email" autocomplete="email" required maxlength="254">' +
    '<label for="gc-message">' + t.message + '</label><textarea id="gc-message" name="message" required maxlength="4000"></textarea>' +
    '<input class="gc-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button class="gc-go" type="submit">' + t.send + '</button><div class="gc-msg" role="status" aria-live="polite"></div></form>' +
    '<div class="gc-sep"></div>' +
    '<h2 id="gc-news-title">' + (variant === 'b' ? t.newsB : t.newsA) + '</h2><p>' + t.newsLead + '</p>' +
    '<form id="gc-news" novalidate><div class="gc-row">' +
    '<input name="email" type="email" autocomplete="email" required maxlength="254" aria-labelledby="gc-news-title" placeholder="' + t.email + '">' +
    '<input class="gc-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button class="gc-go" type="submit">' + t.subscribe + '</button></div><div class="gc-msg" role="status" aria-live="polite"></div></form>' +
    '<p class="gc-foot"><a href="privacy.html#messages">' + t.privacy + '</a></p>';

  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var opened = 0, seen = false;
  function open(on) {
    panel.hidden = !on;
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) {
      opened = Date.now();
      if (!seen) { seen = true; count('view'); }
      var first = panel.querySelector('#gc-name');
      if (first) first.focus();
    } else {
      btn.focus();
    }
  }
  btn.addEventListener('click', function () { open(panel.hidden); });
  panel.querySelector('.gc-x').addEventListener('click', function () { open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) open(false); });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) open(false);
  });

  function send(form, path, okText, check) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.gc-msg'), go = form.querySelector('.gc-go'), label = go.textContent;
      var data = { t: String(Date.now() - opened), src: src, lang: lang };
      Array.prototype.forEach.call(form.elements, function (el) { if (el.name) data[el.name] = el.value.trim(); });
      var problem = check(data);
      msg.className = 'gc-msg' + (problem ? ' gc-err' : '');
      msg.textContent = problem || '';
      if (problem) return;
      go.disabled = true;
      go.textContent = t.sending;
      fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.ok, error: j.error }; }); })
        .then(function (r) {
          if (!r.ok) { var bad = new Error(r.error || ''); bad.fromService = true; throw bad; }
          form.reset();
          msg.textContent = okText;
          if (path.indexOf('subscribe') > 0) count('convert');
        })
        .catch(function (err) {
          msg.className = 'gc-msg gc-err';
          msg.textContent = '';
          msg.appendChild(document.createTextNode((err && err.fromService && err.message ? err.message + ' ' : '') + t.failed));
          var a = document.createElement('a');
          a.href = 'mailto:' + MAIL;
          a.textContent = MAIL;
          msg.appendChild(a);
        })
        .then(function () { go.disabled = false; go.textContent = label; });
    });
  }
  var mailOk = function (v) { return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v || ''); };
  send(panel.querySelector('#gc-form'), '/f/grace/contact', t.sent, function (d) {
    return !mailOk(d.email) ? t.needEmail : (d.message || '').length < 5 ? t.needMessage : '';
  });
  send(panel.querySelector('#gc-news'), '/f/grace/subscribe', t.subscribed, function (d) {
    return !mailOk(d.email) ? t.needEmail : '';
  });

  /* Lets a page open the panel from its own link: <a href="#contact" data-open-contact>. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-open-contact]') : null;
    if (a) { e.preventDefault(); open(true); }
  });
})();
