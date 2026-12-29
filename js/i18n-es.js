/* Spanish: interface strings, course titles, practice exercises and cheatsheets.
   Lesson text lives in lessons-es/<lesson>.js. Keys are the English source text. */
window.AZL = window.AZL || {};
AZL.es = AZL.es || { ui: {}, modules: {}, titles: {}, lessons: {}, practice: {}, cheatsheets: {}, templates: {} };

AZL.es.ui = {
  // shell
  "Skip to content": "Saltar al contenido",
  "Contents": "Contenido",
  "Open contents": "Abrir el contenido",
  "Close contents": "Cerrar el contenido",
  "Sections": "Secciones",
  "Course": "Curso",
  "Course overview": "Inicio del curso",
  "Azure Blueprint, course overview": "Azure Blueprint, inicio del curso",
  "You are here": "Estás aquí",
  "Search": "Buscar",
  "Search the course (Ctrl K)": "Buscar en el curso (Ctrl K)",
  "Search lessons, steps and examples": "Busca lecciones, pasos y ejemplos",
  "Search lessons, steps, examples…": "Busca lecciones, pasos, ejemplos…",
  "<kbd>↑</kbd> <kbd>↓</kbd> move · <kbd>Enter</kbd> open · <kbd>Esc</kbd> close": "<kbd>↑</kbd> <kbd>↓</kbd> moverse · <kbd>Enter</kbd> abrir · <kbd>Esc</kbd> cerrar",
  "Switch theme": "Cambiar el tema",
  "Nothing matches.": "No hay resultados.",
  "coming soon": "próximamente",
  "That lesson is coming soon.": "Esa lección llega pronto.",
  "Tools": "Herramientas",
  "Cheatsheet": "Hoja de referencia",
  "Playground example": "Ejemplo del Playground",
  "Playground: see your pipeline as a graph": "Playground: mira tu pipeline como un grafo",
  "Practice: fix broken pipelines": "Práctica: arregla pipelines rotos",
  "{name} · step {n}": "{name} · paso {n}",
  "An interactive course: Azure architecture, Infrastructure as Code with Bicep, and YAML CI/CD pipelines, explained with step-through animated diagrams.": "Un curso interactivo: arquitectura de Azure, Infraestructura como Código con Bicep y pipelines CI/CD en YAML, explicados con diagramas animados paso a paso.",

  // drawer + home
  "Playground": "Playground",
  "Practice": "Práctica",
  "Cheatsheets": "Hojas de referencia",
  "Planned": "Planificada",
  "Your progress": "Tu progreso",
  "{n} / {m} lessons": "{n} / {m} lecciones",
  "{n} of {m} done": "{n} de {m} completadas",
  "Learn Azure architecture & pipelines": "Aprende arquitectura de Azure y pipelines",
  "Learn Azure architecture by watching it build.": "Aprende arquitectura de Azure viéndola construirse.",
  "Step through drawings that build themselves: how Azure is organized, how a real web workload fits together, how Bicep and YAML pipelines deploy it on any CI/CD platform, and how to debug those pipelines from a picture.": "Avanza por dibujos que se construyen solos: cómo se organiza Azure, cómo encajan las piezas de una aplicación web real, cómo Bicep y los pipelines en YAML la despliegan en cualquier plataforma CI/CD y cómo depurar esos pipelines a partir de una imagen.",
  "Continue:": "Continuar:",
  "Start with lesson 1": "Empieza por la lección 1",
  "Watch a pipeline deploy": "Mira un pipeline desplegar",
  "Open the Playground": "Abrir el Playground",
  "The workload you will build: a web app, its plan, storage and monitoring, deployed from Git.": "La carga de trabajo que vas a construir: una aplicación web, su plan, almacenamiento y monitoreo, desplegados desde Git.",
  "Modules": "Módulos",
  "Lessons": "Lecciones",
  "{n} exercises": "{n} ejercicios",
  "{n} done": "{n} completadas",
  "Platforms": "Plataformas",
  "Done": "Completada",
  "{n} min": "{n} min",
  "How the course works": "Cómo funciona el curso",
  "The drawing": "El dibujo",
  "Each step adds or highlights parts of the diagram. Moving dots show requests, data and deployments; jobs turn green, red or grey as a pipeline runs.": "Cada paso añade o resalta partes del diagrama. Los puntos en movimiento muestran solicitudes, datos y despliegues; los jobs se ponen verdes, rojos o grises mientras corre un pipeline.",
  "The notes": "Las notas",
  "One idea per step, with the key takeaway and, where it helps, the real Bicep, YAML or CLI code.": "Una idea por paso, con lo más importante y, cuando ayuda, el código real de Bicep, YAML o la CLI.",
  "The controls": "Los controles",
  "<kbd>←</kbd> <kbd>→</kbd> step, <kbd>R</kbd> replay, <kbd>Space</kbd> pause, <kbd>Ctrl K</kbd> search. Progress is saved in this browser.": "<kbd>←</kbd> <kbd>→</kbd> paso, <kbd>R</kbd> repetir, <kbd>Espacio</kbd> pausar, <kbd>Ctrl K</kbd> buscar. El progreso se guarda en este navegador.",
  "The Playground": "El Playground",
  "Paste any GitHub Actions, Azure DevOps or GitLab CI file to see its job graph, find mistakes and simulate a run.": "Pega cualquier archivo de GitHub Actions, Azure DevOps o GitLab CI para ver su grafo de jobs, encontrar errores y simular una ejecución.",
  "Open it": "Ábrelo",
  "{n} broken pipelines to fix. Each goal turns green as your graph comes to match the target.": "{n} pipelines rotos para arreglar. Cada objetivo se pone verde cuando tu grafo se parece al objetivo.",
  "Start practising": "Empieza a practicar",
  "Plain HTML, CSS and JavaScript. Step-through format inspired by Designed to Scale. Fonts: IBM Plex Sans and JetBrains Mono (SIL Open Font License).": "HTML, CSS y JavaScript sin frameworks. Formato paso a paso inspirado en Designed to Scale. Fuentes: IBM Plex Sans y JetBrains Mono (SIL Open Font License).",

  // lesson
  "Module": "Módulo",
  "Lesson": "Lección",
  "Time": "Tiempo",
  "Level": "Nivel",
  "Sheet": "Hoja",
  "Beginner": "Principiante",
  "Intermediate": "Intermedio",
  "Advanced": "Avanzado",
  "{n} of {m}": "{n} de {m}",
  "{name} diagram": "Diagrama: {name}",
  "Legend": "Leyenda",
  "Swipe the drawing sideways to see all of it.": "Desliza el dibujo hacia los lados para verlo completo.",
  "Replay this step (R)": "Repetir este paso (R)",
  "Replay this step": "Repetir este paso",
  "Pause (Space)": "Pausar (Espacio)",
  "Pause animation": "Pausar la animación",
  "Resume animation": "Reanudar la animación",
  "Fit the drawing to the screen": "Ajustar el dibujo a la pantalla",
  "Zoom in on the drawing": "Ampliar el dibujo",
  "Steps in this lesson": "Pasos de esta lección",
  "Steps": "Pasos",
  "Notes": "Notas",
  "You’ll learn": "Aprenderás",
  "Step {n}: {name}": "Paso {n}: {name}",
  "Step {n} of {m}": "Paso {n} de {m}",
  "Key idea": "Idea clave",
  "Back": "Atrás",
  "Next:": "Siguiente:",
  "Next lesson:": "Siguiente lección:",
  "Back to course": "Volver al curso",
  "<kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause": "<kbd>←</kbd> <kbd>→</kbd> paso · <kbd>R</kbd> repetir · <kbd>Espacio</kbd> pausar",
  "covered": "visto",
  "Problem": "Problema",
  "Concept": "Concepto",
  "Code": "Código",
  "Try it": "Pruébalo",
  "Recap": "Repaso",
  "Trigger": "Disparador",
  "Debug": "Depurar",
  "Running": "En curso",

  // playground
  "Troubleshooting · Successful deployment, failed run": "Diagnóstico · Despliegue correcto, ejecución fallida",
  "Under <b>Make a job fail</b>, choose <code>SmokeTest</code>. Select <b>Run</b>, then <b>Approve</b> when prompted. Compare the two final jobs in the run log. What would the deployment history for <code>dev</code> show?": "En <b>Hacer fallar un job</b>, elige <code>SmokeTest</code>. Pulsa <b>Ejecutar</b> y después <b>Aprobar</b> cuando se te pida. Compara los dos últimos jobs del registro. ¿Qué mostraría el historial de despliegues de <code>dev</code>?",
  "Check your answer": "Comprueba tu respuesta",
  "Only <code>DeployInfra</code> targets <code>dev</code>. It passed, so the deployment can show success. The separate <code>SmokeTest</code> job failed, so the run failed with 3 of 4 jobs passed.": "Solo <code>DeployInfra</code> apunta a <code>dev</code>. Como ese job terminó correctamente, el despliegue puede aparecer como exitoso. El job independiente <code>SmokeTest</code> falló, así que la ejecución falló con 3 de 4 jobs correctos.",
  "In Azure DevOps, open <b>Environments → dev → Deployments</b>. Follow the matching run to <b>Smoke → SmokeTest → Check the website answers</b>. Check whether the script retrieved the URL and what error the request returned. The simulator only models job outcomes.": "En Azure DevOps, abre <b>Environments → dev → Deployments</b>. Abre la ejecución correspondiente y ve a <b>Smoke → SmokeTest → Check the website answers</b>. Comprueba si el script obtuvo la URL y qué error devolvió la solicitud. El simulador solo representa los resultados de los jobs.",
  "See your pipeline as a graph. Paste a GitHub Actions, Azure DevOps or GitLab CI file: the graph redraws as you type, mistakes are marked in red, and <b>Run</b> simulates the whole pipeline.": "Mira tu pipeline como un grafo. Pega un archivo de GitHub Actions, Azure DevOps o GitLab CI: el grafo se redibuja mientras escribes, los errores se marcan en rojo y <b>Ejecutar</b> simula todo el pipeline.",
  "Load an example": "Cargar un ejemplo",
  "Choose…": "Elige…",
  "Samples": "Ejemplos",
  "Find the bug": "Encuentra el error",
  "Pipeline YAML": "YAML del pipeline",
  "Problems": "Problemas",
  "Job graph": "Grafo de jobs",
  "Make a job fail": "Hacer fallar un job",
  "none": "ninguno",
  "Reset": "Reiniciar",
  "Run": "Ejecutar",
  "Pipeline job graph": "Grafo de jobs del pipeline",
  "running": "en curso",
  "passed": "correcto",
  "failed": "falló",
  "waiting / skipped": "en espera / omitido",
  "approval needed": "requiere aprobación",
  "Ready": "Listo",
  "{job} is waiting for approval.": "{job} está esperando aprobación.",
  "Reject": "Rechazar",
  "Approve": "Aprobar",
  "Run log": "Registro de la ejecución",
  "Conditions such as <code>if:</code> are treated as true.": "Las condiciones como <code>if:</code> se toman como verdaderas.",
  "Press Run to simulate the pipeline.": "Pulsa Ejecutar para simular el pipeline.",
  "{n} error": "{n} error",
  "{n} errors": "{n} errores",
  "{n} warning": "{n} advertencia",
  "{n} warnings": "{n} advertencias",
  "no problems": "sin problemas",
  "The graph matches the file. Try a “Find the bug” example.": "El grafo coincide con el archivo. Prueba un ejemplo de “Encuentra el error”.",
  "Fix the problems on the left to see the graph.": "Corrige los problemas de la izquierda para ver el grafo.",
  "Paste a pipeline or load an example.": "Pega un pipeline o carga un ejemplo.",
  "Nothing to run yet.": "Todavía no hay nada que ejecutar.",
  "Run started on {platform} with {n} jobs.": "Ejecución iniciada en {platform} con {n} jobs.",
  "{job} failed. Check this job's log first.": "{job} falló. Revisa primero el registro de este job.",
  "{job} passed.": "{job} terminó bien.",
  "{job} skipped: it needs “{need}”, which doesn't exist.": "{job} se omitió: necesita “{need}”, que no existe.",
  "{job} skipped because {need} did not pass.": "{job} se omitió porque {need} no terminó bien.",
  "{job} is waiting for approval ({gate}).": "{job} está esperando aprobación ({gate}).",
  "{job} started after {needs}.": "{job} empezó después de {needs}.",
  "{job} started.": "{job} empezó.",
  "Waiting for approval · {n}/{m} passed": "Esperando aprobación · {n}/{m} correctos",
  "Running · {n}/{m} passed": "En curso · {n}/{m} correctos",
  "{job} never started: its jobs wait for each other (cycle) or were never approved.": "{job} nunca empezó: sus jobs se esperan entre sí (ciclo) o nunca se aprobaron.",
  "Failed · {n}/{m} passed": "Falló · {n}/{m} correctos",
  "Run failed. Start debugging at {job}, the first red job.": "La ejecución falló. Empieza a depurar por {job}, el primer job en rojo.",
  "Run stopped: some jobs could never start.": "La ejecución se detuvo: algunos jobs nunca pudieron empezar.",
  "Finished with skipped jobs": "Terminó con jobs omitidos",
  "Run finished, but some jobs were skipped.": "La ejecución terminó, pero algunos jobs se omitieron.",
  "Succeeded · {n}/{m} passed": "Correcta · {n}/{m} correctos",
  "Run succeeded. Every job passed.": "La ejecución fue correcta. Todos los jobs terminaron bien.",
  "{job} approved by a reviewer.": "{job} fue aprobado por un revisor.",
  "{job} was rejected, so it fails.": "{job} fue rechazado, así que falla.",
  "Look at the graph and the Problems list to find the bug.": "Mira el grafo y la lista de Problemas para encontrar el error.",
  "GitHub Actions · Azure infra (4 jobs)": "GitHub Actions · infra en Azure (4 jobs)",
  "Azure DevOps · Azure infra (4 stages)": "Azure DevOps · infra en Azure (4 stages)",
  "GitLab CI · Azure infra (4 stages)": "GitLab CI · infra en Azure (4 stages)",
  "GitHub Actions · AI Chat fan-out / fan-in (8 jobs)": "GitHub Actions · AI Chat en abanico (8 jobs)",
  "Bug: deploy starts too early": "Error: el despliegue empieza demasiado pronto",
  "Bug: smoke test never runs": "Error: la prueba de humo nunca corre",
  "Bug: the run never starts": "Error: la ejecución nunca empieza",
  "Bug: GitLab rejects the file": "Error: GitLab rechaza el archivo",

  // parser messages
  "Job “{job}” has no runs-on, so GitHub doesn't know which machine to use.": "El job “{job}” no tiene runs-on, así que GitHub no sabe qué máquina usar.",
  "No “on:” trigger. The workflow will never start.": "No hay disparador “on:”. El workflow nunca va a empezar.",
  "Stage “{stage}” has no jobs.": "El stage “{stage}” no tiene jobs.",
  "Stage “{stage}” depends on “{dep}”, but no stage has that name.": "El stage “{stage}” depende de “{dep}”, pero ningún stage se llama así.",
  "Job “{job}” depends on “{dep}”, which is not a job in the same stage.": "El job “{job}” depende de “{dep}”, que no es un job del mismo stage.",
  "Job “{job}” uses stage “{stage}”, which is not listed in stages:.": "El job “{job}” usa el stage “{stage}”, que no aparece en stages:.",
  "Job “{job}” extends “{dep}”, which does not exist.": "El job “{job}” extiende “{dep}”, que no existe.",
  "Job “{job}” has no script:.": "El job “{job}” no tiene script:.",
  "Tab character. YAML indentation must use spaces only.": "Carácter de tabulación. La sangría en YAML solo admite espacios.",
  "YAML can't be read: {reason}.": "No se puede leer el YAML: {reason}.",
  "This doesn't look like a GitHub Actions, Azure DevOps or GitLab CI pipeline.": "Esto no parece un pipeline de GitHub Actions, Azure DevOps ni GitLab CI.",
  "Job “{job}” needs “{dep}”, but no job has that id.": "El job “{job}” necesita “{dep}”, pero ningún job tiene ese id.",
  "Use the job id “{id}”, not its display name.": "Usa el id del job, “{id}”, no su nombre visible.",
  "Job “{job}” needs itself.": "El job “{job}” se necesita a sí mismo.",
  "Cycle: {path}. These jobs wait for each other forever.": "Ciclo: {path}. Estos jobs se esperan entre sí para siempre.",
  "“{job}” has nothing before it, so it starts as soon as the run begins. Is a needs/dependsOn missing?": "“{job}” no tiene nada antes, así que empieza en cuanto arranca la ejecución. ¿Falta un needs/dependsOn?",
  "no such job": "no existe",
  "stage {n}": "stage {n}",

  // practice
  "Ten broken pipelines. Each one comes with a target graph and a list of goals: edit the YAML until the goals turn green. The checks run in your browser as you type.": "Diez pipelines rotos. Cada uno trae un grafo objetivo y una lista de metas: edita el YAML hasta que todas se pongan en verde. Las comprobaciones corren en tu navegador mientras escribes.",
  "Start exercise 1": "Empieza el ejercicio 1",
  "Exercises": "Ejercicios",
  "Solved": "Resuelto",
  "Not solved": "Sin resolver",
  "Skills": "Habilidades",
  "needs, stages, cycles, approvals, YAML syntax": "needs, stages, ciclos, aprobaciones, sintaxis YAML",
  "Want a free-form editor instead? The <a href=\"#/playground\">Playground</a> draws any pipeline and simulates a run.": "¿Prefieres un editor libre? El <a href=\"#/playground\">Playground</a> dibuja cualquier pipeline y simula una ejecución.",
  "Platform": "Plataforma",
  "Goals": "Metas",
  "Start over": "Empezar de nuevo",
  "Pipeline YAML to fix": "YAML del pipeline que hay que arreglar",
  "Your graph": "Tu grafo",
  "Job graph of your YAML": "Grafo de jobs de tu YAML",
  "Target": "Objetivo",
  "Job graph you are aiming for": "Grafo de jobs que buscas",
  "Hint": "Pista",
  "Show solution": "Ver la solución",
  "All exercises": "Todos los ejercicios",
  "Solution": "Solución",
  "The parser found nothing wrong. Check the goals.": "El analizador no encontró nada mal. Revisa las metas.",
  "met": "cumplida",
  "not met yet": "aún sin cumplir",
  "All met": "Todas cumplidas",
  "{n} of {m} met": "{n} de {m} cumplidas",
  "No graph yet: the file can't be read. Fix the first problem on the left.": "Aún no hay grafo: el archivo no se puede leer. Corrige el primer problema de la izquierda.",
  "<b>Solved.</b> Your graph matches the target and every goal is met.": "<b>Resuelto.</b> Tu grafo coincide con el objetivo y se cumplen todas las metas.",
  "That was the last exercise.": "Ese era el último ejercicio.",
  "Exercise solved. {n} of {m} done.": "Ejercicio resuelto. Llevas {n} de {m}.",

  // cheatsheets
  "Short reference pages for what the lessons teach. Print one, or keep it open next to your pipeline.": "Páginas breves de referencia sobre lo que enseñan las lecciones. Imprime una o tenla abierta junto a tu pipeline.",
  "Print this sheet": "Imprimir esta hoja",
  "Copy": "Copiar",
  "Copied": "Copiado",
  "Copy: {name}": "Copiar: {name}",
  "Copying isn't allowed here. Select the code and copy it instead.": "Aquí no se permite copiar automáticamente. Selecciona el código y cópialo a mano.",

  // legal
  "Legal & privacy": "Aviso legal y privacidad",
  "Legal, licences and privacy": "Aviso legal, licencias y privacidad",
  "Open source, public domain (CC0 1.0): no ownership claimed. Not affiliated with or endorsed by Microsoft, GitHub or GitLab.": "Código abierto y de dominio público (CC0 1.0): no se reclama propiedad. Sin afiliación ni respaldo de Microsoft, GitHub o GitLab.",
  "Everything runs in your browser and nothing is uploaded, but the text is saved on this device. Don't paste real secrets.": "Todo corre en tu navegador y no se sube nada, pero el texto se guarda en este dispositivo. No pegues secretos reales."
};

