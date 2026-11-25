AZL.registerLesson({
  id: "three-dialects",
  title: "One Pipeline, Three Dialects",
  subtitle: "The same four-job Azure pipeline in GitHub Actions, Azure DevOps and GitLab CI, compared concept by concept.",
  minutes: 9,
  level: "Intermediate",

  metrics: [
    { id: "concept", label: "Concept", icon: "book" },
    { id: "same", label: "What stays the same", icon: "check" }
  ],
  legend: [],

  learn: [
    { text: "Map files and triggers across platforms", step: 3 },
    { text: "Map jobs, order and machines", step: 5 },
    { text: "Map Azure sign-in and approvals", step: 7 },
    { text: "Know what never changes: script and Bicep", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "c-gh", x: 16, y: 16, w: 296, h: 568, label: "GitHub Actions", icon: "git", tone: "gray" },
      { id: "c-ado", x: 332, y: 16, w: 296, h: 568, label: "Azure DevOps", icon: "pipeline", tone: "blue" },
      { id: "c-gl", x: 648, y: 16, w: 296, h: 568, label: "GitLab CI", icon: "pipeline", tone: "orange" }
    ],
    nodes: [
      { id: "gh-file", x: 34, y: 60, w: 260, h: 60, label: ".github/workflows/", sub: "found automatically", icon: "doc", tone: "purple" },
      { id: "gh-trig", x: 34, y: 146, w: 260, h: 60, label: "on:", sub: "push · pull_request", icon: "flag", tone: "orange" },
      { id: "gh-order", x: 34, y: 232, w: 260, h: 60, label: "jobs + needs:", sub: "a graph of jobs", icon: "pipeline", tone: "blue" },
      { id: "gh-mach", x: 34, y: 318, w: 260, h: 60, label: "runs-on:", sub: "ubuntu-latest", icon: "server", tone: "gray" },
      { id: "gh-login", x: 34, y: 404, w: 260, h: 60, label: "azure/login@v2", sub: "permissions: id-token", icon: "key", tone: "purple" },
      { id: "gh-appr", x: 34, y: 490, w: 260, h: 60, label: "environment:", sub: "required reviewers", icon: "shield", tone: "orange" },
      { id: "ado-file", x: 350, y: 60, w: 260, h: 60, label: "azure-pipelines.yml", sub: "create the pipeline once", icon: "doc", tone: "purple" },
      { id: "ado-trig", x: 350, y: 146, w: 260, h: 60, label: "trigger: / pr:", sub: "or a branch policy", icon: "flag", tone: "orange" },
      { id: "ado-order", x: 350, y: 232, w: 260, h: 60, label: "stages → jobs", sub: "dependsOn:", icon: "pipeline", tone: "blue" },
      { id: "ado-mach", x: 350, y: 318, w: 260, h: 60, label: "pool:", sub: "vmImage: ubuntu-latest", icon: "server", tone: "gray" },
      { id: "ado-login", x: 350, y: 404, w: 260, h: 60, label: "AzureCLI@2", sub: "service connection", icon: "key", tone: "purple" },
      { id: "ado-appr", x: 350, y: 490, w: 260, h: 60, label: "environment", sub: "approvals and checks", icon: "shield", tone: "orange" },
      { id: "gl-file", x: 666, y: 60, w: 260, h: 60, label: ".gitlab-ci.yml", sub: "repository root", icon: "doc", tone: "purple" },
      { id: "gl-trig", x: 666, y: 146, w: 260, h: 60, label: "rules: / workflow:", sub: "every push by default", icon: "flag", tone: "orange" },
      { id: "gl-order", x: 666, y: 232, w: 260, h: 60, label: "stages: + needs:", sub: "stage order or a graph", icon: "pipeline", tone: "blue" },
      { id: "gl-mach", x: 666, y: 318, w: 260, h: 60, label: "image: / tags:", sub: "runner + container", icon: "server", tone: "gray" },
      { id: "gl-login", x: 666, y: 404, w: 260, h: 60, label: "id_tokens + az login", sub: "--federated-token", icon: "key", tone: "purple" },
      { id: "gl-appr", x: 666, y: 490, w: 260, h: 60, label: "when: manual", sub: "+ environment:", icon: "shield", tone: "orange" }
    ],
    edges: []
  },

  steps: [
    {
      short: "Overview", tag: "problem",
      title: "Same pipeline, three vocabularies",
      show: ["c-gh", "c-ado", "c-gl", "gh-file", "gh-trig", "gh-order", "gh-mach", "gh-login", "gh-appr", "ado-file", "ado-trig", "ado-order", "ado-mach", "ado-login", "ado-appr", "gl-file", "gl-trig", "gl-order", "gl-mach", "gl-login", "gl-appr"],
      metrics: { concept: "all six", same: "deploy.sh + main.bicep" },
      body: [
        "All three files in <code>samples/</code> run the same four jobs: lint, preview, deploy with an approval, and smoke. Each platform names the parts differently.",
        "Read across a row to translate one concept. The next steps go row by row."
      ]
    },
    {
      short: "File", tag: "concept",
      title: "Where the file lives",
      focus: ["gh-file", "ado-file", "gl-file"],
      metrics: { concept: "pipeline file" },
      body: [
        "GitHub and GitLab find their files by location. Azure DevOps needs you to create the pipeline once and point it at the YAML file.",
        "In all three, the file lives in the repo, so pipeline changes are reviewed like code."
      ]
    },
    {
      short: "Trigger", tag: "code",
      title: "What starts a run",
      focus: ["gh-trig", "ado-trig", "gl-trig"],
      metrics: { concept: "trigger" },
      body: [
        "GitHub lists events under <code>on</code>. Azure DevOps uses <code>trigger</code> for pushes and <code>pr</code> (or an Azure Repos branch policy) for pull requests. GitLab runs on every push and filters with <code>rules</code> or <code>workflow</code>."
      ],
      code: { lang: "yaml", title: "trigger on main", text: "# GitHub Actions\non:\n  push:\n    branches: [main]\n\n# Azure DevOps\ntrigger:\n  branches:\n    include: [main]\n\n# GitLab CI\nworkflow:\n  rules:\n    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH" }
    },
    {
      short: "Order", tag: "code",
      title: "Units of work and their order",
      focus: ["gh-order", "ado-order", "gl-order"],
      metrics: { concept: "jobs and order" },
      body: [
        "GitHub has jobs linked by <code>needs</code>. Azure DevOps groups jobs into stages linked by <code>dependsOn</code>. GitLab orders stages, and <code>needs</code> lets a job skip ahead."
      ],
      code: { lang: "yaml", title: "deploy waits for preview", text: "# GitHub Actions\ndeploy:\n  needs: preview\n\n# Azure DevOps\n- stage: Deploy\n  dependsOn: Preview\n\n# GitLab CI\ndeploy:\n  stage: deploy      # after the preview stage" }
    },
    {
      short: "Machine", tag: "code",
      title: "Where each job runs",
      focus: ["gh-mach", "ado-mach", "gl-mach"],
      metrics: { concept: "runner / agent" },
      body: [
        "All three give each job a fresh machine. GitHub calls it a runner, Azure DevOps an agent from a pool, GitLab a runner that starts your container image."
      ],
      code: { lang: "yaml", title: "a hosted Linux machine", text: "runs-on: ubuntu-latest              # GitHub Actions\npool:\n  vmImage: ubuntu-latest            # Azure DevOps\nimage: mcr.microsoft.com/azure-cli  # GitLab CI" }
    },
    {
      short: "Sign in", tag: "code",
      title: "Signing in to Azure without a password",
      focus: ["gh-login", "ado-login", "gl-login"],
      metrics: { concept: "Azure sign-in" },
      body: [
        "All three use OIDC. GitHub's <code>azure/login</code> action exchanges the token, Azure DevOps's service connection does it inside <code>AzureCLI@2</code>, and GitLab passes <code>id_tokens</code> to <code>az login --federated-token</code>.",
        "See the lesson <a href=\"#/oidc/1\">Sign In to Azure with OIDC</a> for the trust setup."
      ]
    },
    {
      short: "Approval", tag: "concept",
      title: "Pausing for a human",
      focus: ["gh-appr", "ado-appr", "gl-appr"],
      metrics: { concept: "approval gate" },
      body: [
        "GitHub and Azure DevOps attach reviewers to an <b>environment</b>. GitLab's simplest gate is a <code>when: manual</code> job; protected environments with approvers are a paid-tier feature.",
        "Wherever it lives, the approval goes after the what-if and before the deployment."
      ]
    },
    {
      short: "Same", tag: "recap",
      title: "What never changes",
      focus: null,
      metrics: { concept: "—", same: "deploy.sh + main.bicep" },
      body: [
        "Every row above is layer 1, the thin platform-specific YAML. The script and the Bicep file are identical in all three, and so is the result in Azure.",
        "Reuse also maps: GitHub reusable workflows and composite actions, Azure DevOps templates, GitLab <code>extends</code> and <code>include</code>. Compare all three files side by side in the <a href=\"#/playground/github\">Playground</a>."
      ]
    }
  ]
});
