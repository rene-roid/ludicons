// Finds hard cuts, so nothing pops back into the original icon. bun run audit-cuts a,b,c-playful (or @file with names)
// Samples the play every 16ms at 24px@2x and measures how much ink changes from one frame to the next.
// A cut is one frame that changes far more than its neighbours. Prints: icon, worst cut (% of its ink), each cut as time%:size%.
// Aim for nothing above 12 after 60% of the play. A blink, a flash or a strike may cut earlier, when it is the event.
const R=new URL('..',import.meta.url).pathname
const {chromium}=await import(R+'node_modules/playwright-core/index.mjs')
const {renderToString}=await import(R+'node_modules/react-dom/server.js').then(m=>m.default??m)
const {createElement:h}=await import(R+'node_modules/react/index.js').then(m=>m.default??m)
import {readdirSync,existsSync,readFileSync} from 'node:fs'; import {homedir} from 'node:os'
const cache=homedir()+'/.cache/ms-playwright/'; let exe; for(const d of readdirSync(cache).sort().reverse()) for(const b of ['chrome-linux/headless_shell','chrome-headless-shell-linux64/chrome-headless-shell']) if(!exe&&existsSync(cache+d+'/'+b)) exe=cache+d+'/'+b
const arg=process.argv[2], names=arg[0]==='@'?readFileSync(arg.slice(1),'utf8').split(/\s+/).filter(Boolean):arg.split(',')
const FROM=.5, W=36, COLS=50, STEP=16
const br=await chromium.launch({executablePath:exe}); const p=await br.newPage({viewport:{width:W*COLS,height:W*12},deviceScaleFactor:2}); const ip=await br.newPage()
const dd=h=>{const s=new Set();return h.replace(/<style>[\s\S]*?<\/style>/g,m=>s.has(m)?'':(s.add(m),m))}
for(let i=0;i<names.length;i+=12){const part=names.slice(i,i+12),rows=[]
 for(const n of part){const I=(await import(R+'src/icons/'+(n.endsWith('-playful')?'playful/':'animated/')+n+'.tsx')).default
  rows.push('<div class=r style="display:flex;height:36px">'+dd(renderToString(h('div',{style:{display:'flex'}},[...Array(COLS).keys()].map(k=>h('div',{key:k,className:'c',style:{width:W,height:W,display:'grid',placeItems:'center'}},h(I,{size:24,animate:k<COLS-1}))))))+'</div>')}
 await p.setContent('<!doctype html><body style="margin:0;background:#fff;color:#000">'+rows.join(''))
 const durs=await p.evaluate(({FROM,STEP,COLS})=>[...document.querySelectorAll('.r')].map(r=>{const e=Math.max(0,...r.getAnimations({subtree:true}).map(a=>a.effect.getComputedTiming().endTime));[...r.querySelectorAll('.c')].forEach((c,k)=>{if(k<COLS-1){const t=Math.min(e,e*FROM+k*STEP);for(const a of c.getAnimations({subtree:true})){a.pause();a.currentTime=t}}});return e}),{FROM,STEP,COLS})
 const s=(await p.screenshot()).toString('base64')
 const res=await ip.evaluate(async({s,n,W,COLS})=>{const im=new Image();im.src='data:image/png;base64,'+s;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const w=W*2
  return [...Array(n).keys()].map(r=>{const f=[...Array(COLS).keys()].map(k=>x.getImageData(k*w,r*w,w,w).data);let ink=0;const z=f[COLS-1];for(let i=0;i<z.length;i+=4)ink+=255-z[i];return f.slice(1).map((d,k)=>{let q=0;for(let i=0;i<d.length;i+=4){const v=Math.abs(d[i]-f[k][i]);if(v>40)q+=v}return q/Math.max(ink,255*150)})})},{s,n:part.length,W,COLS})
 part.forEach((n,k)=>{const d=res[k],e=durs[k],cuts=[];for(let j=0;j<d.length;j++){const t=(e*FROM+(j+1)*STEP)/e;if(t>1.02&&j<d.length-1)break;const nb=Math.max(d[j-1]??0,d[j+1]??0);if(d[j]>.1&&d[j]>nb*2.2)cuts.push([t,d[j]])}
  if(cuts.length)console.log(n+'\t'+Math.round(Math.max(...cuts.map(c=>c[1]))*100)+'\t'+cuts.map(([t,v])=>Math.round(t*100)+'%:'+Math.round(v*100)).join(' '))})}
await br.close()
