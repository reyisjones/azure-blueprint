/* Cheatsheets: short, printable reference pages for the things the lessons teach. */
window.AZL = window.AZL || {};

AZL.cheatsheets = [
  {
    id: "yaml", title: "YAML essentials", icon: "doc",
    intro: "Every pipeline file is YAML. Three shapes cover almost everything: maps, lists, and strings.",
    blocks: [
      { half: true, code: { lang: "yaml", title: "Maps, lists and inline forms", text:
`# a map: key, colon, space, value
name: ci
retries: 3
enabled: true

# a list: one "- " per item
branches:
  - main
  - release/*

# inline forms of the same thing
needs: [lint, test]
env: { REGION: westeurope }

# a list of maps (steps, Azure DevOps jobs)
steps:
  - name: Checkout
    uses: actions/checkout@v4
  - run: echo "hello"` } },
      { half: true, code: { lang: "yaml", title: "Multi-line strings", text:
`run: |           # | keeps line breaks: use it for scripts
  az group create -n rg-demo-dev -l westeurope
  az deployment group create -g rg-demo-dev -f infra/main.bicep

description: >   # > folds the lines into one
  This text becomes
  a single line.` } },
      { h: "Common mistakes", table: { cols: ["Mistake", "What happens", "Fix"], rows: [
        ["A tab character", "The file can't be read.", "Indent with spaces only, 2 per level."],
        ["Uneven indentation", "A key lands under the wrong parent, or the file can't be read.", "Line up keys that belong together exactly."],
        ["<code>key:value</code> with no space", "Read as one string, not a key.", "Write <code>key: value</code>."],
        ["<code>version: 1.10</code>", "Becomes the number 1.1.", "Quote it: <code>\"1.10\"</code>."],
        ["A value starting with <code>*</code>, <code>&amp;</code>, <code>@</code> or <code>{</code>", "Read as YAML syntax, often an error.", "Quote it: <code>\"*.bicep\"</code>."],
        ["<code>run: echo time: now</code>", "Colon + space inside a value breaks the line.", "Quote the value or use <code>|</code>."],
        ["<code>no</code>, <code>off</code>, <code>yes</code> as values", "Some tools read them as true/false.", "Quote them when you mean the word."]
      ] } }
    ]
  },
  {
    id: "dialects", title: "Pipeline dialects", icon: "pipeline",
    intro: "The same ideas, spelled three ways. Read across a row to translate a pipeline from one platform to another.",
    blocks: [
      { table: { wide: true, cols: ["Idea", "GitHub Actions", "Azure DevOps", "GitLab CI"], rows: [
        ["File", "<code>.github/workflows/*.yml</code>", "<code>azure-pipelines.yml</code>", "<code>.gitlab-ci.yml</code>"],
        ["Run on push to main", "<code>on: push: branches: [main]</code>", "<code>trigger: [main]</code>", "<code>rules: - if: $CI_COMMIT_BRANCH == \"main\"</code>"],
        ["Run on a pull/merge request", "<code>on: pull_request</code>", "<code>pr: [main]</code>", "<code>rules: - if: $CI_PIPELINE_SOURCE == \"merge_request_event\"</code>"],
        ["A job", "<code>jobs: build:</code>", "<code>- job: build</code>", "<code>build:</code> (top-level key)"],
        ["Run after another job", "<code>needs: [build]</code>", "<code>dependsOn: [build]</code>", "<code>needs: [build]</code>, or stage order"],
        ["Stages", "none: use <code>needs</code>", "<code>stages: - stage: Build</code>", "<code>stages: [build, test, deploy]</code>"],
        ["Machine", "<code>runs-on: ubuntu-latest</code>", "<code>pool: vmImage: ubuntu-latest</code>", "<code>image:</code> (container) + runner <code>tags:</code>"],
        ["Run a command", "<code>- run: echo hi</code>", "<code>- script: echo hi</code>", "<code>script: - echo hi</code>"],
        ["Reuse a step", "<code>uses: azure/login@v2</code>", "<code>- task: AzureCLI@2</code>", "<code>extends:</code> or <code>include:</code>"],
        ["Read a variable", "<code>${{ vars.NAME }}</code>, <code>$NAME</code> in scripts", "<code>$(NAME)</code>", "<code>$NAME</code>"],
        ["Secrets", "<code>${{ secrets.NAME }}</code>", "secret variable or variable group", "masked, protected CI/CD variable"],
        ["Approval before a job", "<code>environment: production</code> + required reviewers", "<code>deployment</code> job + environment approvals", "<code>when: manual</code> or a protected environment"],
        ["Only on main", "<code>if: github.ref == 'refs/heads/main'</code>", "<code>condition: eq(variables['Build.SourceBranch'], 'refs/heads/main')</code>", "<code>rules: - if: $CI_COMMIT_BRANCH == \"main\"</code>"],
        ["Same job, many settings", "<code>strategy: matrix:</code>", "<code>strategy: matrix:</code>", "<code>parallel: matrix:</code>"],
        ["Pass files to a later job", "<code>actions/upload-artifact</code>", "<code>PublishPipelineArtifact@1</code>", "<code>artifacts: paths:</code>"],
        ["Sign in to Azure", "<code>azure/login@v2</code> with OIDC", "service connection (workload identity federation)", "<code>id_tokens:</code> + <code>az login --federated-token</code>"]
      ] } }
    ]
  },
  {
    id: "bicep", title: "Bicep", icon: "layers",
    intro: "One file describes the resources; Azure Resource Manager works out the order and makes it so.",
    blocks: [
      { code: { lang: "bicep", title: "main.bicep: the usual shape", text:
`targetScope = 'resourceGroup'

@description('Short name used in every resource name')
@minLength(3)
param appName string

@allowed([ 'dev', 'test', 'prod' ])
param environment string = 'dev'

param location string = resourceGroup().location

var planSku = environment == 'prod' ? 'P1v3' : 'B1'

resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: 'plan-\${appName}-\${environment}'
  location: location
  sku: { name: planSku }
}

resource web 'Microsoft.Web/sites@2023-12-01' = {
  name: 'app-\${appName}-\${environment}'
  location: location
  identity: { type: 'SystemAssigned' }
  properties: {
    serverFarmId: plan.id   // this reference makes web wait for plan
    httpsOnly: true
  }
}

output url string = 'https://\${web.properties.defaultHostName}'` } },
      { code: { lang: "bicep", title: "main.dev.bicepparam", text:
`using './main.bicep'

param appName = 'demoapp'
param environment = 'dev'` } },
      { h: "Keywords", table: { cols: ["Write", "Means"], rows: [
        ["<code>param name string = 'x'</code>", "An input, with an optional default."],
        ["<code>@secure() param pw string</code>", "An input that is never shown in logs or deployment history."],
        ["<code>var x = ...</code>", "A value worked out inside the file."],
        ["<code>resource sym 'Type@version' = { ... }</code>", "A resource to create or update. <code>sym</code> is its name inside the file."],
        ["<code>resource kv 'Microsoft.KeyVault/vaults@2023-07-01' existing = { name: 'kv-demo' }</code>", "Point at a resource that already exists, without changing it."],
        ["<code>module net 'network.bicep' = { name: 'net', params: { ... } }</code>", "Use another Bicep file as a building block."],
        ["<code>resource x '...' = if (environment == 'prod') { ... }</code>", "Create it only when the condition is true."],
        ["<code>[for name in names: { ... }]</code>", "Create one copy per item in a list."],
        ["<code>parent: storage</code>", "A child resource, such as a blob container inside a storage account."],
        ["<code>output url string = ...</code>", "A value handed back to the pipeline after the deployment."]
      ] } },
      { h: "Dependencies", table: { cols: ["Situation", "Do this"], rows: [
        ["One resource uses another's property (<code>plan.id</code>)", "Nothing: the reference already sets the order."],
        ["Order matters but no property is used", "<code>dependsOn: [ plan ]</code>"],
        ["You need to see the order", "Open the Bicep visualizer in VS Code, or run what-if."]
      ] } }
    ]
  },
  {
    id: "cli", title: "Azure CLI for deployments", icon: "terminal",
    intro: "The commands a pipeline (or you) runs to check, preview and deploy Bicep. Names are this course's placeholders.",
    blocks: [
      { code: { lang: "bash", title: "Sign in and choose the subscription", text:
`az login
az account set --subscription "<subscription-id>"
az account show --output table` } },
      { code: { lang: "bash", title: "Check, preview, deploy", text:
`az group create --name rg-demo-dev --location westeurope

az bicep build --file infra/main.bicep        # compile and lint

az deployment group validate -g rg-demo-dev \\
  -f infra/main.bicep -p infra/main.dev.bicepparam

az deployment group what-if -g rg-demo-dev \\
  -f infra/main.bicep -p infra/main.dev.bicepparam

az deployment group create -g rg-demo-dev \\
  -f infra/main.bicep -p infra/main.dev.bicepparam` } },
      { code: { lang: "bash", title: "Find out why a deployment failed", text:
`az deployment group list -g rg-demo-dev -o table

# the deployment name defaults to the file name: main
az deployment operation group list -g rg-demo-dev -n main \\
  --query "[?properties.provisioningState=='Failed'].properties.statusMessage"

az deployment group create ... --debug        # full request and response trace` } },
      { code: { lang: "bash", title: "Give an app's managed identity a role", text:
`principal=$(az webapp identity show -g rg-demo-dev -n app-demoapp-dev \\
  --query principalId -o tsv)

az role assignment create --assignee "$principal" \\
  --role "Storage Blob Data Contributor" \\
  --scope "<storage-account-resource-id>"` } },
      { code: { lang: "bash", title: "Clean up a test environment", text:
`az group delete --name rg-demo-dev --yes --no-wait` } }
    ]
  },
  {
    id: "whatif", title: "What-if and run states", icon: "eye",
    intro: "Two small legends you will read every day: what-if's change symbols, and the colors of a pipeline run.",
    blocks: [
      { h: "What-if symbols", table: { cols: ["Symbol", "Change", "Meaning"], rows: [
        ["<code>+</code>", "Create", "The resource is new and will be created."],
        ["<code>-</code>", "Delete", "The resource will be deleted. Only in <b>Complete</b> mode, or when a deployment stack deletes it."],
        ["<code>~</code>", "Modify", "The resource exists and some properties change. The lines below it show old → new values."],
        ["<code>=</code>", "NoChange", "The resource is in the file and already matches it."],
        ["<code>*</code>", "Ignore", "The resource is in Azure but not in the file. Incremental mode leaves it alone."],
        ["<code>!</code>", "Deploy", "It will be redeployed, but what-if can't tell whether anything changes."]
      ] } },
      { h: "Job states in this course", table: { cols: ["Color", "State", "What to do"], rows: [
        ['<i class="lg lg-run"></i>', "Running", "Wait, or open the live log."],
        ['<i class="lg lg-ok"></i>', "Passed", "Nothing."],
        ['<i class="lg lg-fail"></i>', "Failed", "Start here: open the first failed step."],
        ['<i class="lg lg-wait"></i>', "Waiting or skipped", "Check the job it depends on, or the approval it waits for."],
        ['<i class="lg lg-request"></i>', "Approval needed", "A reviewer approves or rejects it on the environment."]
      ] } }
    ]
  },
  {
    id: "debug", title: "Debugging pipelines", icon: "search",
    intro: "Turn on more logging, read the run in the right order, and match the error to its usual cause.",
    blocks: [
      { h: "Turn on debug logs", table: { cols: ["Where", "How", "Notes"], rows: [
        ["GitHub Actions", "Re-run jobs → <b>Enable debug logging</b>, or set the variable or secret <code>ACTIONS_STEP_DEBUG</code> to <code>true</code>.", "<code>ACTIONS_RUNNER_DEBUG</code> adds runner diagnostics."],
        ["Azure DevOps", "Set the variable <code>system.debug: true</code>, or tick <b>Enable system diagnostics</b> when you run it.", "Remove it when you're done: logs get long."],
        ["GitLab CI", "Set the variable <code>CI_DEBUG_TRACE: \"true\"</code> on the job.", "Prints every command and can expose secrets. Use on one job, briefly."],
        ["Bash steps", "Start the script with <code>set -euxo pipefail</code>.", "Shows each command and stops at the first failure."],
        ["Azure CLI", "Add <code>--debug</code> (or <code>--verbose</code>).", "Shows the exact Azure request and response."]
      ] } },
      { h: "Read a failed run", list: [
        "Find the <b>first</b> red job in the graph. Jobs after it are usually skipped, not broken.",
        "Open its first failed step and read the 20 lines above the error.",
        "Ask: is this the code, the pipeline file, or Azure? The error words below tell you which.",
        "Fix one thing, re-run, and turn debug logs on only if the error is still unclear."
      ] },
      { h: "Error → usual cause", table: { cols: ["You see", "Usual cause", "Fix"], rows: [
        ["<code>AuthorizationFailed</code>", "The pipeline's identity has no role on that scope.", "Assign a role (for example Contributor) on the resource group."],
        ["“No matching federated identity record found” (an AADSTS error)", "The OIDC subject doesn't match the branch or environment that ran.", "Add a federated credential for that exact subject."],
        ["<code>InvalidTemplate</code>", "A Bicep or ARM error.", "Run <code>az bicep build</code> locally and read the line it reports."],
        ["Name already taken (for example <code>StorageAccountAlreadyTaken</code>)", "Some names must be unique across all of Azure.", "Add <code>uniqueString(resourceGroup().id)</code> to the name."],
        ["Job depends on an unknown job", "A typo in <code>needs</code>/<code>dependsOn</code>, or a display name instead of an id.", "Use the job's id. The <a href=\"#/playground\">Playground</a> marks it in red."],
        ["Job never starts", "A cycle, or an approval nobody gave.", "Look for a loop in the graph, then check pending approvals."]
      ] } }
    ]
  },
  {
    id: "kql", title: "KQL starter queries", icon: "chart",
    intro: "Paste these into Application Insights → Logs (or your Log Analytics workspace) and change the time range.",
    blocks: [
      { half: true, code: { lang: "kql", title: "Slowest and most failing pages (Application Insights)", text:
`requests
| where timestamp > ago(1h)
| summarize calls = count(),
            avgMs = avg(duration),
            failed = countif(success == false)
    by name
| order by failed desc, avgMs desc` } },
      { half: true, code: { lang: "kql", title: "Top exceptions", text:
`exceptions
| where timestamp > ago(24h)
| summarize count() by type, outerMessage
| top 10 by count_` } },
      { half: true, code: { lang: "kql", title: "Slow calls to SQL, storage and other APIs", text:
`dependencies
| where timestamp > ago(1h)
| summarize p95Ms = percentile(duration, 95),
            failed = countif(success == false)
    by type, target
| order by p95Ms desc` } },
      { half: true, code: { lang: "kql", title: "One request from start to end", text:
`union requests, dependencies, exceptions, traces
| where operation_Id == "<operation-id>"
| order by timestamp asc` } },
      { code: { lang: "kql", title: "HTTP 5xx from App Service platform logs (needs a diagnostic setting)", text:
`AppServiceHTTPLogs
| where TimeGenerated > ago(1h) and ScStatus >= 500
| summarize count() by CsUriStem, ScStatus
| order by count_ desc` } },
      { code: { lang: "kql", title: "Who changed what (Activity log)", text:
`AzureActivity
| where TimeGenerated > ago(1d)
| where OperationNameValue endswith "write" and ActivityStatusValue == "Success"
| project TimeGenerated, Caller, OperationNameValue, ResourceGroup` } }
    ]
  },
  {
    id: "oidc", title: "Sign in without secrets (OIDC)", icon: "key",
    intro: "The pipeline proves who it is with a short-lived token; Azure trusts it through a federated credential. No password is stored anywhere.",
    blocks: [
      { h: "What the federated credential must match", table: { wide: true, cols: ["Platform", "Issuer", "Subject (example)"], rows: [
        ["GitHub Actions", "<code>https://token.actions.githubusercontent.com</code>", "<code>repo:MY-ORG/my-azure-app:environment:dev</code> for a job with an environment, or <code>repo:MY-ORG/my-azure-app:ref:refs/heads/main</code>"],
        ["Azure DevOps", "Shown on the service connection", "Shown on the service connection. Azure DevOps fills both in when it creates a workload identity federation connection: copy them, don't type them."],
        ["GitLab CI", "<code>https://gitlab.com</code> (or your GitLab URL)", "<code>project_path:my-group/my-azure-app:ref_type:branch:ref:main</code>"]
      ] } },
      { p: "The audience is <code>api://AzureADTokenExchange</code> on all three." },
      { half: true, code: { lang: "yaml", title: "GitHub Actions", text:
`permissions:
  id-token: write    # lets the job request a token
  contents: read

steps:
  - uses: azure/login@v2
    with:
      client-id: \${{ vars.AZURE_CLIENT_ID }}
      tenant-id: \${{ vars.AZURE_TENANT_ID }}
      subscription-id: \${{ vars.AZURE_SUBSCRIPTION_ID }}` } },
      { half: true, code: { lang: "yaml", title: "Azure DevOps", text:
`- task: AzureCLI@2
  inputs:
    azureSubscription: my-service-connection   # workload identity federation
    scriptType: bash
    scriptLocation: inlineScript
    inlineScript: az group list -o table` } },
      { code: { lang: "yaml", title: "GitLab CI", text:
`deploy:
  image: mcr.microsoft.com/azure-cli
  id_tokens:
    AZURE_ID_TOKEN:
      aud: api://AzureADTokenExchange
  script:
    - az login --service-principal -u "$AZURE_CLIENT_ID" -t "$AZURE_TENANT_ID" --federated-token "$AZURE_ID_TOKEN"` } }
    ]
  }
];

