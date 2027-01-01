import {createRequire} from 'node:module';import fs from 'node:fs';import http from 'node:http'
const {chromium}=createRequire('D:/KingFisherWings-frontend/package.json')('playwright')
const D='D:/KingFisherWings-frontend/.pw-browsers/chromium_headless_shell-1228'
const exe=fs.readdirSync(D).map(d=>`${D}/${d}/chrome-headless-shell.exe`).find(f=>fs.existsSync(f))
const srv=http.createServer((q,s)=>{const f='.'+q.url.split('?')[0];if(!fs.existsSync(f))return s.writeHead(404).end();s.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html'});s.end(fs.readFileSync(f))}).listen(4177)
const b=await chromium.launch({executablePath:exe,args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']})
for(const a of process.argv.slice(2)){const [out,qs]=a.split('@'),u=new URLSearchParams(qs),g=await b.newPage({viewport:{width:+u.get('w')||960,height:+u.get('h')||500}});g.on('pageerror',e=>console.log('PE',e.message));g.on('console',m=>m.type()==='error'&&console.log('CON',m.text().slice(0,300)))
const t=Date.now();await g.goto('http://localhost:4177/scene.html?'+qs);await g.waitForFunction(()=>window.done,null,{timeout:100000});console.log(out,JSON.stringify(await g.evaluate(()=>window.done)),Date.now()-t,'ms',await g.evaluate(()=>{const c=document.createElement('canvas').getContext('webgl');const e=c.getExtension('WEBGL_debug_renderer_info');return c.getParameter(e.UNMASKED_RENDERER_WEBGL)}))
const d=await g.evaluate(()=>document.querySelector('canvas').toDataURL('image/png'));fs.writeFileSync(out+'.png',Buffer.from(d.split(',')[1],'base64'));await g.close()}
await b.close();srv.close()
