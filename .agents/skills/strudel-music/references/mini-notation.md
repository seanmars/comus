# Mini-Notation 完整語法與節奏數學

**Mini-Notation** 是寫在引號字串內的精簡樂譜語言（承襲自 TidalCycles）。在 Strudel 中，凡是接受 Pattern 的函式（如 `s()`、`note()`、`n()`、`chord()`、`lpf()`、`gain()` 等）幾乎都能直接寫入 Mini-Notation 字串。

---

## 1. 時間模型：Cycle（循環）

* 一個 Mini-Notation 字串代表 **1 個 Cycle**。
* 最外層以**空白**分隔的項目，平分該 Cycle 的時間長度：
  * `"a"` → 佔 `1` 個 cycle
  * `"a b"` → 各佔 `1/2` cycle
  * `"a b c"` → 各佔 `1/3` cycle（天然三連音）
  * `"a b c d"` → 各佔 `1/4` cycle（4/4 拍的四分音符）

---

## 2. 全部核心符號與等價 JS 函式

| 符號 | 名稱 | 作用說明 | 範例 | 等價 JS 概念 |
| :--- | :--- | :--- | :--- | :--- |
| `a b c` | 序列（Sequence） | 在同一 cycle 內平均依序播放 | `s("bd sd hh cp")` | `seq("bd", "sd", "hh", "cp")` |
| `~` | 休止符（Rest） | 佔一個步驟但不發聲 | `s("bd ~ sd ~")` | `silence` |
| `[a b]` | 子群組（Sub-sequence） | 將括號內所有項目壓縮進**單一步驟** | `s("bd [hh hh] sd [cp hh]")` | 巢狀 `seq()` |
| `<a b c>` | 輪替（Alternation） | 每個 cycle 輪流播放其中 1 個 | `note("<c3 f3 g3>")` | `cat("c3", "f3", "g3")` |
| `a, b` | 疊加（Stack / Polyrhythm） | 多組序列同時播放並對齊同個 cycle | `s("bd*4, [~ sd]*2")` | `stack(...)` |
| `{a b c, x y}` | 多節拍（Polymeter） | 兩軌以**相同單步時長**同步前進，步數不同會錯位循環 | `note("{c e g, c2 g2}")` | `polymeter(...)` |
| `{a b c}%4` | 指定步數 Polymeter | 強制以每 cycle 4 步的速度推進 3 步序列 | `note("{c e g}%4")` | 錯拍旋律動機 |
| `*N` | 加速重複（Speed up） | 在原本步驟內重複並加快 N 倍（可用小數） | `s("bd hh*4")` | `.fast(N)` |
| `/N` | 放慢（Slow down） | 將項目拉長跨越 N 個 cycle | `note("[c d e f]/2")` | `.slow(N)` |
| `!N` | 複製步驟（Replicate） | 複製為 N 個獨立步驟（會改變總步數分母） | `note("c2 g2!2 d2")` | 等同 `"c2 g2 g2 d2"` |
| `@N` | 延長權重（Elongate） | 該步驟佔 N 份時長（不重新觸發） | `note("c3@3 e3")` | c3 佔 3/4、e3 佔 1/4 |
| `_` | 延續（Hold / Tie） | 將前一個音符往後延伸 1 步（不重觸發） | `note("c3 _ _ e3")` | 同 `c3@3 e3` |
| `(k,n)` / `(k,n,r)` | 歐幾里得節奏（Euclidean） | 將 `k` 次打擊盡量均分在 `n` 步中，`r` 為旋轉偏移 | `s("bd(3,8) hh(5,16,2)")` | `.euclid(k, n, r)` |
| `?` / `?p` | 機率省略（Degrade） | 每次觸發隨機靜音（預設 50%，`?0.2` 為 20% 省略） | `s("hh?*8")`, `s("sd?0.3")` | `.degradeBy(p)` |
| `[a\|b\|c]` | 隨機擇一（Random choice） | 每次輪到該步驟時從選項中隨機挑一個 | `s("bd [sd\|cp\|rim]")` | `choose(...)` |
| `.` | 節拍群組分隔（Feet） | 將點號兩側各自視為一個子群組 | `s("bd sd . hh hh hh")` | 等同 `"[bd sd] [hh hh hh]"` |
| `:N` | 取樣編號（Sample index） | 指定同名音色庫中的第 N 個取樣（從 0 開始） | `s("bd:2 sd:1 hh:0")` | `.n(...)` |

---

## 3. 容易混淆的符號對比

### `*N` vs `!N` vs `@N`
這三個修飾符最常被搞混，假設前面都有一個 `a`：
* `"a b*2"` → 總共 2 大步：`a` 佔 `1/2`，`b` 連續打兩下各佔 `1/4`（總共 3 個事件，節奏變快）。
* `"a b!2"` → 展開成 `"a b b"`，總共 3 等分：`a`、`b`、`b` 各佔 `1/3`（每拍等長）。
* `"a b@2"` → 總共 3 份時長：`a` 佔 `1/3`，`b` 持續 `2/3`（只觸發 1 次，拉長時值）。

### `[a, b]`（Polyrhythm）vs `{a, b}`（Polymeter）
* **Polyrhythm `s("bd*3, hh*4")`**（同週期不同切分）：3 下大鼓與 4 下鈸都塞在**同一個 cycle** 內，每個 cycle 結尾都會重新對齊（3 對 4 複節奏）。
* **Polymeter `note("{c4 d4 e4, c2 g2}")`**（同步長不同週期）：第一層長度 3 步、第二層長度 2 步，兩層每步速度一樣，因此會逐 cycle 錯位，直到最小公倍數（6 步）才重新對齊，非常適合 Minimal Techno、Steve Reich 風格或漸進式琶音。

---

## 4. 實用歐幾里得節奏公式（Euclidean Rhythms）

歐幾里得演算法 `(pulses, steps, rotation)` 能一行產生世界各地的經典律動：

* `(3, 8)`：古巴 Tresillo / Reggaeton / Dancehall 核心律動（`x ~ ~ x ~ ~ x ~`）
* `(5, 8)`：古巴 Cinquillo 切分律動
* `(5, 16)`：Bossa Nova / Afro-Cuban 切分感
* `(7, 16)`：西非鼓樂 / Samba 律動
* `(3, 8, 1)` 或 `(5, 16, 2)`：加上旋轉偏移，瞬間把強拍推成切分反拍

```js
// 歐幾里得節奏組合範例
stack(
  s("bd(3,8)"),
  s("sd(2,8,2)"),
  s("hh(11,16)").gain(0.4),
  s("rim(5,16,1)").gain(0.6)
).bank("RolandTR808")
```

---

## 5. 反引號與變數插值（JS 整合技巧）

因為 Strudel 是 JavaScript，Mini-Notation 字串可以直接用樣板字面值（template literals）或變數組合，保持程式碼整潔：

```js
const kick = "bd ~ ~ bd ~ ~ bd ~"
const snare = "~ ~ sd ~ ~ ~ sd ~"
s(`${kick}, ${snare}`).bank("RolandTR909")
```
