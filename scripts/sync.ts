// Copies the user guides and changelogs of Taube and Taube Monitor into this
// site. They stay in their repositories; nothing copied here is committed.
import { existsSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join, posix, resolve } from "node:path";
import { checkoutOf, inOrder, type Source, sources } from "./sources.ts";

const root = resolve(import.meta.dirname, "..");
const kept = "index.md";

function checkout(source: Source) {
  const path = resolve(checkoutOf(source, root));
  if (!existsSync(join(path, source.guides))) {
    throw new Error(
      `No guides of ${source.repository} in ${path}. Set ${source.checkoutEnv} to a checkout.`,
    );
  }
  return path;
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
      if (inRepository.startsWith("..")) return match;
      if (published.has(posix.relative(source.guides, inRepository))) {
        return match;
      }
      const url = `https://github.com/${source.repository}/blob/main/${inRepository}`;
      return `${open}${url}${anchor ? `#${anchor}` : ""}${close}`;
    },
  );
}

// A guide may embed an image of its own repository by its raw GitHub URL, so
// that it also shows on npm. The site serves its own copy instead: a visitor's
// browser then contacts no other server. Returns the page and the image paths.
function localImages(text: string, source: Source) {
  const raw = `https://raw.githubusercontent.com/${source.repository}/main/`;
  const images: string[] = [];
  const page = text.replaceAll(
    new RegExp(`${raw.replaceAll(".", "\\.")}([^)\\s"']+)`, "g"),
    (_, path: string) => {
      images.push(path);
      return `/img/${source.section}/${basename(path)}`;
    },
  );
  return { page, images };
}

// The release workflow writes versions and their groups at the same heading
// level. Nest the groups so that the page outline lists the versions.
function changelogPage(text: string, source: Source) {
  const pulls = `https://github.com/${source.repository}/pull`;
  const body = text
    .replace(/^# .*\n/, "")
    .replace(/<!--[\s\S]*?-->\n?/g, "")
    .replace(/^## (?!\d)/gm, "### ")
    .replace(/ \(([0-9a-f]{12})\)$/gm, "")
    .replace(/\(#(\d+)\)/g, `([#$1](${pulls}/$1))`);
  return [
    "---",
    `title: ${source.name} changelog`,
    `description: Released changes of ${source.name}, newest first.`,
    "outline: [2, 2]",
    "editLink: false",
    "---",
    "",
    `# ${source.name} changelog`,
    "",
    `Every release of \`${source.package}\`, newest first. The numbers link to the pull requests.`,
    body,
  ].join("\n");
}

// Fails when a heading is gone, so that a notice cannot vanish unnoticed.
function markExperimental(text: string, guide: string, source: Source) {
  let marked = text;
  for (const note of source.experimental) {
    if (note.guide !== guide) continue;
    const lines = marked.split("\n");
    const at = lines.indexOf(note.heading);
    if (at === -1) {
      throw new Error(`${source.repository}: no "${note.heading}" in ${guide}`);
    }
    lines[at] = `${note.heading} <Badge type="warning" text="experimental" />`;
    lines.splice(
      at + 1,
      0,
      "",
      "::: warning Experimental",
      `${note.feature} an experimental feature. Commands, options and behavior can change in any release.`,
      ":::",
    );
    marked = lines.join("\n");
  }
  return marked;
}

async function clean(folder: string) {
  await mkdir(folder, { recursive: true });
  for (const entry of await readdir(folder)) {
    if (entry !== kept) await rm(join(folder, entry), { recursive: true });
  }
}

// Every Markdown file of the guides folder is a user guide unless excluded.
async function guidesOf(source: Source, from: string) {
  const entries = await readdir(join(from, source.guides));
  const guides = entries.filter(
    (entry) => entry.endsWith(".md") && !source.exclude.includes(entry),
  );
  return inOrder(guides, source.order);
}

async function sync(source: Source) {
  const from = checkout(source);
  const target = join(root, source.section);
  await clean(target);
  const guides = await guidesOf(source, from);
  const published = new Set(guides);
  const embedded = new Set<string>();
  for (const guide of guides) {
    const text = await readFile(join(from, source.guides, guide), "utf8");
    const linked = markExperimental(rewriteLinks(text, source, published), guide, source);
    const { page, images } = localImages(linked, source);
    for (const image of images) embedded.add(image);
    await writeFile(join(target, guide), page);
  }
  const changelog = await readFile(join(from, "CHANGELOG.md"), "utf8");
  await writeFile(join(target, "changelog.md"), changelogPage(changelog, source));
  const images = join(root, "public", "img", source.section);
  await rm(images, { recursive: true, force: true });
  await mkdir(images, { recursive: true });
  const copied = new Set([...source.images, ...embedded]);
  for (const image of copied) {
    await copyFile(join(from, image), join(images, basename(image)));
  }
  console.log(
    `${source.repository}: ${guides.length} guides, changelog, ${copied.size} images`,
  );
}

for (const source of sources) await sync(source);
