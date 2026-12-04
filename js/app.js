/* Rendu du site de révision — lit les données de js/content.js */

const app = document.getElementById("app");
const tabs = document.querySelectorAll("#tabs button");
let currentNotion = NOTIONS[0].id;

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

/* ---------------- Citations ---------------- */
function renderCitations() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:1.4rem">💬 Citations à retenir</h2></div>');
  CITATIONS.forEach((c) => {
    wrap.appendChild(el(`
      <div class="quote-card">
        <blockquote>« ${c.texte} »</blockquote>
        <div class="author">— ${c.auteur}<span class="notion-tag">(${c.notion})</span></div>
      </div>
    `));
  });
  return wrap;
}

/* ---------------- Auteurs ---------------- */
function renderAuteurs() {
  const wrap = el('<div><h2 style="font-weight:normal;margin-bottom:1.4rem">👤 Les auteurs et leurs idées</h2></div>');
  const grid = el('<div class="author-grid"></div>');
  AUTEURS.forEach((a) => {
    grid.appendChild(el(`
      <div class="author-card">
        <h3>${a.nom}</h3>
        <div class="idee">${a.idee}</div>
        <p>${a.detail}</p>
      </div>
    `));
  });
  wrap.appendChild(grid);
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
  return wrap;
}

/* ---------------- Navigation ---------------- */
const renderers = {
  cours: renderCours,
  citations: renderCitations,
  auteurs: renderAuteurs,
  cartes: renderCartes,
  quiz: renderQuiz,
  methode: renderMethode
};

function switchTab(name) {
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  app.innerHTML = "";
  app.appendChild(renderers[name]());
}

tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
switchTab("cours");
