window.CHEM_TOPICS = window.CHEM_TOPICS || [];
window.CHEM_TOPICS.push({
  id: 'topic-02',
  number: 2,
  title: 'Оксиды',
  shortDesc: 'Классификация оксидов, амфотерность, несолеобразующие оксиды, способы получения и реакции',
  theoryBlocks: [
    {
      id: 't2-b1',
      title: '1. Определение и классификация оксидов',
      html: `
        <p><strong>Оксиды</strong> — бинарные сложные вещества, состоящие из двух элементов, одним из которых является кислород в степени окисления <strong>$-2$</strong>. (Пероксиды $\\ce{H2O2}$, $\\ce{Na2O2}$, надпероксиды $\\ce{KO2}$ и фторид кислорода $\\ce{OF2}$ оксидами <em>не являются</em>!)</p>
        <div class="diagram-box">
          <svg viewBox="0 0 720 220" width="690" aria-label="Классификация оксидов">
            <rect x="290" y="8" width="140" height="36" rx="8" fill="#242F46" stroke="#A855F7" stroke-width="1.5"/>
            <text x="360" y="31" text-anchor="middle" fill="#F1F5F9" font-size="13" font-weight="700">ОКСИДЫ (EₓOᵧ)</text>

            <line x1="330" y1="44" x2="210" y2="80" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="390" y1="44" x2="565" y2="80" stroke="#94A3B8" stroke-width="1.5"/>

            <rect x="115" y="80" width="190" height="32" rx="7" fill="#1C2436" stroke="#22C55E"/>
            <text x="210" y="101" text-anchor="middle" fill="#4ADE80" font-size="12" font-weight="700">Солеобразующие</text>

            <rect x="460" y="80" width="210" height="32" rx="7" fill="#1C2436" stroke="#F59E0B"/>
            <text x="565" y="101" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="700">Несолеобразующие</text>

            <rect x="460" y="128" width="210" height="72" rx="8" fill="#131B2A" stroke="#F59E0B" stroke-dasharray="4 3"/>
            <text x="565" y="150" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="700">CO, NO, N₂O, SiO</text>
            <text x="565" y="170" text-anchor="middle" fill="#94A3B8" font-size="11">Не образуют солей</text>
            <text x="565" y="186" text-anchor="middle" fill="#94A3B8" font-size="11">и гидроксидов (заучить!)</text>

            <line x1="160" y1="112" x2="72" y2="132" stroke="#94A3B8" stroke-width="1.3"/>
            <line x1="210" y1="112" x2="210" y2="132" stroke="#94A3B8" stroke-width="1.3"/>
            <line x1="260" y1="112" x2="352" y2="132" stroke="#94A3B8" stroke-width="1.3"/>

            <rect x="10" y="132" width="128" height="72" rx="8" fill="#131B2A" stroke="#38BDF8"/>
            <text x="74" y="152" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="700">Оснóвные</text>
            <text x="74" y="169" text-anchor="middle" fill="#94A3B8" font-size="10.5">Ме с С.О. +1, +2</text>
            <text x="74" y="183" text-anchor="middle" fill="#94A3B8" font-size="10.5">(кроме ZnO, BeO,</text>
            <text x="74" y="196" text-anchor="middle" fill="#94A3B8" font-size="10.5">PbO, SnO)</text>

            <rect x="148" y="132" width="128" height="72" rx="8" fill="#131B2A" stroke="#C084FC"/>
            <text x="212" y="152" text-anchor="middle" fill="#C084FC" font-size="12" font-weight="700">Амфотерные</text>
            <text x="212" y="169" text-anchor="middle" fill="#94A3B8" font-size="10.5">Ме +3/+4 и искл.:</text>
            <text x="212" y="183" text-anchor="middle" fill="#94A3B8" font-size="10.5">ZnO, BeO, PbO, SnO</text>
            <text x="212" y="196" text-anchor="middle" fill="#94A3B8" font-size="10.5">Al₂O₃, Cr₂O₃, Fe₂O₃</text>

            <rect x="286" y="132" width="136" height="72" rx="8" fill="#131B2A" stroke="#EF4444"/>
            <text x="354" y="152" text-anchor="middle" fill="#F87171" font-size="12" font-weight="700">Кислотные</text>
            <text x="354" y="169" text-anchor="middle" fill="#94A3B8" font-size="10.5">НеМе (кроме несол.)</text>
            <text x="354" y="183" text-anchor="middle" fill="#94A3B8" font-size="10.5">и Ме с С.О. +5…+7:</text>
            <text x="354" y="196" text-anchor="middle" fill="#94A3B8" font-size="10.5">CrO₃, Mn₂O₇, V₂O₅</text>
          </svg>
          <div class="diagram-caption">Классификация оксидов по химическим свойствам</div>
        </div>
        <p><strong>Особый тип — двойные (смешанные) оксиды:</strong> содержат атомы одного металла в разных степенях окисления, например железная окалина $\\ce{Fe3O4}$ ($\\ce{FeO * Fe2O3}$), сурик $\\ce{Pb3O4}$ ($\\ce{2PbO * PbO2}$), $\\ce{Mn3O4}$ ($\\ce{MnO * Mn2O3}$).</p>
        <h3>Эволюция свойств оксидов одного металла с ростом С.О.</h3>
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Элемент</th><th>Низшая С.О. (оснóвный)</th><th>Средняя С.О. (амфотерный)</th><th>Высшая С.О. (кислотный)</th></tr>
            </thead>
            <tbody>
              <tr><td>Хром ($\\ce{Cr}$)</td><td>$\\ce{CrO}$ (+2)</td><td>$\\ce{Cr2O3}$ (+3)</td><td>$\\ce{CrO3}$ (+6) → $\\ce{H2CrO4}$</td></tr>
              <tr><td>Марганец ($\\ce{Mn}$)</td><td>$\\ce{MnO}$ (+2)</td><td>$\\ce{MnO2}$ (+4)</td><td>$\\ce{Mn2O7}$ (+7) → $\\ce{HMnO4}$</td></tr>
              <tr><td>Железо ($\\ce{Fe}$)</td><td>$\\ce{FeO}$ (+2)</td><td>$\\ce{Fe2O3}$ (+3) (слабо амф.)</td><td>ферраты ($\\ce{FeO4^{2-}}$, +6)</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 't2-b2',
      title: '2. Химические свойства оксидов',
      html: `
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Реагент</th><th>Оснóвный оксид ($\\ce{CaO}$)</th><th>Кислотный оксид ($\\ce{SO3}$)</th><th>Амфотерный оксид ($\\ce{ZnO}$)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Вода</strong></td>
                <td>Только оксиды щел. и щ/з Ме:<br>$\\ce{CaO + H2O -> Ca(OH)2}$</td>
                <td>Все, кроме $\\ce{SiO2}$:<br>$\\ce{SO3 + H2O -> H2SO4}$</td>
                <td><strong>НЕ реагируют!</strong></td>
              </tr>
              <tr>
                <td><strong>Кислота</strong></td>
                <td>$\\ce{CaO + 2HCl -> CaCl2 + H2O}$</td>
                <td>Нет</td>
                <td>$\\ce{ZnO + 2HCl -> ZnCl2 + H2O}$</td>
              </tr>
              <tr>
                <td><strong>Щёлочь</strong></td>
                <td>Нет</td>
                <td>$\\ce{SO3 + 2NaOH -> Na2SO4 + H2O}$</td>
                <td>Сплав: $\\ce{ZnO + 2NaOH ->[t] Na2ZnO2 + H2O}$<br>Р-р: $\\ce{ZnO + 2NaOH + H2O -> Na2[Zn(OH)4]}$</td>
              </tr>
              <tr>
                <td><strong>Противоп. оксид</strong></td>
                <td>$\\ce{CaO + CO2 -> CaCO3}$</td>
                <td>$\\ce{Na2O + SO3 -> Na2SO4}$</td>
                <td>$\\ce{ZnO + Na2O ->[t] Na2ZnO2}$<br>$\\ce{ZnO + SO3 -> ZnSO4}$</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Особые свойства некоторых оксидов</h3>
        <ul>
          <li><strong>Нелетучий $\\ce{SiO2}$ вытесняет летучие оксиды при сплавлении:</strong> $\\ce{CaCO3 + SiO2 ->[t] CaSiO3 + CO2 ^}$.</li>
          <li><strong>$\\ce{NO2}$ — кислотный оксид без «своей» кислоты (смешанный ангидрид):</strong> $\\ce{2NO2 + H2O -> HNO3 + HNO2}$, в щелочи $\\ce{2NO2 + 2NaOH -> NaNO3 + NaNO2 + H2O}$.</li>
          <li><strong>$\\ce{CO2}$ с избытком → кислая соль:</strong> $\\ce{CaCO3 + CO2 + H2O -> Ca(HCO3)2}$.</li>
          <li><strong>Несолеобразующий $\\ce{CO}$</strong> проявляет восстановительные свойства: $\\ce{FeO + CO ->[t] Fe + CO2}$, $\\ce{2CO + O2 -> 2CO2}$.</li>
        </ul>
      `
    },
    {
      id: 't2-b3',
      title: '3. Способы получения оксидов',
      html: `
        <ol class="algo-steps">
          <li><div><strong>Взаимодействие простых веществ с кислородом:</strong> $\\ce{4P + 5O2 -> 2P2O5}$, $\\ce{2Mg + O2 -> 2MgO}$. <em>Исключения:</em> галогены, $\\ce{Au}$, $\\ce{Pt}$, $\\ce{Ag}$ напрямую с $\\ce{O2}$ не реагируют; $\\ce{Na}$ даёт пероксид $\\ce{Na2O2}$, а $\\ce{K}$ — надпероксид $\\ce{KO2}$!</div></li>
          <li><div><strong>Термическое разложение нерастворимых оснований, кислородсодержащих кислот и солей:</strong><br>$\\ce{Cu(OH)2 ->[t] CuO + H2O}$, $\\ce{CaCO3 ->[t] CaO + CO2 ^}$, $\\ce{H2SiO3 ->[t] SiO2 + H2O}$.</div></li>
          <li><div><strong>Обжиг сульфидов и горение сложных веществ:</strong><br>$\\ce{2ZnS + 3O2 ->[t] 2ZnO + 2SO2 ^}$, $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$.</div></li>
          <li><div><strong>Окисление низших оксидов до высших:</strong> $\\ce{2SO2 + O2 <=>[V2O5, t] 2SO3}$, $\\ce{2NO + O2 -> 2NO2}$.</div></li>
          <li><div><strong>Восстановление высших оксидов:</strong> $\\ce{Na2O2 + 2Na ->[t] 2Na2O}$ (способ получить именно оксид натрия!).</div></li>
        </ol>
        <p>Дальше: <a href="#topic-03" class="xref">Тема 3: Кислоты →</a> · О комплексных гидроксосоединениях: <a href="#topic-06" class="xref">Тема 6 →</a></p>
      `
    }
  ],
  cheatSheetHtml: `
    <div class="cheat-sheet-grid">
      <div class="cs-card">
        <h3>4 несолеобразующих оксида</h3>
        <p style="font-size:1.1rem;font-weight:700;color:var(--warning);">$\\ce{CO}$, $\\ce{NO}$, $\\ce{N2O}$, $\\ce{SiO}$</p>
        <p>Не реагируют ни с водой, ни с кислотами, ни со щелочами (в обычных условиях).</p>
      </div>
      <div class="cs-card">
        <h3>Правило классификации по С.О. металла</h3>
        <ul>
          <li><strong>+1, +2</strong> → оснóвные (искл.: $\\ce{ZnO, BeO, SnO, PbO}$ — амфотерные!)</li>
          <li><strong>+3, +4</strong> → амфотерные ($\\ce{Al2O3, Cr2O3, Fe2O3, MnO2}$)</li>
          <li><strong>+5, +6, +7</strong> → кислотные ($\\ce{V2O5, CrO3, Mn2O7}$)</li>
        </ul>
      </div>
      <div class="cs-card">
        <h3>Оксиды + вода</h3>
        <ul>
          <li><strong>Оснóвные:</strong> только $\\ce{Li, Na, K, Rb, Cs, Ca, Sr, Ba}$ (т.е. дающие щёлочь). $\\ce{MgO}$ — почти нет (слабо при кипячении), $\\ce{CuO, FeO}$ — нет.</li>
          <li><strong>Кислотные:</strong> все, <strong>кроме $\\ce{SiO2}$</strong>.</li>
          <li><strong>Амфотерные:</strong> НИ ОДИН не растворяется и не реагирует с водой.</li>
        </ul>
      </div>
      <div class="cs-card">
        <h3>Амфотерный оксид + NaOH</h3>
        <ul>
          <li><strong>Сплавление:</strong> $\\ce{Al2O3 + 2NaOH ->[t] 2NaAlO2 + H2O}$</li>
          <li><strong>Раствор:</strong> $\\ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}$</li>
          <li><strong>Сплавление с карбонатом:</strong> $\\ce{ZnO + Na2CO3 ->[t] Na2ZnO2 + CO2 ^}$</li>
        </ul>
      </div>
      <div class="cs-card cs-wide">
        <h3>НЕ оксиды (частый подвох!)</h3>
        <p>$\\ce{H2O2}$, $\\ce{Na2O2}$, $\\ce{BaO2}$ — <strong>пероксиды</strong> (С.О. кислорода $-1$). $\\ce{KO2}$ — <strong>надпероксид</strong> ($-1/2$). $\\ce{OF2}$ — <strong>фторид кислорода</strong> ($+2$).</p>
      </div>
    </div>
  `,
  traps: [
    {
      title: 'Пероксиды и $\\ce{OF2}$ — это не оксиды',
      explanationHtml: 'В определении оксида кислород обязан иметь С.О. <strong>$-2$</strong>. В $\\ce{Na2O2}$ и $\\ce{H2O2}$ кислород в С.О. $-1$ (связь O–O), в $\\ce{KO2}$ — $-1/2$, а в $\\ce{OF2}$ — вообще $+2$, так как фтор электроотрицательнее кислорода!'
    },
    {
      title: '$\\ce{SiO2}$ не реагирует с водой и обычными кислотами',
      explanationHtml: 'Хотя $\\ce{SiO2}$ — кислотный оксид, он не реагирует с водой (кремниевую кислоту $\\ce{H2SiO3}$ получают только косвенно, из силикатов!). Из кислот $\\ce{SiO2}$ растворяется только в плавиковой: $\\ce{SiO2 + 4HF -> SiF4 ^ + 2H2O}$.'
    },
    {
      title: 'Не все основные оксиды реагируют с водой',
      explanationHtml: 'С водой реагируют только оксиды щелочных и щёлочноземельных металлов ($\\ce{CaO, BaO, Na2O, K2O, Li2O}$). $\\ce{CuO, FeO, NiO}$ с водой НЕ реагируют — соответствующие основания получают обменом.'
    },
    {
      title: 'Горение натрия и калия не даёт оксидов',
      explanationHtml: 'При сжигании $\\ce{Li}$ образуется оксид $\\ce{Li2O}$, но $\\ce{Na}$ даёт <strong>пероксид $\\ce{Na2O2}$</strong>, а $\\ce{K, Rb, Cs}$ — <strong>надпероксиды $\\ce{KO2}$</strong>!'
    },
    {
      title: 'Амфотерность $\\ce{CrO, Cr2O3, CrO3}$',
      explanationHtml: 'Не путайте оксиды хрома! $\\ce{CrO}$ (чёрный) — оснóвный, $\\ce{Cr2O3}$ (зелёный) — амфотерный, $\\ce{CrO3}$ (тёмно-красный) — кислотный (ангидрид хромовой и дихромовой кислот).'
    },
    {
      title: '$\\ce{Fe3O4}$ — это двойной оксид',
      explanationHtml: 'В железной окалине $\\ce{Fe3O4}$ ($\\ce{FeO * Fe2O3}$) формальная средняя С.О. железа $+8/3$, но на самом деле там один ион $\\ce{Fe^{2+}}$ и два $\\ce{Fe^{3+}}$. При реакции с $\\ce{HCl}$ образуется смесь двух солей: $\\ce{Fe3O4 + 8HCl -> FeCl2 + 2FeCl3 + 4H2O}$.'
    }
  ],
  practiceTasks: [
    {
      id: 'p2-1',
      promptHtml: 'Распределите вещества по классам оксидов (и отметьте те, которые не являются оксидами): $\\ce{CO, CrO3, ZnO, N2O5, H2O2, FeO, Al2O3, NO, Na2O2, Mn2O7, SiO2, OF2}$.',
      hintHtml: 'Сначала проверьте С.О. кислорода, затем выделите 4 несолеобразующих оксида.',
      solutionHtml: `
        <ul>
          <li><strong>Оснóвные:</strong> $\\ce{FeO}$</li>
          <li><strong>Амфотерные:</strong> $\\ce{ZnO, Al2O3}$</li>
          <li><strong>Кислотные:</strong> $\\ce{CrO3, N2O5, Mn2O7, SiO2}$</li>
          <li><strong>Несолеобразующие:</strong> $\\ce{CO, NO}$</li>
          <li><strong>НЕ оксиды:</strong> $\\ce{H2O2}$ (пероксид), $\\ce{Na2O2}$ (пероксид), $\\ce{OF2}$ (фторид кислорода)</li>
        </ul>
      `
    },
    {
      id: 'p2-2',
      promptHtml: 'Напишите уравнения реакций $\\ce{ZnO}$ с: а) $\\ce{H2SO4}$; б) $\\ce{NaOH}$ при сплавлении; в) водным раствором $\\ce{NaOH}$.',
      hintHtml: 'В растворе образуется гидроксокомплекс с К.Ч. = 4.',
      solutionHtml: `
        <ul>
          <li>а) $\\ce{ZnO + H2SO4 -> ZnSO4 + H2O}$</li>
          <li>б) $\\ce{ZnO + 2NaOH ->[t] Na2ZnO2 + H2O}$ (цинкат натрия)</li>
          <li>в) $\\ce{ZnO + 2NaOH + H2O -> Na2[Zn(OH)4]}$ (тетрагидроксоцинкат натрия)</li>
        </ul>
      `
    },
    {
      id: 'p2-3',
      promptHtml: 'Напишите уравнение реакции оксида азота(IV) с водой и раствором гидроксида калия.',
      hintHtml: '$\\ce{NO2}$ диспропорционирует сразу на $+3$ и $+5$.',
      solutionHtml: `
        <ul>
          <li>С водой: $\\ce{2NO2 + H2O -> HNO3 + HNO2}$</li>
          <li>Со щёлочью: $\\ce{2NO2 + 2KOH -> KNO3 + KNO2 + H2O}$</li>
        </ul>
        <p>Примечание: в присутствии $\\ce{O2}$ образуется только нитрат: $\\ce{4NO2 + O2 + 2H2O -> 4HNO3}$.</p>
      `
    },
    {
      id: 'p2-4',
      promptHtml: 'Как получить $\\ce{Na2O}$ (именно оксид, а не пероксид), исходя из металлического натрия?',
      hintHtml: 'Прямое горение даёт $\\ce{Na2O2}$, затем нужно восстановить его натрием.',
      solutionHtml: `
        <p>1. Сжигание натрия на воздухе: $\\ce{2Na + O2 -> Na2O2}$</p>
        <p>2. Прокаливание пероксида с избытком натрия: $\\ce{Na2O2 + 2Na ->[t] 2Na2O}$</p>
      `
    },
    {
      id: 'p2-5',
      promptHtml: 'Закончите и уравняйте все уравнения реакций с участием оксидов: а) $\\ce{Na2O + SO3 ->}$; б) $\\ce{CaO + H2O ->}$; в) $\\ce{CuO + P2O5 ->}$; г) $\\ce{ZnO + K2O ->[t]}$; д) $\\ce{ZnO + HCl ->}$; е) $\\ce{ZnO + Ca(OH)2 ->}$; ж) $\\ce{SO2 + H2O <=>}$; з) $\\ce{SO3 + Ba(OH)2 ->}$.',
      hintHtml: 'Для амфотерного $\\ce{ZnO}$ с $\\ce{Ca(OH)2}$ различайте сплавление (цинкат) и водный раствор (гидроксокомплекс).',
      solutionHtml: `
        <ul>
          <li>а) $\\ce{Na2O + SO3 -> Na2SO4}$ (оснóвный + кислотный оксид → соль)</li>
          <li>б) $\\ce{CaO + H2O -> Ca(OH)2}$ (гашение извести)</li>
          <li>в) $\\ce{3CuO + P2O5 ->[t] Cu3(PO4)2}$ (фосфат меди(II))</li>
          <li>г) $\\ce{ZnO + K2O ->[t] K2ZnO2}$ (цинкат калия; $\\ce{ZnO}$ проявляет кислотные свойства)</li>
          <li>д) $\\ce{ZnO + 2HCl -> ZnCl2 + H2O}$ ($\\ce{ZnO}$ проявляет оснóвные свойства)</li>
          <li>е) Сплавление: $\\ce{ZnO + Ca(OH)2 ->[t] CaZnO2 + H2O}$;<br>в растворе: $\\ce{ZnO + Ca(OH)2 + H2O -> Ca[Zn(OH)4]}$</li>
          <li>ж) $\\ce{SO2 + H2O <=> H2SO3}$ (обратимая реакция, слабая/средняя кислота)</li>
          <li>з) $\\ce{SO3 + Ba(OH)2 -> BaSO4 v + H2O}$ (белый осадок сульфата бария)</li>
        </ul>
      `
    },
    {
      id: 'p2-6',
      promptHtml: 'Какие из перечисленных оксидов реагируют с водой: $\\ce{CaO, Na2O, SiO2, CuO, P2O5, CrO3}$? Запишите уравнения возможных реакций.',
      hintHtml: 'С водой реагируют оксиды щелочных/щ/з металлов и все кислотные оксиды, кроме $\\ce{SiO2}$.',
      solutionHtml: `
        <p><strong>Реагируют с водой:</strong></p>
        <ul>
          <li>$\\ce{CaO + H2O -> Ca(OH)2}$ (щёлочь / малорастворимое основание)</li>
          <li>$\\ce{Na2O + H2O -> 2NaOH}$ (щёлочь)</li>
          <li>$\\ce{P2O5 + 3H2O ->[t] 2H3PO4}$ (ортофосфорная кислота; на холоде — метафосфорная $\\ce{HPO3}$)</li>
          <li>$\\ce{CrO3 + H2O -> H2CrO4}$ (хромовая кислота; при недостатке воды — $\\ce{H2Cr2O7}$)</li>
        </ul>
        <p><strong>НЕ реагируют с водой:</strong> $\\ce{SiO2}$ (нерастворимый кислотный оксид — исключение!) и $\\ce{CuO}$ (нерастворимому основанию $\\ce{Cu(OH)2}$ соответствует).</p>
      `
    },
    {
      id: 'p2-7',
      promptHtml: 'Определите, какие из веществ попарно взаимодействуют между собой: $\\ce{CaO, K2O, Al2O3, SO3}$. Напишите уравнения всех возможных реакций (проверьте все 6 пар).',
      hintHtml: 'Оснóвный + оснóвный не реагируют. Амфотерный $\\ce{Al2O3}$ реагирует и с оснóвными (при сплавлении), и с кислотным оксидом!',
      solutionHtml: `
        <p>Всего $\\binom{4}{2} = 6$ пар:</p>
        <ul>
          <li>$\\ce{CaO + K2O}$ — <strong>не реагируют</strong> (оба оснóвные)</li>
          <li>$\\ce{CaO + SO3 -> CaSO4}$ (оснóвный + кислотный)</li>
          <li>$\\ce{K2O + SO3 -> K2SO4}$ (оснóвный + кислотный)</li>
          <li>$\\ce{CaO + Al2O3 ->[t] Ca(AlO2)2}$ (метаалюминат кальция, сплавление)</li>
          <li>$\\ce{K2O + Al2O3 ->[t] 2KAlO2}$ (метаалюминат калия, сплавление)</li>
          <li>$\\ce{Al2O3 + 3SO3 -> Al2(SO4)3}$ (амфотерный + кислотный)</li>
        </ul>
        <p>Итог: идут <strong>5 реакций из 6</strong>.</p>
      `
    },
    {
      id: 'p2-8',
      promptHtml: 'Предложите способы получения оксида фосфора(V) $\\ce{P2O5}$ и оксида меди(II) $\\ce{CuO}$ (минимум по 2–3 реакции для каждого).',
      hintHtml: 'Используйте горение простых веществ, термическое разложение и дегидратацию кислот.',
      solutionHtml: `
        <p><strong>Получение $\\ce{P2O5}$:</strong></p>
        <ul>
          <li>Сжигание фосфора в избытке кислорода: $\\ce{4P + 5O2 ->[t] 2P2O5}$</li>
          <li>Горение фосфина: $\\ce{2PH3 + 4O2 ->[t] P2O5 + 3H2O}$</li>
        </ul>
        <p><strong>Получение $\\ce{CuO}$:</strong></p>
        <ul>
          <li>Окисление меди при нагревании: $\\ce{2Cu + O2 ->[t] 2CuO}$</li>
          <li>Термическое разложение гидроксида: $\\ce{Cu(OH)2 ->[t] CuO + H2O}$</li>
          <li>Разложение малахита или нитрата: $\\ce{(CuOH)2CO3 ->[t] 2CuO + CO2 ^ + H2O}$; $\\ce{2Cu(NO3)2 ->[t] 2CuO + 4NO2 ^ + O2 ^}$</li>
          <li>Обжиг сульфида меди(II): $\\ce{2CuS + 3O2 ->[t] 2CuO + 2SO2 ^}$</li>
        </ul>
      `
    }
  ],
  quiz: [
    {
      questionHtml: 'Какой ряд состоит только из несолеобразующих оксидов?',
      options: ['$\\ce{CO, NO, N2O, SiO}$', '$\\ce{CO, CO2, NO, NO2}$', '$\\ce{SO2, NO, N2O, SiO2}$', '$\\ce{NO, N2O, N2O3, CO}$'],
      correctIndex: 0,
      explanationHtml: 'Только 4 несолеобразующих оксида нужно знать твёрдо: $\\ce{CO, NO, N2O, SiO}$.'
    },
    {
      questionHtml: 'Какое вещество НЕ относится к классу оксидов?',
      options: ['$\\ce{SO3}$', '$\\ce{Mn2O7}$', '$\\ce{BaO2}$', '$\\ce{ZnO}$'],
      correctIndex: 2,
      explanationHtml: '$\\ce{BaO2}$ — пероксид бария, в нём кислород имеет степень окисления $-1$.'
    },
    {
      questionHtml: 'С каким веществом реагирует оксид кремния(IV) $\\ce{SiO2}$?',
      options: ['$\\ce{H2O}$', '$\\ce{HCl}$', '$\\ce{HF}$', '$\\ce{CO2}$'],
      correctIndex: 2,
      explanationHtml: 'Из всех кислот $\\ce{SiO2}$ реагирует только с плавиковой кислотой: $\\ce{SiO2 + 4HF -> SiF4 ^ + 2H2O}$.'
    },
    {
      questionHtml: 'Какой характер проявляет оксид хрома(VI) $\\ce{CrO3}$?',
      options: ['Оснóвный', 'Амфотерный', 'Кислотный', 'Несолеобразующий'],
      correctIndex: 2,
      explanationHtml: 'Оксиды металлов в высоких степенях окисления ($+5, +6, +7$) — кислотные. $\\ce{CrO3}$ отвечает хромовой ($\\ce{H2CrO4}$) и дихромовой ($\\ce{H2Cr2O7}$) кислотам.'
    },
    {
      questionHtml: 'Что образуется при взаимодействии $\\ce{Fe3O4}$ с избытком соляной кислоты?',
      options: ['Только $\\ce{FeCl2}$', 'Только $\\ce{FeCl3}$', 'Смесь $\\ce{FeCl2}$ и $\\ce{FeCl3}$', 'Реакция не идёт'],
      correctIndex: 2,
      explanationHtml: '$\\ce{Fe3O4}$ — двойной оксид $\\ce{FeO * Fe2O3}$, поэтому даёт обе соли: $\\ce{Fe3O4 + 8HCl -> FeCl2 + 2FeCl3 + 4H2O}$.'
    },
    {
      questionHtml: 'Какой оксид НЕ реагирует с водой при обычных условиях?',
      options: ['$\\ce{CaO}$', '$\\ce{SO3}$', '$\\ce{P2O5}$', '$\\ce{CuO}$'],
      correctIndex: 3,
      explanationHtml: '$\\ce{CuO}$ — оксид неактивного металла, соответствующий нерастворимому основанию $\\ce{Cu(OH)2}$, с водой не взаимодействует.'
    }
  ],
  flashcards: [
    { id: 'fc-02-1', frontHtml: 'Назовите все 4 несолеобразующих оксида.', backHtml: '$\\ce{CO}$, $\\ce{NO}$, $\\ce{N2O}$, $\\ce{SiO}$.' },
    { id: 'fc-02-2', frontHtml: 'Какие оксиды металлов со С.О. $+2$ являются <strong>амфотерными</strong>?', backHtml: '$\\ce{ZnO}$, $\\ce{BeO}$, $\\ce{SnO}$, $\\ce{PbO}$.' },
    { id: 'fc-02-3', frontHtml: 'Что образуется при горении $\\ce{Na}$ и $\\ce{K}$ в кислороде?', backHtml: '$\\ce{Na -> Na2O2}$ (пероксид);<br>$\\ce{K -> KO2}$ (надпероксид).' },
    { id: 'fc-02-4', frontHtml: 'Какой кислотный оксид не реагирует с водой?', backHtml: '$\\ce{SiO2}$ (кремнезём). Реагирует со щелочами и $\\ce{HF}$: $\\ce{SiO2 + 4HF -> SiF4 ^ + 2H2O}$.' },
    { id: 'fc-02-5', frontHtml: 'Продукт реакции $\\ce{2NO2 + 2NaOH -> ?}$', backHtml: '$\\ce{NaNO3 + NaNO2 + H2O}$ (нитрат + нитрит + вода).' }
  ]
});
