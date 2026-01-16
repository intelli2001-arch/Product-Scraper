import { build as viteBuild } from "vite";
import { rm } from "fs/promises";

async function buildForNetlify() {
  await rm("dist", { recursive: true, force: true });

  console.log("Building client for Netlify...");
  await viteBuild();

  console.log("Netlify build complete!");
  console.log("Client files: dist/public");
  console.log("Functions: netlify/functions");
}

buildForNetlify().catch((err) => {
  console.error(err);
  process.exit(1);
});
