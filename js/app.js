/* Rendu du site de révision — lit les données de js/content.js */

const app = document.getElementById("app");
const tabs = document.querySelectorAll("#tabs button");
let currentNotion = NOTIONS[0].id;
let currentTab = "cours";

const hasNotion = (x) => {
  if (x.notions) return x.notions.includes(getNotion(currentNotion).titre);
  return currentNotion === NOTIONS[0].id;
};
const noContent = () => el('<p style="color:var(--muted);font-style:italic">Aucun contenu pour cette notion pour l\'instant.</p>');

function renderNotionSwitch() {
  const sw = document.getElementById("notion-switch");
  if (!sw) return;
  sw.innerHTML = "";
  NOTIONS.forEach((n) => {
    const b = document.createElement("button");
    b.textContent = `${n.emoji} ${n.titre}`;
    b.classList.toggle("active", n.id === currentNotion);
    b.addEventListener("click", () => {
      if (n.id === currentNotion) return;
      currentNotion = n.id;
      renderNotionSwitch();
      switchTab(currentTab);
    });
    sw.appendChild(b);
  });
}

function getNotion(id) {
  return NOTIONS.find((n) => n.id === id) || NOTIONS[0];
}

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

/* ---------------- Cours ---------------- */
function renderCours() {
  const n = getNotion(currentNotion);
  const wrap = el(`
    <div>
      <div class="notion-header">
        <span class="notion-emoji">${n.emoji}</span>
        <h2>${n.titre}</h2>
      </div>
      <div class="intro-box"><p>${n.intro}</p></div>
    </div>
  `);

  const sectionsWrap = el('<div class="sections"></div>');
  n.sections.forEach((s) => {
    const section = el(`
      <div class="section">
        <button class="section-title">
          <span>${s.titre}</span>
          <span class="chev">▾</span>
        </button>
        <div class="section-body">
          <div class="section-body-inner">
            ${s.contenu.map((p) => `<p>${p}</p>`).join("")}
          </div>
        </div>
      </div>
    `);
    section.querySelector(".section-title").addEventListener("click", () => {
      section.classList.toggle("open");
    });
    sectionsWrap.appendChild(section);
  });

  const btn = el('<button class="btn" style="margin-top:0.5rem">Tout ouvrir / fermer</button>');
  btn.addEventListener("click", () => {
    const sections = sectionsWrap.querySelectorAll(".section");
    const anyClosed = [...sections].some((s) => !s.classList.contains("open"));
    sections.forEach((s) => s.classList.toggle("open", anyClosed));
  });

  wrap.appendChild(sectionsWrap);
  wrap.appendChild(btn);
  return wrap;
}

/* ---------------- Arguments ---------------- */
function renderArguments() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:0.5rem">⚖️ Arguments classiques réutilisables</h2><p style="color:var(--muted);margin-bottom:1.4rem">Chaque argument est formulé en quelques phrases pour pouvoir être adapté. Les citations sont des repères : vérifie la traduction.</p></div>');
  const args = ARGUMENTS.filter(hasNotion);
  if (!args.length) wrap.appendChild(noContent());
  args.forEach((a, i) => {
    wrap.appendChild(el(`
      <div class="arg-card">
        <div class="arg-num">${i + 1}</div>
        <h3>${a.titre}</h3>
        <p>${a.texte}</p>
        <div class="arg-ref">📌 ${a.ref}</div>
      </div>
    `));
  });
  return wrap;
}

/* ---------------- Exemples ---------------- */
function renderExemples() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:0.5rem">🎭 Banque d\'exemples</h2><p style="color:var(--muted);margin-bottom:1.4rem">Des images pour faire travailler les arguments. En dissertation : formule l\'idée générale, raconte brièvement la scène, explique ce qu\'elle prouve — ou ce qu\'elle ne prouve pas.</p></div>');

  wrap.appendChild(el('<h3 class="vocab-subtitle">Comment intégrer ces exemples</h3>'));
  const regles = el('<div class="method-block" style="margin-bottom:2rem"><ul></ul></div>');
  const ul = regles.querySelector("ul");
  REGLES_EXEMPLES.forEach((r) => ul.appendChild(el(`<li>${r}</li>`)));
  wrap.appendChild(regles);

  const ex = EXEMPLES.filter(hasNotion);
  if (!ex.length) wrap.appendChild(el('<p style="color:var(--muted);font-style:italic;margin-bottom:1rem">Aucun exemple pour cette notion pour l\'instant.</p>'));
  ex.forEach((x) => {
    wrap.appendChild(el(`
      <div class="arg-card">
        <h3 style="padding-left:0">${x.titre}</h3>
        <div class="idee" style="color:var(--accent-2);font-size:0.9rem;margin-bottom:0.6rem">${x.source}</div>
        <p>${x.texte}</p>
        <div class="arg-ref">⚖️ Ce que l\'exemple prouve — et ses limites : ${x.limite}</div>
      </div>
    `));
  });
  return wrap;
}

