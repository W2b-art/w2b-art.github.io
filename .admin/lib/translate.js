/* Machine translation for the local admin tool (titles and site texts).
   DeepL if config.deeplApiKey is set (optional, his own key), else the
   free keyless MyMemory API. MyMemory refuses requests over 500 bytes, so
   longer texts are cut at sentence boundaries and stitched back together
   with their original line breaks. The result is only ever a suggestion
   shown in the form: nothing is saved until Save is pressed. */
'use strict';

const CODES = { en: 'EN', fr: 'FR', es: 'ES' };
const MAX_CHUNK = 400;

function splitText(text, max) {
  max = max || MAX_CHUNK;
  const out = []; // [{ text, translate }]
  for (const part of text.split(/(\s*\n\s*)/)) {
    if (!part) continue;
    if (!part.trim()) { out.push({ text: part, translate: false }); continue; }
    if (part.length <= max) { out.push({ text: part, translate: true }); continue; }
    const pieces = [];
    for (const sentence of part.split(/(?<=[.!?…])\s+/)) {
      if (sentence.length <= max) { pieces.push(sentence); continue; }
      let line = '';
      for (const word of sentence.split(' ')) {
        if (line && (line + ' ' + word).length > max) { pieces.push(line); line = word; }
        else line = line ? line + ' ' + word : word;
      }
      if (line) pieces.push(line);
    }
    let chunk = '';
    const flush = () => {
      if (!chunk) return;
      if (out.length && out[out.length - 1].translate) out.push({ text: ' ', translate: false });
      out.push({ text: chunk, translate: true });
      chunk = '';
    };
    for (const piece of pieces) {
      if (chunk && (chunk + ' ' + piece).length > max) flush();
      chunk = chunk ? chunk + ' ' + piece : piece;
    }
    flush();
  }
  return out;
}

function decodeEntities(s) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
  return s.replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos);/gi, (m, e) => {
    if (e[0] !== '#') return named[e.toLowerCase()];
    const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return String.fromCodePoint(n);
  });
}

async function myMemory(text, from, to) {
  const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + encodeURIComponent(from + '|' + to);
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('MyMemory error ' + r.status);
  const j = await r.json();
  const out = j.responseData && j.responseData.translatedText;
  // on quota or length errors MyMemory puts the error message where the translation goes
  if (Number(j.responseStatus) !== 200 || !out || /^MYMEMORY WARNING/i.test(out)) {
    throw new Error('MyMemory: ' + (j.responseDetails || out || 'no translation returned'));
  }
  return decodeEntities(out);
}

async function deepL(text, from, to, key) {
  const host = /:fx$/.test(key) ? 'api-free.deepl.com' : 'api.deepl.com';
  const r = await fetch('https://' + host + '/v2/translate', {
    method: 'POST',
    headers: { 'Authorization': 'DeepL-Auth-Key ' + key, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ text, source_lang: CODES[from], target_lang: CODES[to] }),
    signal: AbortSignal.timeout(20000)
  });
  if (!r.ok) throw new Error('DeepL API error ' + r.status);
  const j = await r.json();
  return j.translations[0].text;
}

async function translateOne(text, from, to, config) {
  if (config && config.deeplApiKey) return deepL(text, from, to, config.deeplApiKey);
  let out = '';
  for (const part of splitText(text)) out += part.translate ? await myMemory(part.text, from, to) : part.text;
  return out;
}

async function translateAll(text, from, targets, config) {
  const out = {};
  for (const to of targets) out[to] = await translateOne(text, from, to, config);
  return out;
}

module.exports = { translateAll, translateOne, splitText, decodeEntities, CODES };
