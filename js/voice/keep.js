// Where the recordings are kept: here in this browser (IndexedDB), and all of them as one file.
// The page beside the chat with Claude has its own place for them with the same functions: tools/recorder/keep.js
//   take: { id (the line), n (1, 2, 3: which try), text, blob, type, long (seconds of speech), from, to (where the speech starts and ends), at }
const db = () => new Promise((yes, no) => { const q = indexedDB.open('scienceexp-voice', 1); q.onupgradeneeded = () => q.result.createObjectStore('takes', { keyPath: 'id' }); q.onsuccess = () => yes(q.result); q.onerror = () => no(q.error); });
const run = async (mode, f) => { const d = await db(); return new Promise((yes, no) => { const x = d.transaction('takes', mode), q = f(x.objectStore('takes')); x.oncomplete = () => { d.close(); yes(q.result); }; x.onerror = x.onabort = () => { d.close(); no(x.error); }; }); };
export const name = t => (t.n > 1 ? `${t.id}_${t.n}` : t.id);
export const all = async () => (await run('readonly', s => s.getAll())).map(({ line, ...t }) => ({ n: 1, ...t, id: line || t.id }));
export const put = t => { navigator.storage?.persist?.().catch(() => false); return run('readwrite', s => s.put({ ...t, line: t.id, id: name(t) })); };      // persist: asks the browser not to clear them
export const sound = async t => t.blob;

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = b => { let c = ~0; for (const x of b) c = TABLE[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
// a zip without compression: sound is compressed already
export async function pack(takes) {
  const ends = t => (/mp4|aac/.test(t.type) ? 'm4a' : /ogg/.test(t.type) ? 'ogg' : 'webm'), list = takes.map(t => ({ id: t.id, file: `${t.id}.${ends(t)}`, text: t.text, long: t.long, from: t.from, to: t.to, at: t.at }));
  const files = [['script.json', new TextEncoder().encode(JSON.stringify(list, null, 1))], ...await Promise.all(takes.map(async (t, i) => [list[i].file, new Uint8Array(await t.blob.arrayBuffer())]))];
  const out = [], dir = []; let at = 0;
  for (const [name, data] of files) {
    const n = new TextEncoder().encode(name), sum = crc(data), head = (sig, more) => { const v = new DataView(new ArrayBuffer(sig === 0x04034b50 ? 30 : 46)); v.setUint32(0, sig, true); more(v); return new Uint8Array(v.buffer); };
    const both = (v, o) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint32(o + 10, sum, true); v.setUint32(o + 14, data.length, true); v.setUint32(o + 18, data.length, true); v.setUint16(o + 22, n.length, true); };
    out.push(head(0x04034b50, v => both(v, 4)), n, data);
    const here = at; dir.push(head(0x02014b50, v => { v.setUint16(4, 20, true); both(v, 6); v.setUint32(42, here, true); }), n); at += 30 + n.length + data.length;
  }
  const size = dir.reduce((s, b) => s + b.length, 0), end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
  return new Blob([...out, ...dir, new Uint8Array(end.buffer)], { type: 'application/zip' });
}
