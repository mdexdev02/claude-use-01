/* 한성잇! 시제품을 Vercel에 올리고, 내 Vercel 계정으로 로그인한 사람만 열게 잠근다. */
import { spawnSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const cwd = dirname(fileURLToPath(import.meta.url));
const NAME = 'hansungit';
const vercel = (args, quiet) => spawnSync('npx', ['-y', 'vercel@latest', ...args], {
  cwd, shell: process.platform === 'win32', stdio: quiet ? 'ignore' : 'inherit',
}).status === 0;
const stop = m => { console.error('\n멈췄습니다. ' + m); process.exit(1); };

console.log('1/4 로그인 확인');
if (!vercel(['whoami'], true) && !vercel(['login'])) stop('로그인이 끝나지 않았습니다. 같은 명령을 다시 붙여넣어 주세요.');

console.log('\n2/4 프로젝트 준비 (이미 있으면 그대로 씁니다)');
vercel(['project', 'create', NAME], true);

console.log('\n3/4 나만 보기 잠금');
if (!vercel(['project', 'protection', 'enable', NAME, '--vercel-authentication', '--deployment-type', 'all']))
  stop('잠금을 켜지 못해서 올리지 않았습니다. 위에 나온 글자를 Claude에게 보내 주세요.');

console.log('\n4/4 올리기');
if (!vercel(['deploy', '--project', NAME, '--prod', '--yes'])) stop('위에 나온 글자를 Claude에게 보내 주세요.');
console.log('\n끝났습니다. 위의 Production 주소를 휴대폰에서 열고 같은 Vercel 계정으로 로그인하세요.');
