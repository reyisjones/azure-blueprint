AZL.registerLesson({
  id: "github-actions",
  title: "GitHub Actions",
  subtitle: "Where the workflow file lives, what starts it, where jobs run, and how secrets and approvals fit in.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "concept", label: "Concept", icon: "book" },
    { id: "where", label: "Where you set it", icon: "gear" }
  ],
  legend: [{ kind: "request", label: "event / call" }, { kind: "deploy", label: "job order" }, { kind: "run", label: "running" }, { kind: "ok", label: "passed" }],

  learn: [
    { text: "Where workflow files live and what triggers them", step: 2 },
    { text: "How runners, jobs and steps relate", step: 4 },
    { text: "Where secrets, variables and permissions go", step: 6 },
    { text: "How environments add an approval", step: 7 },
    { text: "How to read and re-run a workflow run", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "runners", x: 300, y: 24, w: 380, h: 552, label: "GitHub-hosted runners", sub: "ubuntu-latest", icon: "server", tone: "gray" }
    ],
    nodes: [
      { id: "repo", x: 24, y: 60, w: 240, label: "Repository", sub: "MY-ORG/my-azure-app", icon: "git", tone: "gray" },
      { id: "wf", x: 24, y: 230, w: 240, label: ".github/workflows/", sub: "azure-infra.yml", icon: "doc", tone: "purple" },
      { id: "event", x: 24, y: 400, w: 240, label: "Event", sub: "push · pull_request · manual", icon: "flag", tone: "orange" },
      { id: "lint", x: 330, y: 80, w: 320, label: "lint", sub: "checkout → deploy.sh lint", icon: "search", tone: "blue" },
      { id: "preview", x: 330, y: 205, w: 320, label: "preview", sub: "azure/login → whatif", icon: "eye", tone: "blue" },
      { id: "deploy", x: 330, y: 330, w: 320, label: "deploy", sub: "environment: dev", icon: "rocket", tone: "orange" },
      { id: "smoke", x: 330, y: 455, w: 320, label: "smoke", sub: "deploy.sh smoke", icon: "pulse", tone: "green" },
      { id: "secrets", x: 716, y: 160, w: 228, label: "Secrets & variables", sub: "AZURE_CLIENT_ID …", icon: "key", tone: "purple" },
      { id: "env", x: 716, y: 330, w: 228, label: "Environment: dev", sub: "required reviewers", icon: "shield", tone: "orange" }
    ],
    edges: [
      { id: "e-repo", from: "repo", to: "wf", dir: "v", manual: true },
      { id: "e-ev", from: "event", to: "wf", dir: "v", label: "on:", manual: true, labelDx: 20, labelDy: 4 },
      { id: "e-start", from: "wf", to: "lint", dir: "h", label: "starts", manual: true },
      { id: "e1", from: "lint", to: "preview", dir: "v", manual: true },
      { id: "e2", from: "preview", to: "deploy", dir: "v", manual: true },
      { id: "e3", from: "deploy", to: "smoke", dir: "v", manual: true },
      { id: "e-sec", from: "secrets", to: "preview", dir: "h", label: "secrets.*", labelDy: 16, manual: true },
      { id: "e-env", from: "env", to: "deploy", dir: "h", label: "approval", manual: true }
    ]
  },

  steps: [
    {
      short: "The file", tag: "concept",
      title: "Workflows live in .github/workflows/",
      show: ["repo", "wf", "e-repo"],
      metrics: { concept: "workflow", where: "repo files" },
      body: [
        "Every <code>.yml</code> file in <code>.github/workflows/</code> is a separate <b>workflow</b>. GitHub finds it automatically; there's nothing to register.",
        "The file runs from the branch or commit that triggered it, so a change to the workflow is reviewed in the same pull request as the code."
      ]
    },
    {
      short: "Triggers", tag: "code",
      title: "on: decides which events start a run",
      add: ["event", "e-ev"],
      focus: ["event", "wf", "e-ev"],
      flows: [{ edge: "e-ev", kind: "request", dur: 1.3 }],
      metrics: { concept: "trigger", where: "on:" },
      body: [
        "Common events: <code>push</code> and <code>pull_request</code> (with branch filters), <code>workflow_dispatch</code> for a manual <b>Run workflow</b> button, and <code>schedule</code> for cron.",
        "Add <code>paths</code> filters to start the infrastructure workflow only when <code>infra/**</code> changes."
      ],
      code: { lang: "yaml", title: "azure-infra.yml", text: "on:\n  push:\n    branches: [main]\n    paths: ['infra/**', 'scripts/**']\n  pull_request:\n    branches: [main]\n  workflow_dispatch:" }
    },
    {
      short: "Runners", tag: "concept",
      title: "Each job runs on its own runner",
      add: ["runners", "lint", "e-start"],
      status: { lint: "run" },
      focus: ["runners", "lint", "wf", "e-start"],
      flows: [{ edge: "e-start", kind: "request", dur: 1.3 }],
      metrics: { concept: "job + runner", where: "runs-on:" },
      body: [
        "<code>runs-on: ubuntu-latest</code> asks for a fresh GitHub-hosted Linux machine. The Azure CLI is already installed on it.",
        "Teams with network restrictions can register <b>self-hosted runners</b> and target them with labels instead."
      ]
    },
    {
      short: "Steps", tag: "code",
      title: "Steps: uses an action, or run a command",
      focus: ["lint"],
      status: { lint: "ok" },
      metrics: { concept: "step", where: "steps:" },
      body: [
        "<code>uses</code> runs a reusable <b>action</b> such as <code>actions/checkout@v4</code>; <code>run</code> runs shell commands. Steps share the job's machine and files.",
        "Pin actions to a version (<code>@v4</code>) or, for stricter security, to a full commit SHA."
      ],
      code: { lang: "yaml", title: "lint job", text: "lint:\n  runs-on: ubuntu-latest\n  steps:\n    - uses: actions/checkout@v4\n    - name: Build and lint Bicep\n      run: bash scripts/deploy.sh lint" }
    },
    {
      short: "needs", tag: "concept",
      title: "needs turns jobs into a chain",
      add: ["preview", "deploy", "smoke", "e1", "e2", "e3"],
      status: { preview: "run" },
      focus: ["lint", "preview", "deploy", "smoke", "e1", "e2", "e3"],
      flows: [{ edge: "e1", kind: "deploy", dur: 1.2 }],
      metrics: { concept: "dependencies", where: "needs:" },
      body: [
        "<code>needs</code> makes preview wait for lint, deploy for preview, and smoke for deploy. Without it all four would start together.",
        "The run page draws exactly this graph."
      ]
    },
    {
      short: "Secrets", tag: "code",
      title: "Secrets, variables and token permissions",
      add: ["secrets", "e-sec"],
      focus: ["secrets", "preview", "e-sec"],
      flows: [{ edge: "e-sec", kind: "request", dur: 1.3 }],
      metrics: { concept: "secrets", where: "Settings → Secrets and variables → Actions" },
      body: [
        "Store the three Azure IDs as <b>repository secrets</b> (or variables) and read them with <code>${{ secrets.NAME }}</code>. GitHub masks secret values in logs.",
        "<code>permissions: id-token: write</code> lets the job request the OIDC token; keep <code>contents: read</code> so the token can't push code."
      ],
      code: { lang: "yaml", title: "azure-infra.yml", text: "permissions:\n  id-token: write\n  contents: read" }
    },
    {
      short: "Approval", tag: "concept",
      title: "Environments add an approval step",
      add: ["env", "e-env"],
      status: { preview: "ok", deploy: "wait" },
      focus: ["env", "deploy", "e-env"],
      metrics: { concept: "environment", where: "Settings → Environments → dev" },
      body: [
        "<code>environment: dev</code> links the job to an <b>environment</b>. Add <b>required reviewers</b> there and the run pauses until someone approves.",
        "Environments can also restrict which branches may deploy and hold their own secrets, for example separate IDs for prod."
      ]
    },
    {
      short: "The run", tag: "tryit",
      title: "Read the run: graph, logs, re-run",
      status: { deploy: "ok", smoke: "ok" },
      focus: null,
      metrics: { concept: "workflow run", where: "Actions tab" },
      body: [
        "The <b>Actions</b> tab shows each run as the job graph. Click a job for its step logs; use <b>Re-run failed jobs</b> after a fix, or re-run with <b>debug logging</b> turned on.",
        "The full workflow is in <code>samples/github-workflows/azure-infra.yml</code>. <a href=\"#/playground/github\">Open it in the Playground</a> to simulate a run."
      ]
    }
  ]
});
