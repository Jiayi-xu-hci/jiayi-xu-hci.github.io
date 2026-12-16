/* Conference photo albums. To add a conference, append an entry to CONFS and put its images in assets/photos/. */
(function () {
  'use strict';
  var CONFS = [
    {
      id: 'siggraph-asia-2026',
      name: 'SIGGRAPH Asia 2026',
      place: 'Kuala Lumpur, Malaysia',
      dates: 'Dec 1–4, 2026',
      blurb: 'MoHeat Evo, shown in the Emerging Technologies exhibition.',
      photos: [
        { src: 'assets/photos/siggraphasia2026-booth.jpg', alt: 'The MoHeat Evo demo table with a monitor showing a virtual fan meeting and a laptop', caption: 'The MoHeat Evo demo table.' },
        { src: 'assets/photos/siggraphasia2026-demo.jpg', alt: 'An exhibitor helping a visitor who is wearing the MoHeat Evo headphones at the demo', caption: 'A visitor trying MoHeat Evo.' },
        { src: 'assets/photos/siggraphasia2026-exhibitors.jpg', alt: 'Two exhibitors at the booth, one holding the headphone device', caption: 'At the Emerging Technologies booth.' }
      ]
    },
    {
      id: 'asiahaptics-2026',
      name: 'AsiaHaptics 2026',
      place: 'Incheon, Korea',
      dates: 'Nov 17–20, 2026',
      blurb: 'Two demos, ThermoTune and NailShear (Outstanding Demo in Technology & Application award), plus a Spotlight talk and a workshop.',
      photos: [
        { src: 'assets/photos/asiahaptics2026-nailshear-award.jpg', alt: 'NailShear team receiving the Outstanding Demo in Technology & Application award on stage', caption: 'NailShear receives the Outstanding Demo in Technology & Application award.' },
        { src: 'assets/photos/asiahaptics2026-thermotune-1.jpg', alt: 'A visitor trying the ThermoTune demo wearing headphones', caption: 'ThermoTune hands-on demo.' },
        { src: 'assets/photos/asiahaptics2026-thermotune-2.jpg', alt: 'Presenters and a visitor at the ThermoTune demo booth', caption: 'ThermoTune demo booth.' },
        { src: 'assets/photos/asiahaptics2026-thermotune-3.jpg', alt: 'Visitors talking at the ThermoTune demo table', caption: 'ThermoTune demo discussion.' },
        { src: 'assets/photos/asiahaptics2026-group-1.jpg', alt: 'Group photo of AsiaHaptics 2026 attendees in front of the conference screen', caption: 'AsiaHaptics 2026 group photo.' },
        { src: 'assets/photos/asiahaptics2026-group-2.jpg', alt: 'Group photo of AsiaHaptics 2026 attendees giving thumbs-up', caption: 'AsiaHaptics 2026 group photo, thumbs up.' },
        { src: 'assets/photos/asiahaptics2026-workshop.jpg', alt: 'Audience at an AsiaHaptics 2026 workshop session', caption: 'Workshop session.' },
        { src: 'assets/photos/asiahaptics2026-spotlight-1.jpg', alt: 'Audience at the AsiaHaptics 2026 Spotlight Talks', caption: 'Spotlight Talks.' },
        { src: 'assets/photos/asiahaptics2026-spotlight-2.jpg', alt: 'Full room during the AsiaHaptics 2026 Spotlight Talks', caption: 'Spotlight Talks, full room.' },
        { src: 'assets/photos/asiahaptics2026-spotlight-3.jpg', alt: 'Presenter giving a Spotlight Talk from the Inami and Monnai Lab, RCAST', caption: 'Spotlight Talk presentation.' }
      ]
    }
  ];

  var track = document.getElementById('conf-track');
  var dlg = document.getElementById('conf-dialog');
  if (!track || !dlg || typeof dlg.showModal !== 'function') return;

  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  var $ = function (sel) { return dlg.querySelector(sel); };
  var viewer = $('.conf-view img'), cap = $('.conf-cap'), thumbs = $('.conf-thumbs');
  var title = $('.conf-title'), meta = $('.conf-meta'), count = $('.conf-count');
  var cur = null, idx = 0, opener = null;

  CONFS.forEach(function (c) {
    var li = el('li');
    var b = el('button', 'conf-card');
    b.type = 'button';
    b.setAttribute('aria-label', c.name + ', ' + c.photos.length + ' photos');
    var img = el('img');
    img.src = c.photos[0].src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    var txt = el('span', 'conf-card-text');
    txt.appendChild(el('b', '', c.name));
    txt.appendChild(el('span', '', c.place + ' · ' + c.dates));
    txt.appendChild(el('em', '', c.photos.length + ' photos'));
    b.appendChild(img); b.appendChild(txt);
    b.addEventListener('click', function () { open(c, 0, b); });
    li.appendChild(b); track.appendChild(li);
  });

  function show(i) {
    idx = (i + cur.photos.length) % cur.photos.length;
    var p = cur.photos[idx];
    viewer.src = p.src; viewer.alt = p.alt;
    cap.textContent = p.caption;
    count.textContent = (idx + 1) + ' / ' + cur.photos.length;
    Array.prototype.forEach.call(thumbs.children, function (t, k) {
      t.setAttribute('aria-current', k === idx ? 'true' : 'false');
    });
  }

  function open(c, i, from) {
    cur = c; opener = from;
    title.textContent = c.name;
    meta.textContent = c.place + ' · ' + c.dates + ' — ' + c.blurb;
    thumbs.textContent = '';
    c.photos.forEach(function (p, k) {
      var t = el('button', 'conf-thumb'); t.type = 'button';
      t.setAttribute('aria-label', 'Photo ' + (k + 1));
      var im = el('img'); im.src = p.src; im.alt = ''; im.loading = 'lazy';
      t.appendChild(im);
      t.addEventListener('click', function () { show(k); });
      thumbs.appendChild(t);
    });
    show(i);
    dlg.showModal();
  }

  $('.conf-prev').addEventListener('click', function () { show(idx - 1); });
  $('.conf-next').addEventListener('click', function () { show(idx + 1); });
  $('.conf-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
  dlg.addEventListener('close', function () { if (opener) opener.focus(); });
})();
