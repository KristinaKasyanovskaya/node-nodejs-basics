import { cp, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { constants } from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const copy = async () => {
  const sourceDir = join(__dirname, 'files');
  const destDir = join(__dirname, 'files_copy');
  
  try {
    await access(sourceDir, constants.F_OK);
    
    try {
      await access(destDir, constants.F_OK);
      throw new Error('FS operation failed');
    } catch (err) {
      if (err.message === 'FS operation failed') {
        throw err;
      }
    }
    
    await cp(sourceDir, destDir, { recursive: true });
  } catch (err) {
    if (err.message === 'FS operation failed') {
      throw err;
    }
    throw new Error('FS operation failed');
  }
};

await copy();
