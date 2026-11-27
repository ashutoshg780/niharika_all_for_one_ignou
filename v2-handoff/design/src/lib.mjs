// Shared tokens, icons and components for the TGB MPM auth mockups.
// Style source: the Niharika Attendance app (ivory, ink, brass, serif headlines, card login).

export const css = `
:root[data-theme=light]{--bg:#F6F4EE;--card:#FFFEFB;--ink:#22201C;--onink:#F6F4EE;--accent:#A67C37;--muted:#6F6B62;--line:#E4E0D6;--var:#EFEBE0;--ok:#3A9A70;--err:#C9524B;--warn:#D09A2E;--shadow:0 6px 18px rgba(34,32,28,.08)}
:root[data-theme=dark]{--bg:#171719;--card:#202023;--ink:#ECE6D6;--onink:#1B1A18;--accent:#D1A85C;--muted:#9A968C;--line:#37363A;--var:#2A2A2E;--ok:#4FB487;--err:#E0716A;--warn:#E0AE4C;--shadow:none}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bg);color:var(--ink);font-family:'Noto Sans','Noto Sans Devanagari',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.serif{font-family:'Noto Serif','Noto Serif Devanagari',Georgia,serif}
svg.i{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.frame{width:390px;height:844px;background:var(--bg);position:relative;overflow:hidden}
.status{height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 24px;font-size:14px;font-weight:600}
.status .r{display:flex;gap:6px;align-items:center}
.pill{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:134px;height:5px;border-radius:3px;background:var(--ink);opacity:.85}
.content{position:absolute;top:44px;bottom:0;left:0;right:0;padding:8px 24px 36px;display:flex;flex-direction:column}
.top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:44px;margin:0 -8px 0 -8px}
.top>:first-child{justify-self:start}.top>:last-child{justify-self:end}
.co{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600}
.co img{width:26px;height:26px;border-radius:50%;border:1px solid var(--line)}
.co.big{flex-direction:column;gap:12px;font-family:'Noto Serif','Noto Serif Devanagari',serif;font-size:26px;font-weight:700;text-align:center}
.co.big img{width:76px;height:76px}
.co.big small{font-family:'Noto Sans','Noto Sans Devanagari',sans-serif;font-size:14px;font-weight:400;color:var(--muted)}
.top .back{display:flex;align-items:center;gap:2px;padding:8px;color:var(--ink);font-size:16px}
.top .step{font-size:14px;color:var(--muted);padding:8px}
.prog{display:flex;gap:6px;margin:4px 0 0}
.prog span{flex:1;height:3px;border-radius:2px;background:var(--line)}
.prog span.on{background:var(--accent)}
.h1{font-family:'Noto Serif','Noto Serif Devanagari',Georgia,serif;font-weight:700;font-size:28px;line-height:1.35;margin-top:28px;text-wrap:balance}
.sub{color:var(--muted);font-size:16px;line-height:1.45;margin-top:8px}
.body{margin-top:28px;display:flex;flex-direction:column;gap:18px}
.lbl{font-size:14px;font-weight:500;margin-bottom:8px}
.lbl small{color:var(--muted);font-weight:400}
.field{display:flex;align-items:center;gap:12px;height:56px;padding:0 16px;background:var(--card);border:1px solid var(--line);border-radius:12px;color:var(--muted);font-size:16px}
.field .v{flex:1;color:var(--ink)}
.field .ph{flex:1;color:var(--muted);opacity:.85}
.field .t{color:var(--accent);font-size:14px;font-weight:500}
.field.focus{border:2px solid var(--accent);padding:0 15px}
.note{font-size:13px;color:var(--muted);margin-top:8px;line-height:1.4}
.link{color:var(--accent);font-weight:600;font-size:15px}
.actions{margin-top:auto;display:flex;flex-direction:column;gap:14px;align-items:stretch;padding-top:16px}
.btn{height:56px;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--ink);color:var(--onink);font-weight:700;font-size:16px;border-radius:28px}
.btn.off{opacity:.38}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
.center{text-align:center;font-size:15px;color:var(--muted)}
.card{background:var(--card);border-radius:16px;box-shadow:var(--shadow);border:1px solid var(--line)}
.row{display:flex;align-items:center;gap:14px;padding:16px}
.row+.row{border-top:1px solid var(--line)}
.row .tx{flex:1}.row .t1{font-size:16px;font-weight:600}.row .t2{font-size:13px;color:var(--muted);margin-top:2px}
.ok{color:var(--ok)}.err{color:var(--err)}.warn{color:var(--warn)}.mut{color:var(--muted)}
.codes{display:flex;gap:10px}
.codes div{flex:1;height:60px;border-radius:12px;border:1px solid var(--line);background:var(--card);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700}
.codes div.focus{border:2px solid var(--accent)}
.choice{display:flex;align-items:center;gap:16px;padding:18px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card)}
.choice.sel{border:2px solid var(--accent);padding:17px 15px}
.choice .big{width:44px;height:44px;border-radius:50%;background:var(--var);display:flex;align-items:center;justify-content:center;font-family:'Noto Serif','Noto Serif Devanagari',serif;font-weight:700;font-size:20px}
.choice .tx{flex:1;font-size:18px;font-weight:600}.choice .tx small{display:block;font-size:13px;color:var(--muted);font-weight:400;margin-top:2px}
.radio{width:22px;height:22px;border-radius:50%;border:2px solid var(--line)}
.radio.on{border:7px solid var(--accent)}
.tl{display:flex;flex-direction:column;gap:0;margin-top:8px}
.tl div{display:flex;gap:14px;align-items:flex-start;padding-bottom:22px;position:relative}
.tl div:not(:last-child)::after{content:"";position:absolute;left:11px;top:26px;bottom:2px;width:2px;background:var(--line)}
.tl .dot{width:24px;height:24px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;flex:none;background:var(--bg)}
.tl .dot.done{background:var(--ok);border-color:var(--ok);color:#fff}
.tl .dot.now{border-color:var(--accent)}.tl .dot.now::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--accent)}
.tl b{font-size:16px}.tl small{display:block;color:var(--muted);font-size:13px;margin-top:2px}
.logo{display:block;margin:0 auto}
.splash{background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center}
.wm{font-family:'Noto Serif',Georgia,serif;font-weight:700;font-size:44px;letter-spacing:-.5px}
.wm i{font-style:normal;color:var(--accent)}
.hero-motif{margin-top:36px;color:var(--accent)}
.hero-motif svg{width:96px;height:96px;stroke-width:1.2}
/* iOS variations */
.ios .btn{border-radius:14px;height:54px}
.ios .field{border-radius:12px}
.ios .group{background:var(--card);border-radius:14px;border:1px solid var(--line);overflow:hidden}
.ios .group .field{border:0;border-radius:0;background:transparent;height:54px}
.ios .group .field+.field{border-top:1px solid var(--line)}
.ios .top .back{color:var(--accent)}
.ios .group .field{height:auto;min-height:64px;padding:10px 16px}
.ios .group .field .col2{flex:1;display:flex;flex-direction:column;gap:2px}
.ios .group .field .l{font-size:12px;color:var(--muted)}
.ios .group .field .l b{font-weight:600;color:var(--ink)}
.ios .group .field.focus{border:0;border-left:3px solid var(--accent);padding:10px 16px 10px 13px}
.ios .status{font-weight:600}
.ios .choice,.ios .card{border-radius:14px}
/* Web */
.web{width:1280px;height:800px;background:var(--bg);display:flex;position:relative;overflow:hidden}
.web .brand{width:46%;background:var(--ink);color:var(--onink);padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between}
.web .brand .wm{font-size:56px;color:var(--onink)}
.web .brand .wm i{color:var(--accent)}
.web .brand p{font-family:'Noto Serif','Noto Serif Devanagari',serif;font-size:30px;line-height:1.4;max-width:460px}
.web .brand small{opacity:.7;font-size:15px;display:block;margin-top:10px;font-family:'Noto Sans',sans-serif}
.web .form{flex:1;display:flex;align-items:center;justify-content:center;padding:40px}
.web .col{width:400px;display:flex;flex-direction:column}
.web .btn{border-radius:10px;height:52px}
.web .h1{margin-top:20px}
.web .field{border-radius:10px}
.web .topline{display:flex;justify-content:space-between;color:var(--muted);font-size:14px;margin-bottom:6px}
.web .dz{border:1.5px dashed var(--line);border-radius:12px;padding:28px;text-align:center;color:var(--muted);background:var(--card)}
.web table{width:100%;border-collapse:collapse;font-size:14px}
.web th{text-align:left;font-weight:500;color:var(--muted);padding:12px 16px;border-bottom:1px solid var(--line)}
.web td{padding:14px 16px;border-bottom:1px solid var(--line)}
.web .sel td{background:var(--var)}
.gal{padding:28px;display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start}
.gal figure{display:flex;flex-direction:column;gap:8px}
.gal figcaption{font:600 14px 'Noto Sans',sans-serif;color:var(--muted)}
.gal iframe{border:1px solid var(--line);border-radius:18px;background:var(--bg)}
.bar{display:flex;gap:12px;align-items:center;padding:16px 28px;border-bottom:1px solid var(--line);font:600 16px 'Noto Sans',sans-serif}
.bar button{margin-left:auto;font:600 14px 'Noto Sans',sans-serif;padding:8px 16px;border-radius:20px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
`;


