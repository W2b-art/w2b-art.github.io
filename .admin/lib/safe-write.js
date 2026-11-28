/* Last line of defence for every data write: never replace a file that parses
   with one that does not. A broken data file blanks the site on publish and
   blocks every further save in the admin. */
'use strict';

const fs = require('fs');
const vm = require('vm');

function syntaxError(file, content) {
  const scripts = [];
  if (/\.js$/i.test(file)) scripts.push(content);
  else if (/\.html$/i.test(file)) {
    for (const m of content.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/\bsrc\s*=/i.test(m[1]) || /type\s*=\s*["'](?!text\/javascript|application\/javascript)/i.test(m[1])) continue;
      scripts.push(m[2]);
    }
  }
  for (const code of scripts) {
    try { new vm.Script(code); } catch (e) { return e.message; }
  }
  return null;
}

function safeWrite(file, content) {
  const problem = syntaxError(file, content);
  if (problem && (!fs.existsSync(file) || !syntaxError(file, fs.readFileSync(file, 'utf8')))) {
    throw new Error('Not saved: this change would break ' + file.split(/[\\/]/).pop() + ' (' + problem + '). The file was left as it was.');
  }
  fs.writeFileSync(file, content);
}

module.exports = { safeWrite, syntaxError };
