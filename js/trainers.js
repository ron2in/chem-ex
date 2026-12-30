/* Chem-Ex: 4 Trainers, Flashcards & Exam Ticket Simulator */
(function () {
  'use strict';

  var LS_FC = 'chem_ex_flashcards';
  var LS_TRAINER = 'chem_ex_trainer_stats';
  var LS_EXAM_HIST = 'chem_ex_exam_history';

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

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function updateStat(trainerId, isCorrect) {
    var stats = loadJSON(LS_TRAINER, {});
    if (!stats[trainerId]) stats[trainerId] = { correct: 0, total: 0, streak: 0, bestStreak: 0 };
    var s = stats[trainerId];
    s.total += 1;
    if (isCorrect) {
      s.correct += 1;
      s.streak += 1;
      if (s.streak > s.bestStreak) s.bestStreak = s.streak;
    } else {
      s.streak = 0;
    }
    saveJSON(LS_TRAINER, stats);
    return s;
  }

  function getStat(trainerId) {
    var stats = loadJSON(LS_TRAINER, {});
    return stats[trainerId] || { correct: 0, total: 0, streak: 0, bestStreak: 0 };
  }

  /* ===================== DATA: TRAINER 1 (CLASSIFY) ===================== */
  var CLASSIFY_CATEGORIES = [
    'Оснóвный оксид',
    'Кислотный оксид',
    'Амфотерный оксид',
    'Несолеобразующий оксид',
    'Не оксид (пероксид/фторид)',
    'Кислота',
    'Основание / амф. гидроксид',
    'Средняя соль',
    'Кислая соль',
    'Оснóвная соль',
    'Двойная соль',
    'Смешанная соль',
    'Комплексная соль'
  ];

  var CLASSIFY_ITEMS = [
    { f: 'CaO', group: 'oxides', ans: 'Оснóвный оксид', exp: 'Оксид щёлочноземельного металла в С.О. $+2$, с водой образует щёлочь $\\ce{Ca(OH)2}$.' },
    { f: 'CO', group: 'oxides', ans: 'Несолеобразующий оксид', exp: 'Один из 4 несолеобразующих оксидов: $\\ce{CO, NO, N2O, SiO}$.' },
    { f: 'NO', group: 'oxides', ans: 'Несолеобразующий оксид', exp: 'Не реагирует ни с кислотами, ни со щелочами.' },
    { f: 'N2O', group: 'oxides', ans: 'Несолеобразующий оксид', exp: 'Веселящий газ $\\ce{N2O}$ несолеобразующий.' },
    { f: 'SiO', group: 'oxides', ans: 'Несолеобразующий оксид', exp: 'Входит в четвёрку $\\ce{CO, NO, N2O, SiO}$.' },
    { f: 'ZnO', group: 'oxides', ans: 'Амфотерный оксид', exp: 'Исключение среди оксидов $+2$: $\\ce{ZnO, BeO, SnO, PbO}$ — амфотерны.' },
    { f: 'BeO', group: 'oxides', ans: 'Амфотерный оксид', exp: 'Бериллий даёт амфотерный оксид и гидроксид.' },
    { f: 'Al2O3', group: 'oxides', ans: 'Амфотерный оксид', exp: 'Классический амфотерный оксид металла $+3$.' },
    { f: 'Cr2O3', group: 'oxides', ans: 'Амфотерный оксид', exp: 'С.О. хрома $+3$ → амфотерный оксид (ср. $\\ce{CrO}$ осн., $\\ce{CrO3}$ кисл.).' },
    { f: 'CrO3', group: 'oxides', ans: 'Кислотный оксид', exp: 'Металл в высшей С.О. $+6$ → кислотный оксид (хромовая кислота).' },
    { f: 'Mn2O7', group: 'oxides', ans: 'Кислотный оксид', exp: 'Марганец $+7$ → ангидрид марганцевой кислоты $\\ce{HMnO4}$.' },
    { f: 'SiO2', group: 'oxides', ans: 'Кислотный оксид', exp: 'Кислотный оксид, но с водой НЕ реагирует.' },
    { f: 'Na2O2', group: 'oxides', ans: 'Не оксид (пероксид/фторид)', exp: 'Пероксид натрия! С.О. кислорода равна $-1$, а не $-2$.' },
    { f: 'OF2', group: 'oxides', ans: 'Не оксид (пероксид/фторид)', exp: 'Фторид кислорода: фтор электроотрицательнее, С.О. кислорода $+2$!' },
    { f: 'H2O2', group: 'oxides', ans: 'Не оксид (пероксид/фторид)', exp: 'Пероксид водорода — связь O–O, С.О. кислорода $-1$.' },
    { f: 'KO2', group: 'oxides', ans: 'Не оксид (пероксид/фторид)', exp: 'Надпероксид калия, С.О. кислорода $-1/2$.' },
    { f: 'H2SO3', group: 'acids', ans: 'Кислота', exp: 'Слабая/средняя двухосновная неустойчивая кислородсодержащая кислота.' },
    { f: 'H3PO2', group: 'acids', ans: 'Кислота', exp: 'Фосфорноватистая одноосновная кислота.' },
    { f: 'H2SiO3', group: 'acids', ans: 'Кислота', exp: 'Нерастворимая слабая кремниевая кислота.' },
    { f: 'Cu(OH)2', group: 'acids', ans: 'Основание / амф. гидроксид', exp: 'Нерастворимое основание голубого цвета.' },
    { f: 'Al(OH)3', group: 'acids', ans: 'Основание / амф. гидроксид', exp: 'Амфотерный гидроксид — растворяется и в кислотах, и в щелочах.' },
    { f: 'Na2HPO3', group: 'salts', ans: 'Средняя соль', exp: 'Ловушка! $\\ce{H3PO3}$ — двухосновная кислота, поэтому $\\ce{Na2HPO3}$ — <strong>средняя</strong> соль.' },
    { f: 'Ca(HCO3)2', group: 'salts', ans: 'Кислая соль', exp: 'Содержит незамещённый атом водорода в остатке $\\ce{HCO3-}$.' },
    { f: 'NaH2PO4', group: 'salts', ans: 'Кислая соль', exp: 'Дигидрофосфат натрия.' },
    { f: 'FeOHCl', group: 'salts', ans: 'Оснóвная соль', exp: 'Содержит гидроксогруппу $\\ce{OH-}$ вместе с кислотным остатком.' },
    { f: '(CuOH)2CO3', group: 'salts', ans: 'Оснóвная соль', exp: 'Малахит — дигидроксокарбонат меди(II).' },
    { f: 'KAl(SO4)2', group: 'salts', ans: 'Двойная соль', exp: 'Два разных катиона ($\\ce{K+, Al^{3+}}$) и один общий анион ($\\ce{SO4^{2-}}$).' },
    { f: 'CaOCl2', group: 'salts', ans: 'Смешанная соль', exp: '$\\ce{Ca(ClO)Cl}$: один катион и два разных аниона ($\\ce{Cl-}$ и $\\ce{ClO-}$).' },
    { f: 'K3[Fe(CN)6]', group: 'salts', ans: 'Комплексная соль', exp: 'Содержит комплексный анион $[\\ce{Fe(CN)6}]^{3-}$ с координационной связью.' },
    { f: '[Cu(NH3)4]SO4', group: 'salts', ans: 'Комплексная соль', exp: 'Комплексная соль с катионным комплексом $[\\ce{Cu(NH3)4}]^{2+}$.' }
  ];

  /* ===================== DATA: TRAINER 2 (OXIDATION STATE & CN) ===================== */
  var OX_ITEMS = [
    { f: 'K3[Fe(CN)6]', target: 'Fe', mode: 'ox', ans: 3, cn: 6, exp: 'Заряд внутренней сферы $-3$ (уравновешивает $3\\ce{K+}$). Шесть $\\ce{CN-}$ дают $-6$. $x - 6 = -3 \\Rightarrow x = +3$. К.Ч. = 6.' },
    { f: 'K4[Fe(CN)6]', target: 'Fe', mode: 'ox', ans: 2, cn: 6, exp: 'Заряд внутренней сферы $-4$. $x + 6(-1) = -4 \\Rightarrow x = +2$. Жёлтая кровяная соль.' },
    { f: 'Na2[Zn(OH)4]', target: 'Zn', mode: 'ox', ans: 2, cn: 4, exp: 'Заряд $[\\dots]^{2-}$. $x + 4(-1) = -2 \\Rightarrow x = +2$. К.Ч. = 4.' },
    { f: '[Fe(CO)5]', target: 'Fe', mode: 'ox', ans: 0, cn: 5, exp: 'Лиганд $\\ce{CO}$ нейтрален ($q=0$), внешней сферы нет: $x = 0$. К.Ч. = 5.' },
    { f: '[Co(NH3)5Cl]Cl2', target: 'Co', mode: 'ox', ans: 3, cn: 6, exp: 'Внешняя сфера $2\\ce{Cl-}$ ($-2$) → заряд комплекса $+2$. $x + 5(0) + (-1) = +2 \\Rightarrow x = +3$. К.Ч. = $5+1 = 6$.' },
    { f: '[Cu(en)2]SO4', target: 'Cu', mode: 'cn', ans: 4, ox: 2, exp: 'Этилендиамин ($\\text{en}$) — <strong>бидентатный</strong> лиганд (2 донорных атома N)! К.Ч. = $2 \\times 2 = 4$.' },
    { f: 'K2[PtCl6]', target: 'Pt', mode: 'ox', ans: 4, cn: 6, exp: 'Заряд $[\\dots]^{2-}$. $x + 6(-1) = -2 \\Rightarrow x = +4$. К.Ч. = 6.' },
    { f: '[Ag(NH3)2]OH', target: 'Ag', mode: 'cn', ans: 2, ox: 1, exp: 'Два монодентатных лиганда $\\ce{NH3}$ → К.Ч. = 2 (линейная геометрия).' },
    { f: 'K2Cr2O7', target: 'Cr', mode: 'ox', ans: 6, exp: '$2(+1) + 2x + 7(-2) = 0 \\Rightarrow 2x = 12 \\Rightarrow x = +6$.' },
    { f: 'KMnO4', target: 'Mn', mode: 'ox', ans: 7, exp: '$+1 + x + 4(-2) = 0 \\Rightarrow x = +7$.' },
    { f: 'H2O2', target: 'O', mode: 'ox', ans: -1, exp: 'Пероксид водорода: $2(+1) + 2x = 0 \\Rightarrow x = -1$ (связь O–O!).' },
    { f: 'OF2', target: 'O', mode: 'ox', ans: 2, exp: 'Фтор всегда $-1$: $x + 2(-1) = 0 \\Rightarrow x = +2$. Единственное соединение с $\\ce{O^{+2}}$!' },
    { f: 'NaH', target: 'H', mode: 'ox', ans: -1, exp: 'Гидрид металла: $\\ce{Na}$ всегда $+1$, значит водород $-1$.' },
    { f: 'FeS2', target: 'S', mode: 'ox', ans: -1, exp: 'Пирит содержит дисульфид-ион $\\ce{S2^{2-}}$ и $\\ce{Fe^{2+}}$: на каждый атом серы $-1$!' },
    { f: 'HClO4', target: 'Cl', mode: 'ox', ans: 7, exp: '$+1 + x + 4(-2) = 0 \\Rightarrow x = +7$.' },
    { f: 'Na2S2O3', target: 'S', mode: 'ox', ans: 2, exp: 'Средняя формальная С.О. серы в тиосульфате: $2(+1) + 2x + 3(-2) = 0 \\Rightarrow x = +2$.' },
    { f: 'BaO2', target: 'O', mode: 'ox', ans: -1, exp: 'Пероксид бария: $\\ce{Ba}$ в $+2$, значит каждый кислород $-1$.' },
    { f: 'K2[Be(OH)4]', target: 'Be', mode: 'cn', ans: 4, ox: 2, exp: 'Четыре монодентатных гидроксо-лиганда $\\ce{OH-}$ → К.Ч. = 4.' },
    { f: '[Cr(H2O)4Cl2]Cl', target: 'Cr', mode: 'ox', ans: 3, cn: 6, exp: 'Внешний $\\ce{Cl-}$ даёт $-1$ → заряд $[\\dots]^{+1}$. $x + 4(0) + 2(-1) = +1 \\Rightarrow x = +3$.' },
    { f: 'H3PO4', target: 'P', mode: 'ox', ans: 5, exp: '$3(+1) + x + 4(-2) = 0 \\Rightarrow x = +5$.' }
  ];

  /* ===================== DATA: TRAINER 3 (NOMENCLATURE) ===================== */
  var NOM_ITEMS = [
    { f: 'K3[Fe(CN)6]', name: 'гексацианоферрат(III) калия', note: 'красная кровяная соль' },
    { f: 'K4[Fe(CN)6]', name: 'гексацианоферрат(II) калия', note: 'жёлтая кровяная соль' },
    { f: '[Cu(NH3)4](OH)2', name: 'гидроксид тетраамминмеди(II)', note: 'реактив Швейцера' },
    { f: '[Ag(NH3)2]OH', name: 'гидроксид диамминсеребра(I)', note: 'реактив Толленса' },
    { f: 'Na2[Zn(OH)4]', name: 'тетрагидроксоцинкат(II) натрия', note: '' },
    { f: 'K[Al(OH)4]', name: 'тетрагидроксоалюминат(III) калия', note: '' },
    { f: '[Fe(CO)5]', name: 'пентакарбонилжелезо(0)', note: 'нейтральный комплекс' },
    { f: 'K2[PtCl4]', name: 'тетрахлороплатинат(II) калия', note: '' },
    { f: '[Cu(NH3)4]SO4', name: 'сульфат тетраамминмеди(II)', note: '' },
    { f: 'Ca(HCO3)2', name: 'гидрокарбонат кальция', note: 'кислая соль' },
    { f: 'NaH2PO4', name: 'дигидрофосфат натрия', note: 'кислая соль' },
    { f: 'Na2HPO4', name: 'гидрофосфат натрия', note: 'кислая соль' },
    { f: 'FeOHCl', name: 'гидроксохлорид железа(II)', note: 'оснóвная соль' },
    { f: '(CuOH)2CO3', name: 'дигидроксокарбонат меди(II)', note: 'малахит' },
    { f: 'KAl(SO4)2', name: 'сульфат алюминия-калия', note: 'алюмокалиевые квасцы' },
    { f: 'CrO3', name: 'оксид хрома(VI)', note: 'кислотный оксид' },
    { f: 'Mn2O7', name: 'оксид марганца(VII)', note: 'кислотный оксид' },
    { f: 'NaClO4', name: 'перхлорат натрия', note: 'соль хлорной кислоты' },
    { f: 'K2SO3', name: 'сульфит калия', note: 'соль сернистой кислоты' },
    { f: 'NaNO2', name: 'нитрит натрия', note: 'соль азотистой кислоты' }
  ];

  /* ===================== DATA: TRAINER 4 (GENETIC CHAINS) ===================== */
  var CHAINS = [
    {
      title: 'Цепочка железа (со сменой С.О.)',
      nodes: ['Fe', 'FeCl2', 'Fe(OH)2', 'Fe(OH)3', 'Fe2O3'],
      steps: [
        { opts: ['HCl', 'Cl2', 'NaOH', 'H2O'], ans: 'HCl', eq: '\\ce{Fe + 2HCl -> FeCl2 + H2 ^}', type: 'замещение (ОВР)' },
        { opts: ['NaOH', 'H2O', 'O2', 'NaCl'], ans: 'NaOH', eq: '\\ce{FeCl2 + 2NaOH -> Fe(OH)2 v + 2NaCl}', type: 'ионный обмен' },
        { opts: ['O2 + H2O', 'H2', 'HCl', 'CO2'], ans: 'O2 + H2O', eq: '\\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3 v}', type: 'ОВР (буреет на воздухе)' },
        { opts: ['t° (нагревание)', 'NaOH', 'H2O', 'H2'], ans: 't° (нагревание)', eq: '\\ce{2Fe(OH)3 ->[t] Fe2O3 + 3H2O}', type: 'термическое разложение' }
      ]
    },
    {
      title: 'Амфотерная петля алюминия',
      nodes: ['Al', 'Al2O3', 'Na[Al(OH)4]', 'Al(OH)3', 'Al2(SO4)3'],
      steps: [
        { opts: ['O2', 'H2O', 'NaOH', 'CO2'], ans: 'O2', eq: '\\ce{4Al + 3O2 -> 2Al2O3}', type: 'соединение (ОВР)' },
        { opts: ['NaOH + H2O (р-р)', 'H2O', 'HCl', 'CO2'], ans: 'NaOH + H2O (р-р)', eq: '\\ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}', type: 'комплексообразование' },
        { opts: ['CO2 (избыток)', 'NaOH', 'изб. H2SO4', 'O2'], ans: 'CO2 (избыток)', eq: '\\ce{Na[Al(OH)4] + CO2 -> Al(OH)3 v + NaHCO3}', type: 'вытеснение слабой кислотой' },
        { opts: ['H2SO4', 'NaOH', 'SO2', 'H2O'], ans: 'H2SO4', eq: '\\ce{2Al(OH)3 + 3H2SO4 -> Al2(SO4)3 + 6H2O}', type: 'нейтрализация' }
      ]
    },
    {
      title: 'Нерастворимое основание (медь)',
      nodes: ['Cu', 'CuO', 'CuSO4', 'Cu(OH)2', 'CuO'],
      steps: [
        { opts: ['O2 (t°)', 'H2O', 'разб. HCl', 'NaOH'], ans: 'O2 (t°)', eq: '\\ce{2Cu + O2 ->[t] 2CuO}', type: 'окисление' },
        { opts: ['H2SO4 (разб.)', 'Na2SO4', 'SO2', 'H2O'], ans: 'H2SO4 (разб.)', eq: '\\ce{CuO + H2SO4 -> CuSO4 + H2O}', type: 'кислотно-основное' },
        { opts: ['NaOH', 'H2O', 'H2SO4', 'CO2'], ans: 'NaOH', eq: '\\ce{CuSO4 + 2NaOH -> Cu(OH)2 v + Na2SO4}', type: 'ионный обмен' },
        { opts: ['t° (нагревание)', 'H2', 'HCl', 'NaOH'], ans: 't° (нагревание)', eq: '\\ce{Cu(OH)2 ->[t] CuO + H2O}', type: 'разложение' }
      ]
    },
    {
      title: 'Генетический ряд серы',
      nodes: ['S', 'SO2', 'SO3', 'H2SO4', 'BaSO4'],
      steps: [
        { opts: ['O2 (t°)', 'H2O', 'H2', 'NaOH'], ans: 'O2 (t°)', eq: '\\ce{S + O2 ->[t] SO2 ^}', type: 'горение (ОВР)' },
        { opts: ['O2 (V2O5, t°)', 'H2O', 'Cl2', 'CO2'], ans: 'O2 (V2O5, t°)', eq: '\\ce{2SO2 + O2 <=>[V2O5, t] 2SO3}', type: 'каталитическое окисление' },
        { opts: ['H2O', 'NaOH', 'BaCl2', 'HCl'], ans: 'H2O', eq: '\\ce{SO3 + H2O -> H2SO4}', type: 'гидратация кислотного оксида' },
        { opts: ['BaCl2', 'BaO', 'NaCl', 'CaCO3'], ans: 'BaCl2', eq: '\\ce{H2SO4 + BaCl2 -> BaSO4 v + 2HCl}', type: 'качественная реакция на SO₄²⁻' }
      ]
    },
    {
      title: 'Кремний: обход нерастворимой кислоты',
      nodes: ['Si', 'SiO2', 'Na2SiO3', 'H2SiO3', 'SiO2'],
      steps: [
        { opts: ['O2 (t°)', 'H2O', 'HCl', 'HF'], ans: 'O2 (t°)', eq: '\\ce{Si + O2 ->[t] SiO2}', type: 'окисление' },
        { opts: ['NaOH (сплав)', 'NaCl', 'H2O', 'Na2SO4'], ans: 'NaOH (сплав)', eq: '\\ce{SiO2 + 2NaOH ->[t] Na2SiO3 + H2O}', type: 'кислотно-основное' },
        { opts: ['HCl', 'H2O', 'NaOH', 'O2'], ans: 'HCl', eq: '\\ce{Na2SiO3 + 2HCl -> H2SiO3 v + 2NaCl}', type: 'вытеснение слабой кислоты' },
        { opts: ['t° (нагревание)', 'HF', 'NaOH', 'H2'], ans: 't° (нагревание)', eq: '\\ce{H2SiO3 ->[t] SiO2 + H2O}', type: 'разложение' }
      ]
    },
    {
      title: 'Карбонатная лестница кальция',
      nodes: ['CaCO3', 'CaO', 'Ca(OH)2', 'CaCO3', 'Ca(HCO3)2'],
      steps: [
        { opts: ['t° (обжиг)', 'H2O', 'HCl', 'CO2'], ans: 't° (обжиг)', eq: '\\ce{CaCO3 ->[t] CaO + CO2 ^}', type: 'термическое разложение' },
        { opts: ['H2O', 'CO2', 'HCl', 'NaOH'], ans: 'H2O', eq: '\\ce{CaO + H2O -> Ca(OH)2}', type: 'гашение извести' },
        { opts: ['CO2 (недост.)', 'Na2CO3', 'HCl', 'O2'], ans: 'CO2 (недост.)', eq: '\\ce{Ca(OH)2 + CO2 -> CaCO3 v + H2O}', type: 'ионный обмен' },
        { opts: ['CO2 + H2O (изб.)', 'CaO', 'HCl', 't°'], ans: 'CO2 + H2O (изб.)', eq: '\\ce{CaCO3 + CO2 + H2O -> Ca(HCO3)2}', type: 'образование кислой соли' }
      ]
    },
    {
      title: 'Цинк (разветвлённая из лекции)',
      nodes: ['Zn', 'ZnO', 'ZnCl2', 'Zn(OH)2', 'Na2[Zn(OH)4]', 'Zn(OH)2', 'ZnSO4'],
      bypasses: [
        { label: 'Zn → Na₂[Zn(OH)₄]', eq: '\\ce{Zn + 2NaOH + 2H2O -> Na2[Zn(OH)4] + H2 ^}' },
        { label: 'ZnO → Na₂[Zn(OH)₄]', eq: '\\ce{ZnO + 2NaOH + H2O -> Na2[Zn(OH)4]}' },
        { label: 'Zn(OH)₂ → ZnO', eq: '\\ce{Zn(OH)2 ->[t] ZnO + H2O}' },
        { label: 'Zn(OH)₂ → Na₂ZnO₂ (сплав)', eq: '\\ce{Zn(OH)2 + 2NaOH ->[t] Na2ZnO2 + 2H2O}' }
      ],
      steps: [
        { opts: ['O2 (t°)', 'H2O', 'NaOH', 'CO2'], ans: 'O2 (t°)', eq: '\\ce{2Zn + O2 ->[t] 2ZnO}', type: 'окисление (амф. оксид)' },
        { opts: ['HCl', 'H2O', 'NaCl', 'NaOH'], ans: 'HCl', eq: '\\ce{ZnO + 2HCl -> ZnCl2 + H2O}', type: 'кислотно-основное' },
        { opts: ['NaOH (недост.)', 'H2O', 'HCl', 'O2'], ans: 'NaOH (недост.)', eq: '\\ce{ZnCl2 + 2NaOH -> Zn(OH)2 v + 2NaCl}', type: 'осаждение амф. гидроксида' },
        { opts: ['NaOH (изб.)', 'CO2', 'H2SO4', 'H2O'], ans: 'NaOH (изб.)', eq: '\\ce{Zn(OH)2 + 2NaOH -> Na2[Zn(OH)4]}', type: 'комплексообразование' },
        { opts: ['CO2 (или 2HCl)', 'NaOH', 'O2', 'H2O'], ans: 'CO2 (или 2HCl)', eq: '\\ce{Na2[Zn(OH)4] + 2CO2 -> Zn(OH)2 v + 2NaHCO3}', type: 'разрушение комплекса' },
        { opts: ['H2SO4', 'NaOH', 'Na2SO4', 'SO2'], ans: 'H2SO4', eq: '\\ce{Zn(OH)2 + H2SO4 -> ZnSO4 + 2H2O}', type: 'нейтрализация' }
      ]
    }
  ];

  /* ===================== DATA: OXIDE BLITZ (WATER & PAIRS) ===================== */
  var OXIDE_WATER_BLITZ = [
    { f: 'CaO', reacts: true, exp: '$\\ce{CaO + H2O -> Ca(OH)2}$ — оксид щёлочноземельного металла.' },
    { f: 'Na2O', reacts: true, exp: '$\\ce{Na2O + H2O -> 2NaOH}$ — оксид щелочного металла.' },
    { f: 'K2O', reacts: true, exp: '$\\ce{K2O + H2O -> 2KOH}$ — образуется щёлочь.' },
    { f: 'SiO2', reacts: false, exp: 'Исключение! $\\ce{SiO2}$ — кислотный оксид, но с водой <strong>не реагирует</strong>.' },
    { f: 'CuO', reacts: false, exp: '$\\ce{Cu(OH)2}$ нерастворимо, поэтому $\\ce{CuO}$ с водой <strong>не реагирует</strong>.' },
    { f: 'FeO', reacts: false, exp: '$\\ce{Fe(OH)2}$ нерастворимо — с водой реакции нет.' },
    { f: 'P2O5', reacts: true, exp: '$\\ce{P2O5 + 3H2O ->[t] 2H3PO4}$ — бурно реагирует с водой.' },
    { f: 'CrO3', reacts: true, exp: '$\\ce{CrO3 + H2O -> H2CrO4}$ — кислотный оксид хрома(VI).' },
    { f: 'SO2', reacts: true, exp: '$\\ce{SO2 + H2O <=> H2SO3}$ — обратимо с образованием сернистой кислоты.' },
    { f: 'SO3', reacts: true, exp: '$\\ce{SO3 + H2O -> H2SO4}$ — экзотермическая гидратация.' },
    { f: 'Al2O3', reacts: false, exp: 'Амфотерные оксиды с водой <strong>никогда не реагируют</strong>.' },
    { f: 'ZnO', reacts: false, exp: 'Амфотерный оксид — в воде не растворим и не реагирует.' },
    { f: 'CO', reacts: false, exp: 'Несолеобразующий оксид — с водой не реагирует.' },
    { f: 'NO', reacts: false, exp: 'Несолеобразующий оксид — с водой не реагирует.' },
    { f: 'Mn2O7', reacts: true, exp: '$\\ce{Mn2O7 + H2O -> 2HMnO4}$ — сильная марганцевая кислота.' }
  ];

  var OXIDE_PAIR_BLITZ = [
    { a: 'CaO', b: 'K2O', reacts: false, exp: 'Оба оксида оснóвные — реакции нет.' },
    { a: 'CaO', b: 'SO3', reacts: true, exp: '$\\ce{CaO + SO3 -> CaSO4}$ (оснóвный + кислотный).' },
    { a: 'K2O', b: 'SO3', reacts: true, exp: '$\\ce{K2O + SO3 -> K2SO4}$ (оснóвный + кислотный).' },
    { a: 'CaO', b: 'Al2O3', reacts: true, exp: '$\\ce{CaO + Al2O3 ->[t] Ca(AlO2)2}$ (сплавление с амфотерным оксидом).' },
    { a: 'K2O', b: 'Al2O3', reacts: true, exp: '$\\ce{K2O + Al2O3 ->[t] 2KAlO2}$ (сплавление с амфотерным оксидом).' },
    { a: 'Al2O3', b: 'SO3', reacts: true, exp: '$\\ce{Al2O3 + 3SO3 -> Al2(SO4)3}$ (амфотерный + кислотный).' },
    { a: 'Na2O', b: 'SO3', reacts: true, exp: '$\\ce{Na2O + SO3 -> Na2SO4}$ (оснóвный + кислотный).' },
    { a: 'CuO', b: 'P2O5', reacts: true, exp: '$\\ce{3CuO + P2O5 ->[t] Cu3(PO4)2}$ (оснóвный + кислотный).' },
    { a: 'ZnO', b: 'K2O', reacts: true, exp: '$\\ce{ZnO + K2O ->[t] K2ZnO2}$ (амфотерный + оснóвный).' },
    { a: 'ZnO', b: 'CO', reacts: false, exp: '$\\ce{CO}$ — несолеобразующий (возможна лишь ОВР восстановления до Zn при высоком $t$).' },
    { a: 'SiO2', b: 'SO3', reacts: false, exp: 'Оба оксида кислотные — реакции нет.' },
    { a: 'FeO', b: 'CaO', reacts: false, exp: 'Оба оксида оснóвные — реакции нет.' }
  ];

  /* ===================== RENDER: TRAINER 1 (CLASSIFY + OXIDE BLITZ) ===================== */
  var clsFilter = 'all';
  var clsMode = 'classify'; // classify | water | pairs
  var clsPool = [];
  var clsIdx = 0;
  var clsAnswered = false;
  var waterPool = [];
  var waterIdx = 0;
  var pairPool = [];
  var pairIdx = 0;

  function renderClassify(main) {
    var st = getStat('classify');
    var modeTabs =
      '<div class="tabs-bar" style="margin-bottom:14px">' +
        [['classify', 'Классификация веществ'], ['water', 'Блиц: оксид + вода?'], ['pairs', 'Блиц: попарно?']].map(function (m) {
          return '<button type="button" class="tab-btn' + (clsMode === m[0] ? ' active' : '') + '" data-cls-mode="' + m[0] + '">' + m[1] + '</button>';
        }).join('') +
      '</div>';

    if (clsMode === 'water' || clsMode === 'pairs') {
      var isWater = (clsMode === 'water');
      if (isWater && !waterPool.length) { waterPool = shuffle(OXIDE_WATER_BLITZ); waterIdx = 0; }
      if (!isWater && !pairPool.length) { pairPool = shuffle(OXIDE_PAIR_BLITZ); pairIdx = 0; }
      var itemB = isWater ? waterPool[waterIdx % waterPool.length] : pairPool[pairIdx % pairPool.length];
      var poolLen = isWater ? waterPool.length : pairPool.length;
      var curNum = ((isWater ? waterIdx : pairIdx) % poolLen) + 1;
      var heroExpr = isWater ? '$\\ce{' + itemB.f + ' + H2O}$' : '$\\ce{' + itemB.a + ' + ' + itemB.b + '}$';
      var heroSub = isWater ? 'Идёт ли реакция с водой при обычных условиях / нагревании?' : 'Взаимодействуют ли эти два оксида между собой?';

      main.innerHTML =
        '<div class="page-header">' +
          '<h1>Тренажёр: классы соединений и блиц по оксидам</h1>' +
          '<p>Отработка классификации, реакций оксидов с водой ($\\ce{SiO2, CuO, CrO3, P2O5}$) и попарного взаимодействия.</p>' +
        '</div>' +
        modeTabs +
        '<div class="trainer-shell">' +
          '<div class="trainer-stats">' +
            '<span>Верно: <strong id="st-ok">' + st.correct + '</strong> / <strong id="st-tot">' + st.total + '</strong></span>' +
            '<span>Серия: <strong id="st-str">' + st.streak + '</strong></span>' +
            '<span>Вопрос ' + curNum + ' из ' + poolLen + '</span>' +
          '</div>' +
          '<div class="trainer-formula-hero"><div>' + heroExpr + '</div><div class="trainer-formula-sub">' + heroSub + '</div></div>' +
          '<div class="fc-controls" id="bl-opts">' +
            '<button type="button" class="btn btn-success" style="min-width:140px" data-bl-ans="true">Да, реагирует</button>' +
            '<button type="button" class="btn btn-danger" style="min-width:140px" data-bl-ans="false">Нет, не идёт</button>' +
          '</div>' +
          '<div id="cls-feedback"></div>' +
          '<div style="display:flex;justify-content:flex-end;margin-top:16px">' +
            '<button id="bl-next" type="button" class="btn btn-primary">Далее →</button>' +
          '</div>' +
        '</div>';

      var blDone = false;
      main.querySelectorAll('[data-cls-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () { clsMode = this.getAttribute('data-cls-mode'); renderClassify(main); });
      });
      main.querySelectorAll('[data-bl-ans]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (blDone) return;
          blDone = true;
          var pick = (this.getAttribute('data-bl-ans') === 'true');
          var ok = (pick === itemB.reacts);
          var ns = updateStat('classify', ok);
          document.getElementById('st-ok').textContent = ns.correct;
          document.getElementById('st-tot').textContent = ns.total;
          document.getElementById('st-str').textContent = ns.streak;
          main.querySelectorAll('[data-bl-ans]').forEach(function (b) { b.disabled = true; });
          var fb = document.getElementById('cls-feedback');
          fb.innerHTML = '<div class="quiz-explanation' + (ok ? '' : ' is-wrong') + '" style="margin-top:14px">' +
            '<strong>' + (ok ? 'Верно!' : 'Ошибка. Правильный ответ: ' + (itemB.reacts ? 'ДА' : 'НЕТ') + '.') + '</strong> ' + itemB.exp +
          '</div>';
          if (window.renderChemMath) window.renderChemMath(fb);
        });
      });
      document.getElementById('bl-next').addEventListener('click', function () {
        if (isWater) waterIdx++; else pairIdx++;
        renderClassify(main);
      });
      if (window.renderChemMath) window.renderChemMath(main);
      return;
    }

    if (!clsPool.length) resetClassifyPool();
    var item = clsPool[clsIdx % clsPool.length];

    // Build 4 smart options: correct + 3 distractors from similar or random
    var sameChoices = CLASSIFY_CATEGORIES.filter(function (c) { return c !== item.ans; });
    var opts = shuffle([item.ans].concat(shuffle(sameChoices).slice(0, 3)));

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Тренажёр: классы соединений и блиц по оксидам</h1>' +
        '<p>Определяйте класс вещества, включая амфотерные, несолеобразующие оксиды, пероксиды и все 6 типов солей.</p>' +
      '</div>' +
      modeTabs +
      '<div class="filter-bar">' +
        [['all', 'Все'], ['oxides', 'Оксиды и ловушки'], ['acids', 'Кислоты/основания'], ['salts', 'Все типы солей']].map(function (p) {
          return '<button type="button" class="chip' + (clsFilter === p[0] ? ' active' : '') + '" data-cls-f="' + p[0] + '">' + p[1] + '</button>';
        }).join('') +
      '</div>' +
      '<div class="trainer-shell">' +
        '<div class="trainer-stats">' +
          '<span>Верно: <strong id="st-ok">' + st.correct + '</strong> / <strong id="st-tot">' + st.total + '</strong></span>' +
          '<span>Серия: <strong id="st-str">' + st.streak + '</strong> (лучшая: ' + st.bestStreak + ')</span>' +
          '<span>Вопрос ' + ((clsIdx % clsPool.length) + 1) + ' из ' + clsPool.length + '</span>' +
        '</div>' +
        '<div class="trainer-formula-hero">' +
          '<div>$\\ce{' + item.f + '}$</div>' +
          '<div class="trainer-formula-sub">К какому классу относится это соединение?</div>' +
        '</div>' +
        '<div class="trainer-options" id="cls-opts">' +
          opts.map(function (o) {
            return '<button type="button" class="quiz-opt" data-opt="' + o.replace(/"/g, '&quot;') + '">' + o + '</button>';
          }).join('') +
        '</div>' +
        '<div id="cls-feedback"></div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:16px">' +
          '<button id="cls-next" type="button" class="btn btn-primary">Следующее вещество →</button>' +
        '</div>' +
      '</div>';

    clsAnswered = false;
    main.querySelectorAll('[data-cls-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () { clsMode = this.getAttribute('data-cls-mode'); renderClassify(main); });
    });
    main.querySelectorAll('[data-cls-f]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clsFilter = this.getAttribute('data-cls-f');
        resetClassifyPool();
        renderClassify(main);
      });
    });

    main.querySelectorAll('#cls-opts .quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (clsAnswered) return;
        clsAnswered = true;
        var chosen = this.getAttribute('data-opt');
        var ok = (chosen === item.ans);
        var ns = updateStat('classify', ok);
        main.querySelectorAll('#cls-opts .quiz-opt').forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-opt') === item.ans) b.classList.add('correct');
          else if (b === btn && !ok) b.classList.add('wrong');
        });
        document.getElementById('st-ok').textContent = ns.correct;
        document.getElementById('st-tot').textContent = ns.total;
        document.getElementById('st-str').textContent = ns.streak;
        var fb = document.getElementById('cls-feedback');
        fb.innerHTML = '<div class="quiz-explanation' + (ok ? '' : ' is-wrong') + '" style="margin-top:14px">' +
          '<strong>' + (ok ? 'Верно!' : 'Ошибка. Правильный ответ: ' + item.ans + '.') + '</strong> ' + item.exp +
        '</div>';
        if (window.renderChemMath) window.renderChemMath(fb);
      });
    });

    document.getElementById('cls-next').addEventListener('click', function () {
      clsIdx++;
      renderClassify(main);
    });

    if (window.renderChemMath) window.renderChemMath(main);
  }

  function resetClassifyPool() {
    var base = clsFilter === 'all' ? CLASSIFY_ITEMS : CLASSIFY_ITEMS.filter(function (i) { return i.group === clsFilter; });
    clsPool = shuffle(base);
    clsIdx = 0;
  }

  /* ===================== RENDER: TRAINER 2 (OX STATE & CN) ===================== */
  var oxPool = [];
  var oxIdx = 0;
  var oxDone = false;

  function renderOxState(main) {
    if (!oxPool.length) { oxPool = shuffle(OX_ITEMS); oxIdx = 0; }
    var item = oxPool[oxIdx % oxPool.length];
    var st = getStat('oxstate');
    var promptText = item.mode === 'cn'
      ? 'Определите <strong>координационное число (К.Ч.)</strong> атома $\\ce{' + item.target + '}$'
      : 'Определите <strong>степень окисления (С.О.)</strong> элемента $\\ce{' + item.target + '}$';

    var quickChoices = item.mode === 'cn' ? [2, 3, 4, 5, 6] : [-2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Тренажёр: С.О. и координационное число</h1>' +
        '<p>Расчёт степени окисления в комплексах, пероксидах, гидридах, фториде кислорода и определение К.Ч. с учётом дентатности.</p>' +
      '</div>' +
      '<div class="trainer-shell">' +
        '<div class="trainer-stats">' +
          '<span>Верно: <strong id="ox-ok">' + st.correct + '</strong> / <strong id="ox-tot">' + st.total + '</strong></span>' +
          '<span>Серия: <strong id="ox-str">' + st.streak + '</strong> (лучшая: ' + st.bestStreak + ')</span>' +
          '<span>Задание ' + ((oxIdx % oxPool.length) + 1) + ' из ' + oxPool.length + '</span>' +
        '</div>' +
        '<div class="trainer-formula-hero">' +
          '<div>$\\ce{' + item.f + '}$</div>' +
          '<div class="trainer-formula-sub">' + promptText + '</div>' +
        '</div>' +
        '<div class="fc-controls" id="ox-choices">' +
          quickChoices.map(function (n) {
            var lbl = (item.mode === 'ox' && n > 0) ? ('+' + n) : String(n);
            return '<button type="button" class="btn mono" style="min-width:52px" data-ox-val="' + n + '">' + lbl + '</button>';
          }).join('') +
        '</div>' +
        '<div id="ox-feedback"></div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:16px">' +
          '<button id="ox-next" type="button" class="btn btn-primary">Следующая формула →</button>' +
        '</div>' +
      '</div>';

    oxDone = false;
    main.querySelectorAll('[data-ox-val]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (oxDone) return;
        oxDone = true;
        var val = parseInt(this.getAttribute('data-ox-val'), 10);
        var ok = (val === item.ans);
        var ns = updateStat('oxstate', ok);
        main.querySelectorAll('[data-ox-val]').forEach(function (b) {
          b.disabled = true;
          var bv = parseInt(b.getAttribute('data-ox-val'), 10);
          if (bv === item.ans) b.classList.add('btn-success');
          else if (b === btn && !ok) b.classList.add('btn-danger');
        });
        document.getElementById('ox-ok').textContent = ns.correct;
        document.getElementById('ox-tot').textContent = ns.total;
        document.getElementById('ox-str').textContent = ns.streak;
        var ansLabel = (item.mode === 'ox' && item.ans > 0) ? ('+' + item.ans) : String(item.ans);
        var fb = document.getElementById('ox-feedback');
        fb.innerHTML = '<div class="quiz-explanation' + (ok ? '' : ' is-wrong') + '" style="margin-top:14px">' +
          '<strong>' + (ok ? 'Точно!' : 'Неверно. Ответ: ' + ansLabel + '.') + '</strong> ' + item.exp +
        '</div>';
        if (window.renderChemMath) window.renderChemMath(fb);
      });
    });

    document.getElementById('ox-next').addEventListener('click', function () {
      oxIdx++;
      renderOxState(main);
    });

    if (window.renderChemMath) window.renderChemMath(main);
  }

  /* ===================== RENDER: TRAINER 3 (NOMENCLATURE) ===================== */
  var nomDir = 'f2n'; // f2n | n2f | mix
  var nomPool = [];
  var nomIdx = 0;

  function renderNomenclature(main) {
    if (!nomPool.length) { nomPool = shuffle(NOM_ITEMS); nomIdx = 0; }
    var item = nomPool[nomIdx % nomPool.length];
    var st = getStat('nomenclature');
    var dir = nomDir === 'mix' ? (Math.random() < 0.5 ? 'f2n' : 'n2f') : nomDir;
    var distractors = shuffle(NOM_ITEMS.filter(function (x) { return x.f !== item.f; })).slice(0, 3);
    var opts = shuffle([item].concat(distractors));

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Тренажёр: номенклатура ИЮПАК</h1>' +
        '<p>Отработка названий комплексных соединений, кислых/основных/двойных солей и оксидов в обе стороны.</p>' +
      '</div>' +
      '<div class="filter-bar">' +
        [['f2n', 'Формула → Название'], ['n2f', 'Название → Формула'], ['mix', 'Случайно']].map(function (p) {
          return '<button type="button" class="chip' + (nomDir === p[0] ? ' active' : '') + '" data-nom-d="' + p[0] + '">' + p[1] + '</button>';
        }).join('') +
      '</div>' +
      '<div class="trainer-shell">' +
        '<div class="trainer-stats">' +
          '<span>Верно: <strong id="nom-ok">' + st.correct + '</strong> / <strong id="nom-tot">' + st.total + '</strong></span>' +
          '<span>Серия: <strong id="nom-str">' + st.streak + '</strong></span>' +
          '<span>Вопрос ' + ((nomIdx % nomPool.length) + 1) + ' из ' + nomPool.length + '</span>' +
        '</div>' +
        '<div class="trainer-formula-hero">' +
          (dir === 'f2n'
            ? '<div>$\\ce{' + item.f + '}$</div><div class="trainer-formula-sub">Выберите верное систематическое название</div>'
            : '<div style="font-size:1.3rem">' + item.name + '</div><div class="trainer-formula-sub">Выберите соответствующую формулу</div>') +
        '</div>' +
        '<div class="trainer-options" id="nom-opts">' +
          opts.map(function (o) {
            return '<button type="button" class="quiz-opt" data-nom-f="' + o.f + '">' +
              (dir === 'f2n' ? o.name : '$\\ce{' + o.f + '}$') +
            '</button>';
          }).join('') +
        '</div>' +
        '<div id="nom-feedback"></div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:16px">' +
          '<button id="nom-next" type="button" class="btn btn-primary">Далее →</button>' +
        '</div>' +
      '</div>';

    var answered = false;
    main.querySelectorAll('[data-nom-d]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        nomDir = this.getAttribute('data-nom-d');
        renderNomenclature(main);
      });
    });

    main.querySelectorAll('#nom-opts .quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (answered) return;
        answered = true;
        var ok = (this.getAttribute('data-nom-f') === item.f);
        var ns = updateStat('nomenclature', ok);
        main.querySelectorAll('#nom-opts .quiz-opt').forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-nom-f') === item.f) b.classList.add('correct');
          else if (b === btn && !ok) b.classList.add('wrong');
        });
        document.getElementById('nom-ok').textContent = ns.correct;
        document.getElementById('nom-tot').textContent = ns.total;
        document.getElementById('nom-str').textContent = ns.streak;
        var fb = document.getElementById('nom-feedback');
        fb.innerHTML = '<div class="quiz-explanation' + (ok ? '' : ' is-wrong') + '" style="margin-top:14px">' +
          '<strong>' + (ok ? 'Верно!' : 'Ошибка.') + '</strong> $\\ce{' + item.f + '}$ — <strong>' + item.name + '</strong>' +
          (item.note ? ' (' + item.note + ')' : '') + '.' +
        '</div>';
        if (window.renderChemMath) window.renderChemMath(fb);
      });
    });

    document.getElementById('nom-next').addEventListener('click', function () {
      nomIdx++;
      renderNomenclature(main);
    });

    if (window.renderChemMath) window.renderChemMath(main);
  }

  /* ===================== RENDER: TRAINER 4 (GENETIC CHAINS) ===================== */
  var chIdx = 0;
  var chStep = 0;
  var chSolvedEqs = [];

  function renderChains(main) {
    var chain = CHAINS[chIdx % CHAINS.length];
    var doneAll = chStep >= chain.steps.length;
    var cur = !doneAll ? chain.steps[chStep] : null;
    var st = getStat('chains');

    var strip = chain.nodes.map(function (n, i) {
      var nodeCls = 'chain-node';
      if (i < chStep || doneAll) nodeCls += ' is-done';
      else if (i === chStep) nodeCls += ' is-current';
      var out = '<span class="' + nodeCls + '">$\\ce{' + n + '}$</span>';
      if (i < chain.steps.length) {
        var arrowLabel = i < chStep ? chain.steps[i].ans : (i === chStep ? '?' : '');
        out += '<span class="chain-arrow' + (i === chStep ? ' is-active' : '') + '"><span>' + arrowLabel + '</span><span>⟶</span></span>';
      }
      return out;
    }).join('');

    var body = '';
    if (!doneAll) {
      var opts = shuffle(cur.opts);
      body =
        '<p style="text-align:center;margin:0 0 12px">Шаг ' + (chStep + 1) + ' из ' + chain.steps.length + ': выберите реагент / условие для перехода <strong>$\\ce{' + chain.nodes[chStep] + ' -> ' + chain.nodes[chStep + 1] + '}$</strong></p>' +
        '<div class="trainer-options" id="ch-opts">' +
          opts.map(function (o) {
            return '<button type="button" class="quiz-opt" data-ch-opt="' + o.replace(/"/g, '&quot;') + '">' + o + '</button>';
          }).join('') +
        '</div>' +
        '<div id="ch-feedback"></div>';
    } else {
      body =
        '<div class="callout ok">' +
          '<strong class="callout-title">Цепочка полностью собрана!</strong>' +
          'Отличная работа. Выберите следующую цепочку выше или повторите эту.' +
        '</div>' +
        '<div style="display:flex;gap:10px;justify-content:center">' +
          '<button id="ch-restart" type="button" class="btn">Пройти заново</button>' +
          '<button id="ch-next-chain" type="button" class="btn btn-primary">Следующая цепочка →</button>' +
        '</div>';
    }

    var solvedHtml = chSolvedEqs.length
      ? '<div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border)"><h3 style="margin:0 0 8px;font-size:0.95rem;color:var(--accent-light)">Выполненные реакции:</h3><ul style="margin:0;padding-left:18px">' +
          chSolvedEqs.map(function (e) { return '<li style="margin-bottom:5px">$' + e.eq + '$ <span style="color:var(--text-muted);font-size:0.82rem">— ' + e.type + '</span></li>'; }).join('') +
        '</ul></div>'
      : '';

    var bypassHtml = (chain.bypasses && chain.bypasses.length)
      ? '<div class="callout info" style="margin-top:16px"><strong class="callout-title">Обходные переходы (ветвления):</strong><ul style="margin:4px 0 0;padding-left:18px">' +
          chain.bypasses.map(function (b) { return '<li><strong>' + b.label + ':</strong> $' + b.eq + '$</li>'; }).join('') +
        '</ul></div>'
      : '';

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Тренажёр: генетические цепочки</h1>' +
        '<p>Пошаговая сборка цепочек превращений: подберите реагент и изучите уравненное уравнение с типом реакции.</p>' +
      '</div>' +
      '<div class="filter-bar">' +
        CHAINS.map(function (c, i) {
          return '<button type="button" class="chip' + (i === chIdx ? ' active' : '') + '" data-ch-sel="' + i + '">' + c.title + '</button>';
        }).join('') +
      '</div>' +
      '<div class="trainer-shell">' +
        '<div class="trainer-stats">' +
          '<span>Успешных шагов: <strong>' + st.correct + '</strong> / <strong>' + st.total + '</strong></span>' +
          '<span>Цепочка: <strong>' + chain.title + '</strong></span>' +
        '</div>' +
        '<div class="chain-strip">' + strip + '</div>' +
        body +
        bypassHtml +
        solvedHtml +
      '</div>';

    main.querySelectorAll('[data-ch-sel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        chIdx = parseInt(this.getAttribute('data-ch-sel'), 10);
        chStep = 0;
        chSolvedEqs = [];
        renderChains(main);
      });
    });

    if (!doneAll) {
      var locked = false;
      main.querySelectorAll('[data-ch-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (locked) return;
          var pick = this.getAttribute('data-ch-opt');
          var ok = (pick === cur.ans);
          updateStat('chains', ok);
          if (ok) {
            locked = true;
            this.classList.add('correct');
            chSolvedEqs.push(cur);
            chStep++;
            setTimeout(function () { renderChains(main); }, 650);
          } else {
            this.classList.add('wrong');
            this.disabled = true;
            var fb = document.getElementById('ch-feedback');
            fb.innerHTML = '<div class="quiz-explanation is-wrong" style="margin-top:12px">Не подходит — подумайте о растворимости, С.О. и условиях реакции и попробуйте другой вариант.</div>';
          }
        });
      });
    } else {
      document.getElementById('ch-restart').addEventListener('click', function () {
        chStep = 0; chSolvedEqs = []; renderChains(main);
      });
      document.getElementById('ch-next-chain').addEventListener('click', function () {
        chIdx = (chIdx + 1) % CHAINS.length; chStep = 0; chSolvedEqs = []; renderChains(main);
      });
    }

    if (window.renderChemMath) window.renderChemMath(main);
  }

  /* ===================== RENDER: FLASHCARDS ===================== */
  var fcTopic = 'all';
  var fcMode = 'all'; // all | repeat | know
  var fcList = [];
  var fcIndex = 0;
  var fcFlipped = false;

  function getAllFlashcards() {
    var topics = (window.CHEM_TOPICS || []).slice().sort(function (a, b) { return a.number - b.number; });
    var out = [];
    topics.forEach(function (t) {
      (t.flashcards || []).forEach(function (card) {
        out.push({
          id: card.id,
          topicId: t.id,
          topicNum: t.number,
          topicTitle: t.title,
          frontHtml: card.frontHtml,
          backHtml: card.backHtml
        });
      });
    });
    return out;
  }

  function rebuildFcList(doShuffle) {
    var state = loadJSON(LS_FC, {});
    var all = getAllFlashcards();
    var filtered = all.filter(function (c) {
      if (fcTopic !== 'all' && c.topicId !== fcTopic) return false;
      var s = state[c.id] || 'new';
      if (fcMode === 'repeat' && s !== 'repeat') return false;
      if (fcMode === 'know' && s !== 'know') return false;
      return true;
    });
    fcList = doShuffle ? shuffle(filtered) : filtered;
    fcIndex = 0;
    fcFlipped = false;
  }

  function renderFlashcards(main) {
    var topics = (window.CHEM_TOPICS || []).slice().sort(function (a, b) { return a.number - b.number; });
    var fcState = loadJSON(LS_FC, {});
    var all = getAllFlashcards();
    var knowCount = all.filter(function (c) { return fcState[c.id] === 'know'; }).length;
    var repCount = all.filter(function (c) { return fcState[c.id] === 'repeat'; }).length;

    if (!fcList.length && fcMode === 'all' && fcTopic === 'all') {
      rebuildFcList(false);
    }

    var cardHtml = '';
    if (fcList.length) {
      var c = fcList[fcIndex % fcList.length];
      var mark = fcState[c.id] || 'new';
      var markBadge = mark === 'know' ? '✓ знаю' : (mark === 'repeat' ? '↻ повторить' : 'новая');
      cardHtml =
        '<div class="flashcard-stage">' +
          '<div id="fc-card" class="flashcard' + (fcFlipped ? ' flipped' : '') + '" role="button" tabindex="0" aria-label="Перевернуть карточку">' +
            '<div class="flashcard-face">' +
              '<div class="fc-meta"><span>Тема ' + c.topicNum + ': ' + c.topicTitle + '</span><span>' + markBadge + '</span></div>' +
              '<div class="fc-content">' + c.frontHtml + '</div>' +
              '<div class="fc-hint">Нажмите или пробел, чтобы увидеть ответ</div>' +
            '</div>' +
            '<div class="flashcard-face flashcard-back">' +
              '<div class="fc-meta"><span>Ответ</span><span>' + ((fcIndex % fcList.length) + 1) + ' / ' + fcList.length + '</span></div>' +
              '<div class="fc-content">' + c.backHtml + '</div>' +
              '<div class="fc-hint">1 — повторить · 2 — знаю · ←/→ навигация</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="fc-controls">' +
          '<button id="fc-prev" type="button" class="btn">← Назад</button>' +
          '<button id="fc-repeat" type="button" class="btn btn-warning">↻ Повторить (1)</button>' +
          '<button id="fc-know" type="button" class="btn btn-success">✓ Знаю (2)</button>' +
          '<button id="fc-next" type="button" class="btn">Вперёд →</button>' +
        '</div>';
    } else {
      cardHtml = '<div class="card" style="text-align:center;padding:36px"><p style="margin:0;color:var(--text-muted)">В выбранном фильтре пока нет карточек. Смените фильтр на «Все».</p></div>';
    }

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Флеш-карточки</h1>' +
        '<p>Активное запоминание формул, исключений и определений из всех 8 тем. Знаю: <strong>' + knowCount + '</strong> / ' + all.length + ' · Повторить: <strong>' + repCount + '</strong></p>' +
      '</div>' +
      '<div class="filter-bar">' +
        '<select id="fc-topic-sel" class="text-input" style="padding:7px 12px;min-width:210px;font-size:0.86rem">' +
          '<option value="all"' + (fcTopic === 'all' ? ' selected' : '') + '>Все темы (' + all.length + ')</option>' +
          topics.map(function (t) {
            return '<option value="' + t.id + '"' + (fcTopic === t.id ? ' selected' : '') + '>Тема ' + t.number + ': ' + t.title + '</option>';
          }).join('') +
        '</select>' +
        [['all', 'Все'], ['repeat', 'На повторение (' + repCount + ')'], ['know', 'Знаю (' + knowCount + ')']].map(function (m) {
          return '<button type="button" class="chip' + (fcMode === m[0] ? ' active' : '') + '" data-fc-mode="' + m[0] + '">' + m[1] + '</button>';
        }).join('') +
        '<button id="fc-shuffle" type="button" class="btn btn-sm">Перемешать</button>' +
      '</div>' +
      cardHtml;

    document.getElementById('fc-topic-sel').addEventListener('change', function () {
      fcTopic = this.value; rebuildFcList(false); renderFlashcards(main);
    });
    main.querySelectorAll('[data-fc-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        fcMode = this.getAttribute('data-fc-mode'); rebuildFcList(false); renderFlashcards(main);
      });
    });
    document.getElementById('fc-shuffle').addEventListener('click', function () {
      fcList = shuffle(fcList); fcIndex = 0; fcFlipped = false; renderFlashcards(main);
    });

    var cardEl = document.getElementById('fc-card');
    if (cardEl) {
      var flip = function () { fcFlipped = !fcFlipped; cardEl.classList.toggle('flipped', fcFlipped); };
      cardEl.addEventListener('click', flip);
      cardEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      document.getElementById('fc-prev').addEventListener('click', function () {
        fcIndex = (fcIndex - 1 + fcList.length) % fcList.length; fcFlipped = false; renderFlashcards(main);
      });
      document.getElementById('fc-next').addEventListener('click', function () {
        fcIndex = (fcIndex + 1) % fcList.length; fcFlipped = false; renderFlashcards(main);
      });
      var markCard = function (val) {
        var cur = fcList[fcIndex % fcList.length];
        var st = loadJSON(LS_FC, {});
        st[cur.id] = val;
        saveJSON(LS_FC, st);
        if (window.CHEM_APP && window.CHEM_APP.refreshChrome) window.CHEM_APP.refreshChrome();
        fcIndex = (fcIndex + 1) % fcList.length;
        fcFlipped = false;
        renderFlashcards(main);
      };
      document.getElementById('fc-repeat').addEventListener('click', function () { markCard('repeat'); });
      document.getElementById('fc-know').addEventListener('click', function () { markCard('know'); });
    }

    if (window.renderChemMath) window.renderChemMath(main);
  }

  /* ===================== RENDER: EXAM SIMULATOR ===================== */
  var examTicket = null;
  var examScores = [0, 0, 0];
  var examRevealed = false;
  var examTimerSec = 45 * 60;
  var examTimerId = null;
  var examRunning = false;

  function stopExamTimer() {
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
    examRunning = false;
  }

  function formatTimer(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function generateTicket() {
    var topics = (window.CHEM_TOPICS || []).slice().sort(function (a, b) { return a.number - b.number; });
    if (!topics.length) return;
    var t1 = topics[Math.floor(Math.random() * topics.length)];
    var tb = t1.theoryBlocks[Math.floor(Math.random() * t1.theoryBlocks.length)];

    var t2Candidates = topics.filter(function (t) { return t.practiceTasks && t.practiceTasks.length; });
    var t2 = t2Candidates[Math.floor(Math.random() * t2Candidates.length)];
    var pTask = t2.practiceTasks[Math.floor(Math.random() * t2.practiceTasks.length)];

    var chain = CHAINS[Math.floor(Math.random() * CHAINS.length)];

    examTicket = {
      id: Date.now(),
      num: Math.floor(1 + Math.random() * 30),
      q1: { topic: t1.title, title: tb.title, answerHtml: tb.html },
      q2: { topic: t2.title, promptHtml: pTask.promptHtml, answerHtml: pTask.solutionHtml },
      q3: { title: chain.title, nodes: chain.nodes, steps: chain.steps }
    };
    examScores = [0, 0, 0];
    examRevealed = false;
    stopExamTimer();
    examTimerSec = 45 * 60;
  }

  function gradeFromTotal(sum) {
    if (sum >= 13) return { grade: 5, label: 'Отлично', cls: 'st-passed' };
    if (sum >= 10) return { grade: 4, label: 'Хорошо', cls: 'st-studied' };
    if (sum >= 7) return { grade: 3, label: 'Удовлетворительно', cls: 'st-studied' };
    return { grade: 2, label: 'Нужно повторить темы', cls: 'st-none' };
  }

  function renderExam(main) {
    if (!examTicket) generateTicket();
    var hist = loadJSON(LS_EXAM_HIST, []);
    var totalScore = examScores[0] + examScores[1] + examScores[2];
    var gr = gradeFromTotal(totalScore);

    var chainPrompt = examTicket.q3.nodes.map(function (n) { return '$\\ce{' + n + '}$'; }).join(' $\\longrightarrow$ ');
    var chainAnswer = '<ol>' + examTicket.q3.steps.map(function (s) { return '<li>$' + s.eq + '$ (' + s.type + ')</li>'; }).join('') + '</ol>';

    var rubricBlock = function (idx) {
      if (!examRevealed) return '';
      return '<div class="rubric-row"><span>Самооценка за вопрос (0–5):</span><div class="score-pills">' +
        [0, 1, 2, 3, 4, 5].map(function (n) {
          return '<button type="button" class="score-pill' + (examScores[idx] === n ? ' active' : '') + '" data-sc-i="' + idx + '" data-sc-v="' + n + '">' + n + '</button>';
        }).join('') + '</div></div>';
    };

    var histHtml = hist.length
      ? '<div class="card" style="margin-top:20px"><h3 style="margin:0 0 10px;font-size:1rem">История попыток</h3><div class="table-wrap" style="margin:0"><table class="chem-table"><thead><tr><th>Дата</th><th>Билет</th><th>Баллы</th><th>Оценка</th></tr></thead><tbody>' +
          hist.slice(0, 6).map(function (h) {
            return '<tr><td>' + h.date + '</td><td class="mono">№' + h.num + '</td><td class="mono">' + h.score + ' / 15</td><td><strong>' + h.grade + '</strong> (' + h.label + ')</td></tr>';
          }).join('') +
        '</tbody></table></div></div>'
      : '';

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Симулятор экзаменационного билета</h1>' +
        '<p>Случайный билет из 3 заданий: теория, расчётная/структурная задача и цепочка превращений. Таймер на 45 минут и самооценка.</p>' +
      '</div>' +
      '<div class="exam-top-bar">' +
        '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
          '<span style="font-weight:700;font-size:1.05rem">Билет №' + examTicket.num + '</span>' +
          '<span id="exam-timer-val" class="exam-timer' + (examTimerSec < 300 ? ' urgent' : '') + '">' + formatTimer(examTimerSec) + '</span>' +
          '<button id="exam-timer-toggle" type="button" class="btn btn-sm">' + (examRunning ? 'Пауза' : 'Старт таймера') + '</button>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button id="exam-reveal" type="button" class="btn btn-sm ' + (examRevealed ? '' : 'btn-primary') + '">' + (examRevealed ? 'Скрыть ответы' : 'Показать эталонные ответы') + '</button>' +
          '<button id="exam-new" type="button" class="btn btn-sm">Новый билет ↻</button>' +
        '</div>' +
      '</div>' +

      '<div class="exam-question-card">' +
        '<span class="practice-num">Вопрос 1 · Теория (' + examTicket.q1.topic + ')</span>' +
        '<h3 style="margin:10px 0 6px">' + examTicket.q1.title + '</h3>' +
        '<textarea class="exam-notes" placeholder="Ваш черновик ответа, определения, исключения..."></textarea>' +
        (examRevealed ? '<div class="practice-solution">' + examTicket.q1.answerHtml + '</div>' : '') +
        rubricBlock(0) +
      '</div>' +

      '<div class="exam-question-card">' +
        '<span class="practice-num">Вопрос 2 · Задача (' + examTicket.q2.topic + ')</span>' +
        '<div class="practice-prompt" style="margin-top:10px">' + examTicket.q2.promptHtml + '</div>' +
        '<textarea class="exam-notes" placeholder="Ход решения, уравнения, ответ..."></textarea>' +
        (examRevealed ? '<div class="practice-solution">' + examTicket.q2.answerHtml + '</div>' : '') +
        rubricBlock(1) +
      '</div>' +

      '<div class="exam-question-card">' +
        '<span class="practice-num">Вопрос 3 · Цепочка превращений (' + examTicket.q3.title + ')</span>' +
        '<div class="practice-prompt" style="margin-top:10px;font-size:1.05rem">' + chainPrompt + '</div>' +
        '<textarea class="exam-notes" placeholder="Уравнения реакций и условия..."></textarea>' +
        (examRevealed ? '<div class="practice-solution">' + chainAnswer + '</div>' : '') +
        rubricBlock(2) +
      '</div>' +

      (examRevealed
        ? '<div class="quiz-score-bar">' +
            '<div>Итог: <strong class="mono" style="font-size:1.2rem">' + totalScore + ' / 15</strong> → Оценка: <strong>' + gr.grade + ' (' + gr.label + ')</strong></div>' +
            '<button id="exam-save-res" type="button" class="btn btn-success btn-sm">Сохранить результат в историю</button>' +
          '</div>'
        : '') +
      histHtml;

    document.getElementById('exam-timer-toggle').addEventListener('click', function () {
      if (examRunning) {
        stopExamTimer();
        this.textContent = 'Старт таймера';
      } else {
        examRunning = true;
        this.textContent = 'Пауза';
        examTimerId = setInterval(function () {
          if (examTimerSec > 0) examTimerSec--;
          else stopExamTimer();
          var el = document.getElementById('exam-timer-val');
          if (el) {
            el.textContent = formatTimer(examTimerSec);
            el.classList.toggle('urgent', examTimerSec < 300);
          } else {
            stopExamTimer();
          }
        }, 1000);
      }
    });

    document.getElementById('exam-reveal').addEventListener('click', function () {
      examRevealed = !examRevealed;
      renderExam(main);
    });

    document.getElementById('exam-new').addEventListener('click', function () {
      generateTicket();
      renderExam(main);
    });

    main.querySelectorAll('[data-sc-i]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-sc-i'), 10);
        examScores[idx] = parseInt(this.getAttribute('data-sc-v'), 10);
        renderExam(main);
      });
    });

    var saveBtn = document.getElementById('exam-save-res');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var h = loadJSON(LS_EXAM_HIST, []);
        var now = new Date();
        h.unshift({
          date: now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
          num: examTicket.num,
          score: totalScore,
          grade: gr.grade,
          label: gr.label
        });
        saveJSON(LS_EXAM_HIST, h.slice(0, 20));
        if (window.CHEM_APP && window.CHEM_APP.toast) window.CHEM_APP.toast('Результат билета №' + examTicket.num + ' сохранён');
        renderExam(main);
      });
    }

    if (window.renderChemMath) window.renderChemMath(main);
  }

  // Global keyboard shortcuts for flashcards view
  document.addEventListener('keydown', function (e) {
    if (location.hash !== '#flashcards') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
    var main = document.getElementById('app-main');
    if (!fcList.length || !main) return;
    if (e.key === ' ') {
      e.preventDefault();
      var cardEl = document.getElementById('fc-card');
      if (cardEl) { fcFlipped = !fcFlipped; cardEl.classList.toggle('flipped', fcFlipped); }
    } else if (e.key === 'ArrowRight') {
      fcIndex = (fcIndex + 1) % fcList.length; fcFlipped = false; renderFlashcards(main);
    } else if (e.key === 'ArrowLeft') {
      fcIndex = (fcIndex - 1 + fcList.length) % fcList.length; fcFlipped = false; renderFlashcards(main);
    } else if (e.key === '1') {
      var b1 = document.getElementById('fc-repeat'); if (b1) b1.click();
    } else if (e.key === '2') {
      var b2 = document.getElementById('fc-know'); if (b2) b2.click();
    }
  });

  /* ===================== RENDER: TRAINER 5 (ATOM & TRENDS) ===================== */
  var ATOM_NUCLIDES = [
    { sym: 'N', z: 7, a: 14 }, { sym: 'O', z: 8, a: 16 }, { sym: 'O', z: 8, a: 18 },
    { sym: 'Ne', z: 10, a: 20 }, { sym: 'Na', z: 11, a: 23 }, { sym: 'Mg', z: 12, a: 24 },
    { sym: 'Si', z: 14, a: 28 }, { sym: 'S', z: 16, a: 32 }, { sym: 'Cl', z: 17, a: 35 },
    { sym: 'Cl', z: 17, a: 37 }, { sym: 'Ar', z: 18, a: 38 }, { sym: 'K', z: 19, a: 39 },
    { sym: 'K', z: 19, a: 40 }, { sym: 'Ca', z: 20, a: 40 }, { sym: 'Sc', z: 21, a: 45 },
    { sym: 'Fe', z: 26, a: 56 }, { sym: 'Ba', z: 56, a: 137 }, { sym: 'U', z: 92, a: 238 }
  ];

  var ATOM_PAIRS = [
    { a: 'K', b: 'Na', q: 'атомный радиус ($R$)', ans: 'K', exp: '$\\ce{K}$ в 4-м периоде, $\\ce{Na}$ в 3-м — радиус растёт сверху вниз по группе.' },
    { a: 'N', b: 'F', q: 'атомный радиус ($R$)', ans: 'N', exp: 'В 2-м периоде радиус уменьшается слева направо: $R(\\ce{N}) > R(\\ce{F})$.' },
    { a: 'Li', b: 'S', q: 'атомный радиус ($R$)', ans: 'Li', exp: 'Щелочной металл $\\ce{Li}$ (152 пм) значительно больше неметалла 3-го периода $\\ce{S}$ (104 пм).' },
    { a: 'O', b: 'S', q: 'энергия ионизации ($E_I$)', ans: 'O', exp: 'Сверху вниз по группе радиус растёт, внешний электрон отрывается легче: $E_I(\\ce{O}) > E_I(\\ce{S})$.' },
    { a: 'N', b: 'O', q: 'энергия ионизации ($E_I$)', ans: 'N', exp: '<strong>Исключение!</strong> У $\\ce{N}$ устойчивый полузаполненный $2p^3$-подуровень, поэтому $E_I(\\ce{N}) > E_I(\\ce{O})$!' },
    { a: 'Be', b: 'B', q: 'энергия ионизации ($E_I$)', ans: 'Be', exp: '<strong>Исключение!</strong> У $\\ce{Be}$ полностью заполненный $2s^2$-подуровень, поэтому $E_I(\\ce{Be}) > E_I(\\ce{B})$!' },
    { a: 'F', b: 'Cl', q: 'сродство к электрону ($E_{\\text{ср}}$)', ans: 'Cl', exp: '<strong>Исключение!</strong> У $\\ce{Cl}$ ($3{,}61$ эВ) сродство к электрону выше, чем у $\\ce{F}$ ($3{,}40$ эВ), из-за отталкивания электронов в малой $2p$-оболочке.' },
    { a: 'Cl', b: 'Br', q: 'сродство к электрону ($E_{\\text{ср}}$)', ans: 'Cl', exp: 'Сверху вниз по группе галогенов сродство падает: $E_{\\text{ср}}(\\ce{Cl}) > E_{\\text{ср}}(\\ce{Br})$.' },
    { a: 'Na', b: 'Cl', q: 'энергия ионизации ($E_I$)', ans: 'Cl', exp: 'Слева направо по 3-му периоду энергия ионизации резко растёт: $E_I(\\ce{Cl}) \\gg E_I(\\ce{Na})$.' },
    { a: 'Mg', b: 'Ca', q: 'атомный радиус ($R$)', ans: 'Ca', exp: 'В группе IIА сверху вниз добавляется новый электронный слой: $R(\\ce{Ca}) > R(\\ce{Mg})$.' }
  ];

  var atomMode = 'mix'; // mix | particles | isotopes | trends
  var currentAtomQ = null;

  function genAtomQuestion() {
    var mode = atomMode === 'mix' ? ['particles', 'isotopes', 'trends'][Math.floor(Math.random() * 3)] : atomMode;
    if (mode === 'particles') {
      var nuc = ATOM_NUCLIDES[Math.floor(Math.random() * ATOM_NUCLIDES.length)];
      var n = nuc.a - nuc.z;
      var askKind = Math.random();
      if (askKind < 0.5) {
        var opts = shuffle([n, n + 1, n - 1, nuc.z === n ? n + 2 : nuc.z].filter(function (v, i, ar) { return v >= 0 && ar.indexOf(v) === i; }));
        while (opts.length < 4) opts.push(n + opts.length + 1);
        return {
          badge: 'Состав атома',
          hero: '$\\ce{^{' + nuc.a + '}_{' + nuc.z + '}' + nuc.sym + '}$',
          sub: 'Сколько <strong>нейтронов ($n^0$)</strong> содержится в ядре этого атома?',
          opts: shuffle(opts).map(String),
          ans: String(n),
          exp: '$N = A - Z = ' + nuc.a + ' - ' + nuc.z + ' = \\mathbf{' + n + '}$ нейтронов (протонов и электронов — по ' + nuc.z + ').'
        };
      } else {
        var optsA = shuffle([nuc.a, nuc.a + 1, nuc.a - 1, nuc.z + n + 2]);
        return {
          badge: 'Нуклонное число',
          hero: '$Z = ' + nuc.z + ' p^+,\\quad N = ' + n + ' n^0$',
          sub: 'Чему равно <strong>массовое (нуклонное) число $A$</strong>?',
          opts: optsA.map(String),
          ans: String(nuc.a),
          exp: '$A = Z + N = ' + nuc.z + ' + ' + n + ' = \\mathbf{' + nuc.a + '}$ — это $\\ce{^{' + nuc.a + '}_{' + nuc.z + '}' + nuc.sym + '}$.'
        };
      }
    } else if (mode === 'isotopes') {
      var isoPool = [
        { p: '$\\ce{^{39}_{19}K}$ и $\\ce{^{40}_{19}K}$', ans: 'Изотопы', exp: 'Одинаковый заряд ядра ($Z = 19$), но разное число нейтронов (20 и 21).' },
        { p: '$\\ce{^{40}_{19}K}$ и $\\ce{^{40}_{20}Ca}$', ans: 'Изобары', exp: 'Разные элементы ($Z = 19$ и $20$), но одинаковое массовое число $A = 40$.' },
        { p: '$\\ce{^{37}_{17}Cl}$ и $\\ce{^{38}_{18}Ar}$', ans: 'Изотоны', exp: 'Одинаковое число нейтронов: $37 - 17 = 20$ и $38 - 18 = 20$!' },
        { p: '$\\ce{^{35}_{17}Cl}$ и $\\ce{^{37}_{17}Cl}$', ans: 'Изотопы', exp: 'Оба атома хлора ($Z = 17$) с 18 и 20 нейтронами.' },
        { p: '$\\ce{^{16}_{8}O}$ и $\\ce{^{18}_{8}O}$', ans: 'Изотопы', exp: 'Одинаковое $Z = 8$, разное $A$ (16 и 18).' },
        { p: '$\\ce{^{14}_{6}C}$ и $\\ce{^{14}_{7}N}$', ans: 'Изобары', exp: 'Одинаковое массовое число $A = 14$, разные элементы.' }
      ];
      var pick = isoPool[Math.floor(Math.random() * isoPool.length)];
      return {
        badge: 'Нуклиды',
        hero: pick.p,
        sub: 'Кем являются друг другу эти два нуклида?',
        opts: ['Изотопы', 'Изобары', 'Изотоны', 'Аллотропы'],
        ans: pick.ans,
        exp: pick.exp
      };
    } else {
      var pr = ATOM_PAIRS[Math.floor(Math.random() * ATOM_PAIRS.length)];
      return {
        badge: 'Тренды ПС',
        hero: '$\\ce{' + pr.a + '}$  vs  $\\ce{' + pr.b + '}$',
        sub: 'У какого элемента <strong>больше ' + pr.q + '</strong>?',
        opts: [pr.a, pr.b],
        ans: pr.ans,
        exp: pr.exp
      };
    }
  }

  function renderAtomTrainer(main) {
    if (!currentAtomQ) currentAtomQ = genAtomQuestion();
    var q = currentAtomQ;
    var st = getStat('atom');

    main.innerHTML =
      '<div class="page-header">' +
        '<h1>Тренажёр: атом и тренды ПС</h1>' +
        '<p>Генератор задач на $p^+, n^0, e^-$, нуклонные числа, изотопы/изобары/изотоны и сравнение $R, E_I, E_{\\text{ср}}$ (включая исключения!).</p>' +
      '</div>' +
      '<div class="filter-bar">' +
        [['mix', 'Микс'], ['particles', 'p⁺ / n⁰ / A'], ['isotopes', 'Изотопы / изобары'], ['trends', 'Сравнение R / Eᵢ / Eср']].map(function (m) {
          return '<button type="button" class="chip' + (atomMode === m[0] ? ' active' : '') + '" data-at-mode="' + m[0] + '">' + m[1] + '</button>';
        }).join('') +
      '</div>' +
      '<div class="trainer-shell">' +
        '<div class="trainer-stats">' +
          '<span>Верно: <strong id="at-ok">' + st.correct + '</strong> / <strong id="at-tot">' + st.total + '</strong></span>' +
          '<span>Серия: <strong id="at-str">' + st.streak + '</strong></span>' +
          '<span>Тип: <strong>' + q.badge + '</strong></span>' +
        '</div>' +
        '<div class="trainer-formula-hero">' +
          '<div>' + q.hero + '</div>' +
          '<div class="trainer-formula-sub">' + q.sub + '</div>' +
        '</div>' +
        '<div class="' + (q.opts.length === 2 ? 'fc-controls' : 'trainer-options') + '" id="at-opts">' +
          q.opts.map(function (o) {
            return '<button type="button" class="quiz-opt" style="text-align:center;min-width:140px;font-weight:700" data-at-opt="' + o + '">' + o + '</button>';
          }).join('') +
        '</div>' +
        '<div id="at-feedback"></div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:16px">' +
          '<button id="at-next" type="button" class="btn btn-primary">Сгенерировать новую задачу →</button>' +
        '</div>' +
      '</div>';

    var done = false;
    main.querySelectorAll('[data-at-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        atomMode = this.getAttribute('data-at-mode');
        currentAtomQ = genAtomQuestion();
        renderAtomTrainer(main);
      });
    });

    main.querySelectorAll('[data-at-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (done) return;
        done = true;
        var chosen = this.getAttribute('data-at-opt');
        var ok = (chosen === q.ans);
        var ns = updateStat('atom', ok);
        main.querySelectorAll('[data-at-opt]').forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-at-opt') === q.ans) b.classList.add('correct');
          else if (b === btn && !ok) b.classList.add('wrong');
        });
        document.getElementById('at-ok').textContent = ns.correct;
        document.getElementById('at-tot').textContent = ns.total;
        document.getElementById('at-str').textContent = ns.streak;
        var fb = document.getElementById('at-feedback');
        fb.innerHTML = '<div class="quiz-explanation' + (ok ? '' : ' is-wrong') + '" style="margin-top:14px">' +
          '<strong>' + (ok ? 'Верно!' : 'Ошибка. Ответ: ' + q.ans + '.') + '</strong> ' + q.exp +
        '</div>';
        if (window.renderChemMath) window.renderChemMath(fb);
      });
    });

    document.getElementById('at-next').addEventListener('click', function () {
      currentAtomQ = genAtomQuestion();
      renderAtomTrainer(main);
    });

    if (window.renderChemMath) window.renderChemMath(main);
  }

  window.CHEM_TRAINERS = {
    renderClassify: renderClassify,
    renderOxState: renderOxState,
    renderNomenclature: renderNomenclature,
    renderChains: renderChains,
    renderAtomTrainer: renderAtomTrainer,
    renderFlashcards: renderFlashcards,
    renderExam: renderExam,
    stopExamTimer: stopExamTimer,
    countFlashcards: function () { return getAllFlashcards().length; }
  };
})();
