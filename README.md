# allgraphic.net

Website of All Graphic Services Corp (Allgraphic): packaging, branding, web and AI product photography.

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `work.html` | Portfolio page |
| `send-quote.php` | Quote form handler (sends to jramirez@allgraphic.net with PHP `mail()`) |
| `css/` | `style.css` (site), `work.css` (portfolio) |
| `js/` | `main.js` (site), `work.js` (portfolio) |
| `images/` | Logo, portfolio and project images |
| `video/` | Project launch videos |

## Hosting

Published on HostGator (PHP is required for the quote form). The files in this repository are the ones uploaded to the site's public folder.

## Source

Imported on 2026-12-05 from Google Drive: AGS / WEB / AGS-WEB2026 / Site (Dreamweaver `_notes` folders left out).

## Publishing

`.cpanel.yml` tells cPanel (account `allgraph`) to copy the site files into `public_html`. To publish a change pushed to `main`: cPanel → Git Version Control → Manage → Pull or Deploy → **Update from Remote**, then **Deploy HEAD Commit**. Files not in this repository (other folders in `public_html`) are left untouched.
