import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const calculateHash = async () => {
  const filePath = join(__dirname, 'files', 'fileToCalculateHashFor.txt');
  
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256');
    const readStream = createReadStream(filePath);
    
    readStream.on('data', (chunk) => {
      hash.update(chunk);
    });
    
    readStream.on('end', () => {
      const hexHash = hash.digest('hex');
      console.log(hexHash);
      resolve(hexHash);
    });
    
    readStream.on('error', (err) => {
      reject(err);
    });
  });
};

await calculateHash();
