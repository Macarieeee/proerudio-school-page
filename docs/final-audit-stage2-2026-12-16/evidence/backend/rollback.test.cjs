const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, mkdirSync, rmSync } = require('node:fs');
const { resolve, join } = require('node:path');
const { randomBytes } = require('node:crypto');
const { tmpdir } = require('node:os');

test('private SQLite snapshot is consistent; compatible app rollback retains later intake and delivery states', () => {
  const account = mkdtempSync(join(tmpdir(), 'proerudio-rollback-'));
  const storage = join(account, 'private');
  const publicDir = join(account, 'public_html');
  try {
    mkdirSync(storage, {mode:0o700});
    mkdirSync(publicDir);
    const php = process.env.PHP_BINARY || 'php';
    const args = process.env.PHP_EXTENSION_DIR ? ['-d','extension_dir='+process.env.PHP_EXTENSION_DIR,'-d','extension=pdo_sqlite'] : [];
    const env = {...process.env, REGISTRATION_APP_DIR:resolve('backend/registration'), REGISTRATION_DATA_DIR:storage,
      REGISTRATION_DOCUMENT_ROOT:publicDir, REGISTRATION_SECRET:randomBytes(32).toString('hex')};
    const output = execFileSync(php, [...args, join(__dirname, 'rollback.php')], {encoding:'utf8', env});
    assert.equal(output,'ok');
  } finally { rmSync(account, {recursive:true, force:true}); }
});
