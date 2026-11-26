// ============================================================================
// FIVE AFTER MIDNIGHT (168 BPM · 5/4 Time) — Cool Jazz in the Spirit of Take Five
// Quartet: Alto Saxophone, 3+2 Piano Vamp, Upright Bass & 5/4 Swinging Jazz Drums
// Key: D Minor (Vamp: Dm9 -> Am7) | Structure: 64 bars (8 × 8-bar 5/4 Form)
// ============================================================================

setcpm(168 / 5)

// ----------------------------------------------------------------------------
// 1. THE ICONIC 3 + 2 PIANO VAMP & BRIDGE COMPING (gm_piano)
// ----------------------------------------------------------------------------

// Hypnotic 5/4 (3 + 2) Cool Jazz Vamp: Dm9 (Beats 1-3) -> Am7 (Beats 4-5)
// 10 eighth-note slots: Beat 1 (0), &-of-2 (3), Beat 4 (6), Beat 5 (8)
const pianoVamp = chord("Dm9@3 Am7@2")
  .dict("ireal")
  .voicing()
  .anchor("f4")
  .struct("x ~ ~ x ~ ~ x ~ x ~")
  .swingBy(0.3, 5)
  .s("gm_piano")
  .lpf(3400).hpf(200)
  .gain("0.58 0.44 0.54 0.48")
  .pan(0.42)
  .room(0.42).roomsize(3.5)
  .orbit(2)

// Richer Brubeck-style Bridge Chords (8 bars in 5/4)
const bridgeChords = "<Bbmaj7 Gm7 Am7 Dm7 Gm7 C13 Fmaj7 A7b9>"

const pianoBridge = chord(bridgeChords)
  .dict("ireal")
  .voicing()
  .anchor("g4")
  .struct("<[x ~ ~ x ~ ~ x ~ ~ ~] [x ~ ~ ~ ~ ~ x ~ x ~]>")
  .swingBy(0.3, 5)
  .s("gm_piano")
  .lpf(3600).hpf(200)
  .gain("0.58 0.46 0.54 0.44")
  .pan(0.42)
  .room(0.45).roomsize(3.8)
  .orbit(2)

// Rhythmic Brubeck-inspired Piano Solo (polyrhythmic accents over the 5/4 vamp)
const pianoSolo = n(`<
  [0 ~ 2 4 ~ 7 ~ 5 4 ~]
  [2 ~ 4 5 ~ 4 ~ 2 0 ~]
  [~ 4 5 7 ~ 9 7 5 4 2]
  [4 ~ 2 ~ 0 ~ ~ ~ ~ ~]
  [7 ~ 9 10 ~ 9 ~ 7 5 ~]
  [4 ~ 5 7 ~ 5 ~ 4 2 ~]
  [0 2 4 5 7 ~ 5 4 2 0]
  [2 ~ ~ 4 ~ ~ 0 ~ ~ ~]
>`)
  .scale("D4:minor")
  .swingBy(0.3, 5)
  .s("gm_piano")
  .lpf(4600).hpf(220)
  .gain("0.68 0.54 0.64 0.52 0.62")
  .pan(0.46)
  .room(0.44).roomsize(3.6)
  .orbit(2)

// ----------------------------------------------------------------------------
// 2. SILKY ALTO SAXOPHONE (Paul Desmond Cool Jazz Phrasing)
// ----------------------------------------------------------------------------

// Main Theme A (8 bars in 5/4 — smoky minor-pentatonic leap + syncopated sigh)
const saxHeadA = n(`<
  [~ ~ ~ ~ ~ ~ ~ 0 2 3]
  [4 ~ 7 ~ 6 4 2 ~ 0 ~]
  [2 ~ 4 ~ 2 0 -1 ~ ~ ~]
  [~ ~ ~ ~ ~ ~ ~ 0 2 4]
  [7 ~ 9 ~ 7 6 4 ~ 2 ~]
  [4 ~ 2 ~ 0 -1 0 ~ ~ ~]
  [~ 2 4 6 7 ~ 6 4 2 ~]
  [0 ~ ~ ~ ~ ~ ~ ~ ~ ~]
>`)
  .scale("D4:dorian")
  .swingBy(0.3, 5)
  .late(0.008)
  .s("gm_alto_sax")
  .attack(0.025).decay(0.25).sustain(0.72).release(0.22)
  .lpf(3300).hpf(260)
  .gain("0.68 0.62 0.66 0.58 0.64")
  .pan(0.58)
  .room(0.48).roomsize(4.2)
  .orbit(3)

