const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { execFileSync } = require('node:child_process');

it('persists and removes a record using a generated UUID', () => {
  const dir = mkdtempSync(join(tmpdir(), 'base-repository-'));
  try {
    const result = execFileSync(process.execPath, ['-e', `
      const { BaseRepository } = require(process.argv[1]);
      const users = new BaseRepository('users');
      const user = users.create({ name: 'fixture' });
      const record = users.getOne({ id: user.id });
      users.delete(user.id);
      console.log(JSON.stringify([record, users.getAll()]));
    `, require.resolve('../../repositories/baseRepository')], { cwd: dir });
    const [record, users] = JSON.parse(result);
    assert.match(record.id, /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/);
    assert.equal(record.name, 'fixture');
    assert.deepEqual(users, []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
