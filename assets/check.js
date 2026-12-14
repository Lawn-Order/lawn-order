(() => {
  // The anchors remain usable without JS and when opening in a new tab.
  if (!window.HTMLDialogElement) return;
  const guide = '/rasenprobleme-erkennen.html#';
  const sections = {
    hexenringe: 'Hexenringe prüfen',
    hundeurin: 'Hundeurin erkennen',
    duengerschaden: 'Düngerschäden',
    trockenheit: 'Trockenheit prüfen',
    rotspitzigkeit: 'Rotspitzigkeit',
    staunaesse: 'Staunässe erkennen',
    moos: 'Moos im Rasen',
    ursachen: 'Zur Prüfliste',
  };

  const waterTest = {
    title: 'Ein Hexenring ist möglich',
    why: 'Pilzgeflecht kann Wasser abweisen. Auch ungleichmäßiges Gießen kann braune Bögen hinterlassen.',
    test: 'Gib gleich viel Wasser auf den Ringrand und auf grünes Gras daneben. Perlt es nur am Ring ab?',
    next: 'Prüfe die Erde darunter. Bleibt sie trocken, wässere die Stelle in kurzen Intervallen mit Pausen.',
    avoid: 'Keinen Dünger auf Verdacht streuen und kein Wasser aufstauen.',
    links: ['hexenringe', 'trockenheit'],
  };
  const moisture = {
    title: 'Trockenheit oder zu viel Wasser?',
    why: 'An der Farbe allein lässt sich das nicht unterscheiden.',
    test: 'Vergleiche die Erde in Wurzeltiefe an einer braunen und einer grünen Stelle. Ist sie trocken oder nass?',
    next: 'Nur bei trockenem Wurzelraum gründlich wässern. Bei nasser Erde erst abtrocknen lassen und den Wasserabfluss prüfen.',
    avoid: 'Nicht nach Kalender gießen oder vorsorglich nachdüngen.',
    links: ['trockenheit', 'staunaesse'],
  };
  const questions = {
    rings: {
      question: 'Wie sieht der Ring aus?',
      answers: [
        ['Ein brauner Ring oder Bogen', waterTest],
        ['Dunkelgrüner Bogen oder Pilze im Kreis', {
          title: 'Das passt zu einem Hexenring',
          why: 'Pilzgeflecht im Boden kann das Gras am Rand kräftiger wachsen lassen. Ein grüner Bogen allein ist kein Beweis.',
          test: 'Siehst du nach Regen kleine Pilze entlang des Bogens? Ist das Gras am Rand noch vital?',
          next: 'Ist alles grün, beobachte den Verlauf. Bei Trockenstellen vergleiche, wie Wasser am Ring und daneben einzieht.',
          avoid: 'Nicht vorsorglich düngen oder die Grasnarbe aufreißen.',
          links: ['hexenringe'],
        }],
        ['Kleiner brauner Fleck mit grünem Rand', {
          title: 'Tierurin könnte die Ursache sein',
          why: 'Ein braunes Zentrum mit kräftigem grünem Saum passt dazu. Auch punktuell verschütteter Dünger kann ähnlich aussehen.',
          test: 'War ein Hund an dieser Stelle oder sind dort Körner zu sehen?',
          next: 'Bei frischem Urin mit Wasser nachspülen, wenn es versickern kann. Sichtbaren Düngerüberschuss vorher aufnehmen.',
          avoid: 'An der Stelle nicht zusätzlich düngen.',
          links: ['hundeurin', 'duengerschaden'],
        }],
        ['Ich bin unsicher', {
          ...waterTest,
          title: 'Prüfe zuerst den Rand',
          why: 'Ein Hexenring, Trockenheit oder ein kleiner Urinfleck mit grünem Saum sehen aus der Ferne ähnlich aus.',
          links: ['hexenringe', 'hundeurin'],
        }],
      ],
    },
    stripes: {
      question: 'Wann sind die Stellen aufgefallen?',
      answers: [
        ['Kurz nach dem Düngen', {
          title: 'Zu viel Dünger?',
          why: 'Wo sich Streubahnen überlappen, landet oft zu viel Dünger. Trockenheit kann ähnlich aussehen.',
          test: 'Folgen die Streifen den Streubahnen? Liegen beim Wendepunkt noch Körner?',
          next: 'Sammle überschüssige Körner auf. Bei frischer Überdosierung gründlich wässern, wenn das Wasser versickert.',
          avoid: 'Nicht nachdüngen oder bei Staunässe gießen.',
          links: ['duengerschaden', 'trockenheit'],
        }],
        ['Nach Hitze oder längerer Trockenheit', moisture],
        ['Direkt nach dem Mähen', {
          title: 'Prüfe die Mähspuren',
          why: 'Ein zu tiefer Schnitt kann in Bahnen strohige Halme freilegen. Je nach Blickrichtung wirken auch umgelegte Halme heller.',
          test: 'Wechsle die Blickrichtung. Bleiben die Streifen braun? Vergleiche die Schnitthöhe und prüfe auf ausgefranste Spitzen.',
          next: 'Bei zu kurzem Schnitt höher mähen und das Gras erst nachwachsen lassen.',
          avoid: 'Die Fläche nicht mit einem noch kürzeren Schnitt ausgleichen.',
          links: ['/rasen-richtig-maehen.html#schnitthoehe', 'ursachen'],
        }],
        ['Ich bin unsicher', {
          ...moisture,
          title: 'Vergleiche die Bahnen',
          why: 'Streuwagen, Mäher oder Lücken in der Bewässerung können Streifen hinterlassen.',
          test: 'Passen die Abstände zu den Streu- oder Mähbahnen? Vergleiche die Bodenfeuchte im Streifen und daneben.',
          next: 'Bei sichtbarem Düngerüberschuss lose Körner aufnehmen. Ist nur der Streifen trocken, prüfe die Reichweite des Regners.',
          links: ['duengerschaden', 'trockenheit'],
        }],
      ],
    },
    threads: {
      question: 'Was siehst du an den Halmen?',
      answers: [
        ['Feine rosa bis rote Fäden', {
          title: 'Das passt zu Rotspitzigkeit',
          why: 'Rosa, teils verzweigte Fäden an einzelnen Halmen sind ein typischer Hinweis.',
          test: 'Sieh dir die Spitzen im Morgenlicht an. Bleibt das Gras dort lange feucht und wächst es nur langsam?',
          next: 'Falls nötig morgens wässern. Bei aktivem Wachstum mit scharfem Messer mähen, sobald der Rasen trocken ist.',
          avoid: 'Nicht auf Verdacht stark mit Stickstoff düngen.',
          links: ['rotspitzigkeit'],
        }],
        ['Nur braune oder ausgefranste Spitzen', {
          title: 'Schau dir den Schnitt an',
          why: 'Ausgefranste Schnittkanten trocknen aus. Auch Wassermangel kann Spitzen verfärben.',
          test: 'Verlaufen die braunen Spitzen auf gleicher Höhe? Prüfe, ob die Erde in Wurzeltiefe trocken ist.',
          next: 'Bei zerrissenen Spitzen das Mähmesser vor dem nächsten Schnitt schärfen lassen.',
          avoid: 'Nicht tiefer nachmähen oder sofort düngen.',
          links: ['/rasen-richtig-maehen.html#messer', 'trockenheit'],
        }],
        ['Ich bin unsicher', {
          title: 'Schau im Morgenlicht noch einmal hin',
          why: 'Verfärbte Spitzen allein können Schnittschäden oder ein Pilzproblem sein.',
          test: 'Vergleiche mehrere Halme. Sind es feine rosa Fäden oder flache, ausgefranste Schnittkanten?',
          next: 'Lass die Halme abtrocknen und mähe erst dann mit scharfem Messer.',
          avoid: 'Nicht abends zusätzlich beregnen oder vorsorglich düngen.',
          links: ['rotspitzigkeit', '/rasen-richtig-maehen.html#messer'],
        }],
      ],
    },
    moss: {
      question: 'Wo wachsen die Polster?',
      answers: [
        ['Vor allem im Schatten', {
          title: 'Den Gräsern könnte Licht fehlen',
          why: 'Im Schatten wächst Gras langsamer. Feuchte und zu tiefer Schnitt können es zusätzlich schwächen.',
          test: 'Vergleiche die Fläche unter Bäumen oder an Mauern mit einer sonnigen Stelle.',
          next: 'Mähe schattige Bereiche etwas höher und entferne aufliegendes Laub.',
          avoid: 'Nicht pauschal kalken. Moos allein belegt keinen sauren Boden.',
          links: ['moos', '/rasen-verbessern.html#verdichtung'],
        }],
        ['Wo lange Wasser steht', {
          title: 'Prüfe, wie Wasser abläuft',
          why: 'Verdichteter Boden oder eine Senke kann Feuchtigkeit halten und Gräser schwächen.',
          test: 'Wie lange bleibt die Stelle nach Regen nass im Vergleich zur Umgebung?',
          next: 'Bewässerung dort aussetzen. Nach dem Abtrocknen die Bodenstruktur prüfen.',
          avoid: 'Nassen Boden nicht bearbeiten oder durch Betreten weiter verdichten.',
          links: ['staunaesse', '/rasen-verbessern.html#verdichtung'],
        }],
        ['Überall oder nicht sicher', {
          title: 'Finde die Lücken im Gras',
          why: 'Lichtmangel, verdichteter Boden und tiefer Schnitt können Moos begünstigen.',
          test: 'Teile die Halme an mehreren Stellen. Ist es unter den Polstern feuchter oder schattiger als nebenan?',
          next: 'Überprüfe die Schnitthöhe und beobachte nach Regen, wo Wasser stehen bleibt.',
          avoid: 'Nicht ohne pH-Test kalken oder sofort tief vertikutieren.',
          links: ['moos', '/rasen-verbessern.html#verdichtung'],
        }],
      ],
    },
    unknown: {
      question: 'Was kannst du am ehesten prüfen?',
      answers: [
        ['Die Erde unter der Stelle', moisture],
        ['Ich erkenne kein Muster', {
          title: 'Vergleiche zwei kleine Stellen',
          why: 'Wasser, Schnitt und Nährstoffe können ähnliche Spuren hinterlassen.',
          test: 'Vergleiche Blattspitzen, Wurzeln und Bodenfeuchte mit einer gesunden Stelle daneben.',
          next: 'Markiere den Rand und schau nach ein paar Tagen, ob die Fläche wächst. Notiere, wann du zuletzt gedüngt oder gemäht hast.',
          avoid: 'Dünge und vertikutiere erst, wenn die Ursache klarer ist.',
          links: ['ursachen'],
        }],
      ],
    },
  };
  const otherGuides = {
    '/rasen-richtig-maehen.html#schnitthoehe': 'Zur Schnitthöhe',
    '/rasen-richtig-maehen.html#messer': 'Zum Mähmesser',
    '/rasen-verbessern.html#verdichtung': 'Verdichtung prüfen',
  };
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'check-title');
  dialog.innerHTML = `
    <form method="dialog"><button class="close" aria-label="Schließen">×</button></form>
    <div class="context"><div><p class="eyebrow">Rasen-Check</p><b></b></div></div>
    <h2 tabindex="-1" id="check-title"></h2>
    <div class="body"></div>`;
  document.body.append(dialog);
  const title = dialog.querySelector('h2');
  const body = dialog.querySelector('.body');
  const context = dialog.querySelector('.context');

  function show(heading) {
    title.textContent = heading;
    if (!dialog.open) dialog.showModal();
    title.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }

  function result(item, answer) {
    body.innerHTML = `
      <p>${answer.why}</p>
      <dl>
        <div><dt>Das kannst du prüfen</dt><dd>${answer.test}</dd></div>
        <div><dt>Dein nächster Schritt</dt><dd>${answer.next}</dd></div>
        <div><dt>Lieber lassen</dt><dd>${answer.avoid}</dd></div>
      </dl>
      <div class="resources"></div>
      <button class="back">← Antwort ändern</button>`;
    const resources = body.querySelector('.resources');
    for (const key of answer.links) {
      const link = document.createElement('a');
      link.href = otherGuides[key] ? key : guide + key;
      link.textContent = (otherGuides[key] || sections[key]) + ' →';
      if (!resources.childElementCount) {
        link.className = 'button';
        link.setAttribute('aria-label', link.textContent + ' Im Ratgeber weiterlesen');
      }
      link.addEventListener('click', () => dialog.close());
      resources.append(link);
    }
    body.querySelector('.back').addEventListener('click', () => ask(item));
    show(answer.title);
  }

  function ask(item) {
    const options = document.createElement('div');
    options.className = 'options';
    for (const [label, answer] of item.answers) {
      const button = document.createElement('button');
      button.textContent = label;
      button.addEventListener('click', () => result(item, answer));
      options.append(button);
    }
    body.replaceChildren(options);
    show(item.question);
  }

  document.querySelectorAll('[data-symptom]').forEach(link => {
    const item = questions[link.dataset.symptom];
    if (!item) return;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      context.querySelector('img')?.remove();
      const photo = link.querySelector('img');
      if (photo) {
        const thumbnail = photo.cloneNode();
        thumbnail.alt = '';
        context.prepend(thumbnail);
      }
      context.querySelector('b').textContent = photo ? link.querySelector('strong').textContent : 'Unklares Schadbild';
      ask(item);
    });
  });
})();
