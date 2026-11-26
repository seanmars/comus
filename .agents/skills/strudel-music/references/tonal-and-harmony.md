# 樂理、音階、和弦配置與琶音

Strudel 內建 `@tonaljs` 樂理引擎，讓你可以用絕對音名、音階級數（Scale Degrees）、和弦符號（Chord Symbols）以及自動聲部配置（Voicings）來寫作旋律與和聲。

---

## 1. 絕對音名：`note()`

* 支援標準科學音高記法：`c`, `d`, `e`, `f`, `g`, `a`, `b`（大小寫皆可）。
* 升降記號：`#`（升，如 `f#3`、`c#4`）、`b`（降，如 `eb3`、`bb2`）。
* 八度預設為第 3 八度（未寫數字時 `c` ≈ `c3`）。
* 也支援直接寫 **MIDI 音高數字**（`60` = `C4`，`48` = `C3`）。
* 寫靜態和弦可用逗號 `,` 疊加在同一括號中：

```js
note("<[c3,e3,g3] [f3,a3,c4] [g3,b3,d4] [c3,e3,g3]>").s("piano")
```

---

## 2. 音階級數寫法：`n()` + `.scale()`（強烈推薦）

用數字代表音階中的第幾個音（`0` = 主音、`1` = 二級音、`2` = 三級音……支援負數往下延伸、大於 6 往高八度延伸），不僅永遠不會跑調，還能在演奏中隨時切換整個調性：

```js
n("0 2 4 6 7 6 4 2").scale("C4:minor").s("gm_electric_piano_1")
```

### 常用音階格式 `"根音[八度]:音階名稱"`
* **大小調**：`C:major`、`A:minor`、`A:harmonic minor`、`A:melodic minor`
* **教會調式（Modes）**：
  * `D:dorian`（Funk / Jazz / House 最愛，小調帶明亮六度）
  * `E:phrygian`（西班牙／暗黑 Techno 張力）
  * `F:lydian`（夢幻電影配樂、漂浮感）
  * `G:mixolydian`（搖滾／Blues／Funk 屬七感）
  * `B:locrian`（極度不穩定、實驗）
* **五聲音階與特色音階**：
  * `C:major pentatonic`、`A:minor pentatonic`（怎麼亂寫都好聽）
  * `C:blues`、`C:whole tone`、`C:hirajoshi`、`C:insen`、`C:pelog`

### 動態切換音階
`.scale()` 自己也能接受 Mini-Notation Pattern，輕鬆做出轉調：
```js
n("0 2 4 [5 7]").scale("<C4:minor F4:dorian G4:phrygian C4:minor>").s("triangle")
```

---

## 3. 移調與音高運算

* **半音移調 `.transpose(semitones)`**（或對 `note` 使用 `.add(note(n))`）：
  * 按精確半音數移動，也支援音程名稱如 `"3m"`（小三度）、`"5P"`（純五度）。
  ```js
  note("[c2 c3]*4").transpose("<0 -2 5 3>").s("sawtooth")
  ```
* **音階內移調 `.scaleTranspose(steps)`**（或對 `n` 使用 `.add(steps)`）：
  * 嚴格保持在目前 `.scale()` 內移動級數，不會跑出調外音（做和聲三度、五度疊音超好用）。
  ```js
  n("0 2 4 3")
    .off(1/8, x => x.add(2)) // 在音階內疊上三度音
    .scale("C4:major")
    .s("piano")
  ```

---

## 4. 和弦與自動聲部配置：`chord()` + `.voicing()`

直接寫爵士／流行和弦符號，交給 `.voicing()` 自動計算順暢的聲部進行（voice leading），避免生硬的平行根音塊狀和弦：

```js
chord("<C^7 A7b13 Dm7 G7>")
  .voicing()
  .s("gm_electric_piano_1")
```

### 常用和弦符號
* 三和弦：`C`（大）、`Cm`（小）、`Cdim`（減）、`Caug`（增）、`Csus4`、`Csus2`
* 七和弦：`C^7` 或 `Cmaj7`（大七）、`Cm7`（小七）、`C7`（屬七）、`Cm7b5`（半減七）、`Cdim7`（減七）
* 延伸與變化和弦：`C9`、`Cm9`、`C^9`、`C13`、`G7b9`、`G7alt`、`A7b13`

### 進階 Voicing 控制
* **`.dict('ireal')`** / **`.voicings('lefthand')`**：切換聲部配置辭典（如爵士左手配置、iReal 風格）。
* **`.anchor("c4")`**：設定和弦配置靠近哪個中心音高，控制整體明暗與音域。
* **`.mode("root:g2")`**：指定模式（如加入低音根音並鎖定最低音範圍，或設 `"below"` / `"above"` / `"duck"`）。
* **從和弦挑單音（拆解和弦 / 貝斯 / 琶音）**：
  搭配 `n(...)` 與 `.chord(...)` + `.voicing()`，即可依序彈奏當前和弦裡的第 0、1、2、3 個組成音！

```js
// 一份和弦進行同時驅動「節奏和弦」與「根音貝斯」
chord("<Cm9 Fm9 Abmaj7 G7alt>")
  .dict("ireal")
  .layer(
    // 層 1：切分電鋼琴和弦
    x => x.struct("[~ x]*2").voicing().s("gm_electric_piano_1").gain(0.55),
    // 層 2：取出和弦第 0 音作為低音貝斯
    x => n("0*4").set(x).mode("root:g2").voicing().s("sawtooth").lpf(500).gain(0.65)
  )
```

---

## 5. 琶音（Arpeggios）與旋律生成技巧

### 方法 A：音階級數直接寫琶音
```js
n("0 2 4 7 9 7 4 2").scale("A3:minor").s("gm_electric_guitar_clean")
```

### 方法 B：從和弦組成音拆解琶音
```js
n("0 1 2 3 2 1").chord("<Am7 Fmaj7 Cmaj7 G6>").voicing().s("triangle").delay(0.25)
```

### 方法 C：用 `.off()` 製造卡農／級數延遲琶音
```js
n("0 <4 2> 3 <5 7>")
  .off(1/8, x => x.add(2))
  .off(1/4, x => x.add(4))
  .scale("D4:dorian")
  .s("sawtooth")
  .lpf(1200)
  .clip(0.5)
```

### 方法 D：用連續訊號驅動演算法旋律
```js
n(sine.segment(16).range(0, 12).round())
  .scale("C3:minor pentatonic")
  .s("wt_piano")
  .lpf(1800)
```
