window.CHEM_TOPICS = window.CHEM_TOPICS || [];
window.CHEM_TOPICS.push({
  id: 'topic-03',
  number: 3,
  title: 'Кислоты',
  shortDesc: 'Классификация, сила кислот, диссоциация, кислоты-окислители (HNO₃ и конц. H₂SO₄)',
  theoryBlocks: [
    {
      id: 't3-b1',
      title: '1. Определение и классификация кислот',
      html: `
        <p><strong>Кислоты</strong> (по Аррениусу) — сложные вещества, состоящие из атомов водорода, способных замещаться на атомы металла, и кислотного остатка; в водном растворе диссоциируют с образованием катионов водорода $\\ce{H+}$ (точнее, ионов гидроксония $\\ce{H3O+}$).</p>
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Признак классификации</th><th>Группы и примеры</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>По наличию кислорода</strong></td><td><em>Бескислородные:</em> $\\ce{HF, HCl, HBr, HI, H2S, HCN}$<br><em>Кислородсодержащие:</em> $\\ce{HNO3, H2SO4, H3PO4, H2CO3, HClO4}$</td></tr>
              <tr><td><strong>По основности</strong> (число подвижных H)</td><td><em>Одноосновные:</em> $\\ce{HCl, HNO3, CH3COOH}$<br><em>Двухосновные:</em> $\\ce{H2SO4, H2S, H2CO3, H2SO3}$<br><em>Трёхосновные:</em> $\\ce{H3PO4, H3BO3}$</td></tr>
              <tr><td><strong>По силе (степени диссоциации)</strong></td><td><em>Сильные:</em> $\\ce{HClO4, HI, HBr, HCl, H2SO4, HNO3, HMnO4}$<br><em>Средние:</em> $\\ce{H3PO4, HF, H2SO3, HNO2, H2C2O4}$<br><em>Слабые:</em> $\\ce{H2CO3, H2S, H2SiO3, HCN, CH3COOH, HClO}$</td></tr>
              <tr><td><strong>По растворимости в воде</strong></td><td><em>Растворимые:</em> почти все. <em>Нерастворимые:</em> $\\ce{H2SiO3}$ (а также малорастворимая $\\ce{H3BO3}$ на холоде)</td></tr>
              <tr><td><strong>По летучести</strong></td><td><em>Летучие:</em> $\\ce{HCl, HBr, HI, H2S, HNO3, CH3COOH}$<br><em>Нелетучие:</em> $\\ce{H2SO4, H3PO4, H2SiO3}$</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout info">
          <strong class="callout-title">Правило Полинга для силы кислородсодержащих кислот $\\ce{H_nEO_m}$</strong>
          Вычислите разность $p = m - n$ (число «негидроксильных» атомов кислорода):
          $p = 0$ — очень слабая ($\\ce{HClO}$);
          $p = 1$ — слабая/средняя ($\\ce{HNO2, H3PO4, H2SO3}$);
          $p = 2$ — сильная ($\\ce{HNO3, H2SO4}$);
          $p = 3$ — очень сильная ($\\ce{HClO4, HMnO4}$).
        </div>
      `
    },
    {
      id: 't3-b2',
      title: '2. Ступенчатая диссоциация многоосновных кислот',
      html: `
        <p>Многоосновные кислоты диссоциируют в водном растворе <strong>ступенчато</strong>, причём каждая следующая ступень протекает значительно слабее предыдущей ($K_1 \\gg K_2 \\gg K_3$), так как отрывать положительный $\\ce{H+}$ от отрицательно заряженного аниона всё труднее.</p>
        <div class="diagram-box">
          <svg viewBox="0 0 700 180" width="680" aria-label="Ступенчатая диссоциация фосфорной кислоты">
            <rect x="20" y="20" width="120" height="44" rx="8" fill="#242F46" stroke="#A855F7" stroke-width="1.5"/>
            <text x="80" y="47" text-anchor="middle" fill="#F1F5F9" font-size="14" font-weight="700">H₃PO₄</text>

            <line x1="140" y1="42" x2="210" y2="42" stroke="#22C55E" stroke-width="2"/>
            <text x="175" y="33" text-anchor="middle" fill="#4ADE80" font-size="10.5">K₁ ≈ 7·10⁻³</text>
            <text x="175" y="57" text-anchor="middle" fill="#94A3B8" font-size="10">− H⁺</text>

            <rect x="210" y="20" width="125" height="44" rx="8" fill="#1C2436" stroke="#38BDF8"/>
            <text x="272" y="47" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="700">H₂PO₄⁻</text>

            <line x1="335" y1="42" x2="405" y2="42" stroke="#F59E0B" stroke-width="2"/>
            <text x="370" y="33" text-anchor="middle" fill="#FBBF24" font-size="10.5">K₂ ≈ 6·10⁻⁸</text>
            <text x="370" y="57" text-anchor="middle" fill="#94A3B8" font-size="10">− H⁺</text>

            <rect x="405" y="20" width="125" height="44" rx="8" fill="#1C2436" stroke="#F59E0B"/>
            <text x="467" y="47" text-anchor="middle" fill="#FCD34D" font-size="14" font-weight="700">HPO₄²⁻</text>

            <line x1="530" y1="42" x2="590" y2="42" stroke="#EF4444" stroke-width="2"/>
            <text x="560" y="33" text-anchor="middle" fill="#F87171" font-size="10.5">K₃ ≈ 4·10⁻¹³</text>
            <text x="560" y="57" text-anchor="middle" fill="#94A3B8" font-size="10">− H⁺</text>

            <rect x="590" y="20" width="95" height="44" rx="8" fill="#131B2A" stroke="#EF4444"/>
            <text x="637" y="47" text-anchor="middle" fill="#F87171" font-size="14" font-weight="700">PO₄³⁻</text>

            <rect x="20" y="96" width="665" height="62" rx="10" fill="#131B2A" stroke="rgba(148,163,184,0.2)"/>
            <text x="352" y="121" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">Соответствующие соли ортофосфорной кислоты:</text>
            <text x="145" y="143" text-anchor="middle" fill="#7DD3FC" font-size="11.5">NaH₂PO₄ — дигидрофосфат</text>
            <text x="370" y="143" text-anchor="middle" fill="#FCD34D" font-size="11.5">Na₂HPO₄ — гидрофосфат</text>
            <text x="580" y="143" text-anchor="middle" fill="#F87171" font-size="11.5">Na₃PO₄ — фосфат</text>
          </svg>
          <div class="diagram-caption">Ступенчатая диссоциация $\\ce{H3PO4}$ и образование кислых солей</div>
        </div>
        <p><strong>Особый ряд фосфорных кислот (основность ≠ числу H!):</strong></p>
        <ul>
          <li>$\\ce{H3PO4}$ (ортофосфорная) — <strong>трёхосновная</strong> (три группы P–OH).</li>
          <li>$\\ce{H3PO3}$ (фосфористая) — <strong>двухосновная</strong> (один атом H напрямую связан с P: $\\ce{H-P(=O)(OH)2}$!).</li>
          <li>$\\ce{H3PO2}$ (фосфорноватистая) — <strong>одноосновная</strong> (два атома H связаны с P: $\\ce{H2P(=O)OH}$!).</li>
        </ul>
      `
    },
    {
      id: 't3-b3',
      title: '3. Общие химические свойства кислот',
      html: `
        <ol class="algo-steps">
          <li><div><strong>Индикаторы:</strong> лакмус — красный, метилоранж — розовый/красный, фенолфталеин — бесцветный.</div></li>
          <li><div><strong>С металлами до H в ряду активности</strong> (кислоты-неокислители): $\\ce{Zn + 2HCl -> ZnCl2 + H2 ^}$. С железом образуются соли $\\ce{Fe^{2+}}$: $\\ce{Fe + H2SO4(разб.) -> FeSO4 + H2 ^}$.</div></li>
          <li><div><strong>С оснóвными и амфотерными оксидами:</strong> $\\ce{CuO + 2HNO3 -> Cu(NO3)2 + H2O}$; $\\ce{Al2O3 + 6HCl -> 2AlCl3 + 3H2O}$.</div></li>
          <li><div><strong>С основаниями (реакция нейтрализации):</strong> $\\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$. При недостатке щёлочи — кислая соль $\\ce{NaHSO4}$.</div></li>
          <li><div><strong>С солями</strong> (если выпадает осадок, выделяется газ или образуется слабый электролит): $\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2 ^}$; $\\ce{AgNO3 + HCl -> AgCl v + HNO3}$.</div></li>
          <li><div><strong>Нелетучая кислота вытесняет летучую из твёрдой соли:</strong> $\\ce{NaCl(тв.) + H2SO4(конц.) ->[t] NaHSO4 + HCl ^}$.</div></li>
        </ol>
      `
    },
    {
      id: 't3-b4',
      title: '4. Особые кислоты-окислители: $\\ce{HNO3}$ и $\\ce{H2SO4(конц.)}$',
      html: `
        <p>Азотная кислота любой концентрации и концентрированная серная кислота <strong>почти никогда не выделяют водород $\\ce{H2}$</strong> — вместо $\\ce{H+}$ восстанавливается центральный атом ($\\ce{N^{+5}}$ или $\\ce{S^{+6}}$).</p>
        <div class="table-wrap">
          <table class="chem-table">
            <thead>
              <tr><th>Кислота</th><th>Активные Ме (Li–Zn)</th><th>Средние Ме (Fe–Pb)</th><th>Неактивные Ме (Cu, Hg, Ag)</th><th>Пассивация (холод)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>$\\ce{HNO3}$ (конц.)</strong></td>
                <td>$\\ce{N2O}$ (или $\\ce{NO2}$)</td>
                <td>$\\ce{NO2}$</td>
                <td>$\\ce{NO2}$</td>
                <td><strong>$\\ce{Fe, Al, Cr}$</strong> (на холоде!)</td>
              </tr>
              <tr>
                <td><strong>$\\ce{HNO3}$ (разб.)</strong></td>
                <td>$\\ce{NH4NO3}$ / $\\ce{N2}$ / $\\ce{N2O}$</td>
                <td>$\\ce{NO}$</td>
                <td>$\\ce{NO}$</td>
                <td>Нет</td>
              </tr>
              <tr>
                <td><strong>$\\ce{H2SO4}$ (конц.)</strong></td>
                <td>$\\ce{H2S}$ (или $\\ce{S}$)</td>
                <td>$\\ce{SO2}$ (или $\\ce{S}$)</td>
                <td>$\\ce{SO2}$ (при нагревании)</td>
                <td><strong>$\\ce{Fe, Al, Cr}$</strong> (на холоде!)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <strong class="callout-title">Примеры ключевых ОВР, которые спрашивают на каждом экзамене</strong>
          $\\ce{Cu + 4HNO3(конц.) -> Cu(NO3)2 + 2NO2 ^ + 2H2O}$<br>
          $\\ce{3Cu + 8HNO3(разб.) -> 3Cu(NO3)2 + 2NO ^ + 4H2O}$<br>
          $\\ce{Cu + 2H2SO4(конц.) ->[t] CuSO4 + SO2 ^ + 2H2O}$<br>
          $\\ce{Au, Pt}$ не реагируют даже с конц. $\\ce{HNO3}$ и $\\ce{H2SO4}$ — их растворяет <strong>царская водка</strong> (смесь $\\ce{HNO3 + 3HCl}$).
        </div>
        <p><strong>Окисление неметаллов:</strong> $\\ce{C + 2H2SO4(конц.) ->[t] CO2 ^ + 2SO2 ^ + 2H2O}$; $\\ce{P + 5HNO3(конц.) -> H3PO4 + 5NO2 ^ + H2O}$.</p>
        <p>Дальше: <a href="#topic-04" class="xref">Тема 4: Соли →</a></p>
      `
    }
  ],
  cheatSheetHtml: `
    <div class="cheat-sheet-grid">
      <div class="cs-card">
        <h3>Сильные кислоты (выучить 7 шт.)</h3>
        <p>$\\ce{HClO4, HI, HBr, HCl, H2SO4, HNO3, HMnO4}$</p>
        <p><strong>Важно:</strong> $\\ce{HF}$ — кислота <em>средней силы</em> (слабее $\\ce{HCl}$ из-за прочной связи H–F и водородных связей $\\ce{F-H...F}$!).</p>
      </div>
      <div class="cs-card">
        <h3>Названия кислотных остатков</h3>
        <ul>
          <li>$\\ce{Cl-}$ хлорид · $\\ce{S^{2-}}$ сульфид</li>
          <li>$\\ce{SO3^{2-}}$ сульфит · $\\ce{SO4^{2-}}$ сульфат</li>
          <li>$\\ce{NO2-}$ нитрит · $\\ce{NO3-}$ нитрат</li>
          <li>$\\ce{CO3^{2-}}$ карбонат · $\\ce{SiO3^{2-}}$ силикат</li>
          <li>$\\ce{PO4^{3-}}$ фосфат · $\\ce{ClO4-}$ перхлорат</li>
        </ul>
      </div>
      <div class="cs-card">
        <h3>Пассивация на холоде</h3>
        <p><strong>$\\ce{Fe, Al, Cr}$</strong> не реагируют на холоде с конц. $\\ce{HNO3}$ и конц. $\\ce{H2SO4}$ (плотная оксидная плёнка!). Реакция идёт только при <strong>нагревании</strong> (до $\\ce{Fe^{3+}}$ и $\\ce{Cr^{3+}}$).</p>
      </div>
      <div class="cs-card">
        <h3>Основность кислот фосфора</h3>
        <ul>
          <li>$\\ce{H3PO4}$ — <strong>3</strong>-основная</li>
          <li>$\\ce{H3PO3}$ — <strong>2</strong>-основная (один H при P)</li>
          <li>$\\ce{H3PO2}$ — <strong>1</strong>-основная (два H при P)</li>
        </ul>
      </div>
      <div class="cs-card cs-wide">
        <h3>Золотое правило разбавления $\\ce{H2SO4}$</h3>
        <p>Всегда льют <strong>кислоту в воду</strong> тонкой струйкой при перемешивании (огромная теплота гидратации!), но никогда не воду в кислоту.</p>
      </div>
    </div>
  `,
  traps: [
    {
      title: 'Плавиковая кислота $\\ce{HF}$ — не сильная',
      explanationHtml: 'В ряду $\\ce{HF -> HCl -> HBr -> HI}$ сила бескислородных кислот <strong>возрастает</strong> (длина связи растёт, прочность падает). $\\ce{HF}$ — кислота слабая/средней силы, но при этом растворяет стекло ($\\ce{SiO2}$)!'
    },
    {
      title: 'Основность $\\ce{H3PO3}$ и $\\ce{H3PO2}$ не равна 3',
      explanationHtml: 'В $\\ce{H3PO3}$ только две группы –OH (третий водород связан с фосфором напрямую, связь P–H неполярна и не диссоциирует) — кислота <strong>двухосновная</strong> (соль $\\ce{Na2HPO3}$ — <em>средняя</em>!). В $\\ce{H3PO2}$ — только одна группа –OH (<strong>одноосновная</strong>).'
    },
    {
      title: 'Пассивация $\\ce{Fe, Al, Cr}$',
      explanationHtml: 'Концентрированные $\\ce{H2SO4}$ и $\\ce{HNO3}$ перевозят в <em>стальных</em> цистернах, потому что на холоде железо пассивируется. При нагревании реакция идёт бурно: $\\ce{2Fe + 6H2SO4(конц.) ->[t] Fe2(SO4)3 + 3SO2 ^ + 6H2O}$.'
    },
    {
      title: 'Нестабильные кислоты',
      explanationHtml: 'Угольная ($\\ce{H2CO3}$) и сернистая ($\\ce{H2SO3}$) кислоты в уравнениях обмена записываются как $\\ce{CO2 ^ + H2O}$ и $\\ce{SO2 ^ + H2O}$. А $\\ce{NH4OH}$ — как $\\ce{NH3 ^ + H2O}$ (или $\\ce{NH3 * H2O}$).'
    },
    {
      title: 'Конц. $\\ce{HNO3}$ всегда разлагается на свету',
      explanationHtml: '$\\ce{4HNO3 ->[h\\nu, t] 4NO2 ^ + O2 ^ + 2H2O}$ — поэтому концентрированную азотную кислоту хранят в склянках из тёмного стекла (жёлтый цвет старой $\\ce{HNO3}$ обусловлен растворённым $\\ce{NO2}$).'
    },
    {
      title: 'Галогены с водой и $\\ce{HCl}$ с $\\ce{Fe}$',
      explanationHtml: 'При реакции железа с $\\ce{HCl}$ или разб. $\\ce{H2SO4}$ образуется только $\\ce{Fe^{2+}}$ ($\\ce{FeCl2}$), а при реакции с $\\ce{Cl2}$ или горячей конц. $\\ce{H2SO4/HNO3}$ — $\\ce{Fe^{3+}}$ ($\\ce{FeCl3}$).'
    }
  ],
  practiceTasks: [
    {
      id: 'p3-1',
      promptHtml: 'Расположите кислоты в порядке возрастания силы: $\\ce{HClO, HClO3, HClO4, HClO2}$. Объясните с помощью правила Полинга.',
      hintHtml: 'Посчитайте разность $m - n$ (число кислородов минус число водородов).',
      solutionHtml: `
        <p>$\\ce{HClO}$ ($1-1=0$) &lt; $\\ce{HClO2}$ ($2-1=1$) &lt; $\\ce{HClO3}$ ($3-1=2$) &lt; $\\ce{HClO4}$ ($4-1=3$).</p>
        <p>Чем больше С.О. хлора ($+1 \\to +7$), тем сильнее он оттягивает электронную плотность от связи O–H, облегчая отрыв $\\ce{H+}$.</p>
      `
    },
    {
      id: 'p3-2',
      promptHtml: 'Напишите и уравняйте реакцию меди с разбавленной и концентрированной азотной кислотой.',
      hintHtml: 'В разбавленной выделяется $\\ce{NO}$, в концентрированной — бурый газ $\\ce{NO2}$.',
      solutionHtml: `
        <p><strong>Разбавленная:</strong> $\\ce{3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO ^ + 4H2O}$<br>
        Баланс: $\\ce{Cu^0 - 2e- -> Cu^{2+}}$ (×3), $\\ce{N^{+5} + 3e- -> N^{+2}}$ (×2).</p>
        <p><strong>Концентрированная:</strong> $\\ce{Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 ^ + 2H2O}$<br>
        Баланс: $\\ce{Cu^0 - 2e- -> Cu^{2+}}$ (×1), $\\ce{N^{+5} + 1e- -> N^{+4}}$ (×2).</p>
      `
    },
    {
      id: 'p3-3',
      promptHtml: 'Составьте уравнения ступенчатой диссоциации сернистой кислоты $\\ce{H2SO3}$ и назовите все образующиеся анионы.',
      hintHtml: 'Двухосновная кислота → 2 ступени.',
      solutionHtml: `
        <p>1-я ступень: $\\ce{H2SO3 <=> H+ + HSO3-}$ (гидросульфит-ион)</p>
        <p>2-я ступень: $\\ce{HSO3- <=> H+ + SO3^{2-}}$ (сульфит-ион)</p>
      `
    },
    {
      id: 'p3-4',
      promptHtml: 'С какими из перечисленных веществ реагирует разбавленная $\\ce{H2SO4}$: $\\ce{Cu, Fe, BaCl2, CO2, Al(OH)3, SiO2, Na2CO3}$?',
      hintHtml: 'Проверяйте ряд активности для металлов, кислотно-основную природу и признаки ионного обмена.',
      solutionHtml: `
        <p><strong>Реагирует:</strong> $\\ce{Fe}$ ($\\ce{H2 ^}$), $\\ce{BaCl2}$ ($\\ce{BaSO4 v}$), $\\ce{Al(OH)3}$ (нейтрализация), $\\ce{Na2CO3}$ ($\\ce{CO2 ^}$).</p>
        <p><strong>Не реагирует:</strong> $\\ce{Cu}$ (после H), $\\ce{CO2}$ и $\\ce{SiO2}$ (кислотные оксиды).</p>
      `
    }
  ],
  quiz: [
    {
      questionHtml: 'Какая кислота является наиболее сильной среди галогеноводородных?',
      options: ['$\\ce{HF}$', '$\\ce{HCl}$', '$\\ce{HBr}$', '$\\ce{HI}$'],
      correctIndex: 3,
      explanationHtml: 'С ростом радиуса галогена длина связи H–Hal увеличивается, энергия связи падает, протон легче отрывается: $\\ce{HF < HCl < HBr < HI}$.'
    },
    {
      questionHtml: 'Какая соль $\\ce{Na2HPO3}$ по классификации?',
      options: ['Кислая соль', 'Средняя соль', 'Оснóвная соль', 'Комплексная соль'],
      correctIndex: 1,
      explanationHtml: 'Фосфористая кислота $\\ce{H3PO3}$ — двухосновная! Один атом водорода в $\\ce{HPO3^{2-}}$ связан с фосфором и не замещается на металл, поэтому $\\ce{Na2HPO3}$ — средняя соль.'
    },
    {
      questionHtml: 'Какой газ преимущественно выделяется при реакции меди с концентрированной $\\ce{HNO3}$?',
      options: ['$\\ce{H2}$', '$\\ce{NO}$', '$\\ce{NO2}$', '$\\ce{N2O}$'],
      correctIndex: 2,
      explanationHtml: 'Концентрированная $\\ce{HNO3}$ с медью восстанавливается до бурого газа $\\ce{NO2}$.'
    },
    {
      questionHtml: 'Какие три металла пассивируются концентрированными $\\ce{HNO3}$ и $\\ce{H2SO4}$ на холоде?',
      options: ['$\\ce{Cu, Ag, Au}$', '$\\ce{Fe, Al, Cr}$', '$\\ce{Na, K, Ca}$', '$\\ce{Zn, Mg, Fe}$'],
      correctIndex: 1,
      explanationHtml: '$\\ce{Fe, Al, Cr}$ покрываются плотной защитной оксидной плёнкой на холоде; реакция идёт лишь при нагревании.'
    },
    {
      questionHtml: 'Какая кислота практически нерастворима в воде?',
      options: ['$\\ce{H3PO4}$', '$\\ce{H2SO3}$', '$\\ce{H2SiO3}$', '$\\ce{H2CO3}$'],
      correctIndex: 2,
      explanationHtml: 'Кремниевая кислота $\\ce{H2SiO3}$ выпадает в виде белого студенистого осадка.'
    },
    {
      questionHtml: 'Какое вещество образуется при взаимодействии железа с избытком соляной кислоты?',
      options: ['$\\ce{FeCl3}$ и $\\ce{H2}$', '$\\ce{FeCl2}$ и $\\ce{H2}$', '$\\ce{FeCl2}$ и $\\ce{Cl2}$', 'Реакция не идёт'],
      correctIndex: 1,
      explanationHtml: 'Протон $\\ce{H+}$ — слабый окислитель, он окисляет железо только до $\\ce{Fe^{2+}}$.'
    }
  ],
  flashcards: [
    { id: 'fc-03-1', frontHtml: 'Перечислите 7 сильных кислот.', backHtml: '$\\ce{HClO4, HI, HBr, HCl, H2SO4, HNO3, HMnO4}$.' },
    { id: 'fc-03-2', frontHtml: 'Основность $\\ce{H3PO4}$, $\\ce{H3PO3}$ и $\\ce{H3PO2}$?', backHtml: '$\\ce{H3PO4}$ — 3; $\\ce{H3PO3}$ — 2; $\\ce{H3PO2}$ — 1 (связи P–H не диссоциируют).' },
    { id: 'fc-03-3', frontHtml: 'Как реагирует $\\ce{Cu}$ с конц. $\\ce{H2SO4}$ при нагревании?', backHtml: '$\\ce{Cu + 2H2SO4(конц.) ->[t] CuSO4 + SO2 ^ + 2H2O}$.' },
    { id: 'fc-03-4', frontHtml: 'Что такое «царская водка» и что она растворяет?', backHtml: 'Смесь 1 объёма конц. $\\ce{HNO3}$ и 3 объёмов конц. $\\ce{HCl}$. Растворяет $\\ce{Au}$ и $\\ce{Pt}$ за счёт образования хлоридных комплексов ($\\ce{[AuCl4]-}$).' },
    { id: 'fc-03-5', frontHtml: 'Почему $\\ce{Fe, Al, Cr}$ не растворяются в холодной конц. $\\ce{HNO3}$?', backHtml: 'Из-за пассивации — образования тонкой плотной оксидной плёнки на поверхности металла.' }
  ]
});
