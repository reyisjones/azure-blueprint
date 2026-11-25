AZL.registerLesson({
  id: "regions",
  title: "Regions & Resource Groups",
  subtitle: "Where your resources physically run, how availability zones protect them, and the rules that govern resource groups.",
  minutes: 9,
  level: "Beginner",

  metrics: [
    { id: "scope", label: "Looking at", icon: "eye" },
    { id: "protects", label: "Protects against", icon: "shield" }
  ],
  legend: [{ kind: "deploy", label: "where a resource runs" }],

  learn: [
    { text: "What a region and an availability zone are", step: 3 },
    { text: "How to choose a region", step: 4 },
    { text: "Why a resource group's location is only metadata", step: 6 },
    { text: "The rules of resource groups", step: 7 },
    { text: "How to name and place things in code", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "region-e", x: 16, y: 24, w: 452, h: 300, label: "Region: East US 2", sub: "eastus2", icon: "globe", tone: "blue" },
      { id: "region-w", x: 492, y: 24, w: 452, h: 300, label: "Region: West Europe", sub: "westeurope", icon: "globe", tone: "teal" },
      { id: "rg", x: 16, y: 360, w: 928, h: 216, label: "Resource group", sub: "rg-demo-dev · metadata stored in eastus2", icon: "folder", tone: "gray" }
    ],
    nodes: [
      { id: "e-z1", x: 36, y: 140, w: 130, h: 60, label: "Zone 1", sub: "datacenter", icon: "building", tone: "blue" },
      { id: "e-z2", x: 176, y: 140, w: 130, h: 60, label: "Zone 2", sub: "datacenter", icon: "building", tone: "blue" },
      { id: "e-z3", x: 316, y: 140, w: 130, h: 60, label: "Zone 3", sub: "datacenter", icon: "building", tone: "blue" },
      { id: "w-z1", x: 512, y: 140, w: 130, h: 60, label: "Zone 1", sub: "datacenter", icon: "building", tone: "teal" },
      { id: "w-z2", x: 652, y: 140, w: 130, h: 60, label: "Zone 2", sub: "datacenter", icon: "building", tone: "teal" },
      { id: "w-z3", x: 792, y: 140, w: 130, h: 60, label: "Zone 3", sub: "datacenter", icon: "building", tone: "teal" },
      { id: "web", x: 40, y: 440, w: 260, label: "Web App", sub: "location: eastus2", icon: "app", tone: "blue" },
      { id: "storage", x: 340, y: 440, w: 260, label: "Storage", sub: "eastus2 · zone-redundant", icon: "storage", tone: "teal" },
      { id: "logs", x: 640, y: 440, w: 280, label: "Log Analytics", sub: "location: westeurope", icon: "logs", tone: "purple" }
    ],
    edges: [
      { id: "e-pair", from: "region-e", to: "region-w", dir: "h", dashed: true, label: "second region", manual: true },
      { id: "e-web", from: "web", to: "e-z1", dir: "v", manual: true },
      { id: "e-s1", from: "storage", to: "e-z2", dir: "v", dashed: true, manual: true },
      { id: "e-s2", from: "storage", to: "e-z3", dir: "v", dashed: true, manual: true },
      { id: "e-logs", from: "logs", to: "w-z2", dir: "v", manual: true }
    ]
  },

  steps: [
    {
      short: "The question", tag: "problem",
      title: "Where does “the cloud” actually run?",
      show: ["web"],
      metrics: { scope: "one resource", protects: "—" },
      body: [
        "Every Azure resource runs on real hardware in a real building. When you create one you choose its <b>location</b>, and that choice affects speed, cost, legal requirements and what happens when something breaks.",
        "Let's zoom out from the web app to the datacenters behind it."
      ]
    },
    {
      short: "Region", tag: "concept",
      title: "A region is a set of datacenters in one area",
      add: ["region-e"],
      focus: ["region-e"],
      metrics: { scope: "region", protects: "—" },
      body: [
        "A <b>region</b> such as <code>eastus2</code> or <code>westeurope</code> is a group of datacenters close enough together for very fast connections.",
        "You pick the region when you create a resource. In Bicep it's the <code>location</code> property."
      ]
    },
    {
      short: "Zones", tag: "concept",
      title: "Availability zones: separate buildings inside a region",
      add: ["e-z1", "e-z2", "e-z3"],
      focus: ["region-e", "e-z1", "e-z2", "e-z3"],
      metrics: { scope: "availability zones", protects: "one datacenter failing" },
      body: [
        "Many regions have three <b>availability zones</b>: physically separate datacenters with their own power, cooling and network.",
        "A <b>zone-redundant</b> service keeps copies in several zones, so losing one building doesn't take you offline. Not every region or service supports zones, so check before you commit."
      ]
    },
    {
      short: "Choosing", tag: "concept",
      title: "How to choose a region",
      add: ["region-w", "w-z1", "w-z2", "w-z3"],
      focus: ["region-e", "region-w"],
      metrics: { scope: "two regions", protects: "—" },
      body: [
        "Four questions: Is it <b>close to your users</b> (latency)? Does it meet <b>data residency</b> rules? Does it offer the <b>services and sizes</b> you need, such as a specific AI model, with enough quota? What does it <b>cost</b> there?",
        "Prices and service availability differ by region, so compare before you hard-code one."
      ]
    },
    {
      short: "Pairs", tag: "concept",
      title: "Paired regions for disaster recovery",
      add: ["e-pair"],
      focus: ["region-e", "region-w", "e-pair"],
      metrics: { scope: "region pair", protects: "a whole region failing" },
      body: [
        "Many regions are <b>paired</b> with another region in the same geography. Azure staggers platform updates across a pair and prioritises recovering one of them in a large outage. Some newer regions have no pair.",
        "Zones protect against a building failing; a second region protects against the whole region failing. The second costs more and needs a real failover plan. Here West Europe simply stands in as a second region; check a region\u2019s actual pair in the Azure documentation before planning failover."
      ]
    },
    {
      short: "RG location", tag: "concept",
      title: "A resource group's location is only for its metadata",
      add: ["rg", "storage", "logs", "e-web", "e-s1", "e-s2", "e-logs"],
      focus: ["rg", "web", "storage", "logs", "e-web", "e-s1", "e-s2", "e-logs"],
      flows: [{ edge: "e-web", kind: "deploy", dur: 1.3 }, { edge: "e-s1", kind: "deploy", dur: 1.3, delay: 0.3 }, { edge: "e-s2", kind: "deploy", dur: 1.3, delay: 0.3 }, { edge: "e-logs", kind: "deploy", dur: 1.3, delay: 0.6 }],
      metrics: { scope: "resource group", protects: "—" },
      body: [
        "A resource group also has a location, but it only says where the group's <b>metadata</b> is stored. The resources inside can live in other regions.",
        "Mixing regions is allowed but usually a mistake: traffic between regions is slower and costs more. Keep a workload in one region unless you have a reason."
      ]
    },
    {
      short: "Rules", tag: "concept",
      title: "Five rules of resource groups",
      focus: ["rg"],
      body: [
        "1. Every resource is in exactly <b>one</b> group. 2. Groups <b>can't be nested</b>. 3. Deleting a group <b>deletes everything</b> in it. 4. Roles and policies assigned to a group apply to everything inside. 5. Many resource types can be moved to another group later, but not all.",
        "So group by <b>lifecycle and owner</b>: one app and one environment per group is a good default."
      ],
      key: "If two resources are always created, changed and deleted together, they belong in the same resource group."
    },
    {
      short: "In code", tag: "code",
      title: "Naming and location in code",
      focus: null,
      metrics: { scope: "—", protects: "—" },
      body: [
        "A predictable name such as <code>rg-&lt;app&gt;-&lt;env&gt;</code> or <code>rg-&lt;app&gt;-&lt;env&gt;-&lt;region&gt;</code> tells everyone what a group holds. Microsoft's Cloud Adoption Framework suggests short type prefixes like <code>rg-</code>, <code>app-</code> and <code>st</code>.",
        "Our Bicep file takes the location from the resource group by default, so the region is chosen once, when the group is created."
      ],
      code: { lang: "bicep", title: "infra/main.bicep + terminal", text: "param location string = resourceGroup().location\n\n// terminal: the region is chosen here, once\n// az group create --name rg-demo-dev --location eastus2" }
    }
  ]
});
