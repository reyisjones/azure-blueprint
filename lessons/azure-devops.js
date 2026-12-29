AZL.registerLesson({
  id: "azure-devops",
  title: "Azure DevOps",
  subtitle: "Stages, jobs and tasks, service connections, the three kinds of variable syntax, and environments with approvals.",
  minutes: 11,
  level: "Intermediate",

  metrics: [
    { id: "concept", label: "Concept", icon: "book" },
    { id: "where", label: "Where you set it", icon: "gear" }
  ],
  legend: [{ kind: "request", label: "uses" }, { kind: "deploy", label: "stage order" }, { kind: "run", label: "running" }, { kind: "ok", label: "passed" }],

  learn: [
    { text: "How a YAML file becomes a pipeline", step: 1 },
    { text: "Stages, jobs and steps", step: 3 },
    { text: "Tasks and service connections", step: 5 },
    { text: "The difference between ${{ }}, $( ) and $[ ]", step: 6 },
    { text: "Deployment jobs and environment approvals", step: 7 }
  ],

  scene: {
    w: 960, h: 510,
    groups: [
      { id: "s-lint", x: 250, y: 24, w: 168, h: 170, label: "Lint", sub: "stage", tone: "gray" },
      { id: "s-prev", x: 426, y: 24, w: 168, h: 170, label: "Preview", sub: "stage", tone: "gray" },
      { id: "s-dep", x: 602, y: 24, w: 168, h: 170, label: "Deploy", sub: "stage", tone: "gray" },
      { id: "s-smoke", x: 778, y: 24, w: 168, h: 170, label: "Smoke", sub: "stage", tone: "gray" }
    ],
    nodes: [
      { id: "repo", x: 24, y: 60, w: 210, label: "Repo", sub: "Azure Repos or GitHub", icon: "git", tone: "gray" },
      { id: "yml", x: 24, y: 240, w: 210, label: "azure-pipelines.yml", sub: "pipeline definition", icon: "doc", tone: "purple" },
      { id: "j-lint", x: 259, y: 80, w: 150, label: "BicepBuild", sub: "job", icon: "search", tone: "blue" },
      { id: "j-prev", x: 435, y: 80, w: 150, label: "WhatIf", sub: "job", icon: "eye", tone: "blue" },
      { id: "j-dep", x: 611, y: 80, w: 150, label: "DeployInfra", sub: "deployment", icon: "rocket", tone: "orange" },
      { id: "j-smoke", x: 787, y: 80, w: 150, label: "SmokeTest", sub: "job", icon: "pulse", tone: "green" },
      { id: "pool", x: 250, y: 300, w: 210, label: "Agent pool", sub: "ubuntu-latest", icon: "server", tone: "gray" },
      { id: "sc", x: 480, y: 300, w: 220, label: "Service connection", sub: "workload identity", icon: "key", tone: "purple" },
      { id: "env", x: 720, y: 300, w: 224, label: "Environment: dev", sub: "approvals and checks", icon: "shield", tone: "orange" },
      { id: "vars", x: 24, y: 420, w: 210, label: "Variables", sub: "YAML, library, variable groups", icon: "steps", tone: "gray" }
    ],
    edges: [
      { id: "e-repo", from: "repo", to: "yml", dir: "v", manual: true },
      { id: "e-l-p", from: "s-lint", to: "s-prev", dir: "h", manual: true },
      { id: "e-p-d", from: "s-prev", to: "s-dep", dir: "h", manual: true },
      { id: "e-d-s", from: "s-dep", to: "s-smoke", dir: "h", manual: true },
      { id: "e-pool", from: "pool", to: "j-lint", dir: "v", label: "runs on", manual: true, labelDx: 34, labelDy: 4 },
      { id: "e-sc", from: "sc", to: "j-prev", dir: "v", label: "azureSubscription", manual: true, labelDx: 70, labelDy: 4 },
      { id: "e-env", from: "env", to: "j-dep", dir: "v", label: "approval", manual: true, labelDx: 46, labelDy: 4 },
      { id: "e-vars", from: "vars", to: "yml", dir: "v", manual: true }
    ]
  },

  steps: [
    {
      short: "Create", tag: "concept",
      title: "A YAML file becomes a pipeline when you create one",
      show: ["repo", "yml", "e-repo"],
      metrics: { concept: "pipeline", where: "Pipelines → New pipeline" },
      body: [
        "Unlike GitHub, Azure DevOps doesn't pick up files by itself. Choose <b>Pipelines → New pipeline</b>, pick the repo, then <b>Existing Azure Pipelines YAML file</b>.",
        "The file can live anywhere in the repo; <code>azure-pipelines.yml</code> at the root is the convention."
      ]
    },
    {
      short: "Triggers", tag: "code",
      title: "trigger: for pushes, pr: or branch policies for pull requests",
      focus: ["yml"],
      metrics: { concept: "trigger", where: "trigger: / pr:" },
      body: [
        "<code>trigger</code> starts a run on pushes to the listed branches. <code>pr</code> works for repos hosted on GitHub or Bitbucket.",
        "For <b>Azure Repos</b>, pull-request runs come from a <b>branch policy</b> with build validation instead of <code>pr:</code>."
      ],
      code: { lang: "yaml", title: "azure-pipelines.yml", text: "trigger:\n  branches:\n    include: [main]\n  paths:\n    include: [infra, scripts]" }
    },
    {
      short: "Hierarchy", tag: "concept",
      title: "Stages contain jobs, jobs contain steps",
      add: ["s-lint", "s-prev", "s-dep", "s-smoke", "j-lint", "j-prev", "j-dep", "j-smoke", "e-l-p", "e-p-d", "e-d-s"],
      status: { "j-lint": "run" },
      focus: ["s-lint", "s-prev", "s-dep", "s-smoke", "j-lint", "j-prev", "j-dep", "j-smoke", "e-l-p", "e-p-d", "e-d-s"],
      flows: [{ edge: "e-l-p", kind: "deploy", dur: 1.4 }],
      metrics: { concept: "stage → job → step", where: "stages:" },
      body: [
        "Our pipeline has four <b>stages</b>, each with one <b>job</b>. A stage waits for the previous one unless you set <code>dependsOn</code> differently.",
        "Stages are where approvals and environment boundaries usually sit, which is why Azure DevOps teams use them for dev, test and prod."
      ]
    },
    {
      short: "Agents", tag: "concept",
      title: "Jobs run on agents from a pool",
      add: ["pool", "e-pool"],
      focus: ["pool", "j-lint", "e-pool"],
      flows: [{ edge: "e-pool", kind: "request", dur: 1.3 }],
      metrics: { concept: "agent", where: "pool:" },
      body: [
        "<code>pool: vmImage: ubuntu-latest</code> asks for a <b>Microsoft-hosted agent</b>: a fresh VM per job with the Azure CLI installed.",
        "Self-hosted agents in your own network join a named pool, for example to reach private endpoints."
      ],
      code: { lang: "yaml", title: "azure-pipelines.yml", text: "pool:\n  vmImage: ubuntu-latest" }
    },
    {
      short: "Tasks", tag: "code",
      title: "Tasks and the service connection",
      add: ["sc", "e-sc"],
      status: { "j-lint": "ok", "j-prev": "run" },
      focus: ["sc", "j-prev", "e-sc"],
      flows: [{ edge: "e-sc", kind: "request", dur: 1.3 }],
      metrics: { concept: "task + service connection", where: "Project settings → Service connections" },
      body: [
        "A <b>task</b> is a packaged step. <code>AzureCLI@2</code> signs in with a <b>service connection</b>, runs your script, and signs out.",
        "Create the connection as <b>Azure Resource Manager → Workload identity federation</b>: no secret, and it can be scoped to one resource group."
      ],
      code: { lang: "yaml", title: "WhatIf job", text: "- task: AzureCLI@2\n  displayName: What-if\n  inputs:\n    azureSubscription: ${{ variables.serviceConnection }}\n    scriptType: bash\n    scriptLocation: scriptPath\n    scriptPath: scripts/deploy.sh\n    arguments: whatif" }
    },
    {
      short: "Variables", tag: "code",
      title: "Three kinds of variable syntax",
      add: ["vars", "e-vars"],
      focus: ["vars", "yml", "e-vars"],
      metrics: { concept: "variables", where: "variables: / Library" },
      body: [
        "<code>${{ }}</code> is a <b>template expression</b>, filled in before the run starts; use it for things that shape the pipeline, such as the service connection name.",
        "<code>$( )</code> is a <b>macro</b>, filled in just before a task runs. <code>$[ ]</code> is a <b>runtime expression</b> used in conditions and variable definitions. Secret values belong in the Library or Azure Key Vault, not in YAML."
      ],
      code: { lang: "yaml", title: "the three syntaxes", text: "variables:\n  serviceConnection: sc-azure-dev\n  isMain: $[eq(variables['Build.SourceBranch'], 'refs/heads/main')]\n\nazureSubscription: ${{ variables.serviceConnection }}   # template\ndisplayName: Deploy $(ENVIRONMENT)                      # macro" }
    },
    {
      short: "Approvals", tag: "concept",
      title: "Deployment jobs and environment approvals",
      add: ["env", "e-env"],
      status: { "j-prev": "ok", "j-dep": "wait" },
      focus: ["env", "j-dep", "e-env"],
      metrics: { concept: "environment", where: "Pipelines → Environments → dev" },
      body: [
        "A <code>deployment</code> job targets an <b>environment</b>. Add <b>Approvals and checks</b> to it and the stage waits for a reviewer.",
        "Deployment jobs don't check out code automatically, so add <code>checkout: self</code> before running the script."
      ],
      code: { lang: "yaml", title: "Deploy stage", text: "- deployment: DeployInfra\n  environment: dev\n  strategy:\n    runOnce:\n      deploy:\n        steps:\n          - checkout: self\n          - task: AzureCLI@2   # ... deploy" }
    },
    {
      short: "The run", tag: "tryit",
      title: "Read the run: stages view, logs, re-run",
      status: { "j-dep": "ok", "j-smoke": "ok" },
      focus: null,
      metrics: { concept: "pipeline run", where: "Pipelines → Runs" },
      body: [
        "A run shows the stages as a graph. Click a stage for its jobs and task logs; failed stages can be re-run without repeating the ones that passed.",
        "For more detail, run with <b>Enable system diagnostics</b> or set <code>system.debug: true</code>. <a href=\"#/playground/azdo\">Try the Playground exercise on a successful deployment and a failed smoke test</a>."
      ]
    }
  ]
});
