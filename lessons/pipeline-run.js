AZL.registerLesson({
  id: "pipeline-run",
  title: "Watch a Pipeline Deploy",
  subtitle: "Push one commit and follow every job, from a syntax check to a live website.",
  minutes: 10,
  level: "Beginner",

  metrics: [
    { id: "job", label: "Current job", icon: "pipeline" },
    { id: "passed", label: "Jobs passed", icon: "check" },
    { id: "azure", label: "Azure changes", icon: "cloud" }
  ],
  legend: [
    { kind: "run", label: "running" },
    { kind: "ok", label: "passed" },
    { kind: "fail", label: "failed" },
    { kind: "wait", label: "waiting / skipped" },
    { kind: "deploy", label: "deployment" }
  ],

  learn: [
    { text: "What starts a pipeline run", step: 1 },
    { text: "Why lint and what-if come before deploy", step: 3 },
    { text: "How an approval gate pauses a run", step: 4 },
    { text: "What really changes in Azure during deploy", step: 5 },
    { text: "Why a failed job skips everything after it", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "ci", x: 14, y: 40, w: 932, h: 150, label: "Pipeline run", sub: "azure-infra.yml", icon: "pipeline", tone: "orange" },
      { id: "rg", x: 250, y: 280, w: 690, h: 300, label: "Resource group", sub: "rg-demo-dev", icon: "folder", tone: "blue" }
    ],
    nodes: [
      { id: "git", x: 30, y: 300, w: 170, label: "git push", sub: "branch main", icon: "git", tone: "gray" },
      { id: "lint", x: 30, y: 92, w: 150, label: "1 · lint", sub: "bicep build", icon: "search", tone: "blue" },
      { id: "preview", x: 214, y: 92, w: 156, label: "2 · preview", sub: "what-if", icon: "eye", tone: "blue" },
      { id: "gate", x: 404, y: 92, w: 150, label: "Approval", sub: "reviewer", icon: "flag", tone: "orange" },
      { id: "deploy", x: 588, y: 92, w: 156, label: "3 · deploy", sub: "create/update", icon: "rocket", tone: "blue" },
      { id: "smoke", x: 778, y: 92, w: 150, label: "4 · smoke", sub: "curl the URL", icon: "pulse", tone: "green" },
      { id: "logs", x: 276, y: 334, w: 190, label: "Log Analytics", icon: "logs", tone: "purple" },
      { id: "insights", x: 276, y: 456, w: 190, label: "App Insights", icon: "chart", tone: "purple" },
      { id: "plan", x: 500, y: 334, w: 180, label: "Plan", sub: "B1 Linux", icon: "server", tone: "blue" },
      { id: "storage", x: 500, y: 456, w: 180, label: "Storage", icon: "storage", tone: "teal" },
      { id: "web", x: 730, y: 394, w: 186, label: "Web App", sub: "https://app-…", icon: "app", tone: "blue" }
    ],
    edges: [
      { id: "e-push", from: "git", to: "lint", dir: "v", label: "on: push" },
      { id: "e1", from: "lint", to: "preview", dir: "h" },
      { id: "e2", from: "preview", to: "gate", dir: "h" },
      { id: "e3", from: "gate", to: "deploy", dir: "h" },
      { id: "e4", from: "deploy", to: "smoke", dir: "h" },
      { id: "e-whatif", from: "preview", to: "rg", dir: "v", dashed: true, label: "read only", manual: true },
      { id: "e-deploy", from: "deploy", to: "rg", dir: "v", label: "az deployment group create", manual: true },
      { id: "e-smoke", from: "smoke", to: "web", dir: "v", label: "HTTPS check", manual: true, labelDx: -46 }
    ]
  },

  steps: [
    {
      short: "Push", tag: "trigger",
      title: "A commit to main starts the run",
      show: ["git", "ci", "lint", "preview", "gate", "deploy", "smoke"],
      status: { lint: "wait", preview: "wait", gate: "wait", deploy: "wait", smoke: "wait" },
      flows: [{ edge: "e-push", kind: "request", dur: 1.5 }],
      metrics: { job: "queued", passed: "0 / 4", azure: "none" },
      body: [
        "You merge a change to <code>infra/main.bicep</code> into <b>main</b>. The <code>on:</code> section of the workflow tells GitHub to start a run.",
        "The arrows between jobs come from <code>needs:</code>. Each job waits for the one before it."
      ],
      code: { lang: "yaml", title: ".github/workflows/azure-infra.yml", text:
        "on:\n  push:\n    branches: [main]\n\njobs:\n  lint: ...\n  preview:\n    needs: lint\n  deploy:\n    needs: preview\n  smoke:\n    needs: deploy" }
    },
    {
      short: "Lint", tag: "run",
      title: "Job 1: check the Bicep file",
      status: { lint: "run" },
      focus: ["lint", "git"],
      metrics: { job: "lint" },
      body: [
        "A fresh runner checks out the repo and compiles the template. Typos and invalid properties fail here in seconds.",
        "This job needs <b>no Azure login</b> and changes nothing, so it can safely run on every pull request too."
      ],
      code: { lang: "bash", title: "scripts/deploy.sh lint", text: "az bicep build --file infra/main.bicep --stdout > /dev/null" }
    },
    {
      short: "What-if", tag: "run",
      title: "Job 2: preview the changes",
      add: ["rg", "e-whatif"],
      status: { lint: "ok", preview: "run" },
      focus: ["preview", "rg", "e-whatif"],
      flows: [{ edge: "e1", kind: "response", dur: 1.2 }, { edge: "e-whatif", kind: "request", dur: 1.6, delay: 0.4 }],
      metrics: { job: "preview", passed: "1 / 4", azure: "+5 to create" },
      body: [
        "The job signs in to Azure with OIDC and runs <b>what-if</b>. Azure compares the template with what exists and lists every create, change and delete.",
        "Nothing is changed yet. The resource group is still empty."
      ],
      key: "Always read the what-if before you deploy. It is your last chance to catch a wrong name or an accidental delete."
    },
    {
      short: "Approval", tag: "run",
      title: "The run pauses for a human",
      status: { preview: "ok", gate: "wait" },
      focus: ["gate", "preview"],
      flows: [{ edge: "e2", kind: "response", dur: 1.2 }],
      metrics: { job: "waiting for approval", passed: "2 / 4" },
      body: [
        "The deploy job uses <code>environment: dev</code>. That environment has <b>required reviewers</b>, so the run stops and waits.",
        "A reviewer reads the what-if output and clicks <b>Approve</b>. On Azure DevOps this is an environment check; on GitLab a <code>when: manual</code> job."
      ]
    },
    {
      short: "Deploy", tag: "run",
      title: "Job 3: Azure builds the resources",
      add: ["e-deploy", "logs", "plan", "insights", "storage", "web"],
      status: { gate: "ok", deploy: "run", logs: "run", plan: "run", insights: "wait", storage: "run", web: "wait" },
      focus: ["deploy", "rg", "e-deploy", "logs", "plan", "insights", "storage", "web"],
      flows: [{ edge: "e3", kind: "response", dur: 1.2 }, { edge: "e-deploy", kind: "deploy", dur: 1.3, dots: 3 }],
      metrics: { job: "deploy", azure: "creating…" },
      body: [
        "Resource Manager reads the template and starts the independent resources <b>in parallel</b>: Log Analytics, the plan and storage.",
        "App Insights waits for Log Analytics, and the web app waits for the plan and App Insights. You did not write that order; the references in Bicep did."
      ]
    },
    {
      short: "Smoke test", tag: "run",
      title: "Job 4: does the website answer?",
      add: ["e-smoke"],
      status: { deploy: "ok", logs: "ok", plan: "ok", insights: "ok", storage: "ok", web: "ok", smoke: "run" },
      focus: ["smoke", "web", "e-smoke"],
      flows: [{ edge: "e4", kind: "response", dur: 1.2 }, { edge: "e-smoke", kind: "request", dur: 1.4 },
              { edge: "e-smoke", kind: "response", dur: 1.4, reverse: true, delay: 0.7 }],
      metrics: { job: "smoke", passed: "3 / 4", azure: "5 created" },
      body: [
        "The last job reads the <code>webAppUrl</code> output from the deployment and calls it with <code>curl --fail</code>, retrying a few times while the app starts.",
        "A green deploy job only proves Azure accepted the template. The smoke test proves the site actually works."
      ],
      code: { lang: "bash", title: "scripts/deploy.sh smoke", text: "curl --fail --retry 5 --retry-delay 10 \"$URL\"" }
    },
    {
      short: "Done", tag: "recap",
      title: "Everything is green",
      status: { smoke: "ok" },
      metrics: { job: "finished", passed: "4 / 4" },
      body: [
        "One push went through four jobs, one human approval and one deployment. The run log is a permanent record of who changed what and when.",
        "Run it again with no changes and what-if shows <b>no changes</b>: the deployment is <b>idempotent</b>."
      ],
      key: "The picture of the pipeline (jobs and arrows) is your best debugging tool. The next step shows why."
    },
    {
      short: "When it fails", tag: "debug",
      title: "If one job fails, the rest are skipped",
      remove: ["e-deploy", "e-smoke", "logs", "plan", "insights", "storage", "web"],
      resetStatus: true,
      status: { lint: "ok", preview: "fail", gate: "skip", deploy: "skip", smoke: "skip" },
      focus: ["preview", "gate", "deploy", "smoke", "e-whatif", "rg"],
      flows: [{ edge: "e-whatif", kind: "error", dur: 1.4 }],
      metrics: { job: "preview failed", passed: "1 / 4", azure: "none" },
      body: [
        "Now imagine the pipeline's identity was never trusted for this branch. The preview job cannot sign in and turns <b>red</b>.",
        "Every job that <code>needs</code> it is <b>skipped</b>, so nothing reaches Azure. Read the first red job's log, not the skipped ones.",
        "Try it yourself: <a href=\"#/playground/github\">open this pipeline in the Playground</a>, choose a job to fail and press Run."
      ],
      code: { lang: "text", title: "job log", text: "AADSTS700213: No matching federated identity\nrecord found for presented assertion subject." }
    }
  ]
});
