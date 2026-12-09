# The Agentic AI Club

**The Global Map of the AI Era.** An interactive map of who builds what in AI: 186 companies across 18 layers of the stack, from foundation models and coding agents to orchestration, protocols and compute.

**Live:** https://thabet-noob.github.io/the-agentic-ai-club/

![The Agentic AI Club](docs/preview.png)

## What's inside

Companies are rows and layers of the stack are columns:

| Group | Layers |
| --- | --- |
| Models | Closed, open-weights, media |
| Apps and agents | Chat apps, coding tools, CLIs, assistants, browsers |
| Build | Orchestrators, observability and evals, protocols and standards |
| Applied | Robotics and embodied AI, voice agents, AI security, data labeling |
| Infrastructure | Model APIs and platforms, compute and runtimes, data, search and sandboxes |

## Features

- Every product is a linked chip with a logo and a hover description. Open-weights model logos link to Hugging Face, and the source-repo icon links to GitHub.
- Sort any column A to Z with the small header arrows, filter by category or country, and search across companies and products.
- Download a PDF of the current view (the download icon at the top right). The PDF reflects the active filter and sort, so choose "Save as PDF" in the print dialog.
- Responsive: the matrix on desktop, one card per company with a pinned header on phones and tablets.
- Static and dependency-free: one HTML file, no build step.

## Run locally

Open `index.html` in a browser. Logos come from Google's favicon service, so an internet connection is needed.

## Edit the data

All data is embedded in `index.html`:

- `CO`: companies and their products per layer. `*` marks a flagship product and `~` an unconfirmed one (shown in italics).
- `CATS`: categories. `DESC`: hover descriptions. `LINKS` / `LINKS2`: product URLs.
- `GH` / `HFT`: source-repo and Hugging Face links. `WEIGHTS`: open or closed overrides for models.
- `ROUTES` / `FORCE`: which derived column a product lands in. `DOM` and `ICONS`: logos.

## Caveats

Product names, descriptions, countries and open or closed classification are editorial and partly AI-drafted. Some entries are unverified (marked `~`). Corrections are welcome through an issue or pull request.

## Hosting

GitHub Pages from the `main` branch root.

## Author

Built by [@thabet_chelligue](https://www.linkedin.com/in/thabet-chelligue-6119b217/). Released under the [MIT License](LICENSE).
