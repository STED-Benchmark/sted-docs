// Marks links that leave STED: opens them in a new tab, stops the new page from
// controlling this one, and tells the reader (visually and to screen readers).
(function () {
  var OWN = /(^|\.)stedbenchmark\.com$/;
  var MESSAGE = 'External site, opens in a new tab';

  var style = document.createElement('style');
  style.textContent =
    '.ext-icon{display:inline-block;margin-left:.2em;font-size:.85em;text-decoration:none}' +
    '.ext-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}';
  document.head.appendChild(style);

  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { continue; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') continue;
    if (url.host === location.host || OWN.test(url.hostname)) continue;
    if (a.dataset.extDone) continue;
    a.dataset.extDone = '1';

    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    if (!a.title) a.title = MESSAGE + ': ' + url.hostname;

    var icon = document.createElement('span');
    icon.className = 'ext-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '↗';
    var sr = document.createElement('span');
    sr.className = 'ext-sr';
    sr.textContent = ' (' + MESSAGE + ')';
    a.appendChild(icon);
    a.appendChild(sr);
  }
})();