export const cssExtra = `
.status-row{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted);height:40px}
.status-row .st{display:flex;align-items:center;gap:8px}.status-row .dot{width:9px;height:9px;border-radius:50%;background:var(--ok)}
.lang{display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--card)}.lang span{padding:7px 14px;font-size:13px;color:var(--muted)}.lang span.on{background:var(--ink);color:var(--onink);font-weight:600}
.mph-wrap{display:flex;padding:12px 8px;margin-top:8px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
.mph{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:12px}
.mph .n{width:28px;height:28px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;background:var(--bg)}
.mph.done .n{background:var(--ok);border-color:var(--ok);color:#fff}.mph.now .n{border-color:var(--accent);color:var(--accent)}
.mph b{font-weight:600;display:block}.mph small{color:var(--muted);font-size:11px;display:block}
.pillst{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:20px;font-size:12px;font-weight:600;white-space:nowrap}.pillst svg{width:14px;height:14px}
.pillst.ok{background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok)}.pillst.err{background:color-mix(in srgb,var(--err) 13%,transparent);color:var(--err)}.pillst.warn{background:color-mix(in srgb,var(--warn) 18%,transparent);color:var(--warn)}
.doc{border:1px solid var(--line);border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:12px;background:var(--card)}
.doc.bad{border:1.5px solid var(--err)}.doc .tx{flex:1;min-width:0}.doc .t1{font-weight:600;font-size:15px}.doc .t2{font-size:12px;color:var(--muted);margin-top:2px}
.bar2{height:5px;border-radius:3px;background:var(--line);overflow:hidden;margin-top:7px}.bar2 i{display:block;height:100%;background:var(--accent)}
.dz2{border:1.5px dashed var(--line);border-radius:14px;padding:12px;text-align:center;color:var(--muted);font-size:13px}.dz2.err{border-color:var(--err)}
.note2{background:color-mix(in srgb,var(--warn) 13%,transparent);border:1px solid color-mix(in srgb,var(--warn) 35%,transparent);border-radius:16px;padding:12px 14px;font-size:14px;line-height:1.45}
.note2 .h{font-size:12px;color:var(--muted);display:flex;justify-content:space-between;margin-bottom:3px}
.chk{display:flex;align-items:center;justify-content:space-between;font-size:14px;color:var(--muted)}.chk .l{display:flex;align-items:center}
.box{width:20px;height:20px;border-radius:5px;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;margin-right:10px}.box svg{width:13px;height:13px;stroke-width:3}
.or{display:flex;align-items:center;gap:12px;color:var(--muted);font-size:13px;margin:2px 0}.or:before,.or:after{content:"";flex:1;height:1px;background:var(--line)}
.fcard{display:flex;gap:14px;align-items:center;padding:14px}.fcard .ic{width:42px;height:42px;border-radius:12px;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent);display:flex;align-items:center;justify-content:center;flex:none}
.fcard .t{font-weight:700;font-size:15px}.fcard .t small{font-weight:400;color:var(--muted)}.fcard .d{font-size:13px;color:var(--muted);margin-top:2px;line-height:1.4}
.blob{position:absolute;border-radius:50%;filter:blur(46px);z-index:0}
.island{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:122px;height:34px;border-radius:20px;background:#000;z-index:6}
.frame>.status,.frame>.content{z-index:2}
/* ===== Android: Material 3 Expressive ===== */
.android .h1{font-size:34px;font-weight:800;letter-spacing:-.4px;margin-top:20px}
.android .btn{border-radius:30px;height:60px;font-size:17px;font-weight:800}
.android .btn.ghost{background:var(--var);border:0;color:var(--ink)}
.android .card,.android .mph-wrap,.android .note2{border-radius:28px;border:0;background:var(--var);box-shadow:none}
.android .doc{border-radius:24px;border:0;background:var(--var)}.android .doc.bad{border:2px solid var(--err);background:color-mix(in srgb,var(--err) 7%,var(--card))}
.android .card .field,.android .card .doc{background:var(--card)}
.android .field{border-radius:16px;border:1.5px solid var(--line);background:var(--card)}.android .field.focus{border:2px solid var(--accent)}
.android .choice{border-radius:28px;border:0;background:var(--var)}.android .choice.sel{background:color-mix(in srgb,var(--accent) 22%,var(--card));box-shadow:inset 0 0 0 2px var(--accent)}
.android .top .back{width:44px;height:44px;border-radius:50%;background:var(--var);justify-content:center;padding:0}
.android .pillst{border-radius:12px}.android .lang{border-radius:20px;padding:4px;background:var(--var);border:0;gap:4px}.android .lang span{border-radius:16px;padding:7px 14px}.android .lang span.on{background:var(--ink)}
.android .mph.now .n{background:color-mix(in srgb,var(--accent) 20%,var(--card))}
.android .dz2{border-radius:20px}.android .fcard .ic{border-radius:16px}
.android .codes div{border-radius:16px;background:var(--card);border:1.5px solid var(--line)}.android .codes div.focus{border:2px solid var(--accent)}
/* ===== iOS: Liquid Glass (refined, readable) ===== */
:root[data-theme=light] .ios{--glass:linear-gradient(180deg,rgba(255,255,255,.80),rgba(255,255,255,.50));--glassb:rgba(255,255,255,.9);--gsh:0 14px 36px rgba(34,32,28,.10)}
:root[data-theme=dark] .ios{--glass:linear-gradient(180deg,rgba(255,255,255,.17),rgba(255,255,255,.07));--glassb:rgba(255,255,255,.18);--gsh:0 14px 36px rgba(0,0,0,.40)}
.ios .card,.ios .mph-wrap,.ios .doc,.ios .note2,.ios .choice,.ios .group,.ios .field,.ios .top .back,.ios .lang,.ios .fcard,.ios .codes div,.ios .hg,.ios .actions{background:var(--glass);-webkit-backdrop-filter:blur(26px) saturate(1.9);backdrop-filter:blur(26px) saturate(1.9);border:1px solid var(--glassb);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),var(--gsh)}
:root[data-theme=dark] .ios .card,:root[data-theme=dark] .ios .field{box-shadow:inset 0 1px 0 rgba(255,255,255,.14),var(--gsh)}
.ios .card{border-radius:32px}.ios .mph-wrap{border-radius:26px}.ios .doc{border-radius:24px}.ios .note2{border-radius:24px}.ios .choice{border-radius:24px}.ios .group{border-radius:26px}.ios .field{border-radius:22px}
.ios .group .field{background:transparent;box-shadow:none;border:0;-webkit-backdrop-filter:none;backdrop-filter:none;border-radius:0}
.ios .card .field{background:rgba(255,255,255,.45)}.ios .fcard{border-radius:26px}.ios .dz2.err{border-color:var(--err)}
.ios .top .back{width:42px;height:42px;border-radius:50%;justify-content:center;padding:0;color:var(--ink)}.ios .top .back span{display:none}
.ios .lang{border-radius:999px;padding:3px;gap:2px}.ios .lang span{border-radius:999px;padding:6px 14px}
.ios .btn{border-radius:999px;height:58px;background:rgba(34,32,28,.94);color:#F6F4EE;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 12px 26px rgba(34,32,28,.28)}
:root[data-theme=dark] .ios .btn{background:rgba(236,230,214,.92);color:#1B1A18}
.ios .btn.ghost{background:var(--glass);color:var(--ink);border:1px solid var(--glassb);-webkit-backdrop-filter:blur(26px) saturate(1.9);backdrop-filter:blur(26px) saturate(1.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),var(--gsh)}
.ios .h1{font-size:32px;font-weight:700}
.ios .actions{border-radius:38px;padding:10px;margin-left:-8px;margin-right:-8px;gap:10px}
.ios .mph-wrap{margin-top:12px}
.orb{position:absolute;border-radius:50%;z-index:1;pointer-events:none;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.95),rgba(255,255,255,.22) 55%,rgba(255,255,255,.06) 100%);-webkit-backdrop-filter:blur(6px) saturate(1.6);backdrop-filter:blur(6px) saturate(1.6);border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 2px 6px rgba(255,255,255,.9),inset 0 -10px 22px rgba(120,90,40,.10),0 18px 40px rgba(34,32,28,.08)}
:root[data-theme=dark] .orb{background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.34),rgba(150,170,210,.10) 55%,rgba(255,255,255,.03) 100%);border:1px solid rgba(255,255,255,.30);box-shadow:inset 0 2px 8px rgba(255,255,255,.28),0 10px 30px rgba(0,0,0,.20);opacity:.7}
:root[data-theme=dark] .ios .btn.ghost{color:var(--ink);background:var(--glass)}
.ios .actions .btn{height:54px}
.ios .actions .btn.ghost{background:transparent;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.ios .hg{width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.hero{display:block}.ios .choice.sel{box-shadow:inset 0 0 0 2px var(--accent),var(--gsh)}
.ios .field.focus{box-shadow:inset 0 0 0 2px var(--accent),var(--gsh)}.ios .group .field.focus{box-shadow:inset 3px 0 0 var(--accent)}
:root[data-theme=light] .ios .b1{background:#D8B466;opacity:.42}:root[data-theme=light] .ios .b2{background:#E8C4AC;opacity:.5}:root[data-theme=light] .ios .b3{background:#A9BFD3;opacity:.6}
:root[data-theme=dark] .ios .b1{background:#7a5a22;opacity:.5}:root[data-theme=dark] .ios .b2{background:#5a3b4a;opacity:.5}:root[data-theme=dark] .ios .b3{background:#2f4a6e;opacity:.7}
`;