AZL.es.modules = { "01": "Fundamentos de Azure", "02": "Arquitectura", "03": "Infraestructura como Código", "04": "Pipelines",
                   "05": "Cualquier plataforma CI/CD", "06": "Visualizar y depurar", "07": "Sistemas completos" };

AZL.es.titles = {
  "azure-hierarchy": "Dónde vive cada cosa en Azure", "regions": "Regiones y grupos de recursos", "resource-manager": "Cómo funciona Resource Manager",
  "read-diagram": "Leer un diagrama de arquitectura", "web-workload": "Anatomía de una aplicación web", "managed-identity": "Identidad e identidad administrada",
  "monitoring": "Monitoreo y telemetría", "why-iac": "Por qué Infraestructura como Código", "bicep-basics": "Bicep paso a paso",
  "bicep-dependencies": "Dependencias y salidas", "what-if": "Previsualizar cambios con What-if", "yaml-basics": "YAML en 10 minutos",
  "pipeline-run": "Mira un pipeline desplegar", "jobs-needs": "Jobs, needs y stages", "three-layers": "El patrón de tres capas",
  "oidc": "Iniciar sesión en Azure con OIDC", "github-actions": "GitHub Actions", "azure-devops": "Azure DevOps", "gitlab-ci": "GitLab CI",
  "three-dialects": "Un pipeline, tres dialectos", "three-pictures": "Tres tipos de imágenes", "read-graph": "Leer el grafo de un pipeline",
  "yaml-bugs": "Errores comunes en YAML", "debug-logs": "Activar los registros de depuración", "ai-chat": "Arquitectura de un chat con IA en Azure",
  "environments": "Dev, Test y Prod"
};

