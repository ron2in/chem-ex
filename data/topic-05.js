window.CHEM_TOPICS = window.CHEM_TOPICS || [];
window.CHEM_TOPICS.push({
  id: 'topic-05',
  number: 5,
  title: 'Генетическая связь классов неорганических соединений',
  shortDesc: 'Генетические ряды металлов и неметаллов, амфотерные мостики, алгоритмы решения цепочек',
  theoryBlocks: [
    {
      id: 't5-b1',
      title: '1. Понятие генетического ряда и полная карта связей',
      html: `
        <p><strong>Генетический ряд</strong> — ряд веществ, образованных одним и тем же химическим элементом, в котором каждое последующее вещество можно получить из предыдущего и которые принадлежат к разным классам неорганических соединений.</p>
        <div class="diagram-box">
          <svg viewBox="0 0 740 250" width="710" aria-label="Генетическая связь классов неорганических соединений">
            <defs>
              <marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#C084FC"/>
              </marker>
            </defs>
            <!-- Top Row: Metal line -->
            <rect x="14" y="22" width="112" height="44" rx="8" fill="#1C2436" stroke="#38BDF8" stroke-width="1.5"/>
            <text x="70" y="42" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="700">Металл</text>
            <text x="70" y="57" text-anchor="middle" fill="#94A3B8" font-size="10.5">Ca, Fe, Cu</text>

            <line x1="126" y1="44" x2="180" y2="44" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>
            <text x="153" y="36" text-anchor="middle" fill="#94A3B8" font-size="9.5">+O₂</text>

            <rect x="182" y="22" width="132" height="44" rx="8" fill="#1C2436" stroke="#38BDF8" stroke-width="1.5"/>
            <text x="248" y="42" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="700">Осн. оксид</text>
            <text x="248" y="57" text-anchor="middle" fill="#94A3B8" font-size="10.5">CaO, FeO, CuO</text>

            <line x1="314" y1="44" x2="368" y2="44" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>
            <text x="341" y="36" text-anchor="middle" fill="#94A3B8" font-size="9.5">+H₂O*</text>

            <rect x="370" y="22" width="136" height="44" rx="8" fill="#1C2436" stroke="#38BDF8" stroke-width="1.5"/>
            <text x="438" y="42" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="700">Основание</text>
            <text x="438" y="57" text-anchor="middle" fill="#94A3B8" font-size="10.5">Ca(OH)₂, Cu(OH)₂</text>

            <!-- Center: Amphoteric bridge -->
            <rect x="546" y="96" width="178" height="58" rx="10" fill="#242F46" stroke="#A855F7" stroke-width="2"/>
            <text x="635" y="121" text-anchor="middle" fill="#C084FC" font-size="13" font-weight="800">СОЛЬ</text>
            <text x="635" y="140" text-anchor="middle" fill="#94A3B8" font-size="10.5">CaCO₃, CuSO₄, Na₂[Zn(OH)₄]</text>

            <line x1="506" y1="44" x2="620" y2="96" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>
            <text x="580" y="64" text-anchor="middle" fill="#94A3B8" font-size="9.5">+кислота</text>

            <!-- Amphoteric middle left -->
            <rect x="200" y="103" width="275" height="44" rx="8" fill="rgba(168,85,247,0.14)" stroke="#C084FC" stroke-dasharray="4 3"/>
            <text x="337" y="122" text-anchor="middle" fill="#E9D5FF" font-size="11.5" font-weight="700">Амфотерный мостик: Zn / Al / Cr(III)</text>
            <text x="337" y="137" text-anchor="middle" fill="#94A3B8" font-size="10">Zn ⇄ ZnO ⇄ Zn(OH)₂ ⇄ Na₂[Zn(OH)₄] / ZnCl₂</text>
            <line x1="475" y1="125" x2="544" y2="125" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>

            <!-- Bottom Row: Non-metal line -->
            <rect x="14" y="182" width="112" height="44" rx="8" fill="#1C2436" stroke="#EF4444" stroke-width="1.5"/>
            <text x="70" y="202" text-anchor="middle" fill="#F87171" font-size="12" font-weight="700">Неметалл</text>
            <text x="70" y="217" text-anchor="middle" fill="#94A3B8" font-size="10.5">S, P, C, Si</text>

            <line x1="126" y1="204" x2="180" y2="204" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>
            <text x="153" y="196" text-anchor="middle" fill="#94A3B8" font-size="9.5">+O₂</text>

            <rect x="182" y="182" width="132" height="44" rx="8" fill="#1C2436" stroke="#EF4444" stroke-width="1.5"/>
            <text x="248" y="202" text-anchor="middle" fill="#F87171" font-size="12" font-weight="700">Кисл. оксид</text>
            <text x="248" y="217" text-anchor="middle" fill="#94A3B8" font-size="10.5">SO₃, P₂O₅, SiO₂</text>

            <line x1="314" y1="204" x2="368" y2="204" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>
            <text x="341" y="196" text-anchor="middle" fill="#94A3B8" font-size="9.5">+H₂O*</text>

            <rect x="370" y="182" width="136" height="44" rx="8" fill="#1C2436" stroke="#EF4444" stroke-width="1.5"/>
            <text x="438" y="202" text-anchor="middle" fill="#F87171" font-size="12" font-weight="700">Кислота</text>
            <text x="438" y="217" text-anchor="middle" fill="#94A3B8" font-size="10.5">H₂SO₄, H₃PO₄, H₂SiO₃</text>

            <line x1="506" y1="204" x2="620" y2="154" stroke="#C084FC" stroke-width="1.6" marker-end="url(#arr5)"/>
            <text x="585" y="193" text-anchor="middle" fill="#94A3B8" font-size="9.5">+основание</text>

            <!-- Diagonal direct connections -->
            <line x1="248" y1="66" x2="248" y2="180" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr5)"/>
            <text x="155" y="128" text-anchor="middle" fill="#FBBF24" font-size="9.5">Осн. + кисл. оксид → соль</text>
            <line x1="70" y1="66" x2="70" y2="180" stroke="#22C55E" stroke-width="1.3" stroke-dasharray="4 3"/>
            <text x="70" y="128" text-anchor="middle" fill="#4ADE80" font-size="9" transform="rotate(-90 55 128)">Ме + НеМе → соль</text>
          </svg>
          <div class="diagram-caption">*Кроме нерастворимых оснований ($\\ce{Cu(OH)2, Fe(OH)2}$) и нерастворимой кислоты ($\\ce{H2SiO3}$) — их получают через соль!</div>
        </div>
      `
    },
    {
      id: 't5-b2',
      title: '2. Типовые генетические ряды и обходные пути',
      html: `
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Тип ряда</th><th>Пример</th><th>Ключевая особенность</th></tr>
            </thead>
            <tbody>
              <tr><td>Растворимое основание</td><td>$\\ce{Ca -> CaO -> Ca(OH)2 -> CaCl2}$</td><td>Все переходы прямые (в 1 стадию).</td></tr>
              <tr><td>Нерастворимое основание</td><td>$\\ce{Cu -> CuO -> CuSO4 -> Cu(OH)2 -> CuO}$</td><td>Нельзя $\\ce{CuO -> Cu(OH)2}$ водой! Обход через соль!</td></tr>
              <tr><td>Растворимая кислота</td><td>$\\ce{P -> P2O5 -> H3PO4 -> Ca3(PO4)2}$</td><td>$\\ce{P2O5 + 3H2O ->[t] 2H3PO4}$.</td></tr>
              <tr><td>Нерастворимая кислота</td><td>$\\ce{Si -> SiO2 -> Na2SiO3 -> H2SiO3 -> SiO2}$</td><td>Нельзя $\\ce{SiO2 -> H2SiO3}$ водой! Обход через силикат!</td></tr>
              <tr><td>Амфотерный элемент</td><td>$\\ce{Al -> AlCl3 -> Al(OH)3 -> Na[Al(OH)4] -> Al(OH)3}$</td><td>Подкисление гидроксокомплекса ($\\ce{CO2}$ или недостаток $\\ce{HCl}$) возвращает осадок $\\ce{Al(OH)3}$!</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 't5-b3',
      title: '3. Алгоритм решения любой цепочки превращений',
      html: `
        <ol class="algo-steps">
          <li><div><strong>Определите класс и С.О.</strong> ключевого элемента для каждого звена цепочки. Если С.О. не меняется — это ионный обмен, гидратация или разложение; если меняется — ищите окислитель/восстановитель (ОВР).</div></li>
          <li><div><strong>Проверьте растворимость в справочнике.</strong> Переход «оксид → гидроксид» с водой работает только для щелочных/щ/з металлов и всех кислотных оксидов кроме $\\ce{SiO2}$. Для остальных — обход через соль!</div></li>
          <li><div><strong>Контролируйте избыток/недостаток реагента:</strong><br>
          $\\ce{AlCl3 + 3NaOH -> Al(OH)3 v + 3NaCl}$, но $\\ce{AlCl3 + 4NaOH(изб.) -> Na[Al(OH)4] + 3NaCl}$.<br>
          $\\ce{Na[Al(OH)4] + CO2 -> Al(OH)3 v + NaHCO3}$ (важнейший способ осадить $\\ce{Al(OH)3}$ без риска растворить его в кислоте!).</div></li>
          <li><div><strong>Учитывайте условия (t°, сплавление vs раствор, катализатор, электролиз):</strong><br>
          Оксид → металл: $\\ce{H2}$, $\\ce{C}$, $\\ce{CO}$, алюмотермия ($\\ce{Al}$), для $\\ce{Na, K, Al}$ — электролиз расплава!</div></li>
          <li><div><strong>Уравняйте и проверьте баланс</strong> атомов и зарядов (особенно в ОВР — методом электронного баланса).</div></li>
        </ol>
        <p>Потренируйтесь прямо сейчас в тренажёре: <a href="#trainer-chains" class="xref">Тренажёр цепочек превращений →</a> · Далее: <a href="#topic-06" class="xref">Тема 6: Комплексные соединения →</a></p>
      `
    }
  ],
  cheatSheetHtml: `
    <div class="cheat-sheet-grid">
      <div class="cs-card">
        <h3>Переход «соль → нерастворимый гидроксид»</h3>
        <p>$\\ce{CuSO4 + 2NaOH -> Cu(OH)2 v + Na2SO4}$</p>
        <p>Назад: $\\ce{Cu(OH)2 ->[t] CuO + H2O}$.</p>
      </div>
      <div class="cs-card">
        <h3>Переход «$\\ce{SiO2 -> H2SiO3}$»</h3>
        <p>1) $\\ce{SiO2 + 2NaOH ->[t] Na2SiO3 + H2O}$<br>2) $\\ce{Na2SiO3 + 2HCl -> H2SiO3 v + 2NaCl}$</p>
      </div>
      <div class="cs-card">
        <h3>Переход «$\\ce{SO2 -> H2SO4}$»</h3>
        <p>1) $\\ce{2SO2 + O2 <=>[V2O5, t] 2SO3}$<br>2) $\\ce{SO3 + H2O -> H2SO4}$<br>(или окислителем: $\\ce{SO2 + Cl2 + 2H2O -> H2SO4 + 2HCl}$).</p>
      </div>
      <div class="cs-card">
        <h3>Амфотерная петля $\\ce{Al}$</h3>
        <p>$\\ce{Al(OH)3 ->[+NaOH] Na[Al(OH)4] ->[+CO2] Al(OH)3 v + NaHCO3}$</p>
        <p>Сплавление: $\\ce{Al(OH)3 + NaOH ->[t] NaAlO2 + 2H2O}$.</p>
      </div>
      <div class="cs-card cs-wide">
        <h3>Переход «соединение → металл»</h3>
        <p><strong>Активные ($\\ce{Li–Al}$):</strong> только электролиз расплава! <strong>Средние и неактивные ($\\ce{Zn–Cu}$):</strong> $\\ce{H2, C, CO, Al}$ при нагревании (пирометаллургия).</p>
      </div>
    </div>
  `,
  traps: [
    {
      title: 'Нельзя получить $\\ce{Fe}$ из $\\ce{FeO}$ в одну стадию через $\\ce{Fe(OH)2}$ водой',
      explanationHtml: 'Прямой реакции $\\ce{FeO + H2O -> Fe(OH)2}$ не существует! Обязательно идите через соль: $\\ce{FeO ->[+HCl] FeCl2 ->[+NaOH] Fe(OH)2 v}$.'
    },
    {
      title: 'Нельзя получить $\\ce{S -> SO3}$ прямым сжиганием серы',
      explanationHtml: 'При сжигании серы в кислороде образуется почти исключительно $\\ce{SO2}$! Чтобы получить $\\ce{SO3}$, нужно каталитическое окисление: $\\ce{2SO2 + O2 <=>[V2O5, 450^\\circ C] 2SO3}$.'
    },
    {
      title: 'Переход $\\ce{FeCl2 <-> FeCl3}$',
      explanationHtml: 'Вверх ($+2 \\to +3$): окислителем — $\\ce{2FeCl2 + Cl2 -> 2FeCl3}$.<br>Вниз ($+3 \\to +2$): восстановителем — $\\ce{2FeCl3 + Fe -> 3FeCl2}$ или $\\ce{2FeCl3 + Cu -> 2FeCl2 + CuCl2}$.'
    },
    {
      title: 'Осаждение $\\ce{Al(OH)3}$ из $\\ce{Na[Al(OH)4]}$ избытком HCl',
      explanationHtml: 'Если добавить <em>избыток</em> сильной кислоты ($\\ce{HCl}$), $\\ce{Al(OH)3}$ тут же растворится до $\\ce{AlCl3}$! Поэтому используют либо строго 1 эквивалент $\\ce{HCl}$, либо слабую кислоту ($\\ce{CO2, H2S}$).'
    },
    {
      title: 'Электролиз раствора $\\ce{AlCl3}$ не даёт алюминий',
      explanationHtml: 'В водном растворе на катоде выделяется водород $\\ce{H2}$, а не алюминий! Металлический алюминий получают только электролизом расплава $\\ce{Al2O3}$ в криолите ($\\ce{Na3AlF6}$).'
    }
  ],
  practiceTasks: [
    {
      id: 'p5-1',
      promptHtml: 'Осуществите цепочку: $\\ce{Fe -> FeCl2 -> Fe(OH)2 -> Fe(OH)3 -> Fe2O3 -> Fe}$.',
      hintHtml: 'На переходе $\\ce{Fe(OH)2 -> Fe(OH)3}$ нужен кислород и вода (или $\\ce{H2O2}$).',
      solutionHtml: `
        <ol>
          <li>$\\ce{Fe + 2HCl -> FeCl2 + H2 ^}$</li>
          <li>$\\ce{FeCl2 + 2NaOH -> Fe(OH)2 v + 2NaCl}$</li>
          <li>$\\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3 v}$ (буреет на воздухе)</li>
          <li>$\\ce{2Fe(OH)3 ->[t] Fe2O3 + 3H2O}$</li>
          <li>$\\ce{Fe2O3 + 3CO ->[t] 2Fe + 3CO2 ^}$ (или $\\ce{2Al}$, или $\\ce{3H2}$)</li>
        </ol>
      `
    },
    {
      id: 'p5-2',
      promptHtml: 'Осуществите цепочку: $\\ce{S -> SO2 -> Na2SO3 -> Na2SO4 -> BaSO4}$.',
      hintHtml: 'На шаге $\\ce{Na2SO3 -> Na2SO4}$ используйте окислитель ($\\ce{H2O2, O2, Br2}$).',
      solutionHtml: `
        <ol>
          <li>$\\ce{S + O2 ->[t] SO2 ^}$</li>
          <li>$\\ce{SO2 + 2NaOH -> Na2SO3 + H2O}$</li>
          <li>$\\ce{Na2SO3 + H2O2 -> Na2SO4 + H2O}$ (или $\\ce{2Na2SO3 + O2 ->[t] 2Na2SO4}$)</li>
          <li>$\\ce{Na2SO4 + BaCl2 -> BaSO4 v + 2NaCl}$</li>
        </ol>
      `
    },
    {
      id: 'p5-3',
      promptHtml: 'Осуществите цепочку: $\\ce{Al -> Al2O3 -> Na[Al(OH)4] -> Al(OH)3 -> Al2(SO4)3}$.',
      hintHtml: 'Для перехода $\\ce{Na[Al(OH)4] -> Al(OH)3}$ удобно пропустить $\\ce{CO2}$.',
      solutionHtml: `
        <ol>
          <li>$\\ce{4Al + 3O2 -> 2Al2O3}$</li>
          <li>$\\ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}$</li>
          <li>$\\ce{Na[Al(OH)4] + CO2 -> Al(OH)3 v + NaHCO3}$</li>
          <li>$\\ce{2Al(OH)3 + 3H2SO4 -> Al2(SO4)3 + 6H2O}$</li>
        </ol>
      `
    },
    {
      id: 'p5-4',
      promptHtml: 'Предложите 3 разных способа получить $\\ce{CuSO4}$ из простого вещества $\\ce{Cu}$ (или её соединений).',
      hintHtml: 'Подумайте о конц. $\\ce{H2SO4}$, пути через оксид и реакции обмена.',
      solutionHtml: `
        <ol>
          <li>$\\ce{Cu + 2H2SO4(конц.) ->[t] CuSO4 + SO2 ^ + 2H2O}$</li>
          <li>$\\ce{2Cu + O2 ->[t] 2CuO}$, затем $\\ce{CuO + H2SO4 -> CuSO4 + H2O}$</li>
          <li>$\\ce{Cu(OH)2 + H2SO4 -> CuSO4 + 2H2O}$ (или $\\ce{CuCl2 + Ag2SO4 -> CuSO4 + 2AgCl v}$)</li>
        </ol>
      `
    }
  ],
  quiz: [
    {
      questionHtml: 'Какую пару веществ нужно выбрать для осуществления перехода $\\ce{FeCl3 -> FeCl2}$?',
      options: ['$\\ce{Cl2}$', '$\\ce{HCl}$', '$\\ce{Fe}$ (или $\\ce{Cu}$)', '$\\ce{NaOH}$'],
      correctIndex: 2,
      explanationHtml: 'Нужен восстановитель: $\\ce{2FeCl3 + Fe -> 3FeCl2}$ или $\\ce{2FeCl3 + Cu -> 2FeCl2 + CuCl2}$.'
    },
    {
      questionHtml: 'Какой реагент гарантированно осадит $\\ce{Al(OH)3}$ из раствора $\\ce{Na[Al(OH)4]}$ даже в избытке?',
      options: ['$\\ce{NaOH}$', '$\\ce{CO2}$', 'избыток $\\ce{HCl}$', 'избыток $\\ce{H2SO4}$'],
      correctIndex: 1,
      explanationHtml: 'Слабая угольная кислота ($\\ce{CO2 + H2O}$) не растворяет амфотерный гидроксид $\\ce{Al(OH)3}$: $\\ce{Na[Al(OH)4] + CO2 -> Al(OH)3 v + NaHCO3}$.'
    },
    {
      questionHtml: 'Какой переход НЕВОЗМОЖЕН в одну стадию?',
      options: ['$\\ce{CaO -> Ca(OH)2}$', '$\\ce{CuO -> Cu(OH)2}$', '$\\ce{P2O5 -> H3PO4}$', '$\\ce{SO3 -> H2SO4}$'],
      correctIndex: 1,
      explanationHtml: '$\\ce{Cu(OH)2}$ нерастворим, поэтому $\\ce{CuO}$ с водой не реагирует. Нужен обход через соль.'
    },
    {
      questionHtml: 'Какой газ образуется при прямом сжигании серы в кислороде?',
      options: ['$\\ce{SO2}$', '$\\ce{SO3}$', '$\\ce{H2S}$', 'Смесь $\\ce{SO2}$ и $\\ce{H2S}$'],
      correctIndex: 0,
      explanationHtml: 'При горении серы образуется $\\ce{SO2}$. Для $\\ce{SO3}$ нужен катализатор $\\ce{V2O5}$ и нагревание.'
    },
    {
      questionHtml: 'Какой способ используют для промышленного получения металлического алюминия?',
      options: ['Восстановление $\\ce{Al2O3}$ водородом', 'Электролиз раствора $\\ce{AlCl3}$', 'Электролиз расплава $\\ce{Al2O3}$ в криолите', 'Восстановление $\\ce{Al2O3}$ углём'],
      correctIndex: 2,
      explanationHtml: 'Алюминий — слишком активный металл; его получают электролизом расплавленного $\\ce{Al2O3}$ в криолите ($\\ce{Na3AlF6}$) для снижения температуры плавления.'
    },
    {
      questionHtml: 'В какой цепочке ВСЕ переходы идут в одну стадию без ОВР?',
      options: ['$\\ce{Fe -> FeO -> Fe(OH)2 -> FeCl2}$', '$\\ce{CaO -> Ca(OH)2 -> CaCO3 -> Ca(HCO3)2}$', '$\\ce{S -> SO2 -> SO3 -> H2SO4}$', '$\\ce{Cu -> CuO -> CuSO4 -> Cu}$'],
      correctIndex: 1,
      explanationHtml: 'Во втором ряду везде $\\ce{Ca^{2+}}$ и $\\ce{C^{+4}}$, ни одной ОВР, каждый шаг идёт в одну стадию.'
    }
  ],
  flashcards: [
    { id: 'fc-05-1', frontHtml: 'Как получить $\\ce{Fe(OH)3}$ из $\\ce{Fe(OH)2}$?', backHtml: '$\\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3 v}$ (буреет на воздухе) или окислением $\\ce{H2O2}$.' },
    { id: 'fc-05-2', frontHtml: 'Как вернуть $\\ce{Al(OH)3}$ из $\\ce{Na[Al(OH)4]}$ без риска перекислить?', backHtml: 'Пропустить углекислый газ: $\\ce{Na[Al(OH)4] + CO2 -> Al(OH)3 v + NaHCO3}$.' },
    { id: 'fc-05-3', frontHtml: 'Как перевести $\\ce{FeCl2 -> FeCl3}$ и обратно $\\ce{FeCl3 -> FeCl2}$?', backHtml: 'Вверх: $+\\ce{Cl2}$.<br>Вниз: $+\\ce{Fe}$ (или $+\\ce{Cu}$, $+\\ce{KI}$).' },
    { id: 'fc-05-4', frontHtml: 'Почему нельзя получить $\\ce{Cu(OH)2}$ из $\\ce{CuO}$ водой?', backHtml: '$\\ce{Cu(OH)2}$ нерастворимое основание; нужен обход: $\\ce{CuO ->[+H2SO4] CuSO4 ->[+NaOH] Cu(OH)2 v}$.' },
    { id: 'fc-05-5', frontHtml: 'Какое вещество образуется при сплавлении $\\ce{ZnO + Na2CO3}$?', backHtml: '$\\ce{Na2ZnO2 + CO2 ^}$ (амфотерный оксид вытесняет летучий $\\ce{CO2}$).' }
  ]
});
