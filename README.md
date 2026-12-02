# 🎸 Chordilisor

**A precision chord analyser for guitar, ukulele, bass and mandolin.** Tap notes on a fretboard, type a chord or play it on a piano, and Chordilisor names it, spells the formula and shows every playable way to finger it.

### ▶️ [Open Chordilisor](https://sampatwardhan100-lab.github.io/Chordilisor/)

![Version](https://img.shields.io/badge/version-1.8.0-2C5A7D) ![Platform](https://img.shields.io/badge/works%20on-iPhone%20·%20iPad%20·%20Mac%20·%20Android-5E758C) ![Single file](https://img.shields.io/badge/single%20file-HTML-E67E43)

---

## What it does

| | |
|---|---|
| 🔍 **Analyse** | Tap the fretboard, type `Am7`, `D/F#`, `C6/9`, `F♯m7♭5` or a note list like `C E G`, or use the 2-octave piano |
| 🧮 **Explain** | Chord name, formula with correctly spelled degrees, slash chords and alternate names (tap one to use it) |
| 🖐️ **Voicings** | Searches every playable shape up to fret 15 with barre-aware fingering, ordered by most common or by CAGED position |
| 🧭 **Theory tools** | CAGED explorer, chord library, transpose, capo helper, substitutions and compatible scales |
| 🔊 **Sound** | 11 modelled guitar sounds (acoustic, 12-string, nylon, jazz, clean, crunch, high gain, palm mute, ukulele, mandolin, bass), 4 strum styles and room reverb |
| ☁️ **Sync** | Optional Google or email account syncs favourites, recent chords and settings across devices |
| 📤 **Share** | Share links open the exact voicing; export the diagram as SVG or PNG, or the chord as a MIDI file |
| 🎼 **Full neck** | 15-fret neck view: edit notes anywhere, pluck single strings, jump the diagram to any position |
| 💻 **Wide screens** | On laptops and iPad landscape a studio panel adds strum/arpeggio buttons, string plucker, dot-label switch and one-tap quick chords (Space bar strums) |
| 🎨 **Make it yours** | Dots show notes, fingers or intervals (R 3 5); 5 themes, left-handed mode, Solfège names, adjustable visible frets, screen keep-awake |

## Use it on your phone

- **iPhone / iPad:** open the link in Safari → Share → **Add to Home Screen**.
- **Android:** open the link in Chrome → ⋮ menu → **Add to Home screen**.
- If you hear no sound on iPhone, check the silent switch is off.

The app currently needs an internet connection to load its styles and fonts.

## Firebase setup (project `chordilisor`)

1. **Authentication → Sign-in method:** enable *Email/Password* and *Google*.
2. **Authentication → Settings → Authorized domains:** add `sampatwardhan100-lab.github.io`.
3. **Firestore Database:** create a database (production mode).
4. **Firestore → Rules:** paste the contents of [`firestore.rules`](firestore.rules) and publish.

**Synced:** favourites, recent chords, sound, strum style, reverb, theme and diagram/display options.
**Kept per device:** tuning, capo, volume, visible frets and the current fretboard.

## What's new

- **v1.8.0** – Interval dot labels, string vibration on strum, full 15-fret neck with single-string plucking, shape code + bass note readout, SVG export, wide-screen studio panel
- **v1.7.0** – Account & sync: Google or email sign-in, cloud sync via Firestore, works offline and catches up later
- **v1.6.0** – 11 modelled guitar sounds, 4 strum styles, room reverb, quick sound picker
- **v1.5.0** – Proofed rebuild: new voicing engine, piano input, persistence, share links, many fixes

## Project files

- `index.html` – the whole app (HTML, CSS and JavaScript in one file)
- `firestore.rules` – Firestore security rules (each user can only access their own data)

---

Made by Sameer Patwardhan.
