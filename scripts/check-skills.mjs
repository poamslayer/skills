#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { basename, dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const skills = resolve(root, "skills");
const read = (file) => readFileSync(file, "utf8");
const nonempty = (value) => typeof value === "string" && value.trim().length > 0;

// The skill frontmatter uses a top-level YAML mapping with scalar values.
function scalar(source) {
  if (source.startsWith("'")) {
    const match = /^'((?:[^']|'')*)'(?:\s+#.*)?$/.exec(source);
    assert.ok(match, "Invalid single-quoted YAML scalar");
    return match[1].replaceAll("''", "'");
  }
  if (source.startsWith('"')) {
    const match = /^("(?:[^"\\]|\\.)*")(?:\s+#.*)?$/.exec(source);
    assert.ok(match, "Invalid double-quoted YAML scalar");
    return JSON.parse(match[1]);
  }
  const value = source.replace(/(?:^|\s+)#.*$/, "").trimEnd();
  assert.ok(!/^[\[\]{}&*!|>@`%]|^[-?:](?:\s|$)|:(?:\s|$)/.test(value),
    "Expected a plain, quoted or block YAML scalar");
  if (!value || /^(?:~|null|true|false|yes|no|on|off|[-+]?(?:\d[\d_.e+-]*|\.inf|\.nan))$/i.test(value)) {
    return null;
  }
  return value;
}

function metadata(file) {
  const lines = read(file).split(/\r?\n/);
  const end = lines.indexOf("---", 1);
  assert.ok(lines[0] === "---" && end > 0, "Missing YAML frontmatter");

  const fields = new Map();
  for (let index = 1; index < end; index++) {
    const line = lines[index];
    if (/^\s*(?:#.*)?$/.test(line)) continue;
    const entry = /^([\w-]+):(?:[ \t]+(.*)|$)/.exec(line);
    assert.ok(entry, `Invalid frontmatter mapping on line ${index + 1}`);
    const [, key, source = ""] = entry;
    assert.ok(!fields.has(key), `Duplicate frontmatter key ${key}`);
    if (!/^[|>][+-]?(?:\s+#.*)?$/.test(source)) {
      fields.set(key, scalar(source));
      continue;
    }

    const block = [];
    const indent = lines.slice(index + 1, end).find((content) => content.trim())?.match(/^ */)[0].length ?? 0;
    while (index + 1 < end && (!lines[index + 1].trim() || /^ /.test(lines[index + 1]))) {
      const content = lines[++index];
      assert.ok(!content.trim() || (indent > 0 && content.startsWith(" ".repeat(indent))),
        `Invalid block scalar indentation on line ${index + 1}`);
      block.push(content.slice(indent));
    }
    fields.set(key, block.join(source.startsWith(">") ? " " : "\n"));
  }
  assert.ok(fields.get("name") === basename(dirname(file)), "Name must match the skill directory");
  assert.ok(nonempty(fields.get("description")), "Description must be a non-empty string");
}

function markdownFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...markdownFiles(path));
    else if (entry.name.endsWith(".md")) files.push(path);
  }
  return files.sort();
}

function stripCodeBlocks(markdown) {
  const lines = [];
  let fence;
  let indented = false;
  for (const line of markdown.split(/\r?\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker && marker[1].startsWith(fence) && !marker[2].trim()) fence = undefined;
      lines.push("");
    } else {
      // Indented code starts at a block boundary and continues through blank lines.
      indented = (indented && !line.trim())
        || (/^(?: {4}|\t)/.test(line) && (indented || !lines.at(-1)?.trim()));
      if (indented) {
        lines.push("");
      } else if (marker) {
        fence = marker[1];
        lines.push("");
      } else {
        lines.push(line);
      }
    }
  }
  return lines.join("\n");
}

const labelKey = (label) => label.trim().replace(/\s+/g, " ").toLowerCase();

// Read a destination after an opening parenthesis or after a reference label.
// A bare destination may contain balanced parentheses and escaped punctuation.
function destination(text, start) {
  const source = text.slice(start).trimStart();
  if (source.startsWith("<")) {
    const match = /^<((?:\\.|[^<>\n])*)>/.exec(source);
    if (match) return { href: match[1], rest: source.slice(match[0].length) };
    return;
  }
  let end = 0;
  let depth = 0;
  while (end < source.length && !/\s/.test(source[end])) {
    const char = source[end];
    if (char === "\\" && /[!-/:-@[-`{-~]/.test(source[end + 1] ?? "")) {
      end += 2;
      continue;
    }
    if (char === "(") depth++;
    if (char === ")") {
      if (depth === 0) break;
      depth--;
    }
    end++;
  }
  if (depth === 0) return { href: source.slice(0, end), rest: source.slice(end) };
}

const title = String.raw`(?:\s+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^()\\])*\)))?`;
const inlineEnd = new RegExp(`^${title}\\s*\\)`);
const definitionEnd = new RegExp(`^${title}\\s*$`);

