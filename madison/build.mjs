import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const mods = process.argv[2] || process.env.THREE_MODULES, tool = process.argv[3] || process.env.ESBUILD_MODULES || mods;
if (!mods) { console.error("give the node_modules folder that has three (and the one with esbuild)"); process.exit(2); }
const esbuild = createRequire(path.join(tool, "x.js"))("esbuild");
const half = {
  name: "half-float-morphs",
  setup(b) {
    b.onLoad({ filter: /three\.module\.js$|WebGLMorphtargets\.js$/ }, a => {
      let s = fs.readFileSync(a.path, "utf8");
      const put = (from, to) => { if (s.split(from).length !== 2) throw new Error("three changed: " + from); s = s.replace(from, to); };
      put("const buffer = new Float32Array( width * height * 4 * morphTargetsCount );", "const buffer = new Uint16Array( width * height * 4 * morphTargetsCount ), __h = __DU.toHalfFloat;");
      const i = s.indexOf("const texture = new DataArrayTexture( buffer, width, height, morphTargetsCount );"), j = s.indexOf("entry = {", i);
      let c = s.slice(i, j);
      if (c.split("texture.type = FloatType;").length !== 2) throw new Error("three changed: morph texture type");
      c = c.replace("texture.type = FloatType;", "texture.type = HalfFloatType; texture.onUpdate = () => { texture.image.data = null; texture.onUpdate = null; };").replace(/(buffer\[ offset \+ stride \+ \d \] = )([^;]+);/g, "$1__h( $2 );");
      if (c.split("__h(").length < 9) throw new Error("three changed: morph numbers");
      s = s.slice(0, i) + c + s.slice(j);
      put("const visible = object.layers.test( camera.layers );\n\n\t\tif ( visible && ( object.isMesh || object.isLine || object.isPoints ) ) {\n\n\t\t\tif ( ( object.castShadow", "const visible = object.layers.test( camera.layers ) && object.layers.test( shadowCamera.layers );\n\n\t\tif ( visible && ( object.isMesh || object.isLine || object.isPoints ) ) {\n\n\t\t\tif ( ( object.castShadow");
      s = 'import { DataUtils as __DU } from "./three.core.js";\n' + s;
      return { contents: s, loader: "js" };
    });
  },
};
for (const [name, plugins] of [["momo", [half]]]) await esbuild.build({
  entryPoints: [path.join(here, "src", name + ".js")], plugins,
  bundle: true, format: "esm", minify: true, target: ["safari16.4"], legalComments: "eof",
  nodePaths: [mods], outfile: path.join(here, "..", "App", "web", "ios", "madison", name + ".js"), logLevel: "info",
});
