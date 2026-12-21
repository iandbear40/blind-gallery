# Human or AI? A blind gallery

A classroom activity for **Arts and AI, Chapter 1: What makes something "art"?**
Students open the page on their phones, see three pairs of works (two poems, two paintings,
two melodies), guess which one a person made, rate how much they like each, then see the
reveal and rate again. No sign-in and no names.

- Student page: https://iandbear40.github.io/blind-gallery/
- Instructor links: `teacher.html#start/<PIN>` (QR code and countdown) and
  `teacher.html#results/<PIN>` (class results). The ready-made links with your PIN are on
  slides 9 and 13 of the Chapter 1 deck; don't post them for students.

## How a class runs

1. Click **Start the vote** (slide 9). The projector shows the QR code, a 10-minute countdown
   and how many phones have sent answers. Add `/15` to the end of the link for 15 minutes.
2. Students vote on their phones; no sign-in, no names.
3. When the countdown ends (or you click **End voting now**), voting closes and every phone
   sends what it has.
4. Click **Show class results** (slide 13, or the button on the countdown screen). The projector
   shows who made each work and how the class voted, and every phone shows the answers so
   students can rate each work again. Liking before and after the reveal updates live.

Open the start link again for the next section: it begins a new count. Earlier votes stay in
the Sheet. If you reopen it after closing but before showing results, it keeps the current class.

## The Google Sheet

Votes go to a Google Sheet through `apps-script/Code.gs` (Extensions → Apps Script, deployed as
a web app: Execute as Me, access Anyone). Set `HOST_PIN` in the script; its web app URL goes in
`config.js`. Each phone is one row in the "Votes" tab: a random ID, the class session, the
guesses, how sure, and liking before and after the reveal. If you edit the script, use
Deploy → Manage deployments → New version so the URL stays the same.

## Credits

Credits for every work, with sources and licences, appear on the page after the reveal.
The AI-made works were generated for this lesson.

## Generative AI Art Studio (Chapter 4)

A prompt builder for the Chapter 4 image lab: students pick a subject and a style, make the
artist's decisions (composition, lighting, color, texture, medium, emotion, intention), copy the
prompt into any image generator, then change one decision at a time and keep an experiment log.
Everything runs in the browser; nothing is sent anywhere.

- Student page: https://iandbear40.github.io/blind-gallery/studio/

## AI Music Studio (Chapter 6)

A song-brief builder for the Chapter 6 music lab: students pick a theme and a genre, make the
producer's decisions (tempo, key and mode, instruments, voice, mood, sound, purpose), hear a
browser-made sketch of the tempo and key, copy the brief as a sentence or as style tags, write
lyrics in a section-tag scaffold, then change one decision at a time and keep a listening log.
Everything runs in the browser; nothing is sent anywhere, and no AI model runs on the page.

- Student page: https://iandbear40.github.io/blind-gallery/music-studio/