AZL.es.practice = {
  "gh-wait": { title: "Haz que deploy espere",
    task: "<code>deploy</code> empieza al mismo tiempo que <code>build</code>, así que puede publicar código que nunca se probó. Haz que espere a <code>test</code>.",
    goals: ["<code>deploy</code> corre después de <code>test</code>", "<code>test</code> sigue corriendo después de <code>build</code>", "Sin errores ni advertencias"],
    hint: "Añade <code>needs: test</code> al job <code>deploy</code>, con la misma sangría que <code>runs-on</code>." },
  "gh-name": { title: "Usa el id del job",
    task: "El grafo muestra un job fantasma en rojo. <code>test</code> apunta al nombre visible del job en lugar de a su id, así que GitHub no lo encuentra.",
    goals: ["Sin errores", "<code>test</code> corre después de <code>build</code>", "<code>deploy</code> corre después de <code>test</code>"],
    hint: "<code>needs</code> usa la clave que está bajo <code>jobs:</code> (aquí <code>build</code>), no el <code>name:</code> que se ve en GitHub." },
  "gh-cycle": { title: "Rompe el ciclo",
    task: "Alguien añadió un <code>needs</code> a <code>build</code>. Ahora tres jobs se esperan entre sí y la ejecución nunca empieza. Quita el ciclo.",
    goals: ["Sin ciclo y sin errores", "<code>deploy</code> sigue corriendo después de <code>build</code>", "Conserva los 3 jobs"],
    hint: "El primer job de un pipeline no debería tener <code>needs</code>. Borra la línea de <code>build</code> que apunta a <code>deploy</code>." },
  "gh-indent": { title: "Corrige la sangría",
    task: "El archivo no se puede leer, así que no hay grafo. Una línea tiene una cantidad equivocada de espacios.",
    goals: ["El YAML se puede leer", "El grafo muestra 3 jobs", "<code>deploy</code> corre después de <code>test</code>"],
    hint: "Los nombres de los jobs van exactamente 2 espacios por debajo de <code>jobs:</code>. Haz clic en el error de Problemas para saltar a la línea." },
  "gh-parallel": { title: "Corre las comprobaciones en paralelo",
    task: "<code>lint</code> y <code>test</code> no dependen uno del otro, pero corren uno detrás del otro. Haz que ambos empiecen justo después de <code>build</code> y que <code>deploy</code> espere a los dos.",
    goals: ["<code>lint</code> y <code>test</code> corren en paralelo", "<code>deploy</code> espera a <code>lint</code>", "<code>deploy</code> espera a <code>test</code>", "Sin errores ni advertencias"],
    hint: "Las dos comprobaciones solo necesitan <code>build</code>. <code>needs</code> puede ser una lista: <code>needs: [lint, test]</code>." },
  "gh-gate": { title: "Añade una aprobación antes de prod",
    task: "Cada push va directo a producción. Haz que <code>deploy-prod</code> se detenga hasta que un revisor lo apruebe.",
    goals: ["<code>deploy-prod</code> espera una aprobación", "<code>deploy-prod</code> corre después de <code>deploy-dev</code>", "Sin errores ni advertencias"],
    hint: "En GitHub Actions la aprobación viene de un environment: añade <code>environment: production</code> al job. Los revisores se configuran en ese environment, en los ajustes del repositorio." },
  "ado-order": { title: "Corrige el orden de los stages",
    task: "En este pipeline de Azure DevOps el stage <b>Prod</b> depende de <b>Build</b>, así que corre al lado de <b>Test</b> en lugar de después.",
    goals: ["El job <code>deploy</code> corre después de <code>test</code>", "<code>deploy</code> sigue corriendo después de <code>build</code>", "Sin errores ni advertencias"],
    hint: "Cambia <code>dependsOn: Build</code> por <code>dependsOn: Test</code> en el stage Prod, o borra la línea: por defecto un stage depende del que tiene arriba." },
  "ado-env": { title: "Convierte un job en un deployment job",
    task: "En Azure DevOps las aprobaciones viven en un <b>environment</b>, y solo un job de tipo <code>deployment</code> puede apuntar a uno. Convierte el job de Prod para que espere una aprobación.",
    goals: ["<code>deploy</code> apunta a un environment (aprobación)", "<code>deploy</code> corre después de <code>test</code>", "Sin errores ni advertencias"],
    hint: "Cambia <code>- job: deploy</code> por <code>- deployment: deploy</code>, añade <code>environment: prod</code> y mueve los steps bajo <code>strategy: runOnce: deploy:</code>." },
  "gl-stage": { title: "Declara el stage que falta",
    task: "GitLab rechaza este archivo: el job <code>smoke</code> usa un stage que no está en la lista <code>stages:</code>.",
    goals: ["Sin errores ni advertencias", "<code>smoke</code> corre después de <code>deploy</code>"],
    hint: "Añade <code>verify</code> al final de la lista <code>stages:</code>. El orden de esa lista es el orden en que corren los stages." },
  "gl-needs": { title: "Empieza las pruebas antes con needs",
    task: "Por defecto un job de GitLab espera a <i>todos</i> los jobs del stage anterior, así que <code>test-api</code> espera al lento <code>build-web</code>. Haz que cada prueba empiece en cuanto termine su propio build.",
    goals: ["<code>test-api</code> solo espera a <code>build-api</code>", "<code>test-web</code> solo espera a <code>build-web</code>", "<code>deploy</code> sigue esperando a las dos pruebas", "Sin errores ni advertencias"],
    hint: "Añade <code>needs: [build-api]</code> a <code>test-api</code> y <code>needs: [build-web]</code> a <code>test-web</code>. No toques <code>deploy</code>: sin <code>needs</code> espera a todo el stage de pruebas." }
};