function* markdownLinks(markdown) {
  const refs = new Map();
  const body = stripCodeBlocks(markdown).replace(
    /^ {0,3}\[([^\[\]\n]+)\]:[ \t]*(.*)$/gm,
    (line, label, source) => {
      const target = destination(source, 0);
      if (!target?.href || !definitionEnd.test(target.rest)) return line;
      if (!refs.has(labelKey(label))) refs.set(labelKey(label), target.href);
      return "";
    },
  );

  // Bracket pairs also expose inner images in linked image labels.
  const brackets = [];
  let skipUntil = 0;
  for (const token of body.matchAll(/\\[!-/:-@[-`{-~]|<!--[^]*?-->|\x60+|\[|\]|\n[ \t]*\n/g)) {
    const [value] = token;
    const index = token.index;
    if (index < skipUntil) continue;
    if (value.startsWith("`")) {
      const end = new RegExp(`(?<!\x60)\x60{${value.length}}(?!\x60)`, "g");
      end.lastIndex = index + value.length;
      const closer = end.exec(body);
      if (closer) skipUntil = closer.index + value.length;
    } else if (value.startsWith("\n")) {
      brackets.length = 0;
    } else if (value === "[") {
      brackets.push(index);
    } else if (value === "]" && brackets.length) {
      const label = body.slice(brackets.pop() + 1, index);
      const after = index + 1;
      if (body[after] === "(") {
        const target = destination(body, after + 1);
        const close = target && inlineEnd.exec(target.rest);
        if (close) {
          skipUntil = body.length - target.rest.length + close[0].length;
          yield target.href;
          continue;
        }
      }
      const ref = /^\[([^\[\]\n]*)\]/.exec(body.slice(after));
      const href = refs.get(labelKey(ref?.[1] || label));
      if (href) {
        if (ref) skipUntil = after + ref[0].length;
        yield href;
      }
    }
  }
}

function localPath(href) {
  const path = href.replace(/\\([!-/:-@[-`{-~])/g, "$1").split(/[?#]/, 1)[0];
  if (!path || /^[\w+.-]+:|^\/\//.test(path)) return;
  return decodeURIComponent(path);
}

function insideRootFile(path) {
  try {
    const target = realpathSync(path);
    const fromRoot = relative(root, target);
    return fromRoot !== ".." && !fromRoot.startsWith(`..${sep}`) && !isAbsolute(fromRoot)
      && statSync(target).isFile();
  } catch {
    return false;
  }
}

function checkManifests() {
  const plugin = JSON.parse(read(resolve(root, ".claude-plugin/plugin.json")));
  assert.ok(nonempty(plugin.name) && nonempty(plugin.description), "Plugin needs a name and description");
  assert.match(plugin.version, /^\d+\.\d+\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/, "Invalid plugin version");

  const marketplace = JSON.parse(read(resolve(root, ".claude-plugin/marketplace.json")));
  assert.ok(nonempty(marketplace.name) && nonempty(marketplace.owner?.name),
    "Marketplace needs a name and owner");
  assert.ok(Array.isArray(marketplace.plugins) && marketplace.plugins.length === 1,
    "Expected one marketplace plugin");
  const [entry] = marketplace.plugins;
  assert.ok(entry.name === plugin.name && entry.source === "./",
    "Marketplace entry must name and point to the root plugin");
  assert.ok(nonempty(entry.description), "Marketplace plugin needs a description");
}

const errors = [];
function check(label, validate) {
  try {
    validate();
  } catch (error) {
    errors.push(`${label}: ${error.message}`);
  }
}

const folders = readdirSync(skills, { withFileTypes: true }).filter((entry) => entry.isDirectory());
assert.ok(folders.length, "No skills found");
for (const { name } of folders) {
  const file = resolve(skills, name, "SKILL.md");
  check(relative(root, file), () => metadata(file));
}

const router = resolve(skills, "ask-poamslayer/SKILL.md");
check(relative(root, router), () => {
  const routes = new Set();
  for (const href of markdownLinks(read(router))) {
    const path = localPath(href);
    if (path) routes.add(resolve(dirname(router), path));
  }
  for (const { name } of folders) {
    const target = resolve(skills, name, "SKILL.md");
    if (target !== router) assert.ok(routes.has(target), `Missing route to ${relative(root, target)}`);
  }
});

const files = [resolve(root, "README.md"), ...markdownFiles(skills)];
let links = 0;
for (const file of files) {
  check(relative(root, file), () => {
    for (const href of markdownLinks(read(file))) {
      check(relative(root, file), () => {
        const path = localPath(href);
        if (path === undefined) return;
        links++;
        assert.ok(insideRootFile(resolve(dirname(file), path)), `Unresolved link ${href}`);
      });
    }
  });
}
check(".claude-plugin", checkManifests);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Skill checks passed: ${folders.length} skills, ${files.length} Markdown files, ${links} local links, 2 plugin manifests`);
}
