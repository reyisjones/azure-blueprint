/* Practice exercises: edit the YAML until every goal is met.
   Goal types (checked against AZL.parsePipeline):
     clean            no errors and no warnings
     noErrors         no errors (warnings allowed)
     after a b        job a runs after job b (directly or through other jobs)
     parallel a b     neither job waits for the other
     only a [b..]     job a waits for exactly these jobs, no others
     gate a           job a pauses for an approval
     jobs n           the file has exactly n jobs */
window.AZL = window.AZL || {};

AZL.practice = [
  {
    id: "gh-wait", platform: "github", level: "Beginner", title: "Make deploy wait",
    task: "<code>deploy</code> starts at the same moment as <code>build</code>, so it can ship code that was never tested. Make it wait for <code>test</code>.",
    goals: [
      { t: "after", a: "deploy", b: "test", label: "<code>deploy</code> runs after <code>test</code>" },
      { t: "after", a: "test", b: "build", label: "<code>test</code> still runs after <code>build</code>" },
      { t: "clean", label: "No errors or warnings" }
    ],
    hint: "Add <code>needs: test</code> to the <code>deploy</code> job, at the same indent as <code>runs-on</code>.",
    start: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: echo "deploy"
`,
    solution: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`
  },
  {
    id: "gh-name", platform: "github", level: "Beginner", title: "Use the job id",
    task: "The graph shows a red ghost job. <code>test</code> points at the job's display name instead of its id, so GitHub can't find it.",
    goals: [
      { t: "noErrors", label: "No errors" },
      { t: "after", a: "test", b: "build", label: "<code>test</code> runs after <code>build</code>" },
      { t: "after", a: "deploy", b: "test", label: "<code>deploy</code> runs after <code>test</code>" }
    ],
    hint: "<code>needs</code> takes the key under <code>jobs:</code> (here <code>build</code>), not the <code>name:</code> shown in the GitHub UI.",
    start: `name: ci
on: [push]

jobs:
  build:
    name: Build app
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: Build app
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`,
    solution: `name: ci
on: [push]

jobs:
  build:
    name: Build app
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`
  },
  {
    id: "gh-cycle", platform: "github", level: "Beginner", title: "Break the cycle",
    task: "Someone added a <code>needs</code> to <code>build</code>. Now three jobs wait for each other and the run never starts. Remove the loop.",
    goals: [
      { t: "noErrors", label: "No cycle and no errors" },
      { t: "after", a: "deploy", b: "build", label: "<code>deploy</code> still runs after <code>build</code>" },
      { t: "jobs", n: 3, label: "Keep all 3 jobs" }
    ],
    hint: "The first job of a pipeline should have no <code>needs</code>. Delete the line under <code>build</code> that points at <code>deploy</code>.",
    start: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    needs: deploy
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`,
    solution: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`
  },
  {
    id: "gh-indent", platform: "github", level: "Beginner", title: "Fix the indentation",
    task: "The file can't be read at all, so there is no graph. One line is indented by the wrong number of spaces.",
    goals: [
      { t: "noErrors", label: "The YAML can be read" },
      { t: "jobs", n: 3, label: "The graph shows 3 jobs" },
      { t: "after", a: "deploy", b: "test", label: "<code>deploy</code> runs after <code>test</code>" }
    ],
    hint: "Job names sit exactly 2 spaces under <code>jobs:</code>. Click the error in Problems to jump to the line.",
    start: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

   test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`,
    solution: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`
  },
  {
    id: "gh-parallel", platform: "github", level: "Intermediate", title: "Run checks in parallel",
    task: "<code>lint</code> and <code>test</code> don't depend on each other, but they run one after the other. Make both start right after <code>build</code>, and make <code>deploy</code> wait for both.",
    goals: [
      { t: "parallel", a: "lint", b: "test", label: "<code>lint</code> and <code>test</code> run in parallel" },
      { t: "after", a: "deploy", b: "lint", label: "<code>deploy</code> waits for <code>lint</code>" },
      { t: "after", a: "deploy", b: "test", label: "<code>deploy</code> waits for <code>test</code>" },
      { t: "clean", label: "No errors or warnings" }
    ],
    hint: "Both checks need only <code>build</code>. <code>needs</code> can be a list: <code>needs: [lint, test]</code>.",
    start: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  lint:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "lint"

  test:
    runs-on: ubuntu-latest
    needs: lint
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - run: echo "deploy"
`,
    solution: `name: ci
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  lint:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "lint"

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "test"

  deploy:
    runs-on: ubuntu-latest
    needs: [lint, test]
    steps:
      - run: echo "deploy"
`
  },
  {
    id: "gh-gate", platform: "github", level: "Intermediate", title: "Add an approval before prod",
    task: "Every push goes straight to production. Make <code>deploy-prod</code> pause until a reviewer approves it.",
    goals: [
      { t: "gate", a: "deploy-prod", label: "<code>deploy-prod</code> waits for an approval" },
      { t: "after", a: "deploy-prod", b: "deploy-dev", label: "<code>deploy-prod</code> runs after <code>deploy-dev</code>" },
      { t: "clean", label: "No errors or warnings" }
    ],
    hint: "In GitHub Actions the approval comes from an environment: add <code>environment: production</code> to the job. Reviewers are set on that environment in the repository settings.",
    start: `name: release
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  deploy-dev:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - run: echo "deploy to dev"

  deploy-prod:
    runs-on: ubuntu-latest
    needs: deploy-dev
    steps:
      - run: echo "deploy to prod"
`,
    solution: `name: release
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "build"

  deploy-dev:
    runs-on: ubuntu-latest
    needs: build
    environment: dev
    steps:
      - run: echo "deploy to dev"

  deploy-prod:
    runs-on: ubuntu-latest
    needs: deploy-dev
    environment: production
    steps:
      - run: echo "deploy to prod"
`
  },
  {
    id: "ado-order", platform: "azdo", level: "Intermediate", title: "Fix the stage order",
    task: "In this Azure DevOps pipeline the <b>Prod</b> stage depends on <b>Build</b>, so it runs next to <b>Test</b> instead of after it.",
    goals: [
      { t: "after", a: "deploy", b: "test", label: "The <code>deploy</code> job runs after <code>test</code>" },
      { t: "after", a: "deploy", b: "build", label: "<code>deploy</code> still runs after <code>build</code>" },
      { t: "clean", label: "No errors or warnings" }
    ],
    hint: "Change <code>dependsOn: Build</code> to <code>dependsOn: Test</code> on the Prod stage, or delete the line: a stage depends on the stage above it by default.",
    start: `trigger:
  - main

pool:
  vmImage: ubuntu-latest

stages:
  - stage: Build
    jobs:
      - job: build
        steps:
          - script: echo "build"

  - stage: Test
    jobs:
      - job: test
        steps:
          - script: echo "test"

  - stage: Prod
    dependsOn: Build
    jobs:
      - job: deploy
        steps:
          - script: echo "deploy"
`,
    solution: `trigger:
  - main

pool:
  vmImage: ubuntu-latest

stages:
  - stage: Build
    jobs:
      - job: build
        steps:
          - script: echo "build"

  - stage: Test
    jobs:
      - job: test
        steps:
          - script: echo "test"

  - stage: Prod
    dependsOn: Test
    jobs:
      - job: deploy
        steps:
          - script: echo "deploy"
`
  },
  {
    id: "ado-env", platform: "azdo", level: "Advanced", title: "Turn a job into a deployment job",
    task: "Approvals in Azure DevOps live on an <b>environment</b>, and only a <code>deployment</code> job can target one. Convert the Prod job so it pauses for approval.",
    goals: [
      { t: "gate", a: "deploy", label: "<code>deploy</code> targets an environment (approval)" },
      { t: "after", a: "deploy", b: "test", label: "<code>deploy</code> runs after <code>test</code>" },
      { t: "clean", label: "No errors or warnings" }
    ],
    hint: "Replace <code>- job: deploy</code> with <code>- deployment: deploy</code>, add <code>environment: prod</code>, and move the steps under <code>strategy: runOnce: deploy:</code>.",
    start: `trigger:
  - main

pool:
  vmImage: ubuntu-latest

stages:
  - stage: Build
    jobs:
      - job: build
        steps:
          - script: echo "build"

  - stage: Test
    jobs:
      - job: test
        steps:
          - script: echo "test"

  - stage: Prod
    jobs:
      - job: deploy
        steps:
          - script: echo "deploy"
`,
    solution: `trigger:
  - main

pool:
  vmImage: ubuntu-latest

stages:
  - stage: Build
    jobs:
      - job: build
        steps:
          - script: echo "build"

  - stage: Test
    jobs:
      - job: test
        steps:
          - script: echo "test"

  - stage: Prod
    jobs:
      - deployment: deploy
        environment: prod
        strategy:
          runOnce:
            deploy:
              steps:
                - script: echo "deploy"
`
  },
  {
    id: "gl-stage", platform: "gitlab", level: "Beginner", title: "Declare the missing stage",
    task: "GitLab rejects this file: the <code>smoke</code> job uses a stage that isn't in the <code>stages:</code> list.",
    goals: [
      { t: "clean", label: "No errors or warnings" },
      { t: "after", a: "smoke", b: "deploy", label: "<code>smoke</code> runs after <code>deploy</code>" }
    ],
    hint: "Add <code>verify</code> to the end of the <code>stages:</code> list. The order of that list is the order the stages run in.",
    start: `stages:
  - build
  - deploy

build:
  stage: build
  script:
    - echo "build"

deploy:
  stage: deploy
  script:
    - echo "deploy"

smoke:
  stage: verify
  script:
    - curl -f https://example.com/health
`,
    solution: `stages:
  - build
  - deploy
  - verify

build:
  stage: build
  script:
    - echo "build"

deploy:
  stage: deploy
  script:
    - echo "deploy"

smoke:
  stage: verify
  script:
    - curl -f https://example.com/health
`
  },
  {
    id: "gl-needs", platform: "gitlab", level: "Advanced", title: "Start tests early with needs",
    task: "By default a GitLab job waits for <i>every</i> job in the stage before it, so <code>test-api</code> waits for the slow <code>build-web</code>. Let each test start as soon as its own build is done.",
    goals: [
      { t: "only", a: "test-api", b: ["build-api"], label: "<code>test-api</code> waits only for <code>build-api</code>" },
      { t: "only", a: "test-web", b: ["build-web"], label: "<code>test-web</code> waits only for <code>build-web</code>" },
      { t: "after", a: "deploy", b: "test-api", label: "<code>deploy</code> still waits for both tests" },
      { t: "clean", label: "No errors or warnings" }
    ],
    hint: "Add <code>needs: [build-api]</code> to <code>test-api</code> and <code>needs: [build-web]</code> to <code>test-web</code>. Leave <code>deploy</code> alone: without <code>needs</code> it waits for the whole test stage.",
    start: `stages:
  - build
  - test
  - deploy

build-api:
  stage: build
  script:
    - echo "build api"

build-web:
  stage: build
  script:
    - echo "build web (slow)"

test-api:
  stage: test
  script:
    - echo "test api"

test-web:
  stage: test
  script:
    - echo "test web"

deploy:
  stage: deploy
  script:
    - echo "deploy"
`,
    solution: `stages:
  - build
  - test
  - deploy

build-api:
  stage: build
  script:
    - echo "build api"

build-web:
  stage: build
  script:
    - echo "build web (slow)"

test-api:
  stage: test
  needs: [build-api]
  script:
    - echo "test api"

test-web:
  stage: test
  needs: [build-web]
  script:
    - echo "test web"

deploy:
  stage: deploy
  script:
    - echo "deploy"
`
  }
];

/* Evaluate one goal against a parsed graph. */
AZL.checkGoal = function (g, goal) {
  var byId = {};
  g.jobs.forEach(function (j) { byId[j.id] = j; });
  function after(a, b) {          // does a (transitively) wait for b?
    var seen = {}, stack = [a];
    while (stack.length) {
      var j = byId[stack.pop()];
      if (!j) continue;
      for (var i = 0; i < j.needs.length; i++) {
        var n = j.needs[i];
        if (n === b) return true;
        if (!seen[n]) { seen[n] = true; stack.push(n); }
      }
    }
    return false;
  }
  var errs = g.issues.filter(function (i) { return i.level === "error"; }).length;
  var ok;
  switch (goal.t) {
    case "clean": ok = g.jobs.length > 0 && g.issues.length === 0; break;
    case "noErrors": ok = g.jobs.length > 0 && errs === 0; break;
    case "after": ok = !!byId[goal.a] && !!byId[goal.b] && after(goal.a, goal.b); break;
    case "parallel": ok = !!byId[goal.a] && !!byId[goal.b] && !after(goal.a, goal.b) && !after(goal.b, goal.a); break;
    case "only": ok = !!byId[goal.a] && byId[goal.a].needs.length === goal.b.length &&
                      goal.b.every(function (b) { return byId[goal.a].needs.indexOf(b) >= 0; }); break;
    case "gate": ok = !!byId[goal.a] && !!byId[goal.a].gate; break;
    case "jobs": ok = g.jobs.length === goal.n; break;
    default: ok = false;
  }
  return ok;
};
