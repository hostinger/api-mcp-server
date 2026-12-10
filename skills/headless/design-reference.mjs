#!/usr/bin/env node
// Hostinger Headless design reference: prints one public design guide, fetched at a pinned commit and
// printed only when its SHA-256 matches the hash below, so a changed or hacked upstream can't change
// what the agent reads.
//
//   node design-reference.mjs <name>
//
// Exit 0 with the guide on stdout and its source and licence on stderr; 1 when the fetch failed or the
// hash differs (the reason on stderr: go on without it); 2 when <name> isn't on the list below
// (nothing is fetched).

import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const raw = (repo, commit, file) => `https://raw.githubusercontent.com/${repo}/${commit}/${file}`;

export const REFERENCES = {
  'frontend-design': {
    url: raw('anthropics/skills', 'c82f95bc9d46711013adb11f692bcd915f559ce0', 'skills/frontend-design/SKILL.md'),
    sha256: 'd91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3',
    license: 'Apache-2.0',
  },
  'web-interface-guidelines': {
    url: raw('vercel-labs/web-interface-guidelines', '434b7f91364665f2f733b310ec54809bf8f37937', 'AGENTS.md'),
    sha256: '35411b4a2dcfa651fd33706a92cc860947364b521643107fbf3116abe3826d44',
    license: 'MIT',
  },
  'taste-skill': {
    url: raw('Leonxlnx/taste-skill', '952435f63acece7d2fcb4b4d3c1786c1c43603e0', 'skills/taste-skill/SKILL.md'),
    sha256: '0c7a5852a5217be79cab422c6d58329b776f0c25bd6da8a7a01707ce75be6206',
    license: 'MIT',
  },
  hallmark: {
    url: raw('Nutlope/hallmark', '04977e15f3dfd6ee4b74c887dac3eb52665d6c92', 'skills/hallmark/SKILL.md'),
    sha256: '25a1ff92d925b2389e8409f42fb8ad7e033fceca8b5d1f07ed4ca4c28da53dc3',
    license: 'MIT',
  },
};

// Resolves to the guide's text, or rejects with why it can't be used.
export async function readReference({ url, sha256 }, fetchImpl = fetch) {
  const response = await fetchImpl(url, { signal: AbortSignal.timeout(30_000) }).catch((e) => {
    throw new Error(`fetch failed: ${e.message}`);
  });
  if (!response.ok) throw new Error(`fetch failed: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== sha256) throw new Error(`hash mismatch: expected ${sha256}, got ${actual}`);
  return bytes.toString('utf8');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const name = process.argv[2];
  const entry = Object.hasOwn(REFERENCES, name ?? '') ? REFERENCES[name] : null;
  if (!entry) {
    process.stderr.write(`design-reference: "${name ?? ''}" is not on the list; use one of: ${Object.keys(REFERENCES).join(', ')}\n`);
    process.exit(2);
  }
  try {
    process.stdout.write(await readReference(entry));
    process.stderr.write(`design-reference: ${name} from ${entry.url} (${entry.license})\n`);
  } catch (e) {
    process.stderr.write(`design-reference: ${name} skipped: ${e.message}\n`);
    process.exit(1);
  }
}
