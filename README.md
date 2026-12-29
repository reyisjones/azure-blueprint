# Azure Blueprint

An interactive course that teaches Azure architecture, Infrastructure as Code (Bicep) and YAML CI/CD pipelines with step-through animated diagrams.

Plain HTML, CSS and JavaScript. No framework, no build step, no install.

## Run it

- **Quickest:** double-click `index.html`. It works straight from disk.
- **Local server (recommended while editing):**
  ```bash
  cd ArchitectureTutorial
  python3 -m http.server 8080      # then open http://localhost:8080
  ```

Keyboard: `←` `→` step · `R` replay · `Space` pause · `Ctrl K` / `Cmd K` search · `Esc` close.

The site is in **English and Spanish**: the `ES` / `EN` button in the header switches language and remembers the choice. A browser set to Spanish starts in Spanish.

Pages: the course (`#/`), lessons (`#/<lesson>/<step>`), the Playground (`#/playground`), Practice (`#/practice`), Cheatsheets (`#/cheatsheets`) and Legal, licences and privacy (`#/legal`).

Nothing is uploaded and no other website is contacted: the YAML checks run in the browser, and a strict Content Security Policy only allows the site's own files. Progress and drafts stay in the browser's local storage.

## Live site and deployment

- **Live site:** https://reyisjones.github.io/azure-blueprint/
- **Repository:** https://github.com/reyisjones/azure-blueprint

Every push to `main` publishes the site with GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

1. **Build and validate:** checks the Spanish files (`tools/check_es.js`), then `tools/build_site.js` copies only the public files into `_site/` and fails the run on a missing file, a JavaScript syntax error, a lesson that isn't loaded, a missing Content Security Policy, or anything that looks like a secret or a local path.
2. **Deploy:** publishes `_site/` to GitHub Pages, then smoke-tests the live URL (home page, scripts, styles, lessons and fonts).

Run it by hand from **Actions → Deploy to GitHub Pages → Run workflow**. Check a build locally before pushing with `node tools/build_site.js` (output in `_site/`, not tracked by Git).

One-time repository setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Security: the workflow only reads the repository; just the deploy job can write to Pages (`pages: write`, `id-token: write`). Actions are pinned to full commit SHAs, checkout doesn't keep credentials, and no secrets are needed. Tools, samples, design notes and Git files are never published.

## Folder structure

```
index.html            page shell: masthead, contents panel, search, script tags
css/fonts.css         @font-face rules for the self-hosted fonts in fonts/
css/styles.css        presentation layer: maps design tokens to every component
design/system/        DesignFactory design-system package (tokens.css is the source of every colour, font and size)
design/               DESIGN.md intent and decisions.md (reviews/ holds generated detector snapshots, not tracked by Git)
fonts/                IBM Plex Sans, IBM Plex Sans Condensed, JetBrains Mono (SIL OFL 1.1)
js/icons.js           small stroke icons used everywhere
js/course.js          course map: modules and lessons (ready or "soon")
js/diagram.js         the step-through diagram engine (SVG)
js/pipeline-graph.js  reads pipeline YAML, finds mistakes, lays out the job graph
js/playground.js      Playground page: editor, problems list, run simulator
js/playground-templates.js   generated from samples/ (see below)
js/practice-exercises.js     the 10 Practice exercises and the goal checker
js/practice.js        Practice pages: exercise list, editor, goals, your graph vs the target
js/cheatsheets.js     the 8 Cheatsheets and their page (print and copy)
js/i18n.js            language switch, T() for interface text, Spanish overlays for lessons
js/i18n-es.js         Spanish: interface, course titles, Practice and Cheatsheets
js/legal.js           Legal, licences and privacy page (#/legal), English and Spanish
js/vendor/            js-yaml 4 (MIT licence), the YAML parser
js/app.js             router, lesson layout, progress, search, theme
lessons/*.js          one file per lesson: scene + steps (English, the source)
lessons-es/*.js       Spanish text for each lesson (same structure, text only)
ROADMAP.md            phases, what was built and what is next
licenses/             licence texts for the third-party design sources
AUTHORS.md, LICENSE (CC0 1.0), THIRD_PARTY_NOTICES.md, LEGAL.md, SECURITY.md, CONTRIBUTING.md
samples/              Bicep, deploy.sh, the three pipelines, and the Playground examples
tools/make_templates.py   rebuilds the Playground examples from samples/
tools/check_es.js     checks the Spanish files line up with the English (run with node)
tools/link_es.py      adds the lessons-es/ script tags to index.html
tools/build_site.js   builds and validates the publishable site into _site/
.github/workflows/deploy.yml   GitHub Actions pipeline: validate, build and deploy to GitHub Pages
```

