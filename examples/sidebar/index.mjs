// The demo writes ordinary, editable HTML to a new directory.
// Keep shared styles here so a theme change doesn't require editing every variant.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const options = [
  ['01-搜尋手記', 208, [
    ['A · 簡潔搜尋', '搜尋入口和列表對齊，留出更多空間展示常用頁面。'],
    ['B · 常駐快捷鍵', '輸入前就能看到快捷鍵，滑鼠和鍵盤使用者都能快速開始。'],
    ['C · 底線輸入框', '用一條細線劃分搜尋和列表，減少側邊欄裡的色塊。'],
    ['D · 居中搜尋', '將搜尋做成獨立按鈕，突出入口，但會打斷左側的閱讀動線。'],
  ]],
  ['02-列表與圖示', 208, [
    ['A · 左側標線', '保留一條細線表示當前頁，長列表裡能快速找回位置。'],
    ['B · 柔和圓角', '淺綠底色覆蓋整行，保留圖示和條目數量，便於掃讀。'],
    ['C · 反色選中', '當前頁最醒目，其他條目的視覺權重隨之降低。'],
    ['D · 僅強調圖示', '只給圖示和文字上色，減少重複的視覺分隔。'],
  ]],
  ['03-整體側邊欄', 492, [
    ['A · 暖色紙張', '用米色拉近閱讀距離，適合以文字為主的手記。'],
    ['B · 雙欄導航', '工具集中在左側豎欄，右側保留手記的完整目錄。'],
    ['C · 無邊界列表', '減去卡片外框，把空間留給長標題和多級目錄。'],
    ['D · 浮動面板', '導航浮在淺綠色背景上，底部的山景呼應手記的主題。'],
  ]],
];

const paths = {
  arrow: 'm8 10 4 4 4-4',
  panel: 'M3 4h18v16H3zM9 4v16',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  home: 'm3 10 9-7 9 7v10H3zM9 20v-7h6v7',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  pages: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h4',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  clock: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0ZM12 6v6l4 2',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  inbox: 'M2 14 5 5h14l3 9v5H2zM2 14h6l2 2h4l2-2h6',
  mountain: 'M2 18 9 6l7 12zm11-5 3-5 6 10h-6M7 11h4',
  mark: 'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5Z',
  waves: 'M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0',
  temple: 'm2 10 10-7 10 7H2zm3 0v10m14-10v10M3 20h18m-12 0v-6h6v6',
};

function icon(key) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
}

const pages = [
  ['book', '全部手記', 4], ['mark', '我的收藏', 2],
  ['mountain', '山野徒步', 2], ['waves', '海岸公路', 1], ['temple', '古都漫步', 1],
  ['pages', '上高地的清晨'], ['pages', '向著燈塔的公路'], ['pages', '林間的紅屋頂'],
];

function list(group, variant) {
  const entries = group === 1 ? pages.slice(0, 4) : group === 2 ? pages.slice(0, 5) : pages;
  return entries.map(([key, label, count]) => {
    const active = group !== 1 && key === (group === 2 ? 'mountain' : 'book') ? 'aria-current="page"' : '';
    const heading = group === 1 || group === 2 ? '' : key === 'mountain' ? '<h2>專題</h2>' :
      label === '上高地的清晨' ? '<h2>最近閱讀</h2>' : '';
    const counter = count && !(group === 2 && variant === 3) ? `<small>${count}</small>` : '';
    return `${heading}<button class="row" ${active}>${icon(key)}${label}${counter}</button>`;
  }).join('\n');
}

