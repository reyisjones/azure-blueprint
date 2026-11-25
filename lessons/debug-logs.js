AZL.registerLesson({
  id: "debug-logs",
  title: "Turn On Debug Logs",
  subtitle: "A job is red and the log says little. Learn where to look first, and how to make every layer talk.",
  minutes: 9,
  level: "Intermediate",

  metrics: [
    { id: "layer", label: "Layer", icon: "layers" },
    { id: "switch", label: "Switch", icon: "gear" },
    { id: "risk", label: "Watch out", icon: "flag" }
  ],
  legend: [{ kind: "fail", label: "failed" }, { kind: "error", label: "error travelling up" }],

  learn: [
    { text: "Why you start with the first red job", step: 2 },
    { text: "How to turn on debug logs in each platform", step: 5 },
    { text: "How to trace the script and the Azure CLI", step: 6 },
    { text: "How to see which resource failed in Azure", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "run", x: 16, y: 20, w: 928, h: 128, label: "Pipeline run", icon: "pipeline", tone: "orange" },
      { id: "plat", x: 16, y: 180, w: 300, h: 400, label: "Platform debug switch", icon: "gear", tone: "gray" },
      { id: "stack", x: 344, y: 180, w: 600, h: 400, label: "Inside the failed job", icon: "layers", tone: "blue" }
    ],
    nodes: [
      { id: "lint", x: 36, y: 66, w: 200, h: 58, label: "lint", icon: "search", tone: "blue" },
      { id: "preview", x: 268, y: 66, w: 200, h: 58, label: "preview", icon: "eye", tone: "blue" },
      { id: "deploy", x: 500, y: 66, w: 200, h: 58, label: "deploy", icon: "flag", tone: "orange" },
      { id: "smoke", x: 732, y: 66, w: 196, h: 58, label: "smoke", icon: "pulse", tone: "green" },
      { id: "gh", x: 36, y: 230, w: 260, label: "GitHub Actions", sub: "ACTIONS_STEP_DEBUG", icon: "git", tone: "gray" },
      { id: "ado", x: 36, y: 350, w: 260, label: "Azure DevOps", sub: "system.debug", icon: "pipeline", tone: "blue" },
      { id: "gl", x: 36, y: 470, w: 260, label: "GitLab CI", sub: "CI_DEBUG_TRACE", icon: "pipeline", tone: "orange" },
      { id: "runner", x: 376, y: 230, w: 250, label: "Runner log", sub: "every step's output", icon: "terminal", tone: "gray" },
      { id: "script", x: 660, y: 230, w: 260, label: "deploy.sh", sub: "set -x", icon: "doc", tone: "teal" },
      { id: "cli", x: 660, y: 350, w: 260, label: "Azure CLI", sub: "--debug", icon: "terminal", tone: "teal" },
      { id: "arm", x: 660, y: 470, w: 260, label: "Resource Manager", sub: "deployment operations", icon: "hub", tone: "purple" }
    ],
    edges: [
      { id: "r1", from: "lint", to: "preview", dir: "h" },
      { id: "r2", from: "preview", to: "deploy", dir: "h" },
      { id: "r3", from: "deploy", to: "smoke", dir: "h" },
      { id: "e-run", from: "runner", to: "deploy", label: "shows", manual: true },
      { id: "e-s", from: "script", to: "runner", dir: "h", manual: true },
      { id: "e-c", from: "cli", to: "script", dir: "v", manual: true },
      { id: "e-a", from: "arm", to: "cli", dir: "v", manual: true },
      { id: "e-gh", from: "gh", to: "runner", dir: "h", manual: true, curve: 0.3 },
      { id: "e-ado", from: "ado", to: "runner", dir: "h", manual: true, curve: 0.3 },
      { id: "e-gl", from: "gl", to: "runner", dir: "h", manual: true, curve: 0.3 }
    ]
  },

  steps: [
    {
      short: "Red job", tag: "problem",
      title: "Deploy is red and the log says little",
      show: ["run", "lint", "preview", "deploy", "smoke"],
      status: { lint: "ok", preview: "ok", deploy: "fail", smoke: "skip" },
      metrics: { layer: "pipeline", switch: "—", risk: "—" },
      body: [
        "The run failed at <b>deploy</b>. The log ends with something like <code>ERROR: Deployment failed</code> and little else.",
        "Before changing anything, collect more information. Each layer of the run has a switch that makes it say more."
      ],
      code: { lang: "text", title: "deploy job log", text: "ERROR: {\"code\": \"DeploymentFailed\", \"message\": \"At least one resource\ndeployment operation failed. Please list deployment operations\nfor details.\"}\nError: Process completed with exit code 1." }
    },
    {
      short: "First red", tag: "concept",
      title: "Start with the first red job",
      focus: ["deploy", "smoke"],
      body: [
        "<b>smoke</b> is grey because it was <b>skipped</b>; it never ran. Its log has nothing useful.",
        "Always open the <b>first</b> failed job in the graph. Everything after it is a consequence, not a cause."
      ],
      key: "Red first, grey never. Skipped jobs don't contain the error."
    },
    {
      short: "Layers", tag: "concept",
      title: "An error travels up through layers",
      add: ["stack", "runner", "script", "cli", "arm", "e-run", "e-s", "e-c", "e-a"],
      focus: ["stack", "runner", "script", "cli", "arm", "deploy", "e-run", "e-s", "e-c", "e-a"],
      flows: [{ edge: "e-a", kind: "error", dur: 1.2 }, { edge: "e-c", kind: "error", dur: 1.2, delay: 0.4 }, { edge: "e-s", kind: "error", dur: 1.2, delay: 0.8 }, { edge: "e-run", kind: "error", dur: 1.2, delay: 1.2 }],
      metrics: { layer: "4 layers" },
      body: [
        "The real error starts in <b>Resource Manager</b>, passes through the <b>Azure CLI</b> and <b>deploy.sh</b>, and ends up as one short line in the <b>runner log</b>.",
        "Each layer shortens the message. The fix is to make each layer more talkative, or to ask Azure directly."
      ]
    },
    {
      short: "Platform", tag: "code",
      title: "Turn on debug logging in the platform",
      add: ["plat", "gh", "ado", "gl", "e-gh", "e-ado", "e-gl"],
      focus: ["plat", "gh", "ado", "gl", "runner", "e-gh", "e-ado", "e-gl"],
      metrics: { layer: "runner", switch: "per platform" },
      body: [
        "<b>GitHub Actions</b>: re-run the job with <b>Enable debug logging</b> ticked, or set a secret or variable <code>ACTIONS_STEP_DEBUG</code> = <code>true</code>.",
        "<b>Azure DevOps</b>: set the variable <code>system.debug</code> to <code>true</code>, or tick <b>Enable system diagnostics</b> when you run it."
      ],
      code: { lang: "yaml", title: "azure-pipelines.yml", text: "variables:\n  system.debug: true   # remove when you're done" }
    },
    {
      short: "GitLab", tag: "debug",
      title: "GitLab: powerful, but it prints secrets",
      focus: ["gl", "runner", "e-gl"],
      metrics: { switch: "CI_DEBUG_TRACE", risk: "secrets in log" },
      body: [
        "In GitLab, set <code>CI_DEBUG_TRACE: \"true\"</code> on the failing job. It traces every shell command the runner executes.",
        "It also prints <b>every variable, including masked secrets</b>, into the job log. Use it on one job, briefly, and only where few people can read the logs."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: "deploy:\n  variables:\n    CI_DEBUG_TRACE: \"true\"   # temporary" }
    },
    {
      short: "Script & CLI", tag: "code",
      title: "Trace the script and the Azure CLI",
      focus: ["script", "cli", "e-c", "e-s"],
      metrics: { layer: "script + CLI", switch: "set -x / --debug", risk: "tokens in output" },
      body: [
        "<code>set -x</code> makes Bash print each command with its real values before running it. You'll see which parameter was empty.",
        "<code>--debug</code> on an <code>az</code> command shows every HTTP call to Azure and the full error response. It can include access tokens, so don't leave it on."
      ],
      code: { lang: "bash", title: "scripts/deploy.sh", text: "set -euo pipefail\nset -x            # temporary: print each command\n\naz deployment group create ... --debug" }
    },
    {
      short: "Ask Azure", tag: "code",
      title: "Ask Resource Manager which resource failed",
      focus: ["arm", "cli", "e-a"],
      metrics: { layer: "Resource Manager", switch: "deployment operations", risk: "—" },
      body: [
        "The deployment keeps a record of every resource operation. List the failed ones and read their status message: it names the resource and the real reason (a quota, a name already taken, a policy).",
        "The same list is in the portal: open the resource group, then <b>Deployments</b>."
      ],
      code: { lang: "bash", title: "terminal", text: "az deployment operation group list \\\n  --resource-group rg-demo-dev --name main-dev \\\n  --query \"[?properties.provisioningState=='Failed'].properties.statusMessage\"" }
    },
    {
      short: "Checklist", tag: "recap",
      title: "Debugging checklist",
      resetStatus: true,
      status: { lint: "ok", preview: "ok", deploy: "fail", smoke: "skip" },
      focus: null,
      metrics: { layer: "all", switch: "—", risk: "turn it off again" },
      body: [
        "1. Open the <b>first</b> red job. 2. Read its last lines. 3. Turn on the platform debug switch and re-run. 4. Add <code>set -x</code> or <code>--debug</code> if needed. 5. Ask Resource Manager for failed operations.",
        "Then <b>turn the debug switches off</b>. Debug logs are long and can expose secrets."
      ],
      key: "Most deployment errors are named clearly in the deployment operations. Look there before anywhere else."
    }
  ]
});
