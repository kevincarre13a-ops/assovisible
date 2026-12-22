// Copie les fichiers publics dans dist/ (le code serveur n'est jamais publié).
import { cpSync, rmSync, mkdirSync, readdirSync } from "node:fs";
const PRIVATE = new Set(["dist", "netlify", "node_modules", "package.json", "package-lock.json", "build.mjs", "netlify.toml", ".netlify", ".git", ".gitignore"]);
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const f of readdirSync(".")) if (!PRIVATE.has(f)) cpSync(f, `dist/${f}`, { recursive: true });
console.log("dist prêt :", readdirSync("dist").length, "éléments");
