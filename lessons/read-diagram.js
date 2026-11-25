AZL.registerLesson({
  id: "read-diagram",
  title: "Read an Architecture Diagram",
  subtitle: "A repeatable way to read any Azure diagram: boundaries first, then the entry point, the numbered flow, and what isn't drawn.",
  minutes: 8,
  level: "Beginner",

  metrics: [
    { id: "pass", label: "Reading pass", icon: "eye" },
    { id: "found", label: "You found", icon: "sparkle" }
  ],
  legend: [{ kind: "request", label: "request flow (solid)" }, { kind: "deploy", label: "telemetry / config (dashed)" }],

  learn: [
    { text: "Read boundaries from the outside in", step: 2 },
    { text: "Find the entry point and follow numbered flows", step: 4 },
    { text: "Tell request arrows from supporting arrows", step: 5 },
    { text: "Spot trust boundaries and private traffic", step: 6 },
    { text: "Ask about what the diagram leaves out", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "sub", x: 196, y: 16, w: 748, h: 568, label: "Subscription", sub: "shop-prod", icon: "card", tone: "orange" },
      { id: "rg", x: 216, y: 56, w: 708, h: 508, label: "Resource group", sub: "rg-shop-prod", icon: "folder", tone: "blue" },
      { id: "vnet", x: 520, y: 290, w: 384, h: 254, label: "Virtual network", sub: "private traffic only", icon: "shield", tone: "teal" }
    ],
    nodes: [
      { id: "user", x: 16, y: 250, w: 160, label: "Customer", sub: "browser", icon: "user", tone: "gray" },
      { id: "web", x: 250, y: 250, w: 230, label: "Web App", sub: "VNet integration", icon: "app", tone: "blue" },
      { id: "insights", x: 250, y: 100, w: 230, label: "App Insights", sub: "telemetry", icon: "chart", tone: "purple" },
      { id: "kv", x: 540, y: 100, w: 230, label: "Key Vault", sub: "secrets and certificates", icon: "key", tone: "orange" },
      { id: "sql", x: 560, y: 340, w: 320, label: "Azure SQL Database", sub: "private endpoint", icon: "storage", tone: "teal" },
      { id: "storage", x: 560, y: 454, w: 320, label: "Storage", sub: "private endpoint", icon: "storage", tone: "teal" }
    ],
    edges: [
      { id: "e1", from: "user", to: "web", dir: "h", label: "1 · HTTPS", manual: true },
      { id: "e2", from: "web", to: "sql", dir: "h", label: "2 · query", labelAt: 0.5, labelDx: -18, labelDy: -8, manual: true },
      { id: "e3", from: "web", to: "storage", dir: "h", label: "3 · images", labelAt: 0.62, labelDx: -40, labelDy: 4, manual: true },
      { id: "e-kv", from: "web", to: "kv", dashed: true, label: "config", manual: true },
      { id: "e-tel", from: "web", to: "insights", dir: "v", dashed: true, label: "telemetry", manual: true, labelDx: 40, labelDy: 4 }
    ]
  },

  steps: [
    {
      short: "The diagram", tag: "problem",
      title: "Boxes and lines: where do you start?",
      show: ["sub", "rg", "vnet", "user", "web", "insights", "kv", "sql", "storage", "e1", "e2", "e3", "e-kv", "e-tel"],
      metrics: { pass: "—", found: "—" },
      body: [
        "This is a typical web shop on Azure. A diagram like this answers many questions at once, which makes it hard to read in one go.",
        "Read it in passes, each with one question. The next steps go through them."
      ]
    },
    {
      short: "Boundaries", tag: "concept",
      title: "Pass 1: boundaries, from the outside in",
      focus: ["sub", "rg", "vnet"],
      metrics: { pass: "1 · boundaries", found: "subscription → group → network" },
      body: [
        "Start with the nested boxes: subscription, resource group, then the virtual network. They tell you who pays, what is deployed and deleted together, and which parts talk only privately.",
        "Anything outside every box, like the customer, is on the public internet."
      ]
    },
    {
      short: "Entry", tag: "concept",
      title: "Pass 2: find the entry point",
      focus: ["user", "web", "e1"],
      flows: [{ edge: "e1", kind: "request", dur: 1.4 }],
      metrics: { pass: "2 · entry point", found: "the Web App" },
      body: [
        "Find where outside traffic enters. Here customers reach only the <b>Web App</b> over HTTPS; nothing else accepts public requests.",
        "The entry point is where you look first for security (TLS, authentication) and for scaling."
      ]
    },
    {
      short: "Flow", tag: "concept",
      title: "Pass 3: follow the numbered request flow",
      focus: ["user", "web", "sql", "storage", "e1", "e2", "e3"],
      flows: [{ edge: "e1", kind: "request", dur: 1.4 }, { edge: "e2", kind: "request", dur: 1.4, delay: 0.7 }, { edge: "e3", kind: "request", dur: 1.4, delay: 1.1 }],
      metrics: { pass: "3 · request flow", found: "1 → 2 → 3" },
      body: [
        "Numbers give the order of one user action: 1, the page request; 2, the app queries the database; 3, it loads product images from storage.",
        "If a diagram has no numbers, trace one user action with your finger and number it yourself."
      ]
    },
    {
      short: "Arrow styles", tag: "concept",
      title: "Pass 4: solid arrows versus dashed arrows",
      focus: ["web", "insights", "kv", "e-kv", "e-tel"],
      flows: [{ edge: "e-tel", kind: "deploy", dur: 1.3 }, { edge: "e-kv", kind: "deploy", dur: 1.3, delay: 0.5 }],
      metrics: { pass: "4 · arrow styles", found: "supporting services" },
      body: [
        "Here, solid arrows are the request path; dashed arrows are supporting traffic, such as telemetry to App Insights and reading settings from Key Vault.",
        "Every team uses its own conventions, so <b>read the legend</b>. A diagram without a legend is a question to ask its author."
      ]
    },
    {
      short: "Trust", tag: "concept",
      title: "Pass 5: trust boundaries and private traffic",
      focus: ["vnet", "web", "sql", "storage", "e2", "e3"],
      metrics: { pass: "5 · trust boundaries", found: "private endpoints" },
      body: [
        "Each time an arrow crosses a boundary, ask what protects that crossing. The database and storage are reached through <b>private endpoints</b> inside the virtual network, so they are not exposed to the internet.",
        "The web app joins the network through <b>VNet integration</b> so it can reach them."
      ]
    },
    {
      short: "Missing", tag: "debug",
      title: "Pass 6: what isn't drawn?",
      focus: null,
      metrics: { pass: "6 · gaps", found: "questions to ask" },
      body: [
        "Diagrams leave things out. Ask: <b>Identity</b>: does the app use a managed identity or stored keys? <b>Resilience</b>: zones, a second region, backups? <b>Operations</b>: alerts, who gets paged? <b>Delivery</b>: how is it deployed?",
        "The answers often matter more than the boxes that are drawn."
      ],
      key: "A good review question is “what happens when this box is down?”. Ask it of every box on the request path."
    },
    {
      short: "Draw yours", tag: "recap",
      title: "Drawing your own diagrams",
      focus: null,
      metrics: { pass: "all six", found: "—" },
      body: [
        "Keep one level of detail per diagram (a big-picture view, then a zoomed-in view), number the main flow, add a legend, and label boundaries.",
        "Draw from the same names you use in Bicep so the picture and the code match. The next lessons zoom in on identity and monitoring."
      ]
    }
  ]
});
