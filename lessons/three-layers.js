AZL.registerLesson({
  id: "three-layers",
  title: "The Three-Layer Pattern",
  subtitle: "Split a deployment into what, how and when, so the same code runs on any CI/CD platform and on your laptop.",
  minutes: 9,
  level: "Intermediate",

  metrics: [
    { id: "layer", label: "Layer", icon: "layers" },
    { id: "changes", label: "Changes when you switch platform", icon: "replay" }
  ],
  legend: [{ kind: "request", label: "calls" }, { kind: "deploy", label: "deployment to Azure" }],

  learn: [
    { text: "Why copying commands into each pipeline goes wrong", step: 1 },
    { text: "What belongs in Bicep, the script and the YAML", step: 4 },
    { text: "How each platform calls the same script", step: 7 },
    { text: "How to run the exact same steps locally", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "l1", x: 16, y: 20, w: 928, h: 136, label: "Layer 1 · When and in what order", sub: "pipeline YAML, platform-specific", icon: "pipeline", tone: "orange" },
      { id: "l2", x: 300, y: 214, w: 360, h: 132, label: "Layer 2 · How", sub: "portable", icon: "terminal", tone: "teal" },
      { id: "l3", x: 300, y: 404, w: 360, h: 132, label: "Layer 3 · What", sub: "portable", icon: "doc", tone: "purple" }
    ],
    nodes: [
      { id: "gh", x: 40, y: 72, w: 270, label: "GitHub Actions", sub: "azure-infra.yml", icon: "git", tone: "gray" },
      { id: "ado", x: 345, y: 72, w: 270, label: "Azure DevOps", sub: "azure-pipelines.yml", icon: "pipeline", tone: "blue" },
      { id: "gl", x: 650, y: 72, w: 270, label: "GitLab CI", sub: ".gitlab-ci.yml", icon: "pipeline", tone: "orange" },
      { id: "laptop", x: 24, y: 252, w: 200, label: "Your laptop", sub: "same commands", icon: "terminal", tone: "gray" },
      { id: "script", x: 330, y: 260, w: 300, label: "scripts/deploy.sh", sub: "lint · whatif · deploy · smoke", icon: "terminal", tone: "teal" },
      { id: "bicep", x: 330, y: 450, w: 300, label: "infra/main.bicep", sub: "5 resources and their settings", icon: "doc", tone: "purple" },
      { id: "azure", x: 720, y: 380, w: 220, label: "rg-demo-dev", sub: "Azure resources", icon: "cloud", tone: "blue" }
    ],
    edges: [
      { id: "e-gh", from: "gh", to: "script", dir: "v", manual: true },
      { id: "e-ado", from: "ado", to: "script", dir: "v", manual: true },
      { id: "e-gl", from: "gl", to: "script", dir: "v", manual: true },
      { id: "e-lap", from: "laptop", to: "script", dir: "h", manual: true },
      { id: "e-tpl", from: "script", to: "bicep", dir: "v", label: "--template-file", manual: true, labelDx: 56, labelDy: 4 },
      { id: "e-az", from: "script", to: "azure", label: "az deployment group", manual: true }
    ]
  },

  steps: [
    {
      short: "Copy-paste", tag: "problem",
      title: "Three platforms, three copies of the same commands",
      show: ["gh", "ado", "gl"],
      status: { gh: "fail", gl: "fail" },
      metrics: { layer: "—", changes: "everything" },
      body: [
        "Your team uses Azure DevOps, a client uses GitHub, another uses GitLab. Pasting the same <code>az</code> commands into three YAML files works once.",
        "Then someone fixes a parameter in one file and forgets the other two. Now three pipelines deploy three slightly different things."
      ]
    },
    {
      short: "What", tag: "concept",
      title: "Layer 3: Bicep describes what to build",
      add: ["l3", "bicep"],
      resetStatus: true,
      focus: ["l3", "bicep"],
      metrics: { layer: "3 · what", changes: "nothing" },
      body: [
        "The resources, their names, sizes and settings live in <code>infra/main.bicep</code>. It knows nothing about any CI/CD platform.",
        "Parameters such as <code>appName</code> and <code>environment</code> are its only inputs."
      ]
    },
    {
      short: "How", tag: "concept",
      title: "Layer 2: one script does the work",
      add: ["l2", "script", "e-tpl", "azure", "e-az"],
      focus: ["l2", "script", "bicep", "azure", "e-tpl", "e-az"],
      flows: [{ edge: "e-az", kind: "deploy", dur: 1.4 }],
      metrics: { layer: "2 · how", changes: "nothing" },
      body: [
        "<code>scripts/deploy.sh</code> holds every Azure CLI command, grouped into four actions. It reads three environment variables and fails clearly if one is missing.",
        "It's plain Bash and the Azure CLI, which run on every hosted runner."
      ],
      code: { lang: "bash", title: "the script's contract", text:
        "# inputs: RESOURCE_GROUP, APP_NAME, ENVIRONMENT\n# usage:  bash scripts/deploy.sh lint|whatif|deploy|smoke\n: \"${RESOURCE_GROUP:?Set RESOURCE_GROUP}\"\n: \"${APP_NAME:?Set APP_NAME}\"" }
    },
    {
      short: "When", tag: "concept",
      title: "Layer 1: the pipeline only decides when and in what order",
      add: ["l1"],
      focus: ["l1", "gh", "ado", "gl"],
      metrics: { layer: "1 · when", changes: "only this layer" },
      body: [
        "Each platform's YAML keeps only what is truly platform-specific: triggers, job order, approvals, how to sign in to Azure, and which script action each job runs.",
        "Keep it thin. If you find business logic in YAML, move it into the script."
      ],
      key: "Bicep says what, the script says how, the YAML says when. Only the “when” changes between platforms."
    },
    {
      short: "GitHub", tag: "code",
      title: "GitHub Actions calls the script",
      add: ["e-gh"],
      focus: ["gh", "script", "e-gh"],
      flows: [{ edge: "e-gh", kind: "request", dur: 1.3 }],
      body: [
        "After <code>azure/login</code> signs in, a step simply runs the script. The variables come from the workflow's <code>env:</code> block."
      ],
      code: { lang: "yaml", title: ".github/workflows/azure-infra.yml", text: "- uses: azure/login@v2\n  with:\n    client-id: ${{ secrets.AZURE_CLIENT_ID }}\n    tenant-id: ${{ secrets.AZURE_TENANT_ID }}\n    subscription-id: ${{ secrets.AZURE_SUBSCRIPTION_ID }}\n- run: bash scripts/deploy.sh deploy" }
    },
    {
      short: "Azure DevOps", tag: "code",
      title: "Azure DevOps runs it through AzureCLI@2",
      add: ["e-ado"],
      focus: ["ado", "script", "e-ado"],
      flows: [{ edge: "e-ado", kind: "request", dur: 1.3 }],
      body: [
        "The <code>AzureCLI@2</code> task signs in with the service connection, runs the script, then signs out. Pipeline variables become environment variables."
      ],
      code: { lang: "yaml", title: "azure-pipelines.yml", text: "- task: AzureCLI@2\n  inputs:\n    azureSubscription: ${{ variables.serviceConnection }}\n    scriptType: bash\n    scriptLocation: scriptPath\n    scriptPath: scripts/deploy.sh\n    arguments: deploy" }
    },
    {
      short: "GitLab", tag: "code",
      title: "GitLab signs in, then calls the same script",
      add: ["e-gl"],
      focus: ["gl", "script", "e-gl"],
      flows: [{ edge: "e-gl", kind: "request", dur: 1.3 }],
      metrics: { changes: "only layer 1" },
      body: [
        "A hidden job holds the sign-in (<code>az login</code> with a federated token); each real job <code>extends</code> it and runs one script action."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: "deploy:\n  stage: deploy\n  extends: .azure_login\n  script:\n    - bash scripts/deploy.sh deploy" }
    },
    {
      short: "Laptop", tag: "tryit",
      title: "Run the exact same steps on your laptop",
      add: ["laptop", "e-lap"],
      focus: null,
      flows: [{ edge: "e-lap", kind: "request", dur: 1.3 }, { edge: "e-az", kind: "deploy", dur: 1.4, delay: 0.6 }],
      metrics: { layer: "all three", changes: "only layer 1" },
      body: [
        "Because no logic lives in the YAML, you can debug a failing deployment locally: sign in with <code>az login</code>, set the three variables and run the same action.",
        "Moving to a new platform means writing one thin YAML file. The script and the Bicep file don't change."
      ],
      code: { lang: "bash", title: "terminal", text: "az login\nexport RESOURCE_GROUP=rg-demo-dev APP_NAME=demoapp ENVIRONMENT=dev\nbash scripts/deploy.sh whatif" }
    }
  ]
});
