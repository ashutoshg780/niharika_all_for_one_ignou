import fs from 'node:fs';
const [,, plat, theme] = process.argv;
const dir = `${plat}/${theme}`;
const ids = fs.readdirSync(dir).filter(f => /^(5\d|6\d|7\d)-/.test(f) && plat !== 'web' || (plat === 'web' && /^(3\d|4[0-2])-/.test(f))).sort();
const mob = plat !== 'web';
const html = `<!doctype html><body><pre id=o></pre><script>
const ids=${JSON.stringify(ids)};const mob=${mob};const out=[];
(async()=>{for(const f of ids){const fr=document.createElement('iframe');fr.style.cssText='width:'+(mob?390:1280)+'px;height:'+(mob?844:1000)+'px;border:0';document.body.appendChild(fr);
await new Promise(r=>{fr.onload=r;fr.src='../../${dir}/'+f});await new Promise(r=>setTimeout(r,300));
const d=fr.contentDocument,issues=[];const H=mob?844:1000,Wd=mob?390:1280;
if(mob){const c=d.querySelector('.content');if(c.scrollHeight>c.clientHeight+1)issues.push('content overflow '+(c.scrollHeight-c.clientHeight));
const a=d.querySelector('.actions');
}
d.querySelectorAll('.content *, .w2 *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width===0)return;if(r.right>Wd+1&&!e.closest('svg'))issues.push('right '+e.tagName+' '+Math.round(r.right)+' '+(e.textContent||'').slice(0,20));
 if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&e.clientWidth>0&&!['TR','TABLE','SVG'].includes(e.tagName)&&e.tagName!=='svg')issues.push('hscroll '+e.tagName+' '+(e.textContent||'').slice(0,20));
 if(!mob&&r.bottom>H+1&&getComputedStyle(e).position!=='absolute')issues.push('bottom '+e.tagName+' '+Math.round(r.bottom)+' '+(e.textContent||'').slice(0,20));});
out.push(f+': '+(issues.length?[...new Set(issues)].slice(0,5).join(' | '):'ok'))}
document.getElementById('o').textContent=out.join(String.fromCharCode(10));document.title='done'})();
</script></body>`;
fs.writeFileSync(`stitch-approvals/tickets/check-${plat}-${theme}.html`, html);
