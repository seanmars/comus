# 音色庫、鼓機、合成器與取樣切片

Strudel 的內建瀏覽器音訊引擎為 **Superdough**，同時支援 **取樣播放（Samples）**、**減法與 FM 合成器（Synths）**、**波表合成（Wavetables）** 與 **GM Soundfonts**。

---

## 1. 內建鼓機與打擊縮寫（Drum Machines）

Strudel 內建 `tidal-drum-machines` 音色庫，使用 `.bank("機型名稱")` 切換鼓機音色：

### 常用鼓件縮寫
| 縮寫 | 鼓件 | 縮寫 | 鼓件 |
| :--- | :--- | :--- | :--- |
| `bd` | Bass Drum（大鼓 / Kick） | `lt` / `mt` / `ht` | Low / Mid / High Tom（通鼓） |
| `sd` | Snare Drum（小鼓） | `rim` | Rimshot（鼓邊） |
| `hh` | Closed Hi-Hat（閉鈸） | `rd` | Ride Cymbal（節奏鈸） |
| `oh` | Open Hi-Hat（開鈸） | `cr` | Crash Cymbal（碎音鈸） |
| `cp` | Hand Clap（拍手） | `cb` | Cowbell（牛鈴） |
| `perc` | Percussion（打擊） | `sh` / `tb` | Shaker / Tambourine |

### 常用經典鼓機 `.bank()`
* **電子／舞曲**：`RolandTR808`、`RolandTR909`、`RolandTR707`、`RolandTR606`
* **復古／Pop / 80s**：`AkaiLinn`、`LinnDrum`、`OberheimDMX`、`KorgDDM110`
* **Lo-Fi / 復古類比**：`RhythmAce`、`RolandCR78`、`KorgKR55`、`ViscoSpaceDrum`

```js
s("bd*4, [~ sd]*2, [hh*3 oh]*2")
  .bank("RolandTR909")
  .cut(1)
```

> 同一鼓件若有多種取樣變體，可用冒號 `bd:2` 或鏈式 `.n("0 1 2")` 挑選。

---

## 2. 內建合成器波形與噪聲（Synths & Noise）

直接將波形名稱放入 `.s()`（或 `.sound()`），搭配 `note()` 或 `n().scale()` 演奏：

* **基礎振盪器**：
  * `sine`：純淨圓潤，適合 Sub Bass、柔和電鋼琴感、鐘聲基底。
  * `triangle`（簡寫 `tri`）：溫暖帶微弱泛音，適合 Lo-Fi Bass、長笛感、柔和主旋律。
  * `sawtooth`（簡寫 `saw`）：泛音豐富明亮，適合 Acid Bass、Trance Lead、搭配 `.lpf()` 做 Pad。
  * `square`：空心復古方波，適合 Chiptune / 8-bit、Funk Bass、單簧管感。
  * `supersaw`：多層微調失諧鋸齒波，適合寬厚 EDM Lead 與宏大 Pad。
* **噪聲產生器**：
  * `white`、`pink`、`brown`、`crackle`：適合搭配 `.hpf()` / `.bpf()` 與短 `.decay()` 製作自製 Hi-Hat、Snare 沙聲、風聲與黑膠炒豆聲。

```js
// 用白噪聲合成 Hi-Hat
s("white*8").hpf(6000).decay("0.03 0.08 0.03 0.15").gain(0.25)
```

---

## 3. FM 合成（Frequency Modulation）

任何振盪器（特別是 `sine`、`triangle`）都可直接加上 FM 調變參數，做出電鋼琴（DX7 風格）、金屬鐘聲、現代 Bass（Wobble / Donk / Growl）：

* `.fm(index)`：調變深度／亮度（`0` 為無調變，值越大泛音越劇烈）
* `.fmh(ratio)`：調變頻率諧波比（整數如 `1, 2, 3` 偏和諧；小數如 `1.41, 2.75` 偏金屬與鐘聲）
* `.fmattack(s)` / `.fmdecay(s)` / `.fmsustain(0..1)` / `.fmrelease(s)`：控制 FM 調變強度的包絡線（讓起音明亮、尾音變溫暖）

```js
// FM 電鋼琴 / 鐘聲質感
note("c4 eb4 g4 bb4")
  .s("sine")
  .fm(3)
  .fmh(2)
  .fmdecay(0.3)
  .fmsustain(0.1)
  .decay(0.8)
  .room(0.4)
```

