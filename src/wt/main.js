import { Worker } from 'node:worker_threads';
import { cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const performCalculations = async () => {
  const numCPUs = cpus().length;
  const workerPath = join(__dirname, 'worker.js');
  
  const workers = [];
  
  for (let i = 0; i < numCPUs; i++) {
    const workerPromise = new Promise((resolve) => {
      const worker = new Worker(workerPath, { workerData: 10 + i });
      
      worker.on('message', (message) => {
        resolve(message);
        worker.terminate();
      });
      
      worker.on('error', () => {
        resolve({ status: 'error', data: null });
        worker.terminate();
      });
      
      worker.on('exit', (code) => {
        if (code !== 0) {
          resolve({ status: 'error', data: null });
        }
      });
    });
    
    workers.push(workerPromise);
  }
  
  const results = await Promise.all(workers);
  console.log(results);
};

await performCalculations();