const P = {
  bell: ['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0'],
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  back: 'M19 12H5M12 19l-7-7 7-7',
  chev: 'M9 18l6-6-6-6',
  chevl: 'M15 18l-6-6 6-6',
  lock: ['rect:3,11,18,11,2', 'M7 11V7a5 5 0 0 1 10 0v4'],
  user: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'circle:12,7,4'],
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  mail: ['rect:2,4,20,16,2', 'M22 7l-10 6L2 7'],
  building: ['M3 21h18', 'M5 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16', 'M15 9h3a1 1 0 0 1 1 1v11', 'M8 8h4M8 12h4M8 16h4'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z', 'circle:12,12,3'],
  eyeoff: ['M9.9 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a14 14 0 0 1-1.7 2.7', 'M6.6 6.6A13.5 13.5 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6', 'M2 2l20 20'],
  camera: ['M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z', 'circle:12,13,3'],
  image: ['rect:3,3,18,18,2', 'circle:9,9,2', 'M21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21'],
  check: 'M20 6L9 17l-5-5',
  x: 'M18 6L6 18M6 6l12 12',
  wifioff: ['M12 20h.01', 'M8.5 16.4a5 5 0 0 1 7 0', 'M2 8.8a15 15 0 0 1 4.2-2.7', 'M10.7 5c4-.4 8.1.9 11.3 3.8', 'M16.9 11.3a10 10 0 0 1 2.2 1.7', 'M5 13a10 10 0 0 1 5.2-2.8', 'M2 2l20 20'],
  clock: ['circle:12,12,10', 'M12 6v6l4 2'],
  upload: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12'],
  refresh: ['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M8 16H3v5'],
  key: ['circle:7.5,15.5,4.5', 'M10.7 12.3L21 2', 'M16 7l3 3', 'M18 5l2 2'],
  warn: ['M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4', 'M12 17h.01'],
  id: ['rect:2,5,20,14,2', 'circle:8,12,2', 'M13 10h5M13 14h4'],
  home: ['M3 11l9-8 9 8', 'M5 10v10h14V10'],
  doc: ['M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z', 'M14 3v5h5', 'M9 13h6M9 17h6'],
  clip: ['rect:6,3,12,18,2', 'M9 8h6M9 12h6M9 16h3'],
  wrench: 'M14.7 6.3a4 4 0 0 0 5 5L22 13.6a2 2 0 0 1 0 2.8l-5.6 5.6a2 2 0 0 1-2.8 0L2 10.4a2 2 0 0 1 0-2.8L7.6 2a2 2 0 0 1 2.8 0z',
  cloud: ['M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z', 'M12 13v5M9.5 15.5L12 13l2.5 2.5'],
  box: ['M21 8l-9-5-9 5v8l9 5 9-5z', 'M3 8l9 5 9-5', 'M12 13v8'],
  shield: ['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', 'M9 12l2 2 4-4'],
  globe: ['circle:12,12,10', 'M2 12h20', 'M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z'],
  search: ['circle:11,11,7', 'M21 21l-4.3-4.3'],
  users: ['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', 'circle:9,7,4', 'M23 21v-2a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8'],
};