---

## 4. 波表合成（Wavetables）與 GM Soundfonts

### Wavetables（`wt_` 前綴）
Strudel 內建超過 1,000 個 AKWF 單週期波表，以 `wt_` 開頭即可像合成器一樣演奏，例如：
* `wt_dbass`、`wt_piano`、`wt_flute`、`wt_organ`、`wt_vgame`、`wt_digital` 等。
* 可用 `.n("0 1 2 3")` 切換同一類別的不同波表波形。

```js
note("<c2 eb2 f2 g2>*4").s("wt_dbass").lpf(700)
```

### General MIDI Soundfonts（`gm_` 前綴）
內建完整的 General MIDI 樂器音色，非常適合寫真實樂器編制、Jazz、Lo-Fi、遊戲配樂：
* 鍵盤：`gm_piano`、`gm_electric_piano_1`、`gm_electric_piano_2`、`gm_clavinet`、`gm_drawbar_organ`
* 貝斯與吉他：`gm_acoustic_bass`、`gm_electric_bass_finger`、`gm_slap_bass_1`、`gm_electric_guitar_clean`、`gm_acoustic_guitar_nylon`
* 弦樂與管樂：`gm_string_ensemble_1`、`gm_synth_strings_1`、`gm_cello`、`gm_flute`、`gm_trumpet`、`gm_alto_sax`
* 合成音色：`gm_pad_warm`、`gm_pad_polysynth`、`gm_lead_1_square`、`gm_kalimba`、`gm_marimba`、`gm_vibraphone`

```js
chord("<Dm9 G13 Cmaj9 A7alt>")
  .voicing()
  .s("gm_electric_piano_1")
  .room(0.5)
```

---

## 5. 載入外部取樣與切片操作（Sampling & Slicing）

### 載入取樣包
```js
// 載入 TidalCycles 經典 Dirt Samples
samples('github:tidalcycles/dirt-samples')

// 或以 JSON 對應表載入自訂 URL 取樣
samples({
  kick: 'https://example.com/kick.wav',
  vocal: ['https://example.com/v1.wav', 'https://example.com/v2.wav']
})
```

### 取樣播放與時間控制
| 函式 | 作用 | 範例 |
| :--- | :--- | :--- |
| `.begin(0..1)` / `.end(0..1)` | 指定取樣播放起點與終點 | `s("break").begin(0.25).end(0.75)` |
| `.speed(n)` | 改變播放速度與音高；**負數為倒播** | `s("bd*4").speed("1 1.5 2 -1")` |
| `.loopAt(cycles)` | 拉伸/壓縮取樣速度使其剛好佔滿 N 個 cycle | `s("breaks165").loopAt(2)` |
| `.fit()` | 自動調整取樣長度以貼合該事件步長 | `s("breaks165").fit()` |
| `.cut(groupId)` | 同一群組新音觸發時立刻切斷前音（防重疊） | `s("hh*3 oh").cut(1)` |
| `.clip(factor)` / `.legato(factor)` | 依事件時長倍率裁切音長（`0.5` 斷奏、`1` 滿拍） | `note("c3 e3 g3").s("piano").clip(0.5)` |

### 進階切片（Breakbeat / Jungle / Granular）
* **`.slice(numSlices, indexPattern)`**：把取樣均切成 `numSlices` 片，依 `indexPattern` 重新排列播放順序（保持原音高/速度）。
  ```js
  s("breaks165").slice(8, "0 1 [2 3] 4 5 [6 7]*2 4 2")
  ```
* **`.splice(numSlices, indexPattern)`**：與 `slice` 相同，但會**自動調整每片播放速度**來貼合該步時長（做 Jungle / DnB 鼓切必備）。
  ```js
  s("breaks165").splice(8, "0 1 2 [3 3] 4 5 6 [7 6]")
  ```
* **`.chop(n)`**：把單一事件切成 `n` 個連續微粒依序播放（適合顆粒感與倒播重排）。
  ```js
  s("rhodes").chop(8).rev().loopAt(2)
  ```
* **`.striate(n)`**：將取樣切成 `n` 段並跨循環交錯漸進播放，產生迷幻時間拉伸質感。
  ```js
  s("numbers:0").striate(8).slow(2)
  ```
