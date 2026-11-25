/* Course map: every module and lesson in the plan.
   A lesson becomes clickable as soon as a file in /lessons registers it. */
window.AZL = window.AZL || {};

AZL.modules = [
  { id: "foundations", n: "01", title: "Azure Foundations", color: "#0078D4", lessons: [
    { id: "azure-hierarchy", title: "Where Things Live in Azure" },
    { id: "regions", title: "Regions & Resource Groups" },
    { id: "resource-manager", title: "How Resource Manager Works" }
  ]},
  { id: "architecture", n: "02", title: "Architecture", color: "#0E8A7E", lessons: [
    { id: "read-diagram", title: "Read an Architecture Diagram" },
    { id: "web-workload", title: "Anatomy of a Web Workload" },
    { id: "managed-identity", title: "Identity & Managed Identity" },
    { id: "monitoring", title: "Monitoring & Telemetry" }
  ]},
  { id: "iac", n: "03", title: "Infrastructure as Code", color: "#7048C8", lessons: [
    { id: "why-iac", title: "Why Infrastructure as Code" },
    { id: "bicep-basics", title: "Bicep Step by Step" },
    { id: "bicep-dependencies", title: "Dependencies & Outputs" },
    { id: "what-if", title: "Preview Changes with What-if" }
  ]},
  { id: "pipelines", n: "04", title: "Pipelines", color: "#C2570C", lessons: [
    { id: "yaml-basics", title: "YAML in 10 Minutes" },
    { id: "pipeline-run", title: "Watch a Pipeline Deploy" },
    { id: "jobs-needs", title: "Jobs, Needs & Stages" },
    { id: "three-layers", title: "The Three-Layer Pattern" },
    { id: "oidc", title: "Sign In to Azure with OIDC" }
  ]},
  { id: "platforms", n: "05", title: "Any CI/CD Platform", color: "#2E7D32", lessons: [
    { id: "github-actions", title: "GitHub Actions" },
    { id: "azure-devops", title: "Azure DevOps" },
    { id: "gitlab-ci", title: "GitLab CI" },
    { id: "three-dialects", title: "One Pipeline, Three Dialects" }
  ]},
  { id: "debug", n: "06", title: "Visualize & Debug", color: "#C62828", lessons: [
    { id: "three-pictures", title: "Three Kinds of Pictures" },
    { id: "read-graph", title: "Read a Pipeline Graph" },
    { id: "yaml-bugs", title: "Common YAML Bugs" },
    { id: "debug-logs", title: "Turn On Debug Logs" }
  ]},
  { id: "systems", n: "07", title: "Whole Systems", color: "#5B6B80", lessons: [
    { id: "ai-chat", title: "Azure AI Chat Architecture" },
    { id: "environments", title: "Dev, Test & Prod" }
  ]}
];

AZL.lessons = {};
AZL.registerLesson = function (lesson) { AZL.lessons[lesson.id] = lesson; };

/* Flat list of lessons in course order, with module info attached. */
AZL.flatLessons = function () {
  var out = [];
  AZL.modules.forEach(function (m) {
    m.lessons.forEach(function (l, i) {
      out.push({ id: l.id, title: l.title, module: m, index: i,
                 ready: !!AZL.lessons[l.id] });
    });
  });
  return out;
};
