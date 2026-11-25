AZL.registerLesson({
  id: "bicep-basics",
  title: "Bicep Step by Step",
  subtitle: "Grow main.bicep from an empty file to the whole web workload, one block at a time.",
  minutes: 12,
  level: "Beginner",

  metrics: [
    { id: "lines", label: "Lines", icon: "doc" },
    { id: "resources", label: "Resources", icon: "layers" },
    { id: "block", label: "New block", icon: "sparkle" }
  ],
  legend: [{ kind: "deploy", label: "value flowing between blocks" }],

  learn: [
    { text: "How parameters make one file work everywhere", step: 2 },
    { text: "How to read a resource declaration", step: 4 },
    { text: "How references link resources together", step: 5 },
    { text: "What outputs are for", step: 7 },
    { text: "How to check and deploy the file", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "rg", x: 268, y: 24, w: 672, h: 552, label: "Resources", sub: "deployed into rg-demo-dev", icon: "folder", tone: "blue" }
    ],
    nodes: [
      { id: "file", x: 24, y: 40, w: 200, label: "main.bicep", sub: "the template", icon: "doc", tone: "purple" },
      { id: "params", x: 24, y: 160, w: 200, label: "Parameters", sub: "appName, environment", icon: "key", tone: "orange" },
      { id: "vars", x: 24, y: 280, w: 200, label: "Variables", sub: "suffix, tags", icon: "gear", tone: "gray" },
      { id: "outputs", x: 24, y: 480, w: 200, label: "Outputs", sub: "webAppUrl", icon: "arrowR", tone: "green" },
      { id: "logs", x: 300, y: 90, w: 205, label: "logs", sub: "Log Analytics", icon: "logs", tone: "purple" },
      { id: "insights", x: 300, y: 260, w: 205, label: "insights", sub: "App Insights", icon: "chart", tone: "purple" },
      { id: "storage", x: 710, y: 90, w: 205, label: "storage", sub: "Storage account", icon: "storage", tone: "teal" },
      { id: "plan", x: 710, y: 260, w: 205, label: "plan", sub: "App Service plan", icon: "server", tone: "blue" },
      { id: "web", x: 505, y: 440, w: 205, label: "web", sub: "Web App", icon: "app", tone: "blue" }
    ],
    edges: [
      { id: "e-params", from: "params", to: "rg", dir: "h", label: "names", manual: true },
      { id: "e-vars", from: "vars", to: "rg", dir: "h", label: "suffix, tags", manual: true },
      { id: "e-ins-logs", from: "insights", to: "logs", label: "logs.id", labelDx: 32, labelDy: 4 },
      { id: "e-web-plan", from: "web", to: "plan", label: "plan.id" },
      { id: "e-web-ins", from: "web", to: "insights", label: "ConnectionString" },
      { id: "e-out", from: "web", to: "outputs", dir: "h", label: "defaultHostName", manual: true }
    ]
  },

  steps: [
    {
      short: "Empty file", tag: "problem",
      title: "Start with an empty file",
      show: ["file"],
      metrics: { lines: "0", resources: "0", block: "—" },
      body: [
        "We want the five-resource workload from the architecture lesson as code. Create <code>infra/main.bicep</code> in your repo.",
        "A Bicep file has four kinds of blocks: <b>parameters</b>, <b>variables</b>, <b>resources</b> and <b>outputs</b>. We'll add them in that order."
      ],
      key: "Install the Bicep extension for VS Code. It completes resource types and property names and flags mistakes as you type."
    },
    {
      short: "Parameters", tag: "code",
      title: "Parameters: the values that change",
      add: ["params"],
      focus: ["params", "file"],
      metrics: { lines: "16", block: "param" },
      body: [
        "Parameters are inputs you pass at deploy time, so the same file works for dev, test and prod.",
        "Decorators such as <code>@allowed</code> and <code>@maxLength</code> reject bad values before anything is deployed."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text:
        "@description('Short prefix for every resource name (3-12 letters).')\n@minLength(3)\n@maxLength(12)\nparam appName string\n\n@allowed([\n  'dev'\n  'test'\n  'prod'\n])\nparam environment string = 'dev'\n\nparam location string = resourceGroup().location" }
    },
    {
      short: "Variables", tag: "code",
      title: "Variables: values worked out inside the file",
      add: ["vars"],
      focus: ["vars", "file"],
      metrics: { lines: "23", block: "var" },
      body: [
        "Variables hold values you calculate once and reuse. <code>uniqueString()</code> turns the resource group id into a short, stable suffix, so globally unique names don't clash.",
        "A shared <code>tags</code> object labels every resource with its app and environment."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text: "var suffix = uniqueString(resourceGroup().id)\nvar tags = {\n  app: appName\n  env: environment\n}" }
    },
    {
      short: "First resource", tag: "code",
      title: "Your first resource",
      add: ["rg", "logs", "e-params", "e-vars"],
      focus: ["logs", "rg", "params", "vars", "e-params", "e-vars"],
      flows: [{ edge: "e-params", kind: "deploy", dur: 1.5 }, { edge: "e-vars", kind: "deploy", dur: 1.5, delay: 0.4 }],
      metrics: { lines: "35", resources: "1", block: "resource" },
      body: [
        "A resource line has three parts: a <b>symbolic name</b> you use inside the file (<code>logs</code>), the <b>type</b>, and an <b>API version</b> after the <code>@</code>.",
        "Inside the braces go the Azure name, the location, tags and the resource's own properties."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text:
        "resource logs 'Microsoft.OperationalInsights/workspaces@2023-09-01' = {\n  name: 'log-${appName}-${environment}'\n  location: location\n  tags: tags\n  properties: {\n    sku: {\n      name: 'PerGB2018'\n    }\n    retentionInDays: 30\n  }\n}" }
    },
    {
      short: "References", tag: "code",
      title: "Reference one resource from another",
      add: ["insights"],
      focus: ["insights", "logs", "e-ins-logs"],
      flows: [{ edge: "e-ins-logs", kind: "deploy", dur: 1.4 }],
      metrics: { lines: "47", resources: "2", block: "reference" },
      body: [
        "Application Insights must know which workspace to write to. Writing <code>logs.id</code> reads the id of the resource above.",
        "That reference also tells Bicep the order: <b>logs</b> must exist before <b>insights</b>. You never write the order yourself."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text:
        "resource insights 'Microsoft.Insights/components@2020-02-02' = {\n  name: 'appi-${appName}-${environment}'\n  location: location\n  tags: tags\n  kind: 'web'\n  properties: {\n    Application_Type: 'web'\n    WorkspaceResourceId: logs.id   // reference = dependency\n  }\n}" }
    },
    {
      short: "The rest", tag: "code",
      title: "Storage, plan and the web app",
      add: ["storage", "plan", "web"],
      focus: ["storage", "plan", "web", "e-web-plan", "e-web-ins"],
      flows: [{ edge: "e-web-plan", kind: "deploy", dur: 1.4 }, { edge: "e-web-ins", kind: "deploy", dur: 1.4, delay: 0.5 }],
      metrics: { lines: "102", resources: "5" },
      body: [
        "The web app uses two references: <code>plan.id</code> (where it runs) and the App Insights connection string (where telemetry goes).",
        "Storage has no references, so it can be created at the same time as everything else."
      ],
      code: { lang: "bicep", title: "infra/main.bicep (web app)", text:
        "resource web 'Microsoft.Web/sites@2023-12-01' = {\n  name: 'app-${appName}-${environment}-${suffix}'\n  location: location\n  identity: {\n    type: 'SystemAssigned'\n  }\n  properties: {\n    serverFarmId: plan.id\n    httpsOnly: true\n    siteConfig: {\n      appSettings: [\n        {\n          name: 'APPLICATIONINSIGHTS_CONNECTION_STRING'\n          value: insights.properties.ConnectionString\n        }\n      ]\n    }\n  }\n}" }
    },
    {
      short: "Outputs", tag: "code",
      title: "Outputs hand values back",
      add: ["outputs", "e-out"],
      focus: ["outputs", "web", "e-out"],
      flows: [{ edge: "e-out", kind: "deploy", dur: 1.4 }],
      metrics: { lines: "105", block: "output" },
      body: [
        "Some values only exist after deployment, like the web app's address. An <b>output</b> returns them.",
        "Our pipeline's smoke test reads <code>webAppUrl</code> to know which URL to check."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text: "output webAppName string = web.name\noutput webAppUrl string = 'https://${web.properties.defaultHostName}'" }
    },
    {
      short: "Check & deploy", tag: "tryit",
      title: "Check the file, then deploy it",
      focus: null,
      body: [
        "<code>az bicep build</code> checks syntax and runs the linter without touching Azure. Then preview with what-if and deploy.",
        "The full file is in <code>samples/infra/main.bicep</code>, ready to copy."
      ],
      code: { lang: "bash", title: "terminal", text:
        "az bicep build --file infra/main.bicep\n\naz deployment group what-if -g rg-demo-dev \\\n  -f infra/main.bicep -p appName=demoapp environment=dev\n\naz deployment group create -g rg-demo-dev \\\n  -f infra/main.bicep -p appName=demoapp environment=dev" }
    }
  ]
});
