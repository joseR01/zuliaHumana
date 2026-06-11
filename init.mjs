import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Configuración de colores para la consola
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const NC = '\x1b[0m'; // No Color

const ok = (msg) => console.log(`${GREEN}[OK]${NC}    ${msg}`);
const warn = (msg) => console.log(`${YELLOW}[WARN]${NC}  ${msg}`);
const fail = (msg) => console.log(`${RED}[FAIL]${NC}  ${msg}`);

let exitCode = 0;

console.log("── 1. Verificando entorno ─────────────────────────────");

// Verificar que Node.js esté disponible y sea >= v18
try {
  const nodeVersion = process.version;
  ok(`Node.js -> ${nodeVersion}`);
  
  const majorVersion = parseInt(nodeVersion.replace('v', '').split('.')[0], 10);
  if (majorVersion < 18) {
    fail("Se requiere Node.js >= v18 para soporte nativo de ESM y fetch.");
    process.exit(1);
  }
  ok("Versión de Node.js compatible");
} catch (error) {
  fail("Node.js no está disponible en el entorno.");
  process.exit(1);
}

console.log("\n── 2. Verificando archivos base del arnés ──────────────");

const filesToCheck = [
  'AGENTS.md',
  'feature_list.json',
  'progress/current.md',
  'docs/architecture.md',
  'docs/conventions.md',
  'docs/verification.md',
  'CHECKPOINTS.md'
];

filesToCheck.forEach(file => {
  if (!fs.existsSync(path.resolve(file))) {
    fail(`Falta archivo base: ${file}`);
    exitCode = 1;
  } else {
    ok(`Existe ${file}`);
  }
});

console.log("\n── 3. Validando feature_list.json ──────────────────────");

try {
  const rawData = fs.readFileSync(path.resolve('feature_list.json'), 'utf-8');
  const data = JSON.parse(rawData);
  const validStatuses = new Set(["pending", "in_progress", "done", "blocked"]);
  
  const inProgressFeatures = data.features.filter(f => f.status === 'in_progress');
  
  if (inProgressFeatures.length > 1) {
    fail(`Hay ${inProgressFeatures.length} features en in_progress (máximo 1)`);
    exitCode = 1;
  } else {
    let statusError = false;
    for (const f of data.features) {
      if (!validStatuses.has(f.status)) {
        fail(`Estado inválido en feature ${f.id}: ${f.status}`);
        statusError = true;
        exitCode = 1;
        break;
      }
    }
    
    if (!statusError) {
      ok(`feature_list.json válido (${data.features.length} features)`);
    }
  }
} catch (error) {
  fail(`feature_list.json inválido: ${error.message}`);
  exitCode = 1;
}

console.log("\n── 4. Ejecutando tests ─────────────────────────────────");

// Adaptado para detectar herramientas comunes en JS (Vite/Vitest, Jest)
if (fs.existsSync(path.resolve('tests')) || fs.existsSync(path.resolve('src/__tests__'))) {
  try {
    // Intenta ejecutar npm test de manera síncrona
    execSync('npm test', { stdio: 'inherit' });
    ok("Todos los tests pasan");
  } catch (error) {
    fail("Hay tests rotos");
    exitCode = 1;
  }
} else {
  warn("Carpeta de tests no existe todavía");
}

console.log("\n── 5. Resumen ──────────────────────────────────────────");

if (exitCode === 0) {
  ok("Entorno listo. Puedes empezar a trabajar.");
} else {
  fail("Entorno NO está listo. Resuelve los errores antes de avanzar.");
}

process.exit(exitCode);