# 多軌編曲、段落架構、視覺化與曲風範本

本手冊說明如何將零散的 Pattern 組織成完整歌曲結構、善用即時視覺化與控制器，並提供四種常見曲風的可直接執行範本。

---

## 1. 速度設定（Tempo）

Strudel 預設 `0.5 CPS`（1 cycle = 2 秒）。在常見的 4/4 拍中，通常讓 **1 個 cycle = 1 小節（4 拍）**：

```js
// 方法 1：使用 setcpm（每分鐘循環數）— 最直覺
setcpm(124 / 4) // 124 BPM（每 cycle 4 拍）

// 方法 2：使用 setcps（每秒循環數）
setcps(124 / 60 / 4)
```

* 若你是寫 3/4 拍（華爾滋），1 cycle = 3 拍，則寫 `setcpm(bpm / 3)`。

---

## 2. 多軌寫法與全域控制

### 匿名多軌 `$:` 與靜音 `_$:`（最推薦）
每一軌以 `$:` 開頭即可同時播放；現場表演或測試時，在前面加底線 `_$:` 就能立刻靜音該軌而不刪程式碼：

```js
$: s("bd*4").bank("RolandTR909")
$: s("[~ hh]*4").bank("RolandTR909").gain(0.4)
_$: s("~ sd ~ sd").bank("RolandTR909") // 目前靜音
```

### 具名軌道與 `all()` 全域母帶處理
* 可自訂軌道名稱（如 `drums:`、`bass:`、`chords:`），同名重寫會覆蓋前軌，加底線 `_bass:` 一樣可靜音。
* `all(x => ...)` 會同時套用到**所有正在播放的軌道**，非常適合做整首曲子的過門濾波（DJ Filter Sweep）、整體殘響或即時 Break：
  ```js
  // 範例：每 8 小節的最後 1 小節，全部軌道一起收低通濾波
  all(x => x.when("<0!7 1>", p => p.lpf(600).room(0.7)))
  ```
* 單軌靜音也可在尾端接 `.hush()`；鍵盤快捷鍵 `Ctrl + Enter` 重新求值播放、`Ctrl + .` 全部停止。

---

## 3. 完整歌曲段落架構：`arrange()`、`cat()`、`seq()`

* **`cat(p1, p2, ...)`**（別名 `slowcat`）：每個 Pattern 佔 1 cycle 依序輪播。
* **`seq(p1, p2, ...)`**（別名 `fastcat`）：把所有 Pattern 壓縮進 1 個 cycle 內依序播放。
* **`arrange([cycles1, pat1], [cycles2, pat2], ...)`**：寫完整歌曲結構（Intro / Verse / Chorus / Bridge / Outro）的核心工具！

```js
setcpm(120 / 4)

const intro   = s("bd*4, hh*8").bank("RolandTR909").lpf(800)
const verse   = stack(
  s("bd*4, [~ sd]*2, [~ hh]*4").bank("RolandTR909"),
  note("<c2 c2 eb2 f2>*2").s("sawtooth").lpf(500)
)
const chorus  = stack(
  s("bd*4, [~ sd]*2, hh*16").bank("RolandTR909"),
  note("<c2 eb2 f2 g2>*4").s("sawtooth").lpf(900),
  chord("<Cm7 Ebmaj7 Fm7 G7>").voicing().s("gm_electric_piano_1").gain(0.5)
)

arrange(
  [4, intro],
  [8, verse],
  [8, chorus],
  [4, intro]
)
```

---

## 4. 內建視覺化與互動控制（Visualizers & Sliders）

在 Pattern 尾端串接即可即時查看節奏與波形（加底線 `_` 會內嵌在程式碼下方，不加底線則全螢幕背景顯示）：

* `._pianoroll()`：顯示原始音符與節奏的鋼琴捲簾圖。
* `._punchcard()`：顯示**經過所有變形後**的最終事件捲簾圖。
* `._scope()`：即時示波器（觀察波形與破音）。
* `._spiral()`：螺旋循環視覺化。
* `slider(defaultVal, min, max, step)`：在編輯器程式碼內直接生成可拖拉滑桿，即時手動拉濾波器或音量：
  ```js
  note("c2 eb2 g2 bb2").s("sawtooth").lpf(slider(800, 150, 4000, 10))
  ```

---

## 5. 外部裝置與 DAW 整合（MIDI / OSC）

* **MIDI 輸出**：在瀏覽器允許 WebMIDI 後，用 `.midi('裝置名稱')` 把 Strudel 當成演算法音序器驅動外部硬體合成器或 Ableton/Logic：
  ```js
  note("c3 eb3 g3 bb3").midi('IAC Driver Bus 1')
  ```