const css = `
* { box-sizing: border-box }
body { margin:0; color:#333531; font:14px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif; background:#f4f3ee; padding:12px 16px }
svg { width:17px; height:17px; stroke:currentColor; stroke-width:1.65; fill:none; stroke-linecap:round; stroke-linejoin:round; flex:none }
header, label, button { display:flex; align-items:center; gap:10px }
header { height:36px; font-size:16px; font-weight:620; margin:0 8px 7px }
header svg:last-child { margin-left:auto; opacity:.64 }
.logo { background:#1c503e; color:white; width:22px; height:22px; display:grid; place-items:center; border-radius:6px }
.logo svg { width:18px; height:18px; stroke-width:2 }
label { height:34px; margin:0 0 8px; border-radius:7px; padding:0 10px; background:#e9e8e2; color:#66675f; cursor:text }
input { min-width:0; width:100%; color:#222; background:transparent; border:0; outline:none; font:inherit }
label:focus-within { outline:1.5px solid #3e7965 }
kbd { flex:none; padding:1px 4px; font:12px system-ui; border:1px solid #0002; border-radius:4px; background:#fff9 }
button { border:none; background:none; color:inherit; width:100%; font:inherit; line-height:1; cursor:pointer; border-radius:5px; height:30px; padding:0 10px; position:relative }
button:hover { background:#00000009 }
button[aria-current] { color:#22573f; background:#d9e9dd; font-weight:600 }
small { font-size:12px; margin-left:auto; opacity:.65; font-variant-numeric:tabular-nums }
h2 { font-size:11px; letter-spacing:.07em; font-weight:500; margin:14px 10px 5px; color:#83837c }
[hidden] { display:none }
#empty { font-size:13px; text-align:center; color:#666 }
`;

const styles = [
  ['body { padding:22px 15px; background:white } button { height:45px } h2 { margin-top:32px; font-size:13px } button[aria-current] { background:#efeee9; color:#333531 } header { margin-bottom:16px }'],
  [
    'label { background:#fff; border:1px solid #deded7 }',
    'label { background:#f1f2ed; border:1px solid #e6e8df; border-radius:9px }',
    'label { background:none; border-radius:0; border-bottom:1px solid #bdbdb3 }',
    'label { justify-content:center; background:white; border-radius:30px } input { width:70px } label:focus-within input { width:100% }',
  ],
  [
    'button[aria-current] { border-radius:0; border-left:3px solid #317456; background:#e8e9e0; padding-left:7px }',
    'button { border-radius:10px } button[aria-current] { background:#dceee3; color:#1c503e }',
    'button { border-radius:20px } button[aria-current] { background:#20211d; color:white }',
    'button[aria-current] { color:#236649; background:transparent } button[aria-current] svg { stroke-width:2.6 }',
  ],
  [
    'body { background:#f9f2df; color:#5e4a35 } .logo { background:#9a7136 } label { background:#ede4cc } button[aria-current] { background:#e8d8b6; color:#644418 }',
    'body { background:#fff; padding-left:68px } aside { display:flex; flex-direction:column; align-items:center; position:absolute; top:0; bottom:0; left:0; padding:24px 15px; background:#eee; gap:24px } aside svg:first-child { color:#376b58 } label { background:#f5f5f5 } button[aria-current] { background:#ebeaee; color:#3b3744 }',
    'body { background:#f7f6f2 } button[aria-current] { color:#292b29; background:#e6e6df } label { border:1px solid #dddcd5; background:transparent }',
    'body { background:#dce7de; padding:14px 37px } main { padding:12px 13px 0; border-radius:17px; box-shadow:0 8px 18px #19392920; background:#fffefa; height:464px; overflow:hidden; position:relative } button { border-radius:8px; height:28px } label { background:#f1f2ed } button[aria-current] { background:#225d45; color:white } h2 { margin-top:10px } .ridge { position:absolute; inset:auto 0 0; width:100%; height:83px; object-fit:cover; object-position:50% 66%; pointer-events:none }',
  ],
];

const interactions = `
const search = document.querySelector('input');
const rows = [...document.querySelectorAll('.row')];
for (const row of rows) {
  row.addEventListener('click', () => {
    for (const other of rows) other.removeAttribute('aria-current');
    row.setAttribute('aria-current', 'page');
  });
}
if (search) {
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    for (const row of rows) row.hidden = !row.textContent.toLowerCase().includes(query);
    for (const heading of document.querySelectorAll('h2')) heading.hidden = !!query;
    document.querySelector('#empty').hidden = rows.some(row => !row.hidden);
  });
  document.addEventListener('keydown', event => {
    if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      search.focus();
    }
  });
}
`;

