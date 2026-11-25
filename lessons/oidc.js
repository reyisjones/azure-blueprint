AZL.registerLesson({
  id: "oidc",
  title: "Sign In to Azure with OIDC",
  subtitle: "How a pipeline gets into Azure without any stored password, and why the subject must match exactly.",
  minutes: 11,
  level: "Intermediate",

  metrics: [
    { id: "secret", label: "Stored secrets", icon: "key" },
    { id: "token", label: "Token", icon: "badge" },
    { id: "lifetime", label: "Lifetime", icon: "clock" }
  ],
  legend: [{ kind: "request", label: "request" }, { kind: "response", label: "token returned" }, { kind: "deploy", label: "deployment" }, { kind: "error", label: "refused" }],

  learn: [
    { text: "What goes wrong with stored client secrets", step: 1 },
    { text: "What is inside the platform's ID token", step: 3 },
    { text: "How Entra ID checks issuer, subject and audience", step: 4 },
    { text: "How RBAC limits what the token can do", step: 6 },
    { text: "How to fix a subject mismatch", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [],
    nodes: [
      { id: "issuer", x: 24, y: 60, w: 260, label: "Platform token issuer", sub: "token.actions.githubusercontent.com", icon: "badge", tone: "gray" },
      { id: "entra", x: 350, y: 60, w: 260, label: "Microsoft Entra ID", sub: "app: demo-deployer", icon: "building", tone: "purple" },
      { id: "fedcred", x: 676, y: 60, w: 260, label: "Federated credential", sub: "issuer + subject + audience", icon: "shield", tone: "purple" },
      { id: "job", x: 24, y: 330, w: 260, label: "deploy job", sub: "environment: dev", icon: "rocket", tone: "orange" },
      { id: "arm", x: 350, y: 330, w: 260, label: "Resource Manager", sub: "checks the role", icon: "hub", tone: "blue" },
      { id: "rg", x: 676, y: 250, w: 260, label: "rg-demo-dev", sub: "role: Contributor", icon: "folder", tone: "blue" },
      { id: "other", x: 676, y: 430, w: 260, label: "rg-demo-prod", sub: "no role assigned", icon: "folder", tone: "gray" }
    ],
    edges: [
      { id: "e-id", from: "job", to: "issuer", dir: "v", label: "1 · ID token", labelDx: 46, labelDy: 4, manual: true },
      { id: "e-ex", from: "job", to: "entra", label: "2 · exchange", manual: true },
      { id: "e-fc", from: "entra", to: "fedcred", dir: "h", label: "check", manual: true },
      { id: "e-arm", from: "job", to: "arm", dir: "h", label: "4 · deploy", manual: true },
      { id: "e-rg", from: "arm", to: "rg", dir: "h", manual: true },
      { id: "e-other", from: "arm", to: "other", dir: "h", manual: true }
    ]
  },

  steps: [
    {
      short: "Secrets", tag: "problem",
      title: "The old way: a password in the pipeline",
      show: ["job", "arm", "rg", "e-arm", "e-rg"],
      flows: [{ edge: "e-arm", kind: "request", dur: 1.4 }],
      metrics: { secret: "1 client secret", token: "—", lifetime: "months" },
      body: [
        "Pipelines used to sign in with a service principal's <b>client secret</b>, stored as a pipeline secret. It works, but it's a long-lived password.",
        "It can leak in a log or a fork, it expires and breaks deployments, and someone has to rotate it."
      ]
    },
    {
      short: "The idea", tag: "concept",
      title: "Trust the platform instead of storing a password",
      add: ["issuer", "entra", "fedcred"],
      focus: ["issuer", "entra", "fedcred", "job"],
      metrics: { secret: "0", lifetime: "minutes" },
      body: [
        "With <b>OpenID Connect (OIDC)</b>, also called <b>workload identity federation</b>, you tell Microsoft Entra ID in advance: “trust tokens that this platform issues for this repo and branch”.",
        "At run time the job proves who it is with a short-lived token from its own platform. Nothing secret is stored anywhere."
      ]
    },
    {
      short: "ID token", tag: "run",
      title: "Step 1: the job asks its platform for an ID token",
      add: ["e-id"],
      focus: ["job", "issuer", "e-id"],
      flows: [{ edge: "e-id", kind: "request", dur: 1.3 }, { edge: "e-id", kind: "response", dur: 1.3, reverse: true, delay: 0.7 }],
      metrics: { token: "ID token (JWT)", lifetime: "minutes" },
      body: [
        "In GitHub the job needs <code>permissions: id-token: write</code>. The platform signs a token that says which repo, branch or environment the job belongs to.",
        "The three fields that matter are the <b>issuer</b>, the <b>subject</b> and the <b>audience</b>."
      ],
      code: { lang: "text", title: "ID token claims (simplified)", text: "iss: https://token.actions.githubusercontent.com\nsub: repo:MY-ORG/my-azure-app:environment:dev\naud: api://AzureADTokenExchange" }
    },
    {
      short: "Check", tag: "run",
      title: "Step 2: Entra ID checks the federated credential",
      add: ["e-ex", "e-fc"],
      focus: ["job", "entra", "fedcred", "e-ex", "e-fc"],
      flows: [{ edge: "e-ex", kind: "request", dur: 1.3 }, { edge: "e-fc", kind: "request", dur: 1.1, delay: 0.6 }],
      status: { fedcred: "ok" },
      body: [
        "The job sends the ID token to Entra ID. Entra looks at the app's <b>federated credentials</b> and accepts the token only if issuer, subject and audience <b>all match one of them exactly</b>.",
        "There are no wildcards: each branch, environment or pull-request setup needs its own credential."
      ],
      code: { lang: "bash", title: "one-time setup", text: "az ad app federated-credential create --id \"$APP_ID\" --parameters '{\n  \"name\": \"github-env-dev\",\n  \"issuer\": \"https://token.actions.githubusercontent.com\",\n  \"subject\": \"repo:MY-ORG/my-azure-app:environment:dev\",\n  \"audiences\": [\"api://AzureADTokenExchange\"]\n}'" }
    },
    {
      short: "Access token", tag: "run",
      title: "Step 3: Entra returns a short-lived access token",
      focus: ["job", "entra", "e-ex"],
      flows: [{ edge: "e-ex", kind: "response", dur: 1.3, reverse: true }],
      metrics: { token: "Azure access token", lifetime: "about an hour" },
      body: [
        "If the check passes, Entra gives the job an Azure <b>access token</b> for the app's service principal. <code>azure/login</code>, <code>AzureCLI@2</code> or <code>az login --federated-token</code> handle this exchange for you.",
        "The token expires on its own, so there is nothing to rotate."
      ]
    },
    {
      short: "RBAC", tag: "concept",
      title: "Step 4: the role decides what the token can do",
      add: ["other", "e-other"],
      status: { rg: "ok", other: "fail" },
      focus: ["job", "arm", "rg", "other", "e-arm", "e-rg", "e-other"],
      flows: [{ edge: "e-arm", kind: "deploy", dur: 1.3 }, { edge: "e-rg", kind: "deploy", dur: 1.2, delay: 0.6 }, { edge: "e-other", kind: "error", dur: 1.2, delay: 0.6 }],
      body: [
        "Signing in only proves identity. Resource Manager then checks <b>role assignments</b>: <code>Contributor</code> on <code>rg-demo-dev</code> allows the deployment.",
        "The same token is refused on <code>rg-demo-prod</code> because no role was assigned there. Give each environment its own identity, or at least its own scoped role."
      ],
      key: "OIDC answers “who are you?”. RBAC answers “what may you do, and where?”. You need both."
    },
    {
      short: "Mismatch", tag: "debug",
      title: "The classic failure: the subject doesn't match",
      resetStatus: true,
      status: { fedcred: "fail", job: "fail" },
      remove: ["e-arm", "e-rg", "e-other"],
      focus: ["job", "entra", "fedcred", "e-ex", "e-fc"],
      flows: [{ edge: "e-ex", kind: "error", dur: 1.3 }],
      metrics: { token: "refused", lifetime: "—" },
      body: [
        "Our deploy job uses <code>environment: dev</code>, so its subject is <code>…:environment:dev</code>, not <code>…:ref:refs/heads/main</code>. If only the branch credential exists, sign-in fails.",
        "Fix it by adding a credential for the exact subject the job sends. A pull-request run sends <code>…:pull_request</code>."
      ],
      code: { lang: "text", title: "job log", text: "AADSTS700213: No matching federated identity record found\nfor presented assertion subject\n'repo:MY-ORG/my-azure-app:environment:dev'." }
    },
    {
      short: "Per platform", tag: "recap",
      title: "The same idea on every platform",
      resetStatus: true,
      add: ["e-arm", "e-rg"],
      focus: null,
      metrics: { secret: "0", token: "short-lived", lifetime: "minutes" },
      body: [
        "<b>GitHub</b>: issuer <code>token.actions.githubusercontent.com</code>, subject per branch, environment or pull request. <b>GitLab</b>: <code>id_tokens</code> with audience <code>api://AzureADTokenExchange</code>, subject <code>project_path:…:ref_type:branch:ref:main</code>.",
        "<b>Azure DevOps</b>: create an Azure Resource Manager service connection with <b>workload identity federation</b>; it sets up the identity and the trust for you."
      ]
    }
  ]
});
