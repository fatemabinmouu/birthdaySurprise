Put her photos in this folder.

Then open `src/config.js`, find the `gallery.items` list, and set each `src`:

    { src: '/photos/goa-2023.jpg', caption: 'That trip.', ratio: 'landscape' },

The path always starts with `/photos/` — that maps to this folder.

`ratio` is one of `portrait`, `landscape`, `square`. It shapes the frame; the
photo is cropped to fill it, centred.

Any item left with `src: ''` shows a labelled placeholder block instead, so
the page still looks composed while you're gathering photos.

A note on file size: phone photos are often 4–8 MB each, which is slow over
mobile data. Resizing them to about 1600px on the long edge before dropping
them in here makes the site load noticeably faster and looks identical.
