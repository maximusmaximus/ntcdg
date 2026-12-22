# NTCDG — Novel Tarot Card Deck Generator

[![CI](https://github.com/maximusmaximus/ntcdg/actions/workflows/ci.yml/badge.svg)](https://github.com/maximusmaximus/ntcdg/actions/workflows/ci.yml)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Showcase%20%26%20Docs-e6c068?logo=github)](https://maximusmaximus.github.io/ntcdg/)
[![Live Web App](https://img.shields.io/badge/Live%20App-decks.grok.me-6fd3a0)](https://decks.grok.me)
[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-3a3180)](https://github.com/maximusmaximus/ntcdg)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A modular Python toolkit, multi-user Web Studio, MCP Server, and Terminal UI for creating one-of-a-kind 78-card tarot decks with [Venice.ai](https://venice.ai) — designed around **decks made to be given away**, with precision duplex-registered print PDFs and a permanent QR code on every card back.

> **📖 GitHub Pages Showcase & Interactive Docs:** **https://maximusmaximus.github.io/ntcdg/**  
> **✦ Try the Interactive Swipeable 8-Card & 3D QR Reader Demo:** **https://maximusmaximus.github.io/ntcdg/#live-demo**  
> **🌐 Production Web Studio & Public QR Card Host:** **https://decks.grok.me**

---

## Screenshots & Visual Tour

### Web Studio — Deck Gallery & Gift Philosophy

| Landing Page & Gift-Giving Philosophy | Deck Studio (`compose_card` Art-Deco Framing) |
| :---: | :---: |
| ![NTCDG Landing Page](docs/assets/screenshots/01-landing-hero.png) | ![NTCDG Deck Studio](docs/assets/screenshots/02-deck-studio.png) |

### Artist Symbol Wizard & Transparent MCP Workbench

| 5-Step New-Deck & Artist Symbol Wizard | Interactive MCP Workbench (Live Input & Output JSON) |
| :---: | :---: |
| ![New Deck Wizard](docs/assets/screenshots/03-new-deck-wizard.png) | ![MCP Workbench](docs/assets/screenshots/04-mcp-workbench.png) |

### Duplex Print Registration & Per-Card QR Publishing

![Duplex Sheet Pair — Obverse Fronts and Mirrored QR Backs](docs/assets/screenshots/06-duplex-sheet-pair.png)
*Rendered from a single shared slot plan: Page 1 prints 2.75″ × 4.75″ tarot fronts inside 3.0″ × 5.0″ bleed with sub-millimeter crop marks and waste-area `#1`–`#4` pairing numbers; Page 2 mirrors columns horizontally (`long_edge` duplex) so every card's custom QR code aligns directly behind its own front.*

| Print & Share Studio (`decks.grok.me` Vector QR Grid) | Mobile Public QR Card Viewer |
| :---: | :---: |
| ![Print and Share QR Grid](docs/assets/screenshots/05-duplex-print-qr.png) | <img src="docs/assets/screenshots/07-mobile-qr-viewer.png" alt="Mobile QR Card Viewer" width="320"> |

### Interactive Terminal UI (`ntcdg-tui`)

![NTCDG Textual Terminal UI](docs/assets/screenshots/08-terminal-tui.svg)

---

## Features

- **Full 78-card canonical decks** — 22 Major Arcana + 56 Minor Arcana, zero duplicates
- **Two-pass artist symbol pipeline (`provide` mode)** — upload your own drawings of traditional tarot motifs; NTCDG matches them to Rider–Waite–Smith archetypes, fills any gaps in your style, and layers your artwork into cards via Venice `/image/multi-edit`
- **Raw artwork sidecars & instant frame recomposition** — unframed card art is preserved in `_unframed/` so editing a card's title re-renders the gold Art-Deco border immediately without spending API credits
- **Venice.ai text, vision & image engine** — pooled HTTP session with `429 Retry-After` and `5xx` exponential backoff, per-call mixed-model cost tracking (`UsageTracker`), and checkpointed partial-card resume
- **Precision duplex-registered CMYK PDFs** — true `2.75″ × 4.75″` tarot trim with `0.125″` bleed, sheet crop marks, printer drift calibration sheet (`±10 mm`), and card-sized companion booklet
- **Permanent per-card QR codes** — each printed reverse links to `/c/<deck-slug>/<card-slug>` (or `https://<deck-slug>.decks.grok.me/c/<card-slug>`) with mobile swipe navigation and an in-browser camera scanner
- **Full Web App + MCP Workbench + Textual TUI** — per-artist profiles with Fernet-encrypted Venice API keys, auto-generated forms for every MCP tool showing exact JSON **Input** and **Output**, event-driven SSE live job logs, and cooperative job cancellation

---

## Installation

```bash
git clone https://github.com/maximusmaximus/ntcdg.git
cd ntcdg
pip install -e ".[web,mcp]"
```

Set your Venice API key (for CLI / TUI / MCP use):

```bash
export VENICE_API_KEY="your-venice-api-key"
```

---

## Examples of Use

### 1. Guided Wizard & Full 78-Card Generation (CLI)

```bash
# Interactive guided wizard for first-time deck makers:
ntcdg --new

# Non-interactive 78-card generation with custom vibe & theme:
ntcdg --deck --name AstralLoom --cards 78 \
  --vibe "nocturnal celestial woodcut engraving, deep indigo and gold leaf" \
  --deck-prompt "Archetypes created as personal gifts for fellow travelers" \
  --analyze --generate-images

# Inspect status, API cost breakdown, or resume after an interrupted connection:
ntcdg --deck-info AstralLoom
ntcdg --deck-stats AstralLoom
ntcdg --retry-failed AstralLoom
```

### 2. Artist Two-Pass Symbol Workflow (`provide` Mode)

Draw a subset of traditional symbols yourself, check archetype coverage, let Venice complete missing symbols in your visual style, and inject your artwork into every card via two-pass generation + `/image/multi-edit`:

```json
{
  "style_prompt": "gilded celestial woodcut engraving on deep indigo handmade paper",
  "symbols": [
    {"name": "loyal small dog", "description": "A small white hound leaping beside a cliff", "image": "art/hound.png"},
    {"name": "crescent moon", "description": "Hand-inked golden crescent moon", "image": "art/moon.png"},
    {"name": "eight-pointed star", "description": "Radiant compass star in gold leaf", "image": "art/star.png"}
  ]
}
```

```bash
# Match your symbols against canonical traditional tarot archetypes:
ntcdg --match-symbols my_symbols.json

# Generate the deck in two-pass 'provide' mode, auto-completing missing archetypes:
ntcdg --deck --name AstralLoom --cards 78 \
  --symbol-mode provide \
  --symbols-file my_symbols.json \
  --complete-symbols \
  --analyze --generate-images

# Audit traditional symbol coverage across the finished deck:
ntcdg --deck-coverage AstralLoom

# Rename a card title (instantly recomposes the framed PNG from _unframed/ sidecar):
ntcdg --edit-card AstralLoom --card-num 1 --field title --value "The Starlight Wanderer"
```

### 3. Duplex Calibration, Card Back & QR Finalization

```bash
# 1. Print a 2-page duplex crosshair test sheet 2-sided and measure any back shift in mm:
ntcdg --calibration-sheet --sheet-size letter --duplex-flip long_edge

# 2. Generate a reversible symmetric card back:
ntcdg --set-back AstralLoom \
  --back-prompt "reversible gilded eight-pointed compass star on deep indigo silk"

# 3. Finalize CMYK print PDFs with per-card QR codes pointing to decks.grok.me:
export NTCDG_PUBLIC_BASE_URL="https://decks.grok.me"
ntcdg --finalize AstralLoom \
  --sheet-size letter \
  --color-mode color \
  --duplex-flip long_edge \
  --back-offset-x-mm 0.4 \
  --back-offset-y-mm -0.2

# 4. Inspect every card's permanent QR URL & export a complete ZIP bundle:
ntcdg --public-links AstralLoom
ntcdg --export AstralLoom
```

### 4. Multi-User Web App & MCP Workbench (`ntcdg-web`)

```bash
# Local development (opens http://127.0.0.1:8000, API docs at /api/docs):
NTCDG_WEB_DEV=1 NTCDG_WEB_ALLOW_LOCAL_URL=1 \
  NTCDG_PUBLIC_BASE_URL="http://127.0.0.1:8000" \
  ntcdg-web

# Production server behind HTTPS reverse proxy:
export NTCDG_WEB_SECRET="$(python3 -c 'import secrets; print(secrets.token_urlsafe(48))')"
export NTCDG_PUBLIC_BASE_URL="https://decks.grok.me"
ntcdg-web --host 127.0.0.1 --port 8000 --proxy-headers
```

### 5. MCP Server Integration (`ntcdg-mcp`)

Add `ntcdg-mcp` to Claude Desktop, Cursor, or Antigravity (`mcp.json` / `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "ntcdg": {
      "command": "ntcdg-mcp",
      "env": {
        "VENICE_API_KEY": "your-venice-api-key",
        "NTCDG_PUBLIC_BASE_URL": "https://decks.grok.me"
      }
    }
  }
}
```

Typical agent tool sequence:
1. `suggest_deck` / `estimate_cost` — plan aesthetic & API budget
2. `register_symbols` → `match_symbols` → `complete_symbols` — register artist symbol drawings and fill missing traditional motifs
3. `preview_style` — render 3 sample cards (`The Fool`, `Ace of Cups`, `The Star`) for approval before committing to 78 cards
4. `create_deck` (or `retry_failed` / `generate_single_card` / `edit_card`) — generate and refine the deck
5. `generate_back` → `duplex_calibration` → `finalize_deck` → `get_public_links` — produce registered duplex PDFs and public QR URLs

### 6. Terminal UI (`ntcdg-tui`) & Python API

```bash
ntcdg-tui
```

```python
from ntcdg.finalize import finalize_deck_report
from ntcdg.overlay import recompose_card
from ntcdg.services import audit_traditional_coverage, get_deck_summary
from ntcdg.storage import load_deck, save_deck

summary = get_deck_summary("AstralLoom")
coverage = audit_traditional_coverage("AstralLoom")
print(summary["ready_to_finalize"], coverage["traditional_coverage_percentage"])

cards = load_deck("AstralLoom")
cards[0].new_title = "The Starlight Wanderer"
recompose_card(cards[0])
save_deck(cards, "AstralLoom")

report = finalize_deck_report("AstralLoom", public_base_url="https://decks.grok.me")
print(report["duplex_pdf"], report["qr"]["deck_slug"])
```

---

## Duplex Printing & QR Reference

`ntcdg --finalize MyDeck` (or MCP `finalize_deck`) renders all print outputs from **one shared slot plan**:

| File | Use |
|------|-----|
| `MyDeck_DUPLEX_<sheet>_<color>_<flip>.pdf` | **Print 2-sided** — pages alternate front, back, front, back |
| `MyDeck_PRINT_<sheet>_<color>.pdf` | Fronts only (for print shops) |
| `MyDeck_BACKS_<sheet>_<color>_<flip>.pdf` | Backs only, identical registration |
| `MyDeck_BOOKLET.pdf` | Card-sized companion booklet of meanings |

### Public QR URL Modes

```bash
# Path mode -> https://decks.grok.me/c/<deck-slug>/<card-slug>
export NTCDG_PUBLIC_BASE_URL="https://decks.grok.me"

# Per-deck subdomain mode -> https://<deck-slug>.decks.grok.me/c/<card-slug>
export NTCDG_PUBLIC_BASE_URL="https://{deck}.decks.grok.me"
```

- Deck slugs look like `astral-loom-k7m2qx` (random DNS-safe suffix); card slugs look like `01-the-fool` (position + canonical title, so renaming a card never breaks printed QR codes).
- The public base URL is **baked into the deck on first finalize** so reprints always generate identical QR codes (pass `--rebase-url` / `rebase_url=True` to intentionally migrate).
- Localhost, private IPs, credentials, query strings, and fragments are rejected outside dev mode (`NTCDG_WEB_ALLOW_LOCAL_URL=1`).

### Web Environment Variables

| Variable | Meaning |
|----------|---------|
| `NTCDG_WEB_SECRET` | **Required** (unless dev). Signs sessions and Fernet-encrypts stored Venice keys. |
| `NTCDG_WEB_DEV` | `1` = development mode: ephemeral secret if unset, HTTP cookies, OpenAPI docs at `/api/docs`. |
| `NTCDG_WEB_DB` | SQLite path (default `<OUTPUT_DIR>/web.sqlite3`, WAL mode enabled). |
| `NTCDG_WEB_MAX_UPLOAD_MB` | Upload size limit per file (default `15`). |
| `NTCDG_WEB_WORKERS` | Background job threads (default `4`). |
| `NTCDG_WEB_ALLOW_LOCAL_URL` | Dev only: allow localhost/LAN `NTCDG_PUBLIC_BASE_URL` for testing QR codes. |
| `NTCDG_PUBLIC_*` | Public base URL for printed QR codes (`NTCDG_PUBLIC_BASE_URL`, or `NTCDG_PUBLIC_ROOT_DOMAIN` + `NTCDG_PUBLIC_SUBDOMAIN`). |

---

## Project Structure

```
ntcdg/
├── docs/                 # GitHub Pages showcase & documentation (https://maximusmaximus.github.io/ntcdg/)
│   ├── index.html        # Static showcase, visual walkthrough & copyable usage examples
│   ├── style.css         # Dark-indigo & gold responsive stylesheet
│   └── assets/           # Logo & live screenshots (Web Studio, Workbench, Duplex PDF, QR Viewer, TUI)
├── deploy/               # Production deployment templates for https://decks.grok.me
│   ├── Caddyfile         # Caddy v2 TLS & unbuffered SSE reverse proxy
│   ├── ntcdg-web.service # Hardened systemd unit
│   └── .env.production.example
├── src/ntcdg/
│   ├── models.py         # Card dataclass (canonical_title, custom display title, raw_image_path)
│   ├── config.py         # Dynamic Config paths, model registries, retry status codes
│   ├── runtime.py        # Scoped Venice key, event sink, usage tracker & cooperative job cancel
│   ├── storage.py        # Atomic deck I/O, per-deck locks, history, master .xlsx export
│   ├── services.py       # Shared deck summary & traditional coverage domain services
│   ├── symbols.py        # Traditional symbol registry, artist symbol matching & completion
│   ├── data/             # Canonical traditional_symbols.json table
│   ├── style.py          # Vision/text style extraction & per-card prompt refinement
│   ├── overlay.py        # Art-Deco card framing, _unframed/ sidecars & 2-line title fitting
│   ├── usage.py          # Per-call Venice API usage tracking & cost estimation
│   ├── venice.py         # Pooled Venice HTTP client (chat, image generate, edit, multi-edit)
│   ├── generator.py      # Checkpointed deck generation, proof sheets & interactive review
│   ├── finalize.py       # Completeness validation, CMYK conversion, booklet & finalize report
│   ├── duplex.py         # Shared slot plan, mirrored QR backs & printer calibration sheet
│   ├── public.py         # DNS-safe slugs, immutable baked base URLs & card URL builder
│   ├── mcp_server.py     # FastMCP server (`ntcdg-mcp`)
│   ├── cli.py            # CLI entry point (`ntcdg`)
│   ├── tui.py            # Textual Terminal UI (`ntcdg-tui`)
│   └── web/              # Multi-user FastAPI Web App (`ntcdg-web`)
├── tests/                # 440+ unit, edge-case, headless TUI, web & strict mypy gate tests
├── symbols.json          # Example symbol manifest
└── pyproject.toml        # Package metadata, optional extras & strict ruff/mypy configuration
```

## Production Deployment (`decks.grok.me`)

Ready-to-use reverse-proxy, systemd, and environment templates for `https://decks.grok.me` live in [`deploy/`](deploy/):

- `deploy/.env.production.example` — production environment (`NTCDG_PUBLIC_BASE_URL=https://decks.grok.me` or `https://{deck}.decks.grok.me`, `NTCDG_COOKIE_SECURE=1`, and `NTCDG_WEB_SECRET`).
- `deploy/ntcdg-web.service` — hardened systemd service running `ntcdg-web --host 127.0.0.1 --port 8000 --proxy-headers`.
- `deploy/Caddyfile` — Caddy v2 TLS termination for `decks.grok.me` with `flush_interval -1` on `/jobs/*/events` so live Server-Sent Events stream without buffering.

## Running Tests

```bash
pip install -e ".[dev,web]"
ruff check src/ tests/
mypy src/ntcdg
pytest
```

## License

MIT

---

Built with ❤️ for creative tarot deck makers — and the people they give their cards to.
