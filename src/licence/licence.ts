/**
 * Trial days and the licence key of this browser. Kept apart from the records on purpose: a backup never carries a key,
 * restoring one never changes the trial, and nothing in this file can touch a record.
 */
import { checkKey, machineCodeFrom, type KeyState } from './vendor/license.mjs';
import { LICENCE, type LicenceConfig } from './config';
import { daysBetween, localDate } from '../core/text';

export type KeyProblem = 'format' | 'prefix' | 'signature' | 'wrong_machine' | 'wrong_domain' | 'expired' | 'clock' | 'cannotCheck';
export interface LicenceState {
  /** off: not set up, the app is simply open. */
  mode: 'off' | 'trial' | 'key' | 'ended'; locked: boolean; device: string; contact: string;
  /** Days left with today counted. null: no end. */
  left: number | null; expires: string; customer: string;
  /** Why the saved key does not count. */
  problem: KeyProblem | null;
}
export interface Saved { v: 1; n: number; id: string; start: string; seen: string; used: Record<string, number>; key: string; ok: boolean }
export interface LicenceStore { read(): Promise<Saved[]>; write(s: Saved): Promise<void> }

const NAME = 'buildpocket-licence';
const idb = <T,>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => new Promise<T>((ok, no) => {
  const timer = setTimeout(() => no(new Error('timeout')), 3000), o = indexedDB.open(NAME, 1); o.onupgradeneeded = () => { o.result.createObjectStore('s'); }; o.onerror = () => no(o.error);
  o.onsuccess = () => { const d = o.result; const t = d.transaction('s', mode), r = f(t.objectStore('s')); t.oncomplete = () => { clearTimeout(timer); d.close(); ok(r.result); }; t.onerror = t.onabort = () => { clearTimeout(timer); d.close(); no(t.error); }; };
});
const sound = (x: unknown): x is Saved => { const s = x as Saved; return !!s && s.v === 1 && /^[0-9a-f]{32}$/.test(s.id) && /^\d{4}-\d\d-\d\d$/.test(s.start) && typeof s.used === 'object' && typeof s.key === 'string'; };
/** Two copies, so that losing one of them does not cost the customer the device code and with it the key. */
export const browserStore: LicenceStore = {
  async read() { const l: unknown[] = []; try { l.push(JSON.parse(localStorage.getItem(NAME) ?? 'null')); } catch { /* the other copy */ } try { l.push(await idb('readonly', (s) => s.get('s'))); } catch { /* the other copy */ } return l.filter(sound); },
  async write(s) { try { localStorage.setItem(NAME, JSON.stringify(s)); } catch { /* the other copy */ } try { await idb('readwrite', (o) => o.put(s, 's')); } catch { /* the other copy */ } },
};
export const configured = (c: LicenceConfig) => /^[A-Z0-9]+$/.test(c.prefix) && /^[0-9a-fA-F]{64}$/.test(c.publicKey);
/** Keys travel through chat apps, which add spaces, line breaks, hidden marks and long dashes. */
export const tidyKey = (s: string) => s.replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff\s]/g, '').replace(/[\u2010-\u2015\u2212]/g, '-').toUpperCase();
const OFF: LicenceState = { mode: 'off', locked: false, device: '', contact: '', left: null, expires: '', customer: '', problem: null };
const newId = () => [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');

export function makeLicence(cfg: LicenceConfig, store: LicenceStore, now: () => Date = () => new Date(), check: typeof checkKey = checkKey) {
  let state = OFF; const subs = new Set<() => void>(); let line: Promise<unknown> = Promise.resolve();
  const serial = <T,>(f: () => Promise<T>): Promise<T> => { const p = line.then(f, f); line = p.catch(() => {}); return p; };
  const today = () => { const d = localDate(now()); return d < cfg.since ? cfg.since : d; };
  const load = async (): Promise<Saved> => {
    const l = (await store.read()).sort((a, b) => b.n - a.n), s = l[0], day = today();
    if (!s) return { v: 1, n: 0, id: newId(), start: day, seen: '', used: {}, key: '', ok: false };
    return { ...s, start: l.reduce((m, x) => (x.start < m ? x.start : m), s.start), used: { ...s.used } };
  };
  /** Days are counted by the calendar and by days of use, whichever is more. Turning the clock back therefore gains nothing lasting, and a clock that was wrong for a while does no lasting harm. */
  const judge = async (s: Saved, key: string, device: string): Promise<{ r: KeyState | null; problem: KeyProblem | null }> => {
    let r: KeyState; try { r = await check(key, { prefix: cfg.prefix, publicKey: cfg.publicKey, machineCode: device, today: today() }); } catch { return { r: null, problem: 'cannotCheck' }; }
    if (!r.valid) return { r, problem: r.reason as KeyProblem }; const l = r.licence!;
    if (l.expires_on && (s.used[l.licence_id] ?? 0) > daysBetween(l.issued_on, l.expires_on) + 2) return { r, problem: 'expired' }; return { r, problem: null };
  };
  const settle = async (s: Saved, first = false) => {
    const day = today(), device = await machineCodeFrom(cfg.prefix, 'browser', s.id), base = { device, contact: cfg.contact, customer: '', expires: '' }; const fresh = s.seen !== day; let dirty = first || fresh || s.n === 0; s.seen = day;
    if (fresh) s.used.trial = Math.min((s.used.trial ?? 0) + 1, 9999);
    let problem: KeyProblem | null = null, l: KeyState['licence'] = null;
    if (s.key) {
      const j = await judge(s, s.key, device); problem = j.problem; l = j.r?.licence ?? null; if (fresh && l) s.used[l.licence_id] = (s.used[l.licence_id] ?? 0) + 1;
      if (problem === 'cannotCheck' && s.ok) problem = null; // it was accepted here before: a browser fault must not shut a customer out
      if (!problem && !s.ok) { s.ok = true; dirty = true; }
    }
    if (dirty) { s.n++; await store.write(s); }
    const gone = Math.max(daysBetween(s.start, day), (s.used.trial ?? 1) - 1, 0), left = cfg.trialDays - gone;
    const about = { ...base, expires: l?.expires_on ?? '', customer: l?.customer ?? '', problem };
    if (s.key && !problem) state = { ...about, mode: 'key', locked: false, left: l?.expires_on ? daysBetween(day, l.expires_on) + 1 : null };
    else if (left > 0) state = { ...about, mode: 'trial', locked: false, left };
    else state = { ...about, mode: 'ended', locked: cfg.afterTrial === 'lock', left: 0 };
    for (const f of subs) f();
  };
  return {
    get: () => state, subscribe: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; },
    /** Reads the saved state again and counts the day. Never throws: a fault here must not keep anyone from their records. */
    refresh: () => serial(async () => { if (!configured(cfg)) return; try { await settle(await load()); } catch { /* the last known state stays */ } }),
    /** Keeps a key only when it is good. A key that is refused changes nothing. */
    enter: (text: string) => serial(async (): Promise<{ problem: KeyProblem | null; expires: string }> => {
      const s = await load(), key = tidyKey(text); if (!key) return { problem: 'format', expires: '' }; const j = await judge(s, key, await machineCodeFrom(cfg.prefix, 'browser', s.id));
      if (j.problem) return { problem: j.problem, expires: j.r?.licence?.expires_on ?? '' };
      s.key = key; s.ok = true; const id = j.r!.licence!.licence_id; s.used[id] ??= 1; await settle(s, true); return { problem: null, expires: j.r!.licence!.expires_on };
    }),
  };
}
export type LicenceService = ReturnType<typeof makeLicence>;
let live = makeLicence(LICENCE, browserStore);
export const licence = { get: () => live.get(), subscribe: (f: () => void) => live.subscribe(f), refresh: () => live.refresh(), enter: (k: string) => live.enter(k), /** Tests put their own product and clock here. */ use: (s: LicenceService) => { live = s; } };
