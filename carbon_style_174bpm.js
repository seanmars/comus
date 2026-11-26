// ============================================================================
// GRAPHITE (174 BPM) — Hybrid Melodic / Cyberpunk Neuro-Liquid DnB
// Inspired by the structure & sound design of V1_174bpm_carbon_v12.wav
// Key: F minor / F Phrygian (Drop) | Structure: 92 bars (1 cycle = 1 bar)
// Paste directly into https://strudel.cc/ and press Ctrl + Enter to play!
// ============================================================================

setcpm(174 / 4)

// ----------------------------------------------------------------------------
// 1. HARMONY & ATMOSPHERE (Orbits 2 & 3)
// ----------------------------------------------------------------------------

// Dreamy atmospheric pad (F minor: i9 -> bVImaj7 -> bIIImaj7 -> bVII6)
const padChords = "<Fm9 Dbmaj7 Abmaj7 Eb6>"
const padChordsB = "<Fm9 Dbmaj7 Bbm9 Cm7>"

const ambientPad = chord(padChords)
  .voicing()
  .anchor("c4")
  .s("supersaw")
  .attack(0.35).decay(0.4).sustain(0.75).release(0.9)
  .lpf(perlin.slow(8).rangex(650, 2200))
  .hpf(240)
  .chorus(0.35)
  .room(0.75).roomsize(6)
  .gain(0.28)
  .orbit(3)

// Crystalline FM bell / pluck arpeggio (sparkles in Intro, Breakdown & Outro)
const crystalArp = n("0 2 4 7 9 7 4 [2 4]")
  .off(1/8, x => x.add(2))
  .scale("F4:minor")
  .s("sine")
  .fm(2.4).fmh(3).fmdecay(0.22).fmsustain(0.08)
  .attack(0.005).decay(0.26).sustain(0.05).release(0.35)
  .hpf(500)
  .juxBy(0.65, rev)
  .delay(0.38).delaytime(0.258).delayfeedback(0.42)
  .room(0.55).roomsize(5)
  .gain(0.22)
  .orbit(3)

// Delicate sparse bell motif for Breakdown & Outro
const breakdownBell = n("<[0 ~ 4 ~] [7 ~ 6 4] [2 ~ 4 ~] [7 ~ 9 ~]>")
  .scale("F5:minor")
  .s("sine")
  .fm(1.8).fmh(2).fmdecay(0.35).fmsustain(0.05)
  .attack(0.008).decay(0.55).sustain(0.08).release(0.8)
  .hpf(600)
  .delay(0.45).delaytime(0.258).delayfeedback(0.48)
  .room(0.75).roomsize(7)
  .gain(0.26)
  .orbit(3)

// Lush low-passed warm Reese swell for Breakdown B (Bars 45-48)
const warmSwellBass = note("<f1 db1 ab1 eb1>")
  .s("supersaw")
  .attack(0.25).decay(0.3).sustain(0.85).release(0.5)
  .lpf(sine.slow(4).rangex(180, 520))
  .lpq(2)
  .gain(0.48)
  .orbit(2)

// Euphoric supersaw chords (Drop B & Half-Time Interlude)
const euphoricSaws = chord(padChords)
  .voicing()
  .anchor("f4")
  .struct("x ~ ~ x ~ ~ x ~")
  .s("supersaw")
  .attack(0.015).decay(0.18).sustain(0.65).release(0.22)
  .lpf(sine.slow(8).rangex(2400, 6200))
  .hpf(280)
  .chorus(0.3)
  .room(0.42).roomsize(4)
  .gain(0.34)
  .orbit(2)

// Half-time dramatic sustained supersaw chords (Bars 49-56)
const halftimeSaws = chord(padChordsB)
  .voicing()
  .anchor("f4")
  .struct("x ~ ~ ~ ~ ~ [x ~] ~")
  .s("supersaw")
  .attack(0.02).decay(0.35).sustain(0.72).release(0.35)
  .lpf(4200).lpq(2)
  .hpf(260)
  .chorus(0.4)
  .room(0.52).roomsize(5)
  .gain(0.38)
  .orbit(2)

