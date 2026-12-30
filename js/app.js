/* Chem-Ex: Core SPA Router, Topic Renderer, Global Search & localStorage */
(function () {
  'use strict';

  var LS_STATUS = 'chem_ex_topic_status';
  var LS_QUIZ = 'chem_ex_quiz_best';
  var LS_FC = 'chem_ex_flashcards';
  var LS_TRAINER = 'chem_ex_trainer_stats';
  var LS_EXAM_HIST = 'chem_ex_exam_history';

  var currentTopicTab = 'theory'; // theory | cheat | practice
  var searchIndex = [];

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getTopics() {
    return (window.CHEM_TOPICS || []).slice().sort(function (a, b) { return a.number - b.number; });
  }

  function getTopicById(id) {
    var list = getTopics();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function getTopicStatus(id) {
    var map = loadJSON(LS_STATUS, {});
    return map[id] || 'not_started';
  }

  function setTopicStatus(id, status) {
    var map = loadJSON(LS_STATUS, {});
    map[id] = status;
    saveJSON(LS_STATUS, map);
    refreshChrome();
  }

  function stripHtml(html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  // Global KaTeX + mhchem renderer (safe if CDN offline)
  window.renderChemMath = function (el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: 'ignore',
        trust: false
      });
    } catch (e) {
      // Ignore transient KaTeX syntax issues so UI never crashes
    }
  };

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2400);
  }

  /* ===================== SIDEBAR & PROGRESS ===================== */
  function calcProgressPct() {
    var topics = getTopics();
    if (!topics.length) return 0;
    var map = loadJSON(LS_STATUS, {});
    var pts = 0;
    topics.forEach(function (t) {
      if (map[t.id] === 'passed') pts += 1;
      else if (map[t.id] === 'studied') pts += 0.5;
    });
    return Math.round((pts / topics.length) * 100);
  }

  function renderSidebarTopics() {
    var box = document.getElementById('sidebar-topics');
    if (!box) return;
    var topics = getTopics();
    var map = loadJSON(LS_STATUS, {});
    box.innerHTML = topics.map(function (t) {
      var st = map[t.id] || 'not_started';
      var dotCls = st === 'passed' ? 'st-passed' : (st === 'studied' ? 'st-studied' : 'st-none');
      return '<a href="#' + t.id + '" class="nav-item" data-route="' + t.id + '" title="' + t.title + '">' +
        '<span class="nav-topic-num">' + t.number + '</span>' +
        '<span class="nav-label">' + t.title + '</span>' +
        '<span class="status-dot ' + dotCls + '" aria-label="' + statusLabel(st) + '"></span>' +
      '</a>';
    }).join('');
  }

  function statusLabel(st) {
    if (st === 'passed') return 'сдано';
    if (st === 'studied') return 'изучено';
    return 'не начато';
  }

  function refreshChrome() {
    renderSidebarTopics();
    var pct = calcProgressPct();
    var fill = document.getElementById('global-progress-fill');
    var txt = document.getElementById('global-progress-text');
    if (fill) fill.style.width = pct + '%';
    if (txt) txt.textContent = pct + '%';

    var fcBadge = document.getElementById('sidebar-fc-badge');
    if (fcBadge && window.CHEM_TRAINERS) {
      fcBadge.textContent = String(window.CHEM_TRAINERS.countFlashcards());
    }

    var activeRoute = getCurrentRoute().name;
    document.querySelectorAll('.sidebar .nav-item').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === activeRoute);
    });
  }

  /* ===================== GLOBAL SEARCH ===================== */
  function buildSearchIndex() {
    searchIndex = [];
    getTopics().forEach(function (t) {
      searchIndex.push({
        kind: 'Тема',
        isTrap: false,
        title: 'Тема ' + t.number + ': ' + t.title,
        text: t.shortDesc,
        route: t.id,
        tab: 'theory',
        blockId: null
      });
      (t.theoryBlocks || []).forEach(function (b) {
        searchIndex.push({
          kind: 'Конспект · Т' + t.number,
          isTrap: false,
          title: b.title,
          text: stripHtml(b.html),
          route: t.id,
          tab: 'theory',
          blockId: b.id
        });
      });
      (t.traps || []).forEach(function (tr) {
        searchIndex.push({
          kind: 'Ловушка · Т' + t.number,
          isTrap: true,
          title: stripHtml(tr.title),
          text: stripHtml(tr.explanationHtml),
          route: t.id,
          tab: 'practice',
          blockId: 'traps-section'
        });
      });
      (t.practiceTasks || []).forEach(function (p, i) {
        searchIndex.push({
          kind: 'Задача · Т' + t.number,
          isTrap: false,
          title: 'Задача ' + (i + 1) + ' (' + t.title + ')',
          text: stripHtml(p.promptHtml) + ' ' + stripHtml(p.solutionHtml),
          route: t.id,
          tab: 'practice',
          blockId: 'practice-section'
        });
      });
      (t.flashcards || []).forEach(function (fc) {
        searchIndex.push({
          kind: 'Карточка · Т' + t.number,
          isTrap: false,
          title: stripHtml(fc.frontHtml),
          text: stripHtml(fc.backHtml),
          route: 'flashcards',
          tab: null,
          blockId: null
        });
      });
    });
  }

  function initSearch() {
    buildSearchIndex();
    var input = document.getElementById('global-search');
    var box = document.getElementById('search-results');
    if (!input || !box) return;

    function runSearch() {
      var q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        box.hidden = true;
        box.innerHTML = '';
        return;
      }
      var hits = searchIndex.filter(function (entry) {
        return entry.title.toLowerCase().indexOf(q) !== -1 || entry.text.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 12);

      if (!hits.length) {
        box.innerHTML = '<div class="search-empty">Ничего не найдено по запросу «' + q + '».</div>';
      } else {
        box.innerHTML = hits.map(function (h, i) {
          var snip = h.text.slice(0, 140) + (h.text.length > 140 ? '…' : '');
          return '<button type="button" class="search-item" data-hit="' + i + '">' +
            '<div class="search-item-head">' +
              '<span class="search-item-title">' + h.title + '</span>' +
              '<span class="search-item-badge' + (h.isTrap ? ' trap' : '') + '">' + h.kind + '</span>' +
            '</div>' +
            '<div class="search-item-snippet">' + snip + '</div>' +
          '</button>';
        }).join('');
      }
      box.hidden = false;

      box.querySelectorAll('[data-hit]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var h = hits[parseInt(this.getAttribute('data-hit'), 10)];
          box.hidden = true;
          input.value = '';
          if (h.tab) currentTopicTab = h.tab;
          location.hash = '#' + h.route;
          setTimeout(function () {
            if (h.blockId) {
              var target = document.getElementById(h.blockId);
              if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                target.classList.add('highlight-flash');
                setTimeout(function () { target.classList.remove('highlight-flash'); }, 1900);
              }
            }
          }, 120);
        });
      });
    }

    input.addEventListener('input', runSearch);
    input.addEventListener('focus', function () { if (this.value.trim().length >= 2) runSearch(); });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#global-search-wrap')) box.hidden = true;
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && (!e.target || (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA'))) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  /* ===================== VIEWS: HOME ===================== */
  function renderHome(main) {
    var topics = getTopics();
    var stMap = loadJSON(LS_STATUS, {});
    var quizMap = loadJSON(LS_QUIZ, {});
    var fcState = loadJSON(LS_FC, {});
    var trStats = loadJSON(LS_TRAINER, {});
    var examHist = loadJSON(LS_EXAM_HIST, []);

    var studied = 0, passed = 0, totalQuizzes = 0, totalFc = 0;
    topics.forEach(function (t) {
      if (stMap[t.id] === 'passed') passed++;
      else if (stMap[t.id] === 'studied') studied++;
      totalQuizzes += (t.quiz || []).length;
      totalFc += (t.flashcards || []).length;
    });
    var knownFc = Object.keys(fcState).filter(function (k) { return fcState[k] === 'know'; }).length;
    var trDone = Object.keys(trStats).reduce(function (s, k) { return s + (trStats[k].total || 0); }, 0);
    var trOk = Object.keys(trStats).reduce(function (s, k) { return s + (trStats[k].correct || 0); }, 0);

    var topicCards = topics.map(function (t) {
      var st = stMap[t.id] || 'not_started';
      var pillCls = st === 'passed' ? 'passed' : (st === 'studied' ? 'studied' : '');
      var best = quizMap[t.id];
      return '<a href="#' + t.id + '" class="topic-card">' +
        '<div class="topic-card-top">' +
          '<span class="topic-num-pill">Тема ' + t.number + '</span>' +
          '<span class="status-pill ' + pillCls + '"><i class="status-dot ' + (st === 'passed' ? 'st-passed' : (st === 'studied' ? 'st-studied' : 'st-none')) + '"></i>' + statusLabel(st) + '</span>' +
        '</div>' +
        '<h3>' + t.title + '</h3>' +
        '<p>' + t.shortDesc + '</p>' +
        '<div class="topic-card-meta">' +
          '<span>' + (t.theoryBlocks || []).length + ' разд.</span>' +
          '<span>' + (t.traps || []).length + ' ловушек</span>' +
          '<span>' + (t.practiceTasks || []).length + ' задач</span>' +
          '<span>тест: ' + (best !== undefined ? best + '/' + t.quiz.length : (t.quiz || []).length + ' вопр.') + '</span>' +
        '</div>' +
      '</a>';
    }).join('');

    main.innerHTML =
      '<section class="hero">' +
        '<div>' +
          '<div class="hero-badge">Chem-Ex · Интерактивный портал</div>' +
          '<h1>Общая и неорганическая химия</h1>' +
          '<p>Полный курс подготовки к экзамену: 8 структурированных тем со схемами и шпаргалками на 1 экран, разборы ловушек, 4 тренажёра, флеш-карточки, симулятор билета и справочник на 118 элементов.</p>' +
          '<div class="hero-actions">' +
            '<a href="#topic-01" class="btn btn-primary">Начать с Темы 1 →</a>' +
            '<a href="#exam" class="btn">Симулятор билета</a>' +
            '<button id="home-open-ref" type="button" class="btn btn-reference">Открыть ПС Менделеева</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="stats-row">' +
        '<div class="stat-card"><div class="stat-label">Общий прогресс</div><div class="stat-value">' + calcProgressPct() + '%</div><div class="stat-sub">Сдано: ' + passed + ' · Изучено: ' + studied + ' из ' + topics.length + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Флеш-карточки</div><div class="stat-value">' + knownFc + '/' + totalFc + '</div><div class="stat-sub">Отмечено «Знаю»</div></div>' +
        '<div class="stat-card"><div class="stat-label">Тренажёры</div><div class="stat-value">' + trOk + '/' + trDone + '</div><div class="stat-sub">' + (trDone ? Math.round((trOk / trDone) * 100) + '% точность' : 'Ещё не начато') + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Билеты</div><div class="stat-value">' + examHist.length + '</div><div class="stat-sub">' + (examHist.length ? 'Последняя оценка: ' + examHist[0].grade : 'Всего ' + totalQuizzes + ' вопр. в тестах') + '</div></div>' +
      '</section>' +

      '<div class="section-heading"><h2>Программа экзамена (8 тем)</h2><span>Нажмите на тему, чтобы открыть конспект, шпаргалку и практику</span></div>' +
      '<div class="topics-grid">' + topicCards + '</div>' +

      '<div class="section-heading"><h2>Тренажёры и контроль знаний</h2><span>Отработка до автоматизма</span></div>' +
      '<div class="tools-grid">' +
        '<a href="#trainer-classify" class="tool-card"><h3>Классы соединений</h3><p>Оксиды (включая несолеобразующие и пероксиды), кислоты и все 6 типов солей.</p></a>' +
        '<a href="#trainer-oxstate" class="tool-card"><h3>Расчёт С.О. и К.Ч.</h3><p>Комплексные ионы, бидентатные лиганды, $\\ce{OF2}$, $\\ce{H2O2}$, пирит и гидриды.</p></a>' +
        '<a href="#trainer-nomenclature" class="tool-card"><h3>Номенклатура ИЮПАК</h3><p>Перевод «формула ↔ название» для комплексов, солей и оксидов.</p></a>' +
        '<a href="#trainer-chains" class="tool-card"><h3>Цепочки превращений</h3><p>Пошаговый подбор реагентов для Fe, Al, Zn (разветвлённая), Cu, S, Si и Ca.</p></a>' +
        '<a href="#trainer-atom" class="tool-card"><h3>Атом и тренды ПС</h3><p>Генератор задач на $p^+, n^0, e^-$, изотопы/изобары и сравнение $R, E_I, E_{\\text{ср}}$.</p></a>' +
        '<a href="#flashcards" class="tool-card"><h3>Флеш-карточки</h3><p>Интервальное повторение всех ' + totalFc + ' карточек с клавиатурным управлением.</p></a>' +
        '<a href="#exam" class="tool-card"><h3>Симулятор билета</h3><p>3 задания, таймер 45 минут, эталонные ответы и сохранение оценок.</p></a>' +
      '</div>';

    var refBtn = document.getElementById('home-open-ref');
    if (refBtn) refBtn.addEventListener('click', function () { window.CHEM_REF_UI.open('periodic'); });

    window.renderChemMath(main);
  }

  /* ===================== VIEWS: TOPIC ===================== */
  function renderTopic(main, topic) {
    var topics = getTopics();
    var idx = topics.findIndex(function (t) { return t.id === topic.id; });
    var prev = idx > 0 ? topics[idx - 1] : null;
    var next = idx < topics.length - 1 ? topics[idx + 1] : null;
    var st = getTopicStatus(topic.id);

    var headerHtml =
      '<div class="topic-header">' +
        '<div class="topic-breadcrumb"><a href="#home">Обзор курса</a> <span>/</span> <span>Тема ' + topic.number + '</span></div>' +
        '<div class="topic-header-top">' +
          '<div style="flex:1;min-width:240px">' +
            '<h1>Тема ' + topic.number + '. ' + topic.title + '</h1>' +
            '<p class="topic-header-desc">' + topic.shortDesc + '</p>' +
          '</div>' +
          '<div class="status-switcher" role="group" aria-label="Статус темы">' +
            '<button type="button" class="status-btn' + (st === 'not_started' ? ' active' : '') + '" data-status="not_started"><i class="status-dot st-none"></i>Не начато</button>' +
            '<button type="button" class="status-btn' + (st === 'studied' ? ' active' : '') + '" data-status="studied"><i class="status-dot st-studied"></i>Изучено</button>' +
            '<button type="button" class="status-btn' + (st === 'passed' ? ' active' : '') + '" data-status="passed"><i class="status-dot st-passed"></i>Сдано</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="tabs-bar" role="tablist">' +
        '<button type="button" class="tab-btn' + (currentTopicTab === 'theory' ? ' active' : '') + '" data-t-tab="theory">Полный конспект <span class="tab-count">' + (topic.theoryBlocks || []).length + '</span></button>' +
        '<button type="button" class="tab-btn' + (currentTopicTab === 'cheat' ? ' active' : '') + '" data-t-tab="cheat">Шпаргалка (1 экран)</button>' +
        '<button type="button" class="tab-btn' + (currentTopicTab === 'practice' ? ' active' : '') + '" data-t-tab="practice">Ловушки и практика <span class="tab-count">' + ((topic.traps || []).length + (topic.practiceTasks || []).length) + '</span></button>' +
      '</div>';

    var bodyHtml = '';
    if (currentTopicTab === 'theory') {
      var toc = '<div class="toc-pills">' + (topic.theoryBlocks || []).map(function (b) {
        return '<button type="button" class="toc-pill" data-scroll="' + b.id + '">' + b.title + '</button>';
      }).join('') + '</div>';
      var blocks = (topic.theoryBlocks || []).map(function (b) {
        return '<section id="' + b.id + '" class="theory-block"><h2>' + b.title + '</h2>' + b.html + '</section>';
      }).join('');
      bodyHtml = toc + blocks;
    } else if (currentTopicTab === 'cheat') {
      bodyHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">' +
          '<span style="color:var(--text-muted);font-size:0.86rem">Компактная выжимка темы для быстрого повторения перед экзаменом</span>' +
          '<button type="button" id="print-cheat" class="btn btn-sm">Печать / PDF</button>' +
        '</div>' +
        (topic.cheatSheetHtml || '');
    } else {
      var trapsHtml =
        '<div id="traps-section" style="scroll-margin-top:84px">' +
          '<div class="section-heading"><h2>Экзаменационные ловушки и исключения</h2><span>То, на чём чаще всего теряют баллы</span></div>' +
          '<div class="traps-grid">' +
            (topic.traps || []).map(function (tr) {
              return '<div class="trap-card">' +
                '<div class="trap-card-title"><span>⚠</span><span>' + tr.title + '</span></div>' +
                '<div class="trap-card-body">' + tr.explanationHtml + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';

      var practiceHtml =
        '<div id="practice-section" style="scroll-margin-top:84px">' +
          '<div class="section-heading"><h2>Практические задачи с разбором</h2><span>Сначала решите сами, потом раскройте решение</span></div>' +
          (topic.practiceTasks || []).map(function (p, i) {
            return '<div class="practice-card" data-task-id="' + p.id + '">' +
              '<div class="practice-head"><span class="practice-num">Задача ' + (i + 1) + '</span></div>' +
              '<div class="practice-prompt">' + p.promptHtml + '</div>' +
              '<div class="practice-actions">' +
                (p.hintHtml ? '<button type="button" class="btn btn-sm" data-toggle-hint="' + p.id + '">Подсказка</button>' : '') +
                '<button type="button" class="btn btn-primary btn-sm" data-toggle-sol="' + p.id + '">Показать пошаговый разбор</button>' +
              '</div>' +
              (p.hintHtml ? '<div class="practice-hint" id="hint-' + p.id + '" hidden><strong>Подсказка:</strong> ' + p.hintHtml + '</div>' : '') +
              '<div class="practice-solution" id="sol-' + p.id + '" hidden>' + p.solutionHtml + '</div>' +
            '</div>';
          }).join('') +
        '</div>';

      var bestScore = loadJSON(LS_QUIZ, {})[topic.id];
      var quizHtml =
        '<div class="quiz-box" id="topic-quiz">' +
          '<div class="quiz-header">' +
            '<div><h2 style="margin:0;font-size:1.18rem">Мини-тест по теме</h2>' +
            '<span style="font-size:0.82rem;color:var(--text-muted)">Мгновенная проверка с объяснением каждого ответа</span></div>' +
            '<div style="display:flex;align-items:center;gap:10px">' +
              (bestScore !== undefined ? '<span class="status-pill passed">Лучший результат: ' + bestScore + '/' + topic.quiz.length + '</span>' : '') +
              '<button type="button" id="quiz-reset-btn" class="btn btn-sm">Сбросить</button>' +
            '</div>' +
          '</div>' +
          (topic.quiz || []).map(function (q, qi) {
            return '<div class="quiz-item" data-qi="' + qi + '">' +
              '<div class="quiz-question">' + (qi + 1) + '. ' + q.questionHtml + '</div>' +
              '<div class="quiz-options">' +
                q.options.map(function (opt, oi) {
                  return '<button type="button" class="quiz-opt" data-qi="' + qi + '" data-oi="' + oi + '">' + opt + '</button>';
                }).join('') +
              '</div>' +
              '<div id="q-exp-' + qi + '"></div>' +
            '</div>';
          }).join('') +
          '<div id="quiz-score-out"></div>' +
        '</div>';

      bodyHtml = trapsHtml + practiceHtml + quizHtml;
    }

    var footerNav =
      '<div class="topic-footer-nav">' +
        (prev ? '<a href="#' + prev.id + '" class="btn">← Тема ' + prev.number + ': ' + prev.title + '</a>' : '<span></span>') +
        (next ? '<a href="#' + next.id + '" class="btn btn-primary">Тема ' + next.number + ': ' + next.title + ' →</a>' : '<a href="#exam" class="btn btn-primary">К симулятору билета →</a>') +
      '</div>';

    main.innerHTML = headerHtml + bodyHtml + footerNav;

    // Bind status switcher
    main.querySelectorAll('.status-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var newSt = this.getAttribute('data-status');
        setTopicStatus(topic.id, newSt);
        main.querySelectorAll('.status-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-status') === newSt);
        });
        toast('Тема ' + topic.number + ': «' + statusLabel(newSt) + '»');
      });
    });

    // Bind tabs
    main.querySelectorAll('[data-t-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentTopicTab = this.getAttribute('data-t-tab');
        renderTopic(main, topic);
      });
    });

    // Bind TOC smooth scroll
    main.querySelectorAll('[data-scroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(this.getAttribute('data-scroll'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    var printBtn = document.getElementById('print-cheat');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

    // Bind hints & solutions
    main.querySelectorAll('[data-toggle-hint]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-toggle-hint');
        var el = document.getElementById('hint-' + id);
        if (el) { el.hidden = !el.hidden; window.renderChemMath(el); }
      });
    });
    main.querySelectorAll('[data-toggle-sol]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-toggle-sol');
        var el = document.getElementById('sol-' + id);
        if (el) {
          var show = el.hidden;
          el.hidden = !show;
          this.textContent = show ? 'Скрыть разбор' : 'Показать пошаговый разбор';
          if (show) window.renderChemMath(el);
        }
      });
    });

    // Bind quiz
    if (currentTopicTab === 'practice') {
      var answeredMap = {};
      var correctCount = 0;
      var qTotal = (topic.quiz || []).length;

      main.querySelectorAll('#topic-quiz .quiz-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var qi = parseInt(this.getAttribute('data-qi'), 10);
          if (answeredMap[qi]) return;
          answeredMap[qi] = true;
          var oi = parseInt(this.getAttribute('data-oi'), 10);
          var q = topic.quiz[qi];
          var ok = (oi === q.correctIndex);
          if (ok) correctCount++;

          main.querySelectorAll('#topic-quiz .quiz-opt[data-qi="' + qi + '"]').forEach(function (b) {
            b.disabled = true;
            var boi = parseInt(b.getAttribute('data-oi'), 10);
            if (boi === q.correctIndex) b.classList.add('correct');
            else if (b === btn && !ok) b.classList.add('wrong');
          });
          var expEl = document.getElementById('q-exp-' + qi);
          expEl.innerHTML = '<div class="quiz-explanation' + (ok ? '' : ' is-wrong') + '">' +
            '<strong>' + (ok ? 'Верно!' : 'Неверно.') + '</strong> ' + q.explanationHtml +
          '</div>';
          window.renderChemMath(expEl);

          if (Object.keys(answeredMap).length === qTotal) {
            var qBest = loadJSON(LS_QUIZ, {});
            if (qBest[topic.id] === undefined || correctCount > qBest[topic.id]) {
              qBest[topic.id] = correctCount;
              saveJSON(LS_QUIZ, qBest);
            }
            var passedQuiz = (correctCount / qTotal) >= 0.8;
            var out = document.getElementById('quiz-score-out');
            out.innerHTML = '<div class="quiz-score-bar">' +
              '<div>Результат теста: <strong class="mono">' + correctCount + ' / ' + qTotal + '</strong> (' + Math.round((correctCount / qTotal) * 100) + '%)</div>' +
              (passedQuiz && getTopicStatus(topic.id) !== 'passed'
                ? '<button id="mark-passed-btn" type="button" class="btn btn-success btn-sm">Отметить тему как «Сдано»</button>'
                : '<span style="font-size:0.84rem;color:var(--text-muted)">' + (passedQuiz ? 'Отличный результат!' : 'Разберите ошибки выше и попробуйте снова.') + '</span>') +
            '</div>';
            var mp = document.getElementById('mark-passed-btn');
            if (mp) {
              mp.addEventListener('click', function () {
                setTopicStatus(topic.id, 'passed');
                toast('Тема ' + topic.number + ' отмечена как «Сдано»!');
                renderTopic(main, topic);
              });
            }
          }
        });
      });

      var qr = document.getElementById('quiz-reset-btn');
      if (qr) qr.addEventListener('click', function () { renderTopic(main, topic); });
    }

    window.renderChemMath(main);
  }

  /* ===================== ROUTER ===================== */
  function getCurrentRoute() {
    var hash = (location.hash || '#home').replace(/^#/, '').trim();
    if (!hash) hash = 'home';
    return { name: hash };
  }

  function closeMobileSidebar() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    var mt = document.getElementById('menu-toggle');
    if (sb) sb.classList.remove('open');
    if (bd) bd.hidden = true;
    if (mt) mt.setAttribute('aria-expanded', 'false');
  }

  function route() {
    var main = document.getElementById('app-main');
    if (!main) return;
    var r = getCurrentRoute().name;
    closeMobileSidebar();

    if (r !== 'exam' && window.CHEM_TRAINERS && window.CHEM_TRAINERS.stopExamTimer) {
      window.CHEM_TRAINERS.stopExamTimer();
    }

    if (r === 'home') renderHome(main);
    else if (r === 'trainer-classify') window.CHEM_TRAINERS.renderClassify(main);
    else if (r === 'trainer-oxstate') window.CHEM_TRAINERS.renderOxState(main);
    else if (r === 'trainer-nomenclature') window.CHEM_TRAINERS.renderNomenclature(main);
    else if (r === 'trainer-chains') window.CHEM_TRAINERS.renderChains(main);
    else if (r === 'trainer-atom') window.CHEM_TRAINERS.renderAtomTrainer(main);
    else if (r === 'flashcards') window.CHEM_TRAINERS.renderFlashcards(main);
    else if (r === 'exam') window.CHEM_TRAINERS.renderExam(main);
    else {
      var topic = getTopicById(r);
      if (topic) renderTopic(main, topic);
      else renderHome(main);
    }

    refreshChrome();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function init() {
    // Mobile sidebar controls
    var mt = document.getElementById('menu-toggle');
    var sc = document.getElementById('sidebar-close');
    var bd = document.getElementById('sidebar-backdrop');
    var sb = document.getElementById('sidebar');
    if (mt) mt.addEventListener('click', function () {
      sb.classList.add('open');
      bd.hidden = false;
      mt.setAttribute('aria-expanded', 'true');
    });
    if (sc) sc.addEventListener('click', closeMobileSidebar);
    if (bd) bd.addEventListener('click', closeMobileSidebar);

    // Reset progress
    var resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (!confirm('Сбросить весь сохранённый прогресс Chem-Ex (статусы тем, карточки, тренажёры, историю билетов)?')) return;
        [LS_STATUS, LS_QUIZ, LS_FC, LS_TRAINER, LS_EXAM_HIST].forEach(function (k) {
          try { localStorage.removeItem(k); } catch (e) {}
        });
        toast('Прогресс сброшен');
        route();
      });
    }

    window.addEventListener('hashchange', route);

    if (window.CHEM_REF_UI) window.CHEM_REF_UI.init();
    initSearch();
    renderChemMath(document.querySelector('.reference-drawer'));
    route();
  }

  window.CHEM_APP = { refreshChrome: refreshChrome, toast: toast };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
