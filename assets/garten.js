(() => {
  const bar = document.querySelector('.bar');
  const menu = bar.querySelector('.menu');
  const navigation = bar.querySelector('nav');
  const expanded = () => menu.getAttribute('aria-expanded') === 'true';
  const collapse = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;
  bar.classList.add('enhanced');
  // Keep the mobile menu links next in the tab order after the toggle.
  const compact = matchMedia('(max-width: 850px)');
  function positionMenu() {
    collapse();
    if (compact.matches) bar.append(navigation);
    else bar.querySelector('.brand').after(navigation);
  }
  positionMenu();
  compact.addEventListener('change', positionMenu);
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!expanded())));
  navigation.addEventListener('click', collapse);
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) collapse();
  });
  bar.addEventListener('focusout', event => {
    if (!bar.contains(event.relatedTarget)) collapse();
  });
  bar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      collapse();
      menu.focus();
    }
  });

  const compare = document.querySelector('.compare');
  if (compare) {
    const range = compare.querySelector('input');
    const divider = compare.querySelector('.divider');
    function split() {
      const percent = range.valueAsNumber;
      compare.style.setProperty('--split', percent + '%');
      range.setAttribute('aria-valuetext', percent + ' % Winter, ' + (100 - percent) + ' % Juni');
      const width = compare.clientWidth;
      const small = window.innerWidth < 650;
      compare.querySelector('.cold').hidden = width * percent / 100 < (small ? 78 : 110);
      compare.querySelector('.warm').hidden = width * (100 - percent) / 100 < (small ? 66 : 100);
    }
    range.hidden = divider.hidden = false;
    range.addEventListener('input', split);
    window.addEventListener('resize', split);
    function selectSeason() {
      if (location.hash === '#winter') range.value = 100;
      if (location.hash === '#juni') range.value = 0;
      split();
    }
    window.addEventListener('hashchange', selectSeason);
    selectSeason();
  }

  const estimate = document.querySelector('.estimate');
  if (estimate) {
    const height = estimate.querySelector('input');
    const cm = value => value.toLocaleString('de-DE') + ' cm';
    function calculate() {
      const current = height.valueAsNumber;
      // Round up to the next half centimetre so the cut never exceeds one third.
      const minimum = Math.max(3.5, Math.ceil(current * 4 / 3) / 2);
      estimate.querySelector('b').textContent = cm(current);
      height.setAttribute('aria-valuetext', cm(current));
      estimate.querySelector('output').textContent = current <= minimum
        ? 'Lass den Rasen erst noch wachsen.'
        : 'Lass beim nächsten Schnitt mindestens ' + cm(minimum) + ' stehen.';
    }
    estimate.hidden = false;
    height.addEventListener('input', calculate);
    calculate();
  }

  if (!window.HTMLDialogElement) return;
  document.querySelectorAll('.film, .clip').forEach(film => {
    const dialog = document.querySelector('#flug');
    const video = dialog.querySelector('video');
    film.setAttribute('aria-haspopup', 'dialog');
    film.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      dialog.showModal();
      if (!video.hasAttribute('src')) video.src = film.href;
      video.muted = true;
      video.play().catch(() => video.controls = true);
    });
  });
  document.querySelector('#flug')?.addEventListener('close', () => document.querySelector('#garden-video').pause());

  // Local index of article sections. No queries leave the browser.
  const problems = '/rasenprobleme-erkennen.html';
  const entries = [
    ['Braune Flecken im Rasen', problems, 'ursachen schadstellen pilze fleck'],
    ['Mähen und Schnitthöhe', '/rasen-richtig-maehen.html', 'mäher schneiden messer mulchen'],
    ['Richtig bewässern', '/rasen-richtig-bewaessern.html', 'wasser wässern giessen gießen regner'],
    ['Rasendünger und Dosierung', '/rasenduenger-verstehen.html', 'düngen düngung menge nährstoffe'],
    ['Boden verbessern', '/rasen-verbessern.html', 'lüften vertikutieren sanden verdichtung aerifizieren grooming'],
    ['Saatgut für die Nachsaat', '/richtige-saatgutmischung.html', 'lücken kahl nachsäen schatten rasensamen'],
    ['Rasen neu anlegen', '/rasen-neu-anlegen.html', 'neuanlage renovieren'],
    ['Ringe im Rasen', problems + '#hexenringe', 'pilze braun hexenring'],
    ['Streifen nach dem Düngen', problems + '#duengerschaden', 'düngerschaden verbrannt flecken streifig'],
    ['Rötliche Fäden an den Halmen', problems + '#rotspitzigkeit', 'rosa rotspitzigkeit rote'],
    ['Moos zwischen den Halmen', problems + '#moos', 'schatten'],
    ['Trockenheit und Hitze', problems + '#trockenheit', 'trocken wasser sommer'],
    ['Staunässe', problems + '#staunaesse', 'nass feucht wasser'],
    ['Schneeschimmel', problems + '#schneeschimmel', 'winter'],
    ['Hundeurin', problems + '#hundeurin', 'flecken'],
    ['Hirse im Rasen', problems + '#hirse', 'ungras unkraut'],
    ['Einjährige Rispe', problems + '#einjaehrige-rispe', 'poa annua ungras'],
    ['Löwenzahn, Klee und Wegerich', problems + '#unkraut', 'unkräuter'],
    ['Wassermenge messen', '/rasen-richtig-bewaessern.html#regner-test', 'regner test liter'],
    ['Frische Saat wässern', '/rasen-richtig-bewaessern.html#neusaat', 'neusaat nachsaat'],
    ['Schnitthöhe ausrechnen', '/#height', 'mähen rechner drittel halmlänge'],
    ['Dünger gleichmäßig verteilen', '/rasenduenger-verstehen.html#verteilung', 'streuwagen streifen'],
    ['NPK verstehen', '/rasenduenger-verstehen.html#npk', 'stickstoff phosphor kalium'],
    ['Bodenverdichtung erkennen', '/rasen-verbessern.html#verdichtung', 'verdichtet staunässe'],
    ['Kahle Stellen nachsäen', '/richtige-saatgutmischung.html#nachsaat', 'lücke'],
    ['Winter und Juni vergleichen', '/#vergleich', 'garten drohne video'],

  ];
  const search = document.querySelector('.search');
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'find-title');
  dialog.innerHTML = `
    <form method="dialog"><button class="close" aria-label="Schließen">×</button></form>
    <h2 id="find-title">Ratgeber durchsuchen</h2>
    <input autofocus type="search" aria-label="Suchbegriff" placeholder="z. B. Moos oder Mähen">
    <div class="options" aria-live="polite"></div>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.options');
  function normalize(value) {
    return value.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  function update() {
    const terms = normalize(input.value.trim()).split(/\s+/);
    results.replaceChildren();
    for (const [title, href, words] of entries) {
      if (!input.value && href.includes('#')) continue;
      const text = normalize(title + ' ' + words + ' ' + href);
      if (!terms.every(term => text.includes(term))) continue;
      const link = document.createElement('a');
      link.textContent = title;
      link.href = href;
      results.append(link);
    }
    if (!results.childElementCount) results.textContent = 'Kein Treffer. Probiere einen einzelnen Begriff wie „Ringe“.';
  }
  search.hidden = false;
  search.addEventListener('click', () => {
    input.value = '';
    update();
    dialog.showModal();
  });
  input.addEventListener('input', update);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
  results.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
  });
})();
