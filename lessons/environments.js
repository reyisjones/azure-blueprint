AZL.registerLesson({
  id: "environments",
  title: "Dev, Test & Prod",
  subtitle: "Promote one commit through three environments built from the same Bicep file, each with its own identity and gate.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "env", label: "Environment", icon: "layers" },
    { id: "gate", label: "Gate", icon: "shield" },
    { id: "diff", label: "Differs only in", icon: "steps" }
  ],
  legend: [{ kind: "deploy", label: "deployment" }, { kind: "run", label: "running" }, { kind: "ok", label: "passed" }, { kind: "wait", label: "waiting for approval" }],

  learn: [
    { text: "Why one template and several parameter files", step: 2 },
    { text: "Separate resource groups and identities per environment", step: 3 },
    { text: "How one commit is promoted", step: 5 },
    { text: "What extra protection production needs", step: 6 },
    { text: "How to keep differences under control", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "pipe", x: 16, y: 16, w: 928, h: 140, label: "Pipeline run", sub: "one commit", icon: "pipeline", tone: "orange" },
      { id: "rg-dev", x: 16, y: 220, w: 296, h: 240, label: "rg-demo-dev", icon: "folder", tone: "blue" },
      { id: "rg-test", x: 332, y: 220, w: 296, h: 240, label: "rg-demo-test", icon: "folder", tone: "teal" },
      { id: "rg-prod", x: 648, y: 220, w: 296, h: 240, label: "rg-demo-prod", icon: "folder", tone: "purple" }
    ],
    nodes: [
      { id: "ci", x: 36, y: 66, w: 170, label: "lint + what-if", sub: "every commit", icon: "search", tone: "blue" },
      { id: "d-dev", x: 256, y: 66, w: 180, label: "deploy dev", sub: "automatic", icon: "rocket", tone: "blue" },
      { id: "d-test", x: 486, y: 66, w: 190, label: "deploy test", sub: "approval", icon: "flag", tone: "orange" },
      { id: "d-prod", x: 726, y: 66, w: 200, label: "deploy prod", sub: "approval + main only", icon: "flag", tone: "orange" },
      { id: "w-dev", x: 36, y: 270, w: 256, label: "app-demoapp-dev", sub: "plan B1 (dev params)", icon: "app", tone: "blue" },
      { id: "i-dev", x: 36, y: 370, w: 256, label: "deployer-dev", sub: "Contributor here only", icon: "badge", tone: "gray" },
      { id: "w-test", x: 352, y: 270, w: 256, label: "app-demoapp-test", sub: "plan B1 (test params)", icon: "app", tone: "teal" },
      { id: "i-test", x: 352, y: 370, w: 256, label: "deployer-test", sub: "Contributor here only", icon: "badge", tone: "gray" },
      { id: "w-prod", x: 668, y: 270, w: 256, label: "app-demoapp-prod", sub: "plan B1 (prod, before)", icon: "app", tone: "purple" },
      { id: "w-prod2", x: 668, y: 270, w: 256, label: "app-demoapp-prod", sub: "plan P1v3 · zones", icon: "app", tone: "purple" },
      { id: "i-prod", x: 668, y: 370, w: 256, label: "deployer-prod", sub: "Contributor here only", icon: "badge", tone: "gray" },
      { id: "params", x: 16, y: 500, w: 928, h: 70, label: "main.bicep + main.dev / main.test / main.prod.bicepparam", sub: "one template, three parameter files", icon: "doc", tone: "purple" }
    ],
    edges: [
      { id: "p1", from: "ci", to: "d-dev", dir: "h", manual: true },
      { id: "p2", from: "d-dev", to: "d-test", dir: "h", manual: true },
      { id: "p3", from: "d-test", to: "d-prod", dir: "h", manual: true },
      { id: "x-dev", from: "d-dev", to: "rg-dev", dir: "v", manual: true },
      { id: "x-test", from: "d-test", to: "rg-test", dir: "v", manual: true },
      { id: "x-prod", from: "d-prod", to: "rg-prod", dir: "v", manual: true }
    ]
  },

  steps: [
    {
      short: "Why", tag: "problem",
      title: "One environment isn't enough",
      show: ["rg-prod", "w-prod"],
      metrics: { env: "prod only", gate: "none", diff: "—" },
      body: [
        "If the only copy of your app is production, every change is tested on customers. Teams add environments: <b>dev</b> to try things, <b>test</b> to check them, <b>prod</b> for real users.",
        "The danger is three environments that drift apart. Infrastructure as Code is how you keep them alike."
      ]
    },
    {
      short: "Parameters", tag: "code",
      title: "One template, one parameter file per environment",
      add: ["rg-dev", "w-dev", "rg-test", "w-test", "params"],
      focus: ["params", "w-dev", "w-test", "w-prod"],
      metrics: { env: "dev, test, prod", diff: "parameters" },
      body: [
        "All three environments come from the same <code>main.bicep</code>. What differs goes in a small <code>.bicepparam</code> file per environment.",
        "If a difference isn't in a parameter file, it shouldn't exist."
      ],
      code: { lang: "bicep", title: "main.prod.bicepparam", text: "using './main.bicep'\n\nparam appName = 'demoapp'\nparam environment = 'prod'" }
    },
    {
      short: "Isolation", tag: "concept",
      title: "Separate resource groups and identities",
      add: ["i-dev", "i-test", "i-prod"],
      focus: ["rg-dev", "rg-test", "rg-prod", "i-dev", "i-test", "i-prod"],
      metrics: { gate: "separate identities" },
      body: [
        "Each environment gets its own resource group (larger teams use separate subscriptions) and its own pipeline identity with a role on that group only.",
        "A mistake in the dev job then <b>cannot</b> touch production, because the dev identity has no rights there. Each identity has its own federated credential, for example for the <code>environment:prod</code> subject."
      ]
    },
    {
      short: "Dev", tag: "run",
      title: "Every merge deploys dev automatically",
      add: ["pipe", "ci", "d-dev", "d-test", "d-prod", "p1", "p2", "p3", "x-dev"],
      status: { ci: "ok", "d-dev": "run", "w-dev": "run" },
      focus: ["pipe", "ci", "d-dev", "rg-dev", "w-dev", "p1", "x-dev"],
      flows: [{ edge: "x-dev", kind: "deploy", dur: 1.3 }],
      metrics: { env: "dev", gate: "none" },
      body: [
        "After lint and what-if pass, the pipeline deploys to dev with no approval. Dev is cheap to break and fast to fix.",
        "The smoke test runs against dev before anything goes further."
      ]
    },
    {
      short: "Test", tag: "run",
      title: "The same commit is promoted to test",
      add: ["x-test"],
      status: { "d-dev": "ok", "w-dev": "ok", "d-test": "run", "w-test": "run" },
      focus: ["d-dev", "d-test", "rg-test", "w-test", "p2", "x-test"],
      flows: [{ edge: "p2", kind: "deploy", dur: 1.2 }, { edge: "x-test", kind: "deploy", dur: 1.3, delay: 0.5 }],
      metrics: { env: "test", gate: "approval" },
      body: [
        "Test gets <b>exactly the same commit</b> that passed in dev, not a rebuild from a newer branch, after an approval on the test environment.",
        "This is promotion: the artifact and the template move forward; only the parameters change."
      ]
    },
    {
      short: "Prod", tag: "concept",
      title: "Production gets the strictest gate",
      add: ["x-prod"],
      status: { "d-test": "ok", "w-test": "ok", "d-prod": "wait" },
      focus: ["d-prod", "rg-prod", "w-prod", "i-prod", "x-prod"],
      metrics: { env: "prod", gate: "approval + main + what-if review" },
      body: [
        "The prod job runs only from <code>main</code>, waits for named reviewers, and its what-if output is read before approving. Restrict the prod environment to the main branch in the platform settings too.",
        "Consider a <code>CanNotDelete</code> lock on the prod resource group."
      ],
      key: "Make the safe path the easy path: dev is automatic, test is one click, prod needs a reviewer and a clean what-if."
    },
    {
      short: "Differences", tag: "code",
      title: "Real differences live in parameters",
      remove: ["w-prod"],
      add: ["w-prod2"],
      status: { "d-prod": "ok", "w-prod2": "change" },
      focus: ["w-prod2", "params"],
      flows: [{ edge: "x-prod", kind: "deploy", dur: 1.3 }],
      metrics: { diff: "plan size, zones" },
      body: [
        "Production often needs a bigger plan and zone redundancy. Add a parameter such as <code>planSku</code> to the template and set it only in <code>main.prod.bicepparam</code>.",
        "What-if then shows exactly one modify for prod, and dev and test stay cheap."
      ],
      code: { lang: "bicep", title: "main.bicep + main.prod.bicepparam", text: "// main.bicep\nparam planSku string = 'B1'\n\n// main.prod.bicepparam\nparam planSku = 'P1v3'" }
    },
    {
      short: "Recap", tag: "recap",
      title: "Promote, don't rebuild",
      focus: null,
      metrics: { env: "all three", gate: "—" },
      body: [
        "One template, one parameter file per environment, one identity per environment, one commit promoted through gates that get stricter as you approach production.",
        "Short-lived environments for pull requests follow the same pattern: deploy <code>rg-demo-pr-123</code>, test it, delete the group when the PR closes."
      ]
    }
  ]
});
