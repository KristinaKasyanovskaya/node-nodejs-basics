import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const read = async () => {
  const filePath = join(__dirname, 'files', 'fileToRead.txt');
  
  try {
    const content = await readFile(filePath, 'utf-8');
    console.log(content);
  } catch {
    throw new Error('FS operation failed');
  }
};

await read();
