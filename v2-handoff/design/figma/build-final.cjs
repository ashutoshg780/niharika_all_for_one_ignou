const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const b64=f=>'data:image/png;base64,'+fs.readFileSync(path.join(root,'assets',f)).toString('base64');
const names=fs.readdirSync(path.join(root,'assets')).filter(f=>f.endsWith('.png'));
for(const p of ['android','ios','web'])for(const t of ['light','dark']){
  const dir=path.join(root,p,t);const files=fs.readdirSync(dir).filter(f=>f.endsWith('.html')&&(p==='web'?/^((24|25|26|27)|02|1[0-6][0-9])-/:/^(4[5-8]|2[0-9][0-9]|193|197|10-signup-3)-/).test(f)).sort();
  let head=null;const secs=[];
  for(const f of files){let h=fs.readFileSync(path.join(dir,f),'utf8');
    const hd=h.match(/<head>([\s\S]*?)<\/head>/)[1];if(!head)head=hd;
    let body=h.match(/<body>([\s\S]*)<\/body>/)[1];
    const [w,hh]=p==='web'?[1280,1000]:[390,844];
    secs.push(`<section class="scr" style="width:${w}px;height:${hh}px;position:relative;overflow:hidden;margin:0 0 40px 0">${body}</section>`);}
  const chunks=[];for(let i=0;i<secs.length;i+=20)chunks.push(secs.slice(i,i+20));
  chunks.forEach((c,i)=>{let html=`<!doctype html><html lang="hi" data-theme="${t}"><head>${head}</head><body>${c.join('\n')}</body></html>`;
    for(const n of names)html=html.split(`../../assets/${n}`).join(b64(n));
    fs.writeFileSync(path.join(__dirname,`final-${p}-${t}-${i+1}.html`),html);});
}
console.log(fs.readdirSync(__dirname).filter(f=>f.startsWith('final-')).map(f=>f+' '+(fs.statSync(path.join(__dirname,f)).size/1e3|0)+'KB').join('\n'));
