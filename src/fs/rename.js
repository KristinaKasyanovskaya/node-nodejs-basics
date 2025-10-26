import { rename as fsRename, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { constants } from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rename = async () => {
  const oldPath = join(__dirname, 'files', 'wrongFilename.txt');
  const newPath = join(__dirname, 'files', 'properFilename.md');
  
  try {
    await access(oldPath, constants.F_OK);
    
    try {
      await access(newPath, constants.F_OK);
      throw new Error('FS operation failed');
    } catch (err) {
      if (err.message === 'FS operation failed') {
        throw err;
      }
    }
    
    await fsRename(oldPath, newPath);
  } catch (err) {
    if (err.message === 'FS operation failed') {
      throw err;
    }
    throw new Error('FS operation failed');
  }
};

await rename();
