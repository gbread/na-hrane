// Vloží do sw.js otisk všech souborů, aby si telefony po nahrání stáhly novou verzi.
const fs = require('fs'), h = require('crypto').createHash('sha256'), sw = fs.readFileSync('sw.js', 'utf8');
const list = eval(sw.match(/FILES = (\[.*?\])/)[1]).map(f => f === './' ? 'index.html' : f);
for (const f of list) h.update(f).update(/png$/.test(f) ? fs.readFileSync(f) : fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'));
h.update(sw.replace(/const V = '.*?'/, '').replace(/\r\n/g, '\n'));
const v = h.digest('hex').slice(0, 10); fs.writeFileSync('sw.js', sw.replace(/const V = '.*?'/, `const V = '${v}'`)); console.log('verze', v);
