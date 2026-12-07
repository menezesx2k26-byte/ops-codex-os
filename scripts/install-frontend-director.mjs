import { cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const skills = ["frontend-director", "frontend-quality-reviewer", "reuse-first-router"];
const [destination, ...extra] = process.argv.slice(2);

function sameFolder(source, target) {
  if (!lstatSync(target).isDirectory()) return false;
  const entries = readdirSync(source, { withFileTypes: true });
  if (entries.length !== readdirSync(target).length) return false;

  return entries.every(entry => {
    const from = join(source, entry.name);
    const to = join(target, entry.name);
    const installed = lstatSync(to, { throwIfNoEntry: false });
    if (!installed) return false;
    if (entry.isDirectory()) return sameFolder(from, to);
    return entry.isFile() && installed.isFile() && readFileSync(from).equals(readFileSync(to));
  });
}

function install() {
  if (extra.length || destination?.startsWith("-")) {
    console.log("Usage: npm run install:frontend -- [skills-directory]");
    if (extra.length || destination !== "--help") process.exitCode = 1;
    return;
  }

  const target = resolve(destination ?? join(homedir(), ".agents", "skills"));
  const copies = skills.map(name => ({
    name,
    source: join(import.meta.dirname, "..", "skills", name),
    target: join(target, name)
  }));

  for (const copy of copies) {
    copy.exists = Boolean(lstatSync(copy.target, { throwIfNoEntry: false }));
    if (copy.exists && !sameFolder(copy.source, copy.target)) {
      throw new Error("Existing skill differs: " + copy.target + ". Choose a different skills directory or back up the existing skill before reinstalling.");
    }
  }

  mkdirSync(target, { recursive: true });
  for (const copy of copies) {
    if (copy.exists) {
      console.log("Already installed: " + copy.name);
      continue;
    }
    mkdirSync(copy.target);
    try {
      for (const entry of readdirSync(copy.source)) {
        cpSync(join(copy.source, entry), join(copy.target, entry), { recursive: true, force: false, errorOnExist: true });
      }
    } catch (error) {
      rmSync(copy.target, { recursive: true, force: true });
      throw error;
    }
    console.log("Installed " + copy.name + " → " + copy.target);
  }
}

try {
  install();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