/* ---------------- Citations ---------------- */
function renderCitations() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:1.4rem">💬 Citations à retenir</h2></div>');
  const cits = CITATIONS.filter(hasNotion);
  if (!cits.length) wrap.appendChild(noContent());
  cits.forEach((c) => {
    wrap.appendChild(el(`
      <div class="quote-card">
        <blockquote>« ${c.texte} »</blockquote>
        <div class="author">— ${c.auteur}<span class="notion-tag">(${c.notion})</span></div>
      </div>
    `));
  });
  return wrap;
}

/* ---------------- Penseurs ---------------- */
function renderPenseurs() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:0.5rem">👤 Les penseurs</h2><p style="color:var(--muted);margin-bottom:1.4rem">Pour chaque auteur : une thèse, un raisonnement, une œuvre et une limite. ⭐ = à maîtriser en priorité.</p></div>');
  const grid = el('<div class="author-grid"></div>');
  const auts = [...AUTEURS].filter(hasNotion).sort((x, y) => (y.priorite ? 1 : 0) - (x.priorite ? 1 : 0));
  if (!auts.length) grid.appendChild(noContent());
  auts.forEach((a) => {
    grid.appendChild(el(`
      <div class="author-card${a.priorite ? " prio" : ""}">
        <h3>${a.priorite ? '⭐ ' : ''}${a.nom}</h3>
        <div class="idee">${a.idee}</div>
        ${a.oeuvres ? `<div class="oeuvres">📚 ${a.oeuvres}</div>` : ""}
        <p>${a.detail.replace(/\n/g, "<br>")}</p>
      </div>
    `));
  });
  wrap.appendChild(grid);

  wrap.appendChild(el('<h3 class="vocab-subtitle" style="margin-top:2.2rem">📖 Œuvres expliquées — le problème, l\'argument, l\'usage</h3>'));
  let current = null;
  let group = null;
  const oeu = OEUVRES.filter(hasNotion);
  if (!oeu.length) wrap.appendChild(noContent());
  oeu.forEach((o) => {
    if (o.philosophe !== current) {
      current = o.philosophe;
      group = el(`<div class="oeuvre-group"><h4 style="color:var(--accent);font-weight:normal;font-size:1.15rem;margin:1.2rem 0 0.7rem">${current}</h4></div>`);
      wrap.appendChild(group);
    }
    group.appendChild(el(`
      <div class="oeuvre-card">
        <strong>${o.titre}</strong>
        <p>${o.texte}</p>
        <div class="oeuvre-use">🎯 ${o.utiliser}</div>
      </div>
    `));
  });
  return wrap;
}

