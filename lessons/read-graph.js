AZL.registerLesson({
  id: "read-graph",
  title: "Read a Pipeline Graph",
  subtitle: "Use the AI Chat pipeline to spot parallel jobs, fan-in, fan-out and the path that decides how long a run takes.",
  minutes: 9,
  level: "Intermediate",

  metrics: [
    { id: "running", label: "Running now", icon: "pipeline" },
    { id: "pattern", label: "Pattern", icon: "sparkle" },
    { id: "time", label: "Elapsed (example)", icon: "clock" }
  ],
  legend: [{ kind: "run", label: "running" }, { kind: "ok", label: "passed" }, { kind: "wait", label: "waiting" }],

  learn: [
    { text: "Where a run starts: jobs with no arrows in", step: 2 },
    { text: "What fan-in means", step: 4 },
    { text: "What fan-out means", step: 6 },
    { text: "How to find the critical path", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [],
    nodes: [
      { id: "validate", x: 16, y: 150, w: 142, label: "validate", sub: "Bicep", icon: "search", tone: "blue" },
      { id: "build", x: 16, y: 360, w: 142, label: "build", sub: "app", icon: "gear", tone: "blue" },
      { id: "test", x: 176, y: 360, w: 142, label: "test", sub: "unit tests", icon: "check", tone: "blue" },
      { id: "provision", x: 336, y: 255, w: 142, label: "provision", sub: "env: dev", icon: "flag", tone: "orange" },
      { id: "deployapp", x: 496, y: 255, w: 142, label: "deploy app", sub: "App Service", icon: "rocket", tone: "blue" },
      { id: "smoke", x: 656, y: 150, w: 142, label: "smoke", sub: "health", icon: "pulse", tone: "green" },
      { id: "monitor", x: 656, y: 360, w: 142, label: "monitoring", sub: "telemetry", icon: "chart", tone: "purple" },
      { id: "summary", x: 816, y: 255, w: 130, label: "summary", icon: "doc", tone: "gray" }
    ],
    edges: [
      { id: "e-bt", from: "build", to: "test", dir: "h" },
      { id: "e-vp", from: "validate", to: "provision", dir: "h" },
      { id: "e-tp", from: "test", to: "provision", dir: "h" },
      { id: "e-pd", from: "provision", to: "deployapp", dir: "h" },
      { id: "e-ds", from: "deployapp", to: "smoke", dir: "h" },
      { id: "e-dm", from: "deployapp", to: "monitor", dir: "h" },
      { id: "e-ss", from: "smoke", to: "summary", dir: "h" },
      { id: "e-ms", from: "monitor", to: "summary", dir: "h" }
    ]
  },

  steps: [
    {
      short: "The graph", tag: "problem",
      title: "Eight jobs. What happens first?",
      show: ["validate", "build", "test", "provision", "deployapp", "smoke", "monitor", "summary"],
      metrics: { running: "—", pattern: "—", time: "0 min" },
      body: [
        "This is the Azure AI Chat pipeline from the first guide. Reading the YAML top to bottom suggests eight steps in a row, but that's not how it runs.",
        "Read the graph left to right: arrows mean “waits for”."
      ],
      code: { lang: "yaml", title: "the arrows come from needs", text: "test_application:\n  needs: build_application\ndeploy_infrastructure:\n  needs: [validate_infrastructure, test_application]" }
    },
    {
      short: "Start", tag: "run",
      title: "Jobs with no arrow in start at once",
      status: { validate: "run", build: "run", test: "wait", provision: "wait", deployapp: "wait", smoke: "wait", monitor: "wait", summary: "wait" },
      focus: ["validate", "build"],
      metrics: { running: "validate, build", pattern: "parallel start", time: "0 min" },
      body: [
        "<b>validate</b> and <b>build</b> have no <code>needs</code>, so both start the moment the run begins, on separate runners.",
        "To find where a run starts, look for boxes with no arrow coming in."
      ]
    },
    {
      short: "Sequence", tag: "run",
      title: "A single arrow means “one after the other”",
      status: { validate: "ok", build: "ok", test: "run" },
      focus: ["build", "test", "e-bt"],
      flows: [{ edge: "e-bt", kind: "deploy", dur: 1.2 }],
      metrics: { running: "test", pattern: "sequence", time: "3 min" },
      body: [
        "<b>test</b> needs <b>build</b>, so it starts only after build passes.",
        "Validation finished early and its runner is free. Nothing else is waiting on it yet."
      ]
    },
    {
      short: "Fan-in", tag: "concept",
      title: "Fan-in: wait for several jobs",
      status: { test: "ok", provision: "run" },
      focus: ["validate", "test", "provision", "e-vp", "e-tp"],
      flows: [{ edge: "e-vp", kind: "deploy", dur: 1.2 }, { edge: "e-tp", kind: "deploy", dur: 1.2, delay: 0.3 }],
      metrics: { running: "provision", pattern: "fan-in", time: "5 min" },
      body: [
        "<b>provision</b> has two arrows in: it waits for <b>both</b> validate and test. This is a <b>fan-in</b>, a natural quality gate.",
        "If either job fails, provisioning never starts, so no broken code or template reaches Azure."
      ],
      key: "Every arrow into a box is a condition. All of them must pass."
    },
    {
      short: "Gate", tag: "concept",
      title: "Orange boxes may wait for a person",
      status: { provision: "ok", deployapp: "run" },
      focus: ["provision", "deployapp", "e-pd"],
      flows: [{ edge: "e-pd", kind: "deploy", dur: 1.2 }],
      metrics: { running: "deploy app", pattern: "sequence", time: "9 min" },
      body: [
        "<b>provision</b> uses <code>environment: dev</code>. With reviewers configured, the run pauses there until someone approves, and that wait counts in the total time.",
        "After provisioning, the application is deployed onto the new resources."
      ]
    },
    {
      short: "Fan-out", tag: "concept",
      title: "Fan-out: one job unlocks several",
      status: { deployapp: "ok", smoke: "run", monitor: "run" },
      focus: ["deployapp", "smoke", "monitor", "e-ds", "e-dm"],
      flows: [{ edge: "e-ds", kind: "deploy", dur: 1.2 }, { edge: "e-dm", kind: "deploy", dur: 1.2 }],
      metrics: { running: "smoke, monitoring", pattern: "fan-out", time: "11 min" },
      body: [
        "Two arrows leave <b>deploy app</b>. When it passes, <b>smoke</b> and <b>monitoring</b> start together. This is a <b>fan-out</b>.",
        "Checks that don't depend on each other should always fan out: it's free speed."
      ]
    },
    {
      short: "Fan-in again", tag: "run",
      title: "The summary waits for both checks",
      status: { smoke: "ok", monitor: "ok", summary: "run" },
      focus: ["smoke", "monitor", "summary", "e-ss", "e-ms"],
      flows: [{ edge: "e-ss", kind: "deploy", dur: 1.2 }, { edge: "e-ms", kind: "deploy", dur: 1.2 }],
      metrics: { running: "summary", pattern: "fan-in", time: "13 min" },
      body: [
        "<b>summary</b> fans in from both checks. Note: if a check fails, the summary is <b>skipped</b> by default, so it can't report the failure.",
        "To always run a reporting job, GitHub uses <code>if: always()</code> and Azure DevOps uses <code>condition: always()</code>."
      ]
    },
    {
      short: "Critical path", tag: "recap",
      title: "The longest chain sets the run time",
      status: { summary: "ok" },
      focus: ["build", "test", "provision", "deployapp", "smoke", "summary", "e-bt", "e-tp", "e-pd", "e-ds", "e-ss"],
      metrics: { running: "—", pattern: "critical path", time: "14 min" },
      body: [
        "The <b>critical path</b> is the longest chain of arrows: build → test → provision → deploy app → smoke → summary. Validate is off it, so making validate faster saves nothing.",
        "To speed up a pipeline, shorten the critical path or split it into parallel jobs. Try it: <a href=\"#/playground/fanout\">open this pipeline in the Playground</a>."
      ]
    }
  ]
});
