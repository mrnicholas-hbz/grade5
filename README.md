# Grade 5 Math · Hamdan Bin Zayed School

Lesson videos, slides and quizzes for Mr. Ramsey's Grade 5 Math class (Term 2, Reveal Math Grade 5, Volume 2, Units 8 to 10).
Students choose their class and log in with a code. The site never asks for a name. Codes and progress are kept in Mr. Ramsey's private Google Sheet, never in this repo.

- `index.html` + `data.js`: the website (add a lesson by filling its entry in `data.js`)
- `assets/`: logo, cartoon, and each lesson's video, slides and PDF
- `tools/`: the scripts that build the slides, videos and quiz data. Each lesson is one file in `tools/lessons/`.

To change a lesson: edit its file in `tools/lessons/`, then run `python3 tools/build.py check 8-1`, then `slides`, `voice`, `video` and `data` the same way.
Write fractions as `{3/4}` and mixed numbers as `2{3/4}`. `check` tests every equation and every quiz answer.
Needs: cairocffi, kokoro-onnx, sherpa-onnx, arabic-reshaper, python-bidi, Pillow, ffmpeg, and the fonts Lexend, Josefin Sans and Noto Naskh Arabic.

## Logins and tracking
`tools/tracker/Code.template.gs` is the script that runs inside the private Google Sheet. The public copy has no codes in it. **Never commit login codes: this repo is public.**
`TRACKER_URL` and `CLASSES` in `data.js` connect the site to the Sheet. With `TRACKER_URL = ""` the site runs with no logins and saves progress in the browser.
To add a student or change a code, edit the Login Code column on the class tab. Keep the animal the same and the progress stays.

## Quiz music
Made in the browser (no audio files), off by default, one track per quiz level. The code starts at `/* background quiz music` in `index.html`. `MUS_VOL` sets the volume.