/* ---------------- Vocabulaire ---------------- */
function renderVocabulaire() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:1.4rem">🔤 Vocabulaire philosophique</h2></div>');
  const search = el('<input type="text" id="vocab-search" class="vocab-search" placeholder="Rechercher un terme…">');
  wrap.appendChild(search);
  const defs = el('<div class="vocab-list" id="vocab-list"></div>');
  const defsTitle = el('<h3 class="vocab-subtitle">Définitions</h3>');
  wrap.appendChild(defsTitle);
  wrap.appendChild(defs);

  const voc = VOCABULAIRE.filter(hasNotion);
  if (!voc.length) defs.appendChild(noContent());
  voc.forEach((v) => {
    defs.appendChild(el(`
      <div class="vocab-item" data-term="${v.terme.toLowerCase()}">
        <strong>${v.terme}</strong>
        <p>${v.def}</p>
      </div>
    `));
  });

  const distTitle = el('<h3 class="vocab-subtitle" style="margin-top:2rem">Distinctions conceptuelles à maîtriser</h3>');
  const dists = el('<div class="vocab-list"></div>');
  const dist = DISTINCTIONS.filter(hasNotion);
  if (!dist.length) dists.appendChild(noContent());
  dist.forEach((d) => {
    dists.appendChild(el(`
      <div class="vocab-item">
        <strong>${d.titre}</strong>
        <p>${d.texte}</p>
      </div>
    `));
  });
  wrap.appendChild(distTitle);
  wrap.appendChild(dists);

  search.addEventListener("input", () => {
    const q = search.value.toLowerCase();
    defs.querySelectorAll(".vocab-item").forEach((item) => {
      item.style.display = item.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
  return wrap;
}

/* ---------------- Flashcards ---------------- */
let flashState = null;

function renderCartes() {
  const n = getNotion(currentNotion);
  const deck = [...n.cartes].sort(() => Math.random() - 0.5);
  flashState = { deck, i: 0, flipped: false };

  const wrap = el(`
    <div>
      <h2 style="font-weight:normal;margin-bottom:1.4rem">🃏 Flashcards — ${n.titre}</h2>
      <div class="flash-scene">
        <div class="flash-card" id="flashcard">
          <div class="flash-face front">
            <div class="flash-label">Question</div>
            <div class="flash-q" id="flash-q"></div>
          </div>
          <div class="flash-face back">
            <div class="flash-label">Réponse</div>
            <div id="flash-r"></div>
          </div>
        </div>
      </div>
      <div class="flash-controls">
        <button class="btn" id="flash-prev">← Précédent</button>
        <button class="btn" id="flash-flip">Retourner</button>
        <button class="btn" id="flash-next">Suivant →</button>
      </div>
      <div class="flash-progress" id="flash-progress"></div>
      <p class="hint">Cliquez sur la carte pour retourner.</p>
    </div>
  `);

  const card = wrap.querySelector("#flashcard");
  const show = () => {
    const { deck, i } = flashState;
    card.classList.remove("flipped");
    flashState.flipped = false;
    wrap.querySelector("#flash-q").textContent = deck[i].q;
    wrap.querySelector("#flash-r").textContent = deck[i].r;
    wrap.querySelector("#flash-progress").textContent = `Carte ${i + 1} / ${deck.length}`;
  };

  const flip = () => {
    flashState.flipped = !flashState.flipped;
    card.classList.toggle("flipped", flashState.flipped);
  };
  const next = () => {
    flashState.i = (flashState.i + 1) % flashState.deck.length;
    show();
  };
  const prev = () => {
    flashState.i = (flashState.i - 1 + flashState.deck.length) % flashState.deck.length;
    show();
  };

  card.addEventListener("click", flip);
  wrap.querySelector("#flash-flip").addEventListener("click", flip);
  wrap.querySelector("#flash-next").addEventListener("click", next);
  wrap.querySelector("#flash-prev").addEventListener("click", prev);

  setTimeout(show, 0);
  return wrap;
}

/* ---------------- Quiz ---------------- */
let quizState = null;

function renderQuiz() {
  const n = getNotion(currentNotion);
  const questions = [...n.quiz].sort(() => Math.random() - 0.5);
  quizState = { questions, i: 0, score: 0, done: false };

  const wrap = el(`
    <div>
      <h2 style="font-weight:normal;margin-bottom:1.4rem">❓ Quiz — ${n.titre}</h2>
      <div class="quiz-viewport" id="quiz-area"></div>
    </div>
  `);
  setTimeout(() => renderQuizQuestion(wrap), 0);
  return wrap;
}

function renderQuizQuestion(wrap) {
  const area = wrap.querySelector("#quiz-area");
  area.innerHTML = "";
  const { questions, i, score } = quizState;

  if (quizState.done) {
    area.appendChild(el(`
      <div class="quiz-score">
        <div class="big">${score} / ${questions.length}</div>
        <p style="margin:0.8rem 0 1.4rem">Score final</p>
        <button class="btn" id="quiz-restart">Recommencer</button>
      </div>
    `));
    area.querySelector("#quiz-restart").addEventListener("click", () => {
      const container = document.querySelector("#app");
      container.innerHTML = "";
      container.appendChild(renderQuiz());
    });
    return;
  }

  const q = questions[i];
  area.appendChild(el(`<div class="quiz-q">${q.q}</div>`));
  const choices = el('<div class="quiz-choices"></div>');
  const feedback = el('<div class="quiz-feedback"></div>');

  q.choix.forEach((c, idx) => {
    const b = el(`<button class="choice">${c}</button>`);
    b.addEventListener("click", () => {
      [...choices.children].forEach((btn) => (btn.disabled = true));
      if (idx === q.rep) {
        b.classList.add("correct");
        feedback.textContent = "✔ Bonne réponse !";
        feedback.className = "quiz-feedback ok";
        quizState.score++;
      } else {
        b.classList.add("wrong");
        choices.children[q.rep].classList.add("correct");
        feedback.textContent = "✘ Mauvaise réponse.";
        feedback.className = "quiz-feedback ko";
      }
      quizState.i++;
      if (quizState.i >= questions.length) quizState.done = true;
      setTimeout(() => renderQuizQuestion(wrap), 1100);
    });
    choices.appendChild(b);
  });

  area.appendChild(choices);
  area.appendChild(feedback);
  area.appendChild(el(
    `<p class="hint">Question ${i + 1} / ${questions.length} — score : ${score}</p>`
  ));
}

/* ---------------- Méthode ---------------- */
function renderMethode() {
  const m = METHODE;
  const wrap = el(`
    <div>
      <h2 style="font-weight:normal;margin-bottom:1.4rem">✒️ ${m.titre}</h2>
      <div class="method-intro"><p>${m.intro}</p></div>
    </div>
  `);
  m.blocs.forEach((b) => {
    wrap.appendChild(el(`
      <div class="method-block">
        <h3>${b.titre}</h3>
        <ul>${b.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>
    `));
  });

  wrap.appendChild(el('<h3 class="vocab-subtitle" style="margin-top:2.2rem">📝 Sujets d\'entraînement</h3>'));
  const sujetsGrid = el('<div class="sujets-grid"></div>');
  const sjts = SUJETS.filter(hasNotion);
  if (!sjts.length) sujetsGrid.appendChild(noContent());
  sjts.forEach((s, i) => {
    sujetsGrid.appendChild(el(`
      <div class="sujet-card">
        <strong>${i + 1}. ${s.titre}</strong>
        <p>${s.enjeux}</p>
      </div>
    `));
  });
  wrap.appendChild(sujetsGrid);

  wrap.appendChild(el('<h3 class="vocab-subtitle" style="margin-top:2.2rem">⚠️ Pièges fréquents et comment les éviter</h3>'));
  const pieges = PIEGES.filter(hasNotion);
  if (!pieges.length) wrap.appendChild(noContent());
  pieges.forEach((p) => {
    wrap.appendChild(el(`
      <div class="piege-card">
        <strong>${p.piege}</strong>
        <p>→ ${p.reponse}</p>
      </div>
    `));
  });

  wrap.appendChild(el('<h3 class="vocab-subtitle" style="margin-top:2.2rem">📚 Mini-bibliographie de révision</h3>'));
  const biblioList = BIBLIOGRAPHIE.filter(hasNotion);
  const biblio = el('<div class="method-block"><ul></ul></div>');
  const biblioUl = biblio.querySelector("ul");
  if (!biblioList.length) biblio.appendChild(noContent());
  biblioList.forEach((b) => biblioUl.appendChild(el(`<li>${b}</li>`)));
  wrap.appendChild(biblio);
  wrap.appendChild(el('<p style="color:var(--muted);font-style:italic;margin-top:0.8rem">Conseil final : pour chaque texte cité, sois capable de répondre à quatre questions — quel problème l\'auteur traite-t-il ? Quelle est sa thèse ? Par quel raisonnement la défend-il ? Quelle limite ou objection peut-on lui opposer ?</p>'));

  wrap.appendChild(el('<h3 class="vocab-subtitle" style="margin-top:2.2rem">🎨 Références littéraires et artistiques</h3>'));
  const refs = REFERENCES.filter(hasNotion);
  if (!refs.length) wrap.appendChild(noContent());
  refs.forEach((r) => {
    wrap.appendChild(el(`
      <div class="ref-card">
        <strong>${r.oeuvre}</strong>
        <p>${r.point}</p>
      </div>
    `));
  });
  return wrap;
}

/* ---------------- Navigation ---------------- */
const renderers = {
  cours: renderCours,
  arguments: renderArguments,
  penseurs: renderPenseurs,
  citations: renderCitations,
  vocabulaire: renderVocabulaire,
  exemples: renderExemples,
  cartes: renderCartes,
  quiz: renderQuiz,
  methode: renderMethode
};

function switchTab(name) {
  currentTab = name;
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  app.innerHTML = "";
  app.appendChild(renderers[name]());
}

tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
renderNotionSwitch();
switchTab("cours");
