/* Grace for Every Day: "Share today's devotion".
   Each night a picture (for a status or story, and a square one) and a 12-second video are made for the day's
   devotion, with its theme and Scripture reference only. This script adds one button under the day's theme. It
   appears only when today's picture exists. Sharing happens on the visitor's own device; nothing about the
   visitor is sent anywhere. */
(function () {
  'use strict';
  var HOST = 'https://go.graceforevery.day';
  var LINK = { en: HOST + '/r/grace/3344cff5', es: HOST + '/r/grace/ab2e0c54' };
  var L = (window.GI && GI.lang === 'es') ? 'es' : 'en';
  var T = {
    en: { open: 'Share today', title: "Share today's devotion", hint: 'For a WhatsApp status, an Instagram story or a message to one person.',
          share: 'Share the picture', wa: 'Send on WhatsApp', story: 'Save the picture', square: 'Save the square picture', video: 'Save the video',
          close: 'Close', text: "Today's reading, a short reflection and a prayer:", alt: "Today's devotion as a picture: " },
    es: { open: 'Compartir hoy', title: 'Compartir el devocional de hoy', hint: 'Para un estado de WhatsApp, una historia de Instagram o un mensaje a una persona.',
          share: 'Compartir la imagen', wa: 'Enviar por WhatsApp', story: 'Guardar la imagen', square: 'Guardar la imagen cuadrada', video: 'Guardar el video',
          close: 'Cerrar', text: 'La lectura de hoy, una breve reflexión y una oración:', alt: 'El devocional de hoy como imagen: ' }
  }[L];

  var q = /^(\d{4})-(\d\d)-(\d\d)$/.exec(new URLSearchParams(location.search).get('date') || '');
  var now = new Date();
  if (q && q[0] !== iso(now)) return;                       // an older day is open: its picture is not kept
  var day = iso(now);
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function file(kind, ext) { return HOST + '/m/grace/d-' + day + '-' + L + '-' + kind + '.' + ext; }

  var css = document.createElement('style');
  css.textContent =
    '.st-open{display:inline-block;margin:14px 0 0 12px;border:1px solid var(--gold-d,#8A6E20);color:var(--gold,#C9A43A);background:none;font-family:Cinzel,serif;font-size:10px;letter-spacing:4px;text-transform:uppercase;padding:14px 30px;cursor:pointer;transition:all .3s}' +
    '.st-open:hover,.st-open:focus-visible{background:var(--gold,#C9A43A);color:var(--navy4,#0A1020);outline:none}' +
    '@media(max-width:560px){.st-open{display:block;margin:12px auto 0;padding:12px 26px}}' +
    '.st-back{position:fixed;inset:0;z-index:9000;background:rgba(6,10,20,.82);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}' +
    '.st-box{background:#0E1628;border:1px solid #8A6E20;max-width:760px;width:100%;display:grid;grid-template-columns:minmax(0,230px) 1fr;gap:26px;padding:26px;color:#F3EAD7;font-family:"Cormorant Garamond",serif}' +
    '.st-box img{width:100%;height:auto;display:block;border:1px solid #1A2540}' +
    '.st-box h2{font-family:Cinzel,serif;font-size:15px;letter-spacing:3px;text-transform:uppercase;color:#C9A43A;font-weight:600;margin:0 0 8px}' +
    '.st-box p{font-size:17px;line-height:1.45;color:#C9BFA8;margin:0 0 16px}' +
    '.st-btn{display:block;width:100%;box-sizing:border-box;text-align:center;margin:0 0 9px;border:1px solid #8A6E20;background:none;color:#F3EAD7;font-family:Cinzel,serif;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;padding:13px 12px;cursor:pointer;text-decoration:none}' +
    '.st-btn:hover,.st-btn:focus-visible{background:#C9A43A;color:#0A1020;border-color:#C9A43A;outline:none}' +
    '.st-btn.st-first{background:#C9A43A;color:#0A1020;border-color:#C9A43A}.st-btn.st-quiet{border-color:#1A2540;color:#C9BFA8}' +
    '@media(max-width:560px){.st-box{grid-template-columns:1fr;gap:16px;padding:18px}.st-box img{max-width:170px;margin:0 auto}}';

  function theme() { var el = document.querySelector('.hero-theme'); return el ? el.textContent.trim() : ''; }
  function message() { return (theme() ? theme() + '. ' : '') + T.text + ' ' + LINK[L]; }

  function panel() {
    var back = document.createElement('div');
    back.className = 'st-back';
    back.setAttribute('role', 'dialog');
    back.setAttribute('aria-modal', 'true');
    back.setAttribute('aria-label', T.title);
    var box = document.createElement('div');
    box.className = 'st-box';
    var img = new Image();
    img.src = file('story', 'jpg');
    img.alt = T.alt + theme();
    var side = document.createElement('div');
    side.innerHTML = '<h2></h2><p></p>';
    side.querySelector('h2').textContent = T.title;
    side.querySelector('p').textContent = T.hint;
    function button(label, cls, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = 'st-btn ' + (cls || ''); b.textContent = label; b.addEventListener('click', fn); side.appendChild(b); return b; }
    function save(url, name) {                              // a cross-site link ignores "download", so the file is fetched and saved from memory
      return function () {
        fetch(url).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (blob) {
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
        }).catch(function () { window.open(url, '_blank', 'noopener'); });
      };
    }
    var shared = false;
    if (navigator.share && navigator.canShare) {
      button(T.share, 'st-first', function () {
        fetch(file('story', 'jpg')).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (blob) {
          var f = new File([blob], 'grace-' + day + '.jpg', { type: 'image/jpeg' });
          if (!navigator.canShare({ files: [f] })) throw 0;
          return navigator.share({ files: [f], text: message() });
        }).catch(function (e) { if (!e || e.name !== 'AbortError') window.open('https://wa.me/?text=' + encodeURIComponent(message()), '_blank', 'noopener'); });
      });
      shared = true;
    }
    var wa = document.createElement('a');
    wa.className = 'st-btn' + (shared ? '' : ' st-first');
    wa.textContent = T.wa;
    wa.href = 'https://wa.me/?text=' + encodeURIComponent(message());
    wa.target = '_blank';
    wa.rel = 'noopener';
    side.appendChild(wa);
    button(T.story, 'st-quiet', save(file('story', 'jpg'), 'grace-' + day + '.jpg'));
    button(T.square, 'st-quiet', save(file('square', 'jpg'), 'grace-' + day + '-square.jpg'));
    button(T.video, 'st-quiet', save(file('story', 'mp4'), 'grace-' + day + '.mp4'));
    var close = button(T.close, 'st-quiet', shut);
    box.appendChild(img);
    box.appendChild(side);
    back.appendChild(box);
    function shut() { back.remove(); document.removeEventListener('keydown', key); if (opener) opener.focus(); }
    function key(e) { if (e.key === 'Escape') shut(); }
    back.addEventListener('click', function (e) { if (e.target === back) shut(); });
    document.addEventListener('keydown', key);
    document.body.appendChild(back);
    (side.querySelector('.st-first') || close).focus();
  }

  var opener = null;
  function mount() {
    var cta = document.querySelector('.hero .hero-cta');
    if (!cta || document.querySelector('.st-open')) return !!cta;
    opener = document.createElement('button');
    opener.type = 'button';
    opener.className = 'st-open';
    opener.textContent = T.open;
    opener.addEventListener('click', panel);
    cta.insertAdjacentElement('afterend', opener);
    return true;
  }

  fetch(file('story', 'jpg'), { method: 'HEAD' }).then(function (r) {
    if (!r.ok) return;                                      // no picture for today: no button
    document.head.appendChild(css);
    if (mount()) return;
    var seen = new MutationObserver(function () { if (mount()) seen.disconnect(); });
    seen.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { seen.disconnect(); }, 20000);
  }).catch(function () {});
})();
