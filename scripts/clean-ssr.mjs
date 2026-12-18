// Removes the previous server bundle before `vite build --ssr`, which can fail on Windows
// when it tries to empty a folder that is still locked.
import fs from 'node:fs';

fs.rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
