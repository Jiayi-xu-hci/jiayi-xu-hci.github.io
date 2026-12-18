/* Conference photo albums. To add a conference, append an entry to CONFS and put its images in assets/photos/. */
(function () {
  'use strict';
  var CONFS = [
    {
      id: 'siggraph-asia-2026',
      cover: 1,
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
    },
    {
      id: 'eurohaptics-2026',
      cover: 3,
      name: 'EuroHaptics 2026',
      place: 'Siena, Italy',
      dates: 'Jul 6–9, 2026',
      blurb: 'Talk on full-body heat perception in VR through spatially congruent facial thermal remapping.',
      photos: [
        { src: 'assets/photos/eurohaptics2026-talk-slide.jpg', alt: 'Title slide of the talk Achieving Full-Body Heat Perception in VR through Spatially Congruent Facial Thermal Remapping, shown in a lecture hall', caption: 'Talk: Achieving Full-Body Heat Perception in VR through Spatially Congruent Facial Thermal Remapping.' },
        { src: 'assets/photos/eurohaptics2026-session.jpg', alt: 'Speaker with a microphone and session chairs in front of the audience in the lecture hall', caption: 'Talk session.' },
        { src: 'assets/photos/eurohaptics2026-badge.jpg', alt: 'EuroHaptics 2026 conference badge held above the theatre seating', caption: 'EuroHaptics 2026 badge.' },
        { src: 'assets/photos/eurohaptics2026-theatre.jpg', alt: 'Audience seated in the historic theatre during a session', caption: 'A session in the historic theatre.' },
        { src: 'assets/photos/eurohaptics2026-box.jpg', alt: 'View of the theatre balconies from a box', caption: 'View from a theatre box.' }
      ]
    },
    {
      id: 'ieee-vr-2026',
      cover: 3,
      name: 'IEEE VR 2026',
      place: 'Daegu, Korea',
      dates: 'Mar 21–25, 2026',
      blurb: 'Presenting work on thermal feedback for immersive VR.',
      photos: [
        { src: 'assets/photos/ieeevr2026-talk.jpg', alt: 'A presenter at the lectern in front of a large screen showing the slide Background and Motivation: thermal feedback is vital for creating truly immersive VR', caption: 'Talk: thermal feedback for immersive VR.' },
        { src: 'assets/photos/ieeevr2026-sign-portrait.jpg', alt: 'A conference attendee standing behind the IEEE VR 2026 Daegu, Korea sign', caption: 'At the IEEE VR 2026 sign.' },
        { src: 'assets/photos/ieeevr2026-sign-pair.jpg', alt: 'Two attendees posing behind the IEEE VR 2026 Daegu, Korea sign', caption: 'IEEE VR 2026, Daegu, Korea.' },
        { src: 'assets/photos/ieeevr2026-sign-wave.jpg', alt: 'Two attendees, one waving, behind the IEEE VR 2026 Daegu, Korea sign', caption: 'IEEE VR 2026, Daegu, Korea.' }
      ]
    },
    {
      id: 'ces-2026',
      cover: 5,
      name: 'CES 2026',
      place: 'Las Vegas, USA',
      dates: 'Jan 6–9, 2026',
      blurb: 'MoHeat Evo at the UTokyo Innovation Lab booth, brought to CES by Suntory.',
      photos: [
        { src: 'assets/photos/ces2026-group.jpg', alt: 'Eight team members posing at the MoHeat Evo booth in the Japan Tech area', caption: 'The MoHeat Evo team at the UTokyo Innovation Lab booth.' },
        { src: 'assets/photos/ces2026-visitor.jpg', alt: 'A visitor holding the MoHeat Evo headphones on his head while a team member explains', caption: 'A visitor trying the MoHeat Evo headphones.' },
        { src: 'assets/photos/ces2026-headphones.jpg', alt: 'The MoHeat Evo headphones on a stand next to a caution sign about ethanol contact', caption: 'MoHeat Evo headphones: LED warming and ethanol mist cooling.' },
        { src: 'assets/photos/ces2026-booth-demo.jpg', alt: 'A visitor wearing the headphones and watching an avatar scene on the booth screen', caption: 'Trying MoHeat Evo at the booth.' },
        { src: 'assets/photos/ces2026-talk.jpg', alt: 'A presenter with a microphone in front of a slide showing the thermal headphone', caption: 'Presentation at the booth: LED warming and ethanol cooling.' },
        { src: 'assets/photos/ces2026-entrance.jpg', alt: 'The CES sign outside the Las Vegas Convention Center', caption: 'CES 2026, Las Vegas Convention Center.' }
      ]
    },
    {
      id: 'siggraph-asia-2025',
      cover: 1,
      name: 'SIGGRAPH Asia 2025',
      place: 'Hong Kong',
      dates: 'Dec 15–18, 2025',
      blurb: 'Feel What You See, a sensory interface linking visual heat cues and instant thermal feedback, in Emerging Technologies.',
      photos: [
        { src: 'assets/photos/siggraphasia2025-demo-setup.jpg', alt: 'Demo setup with a tablet showing the Feel What You See title and a laptop showing a thermal feedback curve', caption: 'Feel What You See demo setup.' },
        { src: 'assets/photos/siggraphasia2025-demo-visitor.jpg', alt: 'Two exhibitors demonstrating the thermal feedback demo on tablets and laptops', caption: 'Demonstrating Feel What You See.' },
        { src: 'assets/photos/siggraphasia2025-device.jpg', alt: 'A tablet playing a fire video next to the thermal feedback device', caption: 'The thermal feedback device with a fire video.' },
        { src: 'assets/photos/siggraphasia2025-et-hall.jpg', alt: 'Emerging Technologies area with signage at SIGGRAPH Asia 2025 Hong Kong', caption: 'Emerging Technologies area, SIGGRAPH Asia 2025 Hong Kong.' }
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

  var total = CONFS.reduce(function (n, c) { return n + c.photos.length; }, 0);
  document.getElementById('conf-total').textContent = CONFS.length + ' albums · ' + total + ' photos';
  CONFS.forEach(function (c) {
    // Lead with the cover, then preserve the order of the other photographs.
    if (c.cover) c.photos.unshift(c.photos.splice(c.cover, 1)[0]);
    var li = el('li');
    var b = el('button', 'conf-card');
    b.type = 'button';
    b.setAttribute('aria-label', c.name + ', ' + c.photos.length + ' photos');
    var img = el('img');
    img.src = c.photos[0].src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    var txt = el('span', 'conf-card-text');
    var name = c.name.replace(/ (20[0-9]{2})$/, '');
    var year = c.name.slice(name.length);
    var albumTitle = el('b', '', name);
    albumTitle.appendChild(el('span', 'conf-year', year));
    txt.appendChild(albumTitle);
    var location = el('span', 'conf-location', c.place.split(',')[0]);
    location.appendChild(el('span', 'conf-mobile-year', ' ·' + year));
    location.appendChild(el('span', 'conf-amount', ' · ' + c.photos.length + ' photos'));
    txt.appendChild(location);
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
      if (k === idx) {
        thumbs.scrollLeft += t.getBoundingClientRect().left - thumbs.getBoundingClientRect().left - (thumbs.clientWidth - t.offsetWidth) / 2;
      }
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
    dlg.showModal();
    show(i);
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
