# River Region Drone Works: static site

No build step. Open `index.html` in a browser, or serve with `python3 -m http.server`.

Files: index.html, styles.css, script.js, assets/ (logo-mark.svg, logo.svg, logo-light.svg, favicon.svg)

## Before launch (also in the comment block at top of index.html)
- Replace placeholder phone `(334) 555-0100` and email `hello@riverregiondroneworks.com` (search "PLACEHOLDER").
- Credential claims (Part 107, insured, airspace authorization) must be true (search "CLAIM").
- Confirm or delete the two "starting at" prices (~$475/mo monitoring, ~$400 commercial roof).
- Never advertise thermal (Matrice 4D has none). Call mapping "survey support", never a legal survey.
- Delete the `#launch-banner` div.
- Wire the quote form: set `FORM_ENDPOINT` in script.js (Formspree) or deploy on Netlify (data-netlify already set).
