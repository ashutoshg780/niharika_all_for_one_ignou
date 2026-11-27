import fs from 'node:fs';
const f = 'src/tickets.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) { console.log('MISSING', a.slice(0, 70)); return; } s = s.replace(a, () => b); };

rep("'padding:16px')}`);\n\n  // 72", `'padding:16px')}
    <div class="lbl" style="margin:16px 0 8px"><b>दिन के अनुसार</b> <small>/ By day</small></div>
    \${card(\`<div style="display:flex;align-items:flex-end;gap:12px;height:96px">\${[8, 11, 9, 14, 10, 6].map(v => \`<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;height:100%"><b style="font-size:11px">\${v}</b><div style="width:100%;height:\${v / 14 * 62}px;background:var(--accent);border-radius:6px 6px 0 0"></div></div>\`).join('')}</div>\`, 'padding:14px 16px 12px')}\`);

  // 72`);

rep("${seg(['PDF', 'XLSX', 'CSV'], 0)}</div>`)}`, btn('रिपोर्ट बनाएँ'", `\${seg(['PDF', 'XLSX', 'CSV'], 0)}</div>\`)}
    <div class="lbl" style="margin:14px 0 8px"><b>हाल की रिपोर्ट</b> <small>/ Recent</small></div>
    \${lst(\`<div class="row" style="padding:11px 16px"><span class="link">\${I('doc', 20)}</span><div class="tx"><div class="t1" style="font-size:14px">टिकट रिपोर्ट · अक्टूबर</div><div class="t2">PDF · 1 Nov 2026</div></div><span class="link">\${I('download', 20)}</span></div>\`, 'margin-top:0')}\`, btn('रिपोर्ट बनाएँ'`);

rep("'रुका / On hold'], 1)}</div>`)}`", `'रुका / On hold'], 1)}</div>\`)}
    <div class="note" style="margin-top:12px">पिछला अपडेट: 25 Nov, 09:15 · अमित कुमार / Last update</div>\``);

rep("{ h: 76 })}`)}`", `{ h: 76 })}\`)}
    <div class="note" style="margin-top:12px">पिछली याद: 24 Nov, 17:00 · ऐप / Last reminder</div>\``);

fs.writeFileSync(f, s);
