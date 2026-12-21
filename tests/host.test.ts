import { describe, expect, it } from 'vitest';
import { Engine } from '../src/storage/engine';
import { Host, type Channel, type Locks } from '../src/storage/host';
import { makeEnv, row, edit } from './env';
/** In-process stand-ins for BroadcastChannel and Web Locks. */
function world() {
  const chans: { me: Channel; on: ((m: unknown) => void) | null }[] = [];
  const channel = (): Channel & { kill(): void } => { const e: { me: Channel; on: ((m: unknown) => void) | null } = { me: null as never, on: null }; const me = { post: (m: unknown) => { for (const c of chans) if (c !== e) queueMicrotask(() => c.on?.(structuredClone(m))); }, set onmessage(f: ((m: unknown) => void) | null) { e.on = f; }, get onmessage() { return e.on; }, kill: () => { chans.splice(chans.indexOf(e), 1); } }; e.me = me; chans.push(e); return me; };
  const q: { own: () => Promise<void>; lost: () => void }[] = []; let cur: (typeof q)[0] | null = null;
  const next = () => { cur = q.shift() ?? null; void cur?.own(); };
  const locks: Locks = { hold: (_n, steal, own, lost) => { const r = { own, lost }; if (steal) { cur?.lost(); cur = r; void own(); } else { q.push(r); if (!cur) next(); } } };
  return { channel, locks, release: next };
}
const c = { kind: 'text' as const, title: 'a', text: '', tags: [], source: '', date: '', uses: 0 };
describe('single writer across tabs', () => {
  it('second tab works through the first, then takes over when it closes', async () => {
    const e = await makeEnv('sqlite'), w = world(); const ch1 = w.channel(), ch2 = w.channel();
    const h1 = new Host(new Engine(e.env), ch1, w.locks), h2 = new Host(new Engine(e.env), ch2, w.locks); await Promise.resolve();
    expect([h1.leader, h2.leader]).toEqual([true, false]);
    const seen: string[] = []; h2.onEvent = (x) => seen.push(x.t);
    const s1 = await h1.call('start', []), s2 = await h2.call('start', []); expect(s2).toEqual(s1);
    const r = row('clip', c); await h1.call('commit', [{ puts: [{ row: r, expect: 0 }] }, 'x1']); await new Promise((f) => setTimeout(f, 5)); expect(seen).toContain('changed');
    await expect(h2.call('commit', [{ puts: [{ row: edit(edit(r, { title: 'z' }), {}), expect: 9 }] }, 'x2'])).rejects.toMatchObject({ name: 'ConflictError', id: r.id });
    ch1.kill(); const late = h2.call('commit', [{ puts: [{ row: edit(r, { title: 'b' }), expect: 1 }] }, 'x3']); w.release(); await late;
    expect(h2.leader).toBe(true); expect(((await h2.call('snapshot', [])) as { rows: { id: string; d: { title?: string } }[] }).rows.find((x) => x.id === r.id)!.d.title).toBe('b');
  });
  it('rejects unknown methods', async () => { const e = await makeEnv('idb'), w = world(); const h = new Host(new Engine(e.env), w.channel(), w.locks); await expect(h.call('constructor', [])).rejects.toThrow('UnknownMethod'); });
});
