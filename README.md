# Innovate@DIAB

The website for **Innovate@DIAB**, the [Hack Club](https://hackclub.com) at Dubai International Academy Al Barsha.

**Live site:** https://innovatediab.dino.icu  
**Project gallery:** https://innovatediab-gallery.dino.icu

> Build. Create. Innovate.

## What's on the site

- **Hero** with a scrolling strip of photos from our meetings and a countdown to the next Wednesday meeting
- **About** with live stats that count up as you scroll
- **Team** cards that flip over to show each person's bio
- **Projects**: three random approved projects pulled live from the gallery on every visit
- **Events**, **FAQ** and **Join** (DIAB students and students from other schools)
- **Inno**, our brain mascot: walks around the edges of the screen, talks when you click it, can be dragged and dropped, and squishes when you double-click it
- **External sign-up form** (`signup.html`) that saves to the club's Google Sheet, with confetti when it sends
- A **404 page** for links that don't exist

## Files

| File | What it is |
|---|---|
| `index.html` | The main page |
| `style.css` | All the styling (colours are at the top in `:root`) |
| `script.js` | Photos, team, countdown, Inno, stats and live projects |
| `signup.html` | Sign-up form for students from other schools |
| `404.html` | "This page didn't ship yet" page |
| `images/meetings/` | Photos for the scrolling strip |
| `images/team/` | Team photos (file name = the third item in each `team` line in `script.js`) |
| `CNAME` | The custom domain for GitHub Pages (on the `gh-pages` branch) |

## Common edits

- **Add or change a team member:** edit the `team` list at the top of `script.js` and add their photo to `images/team/`.
- **Add a meeting photo:** put it in `images/meetings/` and add its name (without `.jpg`) to the `photos` list in `script.js`.
- **Change the stats:** edit the `data-to` numbers in the About section of `index.html`.
- **Give Inno new lines:** add to the `lines` list in `script.js`.
- **Change colours:** edit the variables at the top of `style.css`.

## Running it locally

No build step: it's plain HTML, CSS and JavaScript. Open the folder in VS Code and use the **Live Server** extension (right-click `index.html` → *Open with Live Server*).

## Publishing

Work happens on `main`; the live site is served by GitHub Pages from the `gh-pages` branch (which also holds `CNAME` and the old site in `legacy/`). To publish, commit and push `main`, then copy the files onto `gh-pages`:

```bash
git push origin main
git checkout gh-pages
git pull origin gh-pages
git checkout main -- index.html style.css script.js signup.html 404.html images
git commit -m "Update site"
git push origin gh-pages
git checkout main
```

The live site updates a minute or two after the push. Never force-push `gh-pages`: it would remove `CNAME` and take the custom domain down.

## Join us

- **DIAB students:** Wednesdays at lunchtime, Mr. Razzaq's room (F26). [Sign up](https://forms.cloud.microsoft/r/DDFd4ajd7E)
- **Other schools:** Fridays on Zoom. [Sign up](https://innovatediab.dino.icu/signup.html)

Instagram [@innovateat_diab](https://www.instagram.com/innovateat_diab/) · TikTok [@innovatediab](https://www.tiktok.com/@innovatediab) · YouTube [@InnovateDIAB](https://www.youtube.com/@InnovateDIAB)

Made with 💚 by the Innovate@DIAB team. A proud member of Hack Club.
