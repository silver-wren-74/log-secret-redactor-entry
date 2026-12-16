import fs from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inDir).find((f) => f.endsWith('.in'));
// latin1 round-trip: patterns are ASCII-only and \b is ASCII \w, so bytes
// outside matches are preserved exactly without UTF-8 decode/encode cost.
let text = fs.readFileSync(inDir + '/' + name, 'latin1');
if (text.includes('_'))
  text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (text.includes('@'))
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
fs.writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', text, 'latin1');