AZL.es.cheatsheets = {
  yaml: { title: "Lo esencial de YAML",
    intro: "Todo archivo de pipeline es YAML. Tres formas cubren casi todo: mapas, listas y textos.",
    blocks: [
      { code: "Mapas, listas y formas en línea", text:
`# un mapa: clave, dos puntos, espacio, valor
name: ci
retries: 3
enabled: true

# una lista: un "- " por elemento
branches:
  - main
  - release/*

# lo mismo en una sola línea
needs: [lint, test]
env: { REGION: westeurope }

# una lista de mapas (steps, jobs de Azure DevOps)
steps:
  - name: Checkout
    uses: actions/checkout@v4
  - run: echo "hello"` },
      { code: "Textos de varias líneas", text:
`run: |           # | conserva los saltos de línea: úsalo para scripts
  az group create -n rg-demo-dev -l westeurope
  az deployment group create -g rg-demo-dev -f infra/main.bicep

description: >   # > une las líneas en una sola
  Este texto se convierte
  en una sola línea.` },
      { h: "Errores comunes", table: { cols: ["Error", "Qué pasa", "Solución"], rows: [
        ["Un carácter de tabulación", "El archivo no se puede leer.", "Usa solo espacios para la sangría, 2 por nivel."],
        ["Sangría desigual", "Una clave queda bajo el padre equivocado, o el archivo no se puede leer.", "Alinea exactamente las claves que van juntas."],
        ["<code>key:value</code> sin espacio", "Se lee como un solo texto, no como una clave.", "Escribe <code>key: value</code>."],
        ["<code>version: 1.10</code>", "Se convierte en el número 1.1.", "Ponlo entre comillas: <code>\"1.10\"</code>."],
        ["Un valor que empieza por <code>*</code>, <code>&amp;</code>, <code>@</code> o <code>{</code>", "Se lee como sintaxis de YAML, a menudo con error.", "Ponlo entre comillas: <code>\"*.bicep\"</code>."],
        ["<code>run: echo time: now</code>", "Dos puntos y espacio dentro de un valor rompen la línea.", "Pon el valor entre comillas o usa <code>|</code>."],
        ["<code>no</code>, <code>off</code>, <code>yes</code> como valores", "Algunas herramientas los leen como verdadero/falso.", "Ponlos entre comillas cuando quieras la palabra."]
      ] } }
    ] },
  dialects: { title: "Dialectos de pipeline",
    intro: "Las mismas ideas, escritas de tres maneras. Lee una fila de lado a lado para traducir un pipeline de una plataforma a otra.",
    blocks: [
      { table: { cols: ["Idea", "GitHub Actions", "Azure DevOps", "GitLab CI"], rows: [
        ["Archivo", "<code>.github/workflows/*.yml</code>", "<code>azure-pipelines.yml</code>", "<code>.gitlab-ci.yml</code>"],
        ["Correr con un push a main", "<code>on: push: branches: [main]</code>", "<code>trigger: [main]</code>", "<code>rules: - if: $CI_COMMIT_BRANCH == \"main\"</code>"],
        ["Correr en un pull/merge request", "<code>on: pull_request</code>", "<code>pr: [main]</code>", "<code>rules: - if: $CI_PIPELINE_SOURCE == \"merge_request_event\"</code>"],
        ["Un job", "<code>jobs: build:</code>", "<code>- job: build</code>", "<code>build:</code> (clave de primer nivel)"],
        ["Correr después de otro job", "<code>needs: [build]</code>", "<code>dependsOn: [build]</code>", "<code>needs: [build]</code>, o el orden de los stages"],
        ["Stages", "no hay: usa <code>needs</code>", "<code>stages: - stage: Build</code>", "<code>stages: [build, test, deploy]</code>"],
        ["Máquina", "<code>runs-on: ubuntu-latest</code>", "<code>pool: vmImage: ubuntu-latest</code>", "<code>image:</code> (contenedor) + <code>tags:</code> del runner"],
        ["Correr un comando", "<code>- run: echo hi</code>", "<code>- script: echo hi</code>", "<code>script: - echo hi</code>"],
        ["Reutilizar un paso", "<code>uses: azure/login@v2</code>", "<code>- task: AzureCLI@2</code>", "<code>extends:</code> o <code>include:</code>"],
        ["Leer una variable", "<code>${{ vars.NAME }}</code>, <code>$NAME</code> en scripts", "<code>$(NAME)</code>", "<code>$NAME</code>"],
        ["Secretos", "<code>${{ secrets.NAME }}</code>", "variable secreta o grupo de variables", "variable CI/CD enmascarada y protegida"],
        ["Aprobación antes de un job", "<code>environment: production</code> + revisores obligatorios", "job <code>deployment</code> + aprobaciones del environment", "<code>when: manual</code> o un environment protegido"],
        ["Solo en main", "<code>if: github.ref == 'refs/heads/main'</code>", "<code>condition: eq(variables['Build.SourceBranch'], 'refs/heads/main')</code>", "<code>rules: - if: $CI_COMMIT_BRANCH == \"main\"</code>"],
        ["El mismo job con varias configuraciones", "<code>strategy: matrix:</code>", "<code>strategy: matrix:</code>", "<code>parallel: matrix:</code>"],
        ["Pasar archivos a un job posterior", "<code>actions/upload-artifact</code>", "<code>PublishPipelineArtifact@1</code>", "<code>artifacts: paths:</code>"],
        ["Iniciar sesión en Azure", "<code>azure/login@v2</code> con OIDC", "service connection (federación de identidad de carga de trabajo)", "<code>id_tokens:</code> + <code>az login --federated-token</code>"]
      ] } }
    ] },
  bicep: { title: "Bicep",
    intro: "Un archivo describe los recursos; Azure Resource Manager decide el orden y los crea.",
    blocks: [
      { code: "main.bicep: la forma habitual", text:
`targetScope = 'resourceGroup'

@description('Nombre corto que se usa en todos los recursos')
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
    serverFarmId: plan.id   // esta referencia hace que web espere a plan
    httpsOnly: true
  }
}

output url string = 'https://\${web.properties.defaultHostName}'` },
      { code: "main.dev.bicepparam" },
      { h: "Palabras clave", table: { cols: ["Escribe", "Significa"], rows: [
        ["<code>param name string = 'x'</code>", "Una entrada, con un valor por defecto opcional."],
        ["<code>@secure() param pw string</code>", "Una entrada que nunca aparece en los registros ni en el historial de despliegues."],
        ["<code>var x = ...</code>", "Un valor que se calcula dentro del archivo."],
        ["<code>resource sym 'Type@version' = { ... }</code>", "Un recurso que se crea o actualiza. <code>sym</code> es su nombre dentro del archivo."],
        ["<code>resource kv 'Microsoft.KeyVault/vaults@2023-07-01' existing = { name: 'kv-demo' }</code>", "Apunta a un recurso que ya existe, sin cambiarlo."],
        ["<code>module net 'network.bicep' = { name: 'net', params: { ... } }</code>", "Usa otro archivo Bicep como pieza."],
        ["<code>resource x '...' = if (environment == 'prod') { ... }</code>", "Lo crea solo si la condición es verdadera."],
        ["<code>[for name in names: { ... }]</code>", "Crea una copia por cada elemento de una lista."],
        ["<code>parent: storage</code>", "Un recurso hijo, como un contenedor de blobs dentro de una cuenta de almacenamiento."],
        ["<code>output url string = ...</code>", "Un valor que se devuelve al pipeline después del despliegue."]
      ] } },
      { h: "Dependencias", table: { cols: ["Situación", "Haz esto"], rows: [
        ["Un recurso usa una propiedad de otro (<code>plan.id</code>)", "Nada: la referencia ya fija el orden."],
        ["El orden importa pero no se usa ninguna propiedad", "<code>dependsOn: [ plan ]</code>"],
        ["Necesitas ver el orden", "Abre el visualizador de Bicep en VS Code, o ejecuta what-if."]
      ] } }
    ] },
  cli: { title: "Azure CLI para despliegues",
    intro: "Los comandos que ejecuta un pipeline (o tú) para comprobar, previsualizar y desplegar Bicep. Los nombres son los de ejemplo del curso.",
    blocks: [
      { code: "Iniciar sesión y elegir la suscripción" },
      { code: "Comprobar, previsualizar, desplegar", text:
`az group create --name rg-demo-dev --location westeurope

az bicep build --file infra/main.bicep        # compila y revisa

az deployment group validate -g rg-demo-dev \\
  -f infra/main.bicep -p infra/main.dev.bicepparam

az deployment group what-if -g rg-demo-dev \\
  -f infra/main.bicep -p infra/main.dev.bicepparam

az deployment group create -g rg-demo-dev \\
  -f infra/main.bicep -p infra/main.dev.bicepparam` },
      { code: "Averiguar por qué falló un despliegue", text:
`az deployment group list -g rg-demo-dev -o table

# el nombre del despliegue es, por defecto, el del archivo: main
az deployment operation group list -g rg-demo-dev -n main \\
  --query "[?properties.provisioningState=='Failed'].properties.statusMessage"

az deployment group create ... --debug        # traza completa de solicitudes y respuestas` },
      { code: "Dar un rol a la identidad administrada de una app" },
      { code: "Borrar un entorno de prueba" }
    ] },
  whatif: { title: "What-if y estados de ejecución",
    intro: "Dos leyendas pequeñas que vas a leer todos los días: los símbolos de cambio de what-if y los colores de una ejecución.",
    blocks: [
      { h: "Símbolos de what-if", table: { cols: ["Símbolo", "Cambio", "Significado"], rows: [
        ["<code>+</code>", "Create", "El recurso es nuevo y se va a crear."],
        ["<code>-</code>", "Delete", "El recurso se va a borrar. Solo en modo <b>Complete</b>, o cuando lo borra un deployment stack."],
        ["<code>~</code>", "Modify", "El recurso existe y cambian algunas propiedades. Las líneas de debajo muestran valor anterior → nuevo."],
        ["<code>=</code>", "NoChange", "El recurso está en el archivo y ya coincide."],
        ["<code>*</code>", "Ignore", "El recurso está en Azure pero no en el archivo. El modo Incremental no lo toca."],
        ["<code>!</code>", "Deploy", "Se va a volver a desplegar, pero what-if no puede saber si algo cambia."]
      ] } },
      { h: "Estados de los jobs en este curso", table: { cols: ["Color", "Estado", "Qué hacer"], rows: [
        ['<i class="lg lg-run"></i>', "En curso", "Espera, o abre el registro en vivo."],
        ['<i class="lg lg-ok"></i>', "Correcto", "Nada."],
        ['<i class="lg lg-fail"></i>', "Falló", "Empieza aquí: abre el primer paso que falló."],
        ['<i class="lg lg-wait"></i>', "En espera u omitido", "Revisa el job del que depende, o la aprobación que espera."],
        ['<i class="lg lg-request"></i>', "Requiere aprobación", "Un revisor lo aprueba o lo rechaza en el environment."]
      ] } }
    ] },
  debug: { title: "Depurar pipelines",
    intro: "Activa más registros, lee la ejecución en el orden correcto y relaciona el error con su causa habitual.",
    blocks: [
      { h: "Activar los registros de depuración", table: { cols: ["Dónde", "Cómo", "Notas"], rows: [
        ["GitHub Actions", "Re-run jobs → <b>Enable debug logging</b>, o crea la variable o el secreto <code>ACTIONS_STEP_DEBUG</code> con valor <code>true</code>.", "<code>ACTIONS_RUNNER_DEBUG</code> añade diagnósticos del runner."],
        ["Azure DevOps", "Define la variable <code>system.debug: true</code>, o marca <b>Enable system diagnostics</b> al ejecutarlo.", "Quítala al terminar: los registros se hacen largos."],
        ["GitLab CI", "Define la variable <code>CI_DEBUG_TRACE: \"true\"</code> en el job.", "Muestra cada comando y puede exponer secretos. Úsala en un solo job y por poco tiempo."],
        ["Pasos de Bash", "Empieza el script con <code>set -euxo pipefail</code>.", "Muestra cada comando y se detiene en el primer fallo."],
        ["Azure CLI", "Añade <code>--debug</code> (o <code>--verbose</code>).", "Muestra la solicitud exacta a Azure y su respuesta."]
      ] } },
      { h: "Leer una ejecución fallida", list: [
        "Busca el <b>primer</b> job en rojo del grafo. Los jobs que vienen después suelen estar omitidos, no rotos.",
        "Abre su primer paso fallido y lee las 20 líneas que hay encima del error.",
        "Pregúntate: ¿es el código, el archivo del pipeline o Azure? Las palabras del error de abajo te lo dicen.",
        "Corrige una sola cosa, vuelve a ejecutar y activa la depuración solo si el error sigue sin estar claro."
      ] },
      { h: "Error → causa habitual", table: { cols: ["Ves", "Causa habitual", "Solución"], rows: [
        ["<code>AuthorizationFailed</code>", "La identidad del pipeline no tiene ningún rol en ese ámbito.", "Asigna un rol (por ejemplo Contributor) en el grupo de recursos."],
        ["“No matching federated identity record found” (un error AADSTS)", "El subject de OIDC no coincide con la rama o el environment que se ejecutó.", "Añade una credencial federada para ese subject exacto."],
        ["<code>InvalidTemplate</code>", "Un error de Bicep o de ARM.", "Ejecuta <code>az bicep build</code> en local y lee la línea que indica."],
        ["Nombre ya usado (por ejemplo <code>StorageAccountAlreadyTaken</code>)", "Algunos nombres deben ser únicos en todo Azure.", "Añade <code>uniqueString(resourceGroup().id)</code> al nombre."],
        ["Un job depende de un job desconocido", "Un error de escritura en <code>needs</code>/<code>dependsOn</code>, o un nombre visible en vez de un id.", "Usa el id del job. El <a href=\"#/playground\">Playground</a> lo marca en rojo."],
        ["Un job nunca empieza", "Un ciclo, o una aprobación que nadie dio.", "Busca un bucle en el grafo y luego revisa las aprobaciones pendientes."]
      ] } }
    ] },
  kql: { title: "Consultas KQL para empezar",
    intro: "Pégalas en Application Insights → Logs (o en tu área de trabajo de Log Analytics) y cambia el intervalo de tiempo.",
    blocks: [
      { code: "Páginas más lentas y con más fallos (Application Insights)" },
      { code: "Excepciones más frecuentes" },
      { code: "Llamadas lentas a SQL, almacenamiento y otras APIs" },
      { code: "Una solicitud de principio a fin" },
      { code: "HTTP 5xx en los registros de plataforma de App Service (requiere una configuración de diagnóstico)" },
      { code: "Quién cambió qué (registro de actividad)" }
    ] },
  oidc: { title: "Iniciar sesión sin secretos (OIDC)",
    intro: "El pipeline demuestra quién es con un token de corta duración; Azure confía en él mediante una credencial federada. No se guarda ninguna contraseña en ningún sitio.",
    blocks: [
      { h: "Con qué debe coincidir la credencial federada", table: { cols: ["Plataforma", "Issuer", "Subject (ejemplo)"], rows: [
        ["GitHub Actions", "<code>https://token.actions.githubusercontent.com</code>", "<code>repo:MY-ORG/my-azure-app:environment:dev</code> para un job con environment, o <code>repo:MY-ORG/my-azure-app:ref:refs/heads/main</code>"],
        ["Azure DevOps", "Aparece en la service connection", "Aparece en la service connection. Azure DevOps rellena ambos al crear una conexión con federación de identidad de carga de trabajo: cópialos, no los escribas a mano."],
        ["GitLab CI", "<code>https://gitlab.com</code> (o la URL de tu GitLab)", "<code>project_path:my-group/my-azure-app:ref_type:branch:ref:main</code>"]
      ] } },
      { p: "El audience es <code>api://AzureADTokenExchange</code> en las tres." },
      { code: "GitHub Actions", text:
`permissions:
  id-token: write    # permite que el job pida un token
  contents: read

steps:
  - uses: azure/login@v2
    with:
      client-id: \${{ vars.AZURE_CLIENT_ID }}
      tenant-id: \${{ vars.AZURE_TENANT_ID }}
      subscription-id: \${{ vars.AZURE_SUBSCRIPTION_ID }}` },
      { code: "Azure DevOps" },
      { code: "GitLab CI" }
    ] }
};
