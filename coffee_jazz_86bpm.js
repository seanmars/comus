// ============================================================================
// LATTE AFTERNOON (86 BPM) — Cozy Coffee Shop Jazz
// Core: Acoustic Jazz Piano + Swinging Jazz Drums (Ride, Brushes, Rim)
// Ensemble: Upright Walking Double Bass, Warm Vibraphone & Café Vinyl Air
// Key: F Major / D Minor | Structure: 64 bars (8 × 8-bar Jazz Standard Form)
// ============================================================================

setcpm(86 / 4)

// ----------------------------------------------------------------------------
// 1. HARMONY PROGRESSIONS (8-Bar Jazz Standard A & B Sections)
// ----------------------------------------------------------------------------

// A Section: ii9 - V13 - Imaj9 - vi9 - ii9 - V13 - iii7 - VI7b9
const chordsA = "<Gm9 C13 Fmaj9 Dm9 Gm9 C13 Am7 D7b9>"

// B Section (Bridge): IVmaj9 - iv7 - iii7 - VI7b9 - ii9 - V13 - Imaj9 - VI7b9
const chordsB = "<Bbmaj9 Bbm7 Am7 D7b9 Gm9 C13 Fmaj9 D7b9>"

// Outro Turnaround (8 bars resolving peacefully to Fmaj9)
const chordsOutro = "<Gm9 C13 Am7 D7b9 Gm9 C13 Fmaj9 Fmaj9>"

// ----------------------------------------------------------------------------
// 2. ACOUSTIC JAZZ PIANO (Lead & Left-Hand Comping)
// ----------------------------------------------------------------------------

// Left-hand syncopated jazz piano comping (iReal voicings, warm room)
const pianoCompA = chord(chordsA)
  .dict("ireal")
  .voicing()
  .anchor("e4")
  .struct("<[x ~ ~ x ~ ~ ~ ~] [~ ~ x ~ ~ x ~ ~] [x ~ ~ ~ ~ x ~ ~] [~ ~ x ~ x ~ ~ ~]>")
  .swingBy(0.3, 4)
  .s("gm_piano")
  .lpf(3400)
  .hpf(180)
  .gain("0.54 0.42 0.5 0.38")
  .pan(0.45)
  .room(0.42).roomsize(3.5)
  .orbit(2)

const pianoCompB = chord(chordsB)
  .dict("ireal")
  .voicing()
  .anchor("f4")
  .struct("<[x ~ ~ x ~ ~ ~ ~] [~ ~ x ~ ~ x ~ ~] [x ~ ~ x ~ ~ ~ ~] [~ ~ x ~ ~ ~ x ~]>")
  .swingBy(0.3, 4)
  .s("gm_piano")
  .lpf(3600)
  .hpf(180)
  .gain("0.56 0.44 0.52 0.4")
  .pan(0.45)
  .room(0.45).roomsize(3.8)
  .orbit(2)

// Soft lush sustained piano chords for Intro, Interlude & Outro
const pianoPadIntro = chord(chordsA)
  .dict("ireal")
  .voicing()
  .anchor("e4")
  .struct("<[x ~ ~ ~ ~ x ~ ~] [~ ~ x ~ ~ ~ ~ ~]>")
  .swingBy(0.3, 4)
  .s("gm_piano")
  .lpf(2800)
  .hpf(180)
  .gain("0.52 0.38")
  .pan(0.46)
  .room(0.55).roomsize(4.5)
  .orbit(2)

const pianoOutroChords = chord(chordsOutro)
  .dict("ireal")
  .voicing()
  .anchor("e4")
  .struct("<[x ~ ~ x ~ ~ ~ ~] [~ ~ x ~ ~ ~ ~ ~] [x ~ ~ ~ ~ ~ ~ ~] [x ~ ~ ~ ~ ~ ~ ~]>")
  .swingBy(0.3, 4)
  .s("gm_piano")
  .lpf(2600)
  .hpf(180)
  .gain("<0.5 0.46 0.42 0.38 0.38 0.35 0.42 0.32>")
  .pan(0.46)
  .room(0.6).roomsize(5)
  .orbit(2)

