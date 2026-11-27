// node measure.mjs <platform>  -> html that measures free vertical space per mobile screen (light theme, no zoom)
import fs from 'node:fs'; const p = process.argv[2];
const ids = fs.readdirSync(`${p}/light`).filter(f => /^(5\d|6\d|7[0-4])-/.test(f)).sort();
fs.writeFileSync(`stitch-approvals/tickets/measure-${p}.html`, `<!doctype html><body><pre id=o></pre><script>
const ids=${JSON.stringify(ids)};const out={};
(async()=>{for(const f of ids){const fr=document.createElement('iframe');fr.style.cssText='width:390px;height:844px;border:0';document.body.appendChild(fr);
await new Promise(r=>{fr.onload=r;fr.src='../../${p}/light/'+f});await new Promise(r=>setTimeout(r,300));
const d=fr.contentDocument,c=d.querySelector('.content'),top=c.querySelector('.top'),a=c.querySelector('.actions');
const kids=[...c.children].filter(e=>e!==a&&getComputedStyle(e).position!=='absolute');
const bt=top.nextElementSibling.getBoundingClientRect().top, bb=kids[kids.length-1].getBoundingClientRect().bottom;
const limit=a?a.getBoundingClientRect().top:(844-36);
out[f.replace('.html','')]={hb:Math.round(bb-bt),free:Math.round(limit-bb),n:c.querySelectorAll('.row,.choice').length};}
document.getElementById('o').textContent='RES'+JSON.stringify(out)+'END';})();
</script></body>`);
