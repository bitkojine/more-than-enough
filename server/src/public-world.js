/* Public admission belongs to exactly one existing crystal world.
 * The deployment pins its SHA-256, not a secret invite or a player key.
 * Other worlds, smoke rooms and moderator copies never inherit admission.
 */
import { LIMITS, ROOM_ID_RE, sha256Hex } from '../../src/net/protocol.js';
import * as Invites from './invites.js';
import { codeTag } from './audit.js';
const { DAY_MS } = Invites;

export const PUBLIC_DAILY_LIMIT = LIMITS.invitesPerDay;
const eligible = (room) => room.eco === 'crystal' && !room.copy && !room.smoke;

export async function isPublicWorld(id, hash) {
  return ROOM_ID_RE.test(id) && /^[0-9a-f]{64}$/.test(hash || '') && (await sha256Hex(id)) === hash;
}

// Return just the intended world, never the registry or any other room identifier.
export async function findPublicWorld(ids, hash) {
  for (const id of ids) if (await isPublicWorld(id, hash)) return id;
  return null;
}

export function prunePublicAdmissions(room, now) {
  for (const [visitor, times] of room.publicAdmissions) {
    const active = times.filter((time) => now - time < DAY_MS);
    if (active.length === times.length) continue;
    if (active.length) room.publicAdmissions.set(visitor, active);
    else room.publicAdmissions.delete(visitor);
    room.dirty.meta = true;
  }
}

// Only the Worker can supply this visitor tag, for the room whose hash matches.
// Keep no raw address, and discard short-lived tags on the normal room alarm.
export function admitPublic(room, visitor, now) {
  if (!eligible(room) || !/^[0-9a-f]{12}$/.test(visitor || '')) return false;
  prunePublicAdmissions(room, now);
  const recent = room.publicAdmissions.get(visitor) || [];
  if (recent.length >= PUBLIC_DAILY_LIMIT) return false;
  room.publicAdmissions.set(visitor, [...recent, now]);
  room.dirty.meta = true;
  return true;
}

function inviteFailure(room, id, inv, code, now) {
  if (inv && Invites.works(inv, now)) return null;
  room.audit(now, id, 'deny', { why: 'invite', code: codeTag(code) });
  return { error: 'invite', why: inv ? Invites.whyNot(inv, now) : undefined };
}

// The trusted Worker supplies publicVisitor only for the pinned world.
// A supplied invite still follows the original invite route and attribution.
export function admitNew(room, id, code, now, publicVisitor) {
  const direct = code === undefined && publicVisitor && eligible(room);
  const inv = typeof code === 'string' ? room.invites.get(code) : undefined;
  if (!direct) {
    const error = inviteFailure(room, id, inv, code, now);
    if (error) return error;
  }
  if (room.players.size >= LIMITS.players) {
    room.audit(now, id, 'deny', { why: 'full' });
    return { error: 'full' };
  }
  const host = inv ? room.players.get(inv.by) : null;
  const today = host ? Invites.broughtToday(host, now) : null;
  if (today === null && host) {
    room.audit(now, id, 'deny', { why: 'limit', code: codeTag(code) });
    return { error: 'invite', why: 'limit' };
  }
  if (publicVisitor && !admitPublic(room, publicVisitor, now)) {
    room.audit(now, id, 'deny', { why: 'publicLimit' });
    return { error: 'publicLimit' };
  }
  if (direct) return {};
  if (host) {
    host.brought = [...today, now];
    room.dirty.players.add(inv.by);
  }
  inv.uses++;
  room.dirty.meta = true;
  return { via: code, by: inv.by };
}

// Never read admission permission from the client's hello.
export async function publicVisitorFor(room, env, ws) {
  return room.eco === 'crystal' &&
    !room.copy &&
    !room.smoke &&
    (await isPublicWorld(room.id, env.PUBLIC_WORLD_HASH))
    ? (ws.deserializeAttachment() || {}).v
    : null;
}
