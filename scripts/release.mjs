import { execFileSync } from 'node:child_process';
import { root } from './catalog.mjs';

const run = (cmd, args) => execFileSync(cmd, args, { cwd: root, stdio: 'inherit' });
const status = execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' });
if (status.trim()) throw Error('Commit source and catalog before deployment; dirty releases are forbidden.');
run('npm', ['run', 'build']);
run('npx', ['--no-install', 'wrangler', 'deploy']);
