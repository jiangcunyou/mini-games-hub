# Mini Games Hub

A static website with small HTML5 games—run locally or deploy to Netlify / GitHub Pages.

## Run locally

From this folder:

```bash
cd mini-games-hub
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Deploy (Netlify)

1. Push this folder to a new GitHub repository.
2. In [Netlify](https://www.netlify.com): **Add new site** → Import from Git (or drag-and-drop this folder).
3. Build command: *(none)*. Publish directory: `/` (repository root).

## Deploy (GitHub Pages)

Repository → **Settings** → **Pages** → Source: branch `main`, folder `/ (root)`.

## Games

| Slug | Description |
|------|-------------|
| `games/snake/` | Classic Snake (keyboard arrows) |
| `games/memory/` | Flip cards to find pairs |
| `games/slide-puzzle/` | Sliding tile puzzle |

All games run entirely in the browser; no server required.