// Soaring melodic lead / high arp over Drop B
const euphoricLead = n("7 ~ 9 7 4 ~ 6 7 9 ~ 11 9 7 ~ 4 6")
  .scale("F4:minor")
  .s("sawtooth")
  .attack(0.008).decay(0.14).sustain(0.35).release(0.16)
  .lpf(3800).lpq(2.5).lpenv(2).lpd(0.1)
  .hpf(450)
  .delay(0.28).delaytime(0.172).delayfeedback(0.35)
  .room(0.38)
  .gain(0.28)
  .orbit(2)

// ----------------------------------------------------------------------------
// 2. BASS DESIGN — Liquid Sub & Cyberpunk Neuro Growl (Orbit 2)
// ----------------------------------------------------------------------------

// Warm clean sub-bass for Liquid Intro B
const liquidSub = note("<f1 [f1 ~ f1 ~] db1 [db1 ~ eb1 ~] ab1 [ab1 ~ g1 ~] eb1 [eb1 ~ c1 ~]>")
  .s("sine")
  .attack(0.01).decay(0.25).sustain(0.8).release(0.15)
  .gain(0.55)
  .orbit(2)

// Heavy Neuro Drop 1A: Clean Sub + Aggressive F Phrygian (F1 <-> Gb1) Mid-Bass
const neuroSubA = note("<[f1 ~ ~ f1 ~ ~ gb1 ~] [f1 ~ ~ eb1 ~ ~ f1 ~] [db1 ~ ~ db1 ~ ~ eb1 ~] [c1 ~ ~ gb1 ~ ~ f1 ~]>")
  .s("sine")
  .attack(0.005).decay(0.2).sustain(0.85).release(0.08)
  .gain(0.62)
  .orbit(2)

const neuroGrowlA = note("<[f2 ~ f2 [gb2 f2] ~ ~ gb2 ~] [f2 ~ eb2 f2 ~ c2 f2 ~] [db2 ~ db2 [eb2 db2] ~ ~ eb2 ~] [c2 ~ gb2 f2 ~ eb2 [f2 gb2] ~]>")
  .s("sawtooth")
  .fm(3.2).fmh(1.5).fmdecay(0.14).fmsustain(0.25)
  .lpf(perlin.slow(2).rangex(450, 2600)).lpq(6)
  .lpenv(3.5).lpd(0.12).lps(0.15)
  .hpf(115)
  .distort(2.1).postgain(0.38)
  .every(4, x => x.ply(2).lpf(3200))
  .orbit(2)

// Drop 2A Switch-up: Syncopated staccato cyberpunk bass stabs
const neuroSubB = note("<[f1 f1 ~ gb1 ~ f1 ~ ~] [eb1 ~ f1 ~ gb1 ~ f1 ~] [db1 db1 ~ eb1 ~ db1 ~ ~] [c1 ~ eb1 ~ gb1 ~ f1 eb1]>")
  .s("sine")
  .attack(0.005).decay(0.18).sustain(0.8).release(0.08)
  .gain(0.62)
  .orbit(2)

const neuroGrowlB = note("<[f2 f2 ~ gb2 ~ [f2 c3] ~ ~] [eb2 ~ f2 ~ [gb2 f2] ~ eb2 ~] [db2 db2 ~ eb2 ~ [db2 ab2] ~ ~] [c2 ~ eb2 ~ gb2 ~ [f2 gb2] eb2]>")
  .s("sawtooth")
  .fm(4.2).fmh(2).fmdecay(0.1).fmsustain(0.2)
  .lpf(sine.slow(3).rangex(550, 3200)).lpq(7)
  .lpenv(4).lpd(0.1).lps(0.1)
  .hpf(120)
  .distort(2.4).postgain(0.36)
  .every(4, x => x.fast(2).degradeBy(0.25))
  .orbit(2)

// Half-time deep pounding sub (Bars 49-56)
const halftimeSub = note("<f1 db1 bb1 c2>")
  .struct("x ~ ~ ~ ~ ~ [x ~] ~")
  .s("triangle")
  .lpf(220)
  .attack(0.01).decay(0.45).sustain(0.75).release(0.25)
  .gain(0.62)
  .orbit(2)

