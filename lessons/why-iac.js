AZL.registerLesson({
  id: "why-iac",
  title: "Why Infrastructure as Code",
  subtitle: "Clicking in the portal works once. See why teams describe their infrastructure in files instead.",
  minutes: 7,
  level: "Beginner",

  metrics: [
    { id: "envs", label: "Environments", icon: "layers" },
    { id: "drift", label: "Differences", icon: "x" },
    { id: "record", label: "History", icon: "git" }
  ],
  legend: [{ kind: "request", label: "manual change" }, { kind: "deploy", label: "deployment from code" }],

  learn: [
    { text: "Why environments built by hand drift apart", step: 2 },
    { text: "What a template file replaces", step: 3 },
    { text: "Declarative versus step-by-step scripts", step: 5 },
    { text: "What idempotent means and why it matters", step: 6 },
    { text: "How pull requests make infrastructure reviewable", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "rg-dev", x: 560, y: 24, w: 380, h: 160, label: "rg-demo-dev", icon: "folder", tone: "blue" },
      { id: "rg-test", x: 560, y: 220, w: 380, h: 160, label: "rg-demo-test", icon: "folder", tone: "teal" },
      { id: "rg-prod", x: 560, y: 416, w: 380, h: 160, label: "rg-demo-prod", icon: "folder", tone: "purple" }
    ],
    nodes: [
      { id: "you", x: 24, y: 80, w: 170, label: "You", sub: "clicking", icon: "user", tone: "gray" },
      { id: "portal", x: 270, y: 80, w: 190, label: "Azure portal", sub: "one form at a time", icon: "portal", tone: "gray" },
      { id: "git", x: 24, y: 330, w: 170, label: "Git repo", sub: "history", icon: "git", tone: "gray" },
      { id: "bicep", x: 270, y: 330, w: 190, label: "main.bicep", sub: "the whole design", icon: "doc", tone: "purple" },
      { id: "pr", x: 24, y: 480, w: 170, label: "Pull request", sub: "review", icon: "eye", tone: "orange" },
      { id: "web-dev", x: 580, y: 72, w: 165, label: "Web App", sub: "HTTPS only", icon: "app", tone: "blue" },
      { id: "st-dev", x: 758, y: 72, w: 165, label: "Storage", sub: "TLS 1.2", icon: "storage", tone: "teal" },
      { id: "web-test", x: 580, y: 268, w: 165, label: "Web App", sub: "HTTPS only", icon: "app", tone: "blue" },
      { id: "st-test", x: 758, y: 268, w: 165, label: "Storage", sub: "TLS 1.2", icon: "storage", tone: "teal" },
      { id: "web-prodx", x: 580, y: 464, w: 165, label: "Web App", sub: "HTTPS: off", icon: "app", tone: "blue" },
      { id: "st-prodx", x: 758, y: 464, w: 165, label: "Storage", sub: "TLS 1.0", icon: "storage", tone: "teal" },
      { id: "web-prod", x: 580, y: 464, w: 165, label: "Web App", sub: "HTTPS only", icon: "app", tone: "blue" },
      { id: "st-prod", x: 758, y: 464, w: 165, label: "Storage", sub: "TLS 1.2", icon: "storage", tone: "teal" }
    ],
    edges: [
      { id: "e-you", from: "you", to: "portal", dir: "h" },
      { id: "e-p-dev", from: "portal", to: "rg-dev", dir: "h", manual: true },
      { id: "e-p-prod", from: "portal", to: "rg-prod", dir: "h", manual: true, curve: 0.3 },
      { id: "e-git", from: "git", to: "bicep", dir: "h" },
      { id: "e-pr", from: "pr", to: "git", dir: "v", label: "merge" },
      { id: "e-b-dev", from: "bicep", to: "rg-dev", dir: "h", manual: true },
      { id: "e-b-test", from: "bicep", to: "rg-test", dir: "h", manual: true },
      { id: "e-b-prod", from: "bicep", to: "rg-prod", dir: "h", manual: true }
    ]
  },

  steps: [
    {
      short: "By hand", tag: "problem",
      title: "“It works in dev but not in prod”",
      show: ["you", "portal", "rg-dev", "web-dev", "st-dev", "e-p-dev"],
      flows: [{ edge: "e-you", kind: "request", dur: 1.4 }, { edge: "e-p-dev", kind: "request", dur: 1.4, delay: 0.5 }],
      metrics: { envs: "1", drift: "0", record: "none" },
      body: [
        "You build the dev environment in the portal: a web app, a storage account, a few settings. It takes an afternoon and it works.",
        "Weeks later you need production. Can you remember every checkbox you clicked?"
      ]
    },
    {
      short: "Drift", tag: "problem",
      title: "Environments built by hand drift apart",
      add: ["rg-prod", "web-prodx", "st-prodx", "e-p-prod"],
      status: { "web-prodx": "fail", "st-prodx": "fail" },
      focus: ["rg-prod", "web-prodx", "st-prodx", "rg-dev", "web-dev", "st-dev"],
      flows: [{ edge: "e-p-prod", kind: "request", dur: 1.6 }],
      metrics: { envs: "2", drift: "2 settings" },
      body: [
        "Production gets built by hand too, and two settings come out different: HTTPS-only is off and storage allows an old TLS version.",
        "Nobody notices until something breaks. This slow divergence is called <b>configuration drift</b>, and there is no record of who changed what."
      ],
      key: "If the only description of your infrastructure is the infrastructure itself, you can't review it, copy it or roll it back."
    },
    {
      short: "Write it down", tag: "concept",
      title: "Describe the design once, in a file",
      add: ["git", "bicep"],
      remove: ["e-p-dev", "e-p-prod"],
      focus: ["git", "bicep"],
      metrics: { record: "every change" },
      body: [
        "Infrastructure as Code means the design lives in a <b>text file</b> stored in Git: which resources exist, their names, sizes and settings.",
        "In Azure that file is usually <b>Bicep</b>. The settings that drifted are now written down where everyone can see them."
      ],
      code: { lang: "bicep", title: "infra/main.bicep (excerpt)", text: "properties: {\n  httpsOnly: true\n}\n...\nproperties: {\n  minimumTlsVersion: 'TLS1_2'\n}" }
    },
    {
      short: "Every env", tag: "concept",
      title: "One file builds every environment the same way",
      add: ["rg-dev", "web-dev", "st-dev", "rg-test", "web-test", "st-test", "web-prod", "st-prod", "e-b-dev", "e-b-test", "e-b-prod"],
      remove: ["you", "portal", "web-prodx", "st-prodx"],
      status: { "web-prod": "ok", "st-prod": "ok", "web-dev": "ok", "st-dev": "ok", "web-test": "ok", "st-test": "ok" },
      flows: [{ edge: "e-b-dev", kind: "deploy", dur: 1.5 }, { edge: "e-b-test", kind: "deploy", dur: 1.5, delay: 0.3 }, { edge: "e-b-prod", kind: "deploy", dur: 1.5, delay: 0.6 }],
      metrics: { envs: "3", drift: "0" },
      body: [
        "Deploy the same file three times with a different <code>environment</code> parameter and you get three matching environments.",
        "Need a fourth for a demo? It takes minutes, and you can delete it just as quickly."
      ]
    },
    {
      short: "Declarative", tag: "concept",
      title: "Say what you want, not how to click",
      focus: ["bicep"],
      body: [
        "A script lists <b>steps</b>: create this, then update that. If it stops halfway, running it again can fail on the parts that already exist.",
        "Bicep is <b>declarative</b>: it describes the end result. Azure Resource Manager compares that with what exists and does only what is needed."
      ],
      code: { lang: "bash", title: "imperative vs declarative", text:
        "# step by step: you manage the order and the re-runs\naz appservice plan create -g rg-demo-dev -n asp-demo --sku B1 --is-linux\naz webapp create -g rg-demo-dev -p asp-demo -n app-demo --runtime \"NODE:20-lts\"\naz webapp update -g rg-demo-dev -n app-demo --https-only true\n\n# declarative: one command, any number of times\naz deployment group create -g rg-demo-dev -f infra/main.bicep -p appName=demoapp" }
    },
    {
      short: "Idempotent", tag: "concept",
      title: "Run it twice, get the same result",
      focus: ["bicep", "rg-dev", "web-dev", "st-dev", "e-b-dev"],
      flows: [{ edge: "e-b-dev", kind: "deploy", dur: 1.3 }],
      metrics: { drift: "0 changes" },
      body: [
        "Deploying an unchanged template again changes nothing. That property is called <b>idempotent</b>.",
        "It makes deployments safe to retry, and it repairs drift: if someone flips a setting in the portal, the next deployment sets it back."
      ],
      key: "Treat the portal as read-only for anything the template manages. Change the file instead."
    },
    {
      short: "Reviewable", tag: "concept",
      title: "Infrastructure changes get a code review",
      add: ["pr"],
      focus: ["pr", "git", "bicep", "e-pr", "e-git"],
      flows: [{ edge: "e-pr", kind: "request", dur: 1.4 }],
      metrics: { record: "PR + commit" },
      body: [
        "Want a bigger plan in production? Change one line, open a <b>pull request</b>, and a teammate reviews it before anything happens.",
        "Git keeps the history, so you can always answer “who changed this, when, and why?”, and revert if needed."
      ]
    },
    {
      short: "Recap", tag: "recap",
      title: "Why teams use Infrastructure as Code",
      focus: null,
      body: [
        "<b>Repeatable</b>: every environment from one file. <b>Reviewable</b>: changes go through pull requests. <b>Idempotent</b>: safe to re-run. <b>Disposable</b>: rebuild in minutes.",
        "For Azure the main options are <b>Bicep</b> (Azure-only, first-party), <b>Terraform</b> (many clouds) and raw ARM JSON. This course uses Bicep."
      ],
      key: "Next lesson: write the Bicep file step by step."
    }
  ]
});
