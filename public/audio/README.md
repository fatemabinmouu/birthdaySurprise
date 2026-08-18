Put one mp3 in this folder, named `song.mp3`.

That's the filename `src/config.js` expects out of the box:

    music: { enabled: true, src: '/audio/song.mp3', volume: 0.35 }

Use a different name if you like — just change `src` to match.

How it behaves: the track starts muted the moment the envelope opens, so it's
already buffered. The button at the bottom-right unmutes it. Nothing plays
out loud until she taps it — browsers block that, and it would be a rude
surprise anyway.

If no file is here, the button hides itself. Nothing breaks.

Set `enabled: false` in the config to remove the feature entirely.
