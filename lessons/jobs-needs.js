AZL.registerLesson({
  id: "jobs-needs",
  title: "Jobs, Needs & Stages",
  subtitle: "What a job really is, why jobs don't share files, and how needs, stages and conditions shape the run.",
  minutes: 11,
  level: "Intermediate",

  metrics: [
    { id: "machines", label: "Machines in use", icon: "server" },
    { id: "shape", label: "Shape", icon: "pipeline" },
    { id: "rule", label: "Rule", icon: "sparkle" }
  ],
  legend: [{ kind: "run", label: "running" }, { kind: "ok", label: "passed" }, { kind: "deploy", label: "artifact / dependency" }],

  learn: [
    { text: "Why every job starts on a clean machine", step: 1 },
    { text: "Why jobs run in parallel unless told otherwise", step: 2 },
    { text: "How to pass files between jobs with artifacts", step: 4 },
    { text: "How stages group jobs (Azure DevOps, GitLab)", step: 5 },
    { text: "How conditions decide whether a job runs", step: 7 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "s-ci", x: 16, y: 24, w: 494, h: 552, label: "Stage: CI", tone: "gray" },
      { id: "s-cd", x: 540, y: 24, w: 404, h: 552, label: "Stage: Deploy", tone: "gray" }
    ],
    nodes: [
      { id: "build", x: 40, y: 80, w: 190, label: "build", sub: "fresh VM", icon: "gear", tone: "blue" },
      { id: "test", x: 40, y: 230, w: 190, label: "test", sub: "fresh VM", icon: "check", tone: "blue" },
      { id: "lint", x: 40, y: 380, w: 190, label: "lint", sub: "fresh VM", icon: "search", tone: "blue" },
      { id: "artifact", x: 290, y: 80, w: 196, label: "artifact", sub: "app.zip", icon: "storage", tone: "teal" },
      { id: "package", x: 290, y: 300, w: 196, label: "package", sub: "needs 3 jobs", icon: "layers", tone: "blue" },
      { id: "deploy", x: 570, y: 300, w: 190, label: "deploy", sub: "if: main branch", icon: "rocket", tone: "orange" },
      { id: "summary", x: 780, y: 470, w: 150, label: "summary", sub: "if: always()", icon: "doc", tone: "gray" }
    ],
    edges: [
      { id: "e-up", from: "build", to: "artifact", dir: "h", label: "upload", manual: true },
      { id: "e-down", from: "artifact", to: "deploy", label: "download", manual: true, labelDx: 20 },
      { id: "e-b", from: "build", to: "package", manual: true },
      { id: "e-t", from: "test", to: "package", dir: "h", manual: true },
      { id: "e-l", from: "lint", to: "package", manual: true },
      { id: "e-p", from: "package", to: "deploy", dir: "h", manual: true },
      { id: "e-s", from: "deploy", to: "summary", manual: true }
    ]
  },

  steps: [
    {
      short: "A job", tag: "problem",
      title: "A job is a fresh machine with a list of steps",
      show: ["build"],
      status: { build: "run" },
      metrics: { machines: "1", shape: "—", rule: "nothing carries over" },
      body: [
        "When a job starts, the platform gives it a <b>brand-new virtual machine</b> (a runner or agent), runs its steps in order, then throws the machine away.",
        "Nothing survives between jobs: not files, not installed tools, not environment variables. That one fact explains most of this lesson."
      ]
    },
    {
      short: "Parallel", tag: "concept",
      title: "Without needs, jobs run at the same time",
      add: ["test", "lint"],
      status: { build: "run", test: "run", lint: "run" },
      metrics: { machines: "3", shape: "parallel" },
      body: [
        "Three jobs with no dependencies start together on three machines. That's great for speed, but nothing guarantees an order.",
        "If a job must wait for another, you have to say so."
      ]
    },
    {
      short: "needs", tag: "code",
      title: "needs: wait for other jobs to pass",
      add: ["package", "e-b", "e-t", "e-l"],
      status: { build: "ok", test: "ok", lint: "ok", package: "run" },
      flows: [{ edge: "e-b", kind: "deploy", dur: 1.3 }, { edge: "e-t", kind: "deploy", dur: 1.3, delay: 0.3 }, { edge: "e-l", kind: "deploy", dur: 1.3, delay: 0.6 }],
      metrics: { machines: "1", shape: "fan-in", rule: "all must pass" },
      body: [
        "<code>package</code> lists three jobs in <code>needs</code>. It starts only when all three have <b>passed</b>. If one fails, package is skipped.",
        "Azure DevOps calls this <code>dependsOn</code>; GitLab also uses <code>needs</code>."
      ],
      code: { lang: "yaml", title: "GitHub Actions", text: "package:\n  needs: [build, test, lint]\n  runs-on: ubuntu-latest" }
    },
    {
      short: "Artifacts", tag: "concept",
      title: "Pass files between jobs with artifacts",
      add: ["artifact", "e-up", "deploy", "e-p", "e-down"],
      status: { package: "ok", deploy: "run" },
      focus: ["build", "artifact", "deploy", "e-up", "e-down"],
      flows: [{ edge: "e-up", kind: "deploy", dur: 1.3 }, { edge: "e-down", kind: "deploy", dur: 1.5, delay: 0.6 }],
      metrics: { machines: "1", shape: "sequence", rule: "upload, then download" },
      body: [
        "Because machines are thrown away, the deploy job can't see the <code>app.zip</code> that build created. Build must <b>upload</b> it as an artifact and deploy must <b>download</b> it.",
        "Our Azure pipeline avoids this: every job checks out the repo again, and Bicep needs no build output."
      ],
      code: { lang: "yaml", title: "GitHub Actions", text: "# in build\n- uses: actions/upload-artifact@v4\n  with: { name: app, path: app.zip }\n# in deploy\n- uses: actions/download-artifact@v4\n  with: { name: app }" }
    },
    {
      short: "Stages", tag: "concept",
      title: "Stages group jobs into phases",
      add: ["s-ci", "s-cd"],
      focus: ["s-ci", "s-cd", "build", "test", "lint", "package", "artifact", "deploy", "e-p"],
      metrics: { shape: "2 stages", rule: "a stage waits for the one before" },
      body: [
        "Azure DevOps and GitLab add a level above jobs: <b>stages</b>. Jobs inside a stage run in parallel unless they depend on each other.",
        "In Azure DevOps a stage waits for the previous stage by default. Approvals usually sit at stage boundaries, which makes stages natural for dev, test and prod."
      ],
      code: { lang: "yaml", title: "Azure DevOps", text: "stages:\n  - stage: CI\n    jobs:\n      - job: Build\n      - job: Test\n  - stage: Deploy\n    dependsOn: CI" }
    },
    {
      short: "GitLab order", tag: "concept",
      title: "GitLab: stage order, or needs to skip ahead",
      focus: ["s-ci", "s-cd", "package", "deploy", "e-p"],
      metrics: { rule: "needs overrides stage order" },
      body: [
        "In GitLab, every job in a stage waits for <b>all</b> jobs in the previous stage, even unrelated ones.",
        "Adding <code>needs</code> lets a job start as soon as its own dependencies finish, building a faster graph (GitLab calls it a DAG)."
      ],
      code: { lang: "yaml", title: ".gitlab-ci.yml", text: "stages: [ci, deploy]\n\ndeploy:\n  stage: deploy\n  needs: [package]   # don't wait for the whole ci stage" }
    },
    {
      short: "Conditions", tag: "code",
      title: "Conditions decide whether a job runs at all",
      add: ["summary", "e-s"],
      status: { deploy: "ok", summary: "ok" },
      focus: ["deploy", "summary", "e-s"],
      metrics: { shape: "conditional", rule: "if / condition / rules" },
      body: [
        "<code>deploy</code> runs only on the main branch, never on a pull request. <code>summary</code> uses <code>always()</code> so it also runs, and can report, when something failed.",
        "Without <code>always()</code>, a job is skipped as soon as anything it needs fails."
      ],
      code: { lang: "yaml", title: "GitHub / Azure DevOps / GitLab", text:
        "if: github.ref == 'refs/heads/main'                              # GitHub\ncondition: eq(variables['Build.SourceBranch'], 'refs/heads/main') # Azure DevOps\nrules:\n  - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH                    # GitLab\n\nif: always()   # GitHub: run even after a failure" }
    },
    {
      short: "Recap", tag: "recap",
      title: "Four rules for reading any pipeline",
      focus: null,
      metrics: { machines: "—", shape: "—", rule: "—" },
      body: [
        "1. Each job is a clean machine. 2. Jobs run in parallel unless <code>needs</code>/<code>dependsOn</code> says otherwise. 3. Files move between jobs only as artifacts. 4. Conditions can skip a job even when its dependencies passed.",
        "Try them in the <a href=\"#/playground/fanout\">Playground</a>: remove a <code>needs</code> and watch the graph change."
      ]
    }
  ]
});
