import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const mods = process.argv[2] || process.env.THREE_MODULES;
if (!mods) { console.error("give the node_modules folder that has esbuild and three"); process.exit(2); }
const esbuild = createRequire(path.join(mods, "x.js"))("esbuild");
await esbuild.build({
  entryPoints: [path.join(here, "src", "madison.js")],
  bundle: true, format: "esm", minify: true, target: ["safari16"], legalComments: "eof",
  nodePaths: [mods], outfile: path.join(here, "..", "App", "web", "ios", "madison", "madison.js"), logLevel: "info",
});
