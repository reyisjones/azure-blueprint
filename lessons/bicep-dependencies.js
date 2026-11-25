AZL.registerLesson({
  id: "bicep-dependencies",
  title: "Dependencies & Outputs",
  subtitle: "Watch Azure work out the deploy order from your references, then pass results to the pipeline.",
  minutes: 9,
  level: "Intermediate",

  metrics: [
    { id: "wave", label: "Deploy wave", icon: "layers" },
    { id: "done", label: "Created", icon: "check" },
    { id: "rule", label: "Order comes from", icon: "sparkle" }
  ],
  legend: [{ kind: "run", label: "deploying" }, { kind: "ok", label: "created" }, { kind: "deploy", label: "value passed on" }],

  learn: [
    { text: "How references become dependencies", step: 2 },
    { text: "Why independent resources deploy in parallel", step: 4 },
    { text: "When to write dependsOn yourself", step: 7 },
    { text: "How the pipeline reads an output", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "w1", x: 24, y: 24, w: 250, h: 470, label: "Wave 1", sub: "no dependencies", tone: "gray" },
      { id: "w2", x: 318, y: 24, w: 250, h: 470, label: "Wave 2", tone: "gray" },
      { id: "w3", x: 612, y: 24, w: 324, h: 470, label: "Wave 3", tone: "gray" }
    ],
    nodes: [
      { id: "logs", x: 44, y: 80, w: 210, label: "logs", sub: "Log Analytics", icon: "logs", tone: "purple" },
      { id: "storage", x: 44, y: 230, w: 210, label: "storage", sub: "Storage account", icon: "storage", tone: "teal" },
      { id: "plan", x: 44, y: 380, w: 210, label: "plan", sub: "App Service plan", icon: "server", tone: "blue" },
      { id: "insights", x: 338, y: 80, w: 210, label: "insights", sub: "App Insights", icon: "chart", tone: "purple" },
      { id: "web", x: 640, y: 230, w: 270, h: 70, label: "web", sub: "Web App", icon: "app", tone: "blue" },
      { id: "output", x: 400, y: 520, w: 230, label: "output webAppUrl", sub: "https://app-…", icon: "arrowR", tone: "green" },
      { id: "smoke", x: 700, y: 520, w: 210, label: "smoke job", sub: "pipeline", icon: "pulse", tone: "green" }
    ],
    edges: [
      { id: "e-ins", from: "insights", to: "logs", dir: "h", label: "logs.id", manual: true },
      { id: "e-plan", from: "web", to: "plan", dir: "h", label: "plan.id", manual: true },
      { id: "e-webins", from: "web", to: "insights", dir: "h", label: "ConnectionString", manual: true },
      { id: "e-out", from: "web", to: "output", label: "defaultHostName", manual: true, labelDx: 60 },
      { id: "e-smoke", from: "output", to: "smoke", dir: "h", manual: true }
    ]
  },

  steps: [
    {
      short: "The question", tag: "problem",
      title: "In which order does Azure create things?",
      show: ["logs", "storage", "plan", "insights", "web"],
      metrics: { wave: "—", done: "0 / 5", rule: "?" },
      body: [
        "The template lists five resources. The web app can't exist before its plan, and App Insights needs its workspace.",
        "Yet the file has no “step 1, step 2”. So how does Azure Resource Manager know the order?"
      ]
    },
    {
      short: "References", tag: "concept",
      title: "Every reference is a dependency",
      add: ["e-ins", "e-plan", "e-webins"],
      focus: ["e-ins", "e-plan", "e-webins", "insights", "logs", "web", "plan"],
      metrics: { rule: "references" },
      body: [
        "When one resource reads a property of another (<code>logs.id</code>, <code>plan.id</code>, <code>insights.properties…</code>), Bicep adds a dependency.",
        "The arrows point at what each resource waits for. This is exactly the graph the VS Code Bicep visualizer draws."
      ],
      key: "Arrows here mean “depends on”. A resource with no outgoing arrow can start immediately."
    },
    {
      short: "Waves", tag: "concept",
      title: "Group resources into waves",
      add: ["w1", "w2", "w3"],
      focus: ["w1", "w2", "w3", "logs", "storage", "plan", "insights", "web"],
      body: [
        "<b>Wave 1</b>: resources that depend on nothing. <b>Wave 2</b>: resources that only need wave 1. <b>Wave 3</b>: the web app, which needs both the plan and App Insights.",
        "Resource Manager doesn't literally use waves, but this is a good way to picture what it does."
      ]
    },
    {
      short: "Wave 1", tag: "run",
      title: "Independent resources deploy in parallel",
      status: { logs: "run", storage: "run", plan: "run" },
      focus: ["w1", "logs", "storage", "plan"],
      metrics: { wave: "1", done: "0 / 5" },
      body: [
        "Log Analytics, storage and the plan start at the same time. Nothing waits for nothing.",
        "This is why a well-written template deploys faster than a script that creates resources one by one."
      ]
    },
    {
      short: "Wave 2", tag: "run",
      title: "App Insights starts as soon as its workspace exists",
      status: { logs: "ok", storage: "ok", plan: "ok", insights: "run" },
      focus: ["w2", "insights", "logs", "e-ins"],
      flows: [{ edge: "e-ins", kind: "deploy", dur: 1.3, reverse: true }],
      metrics: { wave: "2", done: "3 / 5" },
      body: [
        "The workspace finished, so its id is known. App Insights is created with that id.",
        "Storage finished too, but nothing waits for it."
      ]
    },
    {
      short: "Wave 3", tag: "run",
      title: "The web app comes last",
      status: { insights: "ok", web: "run" },
      focus: ["w3", "web", "plan", "insights", "e-plan", "e-webins"],
      flows: [{ edge: "e-plan", kind: "deploy", dur: 1.3, reverse: true }, { edge: "e-webins", kind: "deploy", dur: 1.3, reverse: true, delay: 0.4 }],
      metrics: { wave: "3", done: "4 / 5" },
      body: [
        "With the plan id and the connection string both available, the web app is created.",
        "If any earlier resource fails, the web app is never attempted, much like a skipped job in a pipeline."
      ]
    },
    {
      short: "dependsOn", tag: "code",
      title: "When there is no reference, use dependsOn",
      status: { web: "ok" },
      focus: ["storage", "web"],
      metrics: { done: "5 / 5", rule: "references (+ dependsOn)" },
      body: [
        "Sometimes a resource must wait for another without reading any of its properties, for example a script that uploads files to storage.",
        "Then you add <code>dependsOn</code>. Use it only when needed: an unnecessary one slows the deployment down."
      ],
      code: { lang: "bicep", title: "explicit dependency", text:
        "resource upload 'Microsoft.Resources/deploymentScripts@2023-08-01' = {\n  name: 'upload-assets'\n  // ...\n  dependsOn: [\n    storage   // wait, even though no property is read\n  ]\n}" }
    },
    {
      short: "Outputs", tag: "code",
      title: "Outputs carry results into the pipeline",
      add: ["output", "smoke", "e-out", "e-smoke"],
      focus: ["web", "output", "smoke", "e-out", "e-smoke"],
      flows: [{ edge: "e-out", kind: "deploy", dur: 1.4 }, { edge: "e-smoke", kind: "deploy", dur: 1.2, delay: 0.7 }],
      body: [
        "The web app's address is only known after it is created. The template returns it as an <b>output</b>.",
        "The pipeline asks Resource Manager for that output and tests the URL, so nothing is hard-coded."
      ],
      code: { lang: "bash", title: "scripts/deploy.sh smoke", text:
        "URL=$(az deployment group show \\\n  --name main-dev --resource-group rg-demo-dev \\\n  --query properties.outputs.webAppUrl.value --output tsv)\ncurl --fail --retry 5 \"$URL\"" }
    }
  ]
});
