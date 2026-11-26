---
name: strudel-music
description: >-
  Comprehensive guide and reference for composing, arranging, sound designing,
  and live coding music in Strudel (strudel.cc, the JavaScript browser port of
  TidalCycles). Use this skill whenever the user asks to write Strudel music or
  beats, translate musical ideas/genres into Strudel code, debug or refine
  Strudel patterns, design synth patches/effects, build chord progressions or
  song arrangements in Strudel, or learn Strudel/Mini-Notation syntax.
---

# Strudel Music Composition Skill

本 Skill 整理了在 **Strudel**（[strudel.cc](https://strudel.cc/)，基於 JavaScript 與 WebAudio 的 TidalCycles 移植環境）撰寫完整音樂作品所需的全部知識，涵蓋節奏語法、樂理和聲、合成器與取樣設計、效果器混音、演算法變形與多軌編曲。

---

## 核心思維模型（Mental Model）

撰寫 Strudel 音樂前，必須掌握四個核心原則：

1. **時間單位是 Cycle（循環），不是小節或秒數**
   * 預設速度為 `0.5 CPS`（每 2 秒 1 個 cycle），相當於 4/4 拍、120 BPM 時「1 個 cycle = 1 小節（4 拍）」。
   * 用 `setcpm(bpm / 4)` 或 `setcps(bpm / 60 / 4)` 對齊常見的 4/4 BPM 速度（例如 128 BPM → `setcpm(128 / 4)`）。
   * 字串內以空白分隔的元素，會**平均分配在 1 個 cycle 內**；寫越多步、每步就越短。
2. **雙層語法結構：Mini-Notation + JavaScript 點鏈（Method Chaining）**
   * **內層（字串內）**：使用 TidalCycles 的 **Mini-Notation** 精簡描述節奏、音高與時間結構。
   * **外層（JS API）**：用 `.sound()`、`.lpf()`、`.room()`、`.every()` 等點鏈方法塑造音色、動態、效果與演算法變化。
3. **一切參數皆可 Pattern 化**
   * 不只音符和鼓點可以寫成 Mini-Notation，連濾波器（`.lpf("200 800 1600")`）、音量（`.gain("1 0.5 0.8 0.4")`）、聲像（`.pan("0.2 0.8")`）、延遲與速度都可以接受 Pattern 字串或連續訊號（`sine`、`perlin`、`rand`）。
4. **多軌並行與即時互動**
   * 編寫完整曲目時，使用多行 `$:`（或具名軌道如 `drums:`、`bass:`、`chords:`、`lead:`），搭配 `_$:` 靜音特定軌道，或用 `stack(...)` / `arrange(...)` 組織段落。

---

## 寫曲標準工作流程（Composition Workflow）

當使用者要求「寫一首某風格的 Strudel 音樂」或「設計一段 Pattern」時，按以下步驟建構，能確保聽感飽滿、混音清晰且不刺耳：

1. **定速與定調**
   * 在最上方設定速度：`setcpm(120 / 4)`（依曲風調整，如 Lo-Fi 75–90、House 120–128、Techno 130–145、DnB 170–174）。
   * 選定調性與音階（如 `C:minor`、`F:dorian`、`A:major`），讓所有旋律與和聲層共用一致的調性。
2. **建立律動骨幹（Drums & Percussion）**
   * 使用 `s(...)` + `.bank("RolandTR909")` 等鼓機音色庫。
   * 搭配 `.gain(...)` 製造強弱重音、`.swing(4)` 或 `.swingBy(...)` 增加律動感、對 `hh`/`oh` 加上相同 `.cut(1)` 避免開鈸糊在一起。
3. **鋪設低音（Bassline）**
   * 落在低八度（如 `c1`–`g2`），常用 `sawtooth`、`triangle`、`wt_dbass` 或 FM 合成器。
   * 務必用 `.lpf(...)` + `.lpenv(...)` / `.lpd(...)` 收斂高頻，必要時用 `.duckorbit(2)` 配合大鼓做 Sidechain 閃避。
4. **加入和聲鋪底（Chords / Pads）**
   * 用 `chord("<...>").voicing()` 或 `n("...").scale(...)` 產生平滑聲部，搭配 `.room()`、`.delay()`、柔和 ADSR（較長 `.attack()` 與 `.release()`）以及高通濾波 `.hpf(200)` 避開低頻打架。
5. **疊加主旋律／點綴與演算法變化（Lead / Arp / Ear Candy）**
   * 使用 `n(...).scale(...)`、`.off(...)`、`.jux(rev)`、`.every(4, ...)`、`.sometimes(...)` 或 `perlin.range(...)` 讓循環在多小節間自然呼吸、不單調。
6. **混音檢查與視覺化（Mix & Polish）**
   * 控制總音量平衡：主鼓 `.gain(0.8)`、貝斯 `.gain(0.7)`、和弦 `.gain(0.45)`、點綴 `.gain(0.35)`，避免 WebAudio 破音（clipping）。
   * 視需要掛上 `all(x => ...)` 做整體母帶效果，或加上 `._pianoroll()` / `._scope()` 方便觀察。

---

## 快速語法速查（Quick Cheat Sheet）

### Mini-Notation 核心符號
* `a b c`：平均切分 1 個 cycle
* `~`：休止符（空拍）
* `[a b]`：子群組，塞進單一步驟內
* `<a b c>`：跨 cycle 輪替（每 cycle 換一個）
* `a, b`：同時發聲（疊軌／和弦）
* `a*4`：該步內重複加快 4 次；`a/2`：拉慢跨 2 個 cycle
* `a!3`：複製為 3 份等長步驟（等於 `a a a`）；`a@3`：延長佔比為 3 份；`_`：延續前音 1 步
* `a(3,8)` / `a(3,8,1)`：歐幾里得節奏（3 擊均分於 8 步，可選偏移旋轉）
* `a?` / `a?0.3`：隨機機率略過（預設 50% 或自訂 30%）
* `[a|b|c]`：每次觸發隨機擇一
* `{a b c, x y}`：多節拍（Polymeter），各軌依自身步數循環錯位

### 常用控制與效果
* 聲音來源：`s("bd sd")`, `.bank("RolandTR808")`, `.n("0 1 2")`, `note("c3 e3 g3").s("sawtooth")`
* 調性與和弦：`n("0 2 4").scale("C4:minor")`, `chord("<Cm7 Fm7 G7>").voicing()`
* 濾波與包絡：`.lpf(800).lpq(4).lpenv(3).lpd(0.2)`, `.hpf(150)`, `.adsr(".01:.2:.5:.3")`
* 空間與混音：`.gain(0.7)`, `.pan(0.3)`, `.room(0.5).roomsize(4)`, `.delay(0.3).delaytime(0.25).delayfeedback(0.4)`
* 變形與結構：`.fast(2)`, `.slow(2)`, `.rev()`, `.every(4, x => x.fast(2))`, `.jux(rev)`, `.off(1/8, x => x.add(7))`, `arrange([4, a], [4, b])`

---

## 常見陷阱與除錯原則（Pitfalls & Best Practices）

* **音高與取樣順序**：寫旋律時應使用 `note(...)` 或 `n(...).scale(...)` 再接 `.s("piano")`；若只寫 `s("piano")` 沒給 `note`，只會以預設音高（通常是 C3）播放。
* **多軌軌道覆蓋**：具名軌道（例如兩個 `d1:`）後者會覆蓋前者；多個獨立軌道同時播放請使用不同名稱（`drums:`、`bass:`）或多個 `$:`。
* **延遲回饋爆音**：`.delayfeedback()` 必須小於 `1`（建議 `0.1`–`0.7`），大於等於 `1` 會造成無限疊加爆音。
* **濾波頻率調變曲線**：用連續訊號控制 `.lpf()` 時，優先用 `.rangex(200, 4000)`（指數映射），比線性 `.range()` 更符合人耳聽覺。
* **中斷長取樣或開鈸**：鼓組的 `hh` 與 `oh` 或長 break loop 應設 `.cut(1)`，避免多層疊加造成泥濘。
* **WebAudio 總音量過載**：同時疊加 4–6 軌時，務必主動把每軌 `.gain()` 壓在 `0.3`–`0.8` 之間，並給非低音樂器加 `.hpf(150)`～`.hpf(300)` 清理低頻。

---

## 詳細參考手冊（Progressive References）

依當前創作或除錯需求，按需查閱 `references/` 底下的專題手冊：

1. **[Mini-Notation 完整語法與節奏數學](./references/mini-notation.md)**
   * 所有符號詳解、時間比例計算、歐幾里得節奏、Polyrhythm vs Polymeter、與 JS 函式的對應關係。
2. **[音色庫、鼓機、合成器與取樣切片](./references/sounds-and-synths.md)**
   * 內建波形、噪聲、FM 合成、Wavetable（`wt_`）、GM Soundfonts（`gm_`）、鼓機音色庫（`.bank()`）、外部取樣載入，以及 `slice`/`splice`/`chop`/`striate`/`loopAt`/`fit`/`speed`/`cut` 取樣操作。
3. **[樂理、音階、和弦配置與琶音](./references/tonal-and-harmony.md)**
   * `note` / `n` / `scale`、調式、和弦符號、`voicing()` / `dict` / `anchor` / `mode`、移調（`transpose` vs `scaleTranspose`）、琶音與 Walking Bass 寫法。
4. **[效果器、濾波器、包絡與混音路由](./references/effects-and-mixing.md)**
   * 訊號鏈順序、LPF/HPF/BPF/Vowel 濾波與濾波包絡（`lpenv`/`lpq`/`lpa`/`lpd`/`lps`/`lpr`）、音量 ADSR、音高包絡（`penv`）、失真/調變/延遲/殘響、Orbits 與 Sidechain Ducking（`duckorbit`）。
5. **[Pattern 變形、條件觸發與連續訊號](./references/pattern-modifiers-and-signals.md)**
   * 時間變形（`fast`/`slow`/`rev`/`palindrome`/`swing`/`ply`/`iter`/`ribbon`）、條件與機率（`every`/`when`/`sometimes`/`chunk`/`degradeBy`）、疊層與結構（`superimpose`/`layer`/`off`/`jux`/`struct`/`mask`）、連續訊號與亂數（`sine`/`perlin`/`rand`/`irand`/`range`/`segment`/`choose`/`wchoose`）。
6. **[多軌編曲、段落架構、視覺化與曲風範本](./references/arrangement-and-live-coding.md)**
   * `$:` / `_$:` / `all()`、`arrange()` / `cat()` / `seq()`、速度換算、視覺化元件（`pianoroll`/`punchcard`/`scope`/`slider`）、MIDI/OSC 輸出，以及 House、Lo-Fi Jazz、Drum & Bass、Ambient 四套可直接播放的完整範本。
