// Seccions de Revolucions (Mercat, Primer clàssic, Llegendes). Només a revolucions.html.
// Dades: assets/data/seccions.js (window.revolucionsSeccions). Format explicat allà.
(function () {
  var mercatHost = document.getElementById('revMercat');
  var alsoHost = document.getElementById('revAlso');
  if (!mercatHost && !alsoHost) return;
  var list = (window.revolucionsSeccions || []).filter(function (e) { return e && e.type && e.title; });
  var KICKER = { mercat: 'Mercat', 'primer-classic': 'Primer clàssic', llegendes: 'Llegendes' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || '')) ? String(u) : ''; }
  var num = function (e) { return Number(e.issue) || 0; };
  var byIssueDesc = function (a, b) { return num(b) - num(a); };
  function issueLabel(n) { return n ? 'Nº ' + String(n).padStart(2, '0') : ''; }

  function photoHTML(p) {
    if (!p || !p.src) return '';
    var credit = window.creditHTML ? window.creditHTML(p.src) : '';
    if (!credit && p.credit) credit = '<p class="img-credit">' + esc(p.credit) + '</p>';
    return '<figure class="rev-sec-photo"><img src="' + esc(p.src) + '" alt="' + esc(p.alt || '') + '" loading="lazy" decoding="async">' + credit + '</figure>';
  }
  function sourcesHTML(src) {
    src = (src || []).filter(function (s) { return s && s.label; });
    if (!src.length) return '';
    return '<p class="rev-sec-sources"><span>Fonts:</span> ' + src.map(function (s) {
      var u = safeUrl(s.url);
      return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(s.label) + '<span class="sr-only"> (s\u2019obre en una pestanya nova)</span></a>' : esc(s.label);
    }).join(' · ') + '</p>';
  }
  function bodyHTML(b) {
    var paras = Array.isArray(b) ? b : (b ? [b] : []);
    return paras.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
  }

  // Mercat: cada número, sobre el cotxe de portada. L'entrada «mercat» amb l'issue més alt.
  if (mercatHost) {
    var m = list.filter(function (e) { return e.type === 'mercat'; }).sort(byIssueDesc)[0];
    if (!m) { mercatHost.hidden = true; }
    else {
      mercatHost.innerHTML =
        '<div class="rev-sec-head"><p class="mag-kicker">Mercat' + (m.issue ? ' · ' + issueLabel(m.issue) : '') + '</p></div>' +
        '<article class="rev-mercat' + (m.photo && m.photo.src ? '' : ' rev-mercat--nophoto') + '">' +
          photoHTML(m.photo) +
          '<div class="rev-sec-copy">' +
            '<h2 class="rev-sec-title" id="rev-mercat-title">' + esc(m.title) + '</h2>' +
            (m.intro ? '<p class="rev-sec-dek">' + esc(m.intro) + '</p>' : '') +
            '<div class="rev-sec-body">' + bodyHTML(m.body) + '</div>' +
            sourcesHTML(m.sources) +
          '</div>' +
        '</article>';
      mercatHost.hidden = false;
    }
  }

  // Primer clàssic i Llegendes: s'alternen. Es mostra la més recent de les dues.
  if (alsoHost) {
    var alt = list.filter(function (e) { return e.type === 'primer-classic' || e.type === 'llegendes'; }).sort(byIssueDesc);
    if (!alt.length) { alsoHost.hidden = true; }
    else {
      var top = num(alt[0]);
      var pick = alt.filter(function (e) { return num(e) === top; });
      alsoHost.innerHTML =
        '<div class="rev-sec-head rev-sec-head--rule"><h2 class="rev-sec-heading" id="rev-also-title">També en aquest número</h2></div>' +
        '<div class="rev-also-grid' + (pick.length > 1 ? ' rev-also-grid--two' : '') + '">' +
        pick.map(function (e) {
          return '<article class="rev-also-card' + (e.photo && e.photo.src ? '' : ' rev-also-card--nophoto') + '">' +
            photoHTML(e.photo) +
            '<div class="rev-sec-copy">' +
              '<p class="mag-kicker">' + esc(KICKER[e.type]) + (e.issue ? ' · ' + issueLabel(e.issue) : '') + '</p>' +
              '<h3 class="rev-sec-title">' + esc(e.title) + '</h3>' +
              (e.intro ? '<p class="rev-sec-dek">' + esc(e.intro) + '</p>' : '') +
              '<div class="rev-sec-body">' + bodyHTML(e.body) + '</div>' +
              sourcesHTML(e.sources) +
            '</div>' +
          '</article>';
        }).join('') +
        '</div>';
      alsoHost.hidden = false;
    }
  }
})();
