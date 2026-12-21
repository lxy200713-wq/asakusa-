const shops = [
  {id:'kagetsudo',number:'01',name:'浅草花月堂 本店',type:'bread',typeLabel:'パン',specialty:'ジャンボめろんぱん',description:'焼きたての香りをたどって、浅草寺の西側へ。',address:'東京都台東区浅草2-7-13',x:30,y:41,source:'https://www.enjoytokyo.jp/spot/l_20000453/'},
  {id:'menchi',number:'02',name:'浅草メンチ',type:'light',typeLabel:'軽食',specialty:'揚げたてメンチ',description:'仲見世のそばで、揚げたての一品を。',address:'東京都台東区浅草2-3-3',x:39,y:54,source:'https://asamen.com/access/'},
  {id:'funawa',number:'03',name:'舟和 浅草本店',type:'sweet',typeLabel:'甘味',specialty:'芋ようかん・あんこ玉',description:'浅草で長く親しまれる芋ようかんの本店。',address:'東京都台東区浅草1-22-10',x:28,y:72,source:'https://funawa.jp/fr/129?shKey=2'},
  {id:'suzukien',number:'04',name:'壽々喜園 浅草本店',type:'sweet',typeLabel:'甘味',specialty:'抹茶ジェラート',description:'浅草寺の北側で、お茶の香りを楽しむ。',address:'東京都台東区浅草3-4-3',x:68,y:18,source:'https://suzukien.tokyo/view/company'},
  {id:'kameju',number:'05',name:'亀十',type:'sweet',typeLabel:'甘味',specialty:'どら焼き',description:'雷門の近くにある、どら焼きで知られる和菓子店。',address:'東京都台東区雷門2-18-11',x:69,y:82,source:'https://asakusa-navi.jp/shop/10246/'}
];

