# Pattern 變形、條件觸發與連續訊號

Strudel 最迷人的地方在於**演算法變形（Algorithmic Transformations）**——只需寫 1 小節素材，套用幾個高階函式就能自動演化出數分鐘不重複的樂段。

---

## 1. 時間與結構變形（Time Modifiers）

| 函式 | 說明 | 範例 |
| :--- | :--- | :--- |
| `.fast(n)` / `.slow(n)` | 加速或放慢 n 倍（n 也可寫成 Pattern） | `s("bd hh sd hh").fast("<1 1 1 2>")` |
| `.rev()` | 將每個 cycle 內的事件順序完全反轉 | `note("c3 d3 e3 g3").rev()` |
| `.palindrome()` | 偶數 cycle 正常播、奇數 cycle 倒播 | `note("c3 d3 e3 g3").palindrome()` |
| `.early(c)` / `.late(c)` | 整體提前或延後 `c` 個 cycle（細微人味或錯拍） | `s("sd").late(0.015)` |
| `.swing(n)` | 每 cycle 切 `n` 份，套用標準 1/3 搖擺感 | `s("hh*8").swing(4)` |
| `.swingBy(x, n)` | 自訂搖擺程度 `x`（0=直拍，1/3=三連音搖擺） | `s("hh*16").swingBy(1/4, 8)` |
| `.ply(n)` | 將每個獨立事件重複打擊 n 次（碎鼓／Roll 神器） | `s("bd sd").ply("<1 1 2 4>")` |
| `.iter(n)` | 把 cycle 分成 n 份，每個 cycle 起點往後移 1 份 | `n("0 1 2 3").scale("A:minor").iter(4)` |
| `.ribbon(offset, cycles)`（簡寫 `.rib`） | 擷取演算法時間軸上的某一段（從 `offset` 起長 `cycles`）鎖定成固定 Loop | `n(irand(8)).scale("C:minor").rib(12, 2)` |
| `.hurry(n)` | 同時 `.fast(n)` 並將取樣 `.speed(n)` 一起加快變高音 | `s("bd sd hh cp").every(4, x => x.hurry(2))` |

> **小技巧（用 `.rib()` 鎖住好聽的亂數旋律）**：當你用 `irand()` 或 `choose()` 聽到一段超好聽的隨機樂句時，加上 `.rib(某個數字, 2)` 就能把那個隨機種子對應的 2 個 cycle 固定成可重複的 Riff！

---

## 2. 條件觸發與機率（Conditional & Probabilistic）

| 函式 | 說明 | 範例 |
| :--- | :--- | :--- |
| `.every(n, fn)` | 每第 n 個 cycle 套用一次變形（過門 Fill 必備） | `s("bd sd hh cp").every(4, x => x.fast(2))` |
| `.firstOf(n, fn)` / `.lastOf(n, fn)` | 每 n 個 cycle 的第一個／最後一個套用變形 | `.lastOf(4, x => x.rev())` |
| `.when(boolPat, fn)` | 當布林 Pattern 為真（`1`）時套用變形 | `.when("<0 0 0 1>", x => x.add(12))` |
| `.chunk(n, fn)` | 把 cycle 切 n 塊，每 cycle 輪流只對其中 1 塊套用 `fn` | `n("0 1 2 3").chunk(4, x => x.add(7)).scale("A:minor")` |
| `.sometimes(fn)` | 每個事件約 50% 機率套用 `fn` | `.sometimes(x => x.add(12))` |
| `.sometimesBy(p, fn)` | 自訂機率 `p`（`0`–`1`）套用 `fn` | `.sometimesBy(0.2, x => x.ply(2))` |
| `.often(fn)` / `.rarely(fn)` | 75% 機率 / 25% 機率套用 `fn` | `.rarely(x => x.speed(-1))` |
| `.almostAlways(fn)` / `.almostNever(fn)` | 90% 機率 / 10% 機率套用 `fn` | `.almostNever(x => x.crush(4))` |
| `.degrade()` / `.degradeBy(p)` | 隨機丟棄 50% 或 `p` 比例的事件（製造呼吸感） | `s("hh*16").degradeBy(0.35)` |

---

## 3. 疊層、立體聲與節奏遮罩（Layering & Masks）

