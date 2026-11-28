// Copies the generated Payload types from the API repo into this site.
//   pnpm types:sync
//   PAYLOAD_TYPES_PATH=/path/to/payload-types.ts pnpm types:sync
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const source = resolve(process.env.PAYLOAD_TYPES_PATH ?? '../personal-portfolio-api/src/payload-types.ts');
const target = resolve('src/data/types/payload-types.ts');

const generated = await readFile(source, 'utf8');
// The trailing `declare module 'payload'` augmentation needs the payload package, which this site doesn't install.
const stripped = generated.replace(/\n*declare module 'payload' \{[\s\S]*?\n\}\s*$/, '\n');

await mkdir(dirname(target), { recursive: true });
await writeFile(target, `// Synced from ${process.env.PAYLOAD_TYPES_PATH ? 'PAYLOAD_TYPES_PATH' : 'personal-portfolio-api'} by \`pnpm types:sync\`. Do not edit.\n${stripped}`);
console.log(`Wrote ${target}`);
