// Capture d'une scene : node tests/shot.js sortie.png "code JS a executer apres chargement" ["code avant rechargement"]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});r.end(d)})}).listen(0);
(async()=>{const [out,code,pre]=process.argv.slice(2);const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const u=`http://localhost:${srv.address().port}/index.html`;await p.goto(u);await p.waitForTimeout(1200);
 if(pre){await p.evaluate(pre);await p.reload();await p.waitForTimeout(1200)}
 if(code)await p.evaluate(code);await p.waitForTimeout(500);await p.screenshot({path:out});console.log('ERR',await p.evaluate(()=>ERR),errs.join('|'));await b.close();srv.close()})();