## How a lesson works

Each lesson file calls `AZL.registerLesson({...})` with two parts.

**1. The scene:** everything that can appear in the diagram, on a 960 × 600 canvas.

```js
scene: {
  groups: [ { id: "rg", x: 250, y: 280, w: 690, h: 300, label: "Resource group", sub: "rg-demo-dev", icon: "folder", tone: "blue" } ],
  nodes:  [ { id: "web", x: 730, y: 394, w: 186, label: "Web App", sub: "https://app-…", icon: "app", tone: "blue" } ],
  edges:  [ { id: "e-smoke", from: "smoke", to: "web", label: "HTTPS check", dashed: false, dir: "v", manual: true } ]
}
```

- `tone`: `blue`, `teal`, `purple`, `orange`, `green`, `gray` or `red`.
- `icon`: any name in `js/icons.js`.
- Edges are drawn automatically between two boxes. `dir: "h"` or `"v"` forces a side; `manual: true` means the edge only shows when its id is visible.

**2. The steps:** what changes at each step.

```js
{
  short: "Deploy",                // label under the step dot and on the Next button
  tag: "run",                     // problem | concept | code | tryit | recap | trigger | run | debug
  title: "Job 3: Azure builds the resources",
  add: ["web", "e-deploy"],       // or show: [...] to replace, remove: [...] to hide
  focus: ["deploy", "web"],       // everything else is dimmed
  flows: [{ edge: "e-deploy", kind: "deploy", dots: 3 }],   // request | response | deploy | error
  status: { deploy: "run", web: "wait" },                   // run | ok | fail | wait | skip | null
  metrics: { job: "deploy" },
  body: ["Paragraph with <b>HTML</b> allowed."],
  key: "Optional key idea.",
  code: { lang: "yaml", title: "file name", text: "on:\n  push: ..." }   // yaml | bicep | bash | text
}
```

`show`/`add`/`remove`, `status` and `metrics` carry forward from step to step. `focus` and `flows` apply to one step only.

## Add a new lesson

1. Copy an existing file in `lessons/` and rename it, for example `lessons/what-if.js`.
2. Set `id` to the matching id in `js/course.js` (here `what-if`).
3. Add `<script src="lessons/what-if.js"></script>` to `index.html`, before `js/app.js`.

The lesson unlocks in the menu, on the home page and in search automatically. Until it has a Spanish file it shows in English in both languages; see "Spanish" below.

Long node labels shrink automatically to fit their box, and on phones the drawing is shown at a readable size, scrolls sideways and pans to what each step is about (the button next to Replay switches to fit-to-screen).

## Playground

Open `#/playground` (or the Playground tab in the menu). It reads GitHub Actions, Azure DevOps and GitLab CI files and:

- draws the job graph from `needs`, `dependsOn` and stage order, with stages as boxes;
- marks problems on the graph and lists them with line numbers: YAML errors, tabs, unknown jobs in `needs` (including a display name used instead of a job id), cycles, unknown GitLab stages or `extends`, and deploy jobs with nothing before them;
- simulates a run: jobs run in parallel when they can, approval gates (`environment:` or `when: manual`) wait for Approve or Reject, and "Make a job fail" shows which jobs get skipped.

Conditions such as `if:` and `condition:` are treated as true in the simulation.

Link straight to an example with `#/playground/<id>`, for example `#/playground/bug-cycle`.

### Troubleshooting exercise — Successful deployment, failed run

Open `#/playground/azdo` or load **Azure DevOps · Azure infra (4 stages)**. The simulation runs locally. You need no Azure account or live deployment.

1. Under **Make a job fail**, select `SmokeTest`. Press **Run**, then **Approve** when the simulator pauses at `DeployInfra`.
2. Compare the last two jobs in the run log. Which job targets `environment: dev` in the [sample pipeline](samples/azure-pipelines.yml)? Predict what the environment history would show.
3. Expand **Check your answer**. Three jobs pass. The deployment to `dev` can show **Succeeded** because `DeployInfra` passed. The overall run shows **Failed** because the separate `Smoke` stage failed.

