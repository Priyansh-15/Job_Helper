import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const path = new URL('../../packages/contracts/openapi.json', import.meta.url);
const api = JSON.parse(readFileSync(path, 'utf8'));
const routes = Object.entries(api.paths);

test('public catalog requires no session and accepts no profile fields', () => {
  const query = api.paths['/catalog/changes'].get;
  assert.deepEqual(query.parameters.map(p => p.name).sort(), ['cursor', 'limit', 'market']);
  assert.equal(query.requestBody, undefined);
  assert.deepEqual(query.security, []);
  assert.deepEqual(api.paths['/catalog/sources'].get.security, []);
});

test('private operations are session-bound and all writes declare both guards', () => {
  for (const [route, methods] of routes) {
    for (const [method, operation] of Object.entries(methods)) {
      if (route.startsWith('/me/')) assert.deepEqual(operation.security, [{ session: [] }]);
      if (method === 'get') continue;
      const headers = operation.parameters.filter(p => p.in === 'header' && p.required);
      assert.deepEqual(headers.map(p => p.name).sort(), ['Idempotency-Key', 'X-CSRF-Token']);
      assert.ok(operation.responses['409']);
    }
  }
  for (const key of ['GrantCommand', 'Command']) {
    const schema = api.components.schemas[key];
    assert.ok(schema.required.includes('expectedVersion'));
    assert.equal(schema.additionalProperties, false);
    assert.equal(schema.properties.owner, undefined);
  }
});

test('OpenAPI operation IDs are unique and every component reference resolves', () => {
  assert.equal(api.openapi, '3.1.1');
  const ops = routes.flatMap(([, methods]) => Object.values(methods));
  assert.equal(ops.length, 5);
  assert.equal(new Set(ops.map(op => op.operationId)).size, ops.length);
  for (const op of ops) assert.ok(op.responses['200']);
  const visit = item => {
    if (!item || typeof item !== 'object') return;
    if (item.$ref) {
      assert.match(item.$ref, /^#\/components\/schemas\//);
      const resolved = item.$ref.slice(2).split('/').reduce((v, part) => v?.[part], api);
      assert.ok(resolved, item.$ref);
    }
    Object.values(item).forEach(visit);
  };
  visit(api);
});
