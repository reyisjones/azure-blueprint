AZL.registerLesson({
  id: "web-workload",
  title: "Anatomy of a Web Workload",
  subtitle: "Follow one visitor through the five resources we will later build with code.",
  minutes: 9,
  level: "Beginner",

  metrics: [
    { id: "visitor", label: "Visitor", icon: "user" },
    { id: "resources", label: "Resources", icon: "layers" },
    { id: "secrets", label: "Passwords in config", icon: "key" }
  ],
  legend: [
    { kind: "request", label: "request" },
    { kind: "response", label: "response" },
    { kind: "deploy", label: "telemetry / data" }
  ],

  learn: [
    { text: "What App Service and its plan each do", step: 3 },
    { text: "Where files and data are stored", step: 4 },
    { text: "How telemetry reaches Log Analytics", step: 5 },
    { text: "Why managed identity removes passwords", step: 6 },
    { text: "How a diagram turns into Bicep code", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "rg", x: 248, y: 28, w: 690, h: 548, label: "Resource group", sub: "rg-demo-dev · eastus2", icon: "folder", tone: "blue" }
    ],
    nodes: [
      { id: "user", x: 24, y: 262, w: 170, label: "Visitor", sub: "web browser", icon: "user", tone: "gray" },
      { id: "web", x: 290, y: 254, w: 200, h: 80, label: "Web App", sub: "Node 20 · HTTPS", icon: "app", tone: "blue" },
      { id: "plan", x: 290, y: 450, w: 200, label: "App Service plan", sub: "B1 · Linux", icon: "server", tone: "blue" },
      { id: "mi", x: 290, y: 80, w: 200, label: "Managed identity", sub: "no password", icon: "badge", tone: "orange" },
      { id: "storage", x: 666, y: 80, w: 236, label: "Storage account", sub: "Standard_LRS · TLS 1.2", icon: "storage", tone: "teal" },
      { id: "insights", x: 666, y: 262, w: 236, label: "Application Insights", sub: "requests, errors", icon: "chart", tone: "purple" },
      { id: "logs", x: 666, y: 450, w: 236, label: "Log Analytics", sub: "workspace · 30 days", icon: "logs", tone: "purple" }
    ],
    edges: [
      { id: "e-user", from: "user", to: "web", label: "HTTPS" },
      { id: "e-plan", from: "web", to: "plan", label: "runs on", dashed: true, labelDx: 34, labelDy: 4 },
      { id: "e-mi", from: "web", to: "mi", label: "identity", dashed: true, labelDx: 34, labelDy: 4 },
      { id: "e-storage", from: "web", to: "storage", label: "files", dir: "h" },
      { id: "e-insights", from: "web", to: "insights", label: "telemetry", dir: "h" },
      { id: "e-logs", from: "insights", to: "logs", label: "stores", labelDx: 34, labelDy: 4 }
    ]
  },

  steps: [
    {
      short: "The goal", tag: "problem",
      title: "A shop needs a small, reliable website",
      show: ["user"],
      metrics: { visitor: "waiting", resources: "0" },
      body: [
        "A small business wants an online shop. It must be fast, use HTTPS, keep files safely, and tell the team when something breaks.",
        "Let's build the architecture one box at a time and follow a visitor through it."
      ],
      key: "Draw the architecture before writing any code. Each box becomes a resource; each arrow usually becomes a reference."
    },
    {
      short: "Web App", tag: "concept",
      title: "App Service runs your code",
      add: ["web"],
      focus: ["user", "web"],
      flows: [{ edge: "e-user", kind: "request", dur: 1.6 }, { edge: "e-user", kind: "response", dur: 1.6, reverse: true, delay: 0.8 }],
      metrics: { visitor: "GET /", resources: "1" },
      body: [
        "An <b>App Service Web App</b> hosts the website and API. You upload code; Azure handles the web server, TLS certificates and patching.",
        "We turn on <b>HTTPS only</b>, so plain HTTP requests are redirected."
      ]
    },
    {
      short: "Plan", tag: "concept",
      title: "The plan is the server you pay for",
      add: ["plan"],
      focus: ["web", "plan"],
      metrics: { visitor: "served", resources: "2" },
      body: [
        "A web app always runs on an <b>App Service plan</b>: the CPU and memory you rent. Ours is <b>B1 Linux</b>, a small and cheap size.",
        "Several apps can share one plan. To handle more traffic, you scale the <b>plan</b>, not the app."
      ],
      key: "Cost lives on the plan. Deleting the app but keeping the plan still costs money."
    },
    {
      short: "Storage", tag: "concept",
      title: "Storage keeps files and data",
      add: ["storage"],
      focus: ["web", "storage"],
      flows: [{ edge: "e-storage", kind: "deploy", dur: 1.5 }],
      metrics: { visitor: "uploads image", resources: "3" },
      body: [
        "Product images and uploads go to a <b>Storage account</b>. The web app's own disk is temporary, so anything important must live here.",
        "We require TLS 1.2 and block public blob access by default."
      ]
    },
    {
      short: "Telemetry", tag: "concept",
      title: "Monitoring sees every request",
      add: ["insights", "logs"],
      focus: ["web", "insights", "logs"],
      flows: [{ edge: "e-insights", kind: "deploy", dur: 1.4 }, { edge: "e-logs", kind: "deploy", dur: 1.4, delay: 0.7 }],
      metrics: { visitor: "1 request logged", resources: "5" },
      body: [
        "<b>Application Insights</b> records requests, response times and errors from the app.",
        "It stores that data in a <b>Log Analytics workspace</b>, where you can search it and build alerts."
      ],
      key: "If you can't see it, you can't fix it. Add monitoring on day one, not after the first outage."
    },
    {
      short: "Identity", tag: "concept",
      title: "Managed identity: no passwords in config",
      add: ["mi"],
      focus: ["web", "mi", "storage"],
      flows: [{ edge: "e-mi", kind: "request", dur: 1.4 }, { edge: "e-storage", kind: "deploy", dur: 1.5, delay: 0.7 }],
      metrics: { secrets: "0" },
      body: [
        "Instead of pasting a storage key into the app settings, we give the web app a <b>managed identity</b>.",
        "Azure creates and rotates its credentials automatically. You then grant that identity access to storage with a role."
      ]
    },
    {
      short: "One folder", tag: "concept",
      title: "Everything shares one resource group",
      add: ["rg"],
      focus: ["user", "rg", "web", "plan", "mi", "storage", "insights", "logs"],
      flows: [{ edge: "e-user", kind: "request", dur: 1.6 }, { edge: "e-user", kind: "response", dur: 1.6, reverse: true, delay: 0.8 },
              { edge: "e-insights", kind: "deploy", dur: 1.4, delay: 0.3 }],
      metrics: { visitor: "happy" },
      body: [
        "All five resources go in <b>rg-demo-dev</b>. They are created together and can be deleted together.",
        "For test and production we will deploy the same design into <b>rg-demo-test</b> and <b>rg-demo-prod</b> using the same code."
      ]
    },
    {
      short: "To code", tag: "code",
      title: "Every arrow becomes a reference in code",
      focus: ["web", "plan", "insights", "e-plan", "e-insights"],
      body: [
        "In Bicep, the arrow “runs on” becomes <code>serverFarmId: plan.id</code>. The telemetry arrow becomes the connection string setting.",
        "Bicep reads those references and works out the deploy order for you: the plan first, then the app."
      ],
      code: { lang: "bicep", title: "infra/main.bicep (excerpt)", text:
        "resource web 'Microsoft.Web/sites@2023-12-01' = {\n  name: 'app-${appName}-${environment}'\n  location: location\n  identity: {\n    type: 'SystemAssigned'               // managed identity\n  }\n  properties: {\n    serverFarmId: plan.id                 // arrow: runs on\n    httpsOnly: true\n  }\n}" }
    }
  ]
});
