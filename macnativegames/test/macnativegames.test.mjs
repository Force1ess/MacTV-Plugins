import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {listNativeGames} from '../build/core.mjs';

test('delegates browse and search to the audited macnativegames native library', async () => {
  const calls = [];
  const fakeHost = {
    async library(service, input) {
      calls.push({service, input});
      return {items: [{id: 'org.macnativegames.totk', title: 'Tears of the Kingdom', subtitle: 'MacNativeGames · v1.4.3', overview: '', source: 'community.macnativegames', reference: 'org.macnativegames.totk', kind: 'video'}]};
    }
  };
  const page = await listNativeGames(fakeHost, 'search', {query: '  Zelda  ', page: '0'});
  assert.equal(page.items.length, 1);
  assert.deepEqual(calls, [{service: 'macnativegames', input: {query: 'Zelda', page: '0'}}]);
  await assert.rejects(() => listNativeGames(fakeHost, 'execute', {}));
});

test('installable manifest declares only the macnativegames native library with zero network domains', async () => {
  const manifest = JSON.parse(await readFile(new URL('../dist/manifest.json', import.meta.url), 'utf8'));
  assert.equal(manifest.id, 'community.macnativegames');
  assert.deepEqual(manifest.domains, []);
  assert.deepEqual(manifest.nativeLibraries, ['macnativegames']);
  assert.deepEqual(manifest.capabilities, ['browse', 'search', 'library']);
});

test('MacTV bundle runs inside isolated VM and calls host.library', async () => {
  const vm = await import('node:vm');
  let calledService = '';
  const context = vm.createContext({
    host: {
      async library(service, input) {
        calledService = service;
        return {items: [], query: input.query};
      }
    }
  });
  vm.runInContext(await readFile(new URL('../plugin.js', import.meta.url), 'utf8'), context);
  const res = JSON.parse(await vm.runInContext('plugin.handle("browse", {}).then(JSON.stringify)', context));
  assert.equal(calledService, 'macnativegames');
  assert.deepEqual(res.items, []);
  await assert.rejects(vm.runInContext('plugin.handle("resolve", {})', context));
});
