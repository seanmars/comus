# 效果器、濾波器、包絡與混音路由

Strudel 的每個聲音事件都會經過一套清晰的 WebAudio 訊號鏈，理解順序能讓音色設計與混音精準很多。

---

## 1. 內部訊號流（Signal Flow）

```text
聲音來源 (Synth / Sample / FM / Wavetable)
  ↓
音量包絡 (ADSR: attack / decay / sustain / release)
  ↓
濾波器群 (LPF → HPF → BPF → Vowel) + 濾波包絡 (lpenv / hpenv / bpenv)
  ↓
串聯效果器 (Distort / Shape / Crush / Coarse / Phaser / Chorus / Tremolo)
  ↓
聲像與音量 (Pan / Gain / Velocity / Postgain)
  ↓
Orbit 總線路由 ──┬── Dry 乾聲輸出（可套用 duckorbit Sidechain）
                 └── Send 發送效果（Delay / Reverb）
```

---

## 2. 音量包絡與音高包絡（Envelopes）

### 音量 ADSR
* `.attack(s)`（簡寫 `.att`）：起音時間（秒）。`0.005` 俐落打擊；`0.3`–`1.5` 柔和 Pad。
* `.decay(s)`（簡寫 `.dec`）：衰減到延音電平的時間（秒）。
* `.sustain(0..1)`（簡寫 `.sus`）：按住期間維持的音量比例。`0` 適合 Pluck／打擊；`0.6`–`1` 適合 Pad／長音。
* `.release(s)`（簡寫 `.rel`）：音符結束後的淡出尾音（秒）。
* 合併簡寫：`.adsr("a:d:s:r")`，例如 `.adsr(".01:.2:.5:.3")`。

### 音高包絡（Pitch Envelope）
* `.penv(semitones)`：起音瞬間的音高偏移量（半音）。
* `.pattack(s)` / `.pdecay(s)` / `.prelease(s)`：音高回歸原音高的速度。
* **典型用途**：合成 808/909 電子大鼓（高音快速往下掉到低音）或雷射音效。
  ```js
  note("c1*4").s("sine").penv(24).pdecay(0.06).decay(0.35).sustain(0)
  ```

---

## 3. 濾波器與濾波包絡（Filters & Acid Sound）

### 四大濾波器
* **低通濾波（LPF）**：`.lpf(freq)`（別名 `.cutoff()`）切掉高頻；`.lpq(q)` 調整截止點共振（Resonance，建議 `1`–`15`，太高會自激尖叫）。
* **高通濾波（HPF）**：`.hpf(freq)` 切掉低頻（混音清理必備）；`.hpq(q)` 共振。
* **帶通濾波（BPF）**：`.bpf(freq)`（別名 `.bandf()`）只保留中心頻率附近；`.bpq(q)` 頻寬共振。
* **母音濾波（Vowel）**：`.vowel("a e i o u")` 模擬人聲共振峰，讓合成器或噪聲像在「說話」。

### 濾波包絡（Filter Envelope）
用來做出「撥弦感（Pluck）」與經典 **TB-303 Acid Bass** 的關鍵：
* `.lpenv(depth)`（別名 `.lpe`）：包絡推開截止頻率的幅度（以八度／深度計，可為負數反向掃描）。
* `.lpa(s)` / `.lpd(s)` / `.lps(0..1)` / `.lpr(s)`：濾波器的 Attack / Decay / Sustain / Release。
* 同理亦有高通與帶通版本：`hpenv`/`hpa`/`hpd`、`bpenv`/`bpa`/`bpd`。

```js
// 經典 303 Acid Bassline
note("c2 c3 eb2 g2 c2 bb1 g2 f2")
  .s("sawtooth")
  .lpf(250)
  .lpq(10)
  .lpenv(4)
  .lpd(0.15)
  .lps(0)
  .distort(1.2)
```

---

