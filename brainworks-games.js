(() => {
  'use strict';
  const base = 'https://brainworxedu.github.io/play/';
  const games = [
    ['Skate 3', 'skate-3.html'],
    ['Gamble With Your Friends', 'gamble-with-your-friends.html'],
    ['CS Surf', 'cs-surf.html'],
    ['Black Ops 1 Zombies', 'bo1-zombies.html'],
    ['BuildNow GG', 'buildnow-gg.html'],
    ['Russian Counter Strike', 'russian-counter-strike.html'],
    ['Granny', 'granny.html'],
    ['Subway Surfers', 'subway-surfers.html'],
    ['Table Tennis World Tour', 'table-tennis-world-tour.html'],
    ['Rooftop Snipers', 'rooftop-snipers.html'],
    ['Deathrun 3D', 'deathrun-3d.html'],
    ['Escape Road', 'escape-road.html'],
    ['Crossy Road', 'crossy-road.html'],
    ['Basket Random', 'basket-random.html'],
    ['Cuphead', 'cuphead.html'],
    ['PEAK', 'peak.html'],
    ['Slope', 'slope.html'],
    ['Drift Hunters', 'drift-hunters.html'],
    ['Clustertruck', 'clustertruck.html'],
    ['How to Fish', 'how-to-fish.html'],
    ['Minecraft 1.20.6', 'minecraft-1-20-6.html'],
    ['Geometry Dash', 'geometry-dash.html'],
    ['Hollow Knight: Silksong', 'hollow-knight-silksong.html'],
    ['Terraria', 'terraria.html'],
    ['DELTARUNE', 'deltarune.html'],
    ['La Madriguera', 'la-madriguera.html'],
    ['Kickabout', 'kickabout.html'],
    ['Plague Inc.', 'plague-inc.html'],
    ['Doodle Jump', 'doodle-jump.html'],
    ['Among Us', 'among-us.html'],
    ['Five Nights at Freddy’s 1', 'fnaf-1.html'],
    ['Five Nights at Freddy’s 2', 'fnaf-2.html'],
    ['Five Nights at Freddy’s 3', 'fnaf-3.html'],
    ['Five Nights at Freddy’s 4', 'fnaf-4.html'],
    ['Five Nights at Freddy’s: Sister Location', 'fnaf-sister-location.html'],
    ['Freddy Fazbear’s Pizzeria Simulator', 'fnaf-pizzeria-simulator.html'],
    ['Ultimate Custom Night', 'ultimate-custom-night.html'],
    ['Tomb of the Mask', 'tomb-of-the-mask.html'],
    ['Crazy Cattle 3D', 'crazy-cattle-3d.html'],
    ['Wheelie Bike', 'wheelie-bike.html'],
    ['Moto X3M', 'moto-x3m.html'],
    ['Happy Wheels', 'happy-wheels.html'],
    ['Tunnel Rush', 'tunnel-rush.html'],
    ['Getaway Shootout', 'getaway-shootout.html'],
    ['Celeste', 'celeste.html'],
    ['Pikuniku', 'pikuniku.html'],
    ['Trees Hate You', 'trees-hate-you.html'],
    ['The Binding of Isaac: Wrath of the Lamb', 'binding-of-isaac.html'],
    ['8 Ball Pool', '8-ball-pool.html'],
    ['60 Seconds', '60-seconds.html'],
    ['Trombone Champ', 'trombone-champ.html'],
    ['NoomiClone', 'noomi-clone.html'],
    ['Crashout Crew', 'crashout-crew.html'],
    ['People Playground', 'people-playground.html']
  ];

  const grid = document.getElementById('brainworksGrid');
  const search = document.getElementById('brainworksSearch');
  if (!grid || !search) return;

  function openBlobTab(title, gameUrl) {
    const url = new URL(gameUrl, location.href);
    if (url.origin !== 'https://brainworxedu.github.io' || !url.pathname.startsWith('/play/')) return;
    const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
    const safeTitle = escapeHtml(title);
    const safeUrl = escapeHtml(url.href);
    const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${safeTitle}</title><style>*{box-sizing:border-box}html,body{width:100%;height:100%;margin:0;background:#090a10;color:#f4f4f8;font:14px system-ui,sans-serif}body{display:grid;grid-template-rows:46px 1fr}.bar{display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid #ffffff24}.bar strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar a{color:#a88bff;text-decoration:none;font-size:12px}iframe{display:block;width:100%;height:100%;border:0;background:#080a11}</style></head><body><header class="bar"><strong>${safeTitle}</strong><a href="${safeUrl}" target="_blank" rel="noopener noreferrer">OPEN ON BRAINWORKS ↗</a></header><iframe src="${safeUrl}" title="${safeTitle}" allow="autoplay; fullscreen; gamepad; pointer-lock" allowfullscreen referrerpolicy="no-referrer"></iframe></body></html>`;
    const blobUrl = URL.createObjectURL(new Blob([page], { type: 'text/html' }));
    window.open(blobUrl, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  }

  function render(query = '') {
    const normalized = query.trim().toLowerCase();
    const matches = games.filter(([name]) => name.toLowerCase().includes(normalized));
    grid.innerHTML = matches.length
      ? matches.map(([name, file]) =>
          `<article class="brainworks-card"><h3>${name}</h3><button type="button" data-game-title="${name}" data-game-url="${base}${encodeURIComponent(file)}">OPEN IN BLOB TAB ↗</button><a href="${base}${encodeURIComponent(file)}" target="_blank" rel="noopener noreferrer">OPEN ON BRAINWORKS ↗</a></article>`
        ).join('')
      : '<div class="brainworks-empty">No imported games found.</div>';
  }

  search.addEventListener('input', () => render(search.value));
  grid.addEventListener('click', event => {
    const button = event.target.closest('button[data-game-url]');
    if (!button) return;
    openBlobTab(button.dataset.gameTitle, button.dataset.gameUrl);
  });
  render();
})();