// Bridge Theme B (8 bars — lyrical soaring melody over changing harmony)
const saxBridgeB = n(`<
  [5 ~ ~ 7 ~ 9 ~ 7 5 ~]
  [4 ~ ~ 5 ~ 4 ~ 2 ~ ~]
  [4 ~ ~ 6 ~ 7 ~ 6 4 ~]
  [2 ~ ~ 4 ~ 2 ~ 0 ~ ~]
  [3 ~ ~ 5 ~ 7 ~ 9 7 ~]
  [6 ~ ~ 4 ~ 5 ~ 4 2 ~]
  [4 ~ 5 7 ~ 9 ~ 7 5 ~]
  [4 ~ ~ ~ ~ ~ ~ 0 2 3]
>`)
  .scale("D4:minor")
  .swingBy(0.3, 5)
  .late(0.008)
  .s("gm_alto_sax")
  .attack(0.03).decay(0.28).sustain(0.75).release(0.24)
  .lpf(3500).hpf(260)
  .gain("0.7 0.64 0.68 0.6 0.65")
  .pan(0.58)
  .room(0.5).roomsize(4.4)
  .orbit(3)

// Cool Jazz Alto Sax Solo (8 bars — airy, relaxed, conversational 5/4 phrasing)
const saxSolo = n(`<
  [~ 4 6 7 ~ 9 7 6 4 ~]
  [2 ~ 4 ~ 0 ~ ~ 2 4 ~]
  [7 ~ 6 4 2 0 2 ~ 4 ~]
  [6 ~ 4 ~ ~ ~ ~ ~ ~ ~]
  [~ 7 9 11 ~ 9 7 6 4 2]
  [4 ~ 6 7 ~ 6 ~ 4 2 0]
  [2 ~ 4 6 7 ~ 4 ~ 2 ~]
  [0 ~ ~ ~ ~ ~ ~ ~ ~ ~]
>`)
  .scale("D4:dorian")
  .swingBy(0.3, 5)
  .late(0.01)
  .s("gm_alto_sax")
  .attack(0.02).decay(0.22).sustain(0.68).release(0.2)
  .lpf(3500).hpf(260)
  .gain("0.7 0.58 0.66 0.6 0.64")
  .pan(0.58)
  .room(0.48).roomsize(4.2)
  .orbit(3)

// ----------------------------------------------------------------------------
// 3. UPRIGHT DOUBLE BASS (Hypnotic 5/4 Ostinato & Bridge Walk)
// ----------------------------------------------------------------------------

// 5/4 Vamp Bass: Root (1), Root (&-of-2), 5th (&-of-3), 2nd/5th (4), 5th (5)
const bassVamp = note("d2 ~ ~ d2 ~ a1 e2 ~ a1 ~")
  .swingBy(0.3, 5)
  .s("gm_acoustic_bass")
  .lpf(920)
  .gain("0.76 0.64 0.58 0.7 0.66")
  .pan(0.5)
  .room(0.18)
  .orbit(2)

// Walking 5/4 Bass for Bridge B (5 quarter notes per bar)
const bassBridge = note(`<
  [bb1 d2 f2 a2 ab2]
  [g1 bb1 d2 f2 e2]
  [a1 c2 e2 g2 f#2]
  [d2 f2 a2 c2 b1]
  [g1 bb1 d2 f2 e2]
  [c2 e2 g2 bb2 a2]
  [f1 a1 c2 e2 eb2]
  [a1 c#2 e2 g2 e2]
>`)
  .s("gm_acoustic_bass")
  .lpf(950)
  .gain("0.76 0.66 0.7 0.66 0.64")
  .pan(0.5)
  .room(0.18)
  .orbit(2)

// ----------------------------------------------------------------------------
// 4. 5/4 COOL JAZZ DRUMS (Joe Morello Groove + Dedicated 5/4 Drum Solo!)
// ----------------------------------------------------------------------------

// Classic 5/4 Ride + 2/4 Hi-Hat Chick + Snare Accents + Warm Kick
// Ride: 1, 2-a-3, 4-a-5  ("rd ~ rd rd rd ~ rd rd rd ~")
const drums54 = stack(
  s("rd ~ rd rd rd ~ rd rd rd ~")
    .bank("RolandTR707")
    .swingBy(0.3, 5)
    .hpf(3200).lpf(10800)
    .gain("0.46 0.38 0.25 0.44 0.38 0.25 0.4")
    .pan(0.66),

  // Hi-hat pedal chick on beats 2 & 4
  s("~ ~ hh ~ ~ ~ hh ~ ~ ~")
    .bank("RolandTR707").cut(1)
    .hpf(4200).lpf(9500)
    .gain("0.34 0.36")
    .pan(0.34),

  // Crisp cool-jazz snare on beats 2 & 4 + light rimshot pickup
  s("~ ~ sd ~ ~ ~ sd ~ [~ rim?0.45] ~")
    .bank("RolandTR707")
    .swingBy(0.3, 5)
    .lpf(4200)
    .gain("0.42 0.46 0.28")
    .room(0.24)
    .pan(0.46),

  // Subtle feathered bass drum on beat 1 and light beat 4
  s("bd ~ ~ ~ ~ ~ [bd?0.55] ~ ~ ~")
    .bank("RolandTR707")
    .lpf(450)
    .gain("0.52 0.34")
    .pan(0.5)
).orbit(1)

