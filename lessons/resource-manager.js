AZL.registerLesson({
  id: "resource-manager",
  title: "How Resource Manager Works",
  subtitle: "Follow one request through the Azure Resource Manager API: identity, permissions, policy, the resource provider, and the records it leaves.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "stage", label: "Request is at", icon: "hub" },
    { id: "answer", label: "Answer so far", icon: "check" }
  ],
  legend: [{ kind: "request", label: "request" }, { kind: "deploy", label: "change applied" }, { kind: "error", label: "refused" }],

  learn: [
    { text: "Why every tool uses the same API", step: 2 },
    { text: "The order of checks: identity, role, policy", step: 5 },
    { text: "What resource providers do", step: 6 },
    { text: "How a Bicep deployment becomes API calls", step: 7 },
    { text: "Where to see who changed what", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "checks", x: 466, y: 24, w: 232, h: 400, label: "Checks", sub: "in order", icon: "shield", tone: "purple" },
      { id: "providers", x: 722, y: 24, w: 222, h: 400, label: "Resource providers", icon: "layers", tone: "blue" }
    ],
    nodes: [
      { id: "portal", x: 16, y: 70, w: 190, label: "Azure portal", sub: "clicks", icon: "portal", tone: "gray" },
      { id: "cli", x: 16, y: 190, w: 190, label: "Azure CLI", sub: "az …", icon: "terminal", tone: "gray" },
      { id: "bicep", x: 16, y: 310, w: 190, label: "Bicep", sub: "compiled to ARM JSON", icon: "doc", tone: "purple" },
      { id: "arm", x: 238, y: 185, w: 200, h: 74, label: "Resource Manager", sub: "management.azure.com", icon: "hub", tone: "blue" },
      { id: "authn", x: 480, y: 76, w: 204, label: "Who are you?", sub: "Entra ID token", icon: "badge", tone: "purple" },
      { id: "rbac", x: 480, y: 196, w: 204, label: "May you do this?", sub: "RBAC roles", icon: "key", tone: "purple" },
      { id: "policy", x: 480, y: 316, w: 204, label: "Is it allowed here?", sub: "Azure Policy", icon: "shield", tone: "purple" },
      { id: "p-web", x: 734, y: 76, w: 198, label: "Microsoft.Web", sub: "sites, serverfarms", icon: "app", tone: "blue" },
      { id: "p-st", x: 734, y: 196, w: 198, label: "Microsoft.Storage", sub: "storageAccounts", icon: "storage", tone: "teal" },
      { id: "p-ins", x: 734, y: 316, w: 198, label: "Microsoft.Insights", sub: "components", icon: "chart", tone: "purple" },
      { id: "activity", x: 238, y: 480, w: 300, label: "Activity log", sub: "who changed what · 90 days", icon: "logs", tone: "gray" },
      { id: "history", x: 580, y: 480, w: 300, label: "Deployment history", sub: "resource group → Deployments", icon: "steps", tone: "gray" }
    ],
    edges: [
      { id: "e-portal", from: "portal", to: "arm", dir: "h", manual: true },
      { id: "e-cli", from: "cli", to: "arm", dir: "h", manual: true },
      { id: "e-bicep", from: "bicep", to: "arm", dir: "h", manual: true },
      { id: "e-checks", from: "arm", to: "checks", dir: "h", manual: true },
      { id: "e-prov", from: "checks", to: "providers", dir: "h", manual: true },
      { id: "e-act", from: "arm", to: "activity", dir: "v", manual: true },
      { id: "e-hist", from: "arm", to: "history", manual: true }
    ]
  },

  steps: [
    {
      short: "The question", tag: "problem",
      title: "What happens when you press Create?",
      show: ["portal", "arm", "e-portal"],
      flows: [{ edge: "e-portal", kind: "request", dur: 1.4 }],
      metrics: { stage: "your browser", answer: "—" },
      body: [
        "You fill in a form and press <b>Create</b>. A few seconds later a web app exists. In between, a single request passes several checks and reaches the service that builds the resource.",
        "Knowing this path explains most “forbidden” and “disallowed” errors."
      ]
    },
    {
      short: "One API", tag: "concept",
      title: "Every tool calls the same API",
      add: ["cli", "bicep", "e-cli", "e-bicep"],
      focus: ["portal", "cli", "bicep", "arm", "e-portal", "e-cli", "e-bicep"],
      flows: [{ edge: "e-portal", kind: "request", dur: 1.4 }, { edge: "e-cli", kind: "request", dur: 1.4, delay: 0.4 }, { edge: "e-bicep", kind: "request", dur: 1.4, delay: 0.8 }],
      metrics: { stage: "management.azure.com" },
      body: [
        "The portal, the Azure CLI, PowerShell, SDKs, Terraform and Bicep all send REST requests to one endpoint: <b>Azure Resource Manager (ARM)</b>.",
        "That's why the same rules apply whichever tool you use, and why anything you can click can also be automated."
      ]
    },
    {
      short: "Identity", tag: "run",
      title: "Check 1: who are you?",
      add: ["checks", "authn", "e-checks"],
      status: { authn: "ok" },
      focus: ["arm", "checks", "authn", "e-checks"],
      flows: [{ edge: "e-checks", kind: "request", dur: 1.3 }],
      metrics: { stage: "authentication", answer: "valid token" },
      body: [
        "Every request carries an access token from Microsoft Entra ID: yours, a pipeline's, or a managed identity's. No valid token means <code>401 Unauthorized</code>.",
        "The token proves identity only. It says nothing yet about what you may do."
      ]
    },
    {
      short: "Role", tag: "run",
      title: "Check 2: may you do this, here?",
      add: ["rbac"],
      status: { rbac: "ok" },
      focus: ["checks", "rbac"],
      metrics: { stage: "authorization", answer: "role allows write" },
      body: [
        "ARM looks up <b>role assignments</b> at the target scope and every scope above it. Creating a web app needs <code>Microsoft.Web/sites/write</code>, which <b>Contributor</b> includes.",
        "Without it you get <code>403 AuthorizationFailed</code>, and the message names the action and the scope that were checked."
      ]
    },
    {
      short: "Policy", tag: "run",
      title: "Check 3: is it allowed by policy?",
      add: ["policy"],
      status: { policy: "ok" },
      focus: ["checks", "policy"],
      metrics: { stage: "Azure Policy", answer: "compliant" },
      body: [
        "Your organisation can attach <b>Azure Policy</b> rules: allowed regions, required tags, no public storage. A <b>deny</b> rule blocks the request (<code>RequestDisallowedByPolicy</code>); <b>audit</b> only records it; <b>modify</b> can add a missing tag.",
        "Policy applies to everyone, even owners. If a deployment is blocked, the error names the policy to read."
      ],
      key: "Identity, then role, then policy. Read the error code to see which check said no."
    },
    {
      short: "Provider", tag: "run",
      title: "The resource provider builds the resource",
      add: ["providers", "p-web", "p-st", "p-ins", "e-prov"],
      status: { "p-web": "run" },
      focus: ["providers", "p-web", "p-st", "p-ins", "e-prov"],
      flows: [{ edge: "e-prov", kind: "deploy", dur: 1.3 }],
      metrics: { stage: "Microsoft.Web", answer: "creating" },
      body: [
        "ARM hands the request to the <b>resource provider</b> for that type: <code>Microsoft.Web</code> for web apps, <code>Microsoft.Storage</code> for storage. The type in your Bicep (<code>'Microsoft.Web/sites@2023-12-01'</code>) names the provider and its API version.",
        "A provider must be registered in the subscription. New subscriptions sometimes need <code>az provider register --namespace Microsoft.Web</code> first."
      ]
    },
    {
      short: "Deployments", tag: "code",
      title: "A Bicep deployment is a batch of these requests",
      add: ["history", "e-hist"],
      status: { "p-web": "ok", "p-st": "ok", "p-ins": "ok" },
      focus: ["bicep", "arm", "history", "e-bicep", "e-hist", "providers", "p-web", "p-st", "p-ins"],
      flows: [{ edge: "e-bicep", kind: "request", dur: 1.3 }, { edge: "e-hist", kind: "deploy", dur: 1.3, delay: 0.6 }],
      metrics: { stage: "deployment", answer: "succeeded" },
      body: [
        "The CLI compiles Bicep to an ARM JSON template and sends it as one <b>deployment</b>. ARM works out the order from dependencies and sends each resource through the checks and providers above.",
        "Each deployment is kept in the group's <b>Deployments</b> history with its parameters, outputs and per-resource results."
      ],
      code: { lang: "bash", title: "terminal", text: "az bicep build --file infra/main.bicep   # produces main.json\naz deployment group list -g rg-demo-dev -o table" }
    },
    {
      short: "Records", tag: "recap",
      title: "Every change leaves a record",
      add: ["activity", "e-act"],
      focus: null,
      flows: [{ edge: "e-act", kind: "deploy", dur: 1.3 }],
      metrics: { stage: "activity log", answer: "recorded" },
      body: [
        "ARM writes every create, update and delete to the subscription's <b>activity log</b>, kept for 90 days by default. It answers “who changed this, and when?”.",
        "To protect critical resources, add a <b>lock</b>: <code>CanNotDelete</code> stops deletes, <code>ReadOnly</code> stops all changes, even for owners, until the lock is removed."
      ]
    }
  ]
});