function page(group, variant, title, height, description, ridge) {
  const header = `<header><span class="logo">${icon('mountain')}</span>山嵐手記 ${icon('arrow')}${icon('panel')}</header>`;
  const hint = group === 1 && variant === 1 || group === 3 ? '<kbd>⌘ K</kbd>' : '';
  const search = `<label>${icon('search')}<input type="search" placeholder="搜尋手記" aria-label="搜尋手記">${hint}</label>`;
  const rail = group === 3 && variant === 1
    ? `<aside>${['grid', 'home', 'inbox', 'star', 'clock'].map(icon).join('')}</aside>` : '';
  return `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="canvas-width" content="${group ? 340 : 320}">
<meta name="canvas-height" content="${height}">
${group ? '<meta name="canvas-parent" content="base.html">' : ''}
<meta name="canvas-description" content="${description}">
<style>${css}
${group === 1 ? 'button { height:34px }' : ''}
${group === 2 ? 'button { height:36px }' : ''}
${group === 3 ? 'button { height:32px } h2 { margin-top:15px }' : ''}
${styles[group][variant]}
</style>
</head>
<body>
${rail}
<main>
${group === 0 || group === 3 ? header : ''}
${group !== 2 ? search : ''}
${list(group, variant)}
<p id="empty" hidden>沒有匹配的手記</p>
${group === 3 && variant === 3 ? '<img class="ridge" src="' + ridge + '" alt="">' : ''}
</main>
<script>${interactions}</script>
</body>
</html>`;
}

async function asset(file, mime) {
  const data = await readFile(new URL(file, import.meta.url));
  return 'data:image/' + mime + ';base64,' + data.toString('base64');
}

// Keep the example editable as plain HTML, then inline its artwork for sandboxed previews.
async function journal(ridge) {
  let html = await readFile(new URL('journal.html', import.meta.url), 'utf8');
  for (const name of ['azusa', 'coast', 'cabin', 'autumn']) {
    const file = 'photos/' + name + '.webp';
    html = html.replaceAll(file, await asset(file, 'webp'));
  }
  return html.replaceAll('ridge.svg', ridge);
}

// Call with an empty, disposable folder. Every write is exclusive.
export async function writeDemo(root) {
  async function save(id, text) {
    const path = join(root, id);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, text, { flag: 'wx' });
  }
  const ridge = await asset('ridge.svg', 'svg+xml');
  await save('base.html', page(0, 0, '側欄初稿', 620, '保留原稿，單獨比較搜尋、選中態和側欄佈局。'));
  const frames = {
    'base.html': { notes: [{ id: 'scope', text: '搜尋有點難找。先改搜尋，再看列表和側欄。', x: 0.12, y: 0.12 }] },
  };
  for (const [i, [group, height, variants]] of options.entries()) {
    for (const [j, [title, description]] of variants.entries()) {
      const id = group + '/' + 'ABCD'[j] + '.html';
      await save(id, page(i + 1, j, title, height, description, ridge));
      if (j === [1, 1, 3][i]) frames[id] = { status: 'adopt' };
      if (i === 0 && j === 3) frames[id] = { status: 'reject' };
      if (i === 0 && j === 1) frames[id].notes = [{ id: 'key', text: '保留 ⌘ K，方便隨時搜尋。', x: 0.85, y: 0.15 }];
      if (i === 2 && j === 3) frames[id].notes = [{ id: 'combine', text: '用第二組的淺綠選中行，保留浮動面板。', x: 0.74, y: 0.59 }];
    }
  }
  // The three chosen components lead to a full page beside the comparison grid.
  await save('final.html', await journal(ridge));
  frames['final.html'] = { status: 'adopt' };
  await save('.html-canvas/state.json', JSON.stringify({ version: 1, frames }, null, 2) + '\n');
}
