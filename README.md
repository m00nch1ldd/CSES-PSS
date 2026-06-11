# CSES_PSS

Static CSES Problem Set Solutions section for `m00nch1ldd.github.io/CSES_PSS`.

## What is included

- Homepage, category pages, problem pages, search, filters, and progress tracking.
- Official CSES catalog data for the current full problem set.
- Structured solution entries in `assets/solutions.js`, including imported entries from `CSES-Solutions-main`.
- Reusable renderer in `assets/app.js`.
- C++17 code blocks with copy buttons, expand controls, and line numbers.
- Optional local C++17 runner backend for custom input tests.
- Dark/light mode matching the MkDocs Material style of the main site.

## Local preview

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/`.

## Local C++ runner

Open a second terminal:

```bash
cd runner
npm start
```

The frontend reads `assets/config.js`, which points to:

```js
window.CSES_RUNNER_ENDPOINT = "http://127.0.0.1:8787/run";
```

With both servers running, problem pages can compile and run the displayed C++17 solution against custom input.

Do not expose `runner/server.js` directly on the public internet without a real sandbox/container boundary. It executes submitted C++ code and is intended for local development. For production, deploy a sandboxed runner service separately and change `assets/config.js` to that HTTPS endpoint.

## Current coverage

- Official catalog: 400 tasks across 18 CSES categories.
- Integrated solutions: 330 tasks.
- Remaining tasks: 70.

Imported entries keep a `source` field pointing back to their local `CSES-Solutions-main/...` file. Hand-authored entries can omit that field.

## Refreshing the official catalog

```bash
node tools/sync-cses.mjs
```

The sync script reads `https://cses.fi/problemset/` and rewrites `assets/catalog.js`.

## Adding a solution

Add an entry to `window.CSES_SOLUTIONS` in `assets/solutions.js` using the CSES task id:

```js
"1068": {
  difficulty: "Easy",
  summary: "...",
  crux: "...",
  explanation: ["..."],
  timeComplexity: "O(...)",
  memoryComplexity: "O(...)",
  code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    return 0;
}`
}
```

The page, search index, and progress tracker update automatically.
