# Arabic lead-magnet PDFs (29 Nov 2026)

Sources for the two Arabic PDFs served from `client/public/downloads/`:

- `places-office-search-checklist-ar.pdf` ← `checklist-ar.html` (Arabic twin of `checklist-en.html`).
- `cairo-developer-survey-2026-ar.pdf` ← `build_ar.py` (reads `tables.json`, extracted from the English Canva PDF, and writes `survey-ar.html` with `style.css`).

To rebuild: copy `script/fonts/*.ttf` and the PLACES logo (`places-logo.png`) next to the HTML, then print with headless Chrome:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
      --allow-file-access-from-files --virtual-time-budget=6000 --print-to-pdf=OUT.pdf "file://$PWD/FILE.html"

If the English survey is updated in Canva, re-extract `tables.json` (pdfplumber, one table per page) and re-run `build_ar.py`.
