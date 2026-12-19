<p align="center">
  <img src="docs/cover-zh.webp" width="100%" alt="HTML Canvas。把第一組 B 的搜尋快捷鍵、第二組 B 的淺綠選中行和第三組 D 的浮動面板組合成一個側欄。">
</p>

<p align="center">
  <strong>把能點、能輸入的 HTML 原型放在一起比較，選好細節，貼上批註，讓 AI 接著改。</strong>
</p>
<p align="center">
  <a href="https://raw.githubusercontent.com/tt-a1i/html-canvas/main/docs/html-canvas.zip"><strong>下載離線體驗包</strong></a> ·
  <a href="README.md">English</a> ·
  <a href="skills/html-canvas/SKILL.md">Agent Skill</a> ·
  <a href="docs/format.md">檔案格式與 API</a> ·
  <a href="LICENSE">MIT</a>
</p>

> 這是 [tt-a1i/html-canvas](https://github.com/tt-a1i/html-canvas) 的繁體中文（台灣）版 fork，介面、錯誤訊息與範例都已改為台灣用語。離線體驗包與封面圖仍是原專案的簡體版本。

## 試著選一個側欄

> 搜尋框用 **① B**，快捷鍵一直看得見。選中行用 **② B** 的淺綠色。整個側欄用 **③ D** 的浮動面板。

解壓[體驗包](https://raw.githubusercontent.com/tt-a1i/html-canvas/main/docs/html-canvas.zip)，開啟 **HTML-Canvas.html**。雙擊第一組的 B，在搜尋框裡輸入「收藏」。按 Esc 回到畫布，點第二組標題，比較四種選中效果。最後雙擊最右邊的定稿，看看三處選擇合在一起的效果。

![實際畫布，左側是原稿，中間分三組比較十二個方案，右側是採用所選設計的示例定稿](docs/sidebar.png)

示例裡附了一份已經寫好的 `final.html`，方便對照選擇和結果。用在自己的專案時，畫布負責記錄每一處取捨，下一版由你或 AI 根據回饋來寫。

體驗包裡還放了 **Blank.html** 和 **Shanlan.html**。前者是一張空畫布，拖進自己的 HTML 就能開始。後者可以單獨試用定稿裡的側欄。三個檔案都能離線開啟，無需安裝。

## 用自己的 HTML 開始評審

在專案目錄執行下面的命令。需要 Node.js 22 或更高版本。畫布無需構建，也沒有執行時依賴。

```sh
npx --yes github:tt-a1i/html-canvas ./prototypes
```

<details>
<summary>執行內建示例，或從原始碼安裝命令列工具</summary>

```sh
npx --yes github:tt-a1i/html-canvas --demo
```

每次執行都會生成一份新的臨時示例。想在其他專案裡直接用 `html-canvas` 短命令，可以先把倉庫克隆到本機，再執行 `npm link`。

```sh
git clone https://github.com/tt-a1i/html-canvas.git
cd html-canvas
npm link
```

也可以把下文的 `html-canvas` 換成 `node /倉庫路徑/bin/html-canvas.mjs`。

</details>

**1. 讓 AI 把方案放進同一個目錄。** 一個檔案對應一個版本，子目錄對應分組。檔案儲存後，畫布會自動更新。可以把 [Skill](skills/html-canvas/SKILL.md) 交給程式設計助手，也可以直接這樣說。

> 保留 `prototypes/base.html`。給側欄做三種搜尋框，分別存成獨立的 HTML，放到 `prototypes/01-搜尋/`。寫清各自的取捨，開啟 HTML Canvas 讓我選。

**2. 在原型裡試一遍。** 滾輪縮放，拖動空白處平移。雙擊原型或點「逐張看」就能操作。選「採納」「棄用」或「保留」，再點「批註」，把意見貼到具體位置。

**3. 讓 AI 接著做下一版。** AI 可以讀取 `.html-canvas/feedback.md`，也可以執行下面的命令。每條批註都帶著檔案路徑和相對座標，原型檔案保持原樣。

```sh
html-canvas feedback ./prototypes
```

> 讀一下畫布回饋，把我選中的幾處設計合到 `prototypes/v2.html`。保留原來的檔案，把新版連到我選的側欄上。

<details>
<summary>如何分組、連線和設定原型尺寸</summary>

```text
prototypes/
├── base.html
├── 01-搜尋/
│   ├── A.html
│   └── B.html
└── v2.html
```

普通 HTML 就能顯示。想指定預覽尺寸、從 `base.html` 連一條線到 `01-搜尋/B.html`，可以在 B 的 `<head>` 裡寫入這些可選標籤。

```html
<title>B · 常駐快捷鍵</title>
<meta name="canvas-width" content="340">
<meta name="canvas-height" content="208">
<meta name="canvas-parent" content="base.html">
<meta name="canvas-description" content="輸入前就能看到快捷鍵。">
```

`canvas-parent` 填相對於畫布根目錄的完整路徑，包括副檔名；合併多個方案時可用逗號分隔多個父檔案（如 `01-搜尋/B.html, 02-列表/B.html`）。預設檢視範圍為 1280 × 800，寬高可分別設為 100 到 4096 的整數。`.html-canvas/state.json` 按路徑記錄決策和位置，改名後會被視作新版本。

</details>

## 發一個檔案就能評審

```sh
html-canvas export ./prototypes --out review.html
html-canvas feedback returned.html
```

對方在瀏覽器裡開啟 `review.html`，批註後點「儲存副本」，把新檔案傳回來。離線修改只儲存在副本里。想直接把意見貼進聊天，可以點「複製回饋」，複製的文字里不含原型原始碼。

**傳送前請檢查內容。** 匯出的畫布包含所有原型原始碼和批註。只開啟可信的 UTF-8 `.html` 或 `.htm` 檔案，樣式、指令碼和圖片請內聯。相對路徑資源、登入流程和同源儲存可能無法使用。服務只監聽 `127.0.0.1`。預覽在隔離的 iframe 中執行，指令碼仍可能發起網路請求。

<details>
<summary>其他命令、測試與圖片來源</summary>

```sh
html-canvas ./prototypes --reuse --no-open --port 4312
html-canvas url ./prototypes
html-canvas export --blank --out canvas.html
```

按 Ctrl+C 停止服務。在倉庫目錄執行以下命令可以測試專案、重新生成文件配圖和體驗包。

```sh
npm test
npm ci
npm run test:browser
npm run docs:render
```

瀏覽器測試需要本機 Chrome。[配圖指令碼](scripts/render-readme.mjs) 另需 `cwebp` 和 `zip`，會直接渲染[側欄示例](examples/sidebar/)中的 HTML。手記內容為虛構，四張風景配圖由 AI 生成。

</details>
