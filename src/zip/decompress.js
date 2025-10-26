import { createReadStream, createWriteStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pipeline } from 'node:stream/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const decompress = async () => {
  const inputPath = join(__dirname, 'files', 'archive.gz');
  const outputPath = join(__dirname, 'files', 'fileToCompress.txt');
  
  const readStream = createReadStream(inputPath);
  const gunzip = createGunzip();
  const writeStream = createWriteStream(outputPath);
  
  await pipeline(readStream, gunzip, writeStream);
};

await decompress();