* **MIDI CC 控制**：`.ccn(74).ccv(sine.slow(4))` 發送 CC 參數自動化。
* **OSC 輸出**：`.osc()` 可透過橋接伺服器把事件送往 SuperDirt、TouchDesigner 或 Hydra。

---

## 6. 四大曲風完整範本（可直接貼上播放）

### 範本 A：Deep House（122 BPM，含 Sidechain 閃避）
```js
setcpm(122 / 4)

$: s("bd*4")
  .bank("RolandTR909")
  .gain(0.85)
  .duckorbit(2).duckdepth(0.7).duckattack(0.18)

$: s("[~ hh]*4, [~ cp]*2")
  .bank("RolandTR909")
  .swing(4)
  .gain("0.45 0.65")

$: note("<c2 [~ c2] eb2 [~ g1] f1 [~ f1] g1 [~ bb1]>")
  .s("sawtooth")
  .lpf(420).lpq(3).lpenv(2.5).lpd(0.18)
  .gain(0.65)
  .orbit(2)

$: chord("<Cm9 Ebmaj9 Fm9 G7b9>")
  .dict("ireal")
  .struct("~ x ~ [~ x]")
  .voicing()
  .s("gm_electric_piano_1")
  .hpf(250)
  .room(0.55).delay(0.25).delaytime(0.375).delayfeedback(0.35)
  .gain(0.45)
  .orbit(2)
```

### 範本 B：Lo-Fi Hip-Hop / Jazzhop（82 BPM）
```js
setcpm(82 / 4)

$: s("bd ~ [~ bd] ~, ~ sd ~ [sd?0.4], hh*8")
  .bank("RolandTR707")
  .swingBy(1/3, 4)
  .lpf(3500)
  .gain("0.8 0.6 0.35")

$: chord("<Dm9 G13 Cmaj9 A7alt>")
  .dict("ireal")
  .voicing()
  .s("gm_electric_piano_1")
  .lpf(2200)
  .chorus(0.3)
  .room(0.5)
  .gain(0.5)

$: n("0 ~ ~ 0 ~ 2 4 ~")
  .scale("<D2:dorian G1:mixolydian C2:major A1:minor>")
  .s("triangle")
  .lpf(450)
  .gain(0.65)

$: n("0 2 4 [7 6] 4 ~ 2 ~")
  .scale("D4:dorian")
  .s("gm_vibraphone")
  .degradeBy(0.3)
  .delay(0.35).delayfeedback(0.4)
  .room(0.6)
  .gain(0.35)
```

### 範本 C：Acid Techno（136 BPM）
```js
setcpm(136 / 4)

$: s("bd*4")
  .bank("RolandTR909")
  .distort(0.8).postgain(0.8)
  .duckorbit(2).duckdepth(0.8).duckattack(0.15)

$: s("[~ oh]*4, hh*16")
  .bank("RolandTR909")
  .cut(1)
  .hpf(3000)
  .gain("<0.4 0.35>")

$: note("c2 c3 c2 eb2 g2 c2 bb1 [g2 f2]")
  .s("sawtooth")
  .lpf(perlin.slow(6).rangex(200, 1400))
  .lpq(11)
  .lpenv(4.5).lpd(0.14).lps(0)
  .distort(1.4).postgain(0.55)
  .every(4, x => x.rev())
  .orbit(2)
```

### 範本 D：Generative Ambient（緩慢演化氛圍音樂，70 BPM）
```js
setcpm(70 / 4)

$: chord("<Fmaj9 Em7 Dm9 Cmaj9>")
  .slow(2)
  .voicing()
  .s("supersaw")
  .adsr("0.8:0.5:0.7:1.5")
  .lpf(sine.slow(8).rangex(400, 1800))
  .hpf(200)
  .room(0.85).roomsize(8)
  .gain(0.35)

$: n(irand(10).segment(4))
  .scale("C4:major pentatonic")
  .s("sine")
  .fm(1.5).fmh(3).fmdecay(0.4)
  .adsr("0.05:0.6:0.1:1.2")
  .degradeBy(0.45)
  .juxBy(0.7, rev)
  .delay(0.45).delaytime(0.5).delayfeedback(0.55)
  .room(0.8).roomsize(7)
  .gain(0.3)

$: note("<f1 e1 d1 c1>").slow(2)
  .s("sine")
  .adsr("0.5:0.4:0.8:1.0")
  .gain(0.45)
```
