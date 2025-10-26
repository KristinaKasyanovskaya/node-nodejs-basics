import { createWriteStream } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const write = async () => {
  const filePath = join(__dirname, 'files', 'fileToWrite.txt');
  
  return new Promise((resolve, reject) => {
    const writeStream = createWriteStream(filePath);
    
    process.stdin.pipe(writeStream);
    
    writeStream.on('finish', () => {
      resolve();
    });
    
    writeStream.on('error', (err) => {
      reject(err);
    });
    
    process.stdin.on('error', (err) => {
      reject(err);
    });
  });
};

await write();
