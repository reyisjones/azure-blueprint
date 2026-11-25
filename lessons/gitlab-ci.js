AZL.registerLesson({
  id: "gitlab-ci",
  title: "GitLab CI",
  subtitle: "Stages and jobs, container images, reusable hidden jobs, rules, the needs graph, and manual approvals.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "concept", label: "Concept", icon: "book" },
    { id: "where", label: "Where you set it", icon: "gear" }
  ],
  legend: [{ kind: "request", label: "uses" }, { kind: "deploy", label: "stage order" }, { kind: "run", label: "running" }, { kind: "ok", label: "passed" }],

  learn: [
    { text: "How stages and jobs are declared", step: 2 },
    { text: "What image: does on a runner", step: 3 },
    { text: "Reuse with hidden jobs and extends", step: 4 },
    { text: "Control when jobs run with rules", step: 5 },
    { text: "Masked variables, id_tokens and manual jobs", step: 7 }
  ],

  scene: {
    w: 960, h: 548,
    groups: [
      { id: "s-lint", x: 250, y: 24, w: 168, h: 170, label: "lint", sub: "stage", tone: "gray" },
      { id: "s-prev", x: 426, y: 24, w: 168, h: 170, label: "preview", sub: "stage", tone: "gray" },
      { id: "s-dep", x: 602, y: 24, w: 168, h: 170, label: "deploy", sub: "stage", tone: "gray" },
      { id: "s-smoke", x: 778, y: 24, w: 168, h: 170, label: "smoke", sub: "stage", tone: "gray" }
    ],
    nodes: [
      { id: "project", x: 24, y: 60, w: 210, label: "Project", sub: "MY-GROUP/my-azure-app", icon: "git", tone: "gray" },
      { id: "file", x: 24, y: 240, w: 210, label: ".gitlab-ci.yml", sub: "repository root", icon: "doc", tone: "purple" },
      { id: "j-lint", x: 259, y: 80, w: 150, label: "lint", sub: "job", icon: "search", tone: "blue" },
      { id: "j-prev", x: 435, y: 80, w: 150, label: "preview", sub: "job", icon: "eye", tone: "blue" },
      { id: "j-dep", x: 611, y: 80, w: 150, label: "deploy", sub: "when: manual", icon: "rocket", tone: "orange" },
      { id: "j-smoke", x: 787, y: 80, w: 150, label: "smoke", sub: "needs: [deploy]", icon: "pulse", tone: "green" },
      { id: "runner", x: 250, y: 300, w: 210, label: "Runner", sub: "image: azure-cli", icon: "server", tone: "gray" },
      { id: "tmpl", x: 480, y: 300, w: 220, label: ".azure_login", sub: "hidden job (template)", icon: "key", tone: "purple" },
      { id: "env", x: 720, y: 300, w: 224, label: "Environment: dev", sub: "deploy history", icon: "shield", tone: "orange" },
      { id: "vars", x: 720, y: 460, w: 224, label: "CI/CD variables", sub: "masked · protected", icon: "steps", tone: "gray" }
    ],
    edges: [
      { id: "e-proj", from: "project", to: "file", dir: "v", manual: true },
      { id: "e-l-p", from: "s-lint", to: "s-prev", dir: "h", manual: true },
      { id: "e-p-d", from: "s-prev", to: "s-dep", dir: "h", manual: true },
      { id: "e-d-s", from: "s-dep", to: "s-smoke", dir: "h", manual: true },
      { id: "e-run", from: "runner", to: "j-lint", dir: "v", label: "runs in a container", manual: true, labelDx: 62, labelDy: 4 },
      { id: "e-ext", from: "tmpl", to: "j-prev", dir: "v", label: "extends", dashed: true, manual: true, labelDx: 34, labelDy: 4 },
      { id: "e-env", from: "env", to: "j-dep", dir: "v", manual: true },
      { id: "e-vars", from: "vars", to: "tmpl", label: "AZURE_CLIENT_ID …", manual: true }
    ]
  },

  steps: [
    {
      short: "The file", tag: "concept",
      title: "One file at the root runs on every push",
      show: ["project", "file", "e-proj"],
      metrics: { concept: "pipeline", where: ".gitlab-ci.yml" },
      body: [
        "GitLab looks for <code>.gitlab-ci.yml</code> at the root of the repository. When it exists, every push creates a <b>pipeline</b>; there is nothing to register.",
        "Use <b>Build → Pipeline editor</b> to validate the file and see its graph before you commit."
      ]
    },
    {
      short: "Stages", tag: "code",
      title: "stages: lists the columns, stage: puts a job in one",
      add: ["s-lint", "s-prev", "s-dep", "s-smoke", "j-lint", "j-prev", "j-dep", "j-smoke", "e-l-p", "e-p-d", "e-d-s"],
      focus: ["s-lint", "s-prev", "s-dep", "s-smoke", "j-lint", "j-prev", "j-dep", "j-smoke", "e-l-p", "e-p-d", "e-d-s"],
      flows: [{ edge: "e-l-p", kind: "deploy", dur: 1.4 }],
      metrics: { concept: "stages + jobs", where: "stages: / stage:" },
      body: [
        "<code>stages</code> sets the order of the columns. Every other top-level key that isn't a reserved word is a <b>job</b>, and <code>stage</code> picks its column.",
        "Jobs in the same stage run in parallel; a stage starts when the previous one has passed."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: "stages: [lint, preview, deploy, smoke]\n\nlint:\n  stage: lint\n  script:\n    - bash scripts/deploy.sh lint" }
    },
    {
      short: "Runners", tag: "concept",
      title: "Jobs run in a container on a runner",
      add: ["runner", "e-run"],
      status: { "j-lint": "run" },
      focus: ["runner", "j-lint", "e-run"],
      flows: [{ edge: "e-run", kind: "request", dur: 1.3 }],
      metrics: { concept: "runner + image", where: "image: / default:" },
      body: [
        "On GitLab.com shared runners, each job runs inside the container <code>image</code> you choose. Our file uses Microsoft's Azure CLI image so <code>az</code> is ready.",
        "Self-hosted runners are selected with <code>tags</code>."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: "default:\n  image: mcr.microsoft.com/azure-cli:latest" }
    },
    {
      short: "Reuse", tag: "code",
      title: "Hidden jobs and extends remove repetition",
      add: ["tmpl", "e-ext"],
      status: { "j-lint": "ok" },
      focus: ["tmpl", "j-prev", "e-ext"],
      metrics: { concept: "reuse", where: "extends: / include:" },
      body: [
        "A job whose name starts with a dot is <b>hidden</b>: it never runs on its own. <code>.azure_login</code> holds the sign-in, and three jobs <code>extends</code> it.",
        "For reuse across projects, put templates in a shared file and pull them in with <code>include</code>."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: ".azure_login:\n  id_tokens:\n    GITLAB_OIDC_TOKEN:\n      aud: api://AzureADTokenExchange\n  before_script:\n    - az login --service-principal -u \"$AZURE_CLIENT_ID\" -t \"$AZURE_TENANT_ID\" --federated-token \"$GITLAB_OIDC_TOKEN\"\n\npreview:\n  stage: preview\n  extends: .azure_login" }
    },
    {
      short: "rules", tag: "code",
      title: "rules decide whether a job is in the pipeline",
      focus: ["j-dep", "j-smoke"],
      metrics: { concept: "rules", where: "rules:" },
      body: [
        "<code>rules</code> are checked in order; the first match decides. Here deploy and smoke are only added on the default branch, so merge-request pipelines stop after preview.",
        "<code>workflow: rules</code> does the same for the whole pipeline."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: "deploy:\n  rules:\n    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH\n      when: manual" }
    },
    {
      short: "needs", tag: "concept",
      title: "needs: start early instead of waiting for the stage",
      status: { "j-prev": "ok" },
      focus: ["j-dep", "j-smoke", "e-d-s"],
      metrics: { concept: "needs graph", where: "needs:" },
      body: [
        "By default a job waits for <b>every</b> job in the previous stage. <code>needs</code> lists only the jobs it really depends on, so it can start sooner.",
        "<code>smoke</code> uses <code>needs: [deploy]</code>, which also makes it wait for the manual deploy job."
      ]
    },
    {
      short: "Variables", tag: "concept",
      title: "Masked, protected variables and the OIDC token",
      add: ["vars", "e-vars"],
      focus: ["vars", "tmpl", "e-vars"],
      flows: [{ edge: "e-vars", kind: "request", dur: 1.4 }],
      metrics: { concept: "variables", where: "Settings → CI/CD → Variables" },
      body: [
        "Store the Azure IDs as CI/CD variables. <b>Masked</b> hides the value in logs; <b>protected</b> exposes it only to pipelines on protected branches such as main.",
        "<code>id_tokens</code> gives the job a short-lived OIDC token; no Azure password is stored."
      ]
    },
    {
      short: "Approval", tag: "tryit",
      title: "Manual jobs and environments",
      add: ["env", "e-env"],
      status: { "j-dep": "wait" },
      focus: null,
      metrics: { concept: "manual job + environment", where: "when: manual / environment:" },
      body: [
        "<code>when: manual</code> pauses the pipeline until someone presses <b>Run</b> on the deploy job; <code>environment: dev</code> records each deployment in the environment's history. On paid tiers, protected environments can require named approvers.",
        "The pipeline page shows stages and the needs graph; retry a failed job there. <a href=\"#/playground/gitlab\">Open this pipeline in the Playground</a>."
      ]
    }
  ]
});
