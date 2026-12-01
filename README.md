# Chordilisor

Precision chord analyser for guitar, ukulele, bass and mandolin, in a single HTML file.

**Live app:** https://sampatwardhan100-lab.github.io/Chordilisor/

## Features
- Tap notes on the fretboard, type a chord (`Am7`, `D/F#`, `C6/9`, `F♯m7♭5`) or a note list (`C E G`), or use the 2-octave piano
- Chord name, formula with correctly spelled degrees, slash chords and alternate names
- Playable voicing search (up to fret 15, barre-aware fingering), ordered by most common or by CAGED position
- CAGED explorer, chord library, transpose, capo helper, substitutions and compatible scales
- 11 modelled guitar sounds (Karplus-Strong synthesis), 4 strum styles and room reverb
- Themes, left-handed mode, Solfège, favourites and history saved on the device
- Optional account (Google or email) that syncs favourites, recent chords and sound/display settings across devices (Firebase)
- Export diagram as PNG or the chord as a MIDI file; share links open the exact voicing

## Run it
Open `index.html` in any modern browser. It currently loads Tailwind CSS and Google Fonts from the internet.

## Firebase setup (project `chordilisor`)
1. **Authentication → Sign-in method:** enable *Email/Password* and *Google*.
2. **Authentication → Settings → Authorized domains:** add `sampatwardhan100-lab.github.io`.
3. **Firestore Database:** create a database (production mode).
4. **Firestore → Rules:** paste the contents of `firestore.rules` and publish.

Synced: favourites, recent chords, sound, strum style, reverb, theme and diagram/display options.
Kept per device: tuning, capo, volume, visible frets and the current fretboard.

## Versions
- **v1.7.0** – Account & sync: Google or email sign-in, cloud sync via Firestore, works offline and catches up later
- **v1.6.0** – 11 modelled guitar sounds, 4 strum styles, room reverb, quick sound picker
- **v1.5.0** – Proofed rebuild: new voicing engine, piano input, persistence, share links, many fixes
