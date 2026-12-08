// Local classroom demo. Requires Node.js 22+, npm, Docker and Docker Compose.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { setTimeout as pause } from 'node:timers/promises';

function run(command, args, options = {}) {
  execFileSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' && command === 'npm', ...options });
}

if (!existsSync('.env')) {
  const template = readFileSync('.env.example', 'utf8');
  writeFileSync('.env', template.replace('replace-with-a-random-secret', randomBytes(32).toString('hex')), { mode: 0o600, flag: 'wx' });
}
if (!/^DATABASE_URL="mongodb:\/\/localhost:27017\/cs4032_movies\?replicaSet=rs0"$/m.test(readFileSync('.env', 'utf8'))) {
  throw new Error('This demo launcher seeds the bundled local database only. For Atlas use the README setup.');
}
run('docker', ['compose', 'up', '-d', 'mongo']);
const initialize = 'try { rs.status() } catch (err) { if (err.code !== 94) throw err; rs.initiate({_id:"rs0", members:[{_id:0, host:"localhost:27017"}]}) }; quit(db.hello().isWritablePrimary ? 0 : 1)';
for (let attempt = 1; ; attempt++) {
  try {
    run('docker', ['compose', 'exec', '-T', 'mongo', 'mongosh', '--quiet', '--eval', initialize], { stdio: 'ignore' });
    break;
  } catch (error) {
    if (attempt >= 60) throw error;
    await pause(1000);
  }
}
run('npm', ['ci']);
for (const args of [['db','push'], ['db','seed']]) run('npm', ['exec', '--', 'prisma', ...args]);
run('npm', ['run', 'dev']);
