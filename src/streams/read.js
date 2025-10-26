import { createReadStream } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const read = async () => {
  const filePath = join(__dirname, 'files', 'fileToRead.txt');
  
  return new Promise((resolve, reject) => {
    const readStream = createReadStream(filePath);
    
    readStream.pipe(process.stdout);
    
    readStream.on('end', () => {
      resolve();
    });
    
    readStream.on('error', (err) => {
      reject(err);
    });
  });
};

await read();
