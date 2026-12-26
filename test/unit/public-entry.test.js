import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../../src/net/protocol.js';
import { Room } from '../../server/src/room.js';
import {
  findPublicWorld,
  publicVisitorFor,
  prunePublicAdmissions,
  PUBLIC_DAILY_LIMIT
} from '../../server/src/public-world.js';
import { route } from '../../server/src/routes.js';

const NOW = 1700000000000;
const visitor = 'abcdef123456';
async function make(eco = 'crystal') {
  const id = P.randomRoomId(),
    key = P.randomHex(32),
    r = new Room(id, NOW);
  assert.equal(
    await r.init(
      JSON.stringify({
        t: 'create',
        key,
        world: { seed: 42, mods: [], props: [], ext: [] },
        pos: { x: 0.5, y: 0.5, z: 0 },
        eco
      }),
      NOW
    ),
    null
  );
  return { r, id, key, hash: await P.sha256Hex(id) };
}
const ws = { deserializeAttachment: () => ({ v: visitor }) };
const cap = async (r, hash) => ({
  crystal: true,
  publicVisitor: await publicVisitorFor(r, { PUBLIC_WORLD_HASH: hash }, ws)
});

test('direct admissions only match the pinned public crystal world; invites, old rooms and copies stay private', async () => {
  const a = await make(),
    b = await make(),
    old = await make('old');
  assert.equal(await findPublicWorld([b.id, a.id], a.hash), a.id);
  assert.equal(await findPublicWorld([b.id], a.hash), null);
  const key = P.randomHex(32);
  assert.equal(
    (await b.r.join(key, undefined, NOW, undefined, await cap(b.r, a.hash))).error,
    'invite'
  );
  assert.equal(
    (await old.r.join(key, undefined, NOW, undefined, await cap(old.r, old.hash))).error,
    'invite'
  );
  assert.equal(
    (await a.r.join(key, undefined, NOW)).error,
    'invite',
    'client cannot declare public access'
  );
  const entered = await a.r.join(key, undefined, NOW, undefined, await cap(a.r, a.hash));
  assert.ok(entered.welcome);
  assert.equal(a.r.players.get(entered.id).via, undefined);
  assert.equal(a.r.players.size, 2);
  assert.equal(
    (await a.r.join(key, undefined, NOW, undefined, await cap(a.r, a.hash))).id,
    entered.id
  );
  a.r.smoke = true;
  assert.equal(
    (await a.r.join(P.randomHex(32), undefined, NOW, undefined, await cap(a.r, a.hash))).error,
    'invite'
  );
  a.r.smoke = false;
  a.r.copy = { key: 'other', as: entered.id };
  assert.equal(
    (await a.r.join(P.randomHex(32), undefined, NOW, undefined, await cap(a.r, a.hash))).error,
    'invite'
  );
});

test('public new character budget survives restore, exempts a known key, prunes expired tags, and never exceeds capacity', async () => {
  const a = await make(),
    grant = await cap(a.r, a.hash),
    first = P.randomHex(32);
  for (let i = 0; i < PUBLIC_DAILY_LIMIT; i++)
    assert.ok(
      (await a.r.join(i === 0 ? first : P.randomHex(32), undefined, NOW, undefined, grant)).id
    );
  const r = Room.restore(a.id, a.r.entries(), NOW);
  assert.equal(
    (await r.join(P.randomHex(32), undefined, NOW, undefined, grant)).error,
    'publicLimit'
  );
  assert.ok((await r.join(first, undefined, NOW, undefined, grant)).id);
  prunePublicAdmissions(r, NOW + 86400000);
  assert.equal(r.publicAdmissions.size, 0);
  assert.ok((await r.join(P.randomHex(32), undefined, NOW + 86400000, undefined, grant)).id);
  for (let i = r.players.size; i < P.LIMITS.players; i++)
    r.players.set('mock-' + i, { c: i, st: 'offline' });
  assert.equal(
    (await r.join(P.randomHex(32), undefined, NOW + 86400000, undefined, grant)).error,
    'full'
  );
});

test('public discovery reveals only pinned room and aggregate occupancy, rejects wrong origin, fails closed if missing or not crystal', async () => {
  const a = await make(),
    b = await make();
  const origin = 'https://play.example';
  let brief = { id: a.id, eco: 'crystal', players: 5, online: 2, seed: 123, secret: 'never' };
  const ns = (obj) => ({ idFromName: (n) => n, get: () => obj });
  const env = {
    PUBLIC_WORLD_HASH: a.hash,
    ALLOWED_ORIGINS: origin,
    REGISTRY: ns({ list: async () => [b.id, a.id] }),
    ROOMS: ns({ summary: async () => brief })
  };
  const get = (o) =>
    new Request('https://rooms.example/rooms/public', { headers: o ? { Origin: o } : {} });
  assert.equal((await route(get('https://other.example'), env)).status, 403);
  const response = await route(get(origin), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { room: a.id, online: 2, full: false });
  brief.players = P.LIMITS.players;
  assert.equal((await (await route(get(origin), env)).json()).full, true);
  brief.eco = 'old';
  assert.equal((await route(get(origin), env)).status, 503);
  assert.equal((await route(get(origin), { ...env, PUBLIC_WORLD_HASH: b.hash })).status, 503);
});
