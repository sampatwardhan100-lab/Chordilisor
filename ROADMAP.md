# Chordilisor roadmap: as good as Oolimo, then better

Written 24 Dec 2026 against **v2.0.0**. **Phase 1 shipped in v2.1.0, Phase 2 in v2.2.0, Phase 3 in v2.3.0, Phase 4 in v2.4.0** (24 Dec 2026). The gaps below come from reading the code and running the app's own chord engine on test chords. Tick items off as they ship.

**Goal:** tap any shape and get the name a good guitarist would give it, with a clear reason, faster than anywhere else. Keep the current layout and keep it uncluttered.

## Where we stand

Oolimo's column comes from the text of its analyser web page, not from hands-on testing. "Not seen" means the page doesn't mention it; its mobile app may differ.

| | Chordilisor v2.4.0 | Oolimo analyser page |
|---|---|---|
| Name from fretboard, slash chords, alternate names | Yes, up to 8 names | Yes |
| Notes and intervals on the diagram | Yes, plus fingers | Yes |
| Marks left-out notes ("omit" / "no") | Yes: "no 5" / "no 3" / "no root" tag | Yes |
| Warnings about the chord | Yes, with a "why this name" explanation | Yes |
| Letters or icons (maj / Δ) | Yes | Yes |
| Short or detailed names | Yes | Yes |
| Compare slots | Yes, 4 on phone / 8 on iPad and Mac | Yes, 9 |
| Custom tuning | Yes, saved by name and synced | Tuning manager |
| Voicing filters (shells, triads, drop 2/3, CAGED) | Yes | Not seen |
| Type a chord or note list | Yes | Not seen |
| Piano, MIDI keyboard, mic input | Yes (mic in beta) | Not seen |
| Capo in any tuning, left-handed, share link | Yes | Not seen |
| Recorded sounds, offline, cloud sync, PDF sheet | Yes | Not seen |

**In short:** phases 1–4 are done (photo import skipped). We now match Oolimo on naming and explaining, and lead on input, voicings, sound and tools.

## Phase 1: naming accuracy

### Fix
- [x] **Bug: typing `Cm7#5` loads Cmaj7#5.** The case-insensitive fallback in `findTemplate` matches `m7#5` to the alias `M7#5`. Never let lowercase `m` match uppercase `M`.
- [x] **Two notes get no name** unless they form a power chord. Show the interval, e.g. C + E = "Major 3rd".
- [x] **Simple added-note chords get far-fetched names** (see tests). Prefer the bass note as root and few missing notes over a rootless or remote chord.
- [x] **Rootless names look like normal ones.** C E G Bb offers F#7b5b9/C as an alternative without saying F# isn't played. Label these "no root" and list them last.

### Add
- [x] "no 5" / "no 3" / "no root" as a small label beside the name. The chord symbol itself stays the same.
- [x] Missing chord types: add#11, add(b9), m(b6), m7#5, maj7b5, maj7sus2, 6sus4, m7add11, maj7add11, 9#11, 13#11, 13sus4, 7sus4b9, 7b9#11, 7#9#11, maj11.
- [x] Understand typed `no5`, `no3` and `omit5`, e.g. `C7(no5)`.
- [x] Use a "root + notes" fallback instead of `?` when no standard name fits.

### Rules
1. Name order: root, quality, extension, alterations, bass.
2. A perfect 5th may be missing without changing the name. A b5 or #5 may not.
3. If the bass isn't the root, use a slash name.
4. Same notes, several names: likeliest first, others one tap away.

### Tests

| Notes, lowest first | v2.0.0 said | v2.1.0 says (all pass) |
|---|---|---|
| C E Bb | C7 | C7 (no 5) ✅ |
| C E | ? | Major 3rd ✅ |
| C D E | D7sus2/C | Cadd9 (no 5) ✅ |
| C E G F# | D11/C | Cadd#11 ✅ |
| C Db E G | C#dimMaj7/B# | Cadd(b9) ✅ |
| C Eb G F | F7sus2/C | Cm(add11) ✅ |
| C E G B F | ? | Cmaj7(add11) ✅ |
| C E G Bb D F# | ? | C9#11 ✅ |
| C E G Bb D F A | ? | C13 ✅ |
| E G C | C/E | C/E ✅ |
| C E G A | C6, alt Am7/C | C6, alt Am7/C ✅ |
| C Eb Gb Bb | Cm7b5, alt Ebm6/C | Cm7b5, alt Ebm6/C ✅ |

**Coverage with C in the bass:** v2.0.0 named 28 of 55 three-note sets, 115 of 165 four-note sets and 135 of 330 five-note sets. **v2.1.0 names 43/55, 119/165 and 145/330**, and every other set now gets a "root + notes" name instead of `?`. Many of the rest are clusters nobody plays, so aim for every *playable* shape, not 100%.

### What shipped in v2.1.0 (notes for later)
- Scoring: bass note as root +0.30; left-out 5th −0.12, 9th −0.10, 11th −0.05, 3rd −0.25, root −0.45; −0.015 per chord tone above three, so simpler names win ties.
- A 6th chord still needs its 5th (C E A is Am/C, not C6 no 5). The 3rd may only be left out of plain dominants (7, 9, 13). Readings missing both 3rd and 5th are dropped.
- 17 new chord types, plus hidden full 13ths that include the 11th (they show as 13 / m13 and stay out of the Library).
- Typed `C7(no5)`, `C7no5`, `C9(no3)` load voicings without that note and keep the tag through Transpose.
- The common open C7 shape `x32310` has no G, so it now reads **C7** with a small **no 5** tag. That is correct, but watch whether it feels noisy.
- Unchanged: G still ranks `320003` and `320033` first.

