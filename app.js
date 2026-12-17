(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const revisions = window.SECOND_REVIEW;
  const updated = window.UPDATED_REVIEW;
  if (!revisions || !updated || !window.QUESTION_DATA) {
    $('data-error').hidden = false;
    $('data-error').textContent = 'No se ha podido cargar el banco revisado. Recarga la página para continuar.';
    $('start').disabled = $('start-review').disabled = true;
    return;
  }
  const raw = window.QUESTION_DATA.map(original => {
    const patch = revisions[original.id];
    if (!patch) return original;
    const q = {...original, ...patch, partial: 'second'};
    if (q.answer === null && Object.hasOwn(updated, original.id)) {
      Object.assign(q, updated[original.id], {updated: true});
    }
    q.review = q.answer === null;
    return q;
  });
  const questions = (Array.isArray(raw) ? raw : raw && Array.isArray(raw.questions) ? raw.questions : []).map((q, i) => ({...q, id: String(q.id ?? i), source: String(q.source ?? 'Documento'), options: Array.isArray(q.options) ? q.options : []})).filter(q => q.question && q.options.length > 1 && !q.incomplete && q.partial !== 'excluded');
  const byId = new Map(questions.map(q => [q.id, q]));
  const key = 'religioso-study-v1';
  let state = {correct: 0, wrong: 0, seen: {}, errors: {}};
  try { const saved = JSON.parse(localStorage.getItem(key)); if (saved && typeof saved === 'object') state = {...state, ...saved, seen: saved.seen || {}, errors: saved.errors || {}}; } catch (_) {}
  state.history ||= {};
  const legacy = state.legacy ||= {correct:state.correct, wrong:state.wrong};
  if (!state.revision2026) {
    for (const q of questions) {
      if (Object.hasOwn(revisions[q.id] || {}, 'answer')) delete state.errors[q.id];
    }
    state.revision2026 = true;
  }
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) { $('data-error').hidden = false; $('data-error').textContent = 'No se ha podido guardar el progreso en este navegador.'; } };
  const validAnswer = q => !q.review && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length;
  const accepts = (q, i) => q.acceptedAnswers ? q.acceptedAnswers.includes(i) : i === q.answer;
  const optText = o => typeof o === 'string' ? o : String(o.text ?? '');
  const sourceSelect = $('source');
  [...new Set(questions.map(q => q.source))].forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = s; sourceSelect.append(o); });
  if (!questions.length) { $('data-error').hidden = false; $('data-error').textContent = 'No se han podido cargar las preguntas. Comprueba que el archivo data/questions.js esté junto a la web.'; }
  let session = null;
  let previous = null;
  const shuffled = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function show(id) { ['home', 'quiz', 'results'].forEach(x => $(x).hidden = x !== id); window.scrollTo(0, 0); }
  const topics = [...document.querySelectorAll('[data-topic]')];
  let partial = 'second', topic = 'all';
  // Las ocho preguntas del PDF conservan su origen y su historial.
  const martaIds = new Set([
    'pdf2-004', 'pdf2-008', 'marta-010', 'pdf2-014', 'marta-021',
    'pdf2-027', 'pdf2-028', 'pdf2-029', 'pdf2-030', 'pdf2-038'
  ]);
  const matchesSource = q => sourceSelect.value === 'Fotos de Marta'
    ? martaIds.has(q.id)
    : sourceSelect.value === 'all' || q.source === sourceSelect.value;
  const scoped = q => q.partial === partial &&
    (topic === 'all' || q.topic === Number(topic)) &&
    matchesSource(q);
  const inBank = q => partial === 'first' || $('pool').value === 'all' ||
    Boolean(q.updated) === ($('pool').value === 'review');
  const reviewList = () => questions.filter(q => scoped(q) && inBank(q) && state.errors[q.id] && validAnswer(q));
  const examList = () => questions.filter(q => scoped(q) && inBank(q) && (!$('unseen').checked || !state.seen[q.id]));
  function updateHome() {
    const second = partial === 'second';
    $('topics').hidden = $('second-controls').hidden = !second;
    for (const id of ['first','second']) {
      if (id === partial) $(id).setAttribute('aria-current','page');
      else $(id).removeAttribute('aria-current');
    }
    const group = questions.filter(q => q.partial === partial);
    $('heading').textContent = second ? 'Segundo parcial' : 'Primer parcial';
    $('semester').textContent = (second ? 'Temas 5 a 8' : 'Temas 1 a 4') + ' · ' + group.length + ' preguntas';
    $('intro').textContent = second
      ? 'El banco habitual tiene 173 preguntas. Las 34 que estaban en revisión ahora puntúan y se pueden practicar por separado.'
      : 'Practica con las preguntas de los temas 1 a 4 y repasa los errores de este parcial.';
    $('adapted-link').hidden = !second || $('pool').value === 'review';
    $('bank-note').hidden = !second || $('pool').value !== 'review';
    $('review-note').textContent = second
      ? 'El repaso respeta el banco, el tema y el PDF elegidos.'
      : 'El repaso respeta el PDF elegido. Las preguntas ambiguas no puntúan ni generan errores.';
    for (const b of topics) {
      b.setAttribute('aria-pressed',String(b.dataset.topic === topic));
      const pool = group.filter(q => matchesSource(q) && (b.dataset.topic === 'all' || q.topic === Number(b.dataset.topic)));
      b.querySelector('small').textContent = pool.length + ' preguntas';
    }
    const scope = questions.filter(scoped);
    const answered = scope.filter(q => state.seen[q.id]).length;
    const sum = name => scope.reduce((n,q) => n + (state.history[q.id]?.[name] || 0),0);
    const correct = sum('correct'), wrong = sum('wrong'), total = correct + wrong;
    $('stat-answered').textContent = answered;
    $('stat-correct').textContent = correct;
    $('stat-wrong').textContent = wrong;
    $('stat-rate').textContent = total ? Math.round(correct / total * 100) + ' %' : '—';
    $('stat-pending').textContent = scope.length - answered;
    $('prior').hidden = !(legacy.correct || legacy.wrong);
    $('prior').textContent = 'Antes de la revisión se guardaron ' + legacy.correct + ' aciertos y ' + legacy.wrong + ' fallos globales. Las preguntas ya vistas se conservan. Los aciertos y fallos por tema se cuentan desde la actualización.';
    $('stats-title').textContent = (topic === 'all' ? 'Tu progreso' : 'Progreso · tema ' + topic) + (sourceSelect.value === 'all' ? '' : sourceSelect.value === 'Fotos de Marta' ? ' · Fotos de Marta' : ' · PDF elegido');
    const errors = reviewList().length;
    $('error-count').textContent = errors;
    $('start-review').disabled = !errors;
    const list = examList();
    const available = list.length;
    const ungraded = list.filter(q => !validAnswer(q)).length;
    $('availability').textContent = available && second ? available + ' disponibles · ' + (available === 1 ? '1 puntuable' : available + ' puntuables') : available ? available + ' disponibles · ' + (available - ungraded) + ' puntuables · ' + ungraded + ' sin nota' : 'No hay preguntas para esta combinación. Cambia el filtro o el documento.';
    $('start').disabled = !available;
  }
  function navigate() {
    partial = location.hash === '#primero' ? 'first' : 'second';
    topic = 'all';
    sourceSelect.value = 'all';
    $('pool').value = location.hash === '#actualizadas' ? 'review' : 'exam';
    $('unseen').checked = false;
    updateHome(); show('home');
  }
  window.addEventListener('hashchange', navigate);
  $('adapted-link').onclick = e => {
    e.preventDefault();
    $('pool').value = 'review';
    changeBank();
    $('pool').focus();
  };
  function changeBank() {
    history.replaceState(null, '', $('pool').value === 'review' ? '#actualizadas' : '#segundo');
    updateHome();
  }
  $('brand').onclick = e => { e.preventDefault(); updateHome(); show('home'); };
  topics.forEach(button => button.onclick = () => {
    topic = button.dataset.topic; updateHome();
  });
  function begin(list, mode, correction) {
    if (!list.length) return;
    session = {list, mode, correction, index: 0, answers: {}, graded: {}, reviewResults: false};
    previous = {ids: list.map(q => q.id), mode, correction}; show('quiz'); render();
  }
  function start() {
    let list = examList();
    if ($('random').checked) list = shuffled(list);
    if ($('count').value !== 'all') list = list.slice(0, Number($('count').value));
    begin(list, 'exam', $('correction').value);
  }
  function grade(q, selected) {
    if (session.graded[q.id] || selected === undefined) return;
    state.seen[q.id] = true;
    if (validAnswer(q)) {
      const correct = accepts(q, selected);
      const stats = state.history[q.id] ||= {correct:0,wrong:0};
      stats[correct ? 'correct' : 'wrong']++;
      if (correct) { state.correct++; delete state.errors[q.id]; }
      else { state.wrong++; state.errors[q.id] = true; }
    }
    session.graded[q.id] = true; save();
  }
  function render() {
    const q = session.list[session.index], selected = session.answers[q.id];
    const revealed = selected !== undefined && (session.reviewResults || session.correction === 'immediate');
    $('quiz-kind').textContent = session.reviewResults ? 'Revisión de respuestas' : session.mode === 'review' ? 'Repaso de errores' : 'Modo examen';
    $('position').textContent = `Pregunta ${session.index + 1} de ${session.list.length}`;
    $('progress-text').textContent = `${Math.round((session.index + 1) / session.list.length * 100)} %`;
    $('progress-fill').style.width = `${(session.index + 1) / session.list.length * 100}%`;
    $('side-progress').textContent = `${Object.keys(session.answers).length} de ${session.list.length} respondidas`;
    $('question-source').textContent = (q.updated ? 'Adaptada de ' : '') + q.source + (q.page ? ` · PÁGINA ${q.page}` : '');
    $('question-text').textContent = q.question;
    $('explanation').replaceChildren();
    $('feedback').textContent = '';
    const options = $('options'); options.replaceChildren();
    q.options.forEach((option, i) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'option';
      if (selected === i) button.classList.add('selected');
      if (revealed && validAnswer(q)) { if (accepts(q, i)) button.classList.add('correct'); else if (i === selected) button.classList.add('incorrect'); }
      const letter = document.createElement('span'); letter.className = 'option-letter'; letter.textContent = (typeof option === 'object' && option.label) || String.fromCharCode(65 + i);
      const text = document.createElement('span'); text.textContent = optText(option); button.append(letter, text);
      button.disabled = session.reviewResults || (session.correction === 'immediate' && selected !== undefined);
      button.addEventListener('click', () => { session.answers[q.id] = i; state.seen[q.id] = true; save(); if (session.correction === 'immediate') grade(q, i); render(); }); options.append(button);
    });
    const feedback = $('feedback'); feedback.hidden = !revealed && !(session.reviewResults && selected === undefined); feedback.className = 'feedback';
    if (revealed) {
      if (!validAnswer(q)) {
        feedback.classList.add('pending');
        feedback.textContent = q.topic ? 'Sin nota. Abre la explicación para consultar el motivo y la fuente.' : q.reviewReason || 'Pendiente de revisión. No afecta a tu nota.';
      }
      else if (q.acceptedAnswers) feedback.textContent = (accepts(q, selected) ? 'Respuesta correcta.' : 'Respuesta incorrecta.') + ' Se admiten tanto la C como la D.';
      else if (accepts(q, selected)) feedback.textContent = 'Respuesta correcta.';
      else { feedback.textContent = 'Respuesta incorrecta. La opción correcta aparece indicada arriba.'; feedback.classList.add('wrong'); }
    }
    if (revealed && !q.updated && validAnswer(q) && Object.hasOwn(revisions[q.id] || {},'answer')) feedback.textContent += ' Clave revisada. Consulta la fuente en la explicación.';
    if (session.reviewResults && selected === undefined) feedback.textContent = 'Pregunta sin responder. La solución permanece oculta.';
    $('explanation').hidden = true; $('explain').hidden = !revealed;
    $('next').disabled = !session.reviewResults && selected === undefined;
    $('next').textContent = session.index === session.list.length - 1 ? 'Finalizar' : 'Siguiente';
    $('finish-early').hidden = session.reviewResults;
  }
  function finish() {
    if (session.reviewResults) { show('results'); return; }
    for (const q of session.list) if (Object.hasOwn(session.answers, q.id)) grade(q, session.answers[q.id]);
    let correct = 0, wrong = 0, pending = 0;
    for (const q of session.list) { const a = session.answers[q.id]; if (a === undefined || !validAnswer(q)) pending++; else if (accepts(q, a)) correct++; else wrong++; }
    $('result-correct').textContent = correct; $('result-wrong').textContent = wrong; $('result-pending').textContent = pending;
    const scored = correct + wrong; $('result-summary').textContent = scored ? `Has acertado ${correct} de ${scored} preguntas corregibles. Nota: ${(correct / scored * 10).toFixed(1).replace('.', ',')} / 10.` : 'No hay respuestas corregibles en este test.';
    $('result-note').textContent = partial === 'second' ? 'Las preguntas sin responder no cuentan para la nota.' : 'Las preguntas sin responder o pendientes de revisión no cuentan para la nota.';
    show('results'); updateHome();
  }
  $('source').addEventListener('change', updateHome); $('pool').addEventListener('change', changeBank); $('unseen').addEventListener('change', updateHome); $('start').addEventListener('click', start);
  $('start-review').addEventListener('click', () => begin(shuffled(reviewList()), 'review', $('correction').value));
  $('next').addEventListener('click', () => { if (session.index < session.list.length - 1) { session.index++; render(); } else finish(); });
  $('finish-early').addEventListener('click', finish);
  $('quit').addEventListener('click', () => { if (session.reviewResults || confirm('¿Quieres salir? Las respuestas ya corregidas se conservarán.')) { updateHome(); show('home'); } });
  $('explain').addEventListener('click', () => { const q = session.list[session.index]; if (session.answers[q.id] === undefined || (!session.reviewResults && session.correction !== 'immediate')) return;
    const el = $('explanation'); el.hidden = false; const e = q.explanation; el.textContent = e && e.text && e.citation ? `${e.text}\n\nFuente: ${e.citation}` : 'No hay una explicación verificada en los apuntes para esta pregunta.'; });
  $('repeat').addEventListener('click', () => begin(previous.ids.map(id => byId.get(id)).filter(Boolean), previous.mode, previous.correction));
  $('result-review').addEventListener('click', () => { session.reviewResults = true; session.index = 0; show('quiz'); render(); });
  $('home-button').addEventListener('click', () => { updateHome(); show('home'); });
  $('reset').addEventListener('click', () => { if (confirm('¿Restablecer todas las estadísticas y la lista de errores? Esta acción no se puede deshacer.')) { state = {correct: 0, wrong: 0, seen: {}, errors: {}, history:{}, revision2026:true, legacy:{correct:0,wrong:0}}; legacy.correct = legacy.wrong = 0; save(); updateHome(); } });
  navigate();
})();
