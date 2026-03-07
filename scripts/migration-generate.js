const { execSync } = require('child_process');

const bin =
  process.platform === 'win32'
    ? 'node_modules\\.bin\\typeorm-ts-node-commonjs.cmd'
    : './node_modules/.bin/typeorm-ts-node-commonjs';

const name = process.argv[2];
if (!name) {
  console.error('Please provide a migration name');
  process.exit(1);
}

execSync(
  `${bin} migration:generate ./src/db/migrations/${name} -d ./src/db/data-source.ts`,
  { stdio: 'inherit' },
);