// ----------------------------------------------------------------------------
// 3. DRUMS, ROLLS & SIGNATURE 8-BIT CHIPTUNE FILL (Orbit 1)
// ----------------------------------------------------------------------------

// Tight filtered liquid break (Intro B)
const liquidDrums = stack(
  s("bd ~ ~ ~ ~ ~ ~ ~ ~ ~ bd ~ ~ ~ ~ ~")
    .bank("RolandTR909").lpf(1800).gain(0.72)
    .duckorbit(2).duckdepth(0.45).duckattack(0.1),
  s("~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~")
    .bank("RolandTR909").speed(1.15).hpf(220).lpf(5000).gain(0.62),
  s("~ ~ ~ ~ ~ ~ ~ sd ~ sd ~ ~ ~ ~ ~ sd")
    .bank("RolandTR909").speed(1.35).hpf(400).gain(0.2),
  s("hh*16")
    .bank("RolandTR909").cut(1).hpf(4800)
    .gain("0.34 0.14 0.26 0.16 0.36 0.14 0.24 0.18")
).orbit(1)

// Full-impact 2-step Neuro DnB Drums (Drop 1A / 2A)
const neuroDrums = stack(
  s("bd ~ ~ ~ ~ ~ ~ ~ ~ ~ bd ~ ~ ~ ~ ~")
    .bank("RolandTR909")
    .shape(0.35).gain(0.84)
    .duckorbit(2).duckdepth(0.72).duckattack(0.11),
  s("~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~")
    .bank("RolandTR909")
    .speed(1.08).shape(0.3).room(0.15).gain(0.78)
    .duckorbit(2).duckdepth(0.45).duckattack(0.09),
  s("~ ~ ~ ~ ~ ~ ~ sd ~ sd ~ ~ ~ ~ ~ [sd?0.6]")
    .bank("RolandTR909")
    .speed(1.3).hpf(350).gain(0.24),
  s("hh*16")
    .bank("RolandTR909").cut(1).hpf(5000)
    .gain("0.4 0.18 0.32 0.2 0.44 0.18 0.3 0.22"),
  s("~ ~ oh ~ ~ ~ oh ~")
    .bank("RolandTR909").cut(1).hpf(5500).gain(0.22)
).every(8, x => x.sometimesBy(0.35, p => p.ply(2))).orbit(1)

// Extra top shimmer & ride cymbal for Drop B / Climax
const climaxTopPerc = stack(
  s("rd*8").bank("RolandTR909").hpf(5500).gain("0.28 0.18 0.25 0.18").pan(0.65),
  s("<cr ~ ~ ~ ~ ~ ~ ~>").bank("RolandTR909").hpf(3000).room(0.45).gain(0.32)
).orbit(1)

// Half-time heavy stomping drums (Bars 49-56)
const halftimeDrums = stack(
  s("bd ~ ~ ~ ~ ~ bd ~")
    .bank("RolandTR909").shape(0.3).gain(0.84)
    .duckorbit(2).duckdepth(0.75).duckattack(0.18),
  s("~ ~ ~ ~ sd ~ ~ ~")
    .bank("RolandTR909").speed(0.92).shape(0.25).room(0.35).gain(0.76),
  s("hh*8")
    .bank("RolandTR909").cut(1).hpf(4500).gain("0.32 0.16 0.26 0.18")
).orbit(1)

// 4-Bar Build-up: Accelerating snare roll + HPF riser + 8-bit chiptune arcade fill!
const buildup4 = stack(
  // Accelerating snare roll (4 -> 8 -> 16 -> 32), cuts on bar 4 beat 4 for the chiptune fill
  s("sd")
    .bank("RolandTR909")
    .fast("<4 8 16 32>")
    .mask("<1 1 1 [1 1 1 0]>")
    .speed("<1.0 1.12 1.28 1.48>")
    .hpf(saw.slow(4).rangex(250, 2600))
    .gain(saw.slow(4).range(0.35, 0.78)),

  // Rising white-noise tension sweep (cuts cleanly on bar 4 beat 4)
  s("white")
    .mask("<1 1 1 [1 1 1 0]>")
    .attack(0.04).release(0.08)
    .clip(1)
    .hpf(saw.slow(4).rangex(400, 5500))
    .lpf(saw.slow(4).rangex(1200, 10000))
    .gain(saw.slow(4).range(0.04, 0.26)),

  // Signature 8-bit Chiptune Laser/Arcade Arp Fill on Bar 4, Beat 4!
  note("<~ ~ ~ [~ ~ ~ [f5 ab5 c6 eb6 f6 ab6 c7 f7]]>")
    .s("square")
    .attack(0.002).decay(0.045).sustain(0.1).release(0.03)
    .hpf(350).lpf(5200)
    .crush(6)
    .delay(0.22).delaytime(0.172).delayfeedback(0.32)
    .gain(0.46)
).orbit(1)