**Investigate an existing run (optional).** In Azure DevOps, open **Pipelines → Environments → dev → Deployments**. Match the deployment to its pipeline run by run number. Open **Smoke → SmokeTest → Check the website answers** and inspect the first error in the [smoke check](samples/scripts/deploy.sh). No rerun is needed.

- If the Azure CLI lookup fails or the URL is empty, verify the resource group, deployment name and `webAppUrl` output.
- If the URL is correct and the request returns HTTP 503, check the app’s startup and health logs at the time of the request.

The simulator injects a job failure. Only the actual logs can tell you which operation failed.

### Change or add an example

1. Edit or add a `.yml` file in `samples/` (find-the-bug examples live in `samples/playground/`).
2. For a new file, add a line to `ITEMS` in `tools/make_templates.py`.
3. Run `python3 tools/make_templates.py` from the project folder.

## Practice

`#/practice` lists 10 broken pipelines (GitHub Actions, Azure DevOps, GitLab CI). Each exercise shows a target graph and a list of goals that turn green as the YAML is fixed. Drafts and solved exercises are saved in the browser.

To add one, add an object to `AZL.practice` in `js/practice-exercises.js`: `start` (the broken YAML), `solution`, `hint`, and `goals`. Goal types: `clean`, `noErrors`, `after a b`, `parallel a b`, `only a [b]`, `gate a`, `jobs n` (documented at the top of the file). Check that the start fails at least one goal and the solution meets all of them, then add its Spanish text to `AZL.es.practice` in `js/i18n-es.js`.

## Cheatsheets

`#/cheatsheets/<id>` shows short reference pages: YAML, pipeline dialects, Bicep, Azure CLI, what-if symbols, debugging, KQL and OIDC. Each has a print layout and copy buttons on code. Edit them in `js/cheatsheets.js`; a block is `{ code }`, `{ table }`, `{ list }` or `{ p }`, with `half: true` to put two short code blocks side by side.

## Spanish

English is the source. Spanish is an overlay that replaces only text:

- **Interface text:** wrap the English string in `T("...")` (placeholders like `{n}` are allowed) and add the same English key with its Spanish value to `AZL.es.ui` in `js/i18n-es.js`.
- **A lesson:** `lessons-es/<id>.js` calls `AZL.registerLessonEs(id, { t, s, learn, legend, metrics, steps, nodes, edges })`. `steps` has one entry per English step (`short`, `title`, `body` with the same number of paragraphs and the same HTML tags, `key`, `code` = code title, `m` = changed metric values). `nodes` and `edges` override only the labels you list. Code is never translated.
- After any change run `node tools/check_es.js` (it must report `problems: 0`) and, for a new lesson file, `python3 tools/link_es.py`.

## Visual design

The look is defined by a DesignFactory design-system package in `design/system/`. Change colours, fonts or sizes in `design/system/tokens.css` only (both the light and the `[data-theme="dark"]` blocks), then check them on a Mac with DesignFactory next to this folder:

```bash
F=/path/to/DesignFactory                           # wherever your DesignFactory checkout lives
python3 "$F/scripts/ds-shadcn.py" design/system    # regenerate the shadcn bridge
python3 "$F/scripts/ds-validate.py" design/system  # tokens + WCAG AA contrast, must print PASS
python3 "$F/gates/detector-gate.py" index.html css # Impeccable detector, 0 P0/P1 to pass
```

The intent behind the design ("drafting sheet": paper in light mode, blueprint in dark mode) is in `design/system/DESIGN.md`; accepted trade-offs are in `design/decisions.md`.

## Licence and legal

- Public domain: the project's own code, samples and course content are dedicated to the public domain under [CC0 1.0](LICENSE). No ownership is claimed; reuse freely, no attribution needed. Third-party parts keep their own licences: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Trademarks, no-endorsement statement, authorized use of the samples, warranty and privacy: [LEGAL.md](LEGAL.md) (also shown in the app at `#/legal`).
- Security reports: [SECURITY.md](SECURITY.md). Contributions: [CONTRIBUTING.md](CONTRIBUTING.md).
- Questions, requests and complaints: **info@techtaris.net**.

Azure Blueprint is an independent open-source project created and maintained by Reyis ([github.com/reyisjones](https://github.com/reyisjones)). Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) and [AUTHORS.md](AUTHORS.md). It is not affiliated with, sponsored, endorsed or authorized by Microsoft, GitHub or GitLab.