// Joe Morello-Style 8-Bar 5/4 Drum Solo (Toms, Snare Rolls, Rimshots & Ride!)
const drumSolo54 = stack(
  // Keep steady 5/4 ride & 2/4 hi-hat pulse underneath
  s("rd ~ rd rd rd ~ rd rd rd ~")
    .bank("RolandTR707")
    .swingBy(0.3, 5)
    .hpf(3400).lpf(10500)
    .gain("0.4 0.32 0.22 0.38 0.32 0.22 0.34")
    .pan(0.66),

  s("~ ~ hh ~ ~ ~ hh ~ ~ ~")
    .bank("RolandTR707").cut(1)
    .hpf(4200).gain("0.35 0.38").pan(0.34),

  // Expressive 5/4 snare & tom solo phrases across 8 bars
  s(`<
    [sd ~ ~ sd rim ~ sd ~ ht ~]
    [mt ~ lt ~ sd ~ bd ~ sd rim]
    [sd sd ~ ht mt ~ lt ~ sd ~]
    [rim ~ sd ~ [sd sd] ~ ht mt lt bd]
    [ht ~ mt ~ lt ~ sd ~ [sd sd] ~]
    [sd ~ bd sd ht ~ mt lt sd ~]
    [[sd sd] ht mt lt bd ~ sd ~ rim ~]
    [sd ~ ht ~ mt ~ lt ~ [sd sd] bd]
  >`)
    .bank("RolandTR707")
    .swingBy(0.3, 5)
    .lpf(5500)
    .gain("0.62 0.48 0.56 0.46 0.58")
    .room(0.3)
    .pan(0.48),

  s("bd ~ ~ ~ bd ~ ~ ~ bd ~")
    .bank("RolandTR707")
    .lpf(480)
    .gain("0.56 0.42 0.48")
    .pan(0.5)
).orbit(1)

// Subtle warm café vinyl air
const coolVinyl = s("crackle*2").hpf(2000).lpf(5500).gain(0.028).orbit(3)

// ----------------------------------------------------------------------------
// 5. FULL 64-BAR ARRANGEMENT (8 × 8-Bar Take Five Cool Jazz Form)
// ----------------------------------------------------------------------------

const intro      = stack(drums54, pianoVamp.mask("<0 0 0 0 1 1 1 1>"), bassVamp.mask("<0 0 0 0 1 1 1 1>"), coolVinyl)
const headA1     = stack(drums54, bassVamp, pianoVamp, saxHeadA, coolVinyl)
const bridgeB    = stack(drums54, bassBridge, pianoBridge, saxBridgeB, coolVinyl)
const headA2     = stack(drums54, bassVamp, pianoVamp, saxHeadA, coolVinyl)
const soloSax    = stack(drums54, bassVamp, pianoVamp.gain("0.48 0.36 0.44 0.38"), saxSolo, coolVinyl)
const soloPiano  = stack(drums54, bassVamp, pianoVamp.gain("0.38 0.3 0.36 0.32"), pianoSolo, coolVinyl)
const soloDrums  = stack(drumSolo54, pianoVamp.mask("<0 0 0 0 1 1 1 1>").gain("0.34 0.26 0.32 0.28"), coolVinyl)
const finale     = stack(drums54, bassVamp, pianoVamp, saxHeadA, coolVinyl)

arrange(
  [8, intro],      // Bars  1–8  : Iconic Solo 5/4 Drums → Piano & Bass Vamp Entry
  [8, headA1],     // Bars  9–16 : Main Theme A (Alto Sax over 3+2 Vamp)
  [8, bridgeB],    // Bars 17–24 : Lyrical Bridge B (Harmonic Lift)
  [8, headA2],     // Bars 25–32 : Main Theme A Reprise
  [8, soloSax],    // Bars 33–40 : Cool Alto Sax Solo
  [8, soloPiano],  // Bars 41–48 : Brubeck-Style Rhythmic Piano Solo
  [8, soloDrums],  // Bars 49–56 : Joe Morello-Style 5/4 Drum Solo
  [8, finale]      // Bars 57–64 : Full Quartet Final Theme
)
._pianoroll()
