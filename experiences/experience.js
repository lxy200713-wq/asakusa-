const assets = '../asakusa-assets/';
const home = '../kage.html#pathways';
const pages = {
  temple: {
    number: '01', category: '寺社と歴史', title: '雷門の先へ。', lead: '門をくぐり、浅草寺の境内まで。',
    introTitle: '見上げて、歩いて、街の時間に触れる。', intro: '雷門から本堂へ。景色の中に、浅草が重ねてきた時間が見えてきます。',
    hero: 'kaminarimon-eaves.jpg', heroAlt: '見上げた雷門と大提灯', heroPosition: 'center 47%',
    detail: 'season-spring.jpg', detailAlt: '桜と寺院のイメージ', detailPosition: 'center',
    steps: [
      ['雷門を見上げる', '大提灯をくぐり、浅草寺の参道へ。'],
      ['仲見世を歩く', '店先を見ながら、門前町のにぎわいを感じる。'],
      ['境内で立ち止まる', '本堂と五重塔を眺め、参拝する。']
    ],
    cultureTitle: '門から本堂へ。', culture: '雷門は浅草寺の総門。参道の先に本堂があり、街の営みと信仰がひとつの道でつながっています。',
    facts: [['場所', '雷門〜浅草寺'], ['かたち', '街歩き・参拝'], ['準備', '歩きやすい靴で']],
    query: '浅草寺 雷門', source: 'https://www.senso-ji.jp/guide/', sourceLabel: '浅草寺の境内案内', note: '境内の案内と参拝マナーをご確認ください。', next: ['omikuji','rickshaw']
  },
  omikuji: {
    number: '02', category: 'おみくじ', title: '一枚を、引いてみる。', lead: '今日の願いを、言葉にしてみる。',
    introTitle: '結果だけでなく、その時間を。', intro: 'お参りのあと、筒を振り、一枚の言葉を読む。浅草寺の境内でできる小さな体験です。',
    hero: 'sensoji-drawers.jpg', heroAlt: '浅草寺のおみくじの引き出し', heroPosition: 'center 48%',
    detail: 'tied-fortunes.jpg', detailAlt: '浅草のおみくじ', detailPosition: 'center',
    steps: [
      ['お参りする', '境内を歩き、本堂で手を合わせる。'],
      ['籤を引く', '筒から出た番号の引き出しを探す。'],
      ['言葉を読む', '書かれた言葉を、旅のひとつの記憶に。']
    ],
    cultureTitle: '観音百籤という伝統。', culture: '浅草寺のおみくじは「観音百籤」。吉凶だけでなく、書かれた言葉に目を向けると、参拝の時間が少し深まります。',
    facts: [['場所', '浅草寺の境内'], ['かたち', '参拝とおみくじ'], ['準備', '境内の案内に従う']],
    query: '浅草寺 おみくじ', source: 'https://www.senso-ji.jp/faq/', sourceLabel: '浅草寺のおみくじ案内', note: '引き方や結び方は浅草寺の案内をご確認ください。', next: ['temple','craft']
  },
  craft: {
    number: '03', category: '伝統工芸', title: '手で、光を刻む。', lead: '江戸切子の文様を、自分の手で。',
    introTitle: '見るだけではわからないガラスの手ざわり。', intro: '光る文様の向こうに、道具を扱う手と、少しずつ形になる時間があります。',
    hero: 'edo-kiriko-cover-v2.png', heroAlt: '青い江戸切子のグラス', heroPosition: 'center',
    detail: 'kiriko-artisan-day.png', detailAlt: '江戸切子を制作する手元のイメージ', detailPosition: 'center',
    steps: [
      ['素材を見る', '色や形、光の入り方を確かめる。'],
      ['文様を選ぶ', '線の重なりがつくる表情を知る。'],
      ['手を動かす', '道具に触れ、削った線を光にかざす。']
    ],
    cultureTitle: '文様は、手から生まれる。', culture: '江戸切子はガラスの表面に線を刻む工芸。完成した器を見る目が、作る時間を知ることで変わっていきます。',
    facts: [['場所', '浅草周辺の工房'], ['かたち', '工房での制作体験'], ['準備', '事前予約を確認']],
    query: '浅草 江戸切子 体験', source: 'https://www.gotokyo.org/en/destinations/eastern-tokyo/asakusa/', sourceLabel: '東京観光公式・浅草', note: '制作内容や参加条件は工房ごとに異なります。', next: ['food','omikuji']
  },
  rickshaw: {
    number: '04', category: '街歩き', title: '街を、別の高さから。', lead: '人力車で、浅草の路地と建物を眺める。',
    introTitle: '少し目線が変わると、街の表情も変わる。', intro: '歩くときとは違う速さで、雷門のまわりから街の奥へ。案内を聞きながら景色をつなぎます。',
    hero: 'asakusa-twilight.jpg', heroAlt: '夕日を背に走る浅草の人力車', heroPosition: 'center 45%',
    detail: 'jinrikisha.jpg', detailAlt: '浅草の道を進む車夫と人力車', detailPosition: 'center 58%',
    steps: [
      ['乗り場へ', '雷門の周辺から出発する。'],
      ['道を進む', '車夫の案内とともに街を巡る。'],
      ['気になる場所へ', '見つけた路地を、あとで自分の足でも歩く。']
    ],
    cultureTitle: '案内する人の目線。', culture: '車夫の話を聞きながら、寺社や店、街並みのつながりを知る。通り過ぎていた景色に名前がつきます。',
    facts: [['場所', '雷門周辺から'], ['かたち', '車夫による街案内'], ['準備', 'コースを確認']],
    query: '浅草 雷門 人力車', source: 'https://www.gotokyo.org/en/story/walks-and-tours/asakusa_jinrikisha/index.html', sourceLabel: '東京観光公式・人力車', note: '運行内容と料金は事業者ごとに異なります。', next: ['temple','food']
  },
  food: {
    number: '05', category: '浅草の食', title: '店先から、味わう。', lead: '甘い香りをたどって、路地の先へ。',
    introTitle: 'ひと口から、街の日常に近づく。', intro: '仲見世の店先から周辺の路地まで。味を入口に、浅草で続いてきた商いを見つけます。',
    hero: 'ningyoyaki.jpg', heroAlt: '人形焼を焼く手元', heroPosition: 'center 49%',
    detail: 'festival.jpg', detailAlt: '浅草の祭り', detailPosition: 'center',
    steps: [
      ['店先を眺める', '焼き上がる音や香りに足を止める。'],
      ['味わう', '気になる一品を、その場所で。'],
      ['路地へ進む', '表通りの外にある店も見つける。']
    ],
    cultureTitle: '食べることも、街を知ること。', culture: '寺の門前に店が集まり、人が行き交う。味と店の営みは、浅草の日常を感じる入口です。',
    facts: [['場所', '仲見世と周辺の路地'], ['かたち', '店先・店内で'], ['準備', '営業情報を確認']],
    query: '浅草 仲見世 食べ歩き', source: 'https://www.gotokyo.org/en/destinations/eastern-tokyo/asakusa/', sourceLabel: '東京観光公式・浅草', note: '店ごとの営業日と食べ歩きの案内をご確認ください。', next: ['craft','rickshaw']
  }
};

