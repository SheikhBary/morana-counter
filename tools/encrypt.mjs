// Usage: COUNTER_PASSWORD=... node tools/encrypt.mjs numbers.json site/data.enc.json
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
const [,, inFile, outFile] = process.argv;
const pw = process.env.COUNTER_PASSWORD;
if (!pw) { console.error('COUNTER_PASSWORD not set'); process.exit(1); }
const plain = new TextEncoder().encode(readFileSync(inFile, 'utf8'));
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
const b64 = (u) => Buffer.from(u).toString('base64');
writeFileSync(outFile, JSON.stringify({ v: 1, iter: 250000, salt: b64(salt), iv: b64(iv), data: b64(ct) }));
console.log('wrote', outFile);
