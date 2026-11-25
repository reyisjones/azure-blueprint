AZL.registerLesson({
  id: "ai-chat",
  title: "Azure AI Chat Architecture",
  subtitle: "A chat app on your own data, built from parts you already know: App Service, Microsoft Foundry, a model, grounding data, identity and monitoring.",
  minutes: 11,
  level: "Intermediate",

  metrics: [
    { id: "part", label: "Part", icon: "layers" },
    { id: "risk", label: "Watch out for", icon: "flag" }
  ],
  legend: [{ kind: "request", label: "chat request" }, { kind: "response", label: "answer" }, { kind: "deploy", label: "identity / telemetry" }],

  learn: [
    { text: "What each part of the chat architecture does", step: 4 },
    { text: "Why grounding data makes answers useful", step: 5 },
    { text: "How identity removes API keys", step: 6 },
    { text: "What to monitor in an AI app", step: 7 },
    { text: "How the pipeline deploys it all", step: 8 }
  ],

  scene: {
    w: 960, h: 600,
    groups: [
      { id: "rg", x: 196, y: 24, w: 748, h: 552, label: "Resource group", sub: "rg-aichat-dev", icon: "folder", tone: "gray" }
    ],
    nodes: [
      { id: "user", x: 16, y: 260, w: 160, label: "User", sub: "browser", icon: "user", tone: "gray" },
      { id: "app", x: 216, y: 260, w: 230, label: "App Service", sub: "chat UI + API", icon: "app", tone: "blue" },
      { id: "foundry", x: 486, y: 260, w: 220, label: "Microsoft Foundry", sub: "project + agent", icon: "hub", tone: "purple" },
      { id: "model", x: 742, y: 150, w: 190, label: "Model deployment", sub: "Azure OpenAI", icon: "sparkle", tone: "purple" },
      { id: "ground", x: 742, y: 370, w: 190, label: "Grounding data", sub: "optional knowledge", icon: "storage", tone: "teal" },
      { id: "entra", x: 486, y: 70, w: 220, label: "Microsoft Entra ID", sub: "managed identity", icon: "badge", tone: "orange" },
      { id: "insights", x: 486, y: 460, w: 220, label: "Application Insights", sub: "traces + failures", icon: "chart", tone: "purple" }
    ],
    edges: [
      { id: "e-user", from: "user", to: "app", dir: "h", manual: true },
      { id: "e-agent", from: "app", to: "foundry", dir: "h", manual: true },
      { id: "e-model", from: "foundry", to: "model", dir: "h", label: "inference", manual: true },
      { id: "e-ground", from: "foundry", to: "ground", dir: "h", label: "retrieve", manual: true },
      { id: "e-id", from: "app", to: "entra", dashed: true, label: "token", manual: true },
      { id: "e-tel", from: "app", to: "insights", dashed: true, label: "telemetry", manual: true }
    ]
  },

  steps: [
    {
      short: "The goal", tag: "problem",
      title: "A chat assistant that answers from your own data",
      show: ["user"],
      metrics: { part: "—", risk: "—" },
      body: [
        "A company wants an assistant that answers employees' questions from its own documents, safely and with costs under control.",
        "This is the architecture from the guide <i>Azure AI Chat Visual YAML Pipelines</i>, a simplified teaching version of Microsoft's basic Foundry chat reference architecture. Every part maps to something you've already learned."
      ]
    },
    {
      short: "App Service", tag: "concept",
      title: "App Service hosts the chat UI and API",
      add: ["rg", "app", "e-user"],
      focus: ["user", "app", "e-user"],
      flows: [{ edge: "e-user", kind: "request", dur: 1.4 }],
      metrics: { part: "App Service", risk: "public entry point" },
      body: [
        "The user talks to a web app: the same App Service and plan as our web workload. It serves the chat page and an API that forwards questions.",
        "It is the only public entry point, so authentication and rate limits belong here."
      ]
    },
    {
      short: "Foundry", tag: "concept",
      title: "Microsoft Foundry runs the agent",
      add: ["foundry", "e-agent"],
      focus: ["app", "foundry", "e-agent"],
      flows: [{ edge: "e-agent", kind: "request", dur: 1.4 }],
      metrics: { part: "Foundry project + agent" },
      body: [
        "A <b>Foundry project</b> groups the AI pieces. An <b>agent</b> holds the instructions (“you answer HR questions using these sources”), the tools it may use, and which model to call.",
        "The app sends the conversation to the agent instead of calling a model directly."
      ]
    },
    {
      short: "Model", tag: "concept",
      title: "A model deployment generates the answer",
      add: ["model", "e-model"],
      focus: ["foundry", "model", "e-model"],
      flows: [{ edge: "e-model", kind: "request", dur: 1.3 }, { edge: "e-model", kind: "response", dur: 1.3, reverse: true, delay: 0.7 }],
      metrics: { part: "model deployment", risk: "region + quota" },
      body: [
        "The agent calls a <b>model deployment</b>, an Azure OpenAI model deployed in your resource with a name and a capacity.",
        "Which models you can deploy depends on the <b>region</b> and your subscription's <b>quota</b>. Check both before choosing a region, as the regions lesson explained."
      ]
    },
    {
      short: "Grounding", tag: "concept",
      title: "Grounding data keeps answers on topic",
      add: ["ground", "e-ground"],
      focus: ["foundry", "ground", "model", "e-ground", "e-model"],
      flows: [{ edge: "e-ground", kind: "request", dur: 1.3 }, { edge: "e-ground", kind: "response", dur: 1.3, reverse: true, delay: 0.6 }, { edge: "e-model", kind: "request", dur: 1.3, delay: 1.2 }],
      metrics: { part: "grounding data", risk: "who may see which document" },
      body: [
        "Before calling the model, the agent <b>retrieves</b> relevant passages from a knowledge source, such as an index of company documents, and sends them with the question. This is called grounding, or retrieval-augmented generation.",
        "The model then answers from those passages instead of only from what it learned in training."
      ]
    },
    {
      short: "Identity", tag: "concept",
      title: "Managed identity instead of API keys",
      add: ["entra", "e-id"],
      focus: ["app", "entra", "foundry", "e-id"],
      flows: [{ edge: "e-id", kind: "deploy", dur: 1.3 }],
      metrics: { part: "Entra ID", risk: "keys in settings" },
      body: [
        "The app reaches Foundry with its <b>managed identity</b> and a role on the project, exactly as it reached storage in the identity lesson. No API key is stored.",
        "Give the identity only the roles it needs on the AI resources, at the narrowest scope."
      ]
    },
    {
      short: "Monitoring", tag: "concept",
      title: "Monitor latency, failures and token use",
      add: ["insights", "e-tel"],
      focus: ["app", "insights", "e-tel"],
      flows: [{ edge: "e-tel", kind: "deploy", dur: 1.3 }],
      metrics: { part: "Application Insights", risk: "cost per request" },
      body: [
        "Application Insights records each chat request, its duration and its failures. AI calls are slower and more variable than a database query, so alert on response time and errors.",
        "Also watch <b>token usage</b>: it drives cost, and quota limits show up as throttling errors."
      ]
    },
    {
      short: "Deploy it", tag: "recap",
      title: "Deploying it: the same three layers",
      focus: null,
      metrics: { part: "whole system", risk: "—" },
      body: [
        "The infrastructure goes in Bicep, the steps in a script, the order in the pipeline. The guide's pipeline has eight jobs: validation and build run in parallel, then provisioning behind an approval, the app deployment, and two checks in parallel.",
        "<a href=\"#/read-graph/1\">Read that pipeline's graph</a> or <a href=\"#/playground/fanout\">open it in the Playground</a> and simulate a failure."
      ]
    }
  ]
});
