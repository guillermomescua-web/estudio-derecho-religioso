(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const raw = window.QUESTION_DATA;
  const questions = (Array.isArray(raw) ? raw : raw && Array.isArray(raw.questions) ? raw.questions : []).map((q, i) => ({...q, id: String(q.id ?? i), source: String(q.source ?? 'Documento'), options: Array.isArray(q.options) ? q.options : []})).filter(q => q.question && q.options.length > 1 && !q.incomplete && q.partial !== 'excluded');
  const byId = new Map(questions.map(q => [q.id, q]));
  const key = 'religioso-study-v1';
  let state = {correct: 0, wrong: 0, seen: {}, errors: {}};
  try { const saved = JSON.parse(localStorage.getItem(key)); if (saved && typeof saved === 'object') state = {...state, ...saved, seen: saved.seen || {}, errors: saved.errors || {}}; } catch (_) {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) { $('data-error').hidden = false; $('data-error').textContent = 'No se ha podido guardar el progreso en este navegador.'; } };
  const validAnswer = q => !q.review && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length;
  const optText = o => typeof o === 'string' ? o : String(o.text ?? '');
  const sourceSelect = $('source');
  [...new Set(questions.map(q => q.source))].forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = s; sourceSelect.append(o); });
  if (!questions.length) { $('data-error').hidden = false; $('data-error').textContent = 'No se han podido cargar las preguntas. Comprueba que el archivo data/questions.js esté junto a la web.'; }
  let session = null;
  let previous = null;
  const shuffled = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function show(id) { ['home', 'quiz', 'results'].forEach(x => $(x).hidden = x !== id); window.scrollTo(0, 0); }
  function updateHome() {
    const errors = Object.keys(state.errors).filter(id => byId.has(id) && byId.get(id).partial === $('partial').value && (sourceSelect.value === 'all' || byId.get(id).source === sourceSelect.value));
    $('stat-answered').textContent = Object.keys(state.seen).filter(id => byId.has(id)).length;
    $('stat-correct').textContent = state.correct; $('stat-wrong').textContent = state.wrong;
    const total = state.correct + state.wrong; $('stat-rate').textContent = total ? `${Math.round(state.correct / total * 100)} %` : '—';
    $('stat-pending').textContent = Math.max(0, questions.length - Object.keys(state.seen).filter(id => byId.has(id)).length);
    $('error-count').textContent = errors.length; $('start-review').disabled = !errors.length;
    const inScope = q => q.partial === $('partial').value && (sourceSelect.value === 'all' || q.source === sourceSelect.value) && (!$('unseen').checked || !state.seen[q.id]);
    const available = questions.filter(inScope).length;
    $('availability').textContent = `${available} preguntas disponibles · ${questions.filter(q => inScope(q) && !validAnswer(q)).length} pendientes de revisión de respuesta`;
    $('start').disabled = !available;
  }
  function begin(list, mode, correction) {
    if (!list.length) return;
    session = {list, mode, correction, index: 0, answers: {}, graded: {}, reviewResults: false};
    previous = {ids: list.map(q => q.id), mode, correction}; show('quiz'); render();
  }
  function start() {
    let list = questions.filter(q => q.partial === $('partial').value && (sourceSelect.value === 'all' || q.source === sourceSelect.value) && (!$('unseen').checked || !state.seen[q.id]));
    if ($('random').checked) list = shuffled(list);
    if ($('count').value !== 'all') list = list.slice(0, Number($('count').value));
    begin(list, 'exam', $('correction').value);
  }
  function grade(q, selected) {
    if (session.graded[q.id] || selected === undefined) return;
    state.seen[q.id] = true;
    if (validAnswer(q)) {
      const correct = selected === q.answer;
      if (correct) { state.correct++; if (session.mode === 'review') delete state.errors[q.id]; }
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
    $('question-source').textContent = q.source + (q.page ? ` · PÁGINA ${q.page}` : '');
    $('question-text').textContent = q.question;
    const options = $('options'); options.replaceChildren();
    q.options.forEach((option, i) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'option';
      if (selected === i) button.classList.add('selected');
      if (revealed && validAnswer(q)) { if (i === q.answer) button.classList.add('correct'); else if (i === selected) button.classList.add('incorrect'); }
      const letter = document.createElement('span'); letter.className = 'option-letter'; letter.textContent = (typeof option === 'object' && option.label) || String.fromCharCode(65 + i);
      const text = document.createElement('span'); text.textContent = optText(option); button.append(letter, text);
      button.disabled = session.reviewResults || (session.correction === 'immediate' && selected !== undefined);
      button.addEventListener('click', () => { session.answers[q.id] = i; state.seen[q.id] = true; save(); if (session.correction === 'immediate') grade(q, i); render(); }); options.append(button);
    });
    const feedback = $('feedback'); feedback.hidden = !revealed && !(session.reviewResults && selected === undefined); feedback.className = 'feedback';
    if (revealed) {
      if (!validAnswer(q)) feedback.textContent = q.reviewReason ? `Respuesta pendiente de revisión: ${q.reviewReason}` : 'Respuesta pendiente de revisión: la marca del documento no permite corregirla con seguridad.';
      else if (selected === q.answer) feedback.textContent = 'Respuesta correcta.';
      else { feedback.textContent = 'Respuesta incorrecta. La opción correcta aparece indicada arriba.'; feedback.classList.add('wrong'); }
    }
    if (session.reviewResults && selected === undefined) feedback.textContent = 'Pregunta sin responder. La solución permanece oculta.';
    $('explanation').hidden = true; $('explain').hidden = !revealed;
    $('next').disabled = !session.reviewResults && selected === undefined;
    $('next').innerHTML = session.index === session.list.length - 1 ? 'Finalizar <span>→</span>' : 'Siguiente <span>→</span>';
    $('finish-early').hidden = session.reviewResults;
  }
  function finish() {
    if (session.reviewResults) { show('results'); return; }
    for (const q of session.list) if (Object.hasOwn(session.answers, q.id)) grade(q, session.answers[q.id]);
    let correct = 0, wrong = 0, pending = 0;
    for (const q of session.list) { const a = session.answers[q.id]; if (a === undefined || !validAnswer(q)) pending++; else if (a === q.answer) correct++; else wrong++; }
    $('result-correct').textContent = correct; $('result-wrong').textContent = wrong; $('result-pending').textContent = pending;
    const scored = correct + wrong; $('result-summary').textContent = scored ? `Has acertado ${correct} de ${scored} preguntas corregibles. Nota: ${(correct / scored * 10).toFixed(1).replace('.', ',')} / 10.` : 'No hay respuestas corregibles en este test.';
    $('result-note').textContent = 'Las preguntas sin responder o pendientes de revisión no cuentan para la nota.';
    show('results'); updateHome();
  }
  $('source').addEventListener('change', updateHome); $('partial').addEventListener('change', updateHome); $('unseen').addEventListener('change', updateHome); $('start').addEventListener('click', start);
  $('start-review').addEventListener('click', () => begin(shuffled(Object.keys(state.errors).map(id => byId.get(id)).filter(q => q && q.partial === $('partial').value && (sourceSelect.value === 'all' || q.source === sourceSelect.value))), 'review', $('correction').value));
  $('next').addEventListener('click', () => { if (session.index < session.list.length - 1) { session.index++; render(); } else finish(); });
  $('finish-early').addEventListener('click', finish);
  $('quit').addEventListener('click', () => { if (session.reviewResults || confirm('¿Quieres salir? Las respuestas ya corregidas se conservarán.')) { updateHome(); show('home'); } });
  $('explain').addEventListener('click', () => { const q = session.list[session.index]; const el = $('explanation'); el.hidden = false; const e = q.explanation; el.textContent = e && e.text && e.citation ? `${e.text}\n\nFuente: ${e.citation}` : 'No hay una explicación verificada en los apuntes para esta pregunta.'; });
  $('repeat').addEventListener('click', () => begin(previous.ids.map(id => byId.get(id)).filter(Boolean), previous.mode, previous.correction));
  $('result-review').addEventListener('click', () => { session.reviewResults = true; session.index = 0; show('quiz'); render(); });
  $('home-button').addEventListener('click', () => { updateHome(); show('home'); });
  $('reset').addEventListener('click', () => { if (confirm('¿Restablecer todas las estadísticas y la lista de errores? Esta acción no se puede deshacer.')) { state = {correct: 0, wrong: 0, seen: {}, errors: {}}; save(); updateHome(); } });
  updateHome();
})();
