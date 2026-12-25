# BandBox Remote

Version: v0.9.6

Unofficial Bluetooth remote for the JBL BandBox Solo, by Jordal EDB. Not affiliated with JBL or Harman.

Open: https://jordaledb.github.io/BandBoxRemote/

- PC, Mac, Android: Chrome or Edge
- iPhone and iPad: the Bluefy browser

Connection and effects have been used on a real BandBox Solo. The Stem AI mixer, the feedback monitor and Song to Preset are not yet tested on a Solo. The protocol and effect catalogue come from [BandBox Studio](https://github.com/opethlike/bandbox-studio) (MIT License, Copyright (c) 2026 BandBox Studio contributors). Stem AI, music volume and key commands come from [Bandbox Stagehand](https://github.com/glebb/bandbox-stagehand) (MIT License, Copyright (c) 2026 the Bandbox Stagehand contributors). The license notices are in `index.html`.

Part of the song search is the [Guitar Tone Dataset](https://guitartoneadapt.com/guitar-tone-dataset/) by GuitarToneAdapt, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: entries without sources are marked Estimate, texts are shortened, and the settings are converted to the models in the BandBox.

Song names come from the [Deezer API](https://developers.deezer.com/), with MusicBrainz and Apple as reserves. Find the song sends 12 seconds of a recording to [AudD](https://audd.io/), only when you ask for it. These services have their own terms, and a paid version of this app needs an agreement or a licence.

## Test version with Valeton GP-50

Version: v0.10.4. Open: https://jordaledb.github.io/BandBoxRemote/test/

Controls a Valeton GP-50 pedal over Bluetooth, together with the BandBox or alone. Tested against a simulated pedal, not yet on a real GP-50. Not affiliated with Valeton. The messages and the effect list come from [valeton-gp50](https://github.com/drewmerc302/valeton-gp50) (MIT License, Copyright (c) 2026 Andrew Mercurio) and [Editor GP-5 / GP-50](https://github.com/davidfalcaoneto/Editor_GP-5_GP-50) (MIT License, Copyright (c) 2026 David Falcão Neto). The license notices are in `test/index.html`.