AZL.renderCheatsheets = function (view, ui, id) {
  var I = AZL.icon, esc = ui.esc, T = AZL.T;
  var sheet = AZL.localSheet(AZL.cheatsheets.find(function (c) { return c.id === id; }) || AZL.cheatsheets[0]);
  var codes = [];
  function block(b) {
    var h = b.h ? "<h3>" + esc(b.h) + "</h3>" : "";
    if (b.code) {
      codes.push(b.code.text);
      return '<div class="code cs-code' + (b.half ? " cs-half" : "") + '"><div class="code-title row"><span>' + esc(b.code.title) + '</span><button class="btn small cs-copy" data-i="' + (codes.length - 1) +
        '" aria-label="' + esc(T("Copy: {name}", { name: b.code.title })) + '">' + T("Copy") + "</button></div><pre>" + ui.highlight(b.code.text, b.code.lang) + "</pre></div>";
    }
    if (b.table) {
      return '<section class="cs-sec' + (b.table.wide ? " cs-wide" : "") + '">' + h + '<div class="cs-scroll"><table class="cs-table"><thead><tr>' +
        b.table.cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        b.table.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + c + "</th>" : "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div></section>";
    }
    if (b.list) return '<section class="cs-sec">' + h + '<ol class="cs-list">' + b.list.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ol></section>";
    if (b.p) return '<p class="cs-p">' + b.p + "</p>";
    return "";
  }
  var body = sheet.blocks.map(block).join("");
  view.innerHTML =
    '<div class="cs">' +
    '<header class="pg-head cs-head"><div><h1>' + T("Cheatsheets") + '</h1><p class="lead">' + T("Short reference pages for what the lessons teach. Print one, or keep it open next to your pipeline.") + "</p></div>" +
    '<button class="btn" id="csPrint">' + I("doc", 16) + " " + T("Print this sheet") + "</button></header>" +
    '<div class="cs-grid"><nav class="cs-nav" aria-label="' + T("Cheatsheets") + '"><ol>' +
    AZL.cheatsheets.map(AZL.localSheet).map(function (c, i) {
      return '<li><a href="#/cheatsheets/' + c.id + '"' + (c.id === sheet.id ? ' aria-current="page"' : "") + '><span class="num">' + (i + 1) + "</span>" + I(c.icon, 16) + "<span>" + esc(c.title) + "</span></a></li>";
    }).join("") + "</ol></nav>" +
    '<article class="cs-sheet titleblock" aria-labelledby="csTitle"><header class="cs-sheet-head"><h2 id="csTitle">' + esc(sheet.title) + '</h2><p>' + sheet.intro + "</p></header>" +
    '<div class="cs-body">' + body + "</div></article></div></div>";

  document.getElementById("csPrint").onclick = function () { window.print(); };
  view.querySelectorAll(".cs-copy").forEach(function (btn) {
    btn.onclick = function () {
      var text = codes[+btn.dataset.i];
      var done = function () { btn.textContent = T("Copied"); setTimeout(function () { btn.textContent = T("Copy"); }, 1600); };
      var no = function () { ui.toast(T("Copying isn't allowed here. Select the code and copy it instead.")); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, no); else no();
    };
  });
  window.scrollTo(0, 0);
  return { destroy: function () {}, title: sheet.title };
};
