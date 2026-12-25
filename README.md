# BandBox Remote

Version: v0.9.19

Unofficial Bluetooth remote for the JBL BandBox Solo, by Jordal EDB. Not affiliated with JBL or Harman.

Open: https://jordaledb.github.io/BandBoxRemote/

- PC, Mac, Android: Chrome or Edge
- iPhone and iPad: the Bluefy browser

Connection and effects have been used on a real BandBox Solo. The Stem AI mixer, the feedback monitor and Song to Preset are not yet tested on a Solo. The protocol and effect catalogue come from [BandBox Studio](https://github.com/opethlike/bandbox-studio) (MIT License, Copyright (c) 2026 BandBox Studio contributors). Stem AI, music volume and key commands come from [Bandbox Stagehand](https://github.com/glebb/bandbox-stagehand) (MIT License, Copyright (c) 2026 the Bandbox Stagehand contributors). The license notices are in `index.html`.

Part of the song search is the [Guitar Tone Dataset](https://guitartoneadapt.com/guitar-tone-dataset/) by GuitarToneAdapt, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: entries without sources are marked Estimate, texts are shortened, and the settings are converted to the models in the BandBox.

Song names come from the [Deezer API](https://developers.deezer.com/), with MusicBrainz and Apple as reserves. Find the song sends 12 seconds of a recording to [AudD](https://audd.io/), only when you ask for it. These services have their own terms, and a paid version of this app needs an agreement or a licence.

Music mode uses commands listed by Bandbox Stagehand, and the layout of the equalizer comes from [OpenJBL](https://github.com/NiceDayZc/openjbl) (MIT License, Copyright (c) 2026 OpenJBL contributors). The equalizer, the volume, the knob and the button with three lines are tried on a real BandBox Solo.

Connect Spotify uses the [Spotify Web API](https://developer.spotify.com/documentation/web-api) with PKCE. The Client ID is public, there is no secret, and the login stays in the browser. Not made by or linked to Spotify.