// Right-hand Head Melody A (Lyrical, relaxed jazz phrasing in F major)
const pianoHeadA = n(`<
  [~ 4 5 7 ~ 5 4 2]
  [4 ~ 2 0 ~ ~ ~ ~]
  [~ 2 4 5 7 ~ 5 4]
  [2 ~ ~ ~ ~ 0 2 4]
  [5 ~ 7 9 ~ 7 5 4]
  [5 4 2 0 ~ 2 4 ~]
  [2 ~ 4 5 4 ~ 2 0]
  [1 ~ 2 ~ ~ ~ ~ ~]
>`)
  .scale("F4:major")
  .swingBy(0.3, 4)
  .late(0.008)
  .s("gm_piano")
  .lpf(4600)
  .hpf(240)
  .gain("0.64 0.52 0.6 0.48")
  .pan(0.54)
  .room(0.45).roomsize(3.8)
  .orbit(2)

// Right-hand Head Melody B (Warm nostalgic Bridge lift)
const pianoHeadB = n(`<
  [~ 5 7 9 10 ~ 9 7]
  [8 ~ 7 5 ~ ~ ~ ~]
  [~ 4 5 7 9 ~ 7 5]
  [6 ~ 4 2 ~ ~ ~ ~]
  [~ 2 4 5 7 ~ 5 4]
  [5 ~ 4 2 0 ~ 2 4]
  [4 ~ 5 7 5 ~ 4 2]
  [2 ~ ~ ~ ~ ~ ~ ~]
>`)
  .scale("F4:major")
  .swingBy(0.3, 4)
  .late(0.008)
  .s("gm_piano")
  .lpf(4800)
  .hpf(240)
  .gain("0.66 0.54 0.62 0.5")
  .pan(0.54)
  .room(0.48).roomsize(4)
  .orbit(2)

// Piano Solo A (Playful café jazz improvisation with swung 8th runs & space)
const pianoSoloA = n(`<
  [~ 2 [4 5] 7 9 7 5 4]
  [5 4 2 1 2 ~ 4 ~]
  [~ 0 2 4 7 ~ [9 7] 5]
  [4 2 0 -1 0 ~ ~ ~]
  [~ 5 7 8 9 7 5 2]
  [4 5 7 [9 8] 7 5 4 2]
  [4 ~ 2 0 2 4 5 7]
  [6 4 2 1 2 ~ ~ ~]
>`)
  .sometimesBy(0.18, x => x.add(7))
  .scale("F4:major")
  .swingBy(0.3, 4)
  .late(0.01)
  .s("gm_piano")
  .lpf(5000)
  .hpf(240)
  .gain("0.66 0.5 0.62 0.48 0.64 0.52 0.58 0.45")
  .pan(0.55)
  .room(0.46).roomsize(3.8)
  .orbit(2)

// Piano Solo B (Expressive bridge solo with chromatic warmth & high sparkles)
const pianoSoloB = n(`<
  [7 ~ 9 10 12 10 9 7]
  [8 7 5 3 5 ~ 7 ~]
  [7 5 4 2 4 5 7 9]
  [8 6 4 2 4 ~ ~ ~]
  [~ 2 4 5 [7 9] 7 5 4]
  [5 7 9 7 5 4 2 0]
  [2 4 5 7 9 ~ 7 5]
  [4 ~ ~ ~ ~ ~ ~ ~]
>`)
  .scale("F4:major")
  .swingBy(0.3, 4)
  .late(0.01)
  .s("gm_piano")
  .lpf(5200)
  .hpf(240)
  .gain("0.68 0.54 0.64 0.5 0.66 0.52 0.6 0.46")
  .pan(0.55)
  .room(0.48).roomsize(4)
  .orbit(2)

// Delicate sparse piano tail for Outro
const pianoOutroLead = n(`<
  [~ 4 5 7 ~ 5 4 2]
  [4 ~ 2 0 ~ ~ ~ ~]
  [~ 2 4 5 ~ 4 2 0]
  [1 ~ 2 ~ ~ ~ ~ ~]
  [~ 4 5 7 ~ 5 4 ~]
  [4 ~ 2 ~ 0 ~ ~ ~]
  [4 ~ 5 7 ~ ~ ~ ~]
  [~ ~ ~ ~ ~ ~ ~ ~]
>`)
  .scale("F4:major")
  .swingBy(0.3, 4)
  .late(0.012)
  .s("gm_piano")
  .lpf(3600)
  .hpf(240)
  .gain("0.55 0.44 0.5 0.4")
  .pan(0.54)
  .room(0.58).roomsize(5)
  .orbit(2)

// ----------------------------------------------------------------------------
// 3. JAZZ DRUMS (Spang-a-Lang Ride, Hi-Hat Chick, Brushes & Snare Comping)
// ----------------------------------------------------------------------------

