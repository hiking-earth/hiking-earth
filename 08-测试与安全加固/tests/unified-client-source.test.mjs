import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {resolvePinnedClientSource} from '../../12-本地运行/scripts/pinned-client-source.mjs';

test('builds use the editable in-repository source and reject a second checkout', () => {
 const root = mkdtempSync(path.join(tmpdir(), 'hiking-source-'));
 try {
  assert.throws(() => resolvePinnedClientSource(root, {path: '02-前端多端/clients'}), /missing/);
  mkdirSync(path.join(root, '02-前端多端/clients/app'), {recursive: true});
  mkdirSync(path.join(root, '02-前端多端/clients/shared/design'), {recursive: true});
  writeFileSync(path.join(root, '02-前端多端/clients/app/package.json'), '{}');
  writeFileSync(path.join(root, '02-前端多端/clients/shared/design/palette.json'), '{}');
  assert.equal(resolvePinnedClientSource(root, {path: '02-前端多端/clients'}), path.join(root, '02-前端多端/clients'));
  writeFileSync(path.join(root, '02-前端多端/clients/app/package.json'), '{"modified":true}');
  assert.equal(resolvePinnedClientSource(root, {path: '02-前端多端/clients'}), path.join(root, '02-前端多端/clients'));
  assert.throws(() => resolvePinnedClientSource(root, {path: '../another-copy'}), /in-repository/);
  assert.throws(() => resolvePinnedClientSource(root, {path: '02-前端多端/clients'}, root), /External/);
 } finally { rmSync(root, {recursive: true, force: true}); }
});
