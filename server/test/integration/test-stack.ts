import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const project = `cartly-test-${randomUUID()}`;

// Use the actual server image, but never the development network or volume.
async function compose(...args: string[]) {
  const { stdout } = await run(
    'docker',
    ['compose', '-f', 'docker-compose.yml', '-p', project, ...args],
    {
      cwd: resolve(__dirname, '../../..'),
      env: { ...process.env, CARTLY_DB_PORT: '0', CARTLY_API_PORT: '0' },
    },
  );
  return stdout.trim();
}

export async function startStack(): Promise<string> {
  await compose('up', '--build', '--wait', '--wait-timeout', '90', 'server');
  const address = await compose('port', 'server', '3000');
  if (!/^127\.0\.0\.1:\d+$/.test(address)) {
    throw new Error(`Unexpected test server address: ${address}`);
  }
  return `http://${address}`;
}

export async function stopStack() {
  await compose('down', '--volumes', '--rmi', 'local');
}
