const fs = require('node:fs');
const crypto = require('node:crypto');
const html = fs.readFileSync('index.html','utf8').replace(/\r\n?/g,'\n');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scripts.length !== 1) throw Error('Expected one embedded script');
const digest = crypto.createHash('sha256').update(scripts[0][1]).digest('base64');
for(const file of ['index.html','vercel.json']){
 const text = fs.readFileSync(file,'utf8');
 const rule = /script-src 'sha256-[^']+'/g;
 if(text.match(rule)?.length !== 1) throw Error('Check policy in '+file);
 fs.writeFileSync(file,text.replace(rule,"script-src 'sha256-"+digest+"'"));
}
