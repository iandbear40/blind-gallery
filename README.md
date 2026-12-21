# Human or AI? A blind gallery

A classroom activity for **Arts and AI, Chapter 1: What makes something "art"?**
Students open the page on their phones, see three pairs of works (two poems, two paintings,
two melodies), guess which one a person made, rate how much they like each, then see the
reveal and rate again. No sign-in and no names.

- Student page: https://iandbear40.github.io/blind-gallery/
- Projector view: https://iandbear40.github.io/blind-gallery/#host
- Reveal code: shown on the reveal slide of the Chapter 1 deck.

## How the class results work

The page works by itself: each phone keeps its own answers, students unlock the reveal by
typing the code from the screen, and the projector view can add show-of-hands counts.

To get **live class totals** on the projector, connect a Google Sheet once:

1. Create a Google Sheet (for example "Blind gallery votes").
2. In the Sheet: **Extensions → Apps Script**. Delete what is there and paste
   `apps-script/Code.gs` from this repository.
3. Change `HOST_PIN` near the top to a number only you know, then **Save**.
4. **Deploy → New deployment →** gear icon **→ Web app**.
   *Execute as:* **Me**. *Who has access:* **Anyone**. Click **Deploy** and authorize.
5. Copy the **Web app URL** (it ends in `/exec`) and paste it between the quotes in
   `config.js` in this repository.
6. On the projector view, type the PIN in the "Instructor PIN" box once.

If your university account doesn't offer "Anyone" in step 4, deploy the same script
from a personal Google account instead.

Each phone becomes one row in the "Votes" tab of the Sheet: a random ID, the class
session, the guesses, how sure, and liking before and after the reveal.
**New class** on the projector starts a fresh count without deleting earlier rows.

## Credits

Credits for every work, with sources and licences, appear on the page after the reveal.
The AI-made works were generated for this lesson.
