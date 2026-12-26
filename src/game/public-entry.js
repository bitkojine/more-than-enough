/* Fetch only the configured public world's address. An invite is never
 * created, sent or stored; the server decides whether admission is allowed. */
import { ROOM_ID_RE } from '../net/protocol.js';

export async function publicWorld(service, get = fetch) {
  if (!service) return null;
  try {
    const res = await get(service + '/rooms/public', {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return null;
    const d = await res.json();
    return typeof d.room === 'string' && ROOM_ID_RE.test(d.room) ? d.room : null;
  } catch {
    return null;
  }
}
