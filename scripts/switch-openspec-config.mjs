import { copyFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const profile = process.argv[2];
const targetArg = process.argv[3];

const profileMap = {
  'spec-driven': 'config.spec-driven.yaml.example',
  'spec-driven-superpowers': 'config.spec-driven-superpowers.yaml.example'
};

if (!profile || !(profile in profileMap)) {
  console.error(
    'Usage: node scripts/switch-openspec-config.mjs <spec-driven|spec-driven-superpowers> [target-openspec-config]'
  );
  process.exit(1);
}

const root = process.cwd();
const sourcePath = path.join(root, 'profiles', profileMap[profile]);
const targetPath = targetArg
  ? path.resolve(root, targetArg)
  : path.join(root, 'openspec', 'config.yaml');

if (!existsSync(sourcePath)) {
  console.error(`OpenSpec profile not found: ${sourcePath}`);
  process.exit(1);
}

if (!existsSync(path.dirname(targetPath))) {
  console.error(`Target directory does not exist: ${path.dirname(targetPath)}`);
  process.exit(1);
}

copyFileSync(sourcePath, targetPath);
console.log(`Switched OpenSpec config to '${profile}'`);
console.log(`Source: ${sourcePath}`);
console.log(`Target: ${targetPath}`);
