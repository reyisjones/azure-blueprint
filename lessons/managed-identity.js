AZL.registerLesson({
  id: "managed-identity",
  title: "Identity & Managed Identity",
  subtitle: "Let your app reach storage and Key Vault without any keys in its settings, and grant exactly the access it needs.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "keys", label: "Keys in app settings", icon: "key" },
    { id: "identity", label: "Identity", icon: "badge" },
    { id: "role", label: "Role", icon: "shield" }
  ],
  legend: [{ kind: "request", label: "request" }, { kind: "response", label: "token" }, { kind: "error", label: "refused" }],

  learn: [
    { text: "Why connection strings with keys are a risk", step: 1 },
    { text: "What a system-assigned identity is", step: 2 },
    { text: "How the app gets a token in code", step: 3 },
    { text: "Control-plane versus data-plane roles", step: 5 },
    { text: "When to use a user-assigned identity", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [],
    nodes: [
      { id: "entra", x: 330, y: 40, w: 280, label: "Microsoft Entra ID", sub: "issues tokens", icon: "building", tone: "purple" },
      { id: "web", x: 24, y: 220, w: 260, label: "Web App", sub: "system-assigned identity", icon: "app", tone: "blue" },
      { id: "func", x: 24, y: 440, w: 260, label: "Function App", sub: "uses a shared identity", icon: "gear", tone: "blue" },
      { id: "uami", x: 340, y: 440, w: 260, label: "User-assigned identity", sub: "id-demo-shared", icon: "badge", tone: "purple" },
      { id: "storage", x: 676, y: 220, w: 268, label: "Storage account", sub: "role: Blob Data Contributor", icon: "storage", tone: "teal" },
      { id: "kv", x: 676, y: 440, w: 268, label: "Key Vault", sub: "role: Secrets User", icon: "key", tone: "orange" }
    ],
    edges: [
      { id: "e-tok", from: "web", to: "entra", label: "token", manual: true },
      { id: "e-st", from: "web", to: "storage", dir: "h", label: "call with token", manual: true },
      { id: "e-f", from: "func", to: "uami", dir: "h", label: "uses", manual: true },
      { id: "e-u", from: "uami", to: "kv", dir: "h", label: "read secrets", manual: true },
      { id: "e-wkv", from: "web", to: "kv", dashed: true, label: "Key Vault reference", manual: true, labelDy: 18 }
    ]
  },

  steps: [
    {
      short: "Keys", tag: "problem",
      title: "The old way: a key in the app settings",
      show: ["web", "storage", "e-st"],
      flows: [{ edge: "e-st", kind: "request", dur: 1.4 }],
      metrics: { keys: "1 storage key", identity: "none", role: "full access via key" },
      body: [
        "Many apps connect to storage with a <b>connection string</b> that contains the account key. Anyone who sees it, in a setting, a log or a laptop, has full access to every blob.",
        "Rotating it means updating every app that uses it, so it rarely happens."
      ],
      code: { lang: "text", title: "app setting (avoid)", text: "STORAGE_CONNECTION=DefaultEndpointsProtocol=https;AccountName=stdemo...;AccountKey=****" }
    },
    {
      short: "Identity", tag: "concept",
      title: "Give the app its own identity",
      add: ["entra"],
      remove: ["e-st"],
      focus: ["web", "entra"],
      metrics: { keys: "0", identity: "system-assigned", role: "none yet" },
      body: [
        "A <b>managed identity</b> is an identity in Microsoft Entra ID that belongs to an Azure resource. Azure creates and rotates its credentials; you never see them.",
        "A <b>system-assigned</b> identity is created with the app and deleted with it. Our Bicep template already turns it on."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text: "resource web 'Microsoft.Web/sites@2023-12-01' = {\n  // ...\n  identity: {\n    type: 'SystemAssigned'\n  }\n}" }
    },
    {
      short: "Token", tag: "code",
      title: "The app asks Entra ID for a token",
      add: ["e-tok"],
      focus: ["web", "entra", "e-tok"],
      flows: [{ edge: "e-tok", kind: "request", dur: 1.3 }, { edge: "e-tok", kind: "response", dur: 1.3, reverse: true, delay: 0.7 }],
      metrics: { identity: "token for storage" },
      body: [
        "In code you don't handle the token yourself. The Azure SDK's <code>DefaultAzureCredential</code> finds the managed identity when running in Azure and your <code>az login</code> session on your laptop.",
        "The connection setting shrinks to just the account's URL."
      ],
      code: { lang: "text", title: "Node.js", text: "const { DefaultAzureCredential } = require(\"@azure/identity\");\nconst { BlobServiceClient } = require(\"@azure/storage-blob\");\n\nconst blobs = new BlobServiceClient(\n  \"https://stdemoapp.blob.core.windows.net\",\n  new DefaultAzureCredential()\n);" }
    },
    {
      short: "No role", tag: "debug",
      title: "A token alone isn't enough",
      add: ["e-st"],
      status: { storage: "fail" },
      focus: ["web", "storage", "e-st"],
      flows: [{ edge: "e-st", kind: "error", dur: 1.4 }],
      metrics: { role: "none → 403" },
      body: [
        "The app calls storage with its token and gets <code>403 AuthorizationPermissionMismatch</code>. The identity is valid, but nobody has said what it may do.",
        "Identity answers “who”; a role assignment answers “what, and where”."
      ]
    },
    {
      short: "Data role", tag: "concept",
      title: "Assign a data-plane role on the storage account",
      status: { storage: "ok" },
      focus: ["web", "storage", "e-st"],
      flows: [{ edge: "e-st", kind: "request", dur: 1.4 }],
      metrics: { role: "Storage Blob Data Contributor" },
      body: [
        "Azure separates <b>control-plane</b> roles (manage the resource, such as Contributor) from <b>data-plane</b> roles (read and write the data inside). Contributor on a storage account does <b>not</b> let you read blobs with a token.",
        "Grant the app <b>Storage Blob Data Contributor</b> on this one account: the smallest scope and the smallest role that works."
      ],
      key: "Pick the narrowest role at the narrowest scope. You can widen access later; leaks are hard to undo."
    },
    {
      short: "In Bicep", tag: "code",
      title: "Write the role assignment in Bicep",
      focus: ["storage", "web"],
      body: [
        "A role assignment is a resource too. <code>guid()</code> gives it a stable name so re-deploying doesn't create duplicates.",
        "<b>Watch out:</b> the pipeline identity now needs permission to assign roles. <b>Contributor can't</b>; give it <b>Role Based Access Control Administrator</b> on the resource group, ideally with a condition limiting which roles it may assign."
      ],
      code: { lang: "bicep", title: "infra/main.bicep", text: "var blobDataContributor = 'ba92f5b4-2d11-453d-a403-e96b0029c9fe'\n\nresource blobAccess 'Microsoft.Authorization/roleAssignments@2022-04-01' = {\n  name: guid(storage.id, web.id, blobDataContributor)\n  scope: storage\n  properties: {\n    roleDefinitionId: subscriptionResourceId('Microsoft.Authorization/roleDefinitions', blobDataContributor)\n    principalId: web.identity.principalId\n    principalType: 'ServicePrincipal'\n  }\n}" }
    },
    {
      short: "Shared", tag: "concept",
      title: "User-assigned identity: one identity, several resources",
      add: ["func", "uami", "kv", "e-f", "e-u"],
      focus: ["func", "uami", "kv", "e-f", "e-u"],
      flows: [{ edge: "e-f", kind: "request", dur: 1.3 }, { edge: "e-u", kind: "request", dur: 1.3, delay: 0.6 }],
      metrics: { identity: "user-assigned", role: "Key Vault Secrets User" },
      body: [
        "A <b>user-assigned</b> identity is a standalone resource you attach to one or more apps. It survives when an app is deleted and lets you grant access once for a group of apps.",
        "Use it when several resources need the same access, or when the role must exist before the app is created."
      ]
    },
    {
      short: "Recap", tag: "recap",
      title: "No keys, narrow roles",
      add: ["e-wkv"],
      focus: null,
      metrics: { keys: "0", identity: "managed", role: "narrow scope" },
      body: [
        "For Azure services that accept Entra tokens, use managed identities and data-plane roles. For third-party secrets you must keep, store them in <b>Key Vault</b> and use a Key Vault reference in the app setting.",
        "Once everything uses identities, you can turn off shared-key access on the storage account (<code>allowSharedKeyAccess: false</code>)."
      ]
    }
  ]
});
