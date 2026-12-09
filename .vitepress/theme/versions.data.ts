// Reads the released version of both packages at build time.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { checkoutOf, sources } from "../../scripts/sources.ts";

export type Versions = Record<string, string>;
declare const data: Versions;
export { data };

const root = resolve(import.meta.dirname, "../..");

export default {
  load(): Versions {
    const versions: Versions = {};
    for (const source of sources) {
      const manifest = resolve(checkoutOf(source, root), "package.json");
      versions[source.section] = JSON.parse(readFileSync(manifest, "utf8")).version;
    }
    return versions;
  },
};
