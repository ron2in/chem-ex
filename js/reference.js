/* Chem-Ex: Right Slide-Over Chemical Reference Drawer */
(function () {
  'use strict';

  var activeTab = 'periodic';
  var selectedZ = 26; // Fe default
  var ptSearch = '';
  var ptBlockFilter = 'all';
  var solHighlight = { row: -1, col: -1 };
  var lastCalcFormula = 'K3[Fe(CN)6]';

  function getRef() {
    return window.CHEM_REFERENCE || { elements: [], solubility: { anions: [], rows: [] }, activitySeries: [], precipitates: [] };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getElementByZ(z) {
    var list = getRef().elements;
    for (var i = 0; i < list.length; i++) {
      if (list[i][0] === z) return list[i];
    }
    return list[0] || null;
  }

  function getMassMap() {
    var map = {};
    var list = getRef().elements;
    for (var i = 0; i < list.length; i++) {
      map[list[i][1]] = { mass: list[i][4], name: list[i][2], z: list[i][0] };
    }
    return map;
  }

  function getGridPos(el) {
    var z = el[0];
    var period = el[5];
    var group = el[6];
    if (z >= 57 && z <= 71) return { row: 9, col: 4 + (z - 57) };
    if (z >= 89 && z <= 103) return { row: 10, col: 4 + (z - 89) };
    return { row: period, col: group };
  }

  function renderPeriodicTab(container) {
    var ref = getRef();
    var q = ptSearch.trim().toLowerCase();

    var gridCells = [];
    // Placeholders for lanthanides and actinides in row 6/7 col 3
    gridCells.push('<div class="pt-placeholder" style="grid-row:6;grid-column:3">57–71</div>');
    gridCells.push('<div class="pt-placeholder" style="grid-row:7;grid-column:3">89–103</div>');
    // Subtle label cells for rows 9 and 10
    gridCells.push('<div style="grid-row:9;grid-column:1/4;display:flex;align-items:center;justify-content:flex-end;padding-right:6px;font-size:0.65rem;color:var(--text-dim);">Лантаноиды</div>');
    gridCells.push('<div style="grid-row:10;grid-column:1/4;display:flex;align-items:center;justify-content:flex-end;padding-right:6px;font-size:0.65rem;color:var(--text-dim);">Актиноиды</div>');

    for (var i = 0; i < ref.elements.length; i++) {
      var el = ref.elements[i];
      var z = el[0], sym = el[1], ru = el[2], lat = el[3], mass = el[4], block = el[7];
      var pos = getGridPos(el);
      var matchBlock = (ptBlockFilter === 'all' || ptBlockFilter === block);
      var matchQuery = !q ||
        sym.toLowerCase().indexOf(q) !== -1 ||
        ru.toLowerCase().indexOf(q) !== -1 ||
        lat.toLowerCase().indexOf(q) !== -1 ||
        String(z) === q;
      var cls = 'pt-cell pt-block-' + block;
      if (z === selectedZ) cls += ' selected';
      if (!matchBlock || !matchQuery) cls += ' dimmed';
      var shortMass = mass >= 100 ? mass.toFixed(1) : mass.toFixed(2);
      gridCells.push(
        '<button type="button" class="' + cls + '" data-el-z="' + z + '" ' +
        'style="grid-row:' + pos.row + ';grid-column:' + pos.col + '" ' +
        'title="' + z + ' ' + sym + ' — ' + escapeHtml(ru) + ' (' + mass + ')">' +
          '<span class="pt-z">' + z + '</span>' +
          '<span class="pt-sym">' + sym + '</span>' +
          '<span class="pt-mass">' + shortMass + '</span>' +
        '</button>'
      );
    }

    var sel = getElementByZ(selectedZ);
    var detailHtml = '';
    if (sel) {
      var enStr = sel[9] !== null ? String(sel[9]).replace('.', ',') : '—';
      detailHtml =
        '<div class="el-detail">' +
          '<div class="el-detail-head">' +
            '<div class="el-big-tile pt-block-' + sel[7] + '">' +
              '<span style="font-size:0.72rem;color:var(--text-muted);font-family:var(--font-mono)">' + sel[0] + '</span>' +
              '<span class="sym">' + sel[1] + '</span>' +
            '</div>' +
            '<div>' +
              '<div style="font-size:1.18rem;font-weight:700">' + escapeHtml(sel[2]) + ' <span style="font-size:0.85rem;color:var(--text-muted);font-weight:500">(' + escapeHtml(sel[3]) + ')</span></div>' +
              '<div style="font-size:0.82rem;color:var(--accent-light)">' + escapeHtml(sel[8]) + ' · ' + sel[7] + '-блок</div>' +
            '</div>' +
          '</div>' +
          '<div class="el-detail-grid">' +
            '<div class="el-kv"><span>Атомная масса Ar</span><strong>' + sel[4] + '</strong></div>' +
            '<div class="el-kv"><span>Период / Группа</span><strong>' + sel[5] + ' / ' + sel[6] + '</strong></div>' +
            '<div class="el-kv"><span>Электроотрицат. (Полинг)</span><strong>' + enStr + '</strong></div>' +
            '<div class="el-kv"><span>Степени окисления</span><strong>' + escapeHtml(sel[10]) + '</strong></div>' +
            '<div class="el-kv" style="grid-column:span 2"><span>Электронная конфигурация</span><strong>' + escapeHtml(sel[11]) + '</strong></div>' +
          '</div>' +
          '<p style="margin:8px 0 0;font-size:0.72rem;color:var(--text-dim)">* — отмечены элементы с «проскоком» электрона (исключения из правила Клечковского).</p>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="pt-controls">' +
        '<input type="search" id="pt-search-input" class="text-input" style="min-width:190px;flex:1;padding:7px 12px;font-size:0.85rem" placeholder="Поиск: Fe, железо, 26..." value="' + escapeHtml(ptSearch) + '">' +
        '<div class="filter-bar" style="margin:0">' +
          ['all', 's', 'p', 'd', 'f'].map(function (b) {
            return '<button type="button" class="chip' + (ptBlockFilter === b ? ' active' : '') + '" data-pt-block="' + b + '">' + (b === 'all' ? 'Все' : b + '-блок') + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="pt-legend">' +
        '<span><i class="pt-swatch pt-block-s"></i>s-элементы</span>' +
        '<span><i class="pt-swatch pt-block-p"></i>p-элементы</span>' +
        '<span><i class="pt-swatch pt-block-d"></i>d-элементы</span>' +
        '<span><i class="pt-swatch pt-block-f"></i>f-элементы (118 элементов)</span>' +
      '</div>' +
      '<div class="pt-scroll">' +
        '<div class="pt-grid" style="grid-template-rows:repeat(7,auto) 10px auto auto">' + gridCells.join('') + '</div>' +
      '</div>' +
      detailHtml;

    var searchEl = document.getElementById('pt-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        ptSearch = this.value;
        var pos = this.selectionStart;
        renderPeriodicTab(container);
        var next = document.getElementById('pt-search-input');
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }

    container.querySelectorAll('[data-pt-block]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ptBlockFilter = this.getAttribute('data-pt-block');
        renderPeriodicTab(container);
      });
    });

    container.querySelectorAll('[data-el-z]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedZ = parseInt(this.getAttribute('data-el-z'), 10);
        renderPeriodicTab(container);
      });
    });
  }

  function renderSolubilityTab(container) {
    var ref = getRef();
    var sol = ref.solubility;
    var labelMap = { R: 'Р', M: 'М', N: 'Н', D: '—', Q: '?' };
    var descMap = {
      R: 'Растворимо (> 1 г на 100 г воды)',
      M: 'Малорастворимо (0,1–1 г на 100 г воды)',
      N: 'Нерастворимо (< 0,1 г на 100 г воды)',
      D: 'В водном растворе разлагается (гидролиз / ОВР) или не существует',
      Q: 'Нет достоверных данных'
    };

    var headHtml = '<tr><th class="row-head">Катион \\ Анион</th>' +
      sol.anions.map(function (an, c) {
        return '<th class="' + (solHighlight.col === c ? 'hl' : '') + '">' + an + '</th>';
      }).join('') + '</tr>';

    var bodyHtml = sol.rows.map(function (row, r) {
      return '<tr class="' + (solHighlight.row === r ? 'hl' : '') + '">' +
        '<th class="row-head">' + row.cat + '</th>' +
        row.vals.map(function (v, c) {
          var cls = 'sol-cell sol-' + v + (solHighlight.col === c ? ' hl' : '');
          return '<td class="' + cls + '" data-r="' + r + '" data-c="' + c + '" data-v="' + v + '">' + labelMap[v] + '</td>';
        }).join('') + '</tr>';
    }).join('');

    var tipHtml = '<p id="sol-tip" style="font-size:0.82rem;color:var(--text-muted);margin:8px 0 14px">Нажмите на любую ячейку, чтобы подсветить строку/столбец и увидеть пояснение.</p>';
    if (solHighlight.row >= 0 && solHighlight.col >= 0) {
      var sr = sol.rows[solHighlight.row];
      var code = sr.vals[solHighlight.col];
      tipHtml = '<div id="sol-tip" class="callout info" style="margin:10px 0 14px;padding:9px 13px;font-size:0.84rem">' +
        '<strong>' + sr.cat + ' + ' + sol.anions[solHighlight.col] + ':</strong> ' + labelMap[code] + ' — ' + descMap[code] +
      '</div>';
    }

    var actHtml = ref.activitySeries.map(function (item) {
      var cls = 'act-chip ';
      if (item.group === 'active') cls += 'active-me';
      else if (item.group === 'mid') cls += 'mid-me';
      else if (item.group === 'hydrogen') cls += 'h-mark';
      else cls += 'noble-me';
      return '<span class="' + cls + '" title="' + escapeHtml(item.note) + '">' + item.sym + '</span>';
    }).join('');

    var precHtml = ref.precipitates.map(function (p) {
      return '<tr><td>$\\ce{' + p.formula + '}$</td><td>' + escapeHtml(p.color) + '</td><td>' + escapeHtml(p.note) + '</td></tr>';
    }).join('');

    container.innerHTML =
      '<div class="pt-legend" style="margin-bottom:8px">' +
        '<span><i class="pt-swatch sol-R"></i><b>Р</b> растворимо</span>' +
        '<span><i class="pt-swatch sol-M"></i><b>М</b> малорастворимо</span>' +
        '<span><i class="pt-swatch sol-N"></i><b>Н</b> нерастворимо (осадок)</span>' +
        '<span><i class="pt-swatch sol-D"></i><b>—</b> разлагается водой / нет</span>' +
      '</div>' +
      '<div class="sol-scroll"><table class="sol-table"><thead>' + headHtml + '</thead><tbody>' + bodyHtml + '</tbody></table></div>' +
      tipHtml +
      '<h3 style="margin:16px 0 4px;font-size:0.98rem;color:var(--accent-light)">Ряд электрохимической активности металлов (Бекетова)</h3>' +
      '<p style="margin:0;font-size:0.78rem;color:var(--text-muted)">Активные (Li–Na) реагируют с водой; средние (Mg–Pb) вытесняют H₂ из кислот-неокислителей; после H (Cu–Au) — нет.</p>' +
      '<div class="activity-strip">' + actHtml + '</div>' +
      '<h3 style="margin:18px 0 8px;font-size:0.98rem;color:var(--accent-light)">Характерные окраски осадков</h3>' +
      '<div class="table-wrap"><table class="chem-table"><thead><tr><th>Осадок</th><th>Цвет</th><th>Особенность</th></tr></thead><tbody>' + precHtml + '</tbody></table></div>';

    container.querySelectorAll('.sol-cell').forEach(function (td) {
      td.addEventListener('click', function () {
        solHighlight = {
          row: parseInt(this.getAttribute('data-r'), 10),
          col: parseInt(this.getAttribute('data-c'), 10)
        };
        renderSolubilityTab(container);
      });
    });

    if (window.renderChemMath) window.renderChemMath(container);
  }

  // Recursive formula parser supporting (), [], hydrates with * or ·
  function parseChemicalFormula(raw) {
    var cleaned = raw.trim().replace(/\s+/g, '');
    if (!cleaned) throw new Error('Введите химическую формулу.');

    var massMap = getMassMap();
    var parts = cleaned.split(/[*·•\.]/);
    var totalCounts = {};

    function addCounts(target, src, mult) {
      Object.keys(src).forEach(function (k) {
        target[k] = (target[k] || 0) + src[k] * mult;
      });
    }

    function parsePart(s) {
      var i = 0;
      function readNumber() {
        var start = i;
        while (i < s.length && s[i] >= '0' && s[i] <= '9') i++;
        return start === i ? 1 : parseInt(s.slice(start, i), 10);
      }

      // Leading stoichiometric coefficient (e.g. 5H2O)
      var partMult = 1;
      if (i < s.length && s[i] >= '0' && s[i] <= '9') {
        partMult = readNumber();
      }

      function parseGroup(closingChar) {
        var counts = {};
        while (i < s.length) {
          var ch = s[i];
          if (closingChar && ch === closingChar) {
            i++;
            return counts;
          }
          if (ch === '(' || ch === '[') {
            i++;
            var sub = parseGroup(ch === '(' ? ')' : ']');
            var mult = readNumber();
            addCounts(counts, sub, mult);
          } else if (ch >= 'A' && ch <= 'Z') {
            var sym = ch;
            i++;
            while (i < s.length && s[i] >= 'a' && s[i] <= 'z') {
              sym += s[i];
              i++;
            }
            if (!massMap[sym]) {
              throw new Error('Неизвестный элемент: «' + sym + '»');
            }
            var n = readNumber();
            counts[sym] = (counts[sym] || 0) + n;
          } else {
            throw new Error('Недопустимый символ «' + ch + '» в формуле «' + s + '»');
          }
        }
        if (closingChar) {
          throw new Error('Не закрыта скобка «' + closingChar + '»');
        }
        return counts;
      }

      var result = parseGroup(null);
      var out = {};
      addCounts(out, result, partMult);
      return out;
    }

    for (var p = 0; p < parts.length; p++) {
      if (!parts[p]) continue;
      addCounts(totalCounts, parsePart(parts[p]), 1);
    }

    var total = 0;
    var rows = Object.keys(totalCounts).map(function (sym) {
      var cnt = totalCounts[sym];
      var ar = massMap[sym].mass;
      var contrib = cnt * ar;
      total += contrib;
      return { sym: sym, name: massMap[sym].name, count: cnt, ar: ar, contrib: contrib };
    });

    if (!rows.length) throw new Error('Не удалось распознать элементы.');
    return { total: total, rows: rows };
  }

  function renderCalculatorTab(container) {
    var presets = ['K3[Fe(CN)6]', 'H2SO4', 'Al2(SO4)3', 'CuSO4*5H2O', 'KAl(SO4)2*12H2O', '(NH4)2Cr2O7', 'Na2[Zn(OH)4]', 'CaCO3'];
    var resultHtml = '';
    try {
      var res = parseChemicalFormula(lastCalcFormula);
      var tableRows = res.rows.map(function (r) {
        var pct = (r.contrib / res.total) * 100;
        return '<tr>' +
          '<td><strong class="mono">' + r.sym + '</strong> (' + escapeHtml(r.name) + ')</td>' +
          '<td class="mono">' + r.count + '</td>' +
          '<td class="mono">' + r.ar.toFixed(3) + '</td>' +
          '<td class="mono">' + r.contrib.toFixed(3) + '</td>' +
          '<td class="mono" style="color:var(--accent-light)">' + pct.toFixed(2) + '%</td>' +
        '</tr>';
      }).join('');
      resultHtml =
        '<div class="calc-result">' +
          '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:2px">Молярная масса $M$ (численно равна $M_r$)</div>' +
          '<div class="calc-total">' + res.total.toFixed(3) + ' <span style="font-size:1rem;color:var(--text-muted)">г/моль</span></div>' +
          '<div style="margin-top:4px;font-size:0.9rem;color:var(--text-muted)">Округлённо до целого: <strong class="mono" style="color:var(--text)">' + Math.round(res.total) + ' г/моль</strong></div>' +
          '<div class="table-wrap" style="margin-top:14px"><table class="chem-table"><thead><tr><th>Элемент</th><th>Атомов</th><th>$A_r$</th><th>Вклад</th><th>Масс. доля $\\omega$</th></tr></thead><tbody>' + tableRows + '</tbody></table></div>' +
        '</div>';
    } catch (err) {
      resultHtml = '<div class="callout danger" style="margin-top:14px">' + escapeHtml(err.message) + '</div>';
    }

    container.innerHTML =
      '<div class="card" style="padding:18px">' +
        '<label for="mr-input" style="display:block;font-weight:700;margin-bottom:8px">Введите формулу соединения</label>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<input id="mr-input" type="text" class="text-input mono" style="flex:1;min-width:200px" value="' + escapeHtml(lastCalcFormula) + '" placeholder="Например: K3[Fe(CN)6] или CuSO4*5H2O">' +
          '<button id="mr-calc-btn" type="button" class="btn btn-primary">Посчитать</button>' +
        '</div>' +
        '<p style="font-size:0.78rem;color:var(--text-dim);margin:8px 0 0">Поддерживаются круглые <code>()</code> и квадратные <code>[]</code> скобки, кристаллогидраты через <code>*</code> или <code>·</code> (например <code>CuSO4*5H2O</code>).</p>' +
        '<div class="preset-row">' +
          presets.map(function (p) {
            return '<button type="button" class="chip" data-preset="' + escapeHtml(p) + '">' + escapeHtml(p) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      resultHtml;

    var input = document.getElementById('mr-input');
    var calcBtn = document.getElementById('mr-calc-btn');
    function submit() {
      lastCalcFormula = input.value;
      renderCalculatorTab(container);
    }
    if (calcBtn) calcBtn.addEventListener('click', submit);
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    container.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastCalcFormula = this.getAttribute('data-preset');
        renderCalculatorTab(container);
      });
    });

    if (window.renderChemMath) window.renderChemMath(container);
  }

  function renderActiveTab() {
    var body = document.getElementById('reference-body');
    if (!body) return;
    document.querySelectorAll('[data-ref-tab]').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-ref-tab') === activeTab);
    });
    if (activeTab === 'periodic') renderPeriodicTab(body);
    else if (activeTab === 'solubility') renderSolubilityTab(body);
    else renderCalculatorTab(body);
  }

  function openDrawer(tab) {
    if (tab) activeTab = tab;
    var drawer = document.getElementById('reference-drawer');
    var backdrop = document.getElementById('reference-backdrop');
    var btn = document.getElementById('open-reference-btn');
    if (!drawer) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    renderActiveTab();
  }

  function closeDrawer() {
    var drawer = document.getElementById('reference-drawer');
    var backdrop = document.getElementById('reference-backdrop');
    var btn = document.getElementById('open-reference-btn');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function init() {
    var openBtn = document.getElementById('open-reference-btn');
    var closeBtn = document.getElementById('close-reference-btn');
    var backdrop = document.getElementById('reference-backdrop');
    if (openBtn) openBtn.addEventListener('click', function () { openDrawer(); });
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.querySelectorAll('[data-ref-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeTab = this.getAttribute('data-ref-tab');
        renderActiveTab();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  window.CHEM_REF_UI = { init: init, open: openDrawer, close: closeDrawer };
})();