## Phase 2: explain and compare

- [x] **Why this name?** Tap the ⓘ beside the name (tapping the name still plays it) for plain sentences: "C E Bb is C7: root C, major 3rd E and minor 7th Bb. The 5th (G) is left out, which is normal."
- [x] **Warnings**, shown apart from the name: no 3rd so neither major nor minor, no root, same notes make another chord, symmetrical chords, no standard name. The ⓘ turns orange when there is one.
- [x] **Symbol style** setting: letters (maj7, dim, m) or icons (Δ, °, −, ø, +). Display only: saved names keep letters so they always load.
- [x] **Name style** setting: short (C7) or detailed (C Dominant 7th).
- [x] **Compare:** slots in Tools, 4 on a phone and 8 on iPad or Mac. Add from the ⓘ sheet or an empty slot; tap to load, ▶ to play one, **Play all** plays them in order, remove has Undo.
- [x] Show all alternate names: the engine now keeps up to eight; "All ›" on the Alternate Chords card opens the full list, and tapping one renames the shape.

**Later, from Phase 2:** compare slots live on this device only (not synced yet). Detailed names wrap to two lines on a phone.

## Phase 3: better voicings

The full chords are good: F, G, Dm7 and C7 all start with the usual shapes. These standard small shapes are never offered:

| Type | Example (low E to high E) |
|---|---|
| Shell, 6th-string root | C7 `8 x 8 9 x x` |
| Shell, 5th-string root | C7 `x 3 2 3 x x` |
| Drop 3 | Cmaj7 `8 x 9 9 8 x` |
| Drop 2 | Cmaj7 `x 3 5 4 5 x` |
| Close triads | C `x x x 5 5 3`, C `x x 10 9 8 x` |

- [x] Add a filter to Other Positions: **Common · Shells · Triads · Drop 2 · Drop 3 · CAGED** (a dropdown, since the column is narrow). Only the filters that fit the chord are offered: Shells for 4-note 7th/6th chords, Triads for 3-note chords, Drop 2 / Drop 3 for 4-note chords, on 6-string tunings. The choice is remembered and comes back when it fits again.
- [x] Keep Common as the default, most-used shapes first.
- [x] Group by root string: 6th, 5th, 4th (triads by string set: 6-5-4 … 3-2-1), lowest on the neck first.
- [x] Rank G `3 2 0 0 0 3` and `3 2 0 0 3 3` first, as now. Checked after this change: still first.

All five shapes in the table above are now offered (C7 `8x89xx` and `x323xx`, Cmaj7 `8x998x` and `x3545x`, C `xxx553` and `x x 10 9 8 x`). Shapes follow the chord's bass, so type C/E to get first-inversion triads. Hand stretch is kept within four frets.

**Later, from Phase 3:** shells for 9th/13th chords (root, 3rd, 7th + the extension); triads in all inversions at once.
## Phase 4: go past Oolimo

- [x] MIDI keyboard input: Tools → Piano & MIDI keyboard → Connect. Held keys show live with the chord name; the real lowest key is the bass. Chrome and Edge (computer, Android) only: Safari, iPhone and iPad have no Web MIDI.
- [x] Mic detection (beta): Tools → Listen, or the + input menu. Single note: name, octave, Hz and cents. Chord: spectral peaks folded into 12 notes with overtone suppression, held until stable, then "Use this chord". Tested on synthetic chords (C, Am, Dm, E, D7, Cmaj7, G7 all correct); needs real-guitar testing.
- [x] Custom tunings, saved by name: Settings → tuning list → "＋ New custom tuning…" (3–7 strings, note and octave per string, hear the strings). Edit and delete with Undo. Synced with sign-in.
- [ ] ~~Photo of a chord diagram into the library~~ **Skipped for now (25 Dec 2026).** reading dots off a photo reliably needs an image-recognition model, which a single offline page can't carry. Options later: a small on-device model, or sending the photo to an AI API (needs a key and a server).
- [x] PDF export of a page of chords: Saved → Print / PDF, or Tools → Chord sheet. Favourites, Compare slots, or every position of the current chord; 4 per row on A4 in ink-friendly colours. Save as PDF from the print dialog.
- [x] Capo shapes in every tuning, not only standard: the capo helper now searches capo 1–9 in the current tuning (including custom ones) for easy open-string shapes, and shows the shape to play.

**Also in v2.4.0: recorded sounds.** Every guitar sound now plays real recorded notes (MusyngKite soundfont, FluidR3 GM as a fallback), downloaded once per sound and kept offline by the service worker. The synth plays until they arrive, and stays available as an option (Sound sheet → Synth).

## Out of scope for now

Progression builder, quiz, tuner, song key detector.

## Before each release

1. Every row in the Tests table passes.
2. Checked on iPhone, iPad landscape and MacBook.
3. Works offline, and old saved chords and share links still open.
4. Side-by-side check: enter 20 real shapes in Chordilisor and Oolimo, and note every difference here.

## References

- [Oolimo chord analyser](https://www.oolimo.com/en/guitar-chords/analyze)
- [Fachords chord theory](https://www.fachords.com/guitar-music-theory/) and [Part 2](https://www.fachords.com/advanced-chord-construction/)

Use these for theory and ideas only. Don't copy their text, diagrams or design.