## 4. 失真、Lo-Fi、調變與空間效果

### 失真與復古劣化
* `.distort(amount)`：過載失真（通常 `0.5`–`4`，過高會變重金屬方波牆，建議搭 `.postgain()` 控制音量）。
* `.shape(0..1)`：波形塑形飽和（Waveshaping），適合給鼓組或 Bass 加溫暖厚度。
* `.crush(bits)`：位元壓縮（Bitcrusher，如 `.crush(4)`–`.crush(8)` 做出復古電玩顆粒感）。
* `.coarse(factor)`：降低取樣率（Sample Rate Reduction，整數如 `4`、`8`、`16`）。

### 調變效果（Modulation）
* `.chorus(depth)`：合唱增厚效果，適合電鋼琴、Pad、吉他。
* `.phaser(rate)` / `.phaserdepth(0..1)`：相位掃描，營造迷幻太空感。
* `.tremolo(rate)` / `.tremolodepth(0..1)`：音量週期性抖動（如復古電吉他／Rhodes）。

### 空間效果（Delay & Reverb）
* **延遲（Delay）**：
  * `.delay(0..1)`：發送量（乾濕混合比）。
  * `.delaytime(s)`（別名 `.dt`）：延遲時間（秒）；對齊節拍可用分數搭配目前週期，例如 `1/8` 或 `0.375`。
  * `.delayfeedback(0..0.95)`（別名 `.dfb`）：回饋量。**切記小於 `1`，否則音量失控。**
* **殘響（Reverb）**：
  * `.room(0..1)`：殘響發送量。
  * `.roomsize(0..10)`（別名 `.size()` / `.sz()`）：空間大小（大教堂可用 `6`–`9`，小房間用 `1`–`3`）。

---

## 5. Orbits、Sidechain 閃避與混音實戰

### Orbit 分軌管理
預設所有聲音共用 `orbit(1)` 的共用殘響與延遲總線。將不同樂器分配到不同 `.orbit(n)`，可以：
1. 讓鼓組的短殘響與 Pad 的大殘響互不干擾。
2. 搭配 `duckorbit` 精準製作 **Sidechain 壓縮（抽吸感）**。

### Sidechain Ducking（EDM / House / Lo-Fi 必備）
在「觸發源」（例如大鼓）上指定要壓低哪個 orbit：
* `.duckorbit(targetOrbit)`：當此軌發聲時，自動壓低 `targetOrbit` 的音量。
* `.duckdepth(0..1)`：壓低幅度（`0.8` 抽吸感強，`0.4` 溫和讓位）。
* `.duckattack(s)`：壓低後恢復回原音量的時間（秒，如 `0.2`）。

```js
// 大鼓觸發時，自動壓低 orbit 2 的 Pad 與 Bass
$: s("bd*4").bank("RolandTR909").duckorbit(2).duckdepth(0.75).duckattack(0.2)

$: chord("<Cm9 Abmaj7 Fm9 G7>").voicing()
  .s("supersaw")
  .lpf(1200)
  .room(0.6)
  .gain(0.45)
  .orbit(2)
```

### 混音防破音與清晰度檢查表
* **音量分配（Gain Staging）**：Kick `0.8`、Snare `0.7`、Hi-Hat `0.3–0.45`、Bass `0.65`、Chords/Pad `0.35–0.5`、Lead `0.45–0.6`。
* **頻段讓位**：除了 Kick 與 Bass 外，其他軌道加上 `.hpf(180)`～`.hpf(350)` 消除低頻渾濁；極高頻過刺時加 `.lpf(8000)`～`.lpf(12000)`。
* **立體聲寬度**：Kick、Snare、Sub Bass 置中（`.pan(0.5)`）；Hi-Hat、Percussion、Arp、Pad 往左右分散（如 `.pan(0.3)` / `.pan(0.7)` 或 `.pan(sine.slow(4).range(0.2, 0.8))`）。
