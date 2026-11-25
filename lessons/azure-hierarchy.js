AZL.registerLesson({
  id: "azure-hierarchy",
  title: "Where Things Live in Azure",
  subtitle: "Zoom out from one web app to your whole organization, and meet the API behind every click.",
  minutes: 8,
  level: "Beginner",

  metrics: [
    { id: "level", label: "Level", icon: "layers" },
    { id: "controls", label: "Controls", icon: "key" }
  ],
  legend: [{ kind: "request", label: "request to Azure" }],

  learn: [
    { text: "What a resource and a resource group are", step: 3 },
    { text: "Why subscriptions matter for billing and access", step: 4 },
    { text: "Where users and pipeline identities live", step: 6 },
    { text: "How every tool talks to Azure Resource Manager", step: 7 },
    { text: "Why a pipeline gets the smallest possible scope", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "tenant", x: 430, y: 24, w: 512, h: 552, label: "Tenant", sub: "Microsoft Entra ID", icon: "building", tone: "gray" },
      { id: "mg", x: 448, y: 70, w: 476, h: 488, label: "Management group", sub: "optional", icon: "layers", tone: "purple" },
      { id: "sub", x: 466, y: 116, w: 440, h: 424, label: "Subscription", sub: "billing + access", icon: "card", tone: "orange" },
      { id: "rg", x: 484, y: 162, w: 404, h: 360, label: "Resource group", sub: "rg-demo-dev", icon: "folder", tone: "blue" }
    ],
    nodes: [
      { id: "web", x: 500, y: 214, w: 180, label: "Web App", sub: "app-demoapp-dev", icon: "app", tone: "blue" },
      { id: "plan", x: 694, y: 214, w: 180, label: "Plan", sub: "asp-demoapp-dev", icon: "server", tone: "blue" },
      { id: "storage", x: 500, y: 300, w: 180, label: "Storage", sub: "stdemoapp…", icon: "storage", tone: "teal" },
      { id: "insights", x: 694, y: 300, w: 180, label: "App Insights", sub: "appi-demoapp-dev", icon: "chart", tone: "purple" },
      { id: "logs", x: 597, y: 386, w: 180, label: "Log Analytics", sub: "log-demoapp-dev", icon: "logs", tone: "purple" },
      { id: "portal", x: 24, y: 110, w: 170, label: "Azure portal", sub: "clicks", icon: "portal", tone: "gray" },
      { id: "cli", x: 24, y: 268, w: 170, label: "Azure CLI", sub: "az …", icon: "terminal", tone: "gray" },
      { id: "pipeline", x: 24, y: 426, w: 170, label: "Pipeline", sub: "YAML + Bicep", icon: "pipeline", tone: "orange" },
      { id: "arm", x: 226, y: 262, w: 196, h: 76, label: "ARM", sub: "Resource Manager", icon: "hub", tone: "blue" }
    ],
    edges: [
      { id: "e-portal", from: "portal", to: "arm", dir: "h" },
      { id: "e-cli", from: "cli", to: "arm", dir: "h" },
      { id: "e-pipe", from: "pipeline", to: "arm", dir: "h" },
      { id: "e-arm", from: "arm", to: "rg", dir: "h" }
    ]
  },

  steps: [
    {
      short: "The question", tag: "problem",
      title: "Where does a web app actually live?",
      show: ["web"],
      body: [
        "You create a web app in Azure and it seems to float somewhere in “the cloud”.",
        "In reality it sits inside <b>four nested containers</b>. Each one decides something different: who pays, who is allowed to change it, and which rules apply."
      ],
      key: "Knowing these levels tells you where your code deploys and who can touch it."
    },
    {
      short: "Resources", tag: "concept",
      title: "A resource is one service",
      show: ["web", "plan", "storage", "insights", "logs"],
      focus: ["web", "plan", "storage", "insights", "logs"],
      metrics: { level: "Resource", controls: "Its settings" },
      body: [
        "A <b>resource</b> is a single thing you can create: a web app, a storage account, a database.",
        "Every resource has a <b>type</b> (for example <code>Microsoft.Web/sites</code>), a <b>name</b> and a <b>location</b> (a region such as <code>eastus2</code>)."
      ],
      key: "Our course workload has five resources. You will meet all of them again in later lessons."
    },
    {
      short: "Resource group", tag: "concept",
      title: "A resource group is a folder with one lifecycle",
      add: ["rg"],
      focus: ["rg", "web", "plan", "storage", "insights", "logs"],
      metrics: { level: "Resource group", controls: "Lifecycle" },
      body: [
        "Every resource belongs to exactly one <b>resource group</b>. Think of it as a folder.",
        "Put things that are created, updated and deleted <b>together</b> in the same group. Deleting the group deletes everything inside it."
      ],
      key: "One app + one environment = one resource group is a simple, safe starting rule.",
      code: { lang: "bash", title: "terminal", text: "az group create --name rg-demo-dev --location eastus2" }
    },
    {
      short: "Subscription", tag: "concept",
      title: "A subscription is where the bill goes",
      add: ["sub"],
      focus: ["sub"],
      metrics: { level: "Subscription", controls: "Billing & quotas" },
      body: [
        "Resource groups live inside a <b>subscription</b>. Costs are counted per subscription, and quotas (how many cores, which AI models) are set here.",
        "Many companies use separate subscriptions for development and production so that mistakes and costs stay apart."
      ]
    },
    {
      short: "Management group", tag: "concept",
      title: "Management groups apply rules to many subscriptions",
      add: ["mg"],
      focus: ["mg"],
      metrics: { level: "Management group", controls: "Policy" },
      body: [
        "Big organizations group subscriptions into <b>management groups</b> and attach <b>Azure Policy</b> there, for example “only these regions” or “every resource needs an owner tag”.",
        "Small teams can skip this level. Rules set higher up flow down to everything below."
      ]
    },
    {
      short: "Tenant", tag: "concept",
      title: "The tenant holds every identity",
      add: ["tenant"],
      focus: ["tenant"],
      metrics: { level: "Tenant", controls: "Identity" },
      body: [
        "At the top is your <b>tenant</b>: your organization's directory in <b>Microsoft Entra ID</b>.",
        "It stores people and groups, and also the identities that apps and <b>pipelines</b> use to sign in. That matters later, when our pipeline signs in without a password."
      ],
      key: "Tenant → management group → subscription → resource group → resource."
    },
    {
      short: "Resource Manager", tag: "concept",
      title: "Every tool talks to one API",
      add: ["arm", "portal", "cli", "pipeline"],
      focus: ["arm", "portal", "cli", "pipeline", "rg", "e-portal", "e-cli", "e-pipe", "e-arm"],
      flows: [
        { edge: "e-portal", kind: "request", dur: 1.6 },
        { edge: "e-cli", kind: "request", dur: 1.6, delay: 0.4 },
        { edge: "e-pipe", kind: "request", dur: 1.6, delay: 0.8 },
        { edge: "e-arm", kind: "deploy", dur: 1.4, delay: 0.6 }
      ],
      metrics: { level: "ARM API", controls: "Every change" },
      body: [
        "Clicking in the portal, typing <code>az</code> commands or running a pipeline all end at the same place: <b>Azure Resource Manager (ARM)</b>.",
        "ARM checks who you are, checks your permissions at each level, and then creates or updates the resources."
      ],
      key: "Because everything goes through ARM, a pipeline can do exactly what you can do in the portal, and it is repeatable."
    },
    {
      short: "Smallest scope", tag: "recap",
      title: "Give the pipeline the smallest scope",
      focus: ["pipeline", "arm", "rg", "e-pipe", "e-arm"],
      flows: [{ edge: "e-pipe", kind: "request", dur: 1.6 }, { edge: "e-arm", kind: "deploy", dur: 1.4, delay: 0.5 }],
      metrics: { level: "rg-demo-dev", controls: "Pipeline access" },
      body: [
        "Permissions are given at a <b>scope</b>: one of the levels you just saw. Access given at a level flows down to everything inside it.",
        "Our pipeline will get the <b>Contributor</b> role on <b>one resource group only</b>. It cannot touch anything else in the subscription."
      ],
      code: { lang: "bash", title: "least privilege", text:
        "az role assignment create \\\n  --assignee \"$APP_ID\" --role Contributor \\\n  --scope \"/subscriptions/$SUB_ID/resourceGroups/rg-demo-dev\"" }
    }
  ]
});
