AZL.registerLesson({
  id: "monitoring",
  title: "Monitoring & Telemetry",
  subtitle: "What Application Insights records, where it is stored, how to query it, and how an alert reaches a person.",
  minutes: 10,
  level: "Intermediate",

  metrics: [
    { id: "signal", label: "Signal", icon: "pulse" },
    { id: "where", label: "Stored in", icon: "logs" }
  ],
  legend: [{ kind: "request", label: "user traffic" }, { kind: "deploy", label: "telemetry" }, { kind: "error", label: "alert" }],

  learn: [
    { text: "The four main telemetry types", step: 3 },
    { text: "Where telemetry is stored and for how long", step: 4 },
    { text: "Write a first KQL query", step: 5 },
    { text: "Route an alert to a person", step: 7 },
    { text: "Keep monitoring costs under control", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [],
    nodes: [
      { id: "user", x: 16, y: 220, w: 160, label: "Customers", sub: "browsers", icon: "user", tone: "gray" },
      { id: "web", x: 214, y: 220, w: 210, label: "Web App", sub: "SDK / OpenTelemetry", icon: "app", tone: "blue" },
      { id: "dep", x: 214, y: 400, w: 210, label: "Storage", sub: "a dependency", icon: "storage", tone: "teal" },
      { id: "diag", x: 214, y: 520, w: 210, h: 58, label: "Diagnostic settings", sub: "platform logs", icon: "gear", tone: "gray" },
      { id: "insights", x: 466, y: 220, w: 224, label: "Application Insights", sub: "requests, failures, traces", icon: "chart", tone: "purple" },
      { id: "logs", x: 466, y: 400, w: 224, label: "Log Analytics", sub: "KQL · 30 days", icon: "logs", tone: "purple" },
      { id: "alert", x: 732, y: 400, w: 212, label: "Alert rule", sub: "failures > threshold", icon: "flag", tone: "red" },
      { id: "ag", x: 732, y: 240, w: 212, label: "Action group", sub: "email · SMS · webhook", icon: "steps", tone: "orange" },
      { id: "oncall", x: 732, y: 80, w: 212, label: "On-call engineer", sub: "gets notified", icon: "user", tone: "gray" }
    ],
    edges: [
      { id: "e-user", from: "user", to: "web", dir: "h", manual: true },
      { id: "e-dep", from: "web", to: "dep", dir: "v", label: "dependency call", manual: true, labelDx: 56, labelDy: 4 },
      { id: "e-tel", from: "web", to: "insights", dir: "h", manual: true },
      { id: "e-store", from: "insights", to: "logs", dir: "v", label: "stored in", manual: true, labelDx: 38, labelDy: 4 },
      { id: "e-diag", from: "diag", to: "logs", dir: "h", manual: true },
      { id: "e-alert", from: "logs", to: "alert", dir: "h", label: "query", manual: true },
      { id: "e-ag", from: "alert", to: "ag", dir: "v", label: "fires", manual: true, labelDx: 26, labelDy: 4 },
      { id: "e-call", from: "ag", to: "oncall", dir: "v", label: "notifies", manual: true, labelDx: 34, labelDy: 4 }
    ]
  },

  steps: [
    {
      short: "“It's slow”", tag: "problem",
      title: "A customer says the shop is slow. Now what?",
      show: ["user", "web", "e-user"],
      flows: [{ edge: "e-user", kind: "request", dur: 1.4 }],
      metrics: { signal: "a complaint", where: "nowhere" },
      body: [
        "Without telemetry you can only guess: the database, the network, a recent deploy? Monitoring turns “it's slow” into “the image endpoint takes 4 seconds since 10:15”.",
        "Our workload already includes Application Insights and Log Analytics. Let's see what they record."
      ]
    },
    {
      short: "Collect", tag: "concept",
      title: "The app sends telemetry to Application Insights",
      add: ["insights", "e-tel"],
      focus: ["web", "insights", "e-tel"],
      flows: [{ edge: "e-user", kind: "request", dur: 1.4 }, { edge: "e-tel", kind: "deploy", dur: 1.3, delay: 0.5 }],
      metrics: { signal: "telemetry" },
      body: [
        "The app sends data through the Azure Monitor OpenTelemetry distro or the Application Insights SDK. It finds its destination from the <code>APPLICATIONINSIGHTS_CONNECTION_STRING</code> setting our Bicep file sets.",
        "Most of the data is collected automatically once the library is added."
      ]
    },
    {
      short: "Signals", tag: "concept",
      title: "Four kinds of telemetry",
      add: ["dep", "e-dep"],
      focus: ["web", "dep", "insights", "e-dep", "e-tel"],
      flows: [{ edge: "e-dep", kind: "request", dur: 1.3 }, { edge: "e-tel", kind: "deploy", dur: 1.3, delay: 0.5 }],
      metrics: { signal: "requests, dependencies, exceptions, traces" },
      body: [
        "<b>Requests</b>: each incoming call, with duration and result. <b>Dependencies</b>: each outgoing call to storage, a database or an API. <b>Exceptions</b>: errors with stack traces. <b>Traces</b>: your own log messages.",
        "Because they share an operation id, you can follow one slow request into the dependency that caused it."
      ]
    },
    {
      short: "Storage", tag: "concept",
      title: "Everything lands in Log Analytics",
      add: ["logs", "e-store"],
      focus: ["insights", "logs", "e-store"],
      flows: [{ edge: "e-store", kind: "deploy", dur: 1.3 }],
      metrics: { where: "Log Analytics workspace" },
      body: [
        "Our App Insights is <b>workspace-based</b>: its data is stored in the Log Analytics workspace, which we set to keep 30 days.",
        "One workspace can collect telemetry from many apps, so you can query across them."
      ]
    },
    {
      short: "Query", tag: "code",
      title: "Ask questions with KQL",
      focus: ["logs", "insights"],
      metrics: { signal: "query results" },
      body: [
        "Kusto Query Language (KQL) reads like a pipeline: take a table, filter, summarise, sort. Open <b>Application Insights → Logs</b> and try this.",
        "It lists the slowest and most failing operations of the last hour."
      ],
      code: { lang: "text", title: "KQL (Application Insights → Logs)", text: "requests\n| where timestamp > ago(1h)\n| summarize calls = count(),\n            avgMs = avg(duration),\n            failed = countif(success == false)\n    by name\n| order by failed desc, avgMs desc" }
    },
    {
      short: "Platform logs", tag: "concept",
      title: "Platform logs need diagnostic settings",
      add: ["diag", "e-diag"],
      focus: ["diag", "logs", "e-diag"],
      flows: [{ edge: "e-diag", kind: "deploy", dur: 1.3 }],
      metrics: { signal: "platform logs", where: "Log Analytics" },
      body: [
        "App Insights sees inside your code. Azure services also produce <b>platform logs</b> (HTTP logs, storage access logs, audit events) that are not collected by default.",
        "A <b>diagnostic setting</b> on each resource sends chosen log categories to the workspace. Add them in Bicep so every environment gets them."
      ]
    },
    {
      short: "Alerts", tag: "concept",
      title: "Alerts turn data into a notification",
      add: ["alert", "ag", "oncall", "e-alert", "e-ag", "e-call"],
      status: { alert: "fail" },
      focus: ["logs", "alert", "ag", "oncall", "e-alert", "e-ag", "e-call"],
      flows: [{ edge: "e-alert", kind: "deploy", dur: 1.2 }, { edge: "e-ag", kind: "error", dur: 1.2, delay: 0.5 }, { edge: "e-call", kind: "error", dur: 1.2, delay: 1 }],
      metrics: { signal: "alert fired" },
      body: [
        "An <b>alert rule</b> checks a metric or a log query on a schedule, for example “failed requests above 5% for 5 minutes”. When it fires it calls an <b>action group</b>.",
        "The action group decides who hears about it: email, SMS, a push notification, or a webhook to your chat or ticket system."
      ],
      key: "Alert on what customers feel (errors, slow responses), not on every CPU spike."
    },
    {
      short: "Costs", tag: "recap",
      title: "Useful, and affordable",
      resetStatus: true,
      focus: null,
      metrics: { signal: "—", where: "—" },
      body: [
        "Monitoring is billed mostly by data ingested and retained. Keep retention as short as you need, use <b>sampling</b> for very busy apps, and set a <b>daily cap</b> on the workspace as a safety net.",
        "Also try the <b>Application map</b> (a live diagram of your app and its dependencies) and an <b>availability test</b> that calls your URL from several regions."
      ]
    }
  ]
});
