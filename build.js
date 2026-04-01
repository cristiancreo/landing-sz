/**
 * build.js — Ensambla los partials HTML en index.html
 * Uso: node build.js
 */

const fs   = require("fs");
const path = require("path");

const ROOT     = __dirname;
const PARTIALS = path.join(ROOT, "partials");
const OUT      = path.join(ROOT, "index.html");

// Orden de ensamblado
const SECTIONS = [
  "navbar",
  "hero",
  "features",
  "metrics",
  "sectors",
  "integration",
  "pricing",
  "contact",
  "footer",
];

function read(name) {
  return fs.readFileSync(path.join(PARTIALS, name + ".html"), "utf8").trimEnd();
}

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SignZen – Firma digital inteligente para su empresa</title>
  <meta name="description" content="SignZen combina verificación biométrica, firma digital y prevención de fraude en un solo flujo. Onboarding en menos de 10 segundos." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>

${read("navbar")}

  <main id="main-content">

${read("hero")}

${read("features")}

${read("metrics")}

${read("sectors")}

${read("integration")}

${read("pricing")}

${read("contact")}

  </main>

${read("footer")}

  <script src="main.js"></script>
</body>
</html>
`;

fs.writeFileSync(OUT, html, "utf8");
console.log("✅  index.html generado correctamente (" + SECTIONS.length + " secciones)");

