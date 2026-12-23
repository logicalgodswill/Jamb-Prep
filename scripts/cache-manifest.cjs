// Run after changing runtime assets. CI uses --check to detect stale workers.
const fs=require('node:fs'), crypto=require('node:crypto');
process.chdir(require('node:path').resolve(__dirname,'..'));
const sw=fs.readFileSync('sw.js','utf8');
const files=sw.match(/const CORE=(\[.*?\]);/)[1].match(/'[^']+'/g).map(s=>s.slice(1,-1));
const hash=bytes=>crypto.createHash('sha256').update(bytes);
const integrity=Object.fromEntries(files.map(path=>[path,'sha256-'+hash(fs.readFileSync(path==='./'?'index.html':path)).digest('base64')]));
const revision=hash(JSON.stringify(integrity)).digest('hex').slice(0,16);
const next=sw.replace(/^const REVISION=.*$/m,"const REVISION='"+revision+"';")
  .replace(/^const INTEGRITY=.*$/m,'const INTEGRITY='+JSON.stringify(integrity)+';');
if(process.argv.includes('--check')){
  if(sw!==next)throw Error('Refresh with node scripts/cache-manifest.cjs');
}else fs.writeFileSync('sw.js',next);