const mapsUrl = shop => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.name+' '+shop.address)}`;
const app = document.querySelector('#food-app');
app.innerHTML = `
  <header class="food-header"><a class="food-brand" href="../kage.html#pathways"><span class="food-brand-mark" aria-hidden="true">浅</span>浅草 ASAKUSA</a><a class="food-back" href="../kage.html#pathways">← 文化を探す</a></header>
  <main class="food-main">
    <div class="food-eyebrow">05 / ASAKUSA FOOD</div>
    <div class="food-intro"><h1>浅草の食を、地図から。</h1><p>気になる店を選んで、街を歩く。<br>甘味も、軽食も、路地の先で。</p></div>
    <div class="food-shell">
      <section class="food-map-wrap" aria-label="浅草の食の案内図">
        <div class="food-map-top"><span class="food-map-label">浅草・仲見世周辺</span><span class="food-map-count" id="food-map-count">5 SPOTS</span></div>
        <div class="food-map-viewport" id="food-map-viewport"><div class="food-map-canvas" id="food-map-canvas">
          <img class="food-map-art" src="../asakusa-assets/sensoji-walk-1215.svg" alt="浅草寺、仲見世、雷門と周辺の街区を描いた案内図">
          <div class="food-map-wash"></div>
          <span class="food-landmark temple">浅草寺</span><span class="food-landmark gate">雷門</span><span class="food-landmark street">仲見世</span><span class="food-landmark river">隅田川</span>
          ${shops.map(shop=>`<button class="food-pin" type="button" data-shop="${shop.id}" data-type="${shop.type}" style="left:${shop.x}%;top:${shop.y}%" aria-label="${shop.name}を選択"><b>${shop.number}</b><span>${shop.name}</span></button>`).join('')}
        </div></div>
        <span class="food-map-note">街歩きの案内図です。正確な位置は Google マップでご確認ください。</span><span class="food-map-compass" aria-hidden="true">N ↑</span>
      </section>
      <aside class="food-panel" aria-label="店を探す">
        <div class="food-panel-head"><strong>気になる店を探す</strong><small id="food-result-count">5 店</small></div>
        <label class="food-search"><span class="sr-only">店名や食べ物で検索</span><input id="food-search" type="search" placeholder="店名・食べ物で検索" autocomplete="off"></label>
        <div class="food-filters" role="group" aria-label="店の種類"><button class="food-filter is-active" type="button" data-filter="all" aria-pressed="true">すべて</button><button class="food-filter" type="button" data-filter="sweet" aria-pressed="false">甘味</button><button class="food-filter" type="button" data-filter="light" aria-pressed="false">軽食</button><button class="food-filter" type="button" data-filter="bread" aria-pressed="false">パン</button><button class="food-filter" type="button" data-filter="saved" aria-pressed="false">♡ 行きたい</button></div>
        <div class="food-results" id="food-results" aria-live="polite"></div>
        <div class="food-detail" id="food-detail" aria-live="polite"></div>
      </aside>
    </div>
    <section class="food-after"><h2>ひと口から、街の奥へ。</h2><p>仲見世から一本路地を入ると、店ごとに違う香りや味が待っています。店内や指定された場所で味わい、街歩きを楽しんでください。</p></section>
  </main>
  <footer class="food-footer"><a href="../kage.html#pathways">浅草 ASAKUSA</a><span>体験から、文化の奥へ</span></footer>`;

const pinEls = [...document.querySelectorAll('.food-pin')];
const resultEl = document.querySelector('#food-results');
const detailEl = document.querySelector('#food-detail');
const searchEl = document.querySelector('#food-search');
const viewport = document.querySelector('#food-map-viewport');
let filter = 'all';
let selected = shops[0].id;
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('asakusa-food-saved') || '[]')); } catch (_) {}
const save = () => { try { localStorage.setItem('asakusa-food-saved', JSON.stringify([...saved])); } catch (_) {} };

function visibleShops() {
  const query = searchEl.value.trim().toLocaleLowerCase('ja');
  return shops.filter(shop => (filter === 'all' || (filter === 'saved' ? saved.has(shop.id) : shop.type === filter)) &&
    (!query || `${shop.name} ${shop.specialty} ${shop.address}`.toLocaleLowerCase('ja').includes(query)));
}
function showShop(id, centerPin = false) {
  const shop = shops.find(item => item.id === id);
  if (!shop) return;
  selected = id;
  pinEls.forEach(pin => pin.classList.toggle('is-active', pin.dataset.shop === id));
  document.querySelectorAll('.food-item').forEach(item => item.classList.toggle('is-active', item.dataset.shop === id));
  detailEl.innerHTML = `<div class="food-detail-top"><span>${shop.number} / ${shop.typeLabel}</span><span>${shop.specialty}</span></div><h2>${shop.name}</h2><p>${shop.description}</p><address>${shop.address}</address><div class="food-detail-links"><a href="${mapsUrl(shop)}" target="_blank" rel="noopener noreferrer">Google マップで見る ↗</a><a href="${shop.source}" target="_blank" rel="noopener noreferrer">店舗情報 ↗</a></div>`;
  if (centerPin) {
    const pin = pinEls.find(item => item.dataset.shop === id);
    viewport.scrollTo({left: Math.max(0, pin.offsetLeft - viewport.clientWidth / 2), top: Math.max(0, pin.offsetTop - viewport.clientHeight / 2), behavior:'smooth'});
  }
}
function render() {
  const matches = visibleShops();
  document.querySelector('#food-result-count').textContent = `${matches.length} 店`;
  document.querySelector('#food-map-count').textContent = `${matches.length} SPOTS`;
  pinEls.forEach(pin => pin.classList.toggle('is-hidden', !matches.some(shop => shop.id === pin.dataset.shop)));
  resultEl.innerHTML = matches.length ? matches.map(shop => `<div class="food-item-row"><button class="food-item" type="button" data-shop="${shop.id}" data-type="${shop.type}"><span class="food-item-index">${shop.number}</span><span class="food-item-text"><strong>${shop.name}</strong><small>${shop.typeLabel} · ${shop.specialty}</small></span><span class="food-item-arrow" aria-hidden="true">↗</span></button><button class="food-save ${saved.has(shop.id)?'is-saved':''}" type="button" data-save="${shop.id}" aria-label="${shop.name}を${saved.has(shop.id)?'行きたい店から外す':'行きたい店に追加'}" aria-pressed="${saved.has(shop.id)}">${saved.has(shop.id)?'♥':'♡'}</button></div>`).join('') : '<p class="food-empty">条件に合う店はありません。</p>';
  if (matches.length && !matches.some(shop => shop.id === selected)) selected = matches[0].id;
  if (matches.length) showShop(selected);
  else detailEl.innerHTML = '<p>別の種類を選んでください。</p>';
}

document.querySelectorAll('.food-filter').forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  document.querySelectorAll('.food-filter').forEach(item => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
  render();
}));
searchEl.addEventListener('input', render);
document.querySelector('#food-map-canvas').addEventListener('click', event => { const pin = event.target.closest('.food-pin'); if (pin) showShop(pin.dataset.shop); });
resultEl.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) { saved.has(saveButton.dataset.save) ? saved.delete(saveButton.dataset.save) : saved.add(saveButton.dataset.save); save(); render(); return; }
  const item = event.target.closest('.food-item');
  if (item) showShop(item.dataset.shop, true);
});
render();
if (window.innerWidth > 600) viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
