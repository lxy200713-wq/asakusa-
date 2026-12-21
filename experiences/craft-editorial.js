const kirikoPatterns = [
  {
    name: '魚子文', reading: 'ななこもん', english: 'NANAKO',
    text: '細かな斜線が交わり、粒が連なるような光をつくる。',
    svg: `<svg viewBox="0 0 240 240" aria-hidden="true"><defs><pattern id="kiriko-nanako" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M12 0 24 12 12 24 0 12Z" fill="none" stroke="currentColor" stroke-width="1.2"/></pattern></defs><circle cx="120" cy="120" r="102" fill="url(#kiriko-nanako)"/><circle cx="120" cy="120" r="102" fill="none" stroke="currentColor" stroke-width="1"/></svg>`
  },
  {
    name: '麻の葉文', reading: 'あさのはもん', english: 'ASANOHA',
    text: '六方向へ伸びる線を重ね、葉のような幾何学を描く。',
    svg: `<svg viewBox="0 0 240 240" aria-hidden="true"><defs><g id="kiriko-leaf" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M0-38 33-19 33 19 0 38-33 19-33-19Z M0-38 0 38 M-33-19 33 19 M33-19-33 19 M0 0 0-38 M0 0 33-19 M0 0 33 19 M0 0 0 38 M0 0-33 19 M0 0-33-19"/></g></defs><circle cx="120" cy="120" r="102" fill="none" stroke="currentColor"/><use href="#kiriko-leaf" x="120" y="120"/><use href="#kiriko-leaf" x="54" y="82"/><use href="#kiriko-leaf" x="186" y="82"/><use href="#kiriko-leaf" x="54" y="158"/><use href="#kiriko-leaf" x="186" y="158"/></svg>`
  },
  {
    name: '矢来文', reading: 'やらいもん', english: 'YARAI',
    text: '斜めの線を交差させ、竹垣を思わせる力強い格子に。',
    svg: `<svg viewBox="0 0 240 240" aria-hidden="true"><defs><pattern id="kiriko-yarai" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M-25 0 50 75 M0-25 75 50 M-25 50 50-25 M0 75 75 0" fill="none" stroke="currentColor" stroke-width="1.7"/></pattern></defs><circle cx="120" cy="120" r="102" fill="url(#kiriko-yarai)"/><circle cx="120" cy="120" r="102" fill="none" stroke="currentColor"/></svg>`
  }
];

const processMarks = [
  '<path d="M18 72V24h60v48M48 18v60M18 48h60"/><path d="m30 31 6 6m24 22 6 6"/>',
  '<circle cx="34" cy="47" r="19"/><path d="M53 47h25M72 25v44M18 76h60"/><path d="m31 32 9 30"/>',
  '<circle cx="34" cy="47" r="19"/><path d="M53 47h25M72 25v44M18 76h60M25 47l18-14M25 55l23-18M31 62l19-14"/>',
  '<path d="M20 70 60 29l18 18-40 41M30 60l18 18M57 25l21 21"/><path d="m16 29 5-5m9 1 3-7m-2 17 8-3"/>',
  '<path d="M19 26h58l-9 48H28Z M34 46h28M30 59h36"/><path d="m75 15 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z"/>',
  '<path d="M18 67h59M28 61l7-37h26l7 37M40 27l8 22 8-22"/><path d="m75 15 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z"/>'
];
const processMark = index => `<svg class="craft-process-mark" viewBox="0 0 96 96" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${processMarks[index]}</g></svg>`;

const formMarks = [
  '<path d="M28 20h64l-9 75c-2 14-44 14-46 0Z M34 42h52M39 88h42"/><path d="m45 54 16 19 16-19m-32 0 16-11 16 11"/><path d="m104 25 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"/>',
  '<path d="M28 20h64l-9 75c-2 14-44 14-46 0Z M34 42h52M39 88h42"/><path d="m45 54 16 19 16-19m-32 0 16-11 16 11"/><path d="M29 28h62M37 90h48" stroke="#9b4f37" stroke-width="7" opacity=".72"/>',
  '<path d="M13 29h41l-6 62c-1 12-28 12-29 0Z M66 14h48l-6 78c-1 13-34 13-35 0Z M18 50h31M72 44h36M20 84h28M75 84h31"/><path d="m26 61 10 12 10-12m35-5 15 17 15-17"/>'
];
const formMark = index => `<svg viewBox="0 0 128 128" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${formMarks[index]}</g></svg>`;

