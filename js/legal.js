/* Legal, licences and privacy page (#/legal), in English and Spanish.
   Keep in step with LEGAL.md, LICENSE, LICENSE-CONTENT.md and THIRD_PARTY_NOTICES.md. */
window.AZL = window.AZL || {};

(function () {
  var CONTACT = "info@techtaris.net";
  var MAIL = '<a href="mailto:' + CONTACT + '">' + CONTACT + "</a>";

  var TEXT = {
    en: {
      title: "Legal, licences and privacy",
      lead: "Who publishes this course, how you may reuse it, what it stores, and where to send questions or complaints.",
      updated: "Last updated: 25 November 2026",
      del: "Delete my saved data", deleted: "Saved data deleted from this browser.",
      sections: [
        { id: "publisher", h: "Who publishes this course", p: [
          "Azure Blueprint is an independent, open-source educational project. Its owner and sole contributor, for the concept, content, design and development, is Reyis (<a href=\"https://github.com/reyisjones\" rel=\"noopener noreferrer\">github.com/reyisjones</a>). Contact: " + MAIL + "." ] },
        { id: "licences", h: "Licences", p: [
          "The <b>source code</b> (HTML, CSS, JavaScript, the tools, and the sample Bicep, script and pipeline files) is released under the <a href=\"LICENSE\">MIT License</a>.",
          "The <b>course content</b> (lesson text and diagrams, Practice and Cheatsheets text, in English and Spanish) is released under <a href=\"LICENSE-CONTENT.md\">Creative Commons Attribution 4.0 International (CC BY 4.0)</a>. You may share and adapt it if you credit “Azure Blueprint by reyisjones” and link to the licence.",
          "Third-party parts keep their own licences: js-yaml (MIT), IBM Plex Sans, IBM Plex Sans Condensed and JetBrains Mono (SIL Open Font License 1.1), the Open Design design-system structure (Apache-2.0) and UI/UX Pro Max style data (MIT). See <a href=\"THIRD_PARTY_NOTICES.md\">THIRD_PARTY_NOTICES.md</a>." ] },
        { id: "trademarks", h: "Trademarks and no endorsement", p: [
          "Microsoft, Azure, Azure DevOps, Bicep, Microsoft Entra, Microsoft Foundry, Azure OpenAI, Visual Studio Code and related names are trademarks of the Microsoft group of companies. GitHub is a trademark of GitHub, Inc. GitLab is a trademark of GitLab Inc. Other names belong to their owners.",
          "These names are used only to identify the products this course teaches. Azure Blueprint is <b>not affiliated with, sponsored, endorsed or authorized by</b> Microsoft, GitHub, GitLab or any other company named here. The step-through format was inspired by the Designed to Scale website; no content was copied from it." ] },
        { id: "authorized", h: "Authorized use of the samples", p: [
          "The sample Bicep files, scripts and pipelines create <b>real, billable</b> Azure resources. Run them only in tenants and subscriptions you own or are explicitly authorized to use, and follow your organization's policies and approvals.",
          "You are responsible for the costs, access, data and compliance of anything you deploy. Never put real secrets, keys, customer data or confidential pipeline files into the samples, the Playground or Practice. Names such as <code>rg-demo-dev</code>, <code>demoapp</code> and <code>MY-ORG</code> are placeholders." ] },
        { id: "warranty", h: "Educational content, no warranty", p: [
          "This course is provided “as is” for learning, without warranty of any kind. Cloud services, prices and limits change; check the official Microsoft, GitHub and GitLab documentation before relying on anything here in production. Nothing in this course is professional, legal or security advice.",
          "To the extent permitted by law, the author is not liable for any loss or damage arising from the use of this course or its samples. The licences above contain the full terms." ] },
        { id: "privacy", h: "Privacy", p: [
          "The site has no accounts, cookies, analytics, advertising or trackers, and it makes no requests to other websites: fonts and scripts are served with the site. The Playground and Practice check your YAML inside your browser; nothing is uploaded.",
          "Only this browser's local storage is used, to remember your lesson progress, theme, language, the text in the Playground, your Practice drafts and solved exercises. This data stays on your device. If the site is hosted on the web, the hosting provider may keep standard access logs (for example IP addresses) under its own policy.",
          "You can delete everything the site saved in this browser at any time:" ], action: true },
        { id: "security", h: "Security", p: [
          "Please report security problems privately to " + MAIL + " with “Security” in the subject, not in a public issue. See <a href=\"SECURITY.md\">SECURITY.md</a>." ] },
        { id: "complaints", h: "Complaints and requests", p: [
          "Send complaints, copyright or trademark concerns, takedown requests, accessibility problems, privacy questions and corrections to " + MAIL + ".",
          "Please include the page or lesson concerned, what the problem is, and how we can reach you. For a copyright or trademark claim, also identify the work or mark, and state that you are its owner or authorized to act for the owner. Every message is reviewed, and confirmed problems are corrected or the material is removed." ] }
      ]
    },
    es: {
      title: "Aviso legal, licencias y privacidad",
      lead: "Quién publica este curso, cómo puedes reutilizarlo, qué guarda y adónde enviar preguntas o reclamaciones.",
      updated: "Última actualización: 25 de noviembre de 2026",
      del: "Borrar mis datos guardados", deleted: "Se borraron los datos guardados en este navegador.",
      sections: [
        { id: "publisher", h: "Quién publica este curso", p: [
          "Azure Blueprint es un proyecto educativo independiente y de código abierto. Su propietario y único colaborador, en la idea, el contenido, el diseño y el desarrollo, es Reyis (<a href=\"https://github.com/reyisjones\" rel=\"noopener noreferrer\">github.com/reyisjones</a>). Contacto: " + MAIL + "." ] },
        { id: "licences", h: "Licencias", p: [
          "El <b>código fuente</b> (HTML, CSS, JavaScript, las herramientas y los archivos de ejemplo de Bicep, scripts y pipelines) se publica bajo la <a href=\"LICENSE\">licencia MIT</a>.",
          "El <b>contenido del curso</b> (texto y diagramas de las lecciones, textos de Práctica y de las Hojas de referencia, en inglés y en español) se publica bajo <a href=\"LICENSE-CONTENT.md\">Creative Commons Atribución 4.0 Internacional (CC BY 4.0)</a>. Puedes compartirlo y adaptarlo si das crédito a “Azure Blueprint por reyisjones” y enlazas la licencia.",
          "Las partes de terceros conservan sus propias licencias: js-yaml (MIT), IBM Plex Sans, IBM Plex Sans Condensed y JetBrains Mono (SIL Open Font License 1.1), la estructura del sistema de diseño de Open Design (Apache-2.0) y los datos de estilo de UI/UX Pro Max (MIT). Consulta <a href=\"THIRD_PARTY_NOTICES.md\">THIRD_PARTY_NOTICES.md</a>." ] },
        { id: "trademarks", h: "Marcas y ausencia de respaldo", p: [
          "Microsoft, Azure, Azure DevOps, Bicep, Microsoft Entra, Microsoft Foundry, Azure OpenAI, Visual Studio Code y los nombres relacionados son marcas del grupo de empresas Microsoft. GitHub es una marca de GitHub, Inc. GitLab es una marca de GitLab Inc. Los demás nombres pertenecen a sus dueños.",
          "Estos nombres se usan solo para identificar los productos que enseña el curso. Azure Blueprint <b>no está afiliado, patrocinado, respaldado ni autorizado por</b> Microsoft, GitHub, GitLab ni ninguna otra empresa mencionada. El formato paso a paso se inspiró en el sitio Designed to Scale; no se copió contenido de él." ] },
        { id: "authorized", h: "Uso autorizado de los ejemplos", p: [
          "Los archivos Bicep, scripts y pipelines de ejemplo crean recursos de Azure <b>reales y facturables</b>. Ejecútalos solo en inquilinos y suscripciones que sean tuyos o que estés autorizado expresamente a usar, y sigue las políticas y aprobaciones de tu organización.",
          "Eres responsable de los costos, el acceso, los datos y el cumplimiento de todo lo que despliegues. Nunca pongas secretos, claves, datos de clientes ni archivos de pipeline confidenciales reales en los ejemplos, el Playground o Práctica. Nombres como <code>rg-demo-dev</code>, <code>demoapp</code> y <code>MY-ORG</code> son de ejemplo." ] },
        { id: "warranty", h: "Contenido educativo, sin garantía", p: [
          "Este curso se ofrece “tal cual” para aprender, sin garantía de ningún tipo. Los servicios en la nube, los precios y los límites cambian; consulta la documentación oficial de Microsoft, GitHub y GitLab antes de usar algo de aquí en producción. Nada de este curso es asesoramiento profesional, legal ni de seguridad.",
          "En la medida en que lo permita la ley, el autor no es responsable de pérdidas o daños derivados del uso de este curso o de sus ejemplos. Las licencias anteriores contienen los términos completos." ] },
        { id: "privacy", h: "Privacidad", p: [
          "El sitio no tiene cuentas, cookies, analítica, publicidad ni rastreadores, y no hace solicitudes a otros sitios web: las fuentes y los scripts se sirven con el propio sitio. El Playground y Práctica revisan tu YAML dentro de tu navegador; no se sube nada.",
          "Solo se usa el almacenamiento local de este navegador, para recordar tu progreso en las lecciones, el tema, el idioma, el texto del Playground, tus borradores de Práctica y los ejercicios resueltos. Estos datos se quedan en tu dispositivo. Si el sitio está alojado en la web, el proveedor de alojamiento puede guardar registros de acceso habituales (por ejemplo, direcciones IP) según su propia política.",
          "Puedes borrar en cualquier momento todo lo que el sitio guardó en este navegador:" ], action: true },
        { id: "security", h: "Seguridad", p: [
          "Informa de los problemas de seguridad en privado a " + MAIL + " con “Security” en el asunto, no en una incidencia pública. Consulta <a href=\"SECURITY.md\">SECURITY.md</a>." ] },
        { id: "complaints", h: "Reclamaciones y solicitudes", p: [
          "Envía reclamaciones, inquietudes sobre derechos de autor o marcas, solicitudes de retirada, problemas de accesibilidad, preguntas de privacidad y correcciones a " + MAIL + ".",
          "Incluye la página o lección afectada, cuál es el problema y cómo podemos contactarte. Para una reclamación de derechos de autor o de marca, identifica también la obra o la marca e indica que eres su titular o que estás autorizado a actuar en su nombre. Revisamos cada mensaje, y los problemas confirmados se corrigen o el material se retira." ] }
      ]
    }
  };

  AZL.legalText = function () { return TEXT[AZL.lang === "es" ? "es" : "en"]; };

  AZL.renderLegal = function (view, ui) {
    var I = AZL.icon, esc = ui.esc, L = AZL.legalText();
    view.innerHTML = '<div class="legal">' +
      '<header class="pg-head"><div><h1>' + esc(L.title) + '</h1><p class="lead">' + esc(L.lead) + "</p></div>" +
      '<p class="muted legal-date">' + esc(L.updated) + "</p></header>" +
      '<div class="legal-grid"><nav class="cs-nav" aria-label="' + esc(L.title) + '"><ol>' +
      L.sections.map(function (s, i) { return '<li><a href="#/legal/' + s.id + '"><span class="num">' + (i + 1) + "</span><span>" + esc(s.h) + "</span></a></li>"; }).join("") +
      '</ol></nav><article class="legal-body">' +
      L.sections.map(function (s) {
        return '<section id="legal-' + s.id + '" tabindex="-1"><h2>' + esc(s.h) + "</h2>" + s.p.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
          (s.action ? '<p><button class="btn" id="clearData">' + I("x", 16) + " " + esc(L.del) + "</button></p>" : "") + "</section>";
      }).join("") + "</article></div></div>";

    document.getElementById("clearData").onclick = function () {
      try {
        Object.keys(localStorage).filter(function (k) { return k.indexOf("azl.") === 0; }).forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
      ui.toast(L.deleted);
      setTimeout(function () { location.reload(); }, 1400);   // drop what the page still holds in memory
    };
    var target = (location.hash.split("/")[2] || "");
    var sec = target && document.getElementById("legal-" + target);
    if (sec) { sec.scrollIntoView(); sec.focus({ preventScroll: true }); } else window.scrollTo(0, 0);
    return { destroy: function () {}, title: L.title };
  };
})();
