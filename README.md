# Lit

A dark, minimal art wall that fills your screen with public-domain artworks
from the Cleveland Museum of Art. Hover over a piece to bring it forward,
click it to see the title, artist and a fun fact.

<img width="1595" height="1010" alt="Screenshot 2026-12-23 at 1 13 58 PM" src="https://github.com/user-attachments/assets/bb5c12b9-5e55-4a79-ab63-69f3c8ec1a55" />

**Live site:** https://lit-snowy.vercel.app/

## Features

- Fills the wall with as many artworks as fit your screen
- Hover to highlight, click to open a detail popup
- "+" button loads 100 more artworks
- Shows "Artist unknown" or a fallback message when details are missing

## How it works

The page calls the [Cleveland Museum of Art Open Access API](https://openaccess-api.clevelandart.org/)
and requests only artworks that have an image and are released under CC0.
It uses `skip` to fetch the next batch each time you load more.

## Built with

- HTML
- CSS (grid layout, `<dialog>` popup)
- JavaScript (`fetch`, async/await)

## Run it locally

No build step or install needed.

1. Clone the repo:
   git clone https://github.com/senuj05/lit.git
2. Open `index.html` in your browser.

## Credits

Artwork images and data come from the Cleveland Museum of Art's
Open Access program and are released under CC0 (public domain).

## What I learned

- Fetching data from a public API and rendering it with the DOM
- Using the `<dialog>` element for modals
- Handling missing data in API responses
