// Copies the user guides of Taube and Taube Monitor into this site.
// The guides stay in their repositories; nothing copied here is committed.
import { existsSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, dirname, join, posix, resolve } from "node:path";
import { type Source, sources } from "./sources.ts";

const root = resolve(import.meta.dirname, "..");

function checkoutOf(source: Source) {
  const checkout = resolve(
    root,
    process.env[source.checkoutEnv] ?? source.defaultCheckout,
  );
  if (!existsSync(join(checkout, source.guides))) {
    throw new Error(
      `No guides of ${source.repository} in ${checkout}. Set ${source.checkoutEnv} to a checkout.`,
    );
  }
  return checkout;
}

// A link to a published guide stays relative. A link to any other file of
// the repository points to GitHub, because that file is not on the site.
function rewriteLinks(text: string, source: Source, published: Set<string>) {
  return text.replace(
    /(\]\()([^)\s]+)(\))/g,
    (match, open: string, target: string, close: string) => {
      if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return match;
      const [path = "", anchor] = target.split("#");
      const inRepository = posix.normalize(posix.join(source.guides, path));
      const guide = posix.relative(source.guides, inRepository);
      if (published.has(guide)) return match;
      if (inRepository.startsWith("..")) return match;
      const url = `https://github.com/${source.repository}/blob/main/${inRepository}`;
      return `${open}${url}${anchor ? `#${anchor}` : ""}${close}`;
    },
  );
}

async function clean(folder: string, keep: string) {
  await mkdir(folder, { recursive: true });
  for (const entry of await readdir(folder)) {
    if (entry !== keep) await rm(join(folder, entry), { recursive: true });
  }
}

async function guidesOf(source: Source, checkout: string) {
  if (source.only) return source.only;
  const entries = await readdir(join(checkout, source.guides));
  return entries.filter((entry) => entry.endsWith(".md")).sort();
}

async function sync(source: Source) {
  const checkout = checkoutOf(source);
  const target = join(root, source.section);
  await clean(target, "index.md");
  const guides = await guidesOf(source, checkout);
  const published = new Set(guides);
  for (const guide of guides) {
    const text = await readFile(join(checkout, source.guides, guide), "utf8");
    const file = join(target, guide);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, rewriteLinks(text, source, published));
  }
  const images = join(root, "public", "img", source.section);
  await rm(images, { recursive: true, force: true });
  await mkdir(images, { recursive: true });
  for (const image of source.images) {
    await copyFile(join(checkout, image), join(images, basename(image)));
  }
  console.log(
    `${source.repository}: ${guides.length} guides, ${source.images.length} images`,
  );
}

for (const source of sources) await sync(source);