window.craftEditorial = assets => `
  <nav class="craft-index content" aria-label="江戸切子のページ内案内">
    <span>江戸切子を知る</span>
    <a href="#kiriko-history">歴史</a>
    <a href="#kiriko-patterns">文様</a>
    <a href="#kiriko-process">制作</a>
    <a href="#kiriko-forms">器のかたち</a>
  </nav>

  <section class="craft-opening content" aria-labelledby="kiriko-opening-title">
    <div class="craft-opening-copy">
      <span class="craft-eyebrow">01 / THE CRAFT</span>
      <h2 id="kiriko-opening-title">削った線に、<br>光が宿る。</h2>
      <p>江戸切子は、ガラスの表面を削って文様を生む東京の工芸。器を動かすたびに、線の角度によって光の表情が変わります。</p>
      <div class="craft-opening-note"><strong>見るところ</strong><span>色の境目、切り込みの深さ、器の底に映る文様。</span></div>
    </div>
    <figure class="craft-opening-image"><img src="${assets}kiriko-inside-v1.png" alt="江戸切子の杯を上から見た光のイメージ" loading="lazy"><figcaption>器の内側から見る、光の重なり。</figcaption></figure>
  </section>

  <section class="craft-history" id="kiriko-history" aria-labelledby="kiriko-history-title">
    <div class="craft-history-inner content">
      <div class="craft-section-head"><span class="craft-eyebrow">02 / HISTORY</span><h2 id="kiriko-history-title">江戸から続く、<br>ガラスの手仕事。</h2><p>はじまりは江戸の町。新しい技法を取り込みながら、暮らしの器として磨かれてきました。</p></div>
      <div class="craft-timeline" aria-label="江戸切子の歴史">
        <div class="craft-era"><span class="craft-year">1834</span><div><h3>江戸でのはじまり</h3><p>加賀屋久兵衛が、金剛砂でガラスの表面に文様を刻んだと伝えられています。</p></div></div>
        <div class="craft-era"><span class="craft-year">1881</span><div><h3>技法の発展</h3><p>品川硝子製造所に英国人の指導者を招き、カット技術がさらに発展します。</p></div></div>
        <div class="craft-era"><span class="craft-year">1985</span><div><h3>東京都の伝統工芸品に</h3><p>東京で受け継がれてきた技が、都の伝統工芸品に指定されました。</p></div></div>
        <div class="craft-era"><span class="craft-year">2002</span><div><h3>国の伝統的工芸品に</h3><p>手作業と回転道具による技法が、現在も職人に受け継がれています。</p></div></div>
      </div>
    </div>
  </section>

  <section class="craft-patterns" id="kiriko-patterns" aria-labelledby="kiriko-patterns-title">
    <div class="content">
      <div class="craft-pattern-top"><div><span class="craft-eyebrow">03 / PATTERNS</span><h2 id="kiriko-patterns-title">文様には、<br>線のリズムがある。</h2></div><p>斜線、放射線、格子。繰り返しと交差が、ガラスにそれぞれ違う光をつくります。</p></div>
      <div class="craft-pattern-grid">${kirikoPatterns.map((item, index) => `
        <article class="craft-pattern"><div class="craft-pattern-visual">${item.svg}</div><div class="craft-pattern-meta"><span>0${index + 1} / ${item.english}</span><h3>${item.name}<small>${item.reading}</small></h3><p>${item.text}</p></div></article>`).join('')}</div>
      <p class="craft-diagram-note">文様図は基本的な線の構成を示した模式図です。実際の仕上がりは器や職人によって異なります。</p>
    </div>
  </section>

  <section class="craft-process content" id="kiriko-process" aria-labelledby="kiriko-process-title">
    <div class="craft-process-intro"><div><span class="craft-eyebrow">04 / MAKING</span><h2 id="kiriko-process-title">一本の線から、<br>器になるまで。</h2></div><p>完成までには、下書きから研磨まで複数の手仕事が重なります。</p></div>
    <div class="craft-process-layout">
      <figure class="craft-process-image"><img src="${assets}kiriko-artisan-day.png" alt="回転する道具にガラスを当てて削る手元のイメージ" loading="lazy"><figcaption>削る角度と力加減が、文様の表情を決める。</figcaption></figure>
      <ol class="craft-process-list">
        <li><span>01</span><div><h3>割り出し</h3><p>器に縦横の印をつけ、文様の位置を決める。</p></div>${processMark(0)}</li>
        <li><span>02</span><div><h3>粗摺り</h3><p>水をかけた回転道具で、大まかな線を削る。</p></div>${processMark(1)}</li>
        <li><span>03</span><div><h3>三番掛け</h3><p>より細かく、なめらかな切り込みを加える。</p></div>${processMark(2)}</li>
        <li><span>04</span><div><h3>石掛け</h3><p>砥石でカット面を整える。</p></div>${processMark(3)}</li>
        <li><span>05</span><div><h3>磨き</h3><p>研磨剤を使い、切り込みに光沢を出す。</p></div>${processMark(4)}</li>
        <li><span>06</span><div><h3>バフ掛け</h3><p>布の回転盤で仕上げの艶をつくる。</p></div>${processMark(5)}</li>
      </ol>
    </div>
  </section>

  <section class="craft-forms" id="kiriko-forms" aria-labelledby="kiriko-forms-title">
    <div class="content"><div class="craft-forms-head"><div><span class="craft-eyebrow">05 / MATERIAL & FORM</span><h2 id="kiriko-forms-title">色と形で、<br>同じ文様も変わる。</h2></div><p>透明な「透き」と、透明な素地に色ガラスを重ねる「色被せ」。杯やロックグラスなど、器形によっても手に取った印象は変わります。</p></div>
    <figure class="craft-forms-image"><img src="${assets}edo-display.jpg" alt="浅草に並ぶ江戸切子" loading="lazy"><figcaption>浅草に並ぶ江戸切子。色と文様の違いを見比べる。</figcaption></figure>
    <div class="craft-form-facts"><div><span>GLASS / 01</span><div class="craft-form-mark">${formMark(0)}</div><h3>透き</h3><p>透明なガラスに刻まれた線が、光と影を静かに映す。</p></div><div><span>GLASS / 02</span><div class="craft-form-mark">${formMark(1)}</div><h3>色被せ</h3><p>色の層を削ることで、色と透明のコントラストが現れる。</p></div><div><span>FORM / 03</span><div class="craft-form-mark">${formMark(2)}</div><h3>器のかたち</h3><p>小さな杯からロックグラスまで、使う場面が文様の見え方を変える。</p></div></div></div>
  </section>

  <section class="craft-try content" aria-labelledby="kiriko-try-title"><div><span class="craft-eyebrow">06 / EXPERIENCE</span><h2 id="kiriko-try-title">次は、手で確かめる。</h2><p>工房の体験では、器や文様を選び、道具に触れて、自分の線を刻む。制作内容は工房ごとに異なります。</p><a href="#kiriko-visit">体験の案内を見る <span aria-hidden="true">↓</span></a></div><figure class="craft-try-visual"><div class="craft-try-glass"><span class="craft-try-light"></span><svg viewBox="0 0 320 300" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M70 45h180l-25 195c-3 30-127 30-130 0Z" stroke-width="2"/><path d="M82 80h156M103 222h114M99 111l61 93 61-93M99 111l61-28 61 28M121 155l39-72 39 72" stroke-width="1.5"/><path d="M70 45c0-11 180-11 180 0" stroke-width="2"/></g></svg></div><figcaption><span>素地</span><i></i><span>切り込み</span><i></i><span>光</span></figcaption></figure></section>
`;