// ----------------------------------------------------------------------------
// 4. FULL 92-BAR ARRANGEMENT (Matches V1_174bpm_carbon_v12.wav Energy Arc)
// ----------------------------------------------------------------------------

const introA      = stack(ambientPad, crystalArp.mask("<0 0 0 0 1 1 1 1>"))
const introB      = stack(liquidDrums, liquidSub, ambientPad, crystalArp)
const preBuild    = stack(liquidDrums.hpf(550), ambientPad.lpf(3200), crystalArp.gain(0.28))
const drop1A      = stack(neuroDrums, neuroSubA, neuroGrowlA)
const drop1B      = stack(neuroDrums, climaxTopPerc, neuroSubA, neuroGrowlA.postgain(0.28), euphoricSaws, euphoricLead)
const breakdownA  = stack(ambientPad.lpf(1400), breakdownBell)
const breakdownB  = stack(warmSwellBass, ambientPad.lpf(1800), breakdownBell, crystalArp.gain(0.16))
const interlude   = stack(halftimeDrums, halftimeSub, halftimeSaws, breakdownBell.gain(0.22))
const drop2A      = stack(neuroDrums, neuroSubB, neuroGrowlB)
const drop2B      = stack(neuroDrums, climaxTopPerc, neuroSubB, neuroGrowlB.postgain(0.26), euphoricSaws, euphoricLead)
const drop2C      = stack(neuroDrums.every(2, x => x.sometimesBy(0.3, p => p.ply(2))), climaxTopPerc, neuroSubB, neuroGrowlB.postgain(0.3), euphoricSaws, euphoricLead, euphoricLead.transpose(12).lpf(4500).gain(0.16))
const outroA      = stack(liquidDrums.lpf(1200).gain(0.55), warmSwellBass.gain(0.42), ambientPad)
const outroB      = stack(ambientPad.lpf(1100).gain(0.24), breakdownBell.gain(0.22))

arrange(
  [8, introA],      // Bars  1–8  : Dreamy Ambient Pad + Shimmering Bell Arp
  [8, introB],      // Bars  9–16 : Liquid DnB Groove Entry
  [4, preBuild],    // Bars 17–20 : High-Passed Tension Lift
  [4, buildup4],    // Bars 21–24 : Snare Roll + 8-Bit Chiptune Fill
  [8, drop1A],      // Bars 25–32 : Drop 1A — Heavy Cyberpunk Neuro DnB
  [8, drop1B],      // Bars 33–40 : Drop 1B — Euphoric Supersaw & Lead Lift
  [4, breakdownA],  // Bars 41–44 : Breakdown A — Ambient Breather
  [4, breakdownB],  // Bars 45–48 : Breakdown B — Warm Sub Swell
  [8, interlude],   // Bars 49–56 : Half-Time Melodic Future-DnB Interlude
  [4, buildup4],    // Bars 57–60 : Build-up 2 + 8-Bit Chiptune Fill
  [8, drop2A],      // Bars 61–68 : Drop 2A — Syncopated Neuro Bass Switch-up
  [8, drop2B],      // Bars 69–76 : Drop 2B — Full Euphoric Climax
  [4, drop2C],      // Bars 77–80 : Drop 2C — High-Octave Final Push
  [4, outroA],      // Bars 81–84 : Outro A — Filtered Cool-down
  [8, outroB]       // Bars 85–92 : Outro B — Ambient Pad & Bell Fade
)
._pianoroll()