* **`.superimpose(fn)`**：保留原軌，同時疊加一層經過 `fn` 處理的版本（例如原音 + 高八度或五度）。
  ```js
  note("c3 eb3 g3 bb3").s("sawtooth").superimpose(x => x.add(7).gain(0.5))
  ```
* **`.layer(fn1, fn2, ...)`**：不保留原軌，將原 Pattern 分別送進多個函式並同時疊加輸出（常用於同一和弦拆出多軌）。
  ```js
  note("c3 eb3 g3").layer(
    x => x.s("sawtooth").lpf(800),
    x => x.add(12).s("triangle").delay(0.3).gain(0.4)
  )
  ```
* **`.off(time, fn)`**：把經過 `fn` 處理的副本延遲 `time` 個 cycle 疊加在原軌上（製作旋律卡農、和聲回聲）。
  ```js
  n("0 2 4 6").off(1/8, x => x.add(2)).scale("C4:major").s("piano")
  ```
* **`.jux(fn)` / `.juxBy(width, fn)`**：左聲道播原版、右聲道播 `fn` 變形版，立刻創造超寬立體聲（`width` 控制寬度 `0..1`）。
  ```js
  note("c4 eb4 g4 bb4").s("gm_marimba").jux(rev)
  ```
* **`.struct(pat)`**：把一個節奏骨架（`x` / `1` 代表觸發，`~` / `0` 代表休止）強制套用到音高或和弦上。
  ```js
  chord("<Cm7 Fm7>").voicing().struct("x ~ x ~ ~ x ~ x").s("gm_electric_piano_1")
  ```
* **`.mask(boolPat)`**：像靜音閘門一樣，依據 `1`/`0` Pattern 決定哪些時段放行或靜音（不重新觸發，只遮罩）。
  ```js
  s("hh*16").mask("<1 1 1 0>/2")
  ```
* **`.euclid(k, n, r)`**：歐幾里得節奏的 JS 函式版（與 Mini-Notation `(k,n,r)` 等效）。

---

## 4. 連續訊號（Signals / LFO）與隨機選擇

連續訊號是沒有固定步數的平滑波形（預設輸出 `0` 到 `1`；加後綴 `2` 如 `sine2` 則為 `-1` 到 `1`），適合做濾波掃描、聲像自動擺盪、緩慢呼吸音量：

### 常用訊號源
* `sine` / `cosine`：平滑正弦／餘弦波
* `tri`：三角波（線性上下）
* `saw`：鋸齒波（單向漸升後歸零）
* `square`：方波（高低切換）
* `perlin`：柏林噪聲（**最推薦用於自然漂移感**，不會像純隨機那麼跳躍）
* `rand`：`0` 到 `1` 的連續均勻隨機數
* `irand(n)`：`0` 到 `n-1` 的隨機整數（極適合配 `.scale()` 生成隨機音符）

### 訊號縮放與取樣
* **`.range(min, max)`**：線性映射到 `[min, max]`（適合 `pan`、`gain`、`room`、`n`）。
* **`.rangex(min, max)`**：指數映射到 `[min, max]`（**適合濾波頻率 `lpf`/`hpf`**，聽起來更均勻自然）。
* **`.segment(n)`**：把連續訊號每 cycle 離散取樣 `n` 次，才能直接當作事件來源（例如驅動 `n()`）。
* **`.slow(n)`**：放慢 LFO 週期（例如 `sine.slow(8)` = 每 8 個 cycle 完整掃一次）。

```js
// 連續訊號綜合應用：柏林噪聲開合濾波 + 正弦波左右擺盪 + 隨機整數旋律
n(irand(8).segment(8))
  .scale("D4:dorian")
  .s("sawtooth")
  .lpf(perlin.slow(4).rangex(300, 3500))
  .pan(sine.slow(3).range(0.2, 0.8))
  .degradeBy(0.2)
  .room(0.5)
```

### 離散隨機選擇
* **`choose(a, b, c, ...)`**：均等機率隨機挑一個值。
  ```js
  s("bd*4").speed(choose(1, 1.25, 1.5, 0.75))
  ```
* **`wchoose([val1, weight1], [val2, weight2], ...)`**：加權隨機選擇，控制出現頻率。
  ```js
  s(wchoose(["bd", 8], ["sd", 2], ["cp", 1])).fast(8)
  ```