// Gentle wire-brush snare sweep (used in Intro, Interlude & Outro)
const brushLayer = stack(
  s("pink*4")
    .attack(0.06).decay(0.24).sustain(0.04).release(0.12)
    .bpf(2600).bpq(1.4)
    .gain("0.07 0.12 0.07 0.13")
    .pan(0.42),
  s("~ hh ~ hh")
    .bank("RolandTR707").cut(1)
    .hpf(3800).lpf(9000)
    .gain("0.22 0.25")
    .pan(0.38)
).orbit(1)

// Full swinging jazz drum kit (Spang-a-lang ride + 2/4 chick + feathered kick + rim/snare comping)
const jazzDrumsMain = stack(
  // Classic jazz ride pattern: ding, ding-a-ding, ding-a-ding (swung 8ths)
  s("rd ~ rd rd rd ~ rd rd")
    .bank("RolandTR707")
    .swingBy(0.3, 4)
    .hpf(3200).lpf(10500)
    .gain("0.42 0.36 0.24 0.42 0.36 0.24")
    .pan(0.64),

  // Hi-hat foot chick on beats 2 & 4
  s("~ hh ~ hh")
    .bank("RolandTR707").cut(1)
    .hpf(4200).lpf(9500)
    .gain("0.32 0.35")
    .pan(0.36),

  // Soft warm wire-brush texture underneath
  s("pink*4")
    .attack(0.05).decay(0.2).sustain(0.03).release(0.1)
    .bpf(2800).bpq(1.5)
    .gain("0.05 0.09 0.05 0.09")
    .pan(0.44),

  // Feathered warm jazz bass drum (subtle low thump)
  s("bd ~ ~ ~ [bd?0.35] ~ [~ bd?0.3] ~")
    .bank("RolandTR707")
    .swingBy(0.3, 4)
    .lpf(420)
    .gain("0.5 0.35 0.32")
    .pan(0.5),

  // Conversational jazz snare & rim comping
  s("~ ~ [~ rim?0.45] ~ ~ [sd?0.35] ~ [rim?0.5]")
    .bank("RolandTR707")
    .swingBy(0.3, 4)
    .lpf(3800)
    .gain("0.3 0.26 0.32")
    .room(0.25)
    .pan(0.45)
).every(4, x => x.sometimesBy(0.25, p => p.late(0.005))).orbit(1)

// Slightly more active jazz drums for Solo B & Final Bridge
const jazzDrumsActive = stack(
  jazzDrumsMain,
  s("~ ~ ~ [sd?0.4] ~ ~ [sd?0.5] [rim?0.6]")
    .bank("RolandTR707")
    .swingBy(0.3, 4)
    .lpf(4200)
    .gain("0.28 0.32 0.35")
    .room(0.28)
    .pan(0.43)
).orbit(1)

// ----------------------------------------------------------------------------
// 4. SUPPORTING ENSEMBLE (Upright Walking Bass, Vibraphone & Café Vinyl)
// ----------------------------------------------------------------------------

// Upright Double Bass — Walking Bass Line A (with chromatic approach notes)
const walkBassA = note(`<
  [g1 bb1 d2 db2]
  [c2 e2 g2 gb2]
  [f1 a1 c2 e2]
  [d2 c2 a1 ab1]
  [g1 a1 bb1 b1]
  [c2 bb1 g1 e1]
  [a1 c2 e2 eb2]
  [d2 c2 a1 ab1]
>`)
  .s("gm_acoustic_bass")
  .lpf(950)
  .gain("0.72 0.64 0.68 0.62")
  .pan(0.5)
  .room(0.18)
  .orbit(2)

// Upright Double Bass — Walking Bass Line B (Bridge changes)
const walkBassB = note(`<
  [bb1 d2 f2 e2]
  [bb1 db2 f2 e2]
  [a1 c2 e2 eb2]
  [d2 c2 a1 ab1]
  [g1 bb1 d2 db2]
  [c2 e2 g2 gb2]
  [f1 a1 c2 eb2]
  [d2 c2 a1 ab1]
>`)
  .s("gm_acoustic_bass")
  .lpf(950)
  .gain("0.74 0.66 0.7 0.64")
  .pan(0.5)
  .room(0.18)
  .orbit(2)

