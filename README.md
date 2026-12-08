# The Agentic AI Club

A static, dependency-free map of the AI landscape: who builds what, across 186 companies and the layers of the stack (closed, open-weights and media models, chat apps, coding tools, CLIs, assistants, browsers, orchestrators, observability, protocols, model APIs, compute, data/sandboxes, robotics, voice agents, AI security, and data labeling).

**Live site:** https://thabet-noob.github.io/agentic-llm/

## Pages

| File | Description |
| --- | --- |
| `one-pager.html` | **The Agentic AI Club** (home page). A dense matrix with companies as rows and layers as columns. Models are split into closed, open-weights and media. Columns can be shown or hidden (Browser, Observability and Protocols are off by default), and the company column stays pinned when scrolling sideways. Each product is a linked chip with a logo and a hover description. Filter by category or country, search, and sort. |
| `ai-landscape.html` | The original card-based view of the same companies, with search, legend filters, region and license filters, and a light/dark theme. |
| `index.html` | Redirects to `one-pager.html`. |

## Usage

Open either HTML file in a browser. There is no build step and no server is needed. Logos are fetched from Google's favicon service, so they need an internet connection.

## Data

Company and product data is embedded in each HTML file, so edit them directly:

- `one-pager.html`: `LAYERS` and `CO` (companies and products), `CATS` (categories), `DESC` (hover descriptions), `LINKS`/`LINKS2` (product URLs), `GH` (source-repo / Hugging Face icon links), `WEIGHTS` (explicit open/closed overrides), `ROUTES` (which products land in the derived columns), `DOM` (logo domain per company, required for each new company) and `ICONS` (per-product logo overrides).
- `agentic-club.pdf`: the full matrix (all columns) as one long page. Card layout, no sideways scrolling. Regenerate with `node scripts/make-pdf.js agentic-club.pdf`; the same layout is at `one-pager.html?cards` (needs `puppeteer-core` and Chrome; edit the Chrome path in the script if needed).
- `cheatsheet.html`, `agentic-club-cheatsheet.pdf` (matrix) and `agentic-club-cheatsheet-cards.pdf`: every company and product on one dense page, matrix by default with a Cards toggle, with clickable logos, product, GitHub and Hugging Face links. Generated from the data in `one-pager.html`: rerun `node scripts/build-cheatsheet.js` after any data change.
- Product markers: `*` marks a flagship product and `~` marks an unconfirmed one (shown faded and italic).

## Caveats

- Product descriptions were AI-drafted and not individually verified, especially for recent products.
- Some country, open/closed model classification and product details are editorial judgments and may be wrong.

## Hosting

Served with GitHub Pages from the `main` branch root.