const slug = document.body.dataset.topic;
const page = pages[slug] || pages.temple;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(page.query)}`;
const pageLink = key => `${key}.html`;
const craftVisitMarks = [
  '<path d="M15 65c13-17 24 11 38-4s24-4 38-21"/><path d="M17 29h25M65 78h29"/><path d="M65 27c0 12-13 21-13 21S39 39 39 27a13 13 0 0 1 26 0Z"/><circle cx="52" cy="27" r="4"/>',
  '<path d="M27 19h57l-8 65c-2 11-39 11-41 0Z M33 43h45M37 72h37"/><path d="m39 55 17 19 17-19m-34 0 17-10 17 10"/>',
  '<rect x="22" y="23" width="70" height="67" rx="2"/><path d="M22 39h70M40 15v16M74 15v16M38 57h12m13 0h12M38 72h12m13 0h12"/>'
];
const craftVisitMark = index => `<svg class="craft-visit-mark" viewBox="0 0 112 112" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${craftVisitMarks[index]}</g></svg>`;
const genericStory = `
    <section class="intro content"><h2>${page.introTitle}</h2><p>${page.intro}</p></section>
    <section id="journey" class="journey content"><div class="journey-head"><h2>体験の流れ</h2></div><div class="journey-list">${page.steps.map((step,i)=>`<div class="journey-step"><b>0${i+1}</b><div><h3>${step[0]}</h3><p>${step[1]}</p></div></div>`).join('')}</div></section>
    <section class="culture"><div class="culture-media" style="--detail-position:${page.detailPosition}"><img src="${assets + page.detail}" alt="${page.detailAlt}" loading="lazy"></div><div class="culture-copy"><h2>${page.cultureTitle}</h2><p>${page.culture}</p></div></section>`;
const story = slug === 'craft' && window.craftEditorial ? window.craftEditorial(assets) : genericStory;
document.title = `${page.category} — 浅草 ASAKUSA`;
document.querySelector('#experience-root').innerHTML = `
  <header class="site-header"><a class="brand" href="${home}"><svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="25" r="8.6" fill="#e0231c" fill-opacity=".9"/>
      <path d="M5 13h34M9 18.4h26M22 8.5v27" stroke="#dfe7e0" stroke-width="1.5"/>
      <path d="M14 35.5h16" stroke="#dfe7e0" stroke-width="1.2" stroke-opacity=".6"/>
    </svg>浅草 ASAKUSA</a><a class="header-back" href="${home}"><span aria-hidden="true">←</span> 文化を探す</a></header>
  <section class="hero" style="--hero-position:${page.heroPosition}">
    <img class="hero-img" src="${assets + page.hero}" alt="${page.heroAlt}">
    <div class="hero-inner"><span class="hero-kicker">${page.category}</span><h1>${page.title.replace('、','、<br>')}</h1><p class="hero-lead">${page.lead}</p><a class="read-on" href="#story">続きを見る <span aria-hidden="true">↓</span></a></div>
  </section>
  <main id="story">
    ${story}
    <section class="visit content"${slug === 'craft' ? ' id="kiriko-visit"' : ''}><div class="visit-head"><h2>訪れる前に</h2></div><div class="visit-grid">${page.facts.map((f,i)=>`<div class="visit-item">${slug === 'craft' ? craftVisitMark(i) : ''}<span>${f[0]}</span><strong>${f[1]}</strong></div>`).join('')}</div><div class="visit-actions"><a class="text-link" href="${mapLink}" target="_blank" rel="noopener noreferrer">場所を地図で見る <span aria-hidden="true">↗</span></a><a class="text-link" href="${page.source}" target="_blank" rel="noopener noreferrer">${page.sourceLabel} <span aria-hidden="true">↗</span></a></div><p class="visit-note">${page.note}</p></section>
    ${slug === 'craft' ? '<div class="craft-sources content"><span>資料</span><a href="https://www.edokiriko.or.jp/about.html" target="_blank" rel="noopener noreferrer">江戸切子協同組合</a><a href="https://www.dento-tokyo.metro.tokyo.lg.jp/items/22.html" target="_blank" rel="noopener noreferrer">東京都・東京の伝統工芸品</a></div>' : ''}
    <section class="next content"><h2>次の体験</h2><div class="next-grid">${page.next.map(key=>`<a class="next-link" href="${pageLink(key)}"><img src="${assets + pages[key].hero}" alt="" loading="lazy"><span>${pages[key].category}<small aria-hidden="true">↗</small></span></a>`).join('')}</div></section>
  </main>
  <footer class="footer"><a href="${home}"><svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="25" r="8.6" fill="#e0231c" fill-opacity=".9"/>
      <path d="M5 13h34M9 18.4h26M22 8.5v27" stroke="#dfe7e0" stroke-width="1.5"/>
      <path d="M14 35.5h16" stroke="#dfe7e0" stroke-width="1.2" stroke-opacity=".6"/>
    </svg>浅草 ASAKUSA</a><span>体験から、文化の奥へ</span><a href="../asakusa-assets/photographs.html">写真出典</a></footer>`;
