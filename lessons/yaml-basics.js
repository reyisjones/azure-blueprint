AZL.registerLesson({
  id: "yaml-basics",
  title: "YAML in 10 Minutes",
  subtitle: "Read a pipeline file the way the parser does: as a tree of mappings, lists and values.",
  minutes: 10,
  level: "Beginner",

  metrics: [
    { id: "kind", label: "New structure", icon: "layers" },
    { id: "depth", label: "Indent level", icon: "steps" },
    { id: "rule", label: "Rule", icon: "sparkle" }
  ],
  legend: [{ kind: "deploy", label: "parent → child (indentation)" }],

  learn: [
    { text: "Read key: value pairs (mappings)", step: 2 },
    { text: "See how indentation builds the tree", step: 3 },
    { text: "Write lists, including lists of mappings", step: 6 },
    { text: "Use | and > for multi-line scripts", step: 7 },
    { text: "Avoid the type and quoting traps", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [],
    nodes: [
      { id: "doc", x: 16, y: 268, w: 160, h: 58, label: "file", sub: "mapping", icon: "doc", tone: "gray" },
      { id: "name", x: 204, y: 40, w: 166, h: 58, label: "name", sub: "\"azure-infra\"", icon: "key", tone: "purple" },
      { id: "on", x: 204, y: 190, w: 166, h: 58, label: "on", sub: "mapping", icon: "flag", tone: "blue" },
      { id: "jobs", x: 204, y: 410, w: 166, h: 58, label: "jobs", sub: "mapping", icon: "pipeline", tone: "blue" },
      { id: "push", x: 398, y: 190, w: 166, h: 58, label: "push", sub: "mapping", icon: "git", tone: "blue" },
      { id: "branches", x: 592, y: 190, w: 166, h: 58, label: "branches", sub: "list", icon: "steps", tone: "teal" },
      { id: "main", x: 786, y: 190, w: 158, h: 58, label: "- main", sub: "item · string", icon: "key", tone: "purple" },
      { id: "lint", x: 398, y: 410, w: 166, h: 58, label: "lint", sub: "mapping (a job)", icon: "search", tone: "blue" },
      { id: "runson", x: 592, y: 330, w: 166, h: 58, label: "runs-on", sub: "\"ubuntu-latest\"", icon: "server", tone: "purple" },
      { id: "steps", x: 592, y: 470, w: 166, h: 58, label: "steps", sub: "list · 2 items", icon: "steps", tone: "teal" },
      { id: "step1", x: 786, y: 400, w: 158, h: 58, label: "- uses", sub: "mapping item", icon: "doc", tone: "teal" },
      { id: "step2", x: 786, y: 520, w: 158, h: 58, label: "- run", sub: "multi-line", icon: "terminal", tone: "teal" }
    ],
    edges: [
      { id: "t-name", from: "doc", to: "name", dir: "h" },
      { id: "t-on", from: "doc", to: "on", dir: "h" },
      { id: "t-jobs", from: "doc", to: "jobs", dir: "h" },
      { id: "t-push", from: "on", to: "push", dir: "h" },
      { id: "t-br", from: "push", to: "branches", dir: "h" },
      { id: "t-main", from: "branches", to: "main", dir: "h" },
      { id: "t-lint", from: "jobs", to: "lint", dir: "h" },
      { id: "t-ro", from: "lint", to: "runson", dir: "h" },
      { id: "t-steps", from: "lint", to: "steps", dir: "h" },
      { id: "t-s1", from: "steps", to: "step1", dir: "h" },
      { id: "t-s2", from: "steps", to: "step2", dir: "h" }
    ]
  },

  steps: [
    {
      short: "Why it matters", tag: "problem",
      title: "Every pipeline is a YAML file",
      show: ["doc"],
      metrics: { kind: "—", depth: "0", rule: "—" },
      body: [
        "GitHub Actions, Azure DevOps and GitLab all read their pipelines from YAML. Before a platform sees jobs, a YAML parser turns the text into a <b>tree</b>.",
        "If you can picture that tree, most “my pipeline does something weird” problems become obvious. We'll build the tree for this short file."
      ],
      code: { lang: "yaml", title: "azure-infra.yml (short)", text:
        "name: azure-infra\non:\n  push:\n    branches: [main]\njobs:\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: |\n          az bicep build --file infra/main.bicep\n          echo \"Bicep OK\"" }
    },
    {
      short: "key: value", tag: "concept",
      title: "A mapping is a list of key: value pairs",
      add: ["name"],
      focus: ["doc", "name", "t-name"],
      metrics: { kind: "mapping", depth: "0", rule: "key, colon, space" },
      body: [
        "The whole file is a <b>mapping</b>: keys with values. <code>name: azure-infra</code> gives the key <code>name</code> the text value <code>azure-infra</code>.",
        "The space after the colon is required. <code>name:azure-infra</code> is read as one long string, not a key and a value."
      ],
      code: { lang: "yaml", title: "mapping", text: "name: azure-infra    # key: value\n# name:azure-infra   <- no space: not a key" }
    },
    {
      short: "Indentation", tag: "concept",
      title: "Indentation builds the tree",
      add: ["on", "push", "t-on", "t-push"],
      focus: ["doc", "on", "push", "t-on", "t-push"],
      flows: [{ edge: "t-on", kind: "deploy", dur: 1.2 }, { edge: "t-push", kind: "deploy", dur: 1.2, delay: 0.4 }],
      metrics: { kind: "nested mapping", depth: "2", rule: "spaces only" },
      body: [
        "A key with nothing after the colon opens a <b>nested</b> mapping. Everything indented below it belongs to it, so <code>push</code> is a child of <code>on</code>.",
        "Use spaces, never tabs. Two spaces per level is the convention; what matters is that siblings line up exactly."
      ],
      key: "In YAML the indentation is the structure. Move a line two spaces and it gets a different parent."
    },
    {
      short: "Lists", tag: "concept",
      title: "Lists: one item per dash",
      add: ["branches", "main", "t-br", "t-main"],
      focus: ["push", "branches", "main", "t-br", "t-main"],
      metrics: { kind: "list", depth: "3", rule: "\"- \" starts an item" },
      body: [
        "A <b>list</b> holds items in order. Each item starts with a dash and a space. The short form <code>[main, develop]</code> means the same thing.",
        "<code>branches</code> is a list with one item: the string <code>main</code>."
      ],
      code: { lang: "yaml", title: "two ways to write a list", text: "branches: [main, develop]\n\nbranches:\n  - main\n  - develop" }
    },
    {
      short: "Jobs", tag: "concept",
      title: "Jobs are just more nested mappings",
      add: ["jobs", "lint", "runson", "t-jobs", "t-lint", "t-ro"],
      focus: ["doc", "jobs", "lint", "runson", "t-jobs", "t-lint", "t-ro"],
      metrics: { kind: "mapping of mappings", depth: "2", rule: "keys are ids" },
      body: [
        "<code>jobs</code> is a mapping whose keys are <b>job ids</b> (<code>lint</code>). Each job is itself a mapping with keys such as <code>runs-on</code> and <code>steps</code>.",
        "That's why <code>needs: lint</code> refers to the key, not to a display <code>name</code>."
      ]
    },
    {
      short: "List of maps", tag: "concept",
      title: "A list of mappings: the steps",
      add: ["steps", "step1", "step2", "t-steps", "t-s1", "t-s2"],
      focus: ["lint", "steps", "step1", "step2", "t-steps", "t-s1", "t-s2"],
      metrics: { kind: "list of mappings", depth: "4", rule: "keys under a dash belong to that item" },
      body: [
        "Each step is a list item that is also a mapping. Keys indented under the dash, such as <code>name</code> and <code>run</code>, belong to <b>that</b> item.",
        "A new dash starts the next step. Forget the dash and two steps merge into one item with duplicate keys."
      ],
      code: { lang: "yaml", title: "steps", text: "steps:\n  - name: Check out\n    uses: actions/checkout@v4\n  - name: Lint\n    run: bash scripts/deploy.sh lint" }
    },
    {
      short: "Multi-line", tag: "code",
      title: "Multi-line scripts: | keeps lines, > folds them",
      focus: ["step2", "steps", "t-s2"],
      metrics: { kind: "block string", rule: "| for scripts" },
      body: [
        "After <code>|</code>, every following indented line is kept as a separate line, which is exactly what a shell script needs.",
        "<code>&gt;</code> folds the lines into one long line, useful for long descriptions but wrong for scripts."
      ],
      code: { lang: "yaml", title: "block strings", text: "run: |              # keeps line breaks\n  az bicep build --file infra/main.bicep\n  echo \"Bicep OK\"\n\ndescription: >      # joins into one line\n  Builds the Bicep template\n  and checks it." }
    },
    {
      short: "Traps", tag: "debug",
      title: "Four traps that bite every team",
      focus: null,
      metrics: { kind: "—", depth: "—", rule: "quote when unsure" },
      body: [
        "<b>Numbers</b>: <code>python-version: 3.10</code> becomes the number 3.1. Write <code>\"3.10\"</code>. <b>Yes and no</b>: some parsers read <code>yes</code>, <code>no</code>, <code>on</code> and <code>off</code> as true/false. Quote them when you mean text.",
        "<b>Tabs</b> break the file. <b>Expressions</b> like <code>${{ secrets.X }}</code> and <code>$(var)</code> are not YAML: the platform fills them in after parsing, so YAML only sees text."
      ],
      code: { lang: "yaml", title: "safe versions", text: "python-version: \"3.10\"   # not 3.1\nanswer: \"no\"             # text, not false\nclient-id: ${{ secrets.AZURE_CLIENT_ID }}   # platform expression" },
      key: "When a value could be read as a number or a boolean but you mean text, put it in quotes."
    }
  ]
});