// Two-feel warm bass for Intro pickup & Outro resolution
const bassOutro = note(`<
  [g1 ~ d2 ~]
  [c2 ~ g1 ~]
  [a1 ~ e2 ~]
  [d2 ~ a1 ~]
  [g1 ~ d2 ~]
  [c2 ~ g1 ~]
  [f1 ~ c2 ~]
  [f1 ~ ~ ~]
>`)
  .s("gm_acoustic_bass")
  .lpf(850)
  .gain("0.68 0.56")
  .pan(0.5)
  .room(0.22)
  .orbit(2)

// Warm Vibraphone color chords & sparkles (sits softly on the right)
const vibesB = chord(chordsB)
  .dict("ireal")
  .voicing()
  .anchor("c5")
  .struct("<[x ~ ~ ~ ~ ~ ~ ~] [~ ~ ~ ~ x ~ ~ ~]>")
  .swingBy(0.3, 4)
  .s("gm_vibraphone")
  .hpf(350).lpf(4200)
  .tremolo(4.2).tremolodepth(0.22)
  .gain(0.26)
  .pan(0.72)
  .room(0.58).roomsize(4.8)
  .orbit(3)

const vibesSparkle = n("<[~ ~ 4 ~ 7 ~ ~ ~] [~ 5 ~ ~ ~ 2 ~ ~] [~ ~ 7 ~ ~ 9 ~ ~] [~ ~ ~ 4 ~ ~ ~ ~]>")
  .scale("F5:major")
  .swingBy(0.3, 4)
  .degradeBy(0.25)
  .s("gm_vibraphone")
  .hpf(500)
  .tremolo(4.5).tremolodepth(0.25)
  .delay(0.25).delaytime(0.348).delayfeedback(0.3)
  .gain(0.22)
  .pan(0.74)
  .room(0.62).roomsize(5)
  .orbit(3)

// Ultra-subtle cozy vinyl warmth
const cafeVinyl = s("crackle*2")
  .hpf(1800).lpf(5500)
  .gain(0.035)
  .orbit(3)

// ----------------------------------------------------------------------------
// 5. FULL 64-BAR ARRANGEMENT (8 × 8-Bar Classic Coffee Jazz Standard)
// ----------------------------------------------------------------------------

const intro       = stack(pianoPadIntro, brushLayer.mask("<0 0 0 0 1 1 1 1>"), walkBassA.mask("<0 0 0 0 1 1 1 1>").gain(0.55), cafeVinyl)
const headA1      = stack(jazzDrumsMain, walkBassA, pianoCompA, pianoHeadA, cafeVinyl)
const bridgeB1    = stack(jazzDrumsMain, walkBassB, pianoCompB, pianoHeadB, vibesB, cafeVinyl)
const soloA       = stack(jazzDrumsMain, walkBassA, pianoCompA.gain("0.46 0.36 0.42 0.34"), pianoSoloA, vibesSparkle.gain(0.18), cafeVinyl)
const soloB       = stack(jazzDrumsActive, walkBassB, pianoCompB.gain("0.48 0.38 0.44 0.36"), pianoSoloB, vibesB, cafeVinyl)
const bassFeature = stack(brushLayer, s("rd ~ rd rd rd ~ rd rd").bank("RolandTR707").swingBy(0.3, 4).hpf(3400).gain("0.32 0.26 0.18").pan(0.64).orbit(1), walkBassA.gain(0.78), pianoPadIntro.gain(0.42), vibesSparkle, cafeVinyl)
const headA2      = stack(jazzDrumsMain, walkBassA, pianoCompA, pianoHeadA, vibesSparkle, cafeVinyl)
const outro       = stack(brushLayer, bassOutro, pianoOutroChords, pianoOutroLead, vibesSparkle.gain(0.2), cafeVinyl)

arrange(
  [8, intro],        // Bars  1–8  : Cozy Solo Piano Intro → Brushes & Bass Pickup
  [8, headA1],       // Bars  9–16 : Main Theme A (Piano Lead + Jazz Trio)
  [8, bridgeB1],     // Bars 17–24 : Warm Bridge B (+ Vibraphone Chords)
  [8, soloA],        // Bars 25–32 : Jazz Piano Solo A
  [8, soloB],        // Bars 33–40 : Jazz Piano Solo B (Lively Drums & Vibes)
  [8, bassFeature],  // Bars 41–48 : Intimate Upright Bass & Brushes Feature
  [8, headA2],       // Bars 49–56 : Final Theme Return (Full Quartet)
  [8, outro]         // Bars 57–64 : Gentle Turnaround & Café Fadeout
)
._pianoroll()
