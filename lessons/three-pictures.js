AZL.registerLesson({
  id: "three-pictures",
  title: "Three Kinds of Pictures",
  subtitle: "One repo, three questions. Learn which picture answers which question, and which tool draws it.",
  minutes: 8,
  level: "Beginner",

  metrics: [
    { id: "picture", label: "Picture", icon: "eye" },
    { id: "question", label: "Answers", icon: "sparkle" },
    { id: "tool", label: "Tool", icon: "lab" }
  ],
  legend: [],

  learn: [
    { text: "What a YAML structure view shows", step: 2 },
    { text: "What a pipeline graph shows", step: 4 },
    { text: "What an infrastructure graph shows", step: 6 },
    { text: "What none of the pictures can prove", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "p1", x: 16, y: 24, w: 296, h: 552, label: "1 · YAML structure", icon: "doc", tone: "gray" },
      { id: "p2", x: 332, y: 24, w: 296, h: 552, label: "2 · Pipeline graph", icon: "pipeline", tone: "orange" },
      { id: "p3", x: 648, y: 24, w: 296, h: 552, label: "3 · Infrastructure graph", icon: "layers", tone: "blue" }
    ],
    nodes: [
      { id: "y-root", x: 36, y: 74, w: 200, h: 52, label: "azure-infra.yml", icon: "doc", tone: "gray" },
      { id: "y-on", x: 66, y: 150, w: 200, h: 52, label: "on", sub: "push, pull_request", icon: "flag", tone: "gray" },
      { id: "y-jobs", x: 66, y: 226, w: 200, h: 52, label: "jobs", sub: "4 entries", icon: "steps", tone: "gray" },
      { id: "y-lint", x: 96, y: 302, w: 196, h: 52, label: "lint", sub: "runs-on, steps", icon: "doc", tone: "gray" },
      { id: "y-deploy", x: 96, y: 378, w: 196, h: 52, label: "deploy", sub: "needs: preview", icon: "doc", tone: "gray" },
      { id: "y-env", x: 96, y: 454, w: 196, h: 52, label: "environment", sub: "dev", icon: "flag", tone: "gray" },
      { id: "j-lint", x: 380, y: 74, w: 200, h: 56, label: "lint", icon: "search", tone: "blue" },
      { id: "j-preview", x: 380, y: 190, w: 200, h: 56, label: "preview", icon: "eye", tone: "blue" },
      { id: "j-deploy", x: 380, y: 306, w: 200, h: 56, label: "deploy", sub: "approval", icon: "flag", tone: "orange" },
      { id: "j-smoke", x: 380, y: 422, w: 200, h: 56, label: "smoke", icon: "pulse", tone: "green" },
      { id: "r-web", x: 700, y: 74, w: 200, h: 56, label: "web", icon: "app", tone: "blue" },
      { id: "r-plan", x: 668, y: 230, w: 120, h: 56, label: "plan", icon: "server", tone: "blue" },
      { id: "r-ins", x: 808, y: 230, w: 120, h: 56, label: "insights", icon: "chart", tone: "purple" },
      { id: "r-logs", x: 808, y: 386, w: 120, h: 56, label: "logs", icon: "logs", tone: "purple" },
      { id: "r-st", x: 668, y: 386, w: 120, h: 56, label: "storage", icon: "storage", tone: "teal" }
    ],
    edges: [
      { id: "t1", from: "y-root", to: "y-on", dir: "v", curve: 0.2 },
      { id: "t2", from: "y-root", to: "y-jobs", dir: "v", curve: 0.2 },
      { id: "t3", from: "y-jobs", to: "y-lint", dir: "v", curve: 0.2 },
      { id: "t4", from: "y-jobs", to: "y-deploy", dir: "v", curve: 0.2 },
      { id: "t5", from: "y-deploy", to: "y-env", dir: "v", curve: 0.2 },
      { id: "g1", from: "j-lint", to: "j-preview" },
      { id: "g2", from: "j-preview", to: "j-deploy" },
      { id: "g3", from: "j-deploy", to: "j-smoke" },
      { id: "i1", from: "r-web", to: "r-plan" },
      { id: "i2", from: "r-web", to: "r-ins" },
      { id: "i3", from: "r-ins", to: "r-logs" }
    ]
  },

  steps: [
    {
      short: "Three questions", tag: "problem",
      title: "One repo, three different questions",
      show: ["p1", "p2", "p3"],
      body: [
        "Your repo holds a pipeline file and a Bicep file. When something is wrong you ask: <i>Is the file valid?</i> <i>In what order do jobs run?</i> <i>Which resources depend on which?</i>",
        "Each question has its own picture. Using the wrong one wastes time."
      ],
      key: "Structure → is it valid. Pipeline graph → what runs when. Infrastructure graph → what Azure builds."
    },
    {
      short: "Structure", tag: "concept",
      title: "Picture 1: the YAML structure",
      add: ["y-root", "y-on", "y-jobs", "y-lint", "y-deploy", "y-env"],
      focus: ["p1", "y-root", "y-on", "y-jobs", "y-lint", "y-deploy", "y-env", "t1", "t2", "t3", "t4", "t5"],
      metrics: { picture: "Structure", question: "Is it valid?" },
      body: [
        "A structure view shows what is nested under what. It answers: <b>did my indentation put this key where I meant?</b>",
        "If <code>environment</code> shows up under a step instead of under the job, the structure view makes it obvious."
      ]
    },
    {
      short: "Tools 1", tag: "tryit",
      title: "Tools for the structure view",
      focus: ["p1", "y-root", "y-on", "y-jobs", "y-lint", "y-deploy", "y-env", "t1", "t2", "t3", "t4", "t5"],
      metrics: { tool: "YAMLTools.dev" },
      body: [
        "<b>YAMLTools.dev</b> has Diagram and Validate tabs with validators for GitHub Actions and GitLab CI. Your editor's YAML extension also outlines the file.",
        "This course's <a href=\"#/playground\">Playground</a> reports parse errors and tabs with a line number."
      ]
    },
    {
      short: "Pipeline", tag: "concept",
      title: "Picture 2: the pipeline graph",
      add: ["j-lint", "j-preview", "j-deploy", "j-smoke"],
      focus: ["p2", "j-lint", "j-preview", "j-deploy", "j-smoke", "g1", "g2", "g3"],
      flows: [{ edge: "g1", kind: "deploy", dur: 1.2 }, { edge: "g2", kind: "deploy", dur: 1.2, delay: 0.4 }, { edge: "g3", kind: "deploy", dur: 1.2, delay: 0.8 }],
      metrics: { picture: "Pipeline graph", question: "What runs when?", tool: "—" },
      body: [
        "Boxes are jobs, arrows come from <code>needs</code> or <code>dependsOn</code>. It answers: <b>what runs first, what runs in parallel, and what waits?</b>",
        "Most pipeline bugs that are valid YAML (a missing dependency, a typo in a job name) only show up here."
      ]
    },
    {
      short: "Tools 2", tag: "tryit",
      title: "Tools for the pipeline graph",
      focus: ["p2", "j-lint", "j-preview", "j-deploy", "j-smoke", "g1", "g2", "g3"],
      metrics: { tool: "Playground, OpsGraph" },
      body: [
        "Before running: this course's <a href=\"#/playground\">Playground</a>, <b>OpsGraph</b> (GitHub Actions, GitLab, Azure Pipelines, Jenkins, CircleCI) or <b>CI Pipeline Visualizer</b> (GitHub, GitLab).",
        "After running: the run page in GitHub, Azure DevOps or GitLab draws the same graph with real colors."
      ]
    },
    {
      short: "Infrastructure", tag: "concept",
      title: "Picture 3: the infrastructure graph",
      add: ["r-web", "r-plan", "r-ins", "r-logs", "r-st"],
      focus: ["p3", "r-web", "r-plan", "r-ins", "r-logs", "r-st", "i1", "i2", "i3"],
      metrics: { picture: "Infrastructure graph", question: "What depends on what?", tool: "—" },
      body: [
        "Boxes are Azure resources, arrows are the references in your Bicep file. It answers: <b>what will Azure build, and in which order?</b>",
        "Storage has no arrows, so it deploys in parallel with everything else."
      ]
    },
    {
      short: "Tools 3", tag: "tryit",
      title: "Tools for the infrastructure graph",
      focus: ["p3", "r-web", "r-plan", "r-ins", "r-logs", "r-st", "i1", "i2", "i3"],
      metrics: { tool: "Bicep visualizer" },
      body: [
        "Before deploying: open <code>main.bicep</code> in VS Code and run <b>Bicep: Open Visualizer</b>.",
        "After deploying: open the resource group in the Azure portal and choose <b>Resource visualizer</b> to see what actually exists."
      ]
    },
    {
      short: "Limits", tag: "recap",
      title: "A nice picture is not proof",
      focus: null,
      metrics: { picture: "all three", question: "—", tool: "—" },
      body: [
        "A clean graph shows the <b>plan</b>. It can't tell you that the identity can sign in, that the region has quota, or that the app starts. Only a real run and a smoke test prove that.",
        "Only paste files without secrets into web tools, and follow your company's policy for online tools."
      ]
    }
  ]
});
