// ==========================================================
// APP — Tech Quality Engineering Course
// Vanilla JS SPA: hash routing + full re-render per state change
// ==========================================================
(function(){
"use strict";

const ALL_MODULES = MODULES_PART1.concat(MODULES_PART2);
const PASS_PCT = 70;

// ---------------- In-memory state (no localStorage per platform rules) ----------------
const state = {
  progress: {}, // moduleId -> {attempted, score, total, passed, perQuestion:[{correct,selected}]}
  quiz: null,   // {moduleId, current, selected:{}, checked:{}, correct:{}}
  final: {      // final assessment session
    current: 0,
    selected: {}, // index -> value
    flagged: {},
    submitted: false,
    results: null
  }
};
ALL_MODULES.forEach(m=>{ state.progress[m.id] = { attempted:false, score:0, total:m.quiz.length, passed:false, perQuestion:null }; });

// ---------------- Helpers ----------------
function $(sel, ctx){ return (ctx||document).querySelector(sel); }
function $all(sel, ctx){ return Array.from((ctx||document).querySelectorAll(sel)); }
function moduleById(id){ return ALL_MODULES.find(m=>m.id===id); }
function moduleIndex(id){ return ALL_MODULES.findIndex(m=>m.id===id); }

function iconCheck(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'; }
function iconX(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'; }
function iconFlag(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>'; }
function iconMenu(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>'; }
function iconArrow(dir){ dir = dir||'right'; const d = dir==='right' ? 'M5 12h14M13 6l6 6-6 6' : 'M19 12H5M11 18l-6-6 6-6'; return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="'+d+'"></path></svg>'; }

function ringMarkup(pct, opts){
  opts = opts || {};
  const size = opts.size || 44, stroke = opts.stroke || 4;
  const showLabel = opts.label !== false;
  const failClass = opts.fail ? 'fail' : '';
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.max(0,Math.min(100,pct)) / 100);
  return '<span class="ring" style="width:'+size+'px;height:'+size+'px;">'
    + '<svg width="'+size+'" height="'+size+'">'
    + '<circle class="ring-track" cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" stroke-width="'+stroke+'"></circle>'
    + '<circle class="ring-fill '+failClass+'" cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" stroke-width="'+stroke+'" stroke-dasharray="'+c+'" stroke-dashoffset="'+offset+'"></circle>'
    + '</svg>'
    + (showLabel ? '<span class="ring-label" style="font-size:'+Math.round(size*0.27)+'px">'+Math.round(pct)+'%</span>' : '')
    + '</span>';
}

function overallPct(){
  const scored = ALL_MODULES.map(m=>{
    const p = state.progress[m.id];
    return p.attempted ? (p.score / p.total * 100) : 0;
  });
  return scored.reduce((a,b)=>a+b,0) / ALL_MODULES.length;
}

function letters(){ return ['A','B','C','D','E','F','G']; }

// ---------------- Router ----------------
function parseHash(){
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  if(parts.length === 0) return { view:'home' };
  if(parts[0] === 'module') return { view:'module', id:parts[1] };
  if(parts[0] === 'quiz') return { view:'quiz', id:parts[1] };
  if(parts[0] === 'quiz-results') return { view:'quiz-results', id:parts[1] };
  if(parts[0] === 'final') return { view:'final' };
  if(parts[0] === 'final-results') return { view:'final-results' };
  return { view:'home' };
}
function go(hash){ location.hash = hash; }

window.addEventListener('hashchange', function(){ render(); window.scrollTo({top:0, behavior:'auto'}); closeMobileSidebar(); });

// ---------------- Mobile sidebar ----------------
function closeMobileSidebar(){
  const sb = $('.sidebar'); const scrim = $('.sidebar-scrim');
  if(sb) sb.classList.remove('open');
  if(scrim) scrim.classList.remove('open');
}
function toggleMobileSidebar(){
  const sb = $('.sidebar'); const scrim = $('.sidebar-scrim');
  if(sb) sb.classList.toggle('open');
  if(scrim) scrim.classList.toggle('open');
}

// ---------------- Root render ----------------
function render(){
  const root = $('#app');
  const route = parseHash();
  root.innerHTML = shellMarkup(route);
  attachShellEvents(route);
  const contentEl = $('#content');
  contentEl.innerHTML = viewMarkup(route);
  contentEl.classList.add('view-enter');
  attachViewEvents(route);
}

function shellMarkup(route){
  return ''
  + '<button class="menu-toggle" id="menuToggle">'+iconMenu()+'</button>'
  + '<div class="sidebar-scrim" id="scrim"></div>'
  + '<aside class="sidebar" id="sidebar">'
    + '<div class="sidebar-brand">'
      + '<div class="brand-mark"><span class="stamp">QE</span> Quality&nbsp;Engineering&nbsp;Path</div>'
      + '<div class="brand-sub">FUNCTIONAL &amp; AGILE TESTING</div>'
    + '</div>'
    + '<div class="sidebar-overall">'
      + '<div class="overall-label">Course Progress</div>'
      + '<div class="overall-bar-track"><div class="overall-bar-fill" style="width:'+overallPct()+'%"></div></div>'
      + '<div class="overall-pct">'+Math.round(overallPct())+'% mastered across 6 modules</div>'
    + '</div>'
    + '<nav class="sidebar-nav">'
      + '<div class="nav-group-label">Modules</div>'
      + ALL_MODULES.map(m=>sidebarItem(m, route)).join('')
      + '<div class="nav-final">'
        + sidebarFinalItem(route)
      + '</div>'
    + '</nav>'
    + '<div class="sidebar-foot">6 modules · 60 lesson-quiz items · 60-item final assessment</div>'
  + '</aside>'
  + '<main class="main"><div class="content" id="content"></div></main>';
}

function sidebarItem(m, route){
  const p = state.progress[m.id];
  const active = (route.view==='module' || route.view==='quiz' || route.view==='quiz-results') && route.id===m.id;
  const pct = p.attempted ? (p.score/p.total*100) : 0;
  const right = p.passed
    ? '<span class="nav-check">'+iconCheck()+'</span>'
    : '<span class="nav-ring">'+ringMarkup(pct,{size:24,stroke:3,label:false})+'</span>';
  return '<button class="nav-item '+(active?'active':'')+'" data-goto="#/module/'+m.id+'">'
    + right
    + '<span class="nav-item-text"><div class="nav-item-title">'+m.title+'</div><div class="nav-code">'+m.code+'</div></span>'
  + '</button>';
}

function sidebarFinalItem(route){
  const active = route.view==='final' || route.view==='final-results';
  const done = state.final.submitted;
  const target = done ? '#/final-results' : '#/final';
  const icon = done ? '<span class="nav-ring">'+ringMarkup(state.final.results.pct,{size:24,stroke:3,label:false,fail:state.final.results.pct<PASS_PCT})+'</span>' : '<span class="nav-ring">'+ringMarkup(0,{size:24,stroke:3,label:false})+'</span>';
  return '<button class="nav-item '+(active?'active':'')+'" data-goto="'+target+'">'
    + icon
    + '<span class="nav-item-text"><div class="nav-item-title">Final Assessment</div><div class="nav-code">60 items · pass '+PASS_PCT+'%</div></span>'
  + '</button>';
}

function attachShellEvents(){
  const mt = $('#menuToggle'); if(mt) mt.addEventListener('click', toggleMobileSidebar);
  const scrim = $('#scrim'); if(scrim) scrim.addEventListener('click', closeMobileSidebar);
  $all('[data-goto]').forEach(function(elm){
    elm.addEventListener('click', function(){ go(elm.getAttribute('data-goto')); });
  });
}

// ---------------- View dispatch ----------------
function viewMarkup(route){
  if(route.view==='module') return moduleView(route.id);
  if(route.view==='quiz') return quizView(route.id);
  if(route.view==='quiz-results') return quizResultsView(route.id);
  if(route.view==='final') return finalView();
  if(route.view==='final-results') return finalResultsView();
  return homeView();
}
function attachViewEvents(route){
  if(route.view==='home') return attachHomeEvents();
  if(route.view==='module') return attachModuleEvents(route.id);
  if(route.view==='quiz') return attachQuizEvents(route.id);
  if(route.view==='quiz-results') return attachQuizResultsEvents(route.id);
  if(route.view==='final') return attachFinalEvents();
  if(route.view==='final-results') return attachFinalResultsEvents();
}

// ================= HOME =================
function homeView(){
  const attemptedCount = ALL_MODULES.filter(m=>state.progress[m.id].attempted).length;
  const passedCount = ALL_MODULES.filter(m=>state.progress[m.id].passed).length;
  return ''
  + '<section class="hero">'
    + '<div class="hero-eyebrow"><span class="dot"></span> TECH QUALITY ENGINEERING · SKILL TRACK</div>'
    + '<h1>Functional &amp; Agile Testing, taught the way the assessment actually asks it.</h1>'
    + '<p class="lede">Six modules covering everything from black-box test design to Agile metrics, each ending in a 10-question quiz. Finish with a 60-item final assessment styled like a real proctored exam.</p>'
    + '<div class="hero-cta-row">'
      + '<button class="btn btn-primary" data-goto="#/module/'+ALL_MODULES[0].id+'">Start Module 1 '+iconArrow('right')+'</button>'
      + '<button class="btn btn-ghost" data-goto="#/final">Go to Final Assessment</button>'
    + '</div>'
    + '<div class="hero-stats">'
      + '<div class="hero-stat"><div class="num">6</div><div class="lbl">Modules</div></div>'
      + '<div class="hero-stat"><div class="num">120</div><div class="lbl">Practice &amp; exam questions</div></div>'
      + '<div class="hero-stat"><div class="num">'+attemptedCount+'/6</div><div class="lbl">Modules attempted</div></div>'
      + '<div class="hero-stat"><div class="num">'+passedCount+'/6</div><div class="lbl">Modules passed</div></div>'
    + '</div>'
  + '</section>'

  + '<div class="section-head"><h2>About this course</h2></div>'
  + '<div class="info-cols">'
    + '<div class="info-card"><h3>Topics covered</h3><ul><li>Functional Testing — fundamentals, design techniques, execution, defect management, and automation</li><li>Agile Testing — methodologies, whole-team practices, quadrants, and metrics/reporting</li></ul></div>'
    + '<div class="info-card"><h3>Categories mapped in this course</h3><ul>'
      + '<li>Basic, Development, Programming and Configuration knowledge</li>'
      + '<li>Design, Architecture, Framework and Business Process knowledge</li>'
      + '<li>Solutioning, Deployment and Implementation knowledge</li>'
      + '<li>Tools Assets, Functional and Domain knowledge</li>'
      + '<li>Latest Technology and Industry trends</li>'
    + '</ul></div>'
  + '</div>'

  + '<div class="section-head"><h2>Modules</h2><span class="hint">Tap any card to begin</span></div>'
  + '<div class="module-grid">'
    + ALL_MODULES.map(moduleCard).join('')
  + '</div>'

  + '<div class="final-cta">'
    + '<div><h3>Ready for the Final Assessment?</h3><p>60 questions pulled across all six modules — true/false, multiple choice, and select-all-that-apply — with a question navigator just like the real thing. Pass mark: '+PASS_PCT+'%.</p></div>'
    + '<button class="btn btn-primary" data-goto="#/final">Open Final Assessment '+iconArrow('right')+'</button>'
  + '</div>';
}

function moduleCard(m){
  const p = state.progress[m.id];
  const pct = p.attempted ? (p.score/p.total*100) : 0;
  return '<div class="m-card" data-goto="#/module/'+m.id+'">'
    + '<div class="m-card-top">'
      + '<div><span class="m-code">'+m.code+'</span></div>'
      + ringMarkup(pct, {size:40, stroke:4, fail: p.attempted && !p.passed})
    + '</div>'
    + '<div><h3>'+m.title+'</h3><p class="m-desc">'+m.summary+'</p></div>'
    + '<div class="m-card-foot"><span class="m-meta">'+m.category.split(',')[0]+'</span><span class="m-meta">'+m.minutes+' min · '+m.quiz.length+' Qs</span></div>'
  + '</div>';
}

function attachHomeEvents(){
  $all('[data-goto]').forEach(function(elm){ elm.addEventListener('click', function(){ go(elm.getAttribute('data-goto')); }); });
}

// ================= MODULE (LESSON) =================
function moduleView(id){
  const m = moduleById(id);
  if(!m) return '<p>Module not found.</p>';
  const idx = moduleIndex(id);
  const prev = ALL_MODULES[idx-1], next = ALL_MODULES[idx+1];
  const p = state.progress[id];
  return ''
  + crumb([['Course','#/home'],[m.code, null]])
  + '<div class="m-header">'
    + '<div class="m-header-top"><span class="cat-tag">'+m.category+'</span></div>'
    + '<h1>'+m.title+'</h1>'
    + '<p class="m-summary">'+m.summary+'</p>'
    + '<div class="m-header-meta">'
      + '<div class="mh-stat">Est. reading: <b>'+m.minutes+' min</b></div>'
      + '<div class="mh-stat">Quiz: <b>'+m.quiz.length+' questions</b></div>'
      + '<div class="mh-stat">Status: <b>'+(p.attempted ? (p.passed?'Passed · '+p.score+'/'+p.total : 'Attempted · '+p.score+'/'+p.total) : 'Not started')+'</b></div>'
    + '</div>'
  + '</div>'

  + '<div class="lesson">'
    + m.sections.map(sectionMarkup).join('')
  + '</div>'

  + '<div class="m-footer-cta">'
    + '<div><h4>Take the '+m.code+' Quiz</h4><p>10 questions · true/false, multiple choice &amp; select-all-that-apply</p></div>'
    + '<button class="btn btn-primary" data-goto="#/quiz/'+m.id+'">Start Quiz '+iconArrow('right')+'</button>'
  + '</div>'

  + '<div class="prevnext">'
    + (prev ? '<button class="btn btn-outline" data-goto="#/module/'+prev.id+'">'+iconArrow('left')+' '+prev.code+'</button>' : '<span></span>')
    + (next ? '<button class="btn btn-outline" data-goto="#/module/'+next.id+'">'+next.code+' '+iconArrow('right')+'</button>' : '<button class="btn btn-outline" data-goto="#/final">Final Assessment '+iconArrow('right')+'</button>')
  + '</div>';
}

function sectionMarkup(s){
  let html = '<div class="lesson-section"><h3>'+s.heading+'</h3>';
  (s.paragraphs||[]).forEach(p=>{ html += '<p>'+p+'</p>'; });
  if(s.formula) html += '<div class="formula-box">'+s.formula+'</div>';
  (s.paragraphs2||[]).forEach(p=>{ html += '<p>'+p+'</p>'; });
  if(s.bullets && s.bullets.length){ html += '<ul>'+s.bullets.map(b=>'<li>'+b+'</li>').join('')+'</ul>'; }
  html += '</div>';
  return html;
}

function crumb(items){
  return '<div class="crumb">'+items.map(function(it,i){
    const isLast = i===items.length-1;
    const label = isLast ? '<span class="current">'+it[0]+'</span>' : '<span data-goto="'+it[1]+'" style="cursor:pointer">'+it[0]+'</span>';
    return label + (isLast ? '' : ' <span class="sep">/</span> ');
  }).join('')+'</div>';
}

function attachModuleEvents(){
  $all('[data-goto]').forEach(function(elm){ elm.addEventListener('click', function(){ go(elm.getAttribute('data-goto')); }); });
}

// ================= MODULE QUIZ =================
function ensureQuizSession(moduleId){
  if(!state.quiz || state.quiz.moduleId !== moduleId){
    state.quiz = { moduleId:moduleId, current:0, selected:{}, checked:{}, correct:{} };
  }
}

function quizView(id){
  const m = moduleById(id);
  if(!m) return '<p>Module not found.</p>';
  ensureQuizSession(id);
  const qs = state.quiz;
  const total = m.quiz.length;
  const i = qs.current;
  const q = m.quiz[i];
  const checked = !!qs.checked[i];
  const isLast = i === total-1;

  const dots = m.quiz.map((_,idx)=>{
    let cls = 'quiz-dot';
    if(idx === i) cls += ' current';
    else if(qs.checked[idx]) cls += qs.correct[idx] ? ' done' : ' wrong';
    return '<span class="'+cls+'"></span>';
  }).join('');

  return ''
  + crumb([['Course','#/home'],[m.title,'#/module/'+m.id],['Quiz', null]])
  + '<div class="quiz-shell">'
    + '<div class="quiz-progress"><div class="quiz-dots">'+dots+'</div><div class="quiz-counter">Q'+(i+1)+' / '+total+'</div></div>'
    + questionTicket(q, i, qs, checked, m.code)
    + '<div class="ticket-actions" style="padding:0;margin-top:4px;">'
      + '<button class="btn btn-outline btn-sm" data-goto="#/module/'+m.id+'">Exit to lesson</button>'
      + '<div style="display:flex; gap:10px;">'
        + (!checked ? '<button class="btn btn-primary" id="checkBtn" disabled>Check Answer</button>' : '<button class="btn btn-primary" id="nextBtn">'+(isLast?'View Results':'Next Question')+' '+iconArrow('right')+'</button>')
      + '</div>'
    + '</div>'
  + '</div>';
}

function questionTicket(q, i, session, checked, code){
  const typeLabel = q.type==='tf' ? 'True / False' : (q.type==='msq' ? 'Select All That Apply' : 'Multiple Choice');
  const typeClass = q.type;
  const sel = session.selected[i];
  const isMulti = q.type==='msq';

  const optsHtml = q.options.map(function(opt, oi){
    let cls = 'opt' + (isMulti ? ' msq-shape' : '');
    const selectedNow = isMulti ? (Array.isArray(sel) && sel.indexOf(oi)!==-1) : (sel===oi);
    if(selectedNow && !checked) cls += ' selected';
    let missedNow = false;
    if(checked){
      const isAnswer = isMulti ? q.answer.indexOf(oi)!==-1 : q.answer===oi;
      if(isAnswer && selectedNow) cls += ' correct';
      else if(isAnswer && !selectedNow){ cls += ' correct missed'; missedNow = true; }
      else if(!isAnswer && selectedNow) cls += ' incorrect';
    }
    const mark = checked
      ? ( (isMulti ? q.answer.indexOf(oi)!==-1 : q.answer===oi) ? iconCheck() : (selectedNow ? iconX() : '') )
      : (selectedNow ? (isMulti?iconCheck():'') : '');
    return '<div class="'+cls+'" data-opt="'+oi+'">'
      + '<span class="opt-mark">'+mark+'</span>'
      + '<span class="opt-text"><b style="font-family:var(--font-mono); font-size:11.5px; color:var(--muted-2); margin-right:6px;">'+letters()[oi]+'</b>'+opt+'</span>'
    + '</div>';
  }).join('');

  const correctNow = session.correct[i];
  const feedback = checked ? (
    '<div class="feedback '+(correctNow?'pass':'fail')+'">'
      + '<div class="feedback-icon">'+(correctNow?iconCheck():iconX())+'</div>'
      + '<div><div class="feedback-title">'+(correctNow?'PASSED — Correct':'FAILED — Not quite')+'</div><div class="feedback-text">'+q.explanation+'</div></div>'
    + '</div>'
  ) : '';

  return '<div class="ticket">'
    + '<div class="ticket-head"><span class="ticket-id">'+code+'-Q'+(i+1)+'</span><span class="ticket-type '+typeClass+'">'+typeLabel+'</span></div>'
    + '<div class="ticket-body">'
      + '<p class="ticket-q">'+q.question+'</p>'
      + (isMulti ? '<div class="ticket-hint">Select every option that applies, then check your answer.</div>' : '')
      + optsHtml
    + '</div>'
    + feedback
  + '</div>';
}

function attachQuizEvents(id){
  const m = moduleById(id);
  const qs = state.quiz;
  const i = qs.current;
  const q = m.quiz[i];
  const checked = !!qs.checked[i];

  $all('[data-goto]').forEach(function(elm){ elm.addEventListener('click', function(){ go(elm.getAttribute('data-goto')); }); });

  if(!checked){
    $all('.opt').forEach(function(optEl){
      optEl.addEventListener('click', function(){
        const oi = parseInt(optEl.getAttribute('data-opt'),10);
        if(q.type==='msq'){
          let cur = Array.isArray(qs.selected[i]) ? qs.selected[i].slice() : [];
          const pos = cur.indexOf(oi);
          if(pos===-1) cur.push(oi); else cur.splice(pos,1);
          qs.selected[i] = cur;
        } else {
          qs.selected[i] = oi;
        }
        renderQuizPartial(id);
      });
    });
    const checkBtn = $('#checkBtn');
    updateCheckBtnState(id);
    if(checkBtn){
      checkBtn.addEventListener('click', function(){
        const sel = qs.selected[i];
        let isCorrect;
        if(q.type==='msq'){
          const a = (q.answer||[]).slice().sort();
          const s = (sel||[]).slice().sort();
          isCorrect = a.length===s.length && a.every((v,idx)=>v===s[idx]);
        } else {
          isCorrect = sel===q.answer;
        }
        qs.checked[i] = true;
        qs.correct[i] = isCorrect;
        renderQuizPartial(id);
      });
    }
  } else {
    const nextBtn = $('#nextBtn');
    if(nextBtn){
      nextBtn.addEventListener('click', function(){
        if(i < m.quiz.length-1){
          qs.current = i+1;
          renderQuizPartial(id);
        } else {
          finalizeModuleQuiz(id);
          go('#/quiz-results/'+id);
        }
      });
    }
  }
}

function updateCheckBtnState(id){
  const m = moduleById(id);
  const qs = state.quiz;
  const i = qs.current;
  const q = m.quiz[i];
  const sel = qs.selected[i];
  const has = q.type==='msq' ? (Array.isArray(sel) && sel.length>0) : (typeof sel === 'number');
  const btn = $('#checkBtn');
  if(btn) btn.disabled = !has;
}

function renderQuizPartial(id){
  const contentEl = $('#content');
  contentEl.innerHTML = quizView(id);
  attachQuizEvents(id);
}

function finalizeModuleQuiz(id){
  const m = moduleById(id);
  const qs = state.quiz;
  let score = 0;
  const perQuestion = m.quiz.map(function(q, i){
    const correct = !!qs.correct[i];
    if(correct) score++;
    return { selected: qs.selected[i], correct: correct };
  });
  const total = m.quiz.length;
  const passed = (score/total*100) >= PASS_PCT;
  const prevBest = state.progress[id].score || 0;
  state.progress[id] = {
    attempted: true,
    score: Math.max(score, state.progress[id].attempted ? prevBest : 0),
    lastScore: score,
    total: total,
    passed: state.progress[id].passed || passed,
    perQuestion: perQuestion
  };
  // Always store latest attempt's perQuestion/review + reflect latest score prominently if it's the most recent
  state.progress[id].score = score;
  state.progress[id].passed = passed || state.progress[id].passed;
}

// ================= MODULE QUIZ RESULTS =================
function quizResultsView(id){
  const m = moduleById(id);
  const p = state.progress[id];
  if(!p || !p.attempted) { go('#/module/'+id); return ''; }
  const pct = (p.score/p.total*100);
  const passed = pct >= PASS_PCT;
  const idx = moduleIndex(id);
  const next = ALL_MODULES[idx+1];

  return ''
  + crumb([['Course','#/home'],[m.title,'#/module/'+m.id],['Results', null]])
  + '<div class="results-hero">'
    + '<div class="results-ring-wrap">'+ringMarkup(pct,{size:110,stroke:9,fail:!passed})+'</div>'
    + '<h2>'+(passed ? 'Nice work — you passed' : 'Not quite there yet')+'</h2>'
    + '<p>You scored '+p.score+' out of '+p.total+' on '+m.code+': '+m.title+'.</p>'
    + '<span class="results-badge '+(passed?'pass':'fail')+'">'+(passed?iconCheck():iconX())+' '+(passed?'PASSED':'BELOW '+PASS_PCT+'% PASS MARK')+'</span>'
    + '<div class="results-actions">'
      + '<button class="btn btn-outline" data-goto="#/quiz/'+id+'" id="retakeBtn">Retake Quiz</button>'
      + '<button class="btn btn-outline" data-goto="#/module/'+id+'">Back to Lesson</button>'
      + (next ? '<button class="btn btn-primary" data-goto="#/module/'+next.id+'">Next Module: '+next.code+' '+iconArrow('right')+'</button>' : '<button class="btn btn-primary" data-goto="#/final">Go to Final Assessment '+iconArrow('right')+'</button>')
    + '</div>'
  + '</div>'

  + '<div class="section-head"><h2>Review your answers</h2></div>'
  + '<div class="review-list">'
    + m.quiz.map(function(q,i){ return reviewItem(q, p.perQuestion[i]); }).join('')
  + '</div>';
}

function reviewItem(q, result){
  const correct = result.correct;
  const yourAnswerText = formatAnswer(q, result.selected);
  const correctAnswerText = formatAnswer(q, q.answer);
  return '<div class="review-item '+(correct?'':'wrong')+'">'
    + '<div class="review-top"><span class="review-status '+(correct?'pass':'fail')+'">'+(correct?iconCheck():iconX())+'</span><span class="review-q">'+q.question+'</span></div>'
    + (!correct ? '<div class="review-detail">Your answer: <span class="yr">'+yourAnswerText+'</span></div>' : '')
    + '<div class="review-detail">Correct answer: <span class="cr">'+correctAnswerText+'</span></div>'
    + '<div class="review-explain">'+q.explanation+'</div>'
  + '</div>';
}

function formatAnswer(q, val){
  if(val===undefined || val===null || (Array.isArray(val) && val.length===0)) return '\u2014 no answer selected \u2014';
  if(q.type==='msq'){
    const arr = Array.isArray(val) ? val.slice().sort() : [];
    return arr.map(i=>letters()[i]+'. '+q.options[i]).join('; ');
  }
  return letters()[val]+'. '+q.options[val];
}

function attachQuizResultsEvents(){
  $all('[data-goto]').forEach(function(elm){
    elm.addEventListener('click', function(){
      if(elm.id==='retakeBtn'){ state.quiz = null; }
      go(elm.getAttribute('data-goto'));
    });
  });
}

// ================= FINAL ASSESSMENT =================
function finalView(){
  const f = state.final;
  const total = FINAL_ASSESSMENT.length;
  const i = f.current;
  const q = FINAL_ASSESSMENT[i];
  const answeredCount = Object.keys(f.selected).filter(function(k){
    const v = f.selected[k];
    return Array.isArray(v) ? v.length>0 : (v!==undefined && v!==null);
  }).length;
  const isLast = i === total-1;
  const isFirst = i === 0;
  const flaggedNow = !!f.flagged[i];

  return ''
  + crumb([['Course','#/home'],['Final Assessment', null]])
  + '<div class="exam-topbar">'
    + '<div><div class="et-title">Final Assessment — Functional &amp; Agile Testing</div><div class="et-sub">TQE-FINAL-60 &middot; Sample Certification-Style Exam</div></div>'
    + '<div style="display:flex; align-items:center; gap:12px;">'
      + '<span class="exam-attempted">Attempted: '+answeredCount+' / '+total+'</span>'
      + '<button class="btn btn-coral btn-sm" id="submitBtn">Finish Test</button>'
    + '</div>'
  + '</div>'
  + '<div class="exam-shell">'
    + '<aside class="exam-nav">'
      + '<div class="exam-nav-title">Question Navigator</div>'
      + '<div class="exam-nav-sub">Click any number to jump to that question.</div>'
      + '<div class="exam-grid">'+FINAL_ASSESSMENT.map(function(_,idx){
          const v = f.selected[idx];
          const answered = Array.isArray(v) ? v.length>0 : (v!==undefined && v!==null);
          let cls = 'exam-num';
          if(idx===i) cls += ' current';
          else if(f.flagged[idx]) cls += ' flagged';
          else if(answered) cls += ' answered';
          return '<button class="'+cls+'" data-jump="'+idx+'">'+(idx+1)+'</button>';
        }).join('')+'</div>'
      + '<div class="exam-legend">'
        + '<div class="lg"><span class="sw" style="background:var(--ink)"></span> Current question</div>'
        + '<div class="lg"><span class="sw" style="background:var(--teal-tint); border:1px solid var(--teal)"></span> Answered</div>'
        + '<div class="lg"><span class="sw" style="background:var(--amber-tint); border:1px solid var(--amber)"></span> Flagged for review</div>'
        + '<div class="lg"><span class="sw" style="background:var(--card); border:1px solid var(--line-2)"></span> Not answered</div>'
      + '</div>'
      + '<button class="btn btn-primary btn-block btn-sm" id="submitBtn2">Submit Assessment</button>'
    + '</aside>'
    + '<div style="flex:1; min-width:0;">'
      + finalQuestionTicket(q, i, f)
      + '<div class="ticket-actions" style="padding:0; margin-top:14px;">'
        + '<button class="btn btn-outline btn-sm" id="prevQ" '+(isFirst?'disabled':'')+'>'+iconArrow('left')+' Previous</button>'
        + '<button class="flag-btn '+(flaggedNow?'active':'')+'" id="flagBtn">'+iconFlag()+' '+(flaggedNow?'Flagged':'Revisit Later')+'</button>'
        + '<button class="btn btn-primary btn-sm" id="nextQ">'+(isLast?'Review & Finish':'Next')+' '+iconArrow('right')+'</button>'
      + '</div>'
    + '</div>'
  + '</div>';
}

function finalQuestionTicket(q, i, f){
  const typeLabel = q.type==='tf' ? 'True / False' : (q.type==='msq' ? 'Select All That Apply' : 'Multiple Choice');
  const sel = f.selected[i];
  const isMulti = q.type==='msq';
  const optsHtml = q.options.map(function(opt, oi){
    let cls = 'opt' + (isMulti ? ' msq-shape' : '');
    const selectedNow = isMulti ? (Array.isArray(sel) && sel.indexOf(oi)!==-1) : (sel===oi);
    if(selectedNow) cls += ' selected';
    const mark = selectedNow ? iconCheck() : '';
    return '<div class="'+cls+'" data-opt="'+oi+'"><span class="opt-mark">'+mark+'</span><span class="opt-text"><b style="font-family:var(--font-mono); font-size:11.5px; color:var(--muted-2); margin-right:6px;">'+letters()[oi]+'</b>'+opt+'</span></div>';
  }).join('');
  return '<div class="ticket">'
    + '<div class="ticket-head"><span class="ticket-id">Q-'+(i+1)+' of '+FINAL_ASSESSMENT.length+'</span><span class="ticket-type '+q.type+'">'+typeLabel+'</span></div>'
    + '<div class="ticket-body">'
      + '<p class="ticket-q">'+q.question+'</p>'
      + (isMulti ? '<div class="ticket-hint">Select every option that applies.</div>' : '')
      + optsHtml
    + '</div>'
    + '<div style="height:14px"></div>'
  + '</div>';
}

function attachFinalEvents(){
  const f = state.final;
  const i = f.current;
  const q = FINAL_ASSESSMENT[i];

  $all('[data-goto]').forEach(function(elm){ elm.addEventListener('click', function(){ go(elm.getAttribute('data-goto')); }); });
  $all('[data-jump]').forEach(function(elm){
    elm.addEventListener('click', function(){ f.current = parseInt(elm.getAttribute('data-jump'),10); renderFinalPartial(); });
  });
  $all('.opt').forEach(function(optEl){
    optEl.addEventListener('click', function(){
      const oi = parseInt(optEl.getAttribute('data-opt'),10);
      if(q.type==='msq'){
        let cur = Array.isArray(f.selected[i]) ? f.selected[i].slice() : [];
        const pos = cur.indexOf(oi);
        if(pos===-1) cur.push(oi); else cur.splice(pos,1);
        f.selected[i] = cur;
      } else {
        f.selected[i] = oi;
      }
      renderFinalPartial();
    });
  });
  const prevQ = $('#prevQ'); if(prevQ) prevQ.addEventListener('click', function(){ if(i>0){ f.current=i-1; renderFinalPartial(); } });
  const nextQ = $('#nextQ'); if(nextQ) nextQ.addEventListener('click', function(){ if(i<FINAL_ASSESSMENT.length-1){ f.current=i+1; renderFinalPartial(); } });
  const flagBtn = $('#flagBtn'); if(flagBtn) flagBtn.addEventListener('click', function(){ f.flagged[i] = !f.flagged[i]; renderFinalPartial(); });
  const submitBtn = $('#submitBtn'); if(submitBtn) submitBtn.addEventListener('click', openSubmitModal);
  const submitBtn2 = $('#submitBtn2'); if(submitBtn2) submitBtn2.addEventListener('click', openSubmitModal);
}

function renderFinalPartial(){
  const contentEl = $('#content');
  contentEl.innerHTML = finalView();
  attachFinalEvents();
}

function openSubmitModal(){
  const f = state.final;
  const total = FINAL_ASSESSMENT.length;
  const answered = Object.keys(f.selected).filter(function(k){
    const v = f.selected[k];
    return Array.isArray(v) ? v.length>0 : (v!==undefined && v!==null);
  }).length;
  const unanswered = total - answered;
  const modal = document.createElement('div');
  modal.className = 'modal-scrim';
  modal.innerHTML = '<div class="modal">'
    + '<h3>Submit Final Assessment?</h3>'
    + '<p>You have answered '+answered+' of '+total+' questions.'+(unanswered>0 ? ' '+unanswered+' question(s) will be marked incorrect if left blank.' : ' All questions are answered.')+' This cannot be undone.</p>'
    + '<div class="modal-actions"><button class="btn btn-outline btn-sm" id="cancelSubmit">Keep Reviewing</button><button class="btn btn-coral btn-sm" id="confirmSubmit">Submit Now</button></div>'
  + '</div>';
  document.body.appendChild(modal);
  $('#cancelSubmit', modal).addEventListener('click', function(){ modal.remove(); });
  modal.addEventListener('click', function(e){ if(e.target===modal) modal.remove(); });
  $('#confirmSubmit', modal).addEventListener('click', function(){ modal.remove(); submitFinal(); });
}

function submitFinal(){
  const f = state.final;
  const byModule = {};
  ALL_MODULES.forEach(function(m){ byModule[m.id] = { correct:0, total:0, title:m.title, code:m.code }; });
  let correct = 0;
  const perQuestion = FINAL_ASSESSMENT.map(function(q, idx){
    const sel = f.selected[idx];
    let isCorrect;
    if(q.type==='msq'){
      const a = (q.answer||[]).slice().sort();
      const s = Array.isArray(sel) ? sel.slice().sort() : [];
      isCorrect = a.length===s.length && a.every((v,k)=>v===s[k]);
    } else {
      isCorrect = sel===q.answer;
    }
    byModule[q.module].total++;
    if(isCorrect){ correct++; byModule[q.module].correct++; }
    return { selected: sel, correct: isCorrect };
  });
  const pct = (correct / FINAL_ASSESSMENT.length) * 100;
  f.submitted = true;
  f.results = { correct: correct, total: FINAL_ASSESSMENT.length, pct: pct, byModule: byModule, perQuestion: perQuestion };
  go('#/final-results');
}

// ================= FINAL ASSESSMENT RESULTS =================
function finalResultsView(){
  const f = state.final;
  if(!f.submitted){ go('#/final'); return ''; }
  const r = f.results;
  const passed = r.pct >= PASS_PCT;
  const filter = f._filter || 'all';

  return ''
  + crumb([['Course','#/home'],['Final Assessment','#/final'],['Results', null]])
  + '<div class="results-hero">'
    + '<div class="results-ring-wrap">'+ringMarkup(r.pct,{size:120,stroke:10,fail:!passed})+'</div>'
    + '<h2>'+(passed ? 'Assessment passed' : 'Assessment not passed')+'</h2>'
    + '<p>You scored '+r.correct+' out of '+r.total+' ('+Math.round(r.pct)+'%) on the Functional &amp; Agile Testing final assessment.</p>'
    + '<span class="results-badge '+(passed?'pass':'fail')+'">'+(passed?iconCheck():iconX())+' '+(passed?'PASSED \u2014 pass mark '+PASS_PCT+'%':'BELOW '+PASS_PCT+'% PASS MARK')+'</span>'
    + '<div class="results-actions">'
      + '<button class="btn btn-outline" id="retakeFinalBtn">Retake Full Assessment</button>'
      + '<button class="btn btn-primary" data-goto="#/home">Back to Course Home</button>'
    + '</div>'
  + '</div>'

  + '<div class="section-head"><h2>Score by module</h2></div>'
  + '<div class="mod-bars">'
    + ALL_MODULES.map(function(m){
        const b = r.byModule[m.id];
        const pct = (b.correct/b.total*100);
        return '<div class="mod-bar-row"><div class="mod-bar-label">'+m.code+' &middot; '+m.title+'</div><div class="mod-bar-track"><div class="mod-bar-fill" style="width:'+pct+'%; background:'+(pct>=PASS_PCT?'var(--teal)':'var(--coral)')+'"></div></div><div class="mod-bar-pct">'+b.correct+'/'+b.total+'</div></div>';
      }).join('')
  + '</div>'

  + '<div class="section-head"><h2>Full review</h2></div>'
  + '<div class="filter-row">'
    + '<button class="filter-btn '+(filter==='all'?'active':'')+'" data-filter="all">All 60</button>'
    + '<button class="filter-btn '+(filter==='wrong'?'active':'')+'" data-filter="wrong">Incorrect only ('+r.perQuestion.filter(x=>!x.correct).length+')</button>'
  + '</div>'
  + '<div class="review-list" id="reviewList">'
    + finalReviewItems(filter)
  + '</div>';
}

function finalReviewItems(filter){
  const f = state.final;
  const r = f.results;
  return FINAL_ASSESSMENT.map(function(q, idx){
    const res = r.perQuestion[idx];
    if(filter==='wrong' && res.correct) return '';
    return reviewItem(q, res);
  }).join('');
}

function attachFinalResultsEvents(){
  $all('[data-goto]').forEach(function(elm){ elm.addEventListener('click', function(){ go(elm.getAttribute('data-goto')); }); });
  const retake = $('#retakeFinalBtn');
  if(retake) retake.addEventListener('click', function(){
    state.final = { current:0, selected:{}, flagged:{}, submitted:false, results:null };
    go('#/final');
  });
  $all('.filter-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      state.final._filter = btn.getAttribute('data-filter');
      $('#reviewList').innerHTML = finalReviewItems(state.final._filter);
      $all('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// ---------------- Init ----------------
function init(){
  render();
}
document.addEventListener('DOMContentLoaded', init);

})();