export function icon(name, size) {
  const d = P[name];
  const parts = Array.isArray(d) ? d : [d];
  const inner = parts.map(p => {
    if (p.startsWith('rect:')) { const [x, y, w, h, r] = p.slice(5).split(','); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`; }
    if (p.startsWith('circle:')) { const [cx, cy, r] = p.slice(7).split(','); return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`; }
    return `<path d="${p}"/>`;
  }).join('');
  const s = size ? ` style="width:${size}px;height:${size}px"` : '';
  return `<svg class="i" viewBox="0 0 24 24"${s}>${inner}</svg>`;
}

export const bi = (hi, en) => `<b>${hi}</b> <small>/ ${en}</small>`;
export const head = (hi, en) => `<h1 class="h1">${hi}</h1><p class="sub">${en}</p>`;

export function statusBar(p) {
  const sig = '<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>';
  const bat = '<svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor"/><rect x="2" y="2" width="16" height="8" rx="1.5" fill="currentColor"/><rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor"/></svg>';
  return `<div class="status"><span>9:41</span><span class="r">${sig}${bat}</span></div>`;
}

export const CO = { name: 'Niharika Enterprises', logo: '../../assets/co_niharika.png' };
export const coMark = () => `<span class="co"><img src="${CO.logo}"><span>${CO.name}</span></span>`;
export const coBig = (sub) => `<div class="co big"><img src="${CO.logo}"><span>${CO.name}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;

export function top(p, { back = true, step = '', co = true } = {}) {
  const b = back ? (p === 'ios' ? `<span class="back">${icon('chevl')}<span>Back</span></span>` : `<span class="back">${icon('back')}</span>`) : '<span></span>';
  return `<div class="top">${b}${co ? coMark() : '<span></span>'}<span class="step">${step}</span></div>`;
}

export function prog(n, of) {
  return `<div class="prog">${Array.from({ length: of }, (_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>`;
}

export function field(p, { hi, en, ph, v, ic, t, focus, pw }) {
  const lbl = `<div class="lbl">${bi(hi, en)}</div>`;
  const inner = `<div class="field${focus ? ' focus' : ''}">${ic ? icon(ic) : ''}<span class="${v ? 'v' : 'ph'}">${v || ph || ''}</span>${t ? `<span class="t">${t}</span>` : ''}${pw ? icon('eyeoff') : ''}</div>`;
  return `<div>${lbl}${inner}</div>`;
}

export const btn = (hi, en, cls = '') => `<div class="btn ${cls}">${hi} <span style="font-weight:500;opacity:.8">/ ${en}</span></div>`;

export function frame(p, theme, inner, extra = '') {
  return `<!doctype html><html lang="hi" data-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=390"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700&family=Noto+Serif:wght@600;700&display=swap" rel="stylesheet"><style>${css}${cssExtra}</style></head><body><div class="frame ${p}${extra}">${p === 'ios' ? '<div class="blob b1" style="width:260px;height:260px;right:-70px;top:60px"></div><div class="blob b2" style="width:280px;height:280px;left:-110px;bottom:120px"></div><div class="blob b3" style="width:240px;height:240px;left:-70px;top:250px"></div><div class="orb" style="width:176px;height:176px;right:-46px;bottom:190px"></div><div class="island"></div>' : ''}${statusBar(p)}<div class="content">${inner}</div><div class="pill"></div></div></body></html>`;
}

export function webFrame(theme, brandHtml, formHtml) {
  return `<!doctype html><html lang="hi" data-theme="${theme}"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700&family=Noto+Serif:wght@600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body><div class="web">${brandHtml}<div class="form"><div class="col">${formHtml}</div></div></div></body></html>`;
}

export function fieldRow({ hi, en, ph, v, ic, t, focus, pw }) {
  return `<div class="field${focus ? ' focus' : ''}">${ic ? icon(ic) : ''}<div class="col2"><div class="l"><b>${hi}</b> / ${en}</div><div class="${v ? 'v' : 'ph'}">${v || ph || ''}</div></div>${pw ? icon('eyeoff') : ''}</div>`;
}
export function fieldList(p, list) {
  return p === 'ios' ? `<div class="group">${list.map(fieldRow).join('')}</div>` : list.map(f => field(p, f)).join('');
}
