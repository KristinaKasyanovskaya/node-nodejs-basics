import { Transform } from 'node:stream';

const transform = async () => {
  return new Promise((resolve, reject) => {
    const reverseTransform = new Transform({
      transform(chunk, encoding, callback) {
        const reversed = chunk.toString().split('').reverse().join('');
        callback(null, reversed);
      }
    });
    
    process.stdin.pipe(reverseTransform).pipe(process.stdout);
    
    process.stdin.on('end', () => {
      resolve();
    });
    
    process.stdin.on('error', (err) => {
      reject(err);
    });
    
    reverseTransform.on('error', (err) => {
      reject(err);
    });
    
    process.stdout.on('error', (err) => {
      reject(err);
    });
  });
};

await transform();
