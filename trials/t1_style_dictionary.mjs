import StyleDictionary from 'style-dictionary';
import fs from 'node:fs';
const sd = new StyleDictionary({ source: ['tokens/*.json'], platforms: {
  css: { transformGroup: 'css', buildPath: 'out/', files: [{ destination: 'tokens.css', format: 'css/variables' }] },
  js: { transformGroup: 'js', buildPath: 'out/', files: [{ destination: 'tokens.mjs', format: 'javascript/es6' }] },
  json: { transformGroup: 'js', buildPath: 'out/', files: [{ destination: 'tokens.flat.json', format: 'json/flat' }] } } });
await sd.buildAllPlatforms();
const css = fs.readFileSync('out/tokens.css','utf8');
const n = (css.match(/--[a-z0-9-]+:/g)||[]).length;
const odd = Object.entries(JSON.parse(fs.readFileSync('out/tokens.flat.json','utf8'))).filter(([k,v])=>k.startsWith('Space')&&parseInt(v)%2);
const res = { tool:'style-dictionary', vars:n, hasPrimary: css.includes('--color-primary: #2ec4f0'), oddSpacing: odd.length, pass: n===17 && odd.length===0 };
fs.writeFileSync('t1_result.json', JSON.stringify(res,null,2)); console.log(JSON.stringify(res));
