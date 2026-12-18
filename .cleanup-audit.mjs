import { build } from 'vite';
import { writeFileSync } from 'node:fs';
const seen = new Set();
await build({ build: {outDir:'.cleanup-check/before'}, plugins: [{ name: 'cleanup-audit', transform(code, id) { if (id.includes('/src/')) seen.add(id.split('?')[0]); } }] });
writeFileSync('.cleanup-check/used.json',JSON.stringify([...seen].sort(),null,2));
