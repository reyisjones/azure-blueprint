AZL.registerLesson({
  id: "yaml-bugs",
  title: "Common YAML Bugs",
  subtitle: "Five mistakes that break pipelines, and what each one looks like in the graph.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "bug", label: "Bug", icon: "x" },
    { id: "yaml", label: "Valid YAML?", icon: "doc" },
    { id: "symptom", label: "Symptom", icon: "eye" }
  ],
  legend: [{ kind: "fail", label: "problem" }, { kind: "wait", label: "skipped / never starts" }, { kind: "request", label: "starts too early" }],

  learn: [
    { text: "Spot a missing needs in the graph", step: 2 },
    { text: "Use job ids, not display names", step: 4 },
    { text: "Catch a key at the wrong indentation", step: 5 },
    { text: "Recognize a cycle", step: 6 },
    { text: "Why tabs break YAML", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [],
    nodes: [
      { id: "lint", x: 30, y: 200, w: 190, label: "lint", sub: "1 - Lint Bicep", icon: "search", tone: "blue" },
      { id: "preview", x: 270, y: 200, w: 190, label: "preview", sub: "2 - What-if", icon: "eye", tone: "blue" },
      { id: "deploy", x: 510, y: 200, w: 190, label: "deploy", sub: "3 - Deploy", icon: "flag", tone: "orange" },
      { id: "smoke", x: 750, y: 200, w: 190, label: "smoke", sub: "4 - Smoke test", icon: "pulse", tone: "green" },
      { id: "ghost", x: 510, y: 420, w: 190, label: "“3 - Deploy”", sub: "no such job id", icon: "x", tone: "red", ghost: true }
    ],
    edges: [
      { id: "e1", from: "lint", to: "preview", dir: "h" },
      { id: "e2", from: "preview", to: "deploy", dir: "h", manual: true },
      { id: "e3", from: "deploy", to: "smoke", dir: "h", manual: true },
      { id: "e-ghost", from: "ghost", to: "smoke", dashed: true, manual: true },
      { id: "e-loop", from: "smoke", to: "lint", loop: true, broken: true, manual: true }
    ]
  },

  steps: [
    {
      short: "Overview", tag: "problem",
      title: "Valid YAML can still be a broken pipeline",
      show: ["lint", "preview", "deploy", "smoke", "e2", "e3"],
      metrics: { bug: "none", yaml: "yes", symptom: "—" },
      body: [
        "Here is the healthy pipeline: one straight chain. Keep this picture in mind.",
        "Some bugs stop the file from being read at all. Others are perfectly valid YAML and only show up as a wrong graph. We'll see both."
      ]
    },
    {
      short: "Missing needs", tag: "debug",
      title: "Bug 1: a missing needs",
      remove: ["e2"],
      status: { deploy: "fail" },
      focus: ["deploy", "lint"],
      metrics: { bug: "missing needs", yaml: "yes", symptom: "deploy starts at once" },
      body: [
        "One deleted line, <code>needs: preview</code>, and deploy now has <b>no arrow coming in</b>. It starts at the same moment as lint, before anyone has read the what-if.",
        "The file is valid, so no tool complains. Only the graph shows it."
      ],
      code: { lang: "yaml", title: "azure-infra.yml", text: "  deploy:\n    name: 3 - Deploy\n    # needs: preview   <-- missing\n    environment: dev" },
      key: "A deploy job with no incoming arrow is almost always a bug."
    },
    {
      short: "Fixed", tag: "recap",
      title: "Fixed: one chain again",
      add: ["e2"],
      status: { deploy: null },
      flows: [{ edge: "e2", kind: "deploy", dur: 1.3 }],
      metrics: { bug: "fixed", symptom: "—" },
      body: [
        "Put <code>needs: preview</code> back and the arrow reappears. Compare the graph with the picture you expect after every change to the dependencies."
      ]
    },
    {
      short: "Name vs id", tag: "debug",
      title: "Bug 2: a display name in needs",
      remove: ["e3"],
      add: ["ghost", "e-ghost"],
      status: { smoke: "fail" },
      focus: ["ghost", "smoke", "deploy", "e-ghost"],
      metrics: { bug: "unknown job", yaml: "yes", symptom: "run won't start" },
      body: [
        "<code>needs</code> takes the job <b>id</b> (<code>deploy</code>), not the display <b>name</b> (<code>3 - Deploy</code>). With the name, smoke points at a job that doesn't exist.",
        "GitHub rejects the workflow file and the run never starts. The error mentions an unknown job."
      ],
      code: { lang: "yaml", title: "azure-infra.yml", text: "  smoke:\n    needs: 3 - Deploy   # wrong: display name\n    needs: deploy       # right: job id" }
    },
    {
      short: "Indentation", tag: "debug",
      title: "Bug 3: a key at the wrong level",
      remove: ["ghost", "e-ghost"],
      add: ["e3"],
      resetStatus: true,
      status: { deploy: "fail" },
      focus: ["deploy"],
      metrics: { bug: "indentation", yaml: "yes", symptom: "file rejected" },
      body: [
        "Indented two extra spaces, <code>needs</code> now belongs to the <b>step</b>, not the job. A step has no <code>needs</code> key, so GitHub reports an unexpected value.",
        "In YAML the indentation is the structure. A structure view shows the key under the wrong parent."
      ],
      code: { lang: "yaml", title: "azure-infra.yml", text: "  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - run: bash scripts/deploy.sh deploy\n        needs: preview      # wrong: inside the step\n    needs: preview          # right: a job key" }
    },
    {
      short: "Cycle", tag: "debug",
      title: "Bug 4: jobs waiting for each other",
      add: ["e-loop"],
      resetStatus: true,
      status: { lint: "wait", preview: "wait", deploy: "wait", smoke: "wait" },
      focus: ["lint", "preview", "deploy", "smoke", "e-loop", "e1", "e2", "e3"],
      metrics: { bug: "cycle", yaml: "yes", symptom: "nothing can start" },
      body: [
        "If lint gets <code>needs: smoke</code>, every job waits for another job in the loop. Nothing can ever start.",
        "In the graph a cycle is an arrow that goes <b>backwards</b>. Platforms reject the file when they detect it."
      ],
      code: { lang: "yaml", title: "azure-infra.yml", text: "  lint:\n    needs: smoke   # smoke needs deploy... which needs lint" }
    },
    {
      short: "Tabs", tag: "debug",
      title: "Bug 5: a tab character",
      remove: ["e-loop"],
      resetStatus: true,
      status: { lint: "fail", preview: "fail", deploy: "fail", smoke: "fail" },
      focus: null,
      metrics: { bug: "tab", yaml: "no", symptom: "no graph at all" },
      body: [
        "YAML only allows <b>spaces</b> for indentation. One tab, often pasted from somewhere else, makes the whole file unreadable.",
        "There is no graph to look at, just a parse error with a line number. Set your editor to insert spaces."
      ],
      code: { lang: "text", title: "typical error", text: "found character '\\t' that cannot start any token\n  (or) bad indentation of a mapping entry (line 21)" }
    },
    {
      short: "Practice", tag: "tryit",
      title: "Find the bugs yourself",
      resetStatus: true,
      focus: null,
      metrics: { bug: "your turn", yaml: "—", symptom: "—" },
      body: [
        "The Playground has a broken pipeline for each case. Load one, look at the graph and the Problems list, and fix the file until the graph is a single chain.",
        "<a href=\"#/playground/bug-missing\">Deploy starts too early</a> · <a href=\"#/playground/bug-name\">Smoke never runs</a> · <a href=\"#/playground/bug-cycle\">The run never starts</a> · <a href=\"#/playground/bug-stage\">GitLab rejects the file</a>"
      ]
    }
  ]
});
