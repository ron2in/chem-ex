window.CHEM_TOPICS = window.CHEM_TOPICS || [];
window.CHEM_TOPICS.push({
  id: 'topic-04',
  number: 4,
  title: 'Соли',
  shortDesc: '6 типов солей, номенклатура, гидролиз солей, электролиз и термическое разложение нитратов',
  theoryBlocks: [
    {
      id: 't4-b1',
      title: '1. Классификация и номенклатура солей',
      html: `
        <p><strong>Соли</strong> — сложные вещества ионного строения, состоящие из катионов металла (или $\\ce{NH4+}$) и анионов кислотного остатка. В школьном и вузовском курсе выделяют <strong>6 типов солей</strong>:</p>
        <div class="diagram-box">
          <svg viewBox="0 0 720 190" width="690" aria-label="6 типов солей">
            <rect x="12" y="16" width="220" height="72" rx="9" fill="#1C2436" stroke="#22C55E"/>
            <text x="122" y="39" text-anchor="middle" fill="#4ADE80" font-size="12.5" font-weight="700">1. Средние (нормальные)</text>
            <text x="122" y="59" text-anchor="middle" fill="#F1F5F9" font-size="12">Na₂SO₄, CaCO₃, AlCl₃</text>
            <text x="122" y="76" text-anchor="middle" fill="#94A3B8" font-size="10.5">полное замещение H⁺ и OH⁻</text>

            <rect x="250" y="16" width="220" height="72" rx="9" fill="#1C2436" stroke="#38BDF8"/>
            <text x="360" y="39" text-anchor="middle" fill="#7DD3FC" font-size="12.5" font-weight="700">2. Кислые (гидросоли)</text>
            <text x="360" y="59" text-anchor="middle" fill="#F1F5F9" font-size="12">NaHCO₃, Ca(H₂PO₄)₂</text>
            <text x="360" y="76" text-anchor="middle" fill="#94A3B8" font-size="10.5">приставка «гидро-» / «дигидро-»</text>

            <rect x="488" y="16" width="220" height="72" rx="9" fill="#1C2436" stroke="#F59E0B"/>
            <text x="598" y="39" text-anchor="middle" fill="#FBBF24" font-size="12.5" font-weight="700">3. Оснóвные (гидроксосоли)</text>
            <text x="598" y="59" text-anchor="middle" fill="#F1F5F9" font-size="12">FeOHCl, (CuOH)₂CO₃</text>
            <text x="598" y="76" text-anchor="middle" fill="#94A3B8" font-size="10.5">приставка «гидроксо-» (малахит)</text>

            <rect x="12" y="106" width="220" height="72" rx="9" fill="#1C2436" stroke="#C084FC"/>
            <text x="122" y="129" text-anchor="middle" fill="#C084FC" font-size="12.5" font-weight="700">4. Двойные</text>
            <text x="122" y="149" text-anchor="middle" fill="#F1F5F9" font-size="12">KAl(SO₄)₂, KCr(SO₄)₂</text>
            <text x="122" y="166" text-anchor="middle" fill="#94A3B8" font-size="10.5">2 разных катиона + 1 анион</text>

            <rect x="250" y="106" width="220" height="72" rx="9" fill="#1C2436" stroke="#F472B6"/>
            <text x="360" y="129" text-anchor="middle" fill="#F472B6" font-size="12.5" font-weight="700">5. Смешанные</text>
            <text x="360" y="149" text-anchor="middle" fill="#F1F5F9" font-size="12">CaOCl₂ = Ca(ClO)Cl</text>
            <text x="360" y="166" text-anchor="middle" fill="#94A3B8" font-size="10.5">1 катион + 2 разных аниона</text>

            <rect x="488" y="106" width="220" height="72" rx="9" fill="#1C2436" stroke="#A855F7"/>
            <text x="598" y="129" text-anchor="middle" fill="#A855F7" font-size="12.5" font-weight="700">6. Комплексные</text>
            <text x="598" y="149" text-anchor="middle" fill="#F1F5F9" font-size="12">K₃[Fe(CN)₆], Na₂[Zn(OH)₄]</text>
            <text x="598" y="166" text-anchor="middle" fill="#94A3B8" font-size="10.5">см. подробно Тему 6 →</text>
          </svg>
          <div class="diagram-caption">Шесть основных типов солей неорганической химии</div>
        </div>
        <p><strong>Взаимопревращения кислых, средних и оснóвных солей:</strong></p>
        <ul>
          <li>Кислая + щёлочь → средняя: $\\ce{NaHCO3 + NaOH -> Na2CO3 + H2O}$</li>
          <li>Средняя + кислота → кислая: $\\ce{CaCO3 + CO2 + H2O -> Ca(HCO3)2}$</li>
          <li>Оснóвная + кислота → средняя: $\\ce{CuOHCl + HCl -> CuCl2 + H2O}$</li>
        </ul>
      `
    },
    {
      id: 't4-b2',
      title: '2. Химические свойства солей',
      html: `
        <ol class="algo-steps">
          <li><div><strong>С металлами (реакция замещения):</strong> более активный металл вытесняет менее активный из водного раствора его соли: $\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$. <em>Важно:</em> щелочные и щёлочноземельные металлы ($\\ce{Na, K, Ca}$) в растворе реагируют сначала с <strong>водой</strong>, давая щёлочь и $\\ce{H2 ^}$!</div></li>
          <li><div><strong>С кислотами:</strong> $\\ce{BaCl2 + H2SO4 -> BaSO4 v + 2HCl}$; $\\ce{Na2CO3 + 2HCl -> 2NaCl + CO2 ^ + H2O}$.</div></li>
          <li><div><strong>Со щелочами (обе соли/щёлочь растворимы, выпадает осадок или летит газ):</strong> $\\ce{FeCl3 + 3NaOH -> Fe(OH)3 v + 3NaCl}$.</div></li>
          <li><div><strong>Соль + соль (обе растворимы, выпадает осадок):</strong> $\\ce{AgNO3 + NaCl -> AgCl v + NaNO3}$.</div></li>
          <li><div><strong>Совместный (необратимый) гидролиз:</strong> $\\ce{2AlCl3 + 3Na2CO3 + 3H2O -> 2Al(OH)3 v + 3CO2 ^ + 6NaCl}$.</div></li>
        </ol>
      `
    },
    {
      id: 't4-b3',
      title: '3. Гидролиз солей (определение среды раствора)',
      html: `
        <p><strong>Гидролиз</strong> — обменное взаимодействие ионов соли с водой, приводящее к образованию слабого электролита и изменению pH среды.</p>
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Тип соли (из каких кислоты и основания)</th><th>Что гидролизуется</th><th>Среда (pH)</th><th>Пример</th></tr>
            </thead>
            <tbody>
              <tr><td>Сильное осн. + сильная к-та</td><td>Гидролиз НЕ идёт</td><td>Нейтральная ($\\ce{pH = 7}$)</td><td>$\\ce{NaCl, K2SO4, Ba(NO3)2}$</td></tr>
              <tr><td>Сильное осн. + слабая к-та</td><td>По аниону</td><td>Щелочная ($\\ce{pH > 7}$)</td><td>$\\ce{Na2CO3, K2S, CH3COONa}$</td></tr>
              <tr><td>Слабое осн. + сильная к-та</td><td>По катиону</td><td>Кислая ($\\ce{pH < 7}$)</td><td>$\\ce{NH4Cl, CuSO4, AlCl3, FeCl3}$</td></tr>
              <tr><td>Слабое осн. + слабая к-та</td><td>По катиону и аниону</td><td>Зависит от $K_a$ и $K_b$ (часто <em>полный</em>!)</td><td>$\\ce{CH3COONH4}$ ($\\approx 7$), $\\ce{Al2S3}$ (полностью!)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout info">
          <strong class="callout-title">Пример пошагового уравнения гидролиза (1-я ступень)</strong>
          $\\ce{Na2CO3}$: диссоциирует на $\\ce{2Na+ + CO3^{2-}}$.<br>
          Ионное: $\\ce{CO3^{2-} + HOH <=> HCO3- + OH-}$ (появился $\\ce{OH-}$ → <strong>щелочная среда</strong>!).<br>
          Молекулярное: $\\ce{Na2CO3 + H2O <=> NaHCO3 + NaOH}$.
        </div>
      `
    },
    {
      id: 't4-b4',
      title: '4. Термическое разложение нитратов и карбонатов',
      html: `
        <p>Правило разложения нитратов по ряду активности металлов (<strong>обязательно на экзамене!</strong>):</p>
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Положение металла</th><th>Продукты разложения</th><th>Пример</th></tr>
            </thead>
            <tbody>
              <tr><td>До $\\ce{Mg}$ (<strong>кроме $\\ce{Li}$!</strong>): $\\ce{Na, K, Rb, Cs, Ca, Sr, Ba}$</td><td>Нитрит + $\\ce{O2}$</td><td>$\\ce{2KNO3 ->[t] 2KNO2 + O2 ^}$</td></tr>
              <tr><td>От $\\ce{Mg}$ до $\\ce{Cu}$ (<strong>+ $\\ce{Li}$!</strong>)</td><td>Оксид + $\\ce{NO2}$ + $\\ce{O2}$</td><td>$\\ce{2Cu(NO3)2 ->[t] 2CuO + 4NO2 ^ + O2 ^}$</td></tr>
              <tr><td>После $\\ce{Cu}$ ($\\ce{Hg, Ag, Pt, Au}$)</td><td>Металл + $\\ce{NO2}$ + $\\ce{O2}$</td><td>$\\ce{2AgNO3 ->[t] 2Ag + 2NO2 ^ + O2 ^}$</td></tr>
              <tr><td>Особые: $\\ce{NH4NO3}$ и $\\ce{NH4NO2}$</td><td>$\\ce{N2O}$ / $\\ce{N2}$ + вода</td><td>$\\ce{NH4NO3 ->[t] N2O ^ + 2H2O}$<br>$\\ce{NH4NO2 ->[t] N2 ^ + 2H2O}$</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Разложение карбонатов:</strong> карбонаты щелочных металлов (кроме $\\ce{Li2CO3}$) термически устойчивы и плавятся без разложения! Остальные разлагаются на оксид и $\\ce{CO2}$: $\\ce{CaCO3 ->[t] CaO + CO2 ^}$. Гидрокарбонаты разлагаются легко уже при нагревании раствора: $\\ce{2NaHCO3 ->[t] Na2CO3 + CO2 ^ + H2O}$.</p>
        <p>Дальше: <a href="#topic-05" class="xref">Тема 5: Генетическая связь классов →</a> · О комплексных солях: <a href="#topic-06" class="xref">Тема 6 →</a></p>
      `
    }
  ],
  cheatSheetHtml: `
    <div class="cheat-sheet-grid">
      <div class="cs-card">
        <h3>6 типов солей</h3>
        <ul>
          <li>Средняя: $\\ce{Na2SO4}$</li>
          <li>Кислая: $\\ce{NaHCO3}$</li>
          <li>Оснóвная: $\\ce{FeOHCl}$</li>
          <li>Двойная: $\\ce{KAl(SO4)2}$</li>
          <li>Смешанная: $\\ce{CaOCl2}$</li>
          <li>Комплексная: $\\ce{K3[Fe(CN)6]}$</li>
        </ul>
      </div>
      <div class="cs-card">
        <h3>Экспресс-тест на pH соли</h3>
        <p>Правило «кто сильнее — того и среда»:</p>
        <ul>
          <li>Сил. осн. + сил. к-та → <strong>pH = 7</strong></li>
          <li>Сил. осн. + слаб. к-та → <strong>pH &gt; 7</strong> (гидролиз по аниону)</li>
          <li>Слаб. осн. + сил. к-та → <strong>pH &lt; 7</strong> (гидролиз по катиону)</li>
        </ul>
      </div>
      <div class="cs-card">
        <h3>Разложение нитратов</h3>
        <ul>
          <li><strong>Li, Mg…Cu:</strong> $\\ce{MeO + NO2 + O2}$</li>
          <li><strong>K, Na, Ba, Ca:</strong> $\\ce{MeNO2 + O2}$</li>
          <li><strong>Ag, Hg:</strong> $\\ce{Me + NO2 + O2}$</li>
          <li><strong>$\\ce{NH4NO3}$:</strong> $\\ce{N2O + 2H2O}$</li>
        </ul>
      </div>
      <div class="cs-card">
        <h3>Соли с прочерком «—» в таблице</h3>
        <p>$\\ce{Al2S3, Al2(CO3)3, Cr2S3, Fe2(CO3)3, Cr2(CO3)3}$ в воде <strong>не существуют</strong> (полный необратимый гидролиз до гидроксида и газа!). Например: $\\ce{Al2S3 + 6H2O -> 2Al(OH)3 v + 3H2S ^}$.</p>
      </div>
      <div class="cs-card cs-wide">
        <h3>Тривиальные названия солей (маст-хэв)</h3>
        <p>Питьевая сода $\\ce{NaHCO3}$ · Кальцинированная сода $\\ce{Na2CO3}$ · Поташ $\\ce{K2CO3}$ · Глауберова соль $\\ce{Na2SO4 * 10H2O}$ · Медный купорос $\\ce{CuSO4 * 5H2O}$ · Малахит $\\ce{(CuOH)2CO3}$ · Хлорная известь $\\ce{CaOCl2}$ · Бертолетова соль $\\ce{KClO3}$ · Квасцы $\\ce{KAl(SO4)2 * 12H2O}$.</p>
      </div>
    </div>
  `,
  traps: [
    {
      title: 'Литий в разложении нитратов и карбонатов',
      explanationHtml: 'Хотя $\\ce{Li}$ стоит в самом начале ряда активности, его нитрат разлагается как у металлов средней активности: $\\ce{4LiNO3 ->[t] 2Li2O + 4NO2 ^ + O2 ^}$ (а не до нитрита!). И $\\ce{Li2CO3}$ разлагается на $\\ce{Li2O + CO2}$ в отличие от $\\ce{Na2CO3}$ и $\\ce{K2CO3}$.'
    },
    {
      title: 'Кислая соль не обязательно даёт кислую среду!',
      explanationHtml: 'Среда раствора $\\ce{NaHCO3}$ и $\\ce{Na2HPO4}$ — <strong>слабощелочная</strong> (гидролиз аниона сильнее его диссоциации!), а $\\ce{NaHSO4}$ и $\\ce{NaH2PO4}$ — <strong>кислая</strong>.'
    },
    {
      title: '$\\ce{Na}$ в растворе $\\ce{CuSO4}$ не вытесняет медь',
      explanationHtml: 'Натрий мгновенно реагирует с водой: $\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$, и затем образовавшаяся щёлочь осаждает голубой $\\ce{Cu(OH)2 v}$, а не металлическую медь!'
    },
    {
      title: 'Разложение $\\ce{Fe(NO3)2}$ даёт $\\ce{Fe2O3}$, а не $\\ce{FeO}$',
      explanationHtml: 'Выделяющийся кислород сразу доокисляет $\\ce{Fe^{2+}}$ до $\\ce{Fe^{3+}}$: $\\ce{4Fe(NO3)2 ->[t] 2Fe2O3 + 8NO2 ^ + O2 ^}$.'
    },
    {
      title: 'Амфотерный нерастворимый карбонат: $\\ce{Fe^{3+} + I^-}$',
      explanationHtml: 'В таблице растворимости напротив $\\ce{FeI3}$ стоит прочерк — это не гидролиз, а <strong>ОВР</strong>! $\\ce{2FeCl3 + 2KI -> 2FeCl2 + I2 + 2KCl}$. Аналогично $\\ce{CuI2}$ не существует ($\\ce{CuI v + I2}$).'
    }
  ],
  practiceTasks: [
    {
      id: 'p4-1',
      promptHtml: 'Определите среду (кислая, нейтральная, щелочная) водных растворов солей: $\\ce{K2S, NH4NO3, Na2SO4, FeCl3, Na2CO3, LiCl}$. Для гидролизующихся запишите сокращённое ионное уравнение 1-й ступени.',
      hintHtml: 'Определите силу основания и кислоты, образующих соль.',
      solutionHtml: `
        <ul>
          <li>$\\ce{K2S}$ — щелочная ($\\ce{S^{2-} + HOH <=> HS- + OH-}$)</li>
          <li>$\\ce{NH4NO3}$ — кислая ($\\ce{NH4+ + HOH <=> NH3 * H2O + H+}$)</li>
          <li>$\\ce{Na2SO4}$ — нейтральная (не гидролизуется)</li>
          <li>$\\ce{FeCl3}$ — кислая ($\\ce{Fe^{3+} + HOH <=> FeOH^{2+} + H+}$)</li>
          <li>$\\ce{Na2CO3}$ — щелочная ($\\ce{CO3^{2-} + HOH <=> HCO3- + OH-}$)</li>
          <li>$\\ce{LiCl}$ — нейтральная (не гидролизуется)</li>
        </ul>
      `
    },
    {
      id: 'p4-2',
      promptHtml: 'Что произойдёт при сливании водных растворов $\\ce{Al2(SO4)3}$ и $\\ce{Na2S}$? Напишите уравнение реакции.',
      hintHtml: 'Соль $\\ce{Al2S3}$ не существует в воде — идёт полный совместный гидролиз.',
      solutionHtml: `
        <p>$\\ce{Al2(SO4)3 + 3Na2S + 6H2O -> 2Al(OH)3 v + 3H2S ^ + 3Na2SO4}$</p>
        <p>Признаки: выпадение белого студенистого осадка $\\ce{Al(OH)3}$ и выделение газа $\\ce{H2S}$ с запахом тухлых яиц.</p>
      `
    },
    {
      id: 'p4-3',
      promptHtml: 'Запишите уравнения термического разложения: а) $\\ce{NaNO3}$, б) $\\ce{Mg(NO3)2}$, в) $\\ce{AgNO3}$, г) $\\ce{LiNO3}$.',
      hintHtml: 'Вспомните исключение для лития!',
      solutionHtml: `
        <ul>
          <li>а) $\\ce{2NaNO3 ->[t] 2NaNO2 + O2 ^}$</li>
          <li>б) $\\ce{2Mg(NO3)2 ->[t] 2MgO + 4NO2 ^ + O2 ^}$</li>
          <li>в) $\\ce{2AgNO3 ->[t] 2Ag + 2NO2 ^ + O2 ^}$</li>
          <li>г) $\\ce{4LiNO3 ->[t] 2Li2O + 4NO2 ^ + O2 ^}$ (исключение!)</li>
        </ul>
      `
    },
    {
      id: 'p4-4',
      promptHtml: 'Составьте уравнения реакций, доказывающих химическое различие между $\\ce{Na2CO3}$ и $\\ce{NaHCO3}$.',
      hintHtml: 'При нагревании гидрокарбонат разлагается, а также реагирует со щёлочью.',
      solutionHtml: `
        <p>1. Термическое разложение: $\\ce{2NaHCO3 ->[t] Na2CO3 + CO2 ^ + H2O}$ ($\\ce{Na2CO3}$ не разлагается).</p>
        <p>2. Со щёлочью: $\\ce{NaHCO3 + NaOH -> Na2CO3 + H2O}$ ($\\ce{Na2CO3}$ с $\\ce{NaOH}$ не реагирует).</p>
      `
    }
  ],
  quiz: [
    {
      questionHtml: 'К какому типу солей относится хлорная известь $\\ce{CaOCl2}$?',
      options: ['Двойная', 'Смешанная', 'Оснóвная', 'Комплексная'],
      correctIndex: 1,
      explanationHtml: '$\\ce{CaOCl2}$ имеет строение $\\ce{Ca(ClO)Cl}$: один катион $\\ce{Ca^{2+}}$ и два разных аниона ($\\ce{Cl-}$ и $\\ce{ClO-}$) — это смешанная соль.'
    },
    {
      questionHtml: 'Водный раствор какой соли имеет щелочную среду ($\\ce{pH > 7}$)?',
      options: ['$\\ce{CuSO4}$', '$\\ce{NH4Cl}$', '$\\ce{Na2CO3}$', '$\\ce{KNO3}$'],
      correctIndex: 2,
      explanationHtml: '$\\ce{Na2CO3}$ образована сильным основанием ($\\ce{NaOH}$) и слабой кислотой ($\\ce{H2CO3}$) — гидролиз идёт по аниону с накоплением $\\ce{OH-}$.'
    },
    {
      questionHtml: 'Какая соль разлагается с образованием оксида металла, $\\ce{NO2}$ и $\\ce{O2}$?',
      options: ['$\\ce{KNO3}$', '$\\ce{LiNO3}$', '$\\ce{AgNO3}$', '$\\ce{NaNO3}$'],
      correctIndex: 1,
      explanationHtml: 'Исключение: $\\ce{LiNO3}$ (как и нитраты металлов от Mg до Cu) разлагается до оксида $\\ce{Li2O}$, $\\ce{NO2}$ и $\\ce{O2}$.'
    },
    {
      questionHtml: 'Что образуется при добавлении металлического калия в водный раствор $\\ce{CuCl2}$?',
      options: ['$\\ce{KCl}$ и $\\ce{Cu}$', '$\\ce{Cu(OH)2 v}$, $\\ce{KCl}$ и $\\ce{H2 ^}$', 'Только $\\ce{KOH}$ и $\\ce{Cu}$', 'Реакция не идёт'],
      correctIndex: 1,
      explanationHtml: 'Активный щелочной металл сначала бурно реагирует с водой ($\\ce{KOH + H2 ^}$), затем $\\ce{KOH}$ осаждает голубой $\\ce{Cu(OH)2}$.'
    },
    {
      questionHtml: 'Какое вещество образуется при смешивании растворов $\\ce{FeCl3}$ и $\\ce{KI}$?',
      options: ['$\\ce{FeI3}$', '$\\ce{FeCl2, I2}$ и $\\ce{KCl}$', '$\\ce{Fe(OH)3}$ и $\\ce{HI}$', 'Реакция не идёт'],
      correctIndex: 1,
      explanationHtml: '$\\ce{Fe^{3+}}$ окисляет $\\ce{I-}$ до свободного иода: $\\ce{2FeCl3 + 2KI -> 2FeCl2 + I2 + 2KCl}$.'
    },
    {
      questionHtml: 'Как называется соль $\\ce{KAl(SO4)2}$?',
      options: ['Смешанная соль', 'Двойная соль (алюмокалиевые квасцы)', 'Кислая соль', 'Основная соль'],
      correctIndex: 1,
      explanationHtml: 'Два разных катиона ($\\ce{K+}$ и $\\ce{Al^{3+}}$) и один общий анион ($\\ce{SO4^{2-}}$) — это двойная соль.'
    }
  ],
  flashcards: [
    { id: 'fc-04-1', frontHtml: 'Отличие <strong>двойной</strong> соли от <strong>смешанной</strong>?', backHtml: 'Двойная: 2 катиона + 1 анион ($\\ce{KAl(SO4)2}$).<br>Смешанная: 1 катион + 2 аниона ($\\ce{CaOCl2}$).' },
    { id: 'fc-04-2', frontHtml: 'Продукты термического разложения $\\ce{NH4NO3}$ и $\\ce{NH4NO2}$?', backHtml: '$\\ce{NH4NO3 ->[t] N2O ^ + 2H2O}$<br>$\\ce{NH4NO2 ->[t] N2 ^ + 2H2O}$.' },
    { id: 'fc-04-3', frontHtml: 'Почему $\\ce{NaHCO3}$ даёт слабощелочную, а $\\ce{NaHSO4}$ — кислую среду?', backHtml: 'У $\\ce{HCO3-}$ гидролиз преобладает над диссоциацией; $\\ce{HSO4-}$ — остаток сильной кислоты, он не гидролизуется, а диссоциирует с выделением $\\ce{H+}$.' },
    { id: 'fc-04-4', frontHtml: 'Что происходит при $\\ce{FeCl3 + Na2CO3 + H2O -> ?}$', backHtml: 'Полный совместный гидролиз: $\\ce{2FeCl3 + 3Na2CO3 + 3H2O -> 2Fe(OH)3 v + 3CO2 ^ + 6NaCl}$.' },
    { id: 'fc-04-5', frontHtml: 'Как разлагается $\\ce{LiNO3}$ при нагревании?', backHtml: '$\\ce{4LiNO3 ->[t] 2Li2O + 4NO2 ^ + O2 ^}$ (исключение из правила щелочных металлов!).' }
  ]
});
