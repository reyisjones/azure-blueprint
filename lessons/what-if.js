AZL.registerLesson({
  id: "what-if",
  title: "Preview Changes with What-if",
  subtitle: "See exactly what a deployment will create, change or leave behind before it touches Azure.",
  minutes: 9,
  level: "Intermediate",

  metrics: [
    { id: "create", label: "+ Create", icon: "check" },
    { id: "modify", label: "~ Modify", icon: "gear" },
    { id: "other", label: "Other", icon: "doc" }
  ],
  legend: [{ kind: "add", label: "+ create" }, { kind: "change", label: "~ modify" }, { kind: "del", label: "- delete" }, { kind: "same", label: "= no change / * ignore" }],

  learn: [
    { text: "What what-if compares", step: 2 },
    { text: "How to read +, ~, = and *", step: 5 },
    { text: "Why a rename leaves old resources behind", step: 6 },
    { text: "When what-if shows deletes", step: 7 },
    { text: "Where what-if belongs in the pipeline", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "rg", x: 330, y: 24, w: 610, h: 552, label: "rg-demo-dev", sub: "what exists now", icon: "folder", tone: "blue" }
    ],
    nodes: [
      { id: "template", x: 24, y: 120, w: 210, label: "main.bicep", sub: "what you want", icon: "doc", tone: "purple" },
      { id: "arm", x: 24, y: 300, w: 210, label: "what-if", sub: "Resource Manager", icon: "eye", tone: "blue" },
      { id: "logs", x: 360, y: 80, w: 260, label: "log-demoapp-dev", sub: "Log Analytics", icon: "logs", tone: "purple" },
      { id: "insights", x: 360, y: 200, w: 260, label: "appi-demoapp-dev", sub: "App Insights", icon: "chart", tone: "purple" },
      { id: "storage", x: 360, y: 320, w: 260, label: "stdemoapp…", sub: "Storage account", icon: "storage", tone: "teal" },
      { id: "plan", x: 660, y: 80, w: 260, label: "asp-demoapp-dev", sub: "plan · sku B1", icon: "server", tone: "blue" },
      { id: "web", x: 660, y: 200, w: 260, label: "app-demoapp-dev", sub: "Web App", icon: "app", tone: "blue" },
      { id: "web2", x: 660, y: 440, w: 260, label: "app-shop-dev", sub: "Web App (renamed)", icon: "app", tone: "blue" },
      { id: "extra", x: 360, y: 440, w: 260, label: "test-vm-old", sub: "made by hand", icon: "server", tone: "gray" }
    ],
    edges: [
      { id: "e-t", from: "template", to: "arm", label: "compare" },
      { id: "e-rg", from: "arm", to: "rg", dir: "h", label: "read current state" }
    ]
  },

  steps: [
    {
      short: "The risk", tag: "problem",
      title: "A one-line change, a big surprise",
      show: ["template", "rg", "logs", "insights", "storage", "plan", "web"],
      body: [
        "Someone edits <code>main.bicep</code> and deploys straight away. A renamed parameter or a changed setting can create duplicates, restart apps or change prices.",
        "Before any real deployment you want a list of what will happen. That is <b>what-if</b>."
      ]
    },
    {
      short: "Compare", tag: "concept",
      title: "What-if compares the file with reality",
      add: ["arm"],
      focus: ["template", "arm", "rg", "e-t", "e-rg"],
      flows: [{ edge: "e-t", kind: "request", dur: 1.4 }, { edge: "e-rg", kind: "request", dur: 1.4, delay: 0.5 }],
      body: [
        "Resource Manager reads the template, reads what currently exists in the resource group, and lists the differences.",
        "It is <b>read-only</b>: nothing is created or changed. That is why our pipeline runs it before the approval step."
      ],
      code: { lang: "bash", title: "scripts/deploy.sh whatif", text:
        "az deployment group what-if \\\n  --resource-group rg-demo-dev \\\n  --template-file infra/main.bicep \\\n  --parameters appName=demoapp environment=dev" }
    },
    {
      short: "First run", tag: "concept",
      title: "First deployment: everything is new",
      status: { logs: "add", insights: "add", storage: "add", plan: "add", web: "add" },
      metrics: { create: "5", modify: "0", other: "0" },
      body: [
        "On an empty resource group every resource shows as <b>+ Create</b>, drawn here with a dashed green outline.",
        "Check the names: a typo here becomes a real resource name in a moment."
      ]
    },
    {
      short: "No change", tag: "concept",
      title: "Run it again: nothing to do",
      status: { logs: "same", insights: "same", storage: "same", plan: "same", web: "same" },
      metrics: { create: "0", modify: "0", other: "5 no change" },
      body: [
        "After the deployment, what-if on the same file shows <b>= NoChange</b> for every resource. That is idempotency you can see.",
        "If what-if shows changes you didn't make, someone changed Azure by hand (drift)."
      ]
    },
    {
      short: "Modify", tag: "concept",
      title: "Change one setting, see one modify",
      status: { plan: "change" },
      focus: ["plan"],
      metrics: { modify: "1", other: "4 no change" },
      body: [
        "Change the plan from <code>B1</code> to <code>P1v3</code> and what-if shows <b>~ Modify</b> on the plan only, with the old and new value.",
        "A modify on a plan can restart the apps on it, which is worth knowing before production."
      ],
      code: { lang: "text", title: "what-if output (shortened)", text:
        "Resource and property changes are indicated with these symbols:\n  ~ Modify\n  = NoChange\n\n  ~ Microsoft.Web/serverfarms/asp-demoapp-dev\n    ~ sku.name: \"B1\" => \"P1v3\"\n  = Microsoft.Web/sites/app-demoapp-dev" }
    },
    {
      short: "Rename", tag: "debug",
      title: "A rename creates a second app",
      add: ["web2"],
      status: { plan: "same", web: "ignore", web2: "add" },
      focus: ["web", "web2"],
      metrics: { create: "1", modify: "0", other: "1 ignore" },
      body: [
        "Rename the app in the template and Azure sees a <b>new</b> resource. The new name shows <b>+ Create</b>.",
        "The old app is no longer in the file, but in the default (incremental) mode it is <b>not deleted</b>: what-if marks it <b>* Ignore</b>. You would pay for both."
      ],
      key: "A name change is never a small change. Read every + Create in the what-if before approving."
    },
    {
      short: "Deletes", tag: "debug",
      title: "Deletes only appear in complete mode",
      add: ["extra"],
      status: { web: "del", extra: "del", web2: "add" },
      focus: ["web", "extra", "web2"],
      metrics: { other: "2 delete" },
      body: [
        "With <code>--mode Complete</code>, anything in the resource group that is not in the template is <b>deleted</b>, including the old app and the hand-made VM.",
        "That is powerful and dangerous. If what-if ever shows <b>- Delete</b>, stop and make sure it's what you want."
      ]
    },
    {
      short: "In the pipeline", tag: "recap",
      title: "What-if goes right before the approval",
      remove: ["extra", "web2"],
      resetStatus: true,
      status: { logs: "same", insights: "same", storage: "same", plan: "change", web: "same" },
      focus: null,
      body: [
        "In our pipeline the <b>preview</b> job runs what-if, a reviewer reads it, and only then does <b>deploy</b> run. On your laptop, <code>--confirm-with-what-if</code> shows the preview and asks before deploying.",
        "Treat the what-if like the diff of a pull request: small, expected and understood."
      ],
      code: { lang: "bash", title: "terminal", text: "az deployment group create --confirm-with-what-if \\\n  -g rg-demo-dev -f infra/main.bicep -p appName=demoapp" }
    }
  ]
});
