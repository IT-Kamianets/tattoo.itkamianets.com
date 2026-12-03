import { access, cp, mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const webDir = join(project, 'www');
const assetDirectories = ['flags', 'i18n', 'models'];
const entries = await readdir(project, { withFileTypes: true });
const webFiles = entries
  .filter((entry) => entry.isFile() && /\.(html|css|js|png|svg)$/i.test(entry.name))
  .map((entry) => entry.name);

for (const entry of ['index.html', ...assetDirectories]) {
  await access(join(project, entry));
}

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir);
for (const entry of [...webFiles, ...assetDirectories]) {
  await cp(join(project, entry), join(webDir, entry), { recursive: true });
}
