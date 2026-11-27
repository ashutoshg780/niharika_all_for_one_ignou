// Job (ticket) lifecycle screens built from the real v1 forms: jobs list, new job, job status, edit job, engineer update, spare parts used, detailed bill.
// Mobile ids 50-77 and 80-89 (stock), web ids 30-41 and 42-46 (stock); analytics mobile 90-98, web 50-55; attendance (manager/admin side) mobile 100-110, web 60-68; Engineer (Workshop) mobile 120-125; Engineer (Field) mobile 130-132; Manager mobile 140-148; Payroll mobile 160-169, web 70-79; Admin mobile 170-175, web 80-83; Super Admin mobile 180-182, web 90-96. See docs/18-job-cycle-screens.md.
import { icon } from './lib.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// per-screen extra row padding (px) that fills spare vertical space (measured by stitch-approvals/tickets/measure.mjs; absent file = 1)
let ZOOM = {};
try { ZOOM = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'tickets-roomy.json'), 'utf8')); } catch (e) {}

// extra icons (lib.mjs table is untouched)
const X = {
  pin: ['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z', 'circle:12,10,3'],
  send: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4z'],
  mic: ['rect:9,2,6,12,3', 'M19 10a7 7 0 0 1-14 0', 'M12 17v5'],
  cal: ['rect:3,4,18,18,2', 'M16 2v4M8 2v4M3 10h18'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  bar: ['M18 20V10', 'M12 20V4', 'M6 20v-6'],
  archive: ['rect:2,3,20,5,1', 'M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8', 'M10 12h4'],
  edit: ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'],
  chat: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6'],
  settings: ['circle:12,12,3', 'M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'],
  grid: ['rect:3,3,7,7,1', 'rect:14,3,7,7,1', 'rect:3,14,7,7,1', 'rect:14,14,7,7,1'],
  approve: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'circle:9,7,4', 'M16 11l2 2 4-4'],
  globe: ['circle:12,12,10', 'M2 12h20', 'M12 2a15 15 0 0 1 0 20', 'M12 2a15 15 0 0 0 0 20'],
  rupee: ['M6 3h12', 'M6 8h12', 'M6 13l8.5 8', 'M6 13h3a4 4 0 0 0 0-10'],
};
function I(name, size) {
  const d = X[name];
  if (!d) return icon(name, size);
  const inner = d.map(p => {
    if (p.startsWith('rect:')) { const [x, y, w, h, r] = p.slice(5).split(','); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`; }
    if (p.startsWith('circle:')) { const [cx, cy, r] = p.slice(7).split(','); return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`; }
    return `<path d="${p}"/>`;
  }).join('');
  return `<svg class="i" viewBox="0 0 24 24"${size ? ` style="width:${size}px;height:${size}px"` : ''}>${inner}</svg>`;
}

const av = (t, s = 44, bg = 'var(--var)') => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;font-family:'Noto Serif','Noto Serif Devanagari',serif;font-weight:700;font-size:${Math.round(s * .42)}px;flex:none">${t}</div>`;
const NEU = 'background:var(--var);color:var(--ink)';
const pl = (cls, t, ic) => `<span class="pillst ${cls === 'neu' ? '' : cls}" style="${cls === 'neu' ? NEU : ''}">${ic ? I(ic) : ''}${t}</span>`;
const ST = { new: ['warn', 'नया / New'], pend: ['neu', 'लंबित / Pending'], done: ['ok', 'पूरा / Completed'], end: ['neu', 'बंद / Ended'] };
const WR = { in: ['ok', 'वारंटी में / In warranty'], out: ['err', 'वारंटी के बाहर / Out of warranty'] };
const stp = (k) => pl(ST[k][0], ST[k][1]);
const wrp = (k) => pl(WR[k][0], WR[k][1]);

// ---- payroll sample data, computed so every screen shows the same numbers ----
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const PAYROLL = (() => {
  const DAYS = 26;
  const rows = [
    ['अ', 'अमित कुमार', 'Amit Kumar', 'Engineer (Field)', 'EMP012', 24000, 24, 1, 1, 14, 4200, 2000],
    ['र', 'राहुल वर्मा', 'Rahul Verma', 'Engineer (Workshop)', 'EMP007', 22000, 23, 2, 1, 12, 0, 0],
    ['स', 'सुनील यादव', 'Sunil Yadav', 'Engineer (Field)', 'EMP015', 20000, 20, 3, 3, 9, 2650, 0],
    ['म', 'मोहित शर्मा', 'Mohit Sharma', 'Engineer (Field)', 'EMP019', 20000, 19, 2, 5, 7, 1800, 1000],
    ['प्र', 'प्रिया सिंह', 'Priya Singh', 'Manager', 'EMP003', 30000, 26, 0, 0, 0, 0, 0],
  ].map(r => {
    const [a, hi, en, role, id, fixed, pres, half, abs, jobs, exp, adv] = r;
    const payDays = pres + half * 0.5;
    const base = Math.round(fixed / DAYS * payDays);
    const incentive = jobs * 100;
    const gross = base + incentive + exp;
    const net = gross - adv;
    return { a, hi, en, role, id, fixed, pres, half, abs, jobs, exp, adv, payDays, base, incentive, gross, net };
  });
  const tot = (k) => rows.reduce((s, r) => s + r[k], 0);
  return { DAYS, rows, totalNet: tot('net'), totalGross: tot('gross'), totalAdv: tot('adv'), totalExp: tot('exp'), totalIncentive: tot('incentive'), totalBase: tot('base') };
})();

// ======================= bottom navigation (mobile): one bar style, tabs per role, slots 2-4 configurable =======================
const TABS = {
  fld: [['home', 'होम', 'Home'], ['clip', 'काम', 'Jobs'], ['box', 'पुर्ज़े', 'Parts'], ['clock', 'उपस्थिति', 'Attendance'], ['user', 'प्रोफ़ाइल', 'Profile']],
  wks: [['home', 'होम', 'Home'], ['clip', 'काम', 'Jobs'], ['box', 'पुर्ज़े', 'Parts'], ['clock', 'उपस्थिति', 'Attendance'], ['user', 'प्रोफ़ाइल', 'Profile']],
  mgr: [['home', 'होम', 'Home'], ['clip', 'काम', 'Jobs'], ['box', 'स्टॉक', 'Stock'], ['bar', 'रिपोर्ट', 'Reports'], ['user', 'प्रोफ़ाइल', 'Profile']],
  adm: [['home', 'होम', 'Home'], ['clip', 'काम', 'Jobs'], ['box', 'स्टॉक', 'Stock'], ['bar', 'रिपोर्ट', 'Reports'], ['user', 'प्रोफ़ाइल', 'Profile']],
  sup: [['home', 'होम', 'Home'], ['clip', 'काम', 'Jobs'], ['grid', 'प्रबंधन', 'Manage'], ['approve', 'अनुमोदन', 'Approvals'], ['user', 'प्रोफ़ाइल', 'Profile']],
};
// screen id -> [role, active tab]; the first entry edits the screen itself, the others make a copy with that role's bar
const NAVMAP = {
  '91-an-dash-eng': [['fld', 0]], '120-ws-dashboard': [['wks', 0]], '140-mgr-dashboard': [['mgr', 0]], '170-adm-dashboard': [['adm', 0]], '180-sa-dashboard': [['sup', 0]],
  '77-jb-eng-list': [['fld', 1]], '121-ws-jobs-list': [['wks', 1]], '50-jb-list': [['mgr', 1], ['adm', 1], ['sup', 1]],
  '80-st-stock': [['mgr', 2], ['adm', 2], ['fld', 2], ['wks', 2]],
  '92-an-stats-1': [['mgr', 3], ['adm', 3]],
  '190-att-my': [['fld', 3], ['wks', 3]],
  '197-sa-manage': [['sup', 2]], '28-sa-queue': [['sup', 3]],
  '193-prof-eng': [['fld', 4], ['wks', 4]], '194-prof-mgr': [['mgr', 4]], '195-prof-adm': [['adm', 4]], '196-prof-sup': [['sup', 4]],
};
function navBar(p, role, idx) {
  const tabs = TABS[role];
  const skin = p === 'ios'
    ? 'background:var(--glass);-webkit-backdrop-filter:blur(26px) saturate(1.9);backdrop-filter:blur(26px) saturate(1.9);border:1px solid var(--glassb);box-shadow:var(--gsh)'
    : 'background:var(--card);border:1px solid var(--line);box-shadow:0 12px 30px rgba(34,32,28,.16)';
  return `<div style="position:absolute;left:12px;right:12px;bottom:24px;height:66px;border-radius:33px;${skin};display:flex;align-items:center;justify-content:space-around;padding:0 6px;z-index:6">${tabs.map((t, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:1px;min-width:60px;padding:6px 4px;border-radius:24px;${i === idx ? 'background:color-mix(in srgb,var(--accent) 20%,transparent);color:var(--accent)' : 'color:var(--muted)'}">${I(t[0], 22)}<div style="font-size:10.5px;font-weight:${i === idx ? 700 : 500};line-height:1.1">${t[1]}</div><div style="font-size:8.5px;line-height:1.1;opacity:.8">${t[2]}</div></div>`).join('')}</div>`;
}
export function withNav(S, p) {
  const out = [];
  for (const s of S) {
    const m = NAVMAP[s.id];
    if (!m) { out.push(s); continue; }
    m.forEach(([role, idx], k) => {
      const html = '<style>.content{padding-bottom:' + 104 + 'px!important}</style>' + s.html.replace(/<div style="position:absolute;bottom:17px[^"]*">Powered by TGB MPM<\/div>/g, '') + navBar(p, role, idx);
      out.push({ id: k ? `${s.id}-${role}` : s.id, title: s.title + ' · ' + role + ' bar', html });
    });
  }
  return out;
}

// ======================= mobile =======================
export function ticketsMobile({ p, add, std, card, heroOf, btn, link, prog, fieldList }) {
  const foot = '<div style="position:absolute;bottom:17px;left:0;right:0;text-align:center;font-size:11px;color:var(--muted)">Powered by TGB MPM</div>';
  const scr = (id, title, o, body, act) => { const x = (ZOOM[p] || {})[id.slice(0, 2)] || 0; add(id, title, std(o, x > 0 ? `<style>.roomy .row,.roomy .choice{padding-top:calc(12px + var(--x))!important;padding-bottom:calc(12px + var(--x))!important}.roomy .choice{padding-top:calc(10px + var(--x))!important;padding-bottom:calc(10px + var(--x))!important}</style><div class="roomy" style="--x:${x}px">${body}</div>` : body, act) + foot); };
  const H = (hi, en) => `<h1 class="h1" style="font-size:28px;margin-top:8px">${hi}</h1><p class="sub" style="margin-top:2px;font-size:15px">${en}</p>`;
  const PG = (n, of) => `<div style="margin-top:6px">${prog(n, of)}</div>`;
  const lst = (inner, st = '') => card(inner, `margin-top:14px;padding:0;overflow:hidden;${st}`);
  const body = (inner, st = '') => `<div style="display:flex;flex-direction:column;gap:12px;margin-top:14px;${st}">${inner}</div>`;
  const tabs = (a, b, c, on) => `<div style="display:flex;gap:8px;margin-top:12px">${[a, b, c].map((t, i) => `<span style="padding:8px 13px;border-radius:20px;font-size:13px;font-weight:600;white-space:nowrap;${i === on ? 'background:var(--ink);color:var(--onink)' : 'border:1px solid var(--line);color:var(--muted)'}">${t}</span>`).join('')}</div>`;
  const search = (ph, v) => `<div class="field" style="height:48px;margin-top:12px">${I('search', 20)}<span class="${v ? 'v' : 'ph'}">${v || ph}</span></div>`;
  const fl = (hi, en, v, ic, o = {}) => `<div>${hi ? `<div class="lbl" style="margin-bottom:6px"><b>${hi}</b> <small>/ ${en}</small></div>` : ''}<div class="field${o.focus ? ' focus' : ''}" style="height:${o.h || 52}px;${o.h ? 'align-items:flex-start;padding-top:14px;padding-bottom:14px;' : ''}">${ic ? I(ic, 20) : ''}<span class="v" style="${o.h ? 'line-height:1.45' : ''}">${v}</span>${o.chev ? I('chev', 18) : ''}</div></div>`;
  const seg = (items, on, st = '') => `<div style="display:flex;gap:4px;padding:4px;border-radius:999px;background:var(--var);${st}">${items.map((t, i) => `<span style="flex:1;text-align:center;padding:10px 4px;border-radius:999px;font-size:13px;font-weight:600;${i === on ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${t}</span>`).join('')}</div>`;
  const sum = (rows) => rows.map(([k, v]) => `<div class="row" style="padding:11px 16px"><div class="tx"><div class="t2">${k}</div><div class="t1" style="font-size:15px;margin-top:2px">${v}</div></div></div>`).join('');
  const tl = (items) => `<div class="tl" style="margin-top:0">${items.map(([cls, t, s]) => `<div style="padding-bottom:16px"><span class="dot ${cls}">${cls === 'done' ? I('check', 14) : ''}</span><span><b style="font-size:15px">${t}</b><small>${s}</small></span></div>`).join('')}</div>`;
  const tile = (ic, t, en) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border-radius:18px;background:var(--var);text-align:center"><span class="link">${I(ic, 22)}</span><div style="font-size:13px;font-weight:600;line-height:1.2">${t}</div><div style="font-size:11px;color:var(--muted)">${en}</div></div>`;
  const rad = (on) => `<div class="radio${on ? ' on' : ''}"></div>`;
  const choice = (hi, en, on, extra = '') => `<div class="choice${on ? ' sel' : ''}" style="padding:12px 16px"><div class="tx" style="font-size:16px">${hi}<small>${en}</small></div>${extra}${rad(on)}</div>`;
  const note = (hi, en) => `<div class="note2">${hi}<div class="mut" style="font-size:12px;margin-top:2px">${en}</div></div>`;
  const stepper = (q) => `<span style="display:flex;align-items:center;gap:10px"><span style="width:30px;height:30px;border-radius:50%;background:var(--var);display:flex;align-items:center;justify-content:center">${I('minus', 16)}</span><b style="min-width:16px;text-align:center">${q}</b><span style="width:30px;height:30px;border-radius:50%;background:var(--ink);color:var(--onink);display:flex;align-items:center;justify-content:center">${I('plus', 16)}</span></span>`;
  const tcard = (t) => `<div class="row" style="flex-direction:column;align-items:stretch;gap:5px;padding:12px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="t1" style="font-size:15px;min-width:0">${t[1]}</div>${stp(t[6])}</div><div class="t2" style="margin:0"><span class="link" style="font-size:12px">${t[0]}</span> · ${t[3]}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="display:flex;align-items:center;gap:8px;font-size:13px">${av(t[5][0], 24)}${t[5]}</span>${wrp(t[7])}</div></div>`;
  const stat3 = (a) => `<div style="display:flex;gap:10px;margin-top:14px">${a.map(([n, hi, en, c]) => `<div style="flex:1;padding:12px;border-radius:18px;background:var(--var)"><div class="serif" style="font-size:26px;font-weight:700;color:var(--${c})">${n}</div><div style="font-size:12px;margin-top:2px;line-height:1.3">${hi}<div class="mut" style="font-size:11px">${en}</div></div></div>`).join('')}</div>`;

  // ---- sample data (real v1 job form fields; statuses are New, Pending, Completed, Ended) ----
  const cap = (hi, en, c = '') => `<div class="t2" style="margin:0 0 6px;font-size:12px"><b style="color:var(--ink)">${hi}</b> / ${en}${c}</div>`;
  const chk = (t, on) => `<div class="row" style="padding:10px 16px"><span class="box" style="margin:0;${on ? '' : 'background:transparent;border:2px solid var(--line);color:transparent'}">${I('check', 13)}</span><div class="tx" style="font-size:15px">${t}</div></div>`;
  const J = [
    ['JID0421126', 'शर्मा एग्रो फ़ार्म', 'Sharma Agro Farm', 'Kirloskar 5 HP', 'अमित कुमार', 'pend', 'Field', 'in', 'पानी नहीं निकलता / Water not pumping', 0],
    ['JID0411126', 'गुप्ता वाटर सप्लाई', 'Gupta Water Supply', 'Crompton 2 HP', 'राहुल वर्मा', 'new', 'Workshop', 'out', 'कम दबाव / Low pressure', 1],
    ['JID0401126', 'कपूर होटल', 'Kapoor Hotel', 'Lubi 3 HP', 'सुनील यादव', 'done', 'Field', 'in', 'ऑटो बंद / Auto turn off', 0],
    ['JID0391126', 'मीना वर्मा', 'Meena Verma', 'Texmo 1 HP', 'राहुल वर्मा', 'pend', 'Workshop', 'out', 'चालू नहीं होता / Turning on', 0],
    ['JID0381126', 'अनिल यादव', 'Anil Yadav', 'Havells 1.5 HP', 'अमित कुमार', 'end', 'Field', 'in', 'देर से चालू / Start takes time', 0],
  ];
  const tpl = (t) => pl('neu', t);
  const jcard = (j) => `<div class="row" style="flex-direction:column;align-items:stretch;gap:5px;padding:12px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="t1" style="font-size:15px;min-width:0">${j[1]}${j[9] ? ' <span style="color:var(--accent)">★ VIP</span>' : ''}</div>${stp(j[5])}</div><div class="t2" style="margin:0"><span class="link" style="font-size:12px">${j[0]}</span> · ${j[3]} · ${j[8]}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="display:flex;align-items:center;gap:6px;font-size:13px;white-space:nowrap">${av(j[4][0], 22)}${j[4]}</span><span style="display:flex;gap:5px">${tpl(j[6])}${pl(j[7] === 'in' ? 'ok' : 'err', j[7] === 'in' ? 'वारंटी' : 'बाहर')}</span></div></div>`;
  const hdr = (j, st) => `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><div><div class="link" style="font-size:14px">${j[0]}</div><h1 class="h1" style="font-size:24px;margin-top:2px">${j[1]}</h1></div>${stp(st || j[5])}</div>`;
  const kvl = (rows) => lst(rows.map(([k, v]) => `<div style="padding:7px 16px;border-bottom:1px solid var(--line)"><div style="font-size:12px;color:var(--muted)">${k}</div><div style="font-size:14px;font-weight:600;margin-top:1px">${v}</div></div>`).join(''));
  const roundIcon = (ic) => `<span style="width:40px;height:40px;border-radius:50%;background:var(--var);display:flex;align-items:center;justify-content:center;flex:none">${I(ic, 20)}</span>`;
  const photoGrid = (items, doneN) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">${items.map((t, i) => `<div style="border-radius:18px;padding:14px 8px;text-align:center;background:var(--var);${i < doneN ? 'border:2px solid var(--ok)' : 'border:2px dashed var(--line)'}"><span class="${i < doneN ? 'ok' : 'link'}">${I(i < doneN ? 'check' : 'camera', 24)}</span><div style="font-size:13px;font-weight:600;margin-top:4px;line-height:1.2">${t[0]}</div><div style="font-size:11px;color:var(--muted)">${t[1]}</div></div>`).join('')}</div>`;
  const dlg = (title, inner, btns) => `<div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;align-items:center;justify-content:center;padding:28px;z-index:20"><div style="width:100%;background:var(--card);border-radius:24px;padding:22px 20px 14px"><div class="serif" style="font-size:20px;font-weight:700">${title}</div><div style="margin-top:10px">${inner}</div><div style="display:flex;justify-content:flex-end;gap:18px;margin-top:14px;font-weight:700;color:var(--accent)">${btns}</div></div></div>`;
  const opt = (hi, en) => `<div style="padding:13px 4px;font-size:16px;border-bottom:1px solid var(--line)"><b>${hi}</b> <span style="color:var(--muted);font-size:13px">/ ${en}</span></div>`;
  const tick = (t) => `<span class="box" style="margin:0">${I('check', 13)}</span>`;

  // 50 jobs list (Manager sees every job, an engineer only the jobs assigned to them)
  scr('50-jb-list', 'Jobs list', { back: false }, `${H('काम की सूची', 'Jobs · Manager sees all, an engineer sees only own jobs')}${tabs('नया 2', 'लंबित 6', 'पूरा 41', 1)}
    ${lst([J[0], J[3], J[1], J[2]].map(jcard).join(''), 'margin-top:12px')}`, btn('नया काम', 'New job'));

  // 51-54 create job (New_Job_Activity)
  scr('51-jb-new-1', 'New job 1/4: customer and complaint', { step: '1 / 4' }, `${PG(1, 4)}${H('ग्राहक और शिकायत', 'Customer and complaint')}
    ${body(`${fl('ग्राहक का नाम', 'Customer name', 'शर्मा एग्रो फ़ार्म', 'user')}${fl('संपर्क नंबर', 'Contract no. (customer mobile)', '98111 22334', 'phone')}
      <div>${cap('ग्राहक प्रकार', 'Customer type')}${seg(['Regular', 'VIP'], 0)}</div>
      <div>${cap('शिकायत का तरीका', 'Complaint method')}${seg(['Online', 'By Mobile Call', 'Walk-in', 'Other'], 1)}</div>
      <div>${cap('शिकायत का प्रकार', 'Complaint type')}${seg(['Field / साइट', 'Workshop / वर्कशॉप'], 0)}</div>`)}`, btn('आगे', 'Next'));

  scr('52-jb-new-2', 'New job 2/4: pump and problem', { step: '2 / 4' }, `${PG(2, 4)}${H('पंप और समस्या', 'Pump and problem')}
    ${body(`<div style="display:flex;gap:10px"><div style="flex:1">${fl('मेक', 'Make', 'Kirloskar', '')}</div><div style="flex:1.3">${fl('सीरियल', 'SL No', 'KS-5H-20418', 'camera')}</div></div>
      ${fl('खरीद तारीख', 'Purchase date', '12-03-2025', 'cal', { chev: true })}
      <div>${cap('वारंटी', 'Warranty status')}${seg(['In Warranty', 'Out of Warranty'], 0)}</div>`)}
    <div class="lbl" style="margin:14px 0 6px"><b>पंप की समस्या</b> <small>/ Problem or issue in pump</small></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['Turning on', 0], ['Water not pumping', 1], ['Low pressure', 1], ['High pressure', 0], ['Auto turn off', 0], ['Start takes time', 0]].map(([n, on]) => `<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:var(--var);font-size:13px;font-weight:600"><span class="box" style="margin:0;flex:none;${on ? '' : 'background:transparent;border:2px solid var(--line);color:transparent'}">${I('check', 13)}</span>${n}</div>`).join('')}</div>`, btn('आगे', 'Next'));

  scr('53-jb-new-3', 'New job 3/4: description and photos', { step: '3 / 4' }, `${PG(3, 4)}${H('विवरण और फ़ोटो', 'Issue description and photos')}
    ${fl('समस्या का विवरण', 'Issue description (type or speak)', 'पंप चलता है पर पानी ऊपर नहीं आता।', 'mic', { h: 70 })}
    ${photoGrid([['पंप (शुरुआत)', 'Pump (Initial)'], ['पंप (क्लोज़-अप)', 'Pump (Close-up)'], ['मीटर रीडिंग', 'Meter Reading'], ['बिल कॉपी', 'Bill Copy'], ['अतिरिक्त सामान', 'Extra Equipment'], ['अन्य', 'Other']], 3)}`, btn('आगे', 'Next'));

  scr('54-jb-new-4', 'New job 4/4: engineer and create', { step: '4 / 4' }, `${PG(4, 4)}${H('इंजीनियर चुनें और बनाएँ', 'Pick the engineer and create')}
    ${lst(sum([['ग्राहक / Customer', 'शर्मा एग्रो फ़ार्म · Regular'], ['पंप / Pump', 'Kirloskar · वारंटी में / In warranty'], ['शिकायत / Complaint', 'By Mobile Call · Field']]))}
    ${body(`${fl('इंजीनियर (फील्ड)', 'Assigned to · list of Engineer (Field)', 'अमित कुमार', 'user', { chev: true, focus: true })}`)}
    <div class="note" style="margin-top:12px">काम नंबर अपने आप बनता है: JID + क्रम + माह-वर्ष / Job id is made automatically: JID + number + month-year</div>`, btn('काम बनाएँ', 'Create job'));

  // 55 job status, Manager / Admin / Owner
  const ico = `<div style="display:flex;gap:10px;margin-top:12px">${roundIcon('edit')}${roundIcon('chat')}${roundIcon('phone')}</div>`;
  scr('55-jb-status', 'Job status (Manager)', {}, `${hdr(J[0])}
    ${kvl([['शिकायत करने वाले / Complaint person', 'शर्मा एग्रो फ़ार्म'], ['सौंपा / Assigned to', 'अमित कुमार'], ['तारीख / Complaint date', '26-11-2026'], ['वारंटी / Warranty', 'In Warranty'], ['तरीका और प्रकार / Method · type', 'By Mobile Call · Field'], ['मेक, सीरियल / Make, SL no', 'Kirloskar · KS-5H-20418'], ['ग्राहक / Customer type', 'Regular']])}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('edit', 'एडिट', 'Edit')}${tile('chat', 'मैसेज', 'WhatsApp')}${tile('phone', 'कॉल', 'Call')}${tile('box', 'पुर्ज़े', 'Parts')}${tile('doc', 'बिल', 'Bill')}</div>`, `${btn('स्थिति अपडेट', 'Update repair status')}${btn('बंद / फिर खोलें', 'End / Reopen', 'ghost')}`);

  // 56 update status dialog and 57 end/reopen dialog (AlertDialog in Job_Status_Activity)
  scr('56-jb-dlg-status', 'Dialog: Update Status', {}, `${hdr(J[0])}${kvl([['सौंपा / Assigned to', 'अमित कुमार'], ['वारंटी / Warranty', 'In Warranty']])}${dlg('Update Status', opt('लंबित', 'Pending') + opt('पूरा', 'Completed'), '')}`, btn('स्थिति अपडेट', 'Update repair status'));
  scr('57-jb-dlg-end', 'Dialog: End or Reopen', {}, `${hdr(J[2], 'done')}${kvl([['सौंपा / Assigned to', 'सुनील यादव'], ['वारंटी / Warranty', 'In Warranty']])}${dlg('Choose Action', '<div style="font-size:15px;color:var(--muted)">Do you want to End this job or Reopen it?</div>', '<span>Reopen</span><span>End</span>')}`, btn('बंद / फिर खोलें', 'End / Reopen'));

  // 58 edit job (also the place where a job moves between field and workshop)
  scr('58-jb-edit', 'Edit job', {}, `${H('काम एडिट करें', 'Edit job · JID0421126 · Manager, Admin, Owner')}
    ${body(`${fl('ग्राहक का नाम', 'Customer name', 'शर्मा एग्रो फ़ार्म', 'user')}
      <div>${cap('शिकायत का प्रकार', 'Complaint type · change to move the job')}${seg(['Field', 'Workshop'], 1)}</div>
      ${fl('इंजीनियर (वर्कशॉप)', 'Assigned to', 'राहुल वर्मा', 'user', { chev: true, focus: true })}
      ${fl('वारंटी', 'Warranty status', 'In Warranty', 'check', { chev: true })}`)}
    <div class="lbl" style="margin:14px 0 6px"><b>इंजीनियर के अपडेट</b> <small>/ Engineer updates (shown below the form)</small></div>
    ${lst(`<div class="row" style="padding:11px 16px"><div class="tx"><div class="t1" style="font-size:14px">अमित कुमार · 27-11-2026</div><div class="t2">Workshop Repair: Needed · मोटर जली / motor burnt</div></div></div>`, 'margin-top:0')}`, btn('काम अपडेट करें', 'Update job'));

  // 59 job status, engineer
  scr('59-jb-status-eng', 'Job status (Engineer)', {}, `${hdr(J[0])}
    ${kvl([['ग्राहक / Customer', 'शर्मा एग्रो फ़ार्म'], ['शिकायत / Complaint', 'पानी नहीं निकलता / Water not pumping'], ['मेक, सीरियल / Make, SL no', 'Kirloskar · KS-5H-20418'], ['वारंटी / Warranty', 'In Warranty']])}
    <div style="display:flex;gap:8px;margin-top:12px">${tile('chat', 'WhatsApp', 'Ask location')}${tile('phone', 'कॉल', 'Call')}${tile('box', 'पुर्ज़े', 'Spare parts used')}</div>
    <div class="note" style="margin-top:12px">फील्ड इंजीनियर को WhatsApp और कॉल दिखता है, वर्कशॉप इंजीनियर को नहीं / Shown to Field engineers only. No edit, no bill for engineers.</div>`, `${btn('स्थिति अपडेट', 'Update repair status')}${btn('पूरा', 'Complete', 'ghost')}`);

  // 60-62 engineer update form (Update_Job_Engineer_Workshop / Field)
  scr('60-jb-upd-1', 'Update 1/3: findings', { step: '1 / 3' }, `${PG(1, 3)}${H('काम की जानकारी', 'Update repair · JID0421126')}
    ${body(`${fl('खरीद तारीख', 'Purchase date', '12-03-2025', 'cal', { chev: true })}
      <div>${cap('वारंटी अपडेट', 'Warranty status update')}${seg(['In Warranty', 'Out of Warranty'], 0)}</div>`)}
    <div class="lbl" style="margin:14px 0 6px"><b>पंप की समस्या अपडेट</b> <small>/ Problem update</small></div>
    ${lst(chk('पानी नहीं निकलता / Water not pumping', 1) + chk('कम दबाव / Low pressure', 0) + chk('ऑटो बंद / Auto turn off', 1), 'margin-top:0')}
    ${body(`${fl('टिप्पणी', 'Comments (type or speak)', 'इम्पेलर घिसा है, मैकेनिकल सील बदलनी है।', 'mic', { h: 70 })}`, 'margin-top:12px')}`, btn('आगे', 'Next'));

  scr('61-jb-upd-2', 'Update 2/3: field choices', { step: '2 / 3' }, `${PG(2, 3)}${H('अगला कदम', 'Next steps · Field engineer form')}
    ${body(`<div>${cap('अगले दिन मरम्मत', 'Next-Day Repair')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      <div>${cap('दूसरा इंजीनियर चाहिए', 'Need Another Engineer')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      <div>${cap('वर्कशॉप मरम्मत', 'Workshop Repair (Field only)')}${seg(['Needed', 'Not-Needed'], 0)}</div>
      ${fl('खर्च', 'Expense (Field only)', '₹ 350', 'rupee')}
      ${fl('मेक / सीरियल', 'Make and SL No', 'Kirloskar · KS-5H-20418', 'camera')}
      ${fl('लगे पुर्ज़े', 'Spare Parts Used (speak)', 'मैकेनिकल सील, बेयरिंग', 'mic')}`)}
    <div class="note" style="margin-top:12px">Needed पर मैनेजर को सूचना की कोशिश (अभी केवल लॉग) / Manager alert is log only</div>`, btn('आगे', 'Next'));

  scr('62-jb-upd-3', 'Update 3/3: nine photos', { step: '3 / 3' }, `${PG(3, 3)}${H('फ़ोटो', 'Field and spare parts pictures · up to 9')}
    ${photoGrid([['पंप मिला', 'Pump Received'], ['पंप के साथ सामान', 'Accessories with Pump'], ['साइट की फ़ोटो', 'Site Overview (Field)'], ['खराब पुर्ज़ा', 'Faulty Part #2'], ['लगा पुर्ज़ा 1', 'Spare Part Used #1'], ['लगा पुर्ज़ा 2', 'Spare Part Used #2'], ['लगा पुर्ज़ा 3', 'Spare Part Used #3'], ['अन्य', 'Other / Optional'], ['पंप सौंपा', 'Pump Handover']], 4)}`, btn('काम अपडेट करें', 'Update job'));

  // 63 spare parts used, engineer
  scr('63-jb-parts-eng', 'Spare parts used (Engineer)', {}, `${H('लगे हुए पुर्ज़े', 'Spare parts used · JID0421126')}
    ${lst(`<div class="row" style="padding:10px 16px;background:var(--var)"><div class="tx t2" style="flex:1.2">कोड / Code</div><div class="tx t2" style="flex:3">पुर्ज़ा / Item</div><div class="t2">मात्रा / Qty</div></div>
      <div class="row"><div class="tx" style="flex:1.2;font-size:14px">SP014</div><div class="tx" style="flex:3;font-size:15px">मैकेनिकल सील<div style="font-size:12px;color:var(--muted)">Mechanical seal</div></div>${stepper(1)}</div>
      <div class="row"><div class="tx" style="flex:1.2;font-size:14px">SP021</div><div class="tx" style="flex:3;font-size:15px">बेयरिंग 6205<div style="font-size:12px;color:var(--muted)">Bearing 6205</div></div>${stepper(2)}</div>`, 'margin-top:12px')}
    <div class="note" style="margin-top:12px">पंक्ति दबाकर रखें तो हट जाती है और स्टॉक वापस होता है / Long-press a row to remove it, stock goes back</div>`, `${btn('हो गया', 'Done')}${btn('जोड़ें / हटाएँ', 'Add / Remove', 'ghost')}`);

  // 64 spare parts for the job, manager final list
  scr('64-jb-parts-mgr', 'Spare parts for the job (Manager)', {}, `${H('काम के पुर्ज़े', 'Final parts list · JID0421126')}
    ${lst(`<div class="row" style="padding:10px 16px;background:var(--var)"><div class="tx t2">इंजीनियर के अनुसार / As used by the engineer</div></div>
      <div class="row"><div class="tx" style="font-size:15px">SP014 · मैकेनिकल सील<div style="font-size:12px;color:var(--muted)">Mechanical seal</div></div><b>1</b></div>
      <div class="row"><div class="tx" style="font-size:15px">SP021 · बेयरिंग 6205<div style="font-size:12px;color:var(--muted)">Bearing 6205</div></div><b>2</b></div>`, 'margin-top:12px')}
    <div style="display:flex;gap:8px;margin-top:12px">${tile('rupee', 'कीमत सूची', 'Price list')}${tile('box', 'स्टॉक', 'Stock')}</div>
    <div class="note" style="margin-top:12px">स्टॉक शून्य से नीचे जाए तो सेव नहीं होता / A save that would take stock below zero is refused</div>`, `${btn('सेव करें', 'Save')}${btn('जोड़ें / हटाएँ', 'Add / Remove', 'ghost')}`);

  // 65 detailed bill
  const brow = (a, b, q, c, t) => `<div style="display:flex;align-items:center;padding:8px 16px;border-bottom:1px solid var(--line)"><div style="flex:1"><div style="font-size:14px;font-weight:600">${a}</div><div style="font-size:12px;color:var(--muted)">${b} × ${q} @ ${c}</div></div><b>${t}</b></div>`;
  scr('65-jb-bill', 'Detailed bill', {}, `${H('विस्तृत बिल', 'Detailed bill · JID0421126')}
    ${lst(brow('SP014 मैकेनिकल सील', 'Mechanical seal', 1, '₹450', '₹450') + brow('SP021 बेयरिंग 6205', 'Bearing', 2, '₹180', '₹360') + brow('अन्य / Mismatch', 'Labour and visit', 1, '₹500', '₹500') + `<div style="display:flex;padding:8px 16px;border-bottom:1px solid var(--line);color:var(--muted)"><div style="flex:1">कुल / Total</div><b style="color:var(--ink)">₹1,310</b></div><div style="display:flex;padding:8px 16px;border-bottom:1px solid var(--line);color:var(--muted)"><div style="flex:1">छूट / Discount</div><b style="color:var(--ink)">− ₹110</b></div><div class="row" style="padding:11px 16px;background:color-mix(in srgb,var(--accent) 14%,transparent)"><div class="tx t1">अंतिम बिल / Final bill</div><b class="serif" style="font-size:22px">₹1,200</b></div>`, 'margin-top:12px')}
    <div class="note" style="margin-top:12px">छूट सेव नहीं होती / Discount is not saved today</div>`, `${btn('बिल फ़ाइनल और PDF', 'Finalize bill')}${btn('बिल सेव करें', 'Update bill', 'ghost')}`);
  // ---------- screens that differ per cycle, and the engineer status flow (ids 66-77) ----------
  // 66-67: cycle 2, the customer brings the pump to the workshop (Walk-in, Workshop)
  scr('66-jb-new-ws', 'New job, workshop (cycle 2): customer and complaint', { step: '1 / 4' }, `${PG(1, 4)}${H('पंप वर्कशॉप में लाया गया', 'Cycle 2 · Customer brings the pump · Customer and complaint')}
    ${body(`${fl('ग्राहक का नाम', 'Customer name', 'गुप्ता वाटर सप्लाई', 'user')}${fl('संपर्क नंबर', 'Contract no. (customer mobile)', '98765 43210', 'phone')}
      <div>${cap('ग्राहक प्रकार', 'Customer type')}${seg(['Regular', 'VIP'], 1)}</div>
      <div>${cap('शिकायत का तरीका', 'Complaint method')}${seg(['Online', 'By Mobile Call', 'Walk-in', 'Other'], 2)}</div>
      <div>${cap('शिकायत का प्रकार', 'Complaint type')}${seg(['Field', 'Workshop'], 1)}</div>`)}`, btn('आगे', 'Next'));
  scr('67-jb-new-ws-eng', 'New job, workshop: pick Engineer (Workshop)', { step: '4 / 4' }, `${PG(4, 4)}${H('वर्कशॉप इंजीनियर चुनें', 'Pick the workshop engineer')}
    ${lst(sum([['ग्राहक / Customer', 'गुप्ता वाटर सप्लाई · VIP'], ['पंप / Pump', 'Crompton 2 HP · वारंटी के बाहर / Out of warranty'], ['शिकायत / Complaint', 'Walk-in · Workshop']]))}
    ${dlg('Select Engineer (Workshop)', opt('राहुल वर्मा', 'Rahul Verma') + opt('मोहित शर्मा', 'Mohit Sharma'), '<span>Cancel</span>')}`, btn('काम बनाएँ', 'Create job'));

  // 68-70: Engineer (Workshop) update form: no Workshop Repair, no Expense, no Site Overview
  scr('68-jb-upd-w1', 'Workshop update 1/3: findings', { step: '1 / 3' }, `${PG(1, 3)}${H('वर्कशॉप में जाँच', 'Update repair · Workshop engineer · JID0411126')}
    ${body(`${fl('खरीद तारीख', 'Purchase date', '04-06-2024', 'cal', { chev: true })}
      <div>${cap('वारंटी अपडेट', 'Warranty status update')}${seg(['In Warranty', 'Out of Warranty'], 1)}</div>`)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">${[['Turning on', 0], ['Water not pumping', 0], ['Low pressure', 1], ['High pressure', 0], ['Auto turn off', 0], ['Start takes time', 0]].map(([n, on]) => `<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:var(--var);font-size:13px;font-weight:600"><span class="box" style="margin:0;flex:none;${on ? '' : 'background:transparent;border:2px solid var(--line);color:transparent'}">${I('check', 13)}</span>${n}</div>`).join('')}</div>
    ${body(`${fl('टिप्पणी', 'Comments (type or speak)', 'ओवरहॉल किया, बेयरिंग और सील बदली, टेस्ट ठीक।', 'mic', { h: 70 })}`, 'margin-top:12px')}`, btn('आगे', 'Next'));
  scr('69-jb-upd-w2', 'Workshop update 2/3: next steps', { step: '2 / 3' }, `${PG(2, 3)}${H('अगला कदम', 'Next steps · Workshop engineer form')}
    ${body(`<div>${cap('अगले दिन मरम्मत', 'Next-Day Repair')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      <div>${cap('दूसरा इंजीनियर चाहिए', 'Need Another Engineer')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      ${fl('मेक / सीरियल', 'Make and SL No', 'Crompton · CR-2H-77310', 'camera')}
      ${fl('लगे पुर्ज़े', 'Spare Parts Used (speak)', 'बेयरिंग 6205, मैकेनिकल सील', 'mic')}`)}
    <div class="note" style="margin-top:12px">वर्कशॉप फ़ॉर्म में Workshop Repair और Expense नहीं होते / No Workshop Repair or Expense on this form</div>`, btn('आगे', 'Next'));
  scr('70-jb-upd-w3', 'Workshop update 3/3: nine photos', { step: '3 / 3' }, `${PG(3, 3)}${H('फ़ोटो', 'Pump Received at the start, Pump Handover at the end')}
    ${photoGrid([['पंप मिला', 'Pump Received'], ['पंप के साथ सामान', 'Accessories with Pump'], ['खराब पुर्ज़ा 1', 'Faulty Part #1'], ['खराब पुर्ज़ा 2', 'Faulty Part #2'], ['लगा पुर्ज़ा 1', 'Spare Part Used #1'], ['लगा पुर्ज़ा 2', 'Spare Part Used #2'], ['लगा पुर्ज़ा 3', 'Spare Part Used #3'], ['अन्य', 'Other / Optional'], ['पंप सौंपा', 'Pump Handover']], 9)}`, btn('काम अपडेट करें', 'Update job'));

  // 71: after Update Job, the engineer sees the result. The status does not change by itself.
  scr('71-jb-upd-saved', 'Update saved', { back: false }, `<div style="margin-top:26px">${heroOf(p, 'check', 'ok')}</div>${H('अपडेट सेव हुआ', 'Your update is saved on the job')}
    ${lst(sum([['काम / Job', 'JID0421126 · शर्मा एग्रो फ़ार्म'], ['स्थिति / Status', 'लंबित / Pending (बदली नहीं / unchanged)'], ['अगला / Next', 'काम पूरा हो गया हो तो Complete दबाएँ / Press Complete when the work is finished']]), 'margin-top:16px')}`, `${btn('काम पूरा करें', 'Complete job')}${btn('काम पर वापस', 'Back to job', 'ghost')}`);

  // 72: Complete button result (status Completed, engineer and type are cleared, job leaves the engineer list)
  scr('72-jb-completed', 'Job completed', { back: false }, `<div style="margin-top:26px">${heroOf(p, 'check', 'ok')}</div>${H('काम पूरा हुआ', 'Job marked as Completed')}
    ${lst(sum([['काम / Job', 'JID0421126 · शर्मा एग्रो फ़ार्म'], ['स्थिति / Status', 'पूरा / Completed'], ['पूरा किया / Completed by', 'Engineer (Field): अमित कुमार'], ['आपकी सूची / Your list', 'काम सूची से हट गया / Job leaves your list']]), 'margin-top:16px')}`, btn('मेरे काम', 'My jobs'));

  // 73: manager is told when an engineer ticks Needed (v1 only logs this; v2 sends it)
  scr('73-jb-alert', 'Manager alert: workshop repair needed', { back: true }, `${H('सूचनाएँ', 'Notifications · Manager')}
    ${lst(`<div class="row" style="flex-direction:column;align-items:stretch;gap:6px;padding:14px 16px;border-left:4px solid var(--accent)"><div style="display:flex;justify-content:space-between"><b style="font-size:15px">वर्कशॉप मरम्मत ज़रूरी</b><span class="t2" style="margin:0">27 Nov · 11:40</span></div><div class="t2" style="margin:0"><span class="link" style="font-size:12px">JID0421126</span> · शर्मा एग्रो फ़ार्म</div><div style="font-size:14px">अमित कुमार: मोटर जली, साइट पर ठीक नहीं हो सकता।</div><div class="t2" style="margin:0">Amit Kumar: motor burnt, cannot be repaired on site (Workshop Repair: Needed)</div></div>
      <div class="row" style="flex-direction:column;align-items:stretch;gap:6px;padding:14px 16px"><div style="display:flex;justify-content:space-between"><b style="font-size:15px">दूसरा इंजीनियर चाहिए</b><span class="t2" style="margin:0">26 Nov · 16:05</span></div><div class="t2" style="margin:0"><span class="link" style="font-size:12px">JID0391126</span> · मीना वर्मा</div></div>`, 'margin-top:12px')}
    <div class="note" style="margin-top:12px">v1 में यह सूचना केवल लॉग होती है, v2 में भेजी जाएगी / v1 only logs this, v2 sends it</div>`, `${btn('काम खोलें', 'Open job')}${btn('काम एडिट करें', 'Edit job', 'ghost')}`);

  // 74: manager job status with the history of engineer updates (the story of the cycle)
  scr('74-jb-history', 'Job status with engineer updates (cycle 3)', {}, `${hdr(J[0])}
    ${card(tl([['done', 'बना · Field · अमित कुमार', '26 Nov · Created · By Mobile Call'], ['done', 'अमित: साइट पर जाँच', '27 Nov · Workshop Repair: Needed · 4 फ़ोटो / photos'], ['done', 'मैनेजर: वर्कशॉप को सौंपा', '27 Nov · type Workshop · राहुल वर्मा'], ['done', 'राहुल: ओवरहॉल और टेस्ट', '29 Nov · Pump Received · Pump Handover'], ['now', 'मैनेजर: वापस साइट के लिए', '30 Nov · type Field · अमित कुमार · Pending'], ['', 'अमित: लगाया, वायरिंग, टेस्ट', 'बाकी / Pending']]), 'margin-top:12px;padding:16px 16px 2px')}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('edit', 'एडिट', 'Edit')}${tile('chat', 'मैसेज', 'WhatsApp')}${tile('phone', 'कॉल', 'Call')}${tile('box', 'पुर्ज़े', 'Parts')}${tile('doc', 'बिल', 'Bill')}</div>`, `${btn('स्थिति अपडेट', 'Update repair status')}`);

  // 75: manager sends the overhauled pump back to the field (Workshop -> Field, status Pending)
  scr('75-jb-edit-back', 'Edit job: send back to site (cycle 3)', {}, `${H('वापस साइट पर भेजें', 'Edit job · JID0421126 · pump overhauled and tested')}
    ${body(`${fl('ग्राहक का नाम', 'Customer name', 'शर्मा एग्रो फ़ार्म', 'user')}
      <div>${cap('शिकायत का प्रकार', 'Complaint type · back to Field')}${seg(['Field', 'Workshop'], 0)}</div>
      ${fl('इंजीनियर (फील्ड)', 'Assigned to', 'अमित कुमार', 'user', { chev: true, focus: true })}`)}
    <div class="lbl" style="margin:14px 0 6px"><b>अंतिम वर्कशॉप अपडेट</b> <small>/ Last workshop update</small></div>
    ${lst(`<div style="padding:11px 16px"><div style="font-size:14px;font-weight:600">राहुल वर्मा · 29-11-2026</div><div style="font-size:12px;color:var(--muted)">ओवरहॉल, टेस्ट ठीक · Pump Handover फ़ोटो</div></div>`, 'margin-top:0')}
    <div class="note" style="margin-top:12px">फिर स्थिति Pending करें / Then set the status to Pending (Update Repair Status)</div>`, btn('काम अपडेट करें', 'Update job'));

  // 76: Field engineer at the site after the workshop: install, wiring, commission and test
  scr('76-jb-upd-install', 'Field update: install, wiring, test (cycle 3)', {}, `${H('साइट पर लगाया और टेस्ट', 'Update repair · Field engineer · JID0421126')}
    ${body(`${fl('टिप्पणी', 'Comments (type or speak)', 'पंप लगाया, वायरिंग की, चालू करके टेस्ट किया, पानी ठीक आ रहा है।', 'mic', { h: 88, focus: true })}
      <div>${cap('अगले दिन मरम्मत', 'Next-Day Repair')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      <div>${cap('वर्कशॉप मरम्मत', 'Workshop Repair')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      ${fl('खर्च', 'Expense', '₹ 600 · वायरिंग सामान / wiring material', 'rupee')}`)}
    ${photoGrid([['साइट की फ़ोटो', 'Site Overview'], ['पंप सौंपा', 'Pump Handover']], 2)}`, btn('काम अपडेट करें', 'Update job'));

  // 77: an engineer's list: only own jobs, the start of the engineer flow
  scr('77-jb-eng-list', 'Engineer jobs list (own jobs only)', { back: false }, `${H('मेरे काम', 'My jobs · Engineer (Field)')}${tabs('सब 2', 'नया 0', 'लंबित 2', 0)}
    ${lst([J[0], [J[2][0], 'सिंह फ़ार्म हाउस', 'Singh Farm House', 'Kirloskar 3 HP', 'अमित कुमार', 'pend', 'Field', 'out', 'कम दबाव / Low pressure', 0]].map(jcard).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">सूची में केवल आपको सौंपे काम दिखते हैं / Only jobs assigned to you appear. Completed jobs leave this list.</div>`);

  // =============== stock cycle (real v1: Price list -> Order -> Receive -> Stock -> Used on a job), ids 80-89 ===============
  const SK = [['SP001', 'कंट्रोलर', 'Controller', 6, '₹2,400'], ['SP002', 'मोटर 1 HP', 'Motor 1 HP', 3, '₹3,800'], ['SP014', 'मैकेनिकल सील', 'Mechanical seal', 8, '₹450'], ['SP021', 'बेयरिंग 6205', 'Bearing 6205', 12, '₹180'], ['SP030', 'इम्पेलर', 'Impeller', 4, '₹650']];
  const grid = (cells, w, head, st = '') => `<div style="display:flex;align-items:center;gap:8px;padding:${head ? '9px' : '11px'} 14px;${head ? 'background:var(--var);font-size:12px;color:var(--muted);font-weight:600' : 'border-bottom:1px solid var(--line);font-size:14px'};${st}">${cells.map((c, i) => `<div style="flex:${w[i]};min-width:0${i === cells.length - 1 && w.length > 2 ? ';text-align:right' : ''}">${c}</div>`).join('')}</div>`;
  const nm = (hi, en) => `<b>${hi}</b><div style="font-size:11.5px;color:var(--muted)">${en}</div>`;
  const stockTable = (edit, n = 5) => lst(grid(['कोड / Code', 'पुर्ज़ा / Item', 'मात्रा / Qty'], [1.1, 3, 1], 1) + SK.slice(0, n).map(r => grid([r[0], nm(r[1], r[2]), edit ? `<span style="display:inline-block;min-width:34px;padding:4px 8px;border-radius:8px;border:1.5px solid var(--accent);text-align:center;font-weight:700">${r[3]}</span>` : `<b class="serif" style="font-size:17px">${r[3]}</b>`], [1.1, 3, 1])).join(''), 'margin-top:12px');
  const ocard = (id, by, on, items) => `<div class="row" style="flex-direction:column;align-items:stretch;gap:6px;padding:12px 14px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:13px">Order ID: ${id}</b>${pl('warn', 'Pending')}</div><div class="t2" style="margin:0">Ordered By: ${by} · ${on}</div><div style="font-size:13px">${items}</div><div style="display:flex;gap:6px;margin-top:2px"><span style="flex:1;text-align:center;padding:9px 4px;border-radius:12px;background:var(--ink);color:var(--onink);font-size:12.5px;font-weight:700">Arrived</span><span style="flex:1;text-align:center;padding:9px 4px;border-radius:12px;background:var(--var);font-size:12.5px;font-weight:700">Partial</span><span style="flex:1;text-align:center;padding:9px 4px;border-radius:12px;background:var(--var);font-size:12.5px;font-weight:700">Not Arrived</span></div></div>`;
  const O1 = ocard('SPODR.261126.1015', 'Manager: अंशु गुप्ता', '26/11/2026 10:15 AM', 'SP014 - Mechanical seal (x10), SP021 - Bearing 6205 (x20)');
  const flowStrip = (n) => `<div style="display:flex;gap:4px;margin-top:10px">${['कीमत / Price', 'ऑर्डर / Order', 'प्राप्त / Receive', 'स्टॉक / Stock', 'काम में / Used'].map((t, i) => `<span style="flex:1;text-align:center;padding:6px 2px;border-radius:10px;font-size:10.5px;font-weight:700;${i === n ? 'background:var(--ink);color:var(--onink)' : 'background:var(--var);color:var(--muted)'}">${t}</span>`).join('')}</div>`;

  // 80 stock on hand (everyone except Super Admin reaches it from the dashboard)
  scr('80-st-stock', 'Stock on hand with pending orders', { back: false }, `${H('स्टॉक', 'Spare parts stock')}${flowStrip(3)}${stockTable(false, 3)}
    <div class="lbl" style="margin:14px 0 6px"><b>बाकी ऑर्डर</b> <small>/ Latest orders not completed</small></div>${lst(O1, 'margin-top:0')}`, `<div style="display:flex;gap:8px"><div style="flex:1">${btn('ऑर्डर', 'Parts Order')}</div><div style="flex:1">${btn('कीमत', 'Price List', 'ghost')}</div></div>${btn('जोड़ें / हटाएँ', 'Add / Remove', 'ghost')}`);
  // 81 edit mode
  scr('81-st-stock-edit', 'Stock edit mode', { back: true }, `${H('स्टॉक बदलें', 'Edit mode · long-press a row to remove it')}${flowStrip(3)}${stockTable(true)}
    <div style="display:flex;align-items:center;gap:10px;margin-top:12px;color:var(--accent);font-weight:700">${I('plus', 20)}<span>पंक्ति जोड़ें / Add a row</span></div>
    <div class="note" style="margin-top:12px">v1 में हो गया दबाने पर बदलाव ऐसी जगह सेव होते हैं जिसे कोई नहीं पढ़ता, v2 में सीधे पुर्ज़े का स्टॉक बदलेगा / In v1 Done saves to a place nothing reads (fault E.4). v2 must change the part stock itself.</div>`, btn('हो गया', 'Done'));
  // 82 price list
  scr('82-st-price', 'Price list', { back: true }, `${H('कीमत सूची', 'Spare parts price list')}${flowStrip(0)}${lst(grid(['कोड / Code', 'पुर्ज़ा / Item', 'कीमत / Price'], [1.1, 3, 1.2], 1) + SK.map(r => grid([r[0], nm(r[1], r[2]), `<b>${r[4]}</b>`], [1.1, 3, 1.2])).join(''), 'margin-top:12px')}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('box', 'स्टॉक', 'Stock')}${tile('doc', 'ऑर्डर', 'Order')}${tile('clock', 'कीमत इतिहास', 'Price History')}</div>`, `${btn('कीमत अपडेट', 'Update Price')}${btn('नया पुर्ज़ा जोड़ें', 'Add New Spare Part', 'ghost')}`);
  // 83 add new spare part
  scr('83-st-price-add', 'Add new spare part', {}, `${H('नया पुर्ज़ा', 'Add New Spare Part')}${flowStrip(0)}
    ${body(`${fl('कोड', 'Item code', 'SP041', 'box')}${fl('पुर्ज़ा', 'Item name', 'वॉटर सील 20 mm', 'doc')}${fl('कीमत', 'Price', '₹ 120', 'rupee', { focus: true })}`)}
    <div class="note" style="margin-top:12px">हर बदलाव पर कीमत इतिहास में एक पंक्ति जुड़ती है: कौन, कब / Every save adds a history line: who and when</div>`, btn('सेव करें', 'Save'));
  // 84 order parts
  scr('84-st-order', 'Order parts', { back: true }, `${H('पुर्ज़े ऑर्डर', 'Create an order from the price list')}${flowStrip(1)}
    ${lst(`<div class="row" style="padding:10px 14px"><div class="tx" style="font-size:15px">SP014 · मैकेनिकल सील<small>Mechanical seal</small></div>${stepper(10)}</div><div class="row" style="padding:10px 14px"><div class="tx" style="font-size:15px">SP021 · बेयरिंग 6205<small>Bearing 6205</small></div>${stepper(20)}</div><div class="row" style="padding:10px 14px;color:var(--accent);font-weight:700">${I('plus', 20)}<div class="tx" style="font-size:14px">पंक्ति जोड़ें / Add row</div></div>`, 'margin-top:12px')}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('box', 'स्टॉक', 'Stock')}${tile('rupee', 'कीमत', 'Price List')}${tile('clock', 'ऑर्डर इतिहास', 'Order History')}</div>
    <div class="note" style="margin-top:12px">ऑर्डर नंबर अपने आप: SPODR + तारीख + समय / Order id is automatic: SPODR + date + time. Status starts Pending.</div>`, btn('ऑर्डर बनाएँ', 'Create Order'));
  // 85 receive: order cards
  scr('85-st-receive', 'Receive an order', { back: true }, `${H('माल प्राप्त करें', 'Orders waiting to arrive · latest 5 not completed')}${flowStrip(2)}
    ${lst(O1 + ocard('SPODR.241126.1620', 'Admin: अंशु गुप्ता', '24/11/2026 04:20 PM', 'SP030 - Impeller (x6)').replace('Pending', 'Partially Arrived').replace(/pillst warn/, 'pillst ok'), 'margin-top:12px')}
    <div class="note" style="margin-top:12px"><b>Arrived</b>: पूरा माल स्टॉक में, ऑर्डर Completed / all goes to stock, order Completed. <b>Not Arrived</b>: कुछ नहीं बदलता / nothing changes.</div>`);
  // 86 partial dialog
  scr('86-st-partial', 'Partial arrival dialog', { back: true }, `${H('माल प्राप्त करें', 'Orders waiting to arrive')}${flowStrip(2)}${lst(O1, 'margin-top:12px')}
    ${dlg('Partial Arrival Confirmation', `<div style="font-size:13px;color:var(--muted);margin-bottom:4px">Received qty for: SP014 - Mechanical seal (Ordered: 10)</div><div class="field" style="height:44px"><span class="v">6</span></div><div style="font-size:13px;color:var(--muted);margin:10px 0 4px">Received qty for: SP021 - Bearing 6205 (Ordered: 20)</div><div class="field" style="height:44px"><span class="v">20</span></div>`, '<span>Cancel</span><span>Confirm</span>')}`);
  // 87 order history, 88 price history
  const hrow = (cells, w, st = '') => grid(cells, w, 0, st);
  scr('87-st-order-history', 'Order history', { back: true }, `${H('ऑर्डर इतिहास', 'Spare Parts Order History')}
    ${lst(grid(['Item / Order', 'Qty', 'Status'], [3, .6, 1.6], 1, 'font-size:11px') + [['SP014 Mechanical seal', 'SPODR.261126.1015', 10, 'Completed', '27/11'], ['SP021 Bearing 6205', 'SPODR.261126.1015', 20, 'Completed', '27/11'], ['SP030 Impeller', 'SPODR.241126.1620', 6, 'Partially Arrived', '25/11'], ['SP002 Motor 1 HP', 'SPODR.201126.0930', 2, 'Not Arrived', '-']].map(r => grid([`<b style="font-size:13px">${r[0]}</b><div style="font-size:11px;color:var(--muted)">${r[1]}</div>`, r[2], `<span style="font-size:12px;font-weight:700">${r[3]}</span><div style="font-size:10.5px;color:var(--muted)">${r[4]}</div>`], [3, .6, 1.6])).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">v1 में यह स्क्रीन खाली रहती है (fault E.15), v2 में हर स्थिति बदलाव की पंक्ति दिखेगी / In v1 this screen stays empty (fault E.15). v2 shows every status change.</div>`);
  scr('88-st-price-history', 'Price update history', { back: true }, `${H('कीमत इतिहास', 'Price Update History')}
    ${lst(grid(['Code', 'Item', 'Price', 'By · On'], [.9, 2.2, 1, 1.9], 1, 'font-size:11px') + [['SP014', 'Mechanical seal', '₹450', 'अंशु गुप्ता · 25/11'], ['SP021', 'Bearing 6205', '₹180', 'अंशु गुप्ता · 25/11'], ['SP030', 'Impeller', '₹650', 'अंशु गुप्ता · 20/11'], ['SP014', 'Mechanical seal', '₹420', 'अंशु गुप्ता · 02/10']].map(r => grid(r.map((c, i) => i === 3 ? `<span style="font-size:11.5px">${c}</span>` : c), [.9, 2.2, 1, 1.9])).join(''), 'margin-top:12px')}`);
  // 89 result of Arrived
  scr('89-st-arrived', 'Order completed, stock increased', { back: false }, `<div style="margin-top:22px">${heroOf(p, 'check', 'ok')}</div>${H('स्टॉक बढ़ गया', 'Order completed · stock updated')}
    ${lst(sum([['ऑर्डर / Order', 'SPODR.261126.1015 · Completed'], ['SP014 मैकेनिकल सील', '8 → 18'], ['SP021 बेयरिंग 6205', '12 → 32'], ['इतिहास / History', 'Spare_Parts_Order_History में पंक्ति जुड़ी / a line is added']]), 'margin-top:16px')}
    <div class="note" style="margin-top:12px">आगे: काम में पुर्ज़े लगाने पर स्टॉक घटता है / Next: using parts on a job reduces stock (screens 63 and 64)</div>`, btn('स्टॉक देखें', 'Back to stock'));

  // =============== analytics: dashboards, statistics, reports (ids 90-98). Numbers are sample data. ===============
  const hb = (lab, v, max, col = 'var(--accent)', sub = '') => `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px"><span style="font-weight:600">${lab}${sub ? ` <span style="font-weight:400;color:var(--muted)">${sub}</span>` : ''}</span><b>${v}</b></div><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="width:${Math.round(v / max * 100)}%;height:100%;background:${col}"></div></div></div>`;
  const stackBar = (parts) => { const tot = parts.reduce((a, x) => a + x[1], 0); return `<div style="display:flex;height:18px;border-radius:9px;overflow:hidden;margin-top:6px">${parts.map(x => `<div style="width:${x[1] / tot * 100}%;background:${x[2]}"></div>`).join('')}</div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:8px;font-size:12px">${parts.map(x => `<span style="display:flex;align-items:center;gap:5px"><i style="width:10px;height:10px;border-radius:3px;background:${x[2]};display:inline-block"></i>${x[0]} <b>${x[1]}</b></span>`).join('')}</div>`; };
  const sect = (hi, en, inner, st = '') => `<div class="card" style="margin-top:12px;padding:14px 16px;${st}"><div style="font-size:13px;margin-bottom:8px"><b>${hi}</b> <span style="color:var(--muted)">/ ${en}</span></div>${inner}</div>`;
  const kpi = (n, hi, en, c) => `<div style="flex:1;padding:12px;border-radius:18px;background:var(--var)"><div class="serif" style="font-size:26px;font-weight:700;color:var(--${c})">${n}</div><div style="font-size:12px;line-height:1.3">${hi}<div style="font-size:11px;color:var(--muted)">${en}</div></div></div>`;
  const per = (a) => tabs(a[0], a[1], a[2], 2);

  // 90 dashboard for Manager, Admin, Owner: counts by status, each card opens the jobs list for that status
  scr('90-an-dash-mgr', 'Dashboard counts (Manager, Admin, Owner)', { back: false }, `${H('डैशबोर्ड', 'Dashboard · Manager, Admin, Owner')}
    <div style="display:flex;gap:10px;margin-top:14px">${kpi(3, 'नया', 'New', 'warn')}${kpi(6, 'लंबित', 'Pending', 'ink')}</div>
    <div style="display:flex;gap:10px;margin-top:10px">${kpi(9, 'पूरा', 'Completed', 'ok')}${kpi(36, 'बंद', 'Ended', 'muted')}</div>
    ${sect('ध्यान दें', 'Needs attention', `<div style="font-size:13.5px;line-height:1.5"><b style="color:var(--err)">3</b> काम 7 दिन से लंबित / jobs pending over 7 days<br><b style="color:var(--warn)">9</b> पूरे काम बिल के इंतज़ार में / completed jobs waiting for the bill</div>`)}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('plus', 'नया काम', 'New job')}${tile('clip', 'काम', 'Jobs')}${tile('box', 'पुर्ज़े', 'Parts')}${tile('bar', 'आँकड़े', 'Statistics')}${tile('doc', 'रिपोर्ट', 'Reports')}</div>
    <div class="note" style="margin-top:12px">v1: Manager को केवल Completed गिनती दिखती है, Statistics केवल संदेश, Generate Report खाली स्क्रीन / v1 shows only the Completed count, Statistics is a message and Generate Report is empty</div>`);

  // 91 dashboard for engineers: own counts only
  scr('91-an-dash-eng', 'Dashboard counts (Engineer)', { back: false }, `${H('मेरा डैशबोर्ड', 'Dashboard · Engineer (Field)')}
    <div style="display:flex;gap:10px;margin-top:14px">${kpi(2, 'मेरे लंबित', 'My Pending', 'ink')}${kpi(14, 'मेरे पूरे', 'My Completed', 'ok')}</div>
    ${sect('इस हफ़्ते', 'This week', `${hb('पूरे किए / Completed', 4, 6, 'var(--ok)')}${hb('अपडेट भेजे / Updates sent', 6, 10)}`)}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('clip', 'काम सूची', 'Jobs List')}${tile('box', 'वर्कशॉप स्टॉक', 'Spare Parts Workshop')}${tile('clock', 'दिन शुरू/खत्म', 'Start / End Day')}</div>
    <div class="note" style="margin-top:12px">Pending और Completed के कार्ड सूची खोलते हैं; सूची में केवल अपने काम / The cards open the list, which shows only own jobs. Completed गिनती जाँचना बाकी: v1 पूरा होने पर इंजीनियर हटा देता है / Completed count to verify: v1 clears the engineer on Complete</div>`);

  // 92-96 Statistics
  scr('92-an-stats-1', 'Statistics: jobs overview', { back: false }, `${H('आँकड़े', 'Statistics · jobs overview')}${per(['आज / Today', 'सप्ताह / Week', 'माह / Month'])}
    <div style="display:flex;gap:10px;margin-top:12px">${kpi(54, 'कुल काम', 'Total', 'ink')}${kpi(9, 'खुले', 'Open', 'warn')}${kpi(45, 'पूरे', 'Done', 'ok')}</div>
    ${sect('स्थिति', 'By status', stackBar([['New', 3, 'var(--warn)'], ['Pending', 6, 'var(--ink)'], ['Completed', 9, 'var(--ok)'], ['Ended', 36, 'var(--muted)']]))}
    ${sect('प्रकार और वारंटी', 'By type and warranty', `${hb('Field / फील्ड', 33, 54)}${hb('Workshop / वर्कशॉप', 21, 54, 'var(--ink)')}${hb('In Warranty / वारंटी में', 38, 54, 'var(--ok)')}${hb('Out of Warranty / बाहर', 16, 54, 'var(--err)')}`)}`);
  scr('93-an-stats-2', 'Statistics: method, customers, problems', { back: true }, `${H('आँकड़े', 'Statistics · how jobs arrive and what breaks')}${per(['आज / Today', 'सप्ताह / Week', 'माह / Month'])}
    ${sect('शिकायत का तरीका', 'Complaint method', `${hb('By Mobile Call', 27, 27)}${hb('Walk-in', 15, 27, 'var(--ink)')}${hb('Online', 9, 27, 'var(--ok)')}${hb('Other', 3, 27, 'var(--muted)')}`)}
    ${sect('ग्राहक प्रकार', 'Customer type', stackBar([['Regular', 47, 'var(--ink)'], ['VIP', 7, 'var(--accent)']]))}
    ${sect('पंप की समस्याएँ', 'Top problems ticked', `${hb('Water not pumping', 19, 19)}${hb('Low pressure', 14, 19)}${hb('Turning on', 12, 19)}${hb('Auto turn off', 8, 19)}`)}`);
  scr('94-an-stats-eng', 'Statistics: engineers', { back: true }, `${H('इंजीनियर', 'Statistics · by engineer')}${per(['आज / Today', 'सप्ताह / Week', 'माह / Month'])}
    ${sect('पूरे किए', 'Completed by', `${hb('अमित कुमार', 14, 14, 'var(--accent)', 'Field')}${hb('राहुल वर्मा', 12, 14, 'var(--ink)', 'Workshop')}${hb('सुनील यादव', 9, 14, 'var(--accent)', 'Field')}${hb('मोहित शर्मा', 7, 14, 'var(--accent)', 'Field')}`)}
    ${sect('अभी खुले काम', 'Open jobs now', `${hb('अमित कुमार', 3, 5, 'var(--warn)')}${hb('राहुल वर्मा', 2, 5, 'var(--warn)')}${hb('सुनील यादव', 1, 5, 'var(--warn)')}${hb('मोहित शर्मा', 4, 5, 'var(--err)')}`)}
    <div class="note" style="margin-top:12px">v1 में Complete पर इंजीनियर का नाम काम से हट जाता है, इसलिए गिनती completedBy से होती है / v1 clears the engineer on Complete, so counts use completedBy</div>`);
  scr('95-an-stats-trend', 'Statistics: trend', { back: true }, `${H('रुझान', 'Statistics · jobs per month')}${tabs('6 माह', 'साल', 'सब / All', 0)}
    ${sect('नए और पूरे काम', 'Created and completed', `<div style="display:flex;align-items:flex-end;gap:10px;height:150px;margin-top:6px">${[['Jun', 31, 28], ['Jul', 38, 35], ['Aug', 42, 40], ['Sep', 47, 44], ['Oct', 51, 49], ['Nov', 54, 45]].map(m => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px"><div style="display:flex;align-items:flex-end;gap:3px;height:120px"><div style="width:14px;height:${m[1] / 54 * 118}px;background:var(--ink);border-radius:4px 4px 0 0"></div><div style="width:14px;height:${m[2] / 54 * 118}px;background:var(--ok);border-radius:4px 4px 0 0"></div></div><span style="font-size:11px">${m[0]}</span></div>`).join('')}</div><div style="display:flex;gap:14px;margin-top:8px;font-size:12px"><span><i style="width:10px;height:10px;border-radius:3px;background:var(--ink);display:inline-block"></i> नए / Created</span><span><i style="width:10px;height:10px;border-radius:3px;background:var(--ok);display:inline-block"></i> पूरे / Completed</span></div>`)}
    ${sect('औसत', 'Average', `<div style="display:flex;gap:10px">${kpi('3.4', 'दिन में पूरा', 'Days to complete', 'ink')}${kpi('₹3,400', 'प्रति काम बिल', 'Billed per job', 'ok')}</div>`)}
    <div class="note" style="margin-top:12px">ये दो औसत v1 डेटा से नहीं निकल सकते: पूरा होने की असली तारीख और बिल राशि सेव नहीं होती / These two averages cannot come from v1 data: it saves no real completion time and no bill amount</div>`);
  scr('96-an-stats-parts', 'Statistics: parts and orders', { back: true }, `${H('पुर्ज़े और ऑर्डर', 'Statistics · parts used, stock and orders')}${per(['आज / Today', 'सप्ताह / Week', 'माह / Month'])}
    ${sect('सबसे ज़्यादा लगे', 'Most used on jobs', `${hb('SP021 बेयरिंग 6205', 28, 28)}${hb('SP014 मैकेनिकल सील', 19, 28)}${hb('SP030 इम्पेलर', 11, 28)}${hb('SP001 कंट्रोलर', 6, 28)}`)}
    ${sect('कम स्टॉक', 'Low stock', `<div style="font-size:13.5px;line-height:1.7">SP002 मोटर 1 HP <b style="color:var(--err)">3</b> · SP030 इम्पेलर <b style="color:var(--warn)">4</b></div>`)}
    ${sect('ऑर्डर', 'Orders by status', stackBar([['Completed', 18, 'var(--ok)'], ['Pending', 2, 'var(--warn)'], ['Partially', 1, 'var(--accent)'], ['Not Arrived', 1, 'var(--err)']]))}`);

  // 97-98 Generate Report
  scr('97-an-report-pick', 'Generate report', { back: true }, `${H('रिपोर्ट', 'Generate report')}
    ${body(`${choice('काम की रिपोर्ट', 'Jobs report: every job with status, type, engineer, warranty', 1)}${choice('इंजीनियर रिपोर्ट', 'Engineer work: completed, open, expense', 0)}${choice('पुर्ज़े और स्टॉक', 'Parts used, stock and orders', 0)}${choice('बिल सारांश', 'Billing summary', 0)}
      ${fl('अवधि', 'Period', '1 Nov 2026 से 30 Nov 2026', 'cal', { chev: true })}
      <div>${cap('फ़ॉर्मेट', 'Export')}${seg(['PDF', 'CSV'], 0)}</div>`)}`, btn('रिपोर्ट बनाएँ', 'Generate report'));
  scr('98-an-report-ready', 'Report ready', { back: true }, `${H('रिपोर्ट तैयार', 'Jobs report · Nov 2026')}
    ${lst(`<div class="row" style="padding:12px 16px"><span class="link">${I('doc', 24)}</span><div class="tx"><div class="t1" style="font-size:15px">Jobs_Report_Nov_2026.pdf</div><div class="t2">54 काम / jobs · 2 पेज / pages · 180 KB</div></div></div>`, 'margin-top:12px')}
    ${lst(grid(['Job', 'Status', 'Type'], [1.6, 1.2, 1], 1) + [['JID0541126', 'Pending', 'Field'], ['JID0531126', 'Completed', 'Workshop'], ['JID0521126', 'Ended', 'Field'], ['JID0511126', 'Ended', 'Field']].map(r => grid(r, [1.6, 1.2, 1])).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">रिपोर्ट कंपनी के लेटरहेड पर सर्वर बनाता है / The server builds the report on the company letterhead</div>`, `${btn('PDF साझा करें', 'Share')}${btn('डाउनलोड', 'Download', 'ghost')}`);

  // =============== Attendance module: manager and admin side of the Attendance app, in our Admin and Super Admin (ids 100-110) ===============
  const EMP = [['अ', 'अमित कुमार', 'Engineer (Field)', 'EMP012', 'in', '09:05', '18:20'], ['र', 'राहुल वर्मा', 'Engineer (Workshop)', 'EMP007', 'in', '09:12', '--'], ['स', 'सुनील यादव', 'Engineer (Field)', 'EMP015', 'half', '09:40', '13:10'], ['म', 'मोहित शर्मा', 'Engineer (Field)', 'EMP019', 'out', '', ''], ['प्र', 'प्रिया सिंह', 'Manager', 'EMP003', 'in', '09:00', '--']];
  const stPill = (k) => k === 'in' ? pl('ok', 'उपस्थित / Present') : k === 'half' ? pl('warn', 'आधा दिन / Half day') : pl('err', 'अनुपस्थित / Absent');
  const erow = (e) => `<div class="row" style="padding:10px 14px">${av(e[0], 40)}<div class="tx"><div class="t1" style="font-size:15px">${e[1]}</div><div class="t2" style="margin:0">${e[2]} · ${e[3]}</div><div style="margin-top:4px">${stPill(e[4])}${e[5] ? ` <span class="t2" style="margin:0">${e[5]} – ${e[6]}</span>` : ''}</div></div><span class="link" style="font-size:13px;font-weight:700">Mark</span></div>`;
  const abar = (n) => tabs('कर्मचारी', 'विश्लेषण', 'एक्सपोर्ट', n);
  const calGrid = () => { const col = { ok: 'color-mix(in srgb,var(--ok) 25%,transparent)', half: 'color-mix(in srgb,var(--warn) 30%,transparent)', err: 'color-mix(in srgb,var(--err) 25%,transparent)' }; let c = ['सो', 'मं', 'बु', 'गु', 'शु', 'श', 'र'].map(d => `<div style="text-align:center;font-size:11px;color:var(--muted)">${d}</div>`).join('') + '<div></div>'.repeat(6); for (let d = 1; d <= 30; d++) { const dow = (d - 1 + 6) % 7; const k = d > 27 || dow === 6 ? '' : d === 11 ? 'err' : d === 19 ? 'half' : 'ok'; c += `<div style="text-align:center;padding:7px 0;border-radius:9px;font-size:13px;font-weight:600;background:${k ? col[k] : 'transparent'};${d === 27 ? 'outline:2px solid var(--accent)' : ''}${k ? '' : ';color:var(--muted)'}">${d}</div>`; } return `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${c}</div>`; };

  scr('100-att-employees', 'Attendance: employees (Admin)', { back: true }, `${H('कर्मचारी', 'Employees · today · Admin side')}${abar(0)}${search('नाम, ID या फ़ोन खोजें', '')}
    <div class="lbl" style="margin:12px 0 6px"><b>Engineer</b> <small>/ 4 (3 shown)</small></div>${lst(EMP.slice(0, 3).map(erow).join(''), 'margin-top:0')}
    <div class="lbl" style="margin:12px 0 6px"><b>Manager</b> <small>/ 1</small></div>${lst(erow(EMP[4]), 'margin-top:0')}`, btn('कर्मचारी जोड़ें', 'Add employee'));
  scr('101-att-mark', 'Attendance: mark today', { back: true }, `${H('कर्मचारी', 'Employees · today')}${abar(0)}${lst(EMP.slice(0, 3).map(erow).join(''), 'margin-top:12px')}
    ${dlg('Mark today: मोहित शर्मा', `<div>${cap('स्थिति', 'Status')}${seg(['उपस्थित / Present', 'अनुपस्थित / Absent'], 0)}</div><div style="display:flex;gap:10px;margin-top:10px"><div style="flex:1">${fl('अंदर', 'In time', '09:00', 'clock')}</div><div style="flex:1">${fl('बाहर', 'Out time', '18:00', 'clock')}</div></div>`, '<span>Cancel</span><span>Save</span>')}`);
  scr('102-att-enroll-1', 'Attendance: add employee 1/2', { step: '1 / 2' }, `${PG(1, 2)}${H('कर्मचारी जोड़ें', 'Add employee · details')}
    ${body(`${fl('पूरा नाम', 'Full name', 'दीपक राठौर', 'user')}${fl('फ़ोन', 'Phone (10 digits)', '98765 01234', 'phone')}${fl('आधार नंबर', 'Aadhaar (12 digits)', '•••• •••• 4821', 'id')}${fl('पता', 'Address', 'सेक्टर 62, नोएडा', 'pin')}
      <div>${cap('पद', 'Role / position')}${seg(['Eng. Workshop', 'Eng. Field', 'Manager', 'Admin'], 1)}</div>`)}`, btn('आगे', 'Next'));
  scr('103-att-enroll-2', 'Attendance: add employee 2/2', { step: '2 / 2' }, `${PG(2, 2)}${H('फ़ोटो', 'Face photo and ID photo')}
    ${photoGrid([['प्रोफ़ाइल फ़ोटो', 'Profile photo (face)'], ['पहचान पत्र फ़ोटो', 'ID photo']], 1)}
    <div class="note" style="margin-top:14px">कर्मचारी ID और चेहरे का टेम्पलेट सर्वर बनाता है। चेहरा साफ़ और सामने से हो / The server makes the employee ID and the face template. Face clear and front-on.</div>`, btn('सेव करें', 'Save employee'));
  scr('104-att-profile', 'Attendance: employee profile', {}, `<div style="display:flex;gap:14px;align-items:center;margin-top:10px">${av('अ', 64)}<div><h1 class="h1" style="font-size:22px;margin:0">अमित कुमार</h1><div class="sub" style="margin:2px 0 0;font-size:13px">EMP012 · Engineer (Field)</div></div></div>
    ${kvl([['फ़ोन / Phone', '98111 22334'], ['पता / Address', 'सेक्टर 18, नोएडा'], ['आधार / Aadhaar', '•••• •••• 4821'], ['जुड़े / Enrolled on', '12-03-2026']])}
    <div style="display:flex;gap:6px;margin-top:10px">${tile('eye', 'आधार देखें', 'Reveal (audited)')}${tile('phone', 'कॉल', 'Call')}${tile('edit', 'एडिट', 'Edit')}${tile('x', 'बंद', 'Switch off')}</div>`, `${btn('कैलेंडर देखें', 'Open calendar')}${btn('इस माह का PDF / CSV', 'Export this month', 'ghost')}`);
  scr('105-att-calendar', 'Attendance: month calendar and day details', {}, `${H('नवंबर 2026', 'अमित कुमार · attendance calendar')}
    ${card(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="link">‹</span><b>November 2026</b><span class="mut">›</span></div>${calGrid()}<div style="display:flex;gap:12px;margin-top:10px;font-size:11.5px"><span><i style="width:10px;height:10px;border-radius:3px;background:var(--ok);display:inline-block"></i> Present</span><span><i style="width:10px;height:10px;border-radius:3px;background:var(--warn);display:inline-block"></i> Half day</span><span><i style="width:10px;height:10px;border-radius:3px;background:var(--err);display:inline-block"></i> Absent</span></div>`, 'margin-top:12px;padding:14px')}
    ${card(`<div style="display:flex;justify-content:space-between;align-items:center"><b>27-11-2026</b>${pl('ok', 'Present')}</div><div class="t2" style="margin:6px 0 0">In: 09:05 · Out: 18:20</div>`, 'margin-top:10px;padding:12px 16px')}`, `${btn('दिन एडिट', 'Edit day')}${btn('दिन हटाएँ', 'Delete day', 'ghost')}`);
  scr('106-att-edit-day', 'Attendance: edit day', {}, `${H('नवंबर 2026', 'अमित कुमार · attendance calendar')}${card(calGrid(), 'margin-top:12px;padding:14px')}
    ${dlg('Edit day: 19-11-2026', `<div>${cap('स्थिति', 'Status')}${seg(['Present', 'Half day', 'Absent'], 1)}</div><div style="display:flex;gap:10px;margin-top:10px"><div style="flex:1">${fl('अंदर', 'In time', '09:40', 'clock')}</div></div><div class="note" style="margin-top:10px">आधा दिन में केवल अंदर का समय / Half day needs only the in time</div>`, '<span>Cancel</span><span>Save</span>')}`);
  scr('107-att-analytics', 'Attendance: analytics', { back: true }, `${H('उपस्थिति विश्लेषण', 'Attendance analytics')}${abar(1)}${tabs('7 दिन / days', '30 दिन', '90 दिन', 0)}
    <div style="display:flex;gap:8px;margin-top:12px">${kpi(14, 'उपस्थित', 'Present', 'ok')}${kpi(2, 'आधा दिन', 'Half day', 'warn')}${kpi(3, 'अनुपस्थित', 'Absent', 'err')}${kpi(4, 'देर से', 'Late', 'warn')}</div>
    ${sect('उपस्थिति दर', 'Attendance rate', `${hb('सप्ताह / Week', 88, 100, 'var(--ok)', '%')}${hb('माह / Month', 91, 100, 'var(--ok)', '%')}`)}
    ${sect('अंदर और बाहर', 'Entries vs exits', stackBar([['Entries', 120, 'var(--accent)'], ['Exits', 112, 'var(--muted)']]))}
    ${sect('सबसे अच्छी उपस्थिति', 'Best attendance', `${hb('अमित कुमार', 26, 26)}${hb('राहुल वर्मा', 25, 26, 'var(--ink)')}${hb('प्रिया सिंह', 24, 26)}`)}`);
  scr('108-att-export', 'Attendance: export', { back: true }, `${H('एक्सपोर्ट', 'Export attendance')}${abar(2)}
    ${body(`${fl('से', 'From', '01 Nov 2026', 'cal', { chev: true })}${fl('तक', 'To', '27 Nov 2026', 'cal', { chev: true })}
      <div>${cap('फ़ॉर्मेट', 'Format')}${seg(['CSV', 'PDF'], 1)}</div>
      <div>${cap('रूप', 'Mode')}${seg(['रोज़ की पंक्ति / Per day', 'सारांश / Summary'], 0)}</div>
      <div>${cap('कर्मचारी', 'Employees')}${seg(['सब / Everyone', 'चुनें / Select'], 0)}</div>`)}
    <div class="note" style="margin-top:12px">फ़ाइल बनकर शेयर शीट से भेजी जाती है / The file is made, then sent through the share sheet</div>`, btn('एक्सपोर्ट करें', 'Export'));
  scr('109-sa-logins', 'Super Admin: logins', { back: true }, `${H('लॉगिन', 'Logins · Super Admin only')}
    ${lst([['amit.admin', 'Admin', 'ok', 'आज / today'], ['priya.manager', 'Manager', 'ok', 'कल / yesterday'], ['kiosk.gate', 'User (kiosk phone)', 'ok', '2 घंटे पहले'], ['old.manager', 'Manager', 'off', 'कभी नहीं / never']].map(u => `<div class="row" style="padding:11px 14px"><div class="tx"><div class="t1" style="font-size:15px">${u[0]}</div><div class="t2" style="margin:0">${u[1]} · Last login ${u[3]}</div></div>${u[2] === 'ok' ? pl('ok', 'Enabled') : pl('neu', 'Disabled')}</div>`).join(''), 'margin-top:12px')}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('key', 'पासवर्ड रीसेट', 'Reset password')}${tile('x', 'बंद करें', 'Disable')}${tile('trash', 'हटाएँ', 'Delete')}</div>`, btn('नया लॉगिन', 'New login'));
  scr('110-sa-push', 'Super Admin: push notifications', { back: true }, `${H('सूचनाएँ', 'Push notifications · Super Admin only')}
    ${card(`<div class="row" style="padding:12px 16px"><span class="ok">${I('check', 20)}</span><div class="tx"><div class="t1" style="font-size:15px">FCM जुड़ा है / Push is configured</div></div></div>`, 'margin-top:12px;padding:0')}
    ${body(`<div class="chk" style="justify-content:flex-start;gap:10px"><span class="box" style="margin:0">${I('check', 13)}</span><span style="color:var(--ink)">सूचनाएँ भेजें / Send notifications</span></div><div style="display:flex;gap:10px"><div style="flex:1">${fl('याद दिलाने का समय', 'Reminder time', '09:30', 'bell')}</div><div style="flex:1">${fl('देर के बाद', 'Late after', '09:45', 'clock')}</div></div>`)}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('bell', 'टेस्ट', 'Test: Admin phones')}${tile('bell', 'टेस्ट', 'Test: Kiosk phones')}</div>`, btn('सेव करें', 'Save'));

  // =============== Engineer (Workshop) screens that were missing (ids 120-126) ===============
  const JWK = [['JID0411126', 'गुप्ता वाटर सप्लाई', 'Gupta Water Supply', 'Crompton 2 HP', 'राहुल वर्मा', 'new', 'Workshop', 'out', 'कम दबाव / Low pressure', 1], ['JID0391126', 'मीना वर्मा', 'Meena Verma', 'Texmo 1 HP', 'राहुल वर्मा', 'pend', 'Workshop', 'out', 'चालू नहीं होता / Turning on', 0], ['JID0361126', 'कृष्णा डेयरी', 'Krishna Dairy', 'Lubi 3 HP', 'राहुल वर्मा', 'pend', 'Workshop', 'in', 'ऑटो बंद / Auto turn off', 0]];

  // 120 dashboard for Engineer (Workshop): every button the code shows this role
  scr('120-ws-dashboard', 'Engineer (Workshop): dashboard', { back: false }, `${H('मेरा डैशबोर्ड', 'Dashboard · Engineer (Workshop)')}
    <div style="display:flex;gap:10px;margin-top:14px">${kpi(3, 'लंबित', 'Pending (New + Pending)', 'ink')}${kpi(0, 'पूरे', 'Completed (Completed + Ended)', 'ok')}</div>
    <div style="display:flex;gap:6px;margin-top:12px">${tile('clip', 'काम सूची', 'Jobs List')}${tile('plus', 'नया काम', 'New Job')}${tile('box', 'बैग', 'Spare Parts Bag')}</div>
    <div style="display:flex;gap:6px;margin-top:8px">${tile('box', 'वर्कशॉप स्टॉक', 'Spare Parts Workshop')}${tile('clock', 'दिन शुरू/खत्म', 'Start / End Day')}</div>
    <div class="note" style="margin-top:12px">Pending और Completed कार्ड सूची खोलते हैं। v1 में काम पूरा होने पर इंजीनियर का नाम हट जाता है, इसलिए Completed गिनती इस इंजीनियर के लिए भरोसेमंद नहीं (जाँचना बाकी) / Both cards open the jobs list. v1 clears the engineer on Complete, so this engineer's Completed count is not reliable (to verify)</div>`);

  // 121 jobs list for Engineer (Workshop): own jobs only, active jobs
  scr('121-ws-jobs-list', 'Engineer (Workshop): jobs list', { back: false }, `${H('मेरे काम', 'My jobs · Engineer (Workshop) · own jobs only')}${tabs('सब 3', 'नया 1', 'लंबित 2', 0)}
    ${lst(JWK.map(jcard).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">कार्ड का रंग स्थिति और उम्र बताता है। पूरा हुआ काम सूची से हट जाता है / Card colour shows status and age. A completed job leaves this list.</div>`, btn('नया काम', 'New job'));

  // 122 job status for Engineer (Workshop): no Edit, no WhatsApp, no Call, no bill
  scr('122-ws-status', 'Engineer (Workshop): job status', {}, `${hdr(JWK[0])}
    ${kvl([['ग्राहक / Customer', 'गुप्ता वाटर सप्लाई · VIP'], ['तरीका और प्रकार / Method · type', 'Walk-in · Workshop'], ['शिकायत / Complaint', 'कम दबाव / Low pressure'], ['मेक, सीरियल / Make, SL no', 'Crompton · CR-2H-77310'], ['वारंटी / Warranty', 'Out of Warranty']])}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('box', 'पुर्ज़े', 'Spare Parts Used')}</div>
    <div class="note" style="margin-top:12px">वर्कशॉप इंजीनियर को Edit, WhatsApp, Call और बिल नहीं दिखते / A workshop engineer gets no Edit, WhatsApp, Call or Detailed Bill</div>`, `${btn('स्थिति अपडेट', 'Update repair status')}${btn('पूरा', 'Complete', 'ghost')}`);

  // 123 spare parts used, edit mode with a part picker
  scr('123-ws-parts-edit', 'Engineer (Workshop): spare parts used, edit mode', {}, `${H('लगे हुए पुर्ज़े', 'Spare parts used · edit mode · JID0411126')}
    ${lst(grid(['कोड / Code', 'पुर्ज़ा / Item', 'मात्रा / Qty'], [1.1, 3, 1.2], 1) + `<div style="display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)"><div style="flex:1.1;font-size:14px">SP021</div><div style="flex:3">${nm('बेयरिंग 6205', 'Bearing 6205')}</div><div style="flex:1.2;display:flex;justify-content:flex-end">${stepper(2)}</div></div><div style="display:flex;align-items:center;gap:8px;padding:10px 14px"><div style="flex:1.1;font-size:14px;color:var(--accent);font-weight:700">नया</div><div style="flex:3"><div class="field" style="height:42px"><span class="ph">पुर्ज़ा चुनें / Pick a part</span>${I('chev', 18)}</div></div><div style="flex:1.2;display:flex;justify-content:flex-end">${stepper(1)}</div></div>`, 'margin-top:12px')}
    <div class="note" style="margin-top:12px">पंक्ति दबाकर रखें तो हट जाती है और स्टॉक वापस जुड़ता है। सेव पर अंतर के हिसाब से स्टॉक घटता है, शून्य से नीचे नहीं / Long-press removes a row and returns stock. Saving changes stock by the difference, never below zero.</div>`, `${btn('हो गया', 'Done')}`);

  // 124 workshop update step 2 with Needed chosen: managers are alerted
  scr('124-ws-upd-needed', 'Workshop update 2/3 with Needed chosen', { step: '2 / 3' }, `${PG(2, 3)}${H('अगला कदम', 'Next steps · Next-Day Repair = Needed')}
    ${body(`<div>${cap('अगले दिन मरम्मत', 'Next-Day Repair')}${seg(['Needed', 'Not-Needed'], 0)}</div>
      <div>${cap('दूसरा इंजीनियर चाहिए', 'Need Another Engineer')}${seg(['Needed', 'Not-Needed'], 0)}</div>
      ${fl('मेक / सीरियल', 'Make and SL No', 'Crompton · CR-2H-77310', 'camera')}
      ${fl('लगे पुर्ज़े', 'Spare Parts Used (speak)', 'बेयरिंग 6205', 'mic')}`)}
    ${card(`<div style="display:flex;gap:10px;align-items:flex-start"><span class="warn">${I('bell', 22)}</span><div style="font-size:13.5px"><b>मैनेजर को सूचना जाएगी</b><div style="color:var(--muted);margin-top:2px">Needed चुनने पर मैनेजर और एडमिन को अलर्ट जाता है (v1 में केवल लॉग) / Managers and Admins are alerted (v1 only logs it)</div></div></div>`, 'margin-top:12px;padding:12px 16px')}`, btn('आगे', 'Next'));

  // 125 workshop update, the last step in cycle 2: the customer takes the pump back
  scr('125-ws-handover', 'Workshop update: pump handover (cycle 2 end)', { step: '3 / 3' }, `${PG(3, 3)}${H('पंप सौंपना', 'Pump Handover · customer collects the pump')}
    ${photoGrid([['पंप मिला', 'Pump Received'], ['पंप के साथ सामान', 'Accessories with Pump'], ['खराब पुर्ज़ा 1', 'Faulty Part #1'], ['लगा पुर्ज़ा 1', 'Spare Part Used #1'], ['अन्य', 'Other / Optional'], ['पंप सौंपा', 'Pump Handover']], 5)}
    <div class="note" style="margin-top:12px">सौंपते समय आख़िरी फ़ोटो लें, फिर Update Job और फिर Complete / Take the Pump Handover photo last, then Update Job, then Complete</div>`, btn('काम अपडेट करें', 'Update job'));

  // =============== Engineer (Field) screens that were missing (ids 130-132) ===============
  // 130 the WhatsApp button opens WhatsApp with a ready message to the customer's contract number
  scr('130-fld-whatsapp', 'Engineer (Field): WhatsApp opens with the location request', { back: true }, `${H('WhatsApp खुलता है', 'The WhatsApp icon on job status opens WhatsApp')}
    ${card(`<div style="display:flex;align-items:center;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--line)">${av('श', 40)}<div><b style="font-size:15px">शर्मा एग्रो फ़ार्म</b><div class="t2" style="margin:0">+91 98111 22334 · wa.me link</div></div></div>
      <div style="margin:18px 0 10px;display:flex;justify-content:flex-end"><div style="max-width:78%;background:color-mix(in srgb,var(--ok) 22%,var(--card));border-radius:16px 16px 4px 16px;padding:10px 14px;font-size:14px;line-height:1.45">Please share your location for service.<br>Complaint No: JID0421126</div></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:14px"><div class="field" style="flex:1;height:44px"><span class="ph">Message</span></div><span style="width:44px;height:44px;border-radius:50%;background:var(--ok);color:#fff;display:flex;align-items:center;justify-content:center">${I('send', 20)}</span></div>`, 'margin-top:12px;padding:14px 16px')}
    <div class="note" style="margin-top:12px">संदेश पहले से लिखा आता है, इंजीनियर बस भेजता है। नंबर वही है जो काम में Contract no. है। यह बटन केवल Field इंजीनियर, मैनेजर, एडमिन और ओनर को दिखता है / The text arrives ready, the engineer only taps send. The number is the job's Contract no. The button is shown to Field engineers, Manager, Admin and Owner.</div>`, btn('काम पर वापस', 'Back to job'));

  // 131 the Call icon opens the phone dialer with the number (the engineer taps call)
  scr('131-fld-dialer', 'Engineer (Field): Call opens the dialer', { back: true }, `${H('डायलर खुलता है', 'The Call icon opens the phone dialer')}
    ${card(`<div style="text-align:center;padding:20px 0 8px"><div class="mut" style="font-size:13px">शर्मा एग्रो फ़ार्म · JID0421126</div><div class="serif" style="font-size:30px;font-weight:700;margin:10px 0 6px">+91 98111 22334</div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 20px">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(k => `<div style="text-align:center;padding:12px 0;border-radius:14px;background:var(--var);font-size:20px;font-weight:600">${k}</div>`).join('')}</div><div style="display:flex;justify-content:center;margin:12px 0 6px"><span style="width:62px;height:62px;border-radius:50%;background:var(--ok);color:#fff;display:flex;align-items:center;justify-content:center">${I('phone', 28)}</span></div>`, 'margin-top:12px;padding:6px 0 10px')}
    <div class="note" style="margin-top:12px">नंबर भरा आता है, कॉल इंजीनियर खुद दबाता है (ACTION_DIAL) / The number is filled in and the engineer presses call himself</div>`, btn('काम पर वापस', 'Back to job'));

  // 132 Field update step 2 with all three Needed ticked: the manager is alerted
  scr('132-fld-upd-alert', 'Field update 2/3: Needed ticked, manager alerted', { step: '2 / 3' }, `${PG(2, 3)}${H('अगला कदम', 'Next steps · Field engineer form')}
    ${body(`<div>${cap('अगले दिन मरम्मत', 'Next-Day Repair')}${seg(['Needed', 'Not-Needed'], 1)}</div>
      <div>${cap('दूसरा इंजीनियर चाहिए', 'Need Another Engineer')}${seg(['Needed', 'Not-Needed'], 0)}</div>
      <div>${cap('वर्कशॉप मरम्मत', 'Workshop Repair')}${seg(['Needed', 'Not-Needed'], 0)}</div>
      ${fl('खर्च', 'Expense', '₹ 600 · ऑटो और मज़दूरी / transport and labour', 'rupee')}`)}
    ${card(`<div style="display:flex;gap:10px;align-items:flex-start"><span class="warn">${I('bell', 22)}</span><div style="font-size:13.5px"><b>मैनेजर को सूचना जाएगी</b><div style="color:var(--muted);margin-top:2px">Workshop Repair Needed पर मैनेजर काम को वर्कशॉप को सौंप सकता है (Edit job) / The manager can then hand the job to the workshop (Edit job). v1 only logs the alert.</div></div></div>`, 'margin-top:12px;padding:12px 16px')}`, btn('आगे', 'Next'));

  // =============== Manager screens that were missing (ids 140-148) ===============
  // 140 dashboard exactly as the code shows it to a Manager
  scr('140-mgr-dashboard', 'Manager: dashboard', { back: false }, `${H('डैशबोर्ड', 'Dashboard · Manager')}
    <div style="display:flex;gap:10px;margin-top:14px"><div style="flex:1;padding:14px;border-radius:18px;background:var(--ink);color:var(--onink);display:flex;align-items:center;gap:10px"><span>${I('plus', 26)}</span><div style="font-weight:700;font-size:15px">नया काम<div style="font-size:12px;font-weight:500;opacity:.8">New Job</div></div></div>${kpi(45, 'पूरे', 'Completed (Completed + Ended)', 'ok')}</div>
    <div style="display:flex;gap:6px;margin-top:12px">${tile('clip', 'चालू काम', 'Working Jobs')}${tile('clip', 'लंबित काम', 'Pending Jobs')}${tile('clip', 'पूरे काम', 'Completed Jobs')}</div>
    <div style="display:flex;gap:6px;margin-top:8px">${tile('box', 'पुर्ज़े', 'Spare Parts')}${tile('bell', 'याद दिलाएँ', 'Send Reminder')}${tile('doc', 'रिपोर्ट', 'Generate Report')}</div>
    <div style="display:flex;gap:6px;margin-top:8px">${tile('clock', 'दिन शुरू/खत्म', 'Start / End Day')}</div>
    <div class="note" style="margin-top:12px">v1 में तीनों काम-बटन एक ही सूची खोलते हैं। Send Reminder केवल सूची खोलता है। Generate Report खाली स्क्रीन है (v2 में 97-98) / In v1 the three job buttons open the same list. Send Reminder only opens the list. Generate Report is an empty screen (v2: 97-98).</div>`);

  // 141 the WhatsApp icon for the manager: a status message to the customer
  scr('141-mgr-whatsapp', 'Manager: WhatsApp opens with a job update', { back: true }, `${H('WhatsApp खुलता है', 'The WhatsApp icon on job status, Manager, Admin, Owner')}
    ${card(`<div style="display:flex;align-items:center;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--line)">${av('श', 40)}<div><b style="font-size:15px">शर्मा एग्रो फ़ार्म</b><div class="t2" style="margin:0">+91 98111 22334 · wa.me link</div></div></div>
      <div style="margin:18px 0 10px;display:flex;justify-content:flex-end"><div style="max-width:78%;background:color-mix(in srgb,var(--ok) 22%,var(--card));border-radius:16px 16px 4px 16px;padding:10px 14px;font-size:14px;line-height:1.45">Job Update:<br>Status: Pending<br>Complaint No: JID0421126</div></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:14px"><div class="field" style="flex:1;height:44px"><span class="ph">Message</span></div><span style="width:44px;height:44px;border-radius:50%;background:var(--ok);color:#fff;display:flex;align-items:center;justify-content:center">${I('send', 20)}</span></div>`, 'margin-top:12px;padding:14px 16px')}
    <div class="note" style="margin-top:12px">संदेश में स्थिति और काम नंबर अपने आप आते हैं। Call आइकन वही डायलर खोलता है (131) / The message carries the current status and job number. The Call icon opens the dialer (131).</div>`, btn('काम पर वापस', 'Back to job'));

  // 142 End pressed in the End / Reopen dialog
  scr('142-mgr-ended', 'Manager: job ended', { back: false }, `<div style="margin-top:26px">${heroOf(p, 'check', 'ok')}</div>${H('काम बंद हुआ', 'Job marked as Ended')}
    ${lst(sum([['काम / Job', 'JID0401126 · कपूर होटल'], ['स्थिति / Status', 'बंद / Ended'], ['अगला / Next', 'बिल पहले बन चुका होना चाहिए / The bill should already be made'], ['फिर खोलना / Reopen', 'End/Reopen से Reopen चुनें, काम एडिट खुलता है / Choose Reopen to open Edit job']]), 'margin-top:16px')}
    <div class="note" style="margin-top:12px">Reopen स्थिति नहीं बदलता, इसलिए Ended काम को Pending करने के लिए Update Repair Status चाहिए / Reopen does not change the status, so an Ended job needs a status change to become Pending again</div>`, btn('काम सूची', 'Jobs list'));

  // 143 edit job part 2: engineer updates and the manager photos
  scr('143-mgr-edit-photos', 'Manager: edit job, updates and photos', {}, `${H('काम एडिट करें', 'Edit job · JID0421126 · updates and photos')}
    <div class="lbl" style="margin:10px 0 6px"><b>इंजीनियर के अपडेट</b> <small>/ Engineer updates, newest first</small></div>
    ${lst(`<div style="padding:11px 16px;border-bottom:1px solid var(--line)"><div style="font-size:14px;font-weight:600">राहुल वर्मा · Workshop · 29-11-2026</div><div style="font-size:12.5px;color:var(--muted)">ओवरहॉल, टेस्ट ठीक · 9 फ़ोटो / photos</div></div><div style="padding:11px 16px"><div style="font-size:14px;font-weight:600">अमित कुमार · Field · 27-11-2026</div><div style="font-size:12.5px;color:var(--muted)">Workshop Repair: Needed · मोटर जली · 4 फ़ोटो / photos</div></div>`, 'margin-top:0')}
    <div class="lbl" style="margin:12px 0 6px"><b>फ़ोटो</b> <small>/ Photos added at creation</small></div>
    ${photoGrid([['पंप (शुरुआत)', 'Pump (Initial)'], ['पंप (क्लोज़-अप)', 'Pump (Close-up)'], ['मीटर रीडिंग', 'Meter Reading'], ['बिल कॉपी', 'Bill Copy']], 3)}`, btn('काम अपडेट करें', 'Update job'));

  // 144 send reminder (v1 only opens the jobs list; this is the v2 feature from doc 10)
  scr('144-mgr-reminder', 'Manager: send reminder (v2)', { back: true }, `${H('याद दिलाएँ', 'Send a reminder · JID0391126 · v2')}
    ${body(`<div>${cap('किसे', 'To')}${seg(['इंजीनियर / Engineer', 'ग्राहक / Customer'], 0)}</div>
      ${card(`<div class="row" style="padding:12px 16px">${av('र', 40)}<div class="tx"><div class="t1" style="font-size:15px">राहुल वर्मा</div><div class="t2">Engineer (Workshop) · JID0391126 लंबित 9 दिन / pending 9 days</div></div></div>`, 'padding:0')}
      <div>${cap('माध्यम', 'Channel')}${seg(['ऐप / App', 'WhatsApp', 'SMS'], 0)}</div>
      ${fl('संदेश', 'Message', 'कृपया मीना वर्मा का पंप आज पूरा करें।', '', { h: 76 })}`)}
    <div class="note" style="margin-top:12px">v1 में Send Reminder केवल काम सूची खोलता है; भेजना v2 की सुविधा है (10-feature-lifecycles) / In v1 Send Reminder only opens the jobs list; sending is a v2 feature (10-feature-lifecycles)</div>`, btn('याद दिलाएँ', 'Send reminder'));

  // 145 spare parts for the job, manager, edit mode and the refused save
  scr('145-mgr-parts-edit', 'Manager: spare parts for the job, edit mode', {}, `${H('काम के पुर्ज़े', 'Final parts list · edit mode · JID0421126')}
    ${lst(grid(['कोड / Code', 'पुर्ज़ा / Item', 'मात्रा / Qty'], [1.1, 3, 1.2], 1) + `<div style="display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)"><div style="flex:1.1;font-size:14px">SP014</div><div style="flex:3">${nm('मैकेनिकल सील', 'Mechanical seal')}</div><div style="flex:1.2;display:flex;justify-content:flex-end">${stepper(1)}</div></div><div style="display:flex;align-items:center;gap:8px;padding:10px 14px"><div style="flex:1.1;font-size:14px">SP021</div><div style="flex:3">${nm('बेयरिंग 6205', 'Bearing 6205')}</div><div style="flex:1.2;display:flex;justify-content:flex-end">${stepper(15)}</div></div>`, 'margin-top:12px')}
    ${card(`<div style="display:flex;gap:10px;align-items:flex-start"><span class="err">${I('x', 22)}</span><div style="font-size:13.5px"><b>सेव नहीं हुआ</b><div style="color:var(--muted);margin-top:2px">SP021 का स्टॉक 12 है, 15 माँगे। स्टॉक शून्य से नीचे नहीं जा सकता / SP021 has 12 in stock, 15 asked. Stock cannot go below zero.</div></div></div>`, 'margin-top:12px;padding:12px 16px')}
    <div style="display:flex;gap:6px;margin-top:10px">${tile('rupee', 'कीमत सूची', 'Price list')}${tile('box', 'स्टॉक', 'Stock')}</div>`, `${btn('सेव करें', 'Save')}`);

  // 146-148 detailed bill states
  const billBase = `${lst(brow('SP014 मैकेनिकल सील', 'Mechanical seal', 1, '₹450', '₹450') + brow('SP021 बेयरिंग 6205', 'Bearing', 2, '₹180', '₹360') + brow('अन्य / Mismatch', 'Labour and visit', 1, '₹500', '₹500') + `<div style="display:flex;padding:8px 16px;border-bottom:1px solid var(--line);color:var(--muted)"><div style="flex:1">कुल / Total</div><b style="color:var(--ink)">₹1,310</b></div>`, 'margin-top:12px')}`;
  scr('146-mgr-bill-discount', 'Manager: bill, Set Discount dialog', {}, `${H('विस्तृत बिल', 'Detailed bill · JID0421126')}${billBase}
    ${dlg('Set Discount', `<div class="field" style="height:48px"><span class="v">110</span></div><div style="font-size:12.5px;color:var(--muted);margin-top:6px">केवल संख्या / number only</div>`, '<span>Cancel</span><span>Update</span>')}`, btn('बिल फ़ाइनल और PDF', 'Finalize bill'));
  scr('147-mgr-bill-edit', 'Manager: bill, edit mode with a mismatch row', {}, `${H('विस्तृत बिल', 'Detailed bill · edit mode')}
    ${lst(grid(['कोड', 'पुर्ज़ा / Item', 'मात्रा', 'दर', 'कुल'], [1, 2.4, .8, 1, 1], 1, 'font-size:11px') + [['SP014', 'Mechanical seal', 1, 450, 450], ['SP021', 'Bearing 6205', 2, 180, 360]].map(r => grid(r.map((c, i) => i > 1 ? `<span style="display:inline-block;padding:3px 6px;border-radius:7px;border:1.5px solid var(--accent)">${c}</span>` : c), [1, 2.4, .8, 1, 1])).join('') + grid(['<span class="ph">code</span>', '<span class="ph">item</span>', '<span class="ph">qty</span>', '<span class="ph">cost</span>', '0'], [1, 2.4, .8, 1, 1], 0, 'background:color-mix(in srgb,var(--accent) 10%,transparent)'), 'margin-top:12px')}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('plus', 'मिसमैच पंक्ति', 'Mismatch row')}${tile('rupee', 'छूट', 'Discount')}</div>
    <div class="note" style="margin-top:12px">मिसमैच पंक्ति हाथ से भरी जाती है। पंक्ति दबाकर रखें तो हट जाती है (पाँच तय पंक्तियाँ छोड़कर) / The mismatch row is filled by hand. Long-press removes a line, except the fixed rows.</div>`, `${btn('बिल सेव करें', 'Update bill')}`);
  scr('148-mgr-bill-final', 'Manager: bill finalized, PDF made', { back: false }, `<div style="margin-top:22px">${heroOf(p, 'check', 'ok')}</div>${H('बिल फ़ाइनल हुआ', 'Bill saved and PDF made')}
    ${lst(sum([['फ़ाइल / File', 'Detailed_Bill_JID0421126_27-11-2026_10-42.pdf'], ['अंतिम बिल / Final bill', '₹1,200 (कुल ₹1,310 − छूट ₹110)'], ['कहाँ सेव करें / Where to save', 'फ़ोन पूछता है / the phone asks where to save']]), 'margin-top:16px')}
    <div class="note" style="margin-top:12px">PDF पर कंपनी का नाम, काम नंबर, तालिका, कुल, छूट और अंतिम बिल है। छूट और अंतिम राशि डेटाबेस में सेव नहीं होती (fault E.13) / The PDF shows company, job id, table, total, discount and final bill. Discount and final amount are not saved in the database (fault E.13).</div>`, `${btn('PDF साझा करें', 'Share PDF')}${btn('काम पर वापस', 'Back to job', 'ghost')}`);

  // =============== Payroll on mobile (ids 160-169): managed by Super Admin only; employees see their own payslips ===============
  const PR = PAYROLL.rows;
  const payStep = (n) => `<div style="display:flex;gap:4px;margin-top:10px">${['मसौदा / Draft', 'समीक्षा / Review', 'अंतिम / Final', 'भुगतान / Paid'].map((t, i) => `<span style="flex:1;text-align:center;padding:6px 2px;border-radius:10px;font-size:10.5px;font-weight:700;${i === n ? 'background:var(--ink);color:var(--onink)' : i < n ? 'background:color-mix(in srgb,var(--ok) 25%,transparent)' : 'background:var(--var);color:var(--muted)'}">${t}</span>`).join('')}</div>`;
  const prow = (r, st) => `<div class="row" style="padding:10px 14px">${av(r.a, 38)}<div class="tx"><div class="t1" style="font-size:15px">${r.hi}</div><div class="t2" style="margin:0">${r.role} · ${r.payDays} दिन / days</div></div><div style="text-align:right"><b class="serif" style="font-size:16px">${inr(r.net)}</b><div style="margin-top:3px">${st}</div></div></div>`;
  const hbm = (lab, v, max, col) => `<div style="margin-bottom:9px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px"><span style="font-weight:600">${lab}</span><b>${inr(v)}</b></div><div style="height:11px;border-radius:6px;background:var(--line);overflow:hidden"><div style="width:${Math.round(v / max * 100)}%;height:100%;background:${col}"></div></div></div>`;
  const supTag = `<span class="pillst" style="background:var(--ink);color:var(--onink)">Super Admin</span>`;

  scr('160-pay-overview', 'Payroll: overview (Super Admin)', { back: true }, `${H('पेरोल', 'Payroll · Super Admin only')}
    <div style="margin-top:6px">${supTag}</div>
    ${card(`<div style="display:flex;justify-content:space-between;align-items:center"><b>नवंबर 2026 / November 2026</b>${pl('warn', 'Review')}</div>${payStep(1)}<div style="display:flex;align-items:baseline;gap:8px;margin-top:12px"><span class="serif" style="font-size:28px;font-weight:700">${inr(PAYROLL.totalNet)}</span><span class="mut" style="font-size:12.5px">शुद्ध देय · net payable · 5 कर्मचारी</span></div>`, 'margin-top:12px;padding:14px 16px')}
    ${sect('इस माह', 'This month', `${hbm('आधार वेतन / Base pay', PAYROLL.totalBase, PAYROLL.totalGross, 'var(--ink)')}${hbm('काम इंसेंटिव / Job incentive', PAYROLL.totalIncentive, PAYROLL.totalGross, 'var(--accent)')}${hbm('खर्च वापसी / Expense refund', PAYROLL.totalExp, PAYROLL.totalGross, 'var(--ok)')}${hbm('एडवांस कटौती / Advance', PAYROLL.totalAdv, PAYROLL.totalGross, 'var(--err)')}`)}
    <div style="display:flex;gap:6px;margin-top:12px">${tile('users', 'वेतन प्रोफ़ाइल', 'Pay profiles')}${tile('rupee', 'एडवांस', 'Advances')}${tile('clock', 'इतिहास', 'History')}${tile('settings', 'सेटिंग', 'Settings')}</div>`, btn('पेरोल चलाएँ', 'Open the run'));
  scr('161-pay-run', 'Payroll: run for November', { back: true }, `${H('नवंबर 2026', 'Payroll run · review')}${payStep(1)}
    ${lst(PR.slice(0, 4).map((r, i) => prow(r, i < 2 ? pl('ok', 'Ready') : pl('warn', 'Check'))).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">4 of 5 दिखाए / shown. 'Check' = कुछ बदला या अनुपस्थिति ज़्यादा / something changed or many absences</div>`, `${btn('अंतिम करें', 'Finalize run')}${btn('दोबारा गणना', 'Recalculate', 'ghost')}`);
  const R0 = PR[0];
  scr('162-pay-employee', 'Payroll: one employee breakdown', {}, `<div style="display:flex;gap:12px;align-items:center;margin-top:8px">${av(R0.a, 52)}<div><h1 class="h1" style="font-size:22px;margin:0">${R0.hi}</h1><div class="sub" style="margin:2px 0 0;font-size:13px">${R0.id} · ${R0.role} · Nov 2026</div></div></div>
    ${sect('उपस्थिति', 'Attendance', `<div style="font-size:13.5px;line-height:1.7">उपस्थित ${R0.pres} · आधा दिन ${R0.half} · अनुपस्थित ${R0.abs} · भुगतान दिन ${R0.payDays} / ${PAYROLL.DAYS}</div>`)}
    ${lst(`${[['आधार (₹24,000 ÷ 26 × ' + R0.payDays + ')', 'Base pay', inr(R0.base)], ['पूरे काम × ₹100 (' + R0.jobs + ')', 'Job incentive', inr(R0.incentive)], ['Field खर्च वापसी', 'Expense refund', inr(R0.exp)], ['एडवांस कटौती', 'Advance recovery', '− ' + inr(R0.adv)]].map(x => `<div style="display:flex;padding:9px 14px;border-bottom:1px solid var(--line)"><div style="flex:1;font-size:13.5px"><b>${x[0]}</b><div style="font-size:11.5px;color:var(--muted)">${x[1]}</div></div><b>${x[2]}</b></div>`).join('')}<div style="display:flex;padding:12px 14px;background:color-mix(in srgb,var(--accent) 14%,transparent)"><div style="flex:1"><b>शुद्ध देय</b> <span style="color:var(--muted)">/ Net pay</span></div><b class="serif" style="font-size:20px">${inr(R0.net)}</b></div>`, 'margin-top:12px')}`, `${btn('समायोजन जोड़ें', 'Add adjustment')}`);
  scr('163-pay-record', 'Payroll: record a payment', { back: true }, `${H('भुगतान दर्ज करें', 'Record payment · bookkeeping only')}${payStep(3)}
    ${lst(PR.slice(0, 3).map((r, i) => prow(r, i === 0 ? pl('ok', 'Paid') : pl('warn', 'Due'))).join(''), 'margin-top:12px')}
    ${dlg('Record payment: ' + PR[1].en, `<div>${cap('तरीका', 'Mode')}${seg(['Cash', 'Bank', 'UPI'], 1)}</div><div style="margin-top:10px">${fl('रकम', 'Amount', inr(PR[1].net), 'rupee')}</div><div style="margin-top:10px">${fl('संदर्भ', 'Reference', 'UTR 4182937710', 'doc')}</div>`, '<span>Cancel</span><span>Mark paid</span>')}`);
  scr('164-pay-finalize', 'Payroll: finalize the run', { back: true }, `${H('अंतिम करें', 'Finalize November payroll')}${payStep(1)}
    ${lst(sum([['कर्मचारी / Employees', '5'], ['कुल आय / Gross', inr(PAYROLL.totalGross)], ['कटौती / Deductions', inr(PAYROLL.totalAdv)], ['शुद्ध देय / Net payable', inr(PAYROLL.totalNet)]]), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">अंतिम करने के बाद रन बदला नहीं जा सकता; सुधार अगले माह के समायोजन से होता है। यह कार्रवाई ऑडिट में दर्ज होती है / A finalized run cannot be edited; fixes go in next month's adjustments. This action is written to the audit log.</div>`, `${btn('अंतिम करें', 'Finalize')}${btn('वापस', 'Back to review', 'ghost')}`);
  scr('165-pay-advance', 'Payroll: new advance', {}, `${H('नया एडवांस', 'Advance or loan')}
    ${body(`${fl('कर्मचारी', 'Employee', 'मोहित शर्मा', 'user', { chev: true })}${fl('रकम', 'Amount', '₹ 5,000', 'rupee')}${fl('तारीख', 'Given on', '27 Nov 2026', 'cal', { chev: true })}${fl('हर माह कटौती', 'Recover per month', '₹ 1,000', 'rupee')}<div>${cap('रूप', 'Type')}${seg(['Advance', 'Loan'], 0)}</div>`)}
    <div class="note" style="margin-top:12px">हर पेरोल रन में तय रकम अपने आप कटती है जब तक बकाया शून्य न हो / The set amount is recovered in each run until the balance is zero</div>`, btn('सेव करें', 'Save advance'));
  scr('166-pay-payslip', 'Payroll: payslip', {}, `${H('पे-स्लिप', 'Payslip · ' + R0.en + ' · Nov 2026')}
    ${card(`<div style="display:flex;gap:10px;align-items:center;border-bottom:2px solid var(--accent);padding-bottom:10px"><img src="${'../../assets/co_niharika.png'}" style="width:38px;height:38px;border-radius:50%"><div><b class="serif" style="font-size:16px">निहारिका एंटरप्राइज़ेज़</b><div style="font-size:11px;color:var(--muted)">Payslip · November 2026</div></div></div><div style="font-size:12.5px;margin:10px 0;color:var(--muted)">${R0.hi} · ${R0.id} · ${R0.role}</div>${[['आधार / Base', inr(R0.base)], ['इंसेंटिव / Incentive', inr(R0.incentive)], ['खर्च वापसी / Refund', inr(R0.exp)], ['एडवांस / Advance', '− ' + inr(R0.adv)]].map(x => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line);font-size:13.5px"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}<div style="display:flex;justify-content:space-between;padding:10px 0 0;font-size:16px"><b class="serif">शुद्ध / Net</b><b class="serif">${inr(R0.net)}</b></div>`, 'margin-top:12px;padding:14px 16px')}`, `${btn('PDF साझा करें', 'Share PDF')}${btn('सब पे-स्लिप', 'All payslips', 'ghost')}`);
  scr('167-pay-my', 'My payslips (any employee)', { back: true }, `${H('मेरी पे-स्लिप', 'My payslips · read only')}
    ${lst([['नवंबर 2026', 'November 2026', R0.net, 'Review'], ['अक्टूबर 2026', 'October 2026', 24810, 'Paid'], ['सितंबर 2026', 'September 2026', 24150, 'Paid']].map(x => `<div class="row" style="padding:12px 16px"><div class="tx"><div class="t1" style="font-size:15px">${x[0]}</div><div class="t2" style="margin:0">${x[1]}</div></div><div style="text-align:right"><b>${inr(x[2])}</b><div style="margin-top:3px">${pl(x[3] === 'Paid' ? 'ok' : 'warn', x[3])}</div></div></div>`).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">कर्मचारी केवल अपनी पे-स्लिप देखता है। रकम तब दिखती है जब रन अंतिम हो जाए / An employee sees only their own payslips. The amount shows once the run is finalized.</div>`);
  scr('168-pay-my-detail', 'My payslip detail', {}, `${H('पे-स्लिप', 'Payslip · October 2026 · Paid')}
    ${lst(`${[['भुगतान दिन / Paid days', '25 / 26'], ['आधार / Base pay', '₹23,077'], ['इंसेंटिव (11 काम) / Incentive', '₹1,100'], ['खर्च वापसी / Refund', '₹1,800'], ['एडवांस कटौती / Advance', '− ₹1,167'], ['भुगतान / Paid via', 'Bank · 03 Nov 2026']].map(x => `<div style="display:flex;justify-content:space-between;padding:9px 14px;border-bottom:1px solid var(--line);font-size:13.5px"><span style="color:var(--muted)">${x[0]}</span><b>${x[1]}</b></div>`).join('')}`, 'margin-top:12px')}`, btn('PDF डाउनलोड', 'Download PDF'));
  scr('169-pay-noaccess', 'Payroll: no access for Admin and Owner', { back: true }, `<div style="margin-top:30px">${heroOf(p, 'lock', 'muted')}</div>${H('पेरोल केवल Super Admin के लिए', 'Payroll is managed by the Super Admin only')}
    ${lst(sum([['Super Admin', 'पेरोल चलाना, वेतन तय करना, एडवांस, भुगतान दर्ज करना / run, set pay, advances, record payments'], ['Owner, Admin, Manager', 'कोई पहुँच नहीं / no access'], ['हर कर्मचारी', 'केवल अपनी पे-स्लिप देखता है / sees own payslips only']]), 'margin-top:16px')}`, btn('वापस', 'Back'));

  // =============== Admin screens that were missing (ids 170-175) and Super Admin phone screens (180-182) ===============
  const CUS = [['श', 'शर्मा एग्रो फ़ार्म', 'Sharma Agro Farm', '98111 22334', 6], ['ग', 'गुप्ता वाटर सप्लाई', 'Gupta Water Supply', '98765 43210', 3], ['क', 'कपूर होटल', 'Kapoor Hotel', '97654 32109', 9], ['म', 'मीना वर्मा', 'Meena Verma', '96543 21098', 2], ['कृ', 'कृष्णा डेयरी', 'Krishna Dairy', '95432 10987', 4]];

  // 170 dashboard exactly as the code shows it to an Admin
  scr('170-adm-dashboard', 'Admin: dashboard', { back: false }, `${H('डैशबोर्ड', 'Dashboard · Admin')}
    <div style="display:flex;gap:10px;margin-top:12px"><div style="flex:1;padding:12px;border-radius:18px;background:var(--ink);color:var(--onink);display:flex;align-items:center;gap:8px"><span>${I('plus', 22)}</span><div style="font-weight:700;font-size:14px">नया काम<div style="font-size:11px;font-weight:500;opacity:.8">New Job</div></div></div>${kpi(45, 'पूरे', 'Completed', 'ok')}</div>
    <div style="display:flex;gap:6px;margin-top:8px">${tile('clip', 'चालू', 'Working')}${tile('clip', 'लंबित', 'Pending')}${tile('clip', 'पूरे', 'Completed')}${tile('box', 'पुर्ज़े', 'Spare Parts')}</div>
    <div style="display:flex;gap:6px;margin-top:6px">${tile('bell', 'याद', 'Reminder')}${tile('doc', 'रिपोर्ट', 'Report')}${tile('archive', 'संग्रह', 'Archives')}${tile('clock', 'उपस्थिति', 'Attendance')}</div>
    <div style="display:flex;gap:6px;margin-top:6px">${tile('shield', 'वारंटी', 'Warranty')}${tile('box', 'ऑर्डर', 'Order Parts')}${tile('mail', 'मेल', 'Write Mail')}${tile('bar', 'आँकड़े', 'Statistics')}</div>
    <div style="display:flex;gap:6px;margin-top:6px">${tile('users', 'ग्राहक', 'Customer List')}${tile('clock', 'दिन शुरू/खत्म', 'Start / End Day')}</div>
    <div class="note" style="margin-top:10px">v1 में Archives, Warranty, Order Parts, Write Mail, Statistics केवल संदेश हैं और Customer List खाली है। इन्हें v2 में बनाया है (171 से 175) / In v1 these are messages only and Customer List is empty. They are built here (171 to 175).</div>`);
  scr('171-adm-customers', 'Admin: customer list', { back: true }, `${H('ग्राहक', 'Customer List')}${search('नाम या फ़ोन खोजें', '')}
    ${lst(CUS.map(c => `<div class="row" style="padding:10px 14px">${av(c[0], 42)}<div class="tx"><div class="t1" style="font-size:15px">${c[1]}</div><div class="t2" style="margin:0">${c[2]} · ${c[3]}</div></div>${pl('neu', c[4] + ' काम / jobs')}</div>`).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">v1 हर काम पर नया ग्राहक रिकॉर्ड बनाता है (दोहराव)। v2 में पुराना ग्राहक दोबारा चुना जाता है / v1 makes a new customer record for every job (duplicates). v2 reuses the customer.</div>`, btn('नया ग्राहक', 'New customer'));
  scr('172-adm-customer', 'Admin: customer detail', {}, `<div style="display:flex;gap:14px;align-items:center;margin-top:10px">${av('श', 56)}<div><h1 class="h1" style="font-size:22px;margin:0">शर्मा एग्रो फ़ार्म</h1><div class="sub" style="margin:2px 0 0;font-size:13px">Sharma Agro Farm · Regular</div></div></div>
    ${kvl([['संपर्क / Contract no.', '98111 22334'], ['ईमेल / Email', 'sharma.agro@example.com (v2)'], ['कुल काम / Jobs', '6']])}
    <div class="lbl" style="margin:12px 0 6px"><b>काम</b> <small>/ Jobs of this customer</small></div>${lst([J[0], [J[4][0], 'शर्मा एग्रो फ़ार्म', 'Sharma Agro Farm', 'Kirloskar 3 HP', 'अमित कुमार', 'end', 'Field', 'in', 'ऑटो बंद / Auto turn off', 0]].map(jcard).join(''), 'margin-top:0')}
    <div style="display:flex;gap:6px;margin-top:10px">${tile('phone', 'कॉल', 'Call')}${tile('chat', 'मैसेज', 'WhatsApp')}${tile('mail', 'मेल', 'Mail')}${tile('plus', 'नया काम', 'New job')}</div>`);
  scr('173-adm-archives', 'Admin: archives', { back: true }, `${H('संग्रह', 'Archives · ended jobs, read only')}${search('संग्रह में खोजें', 'शर्मा')}
    ${lst([['JID0381126', 'शर्मा एग्रो फ़ार्म', 'Havells 1.5 HP', '18 Nov'], ['JID0371126', 'कपूर होटल', 'Lubi 3 HP', '16 Nov'], ['JID0351126', 'मीना वर्मा', 'Texmo 1 HP', '12 Nov'], ['JID0331126', 'अनिल यादव', 'Crompton 2 HP', '09 Nov']].map(x => `<div class="row" style="padding:11px 14px"><div class="tx"><div class="t1" style="font-size:15px">${x[1]}</div><div class="t2" style="margin:0"><span class="link" style="font-size:12px">${x[0]}</span> · ${x[2]} · बंद ${x[3]}</div></div><span class="link" style="font-size:13px;font-weight:700">Reopen</span></div>`).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">Ended काम यहाँ पढ़ने के लिए रहते हैं। Reopen केवल Admin, Owner। v1 में Archives केवल संदेश / Ended jobs are read only here. Reopen is for Admin and Owner. In v1 Archives is only a message.</div>`);
  scr('174-adm-warranty', 'Admin: warranty status', { back: true }, `${H('वारंटी', 'Warranty Status')}
    <div style="display:flex;gap:10px;margin-top:12px">${kpi(38, 'वारंटी में', 'In Warranty', 'ok')}${kpi(16, 'वारंटी के बाहर', 'Out of Warranty', 'err')}</div>${tabs('सभी / All', 'वारंटी में / In', 'बाहर / Out', 0)}
    ${lst([J[0], J[1], J[3]].map(jcard).join(''), 'margin-top:12px')}
    <div class="note" style="margin-top:12px">v1 केवल In या Out रखता है। 'जल्द खत्म' के लिए खरीद तारीख के साथ वारंटी अवधि (v2 में नया) चाहिए / v1 keeps only In or Out. An "ending soon" list needs a warranty period with the purchase date (new in v2).</div>`);
  scr('175-adm-mail', 'Admin: write mail', { back: true }, `${H('ईमेल लिखें', 'Write mail · from a job or customer')}
    ${body(`${fl('भेजने वाला', 'From', 'service@niharika.example', 'mail')}${fl('प्राप्तकर्ता', 'To', 'sharma.agro@example.com', 'user')}${fl('विषय', 'Subject', 'काम JID0421126 की जानकारी', '', { focus: true })}${fl('संदेश', 'Message', 'नमस्ते, आपका पंप ठीक हो गया है। बिल संलग्न है।', '', { h: 90 })}<div class="chk" style="justify-content:flex-start;gap:10px"><span class="box" style="margin:0">${I('check', 13)}</span><span style="color:var(--ink)">बिल PDF जोड़ें / Attach bill PDF</span></div>`)}
    <div class="note" style="margin-top:12px">भेजा गया मेल काम के इतिहास में दर्ज होता है। ग्राहक का ईमेल v2 में नया फ़ील्ड है / The sent mail is logged on the job. Customer email is a new field in v2.</div>`, btn('ईमेल भेजें', 'Send mail'));

  // Super Admin on the phone: the v1 "Invalid Role" dashboard replaced
  scr('180-sa-dashboard', 'Super Admin: dashboard', { back: false }, `${H('डैशबोर्ड', 'Dashboard · Super Admin')}<div style="margin-top:6px"><span class="pillst" style="background:var(--ink);color:var(--onink)">Super Admin</span></div>
    <div style="display:flex;gap:10px;margin-top:12px">${kpi(24, 'उपयोगकर्ता', 'Users', 'ink')}${kpi(2, 'अनुमोदन बाकी', 'Approvals pending', 'warn')}</div>
    <div style="display:flex;gap:6px;margin-top:10px">${tile('user', 'अनुमोदन', 'Approve IDs')}${tile('users', 'उपयोगकर्ता', 'Users')}${tile('key', 'लॉगिन', 'Logins')}${tile('bell', 'पुश', 'Push')}</div>
    <div style="display:flex;gap:6px;margin-top:6px">${tile('rupee', 'पेरोल', 'Payroll')}${tile('doc', 'रिपोर्ट', 'Reports')}${tile('shield', 'ऑडिट', 'Audit log')}${tile('settings', 'कंपनी', 'Company')}</div>
    <div class="note" style="margin-top:12px">v1 में Super Admin को "Invalid Role" मिलकर वापस Start पर भेज दिया जाता था (fault E.7)। अब इसका अपना डैशबोर्ड है / In v1 a Super Admin got "Invalid Role" and was sent back to Start (fault E.7). It now has its own dashboard.</div>`);
  scr('181-sa-users', 'Super Admin: users and roles', { back: true }, `${H('उपयोगकर्ता', 'Users and roles')}${search('नाम या फ़ोन खोजें', '')}
    ${lst([['अ', 'अमित कुमार', 'Engineer (Field)', 'ok'], ['र', 'राहुल वर्मा', 'Engineer (Workshop)', 'ok'], ['प्र', 'प्रिया सिंह', 'Manager', 'ok'], ['अं', 'अंशु गुप्ता', 'Admin', 'ok'], ['द', 'दीपक राठौर', 'Engineer (Workshop)', 'off']].map(u => `<div class="row" style="padding:10px 14px">${av(u[0], 38)}<div class="tx"><div class="t1" style="font-size:15px">${u[1]}</div><div class="t2" style="margin:0">${u[2]}</div></div>${u[3] === 'ok' ? pl('ok', 'Active') : pl('neu', 'Disabled')}</div>`).join(''), 'margin-top:12px')}
    <div style="display:flex;gap:6px;margin-top:10px">${tile('edit', 'भूमिका बदलें', 'Change role')}${tile('key', 'पासवर्ड रीसेट', 'Reset password')}${tile('x', 'बंद करें', 'Disable')}</div>`, btn('उपयोगकर्ता जोड़ें', 'Add user'));
  scr('182-sa-audit', 'Super Admin: audit log', { back: true }, `${H('ऑडिट लॉग', 'Audit log')}${tabs('सब / All', 'लॉगिन / Logins', 'पेरोल / Payroll', 0)}
    ${lst([['27 Nov 11:10', 'Super Admin', 'मोहित: एडवांस ₹5,000 / payroll advance'], ['27 Nov 09:02', 'amit.admin', 'लॉगिन / login'], ['26 Nov 17:40', 'Super Admin', 'दीपक का पासवर्ड रीसेट / password reset'], ['26 Nov 12:15', 'अंशु गुप्ता', 'आधार देखा EMP012 / Aadhaar revealed'], ['25 Nov 10:30', 'Super Admin', 'भूमिका: प्रिया → Manager / role change']].map(x => `<div style="padding:10px 14px;border-bottom:1px solid var(--line)"><div style="font-size:11.5px;color:var(--muted)">${x[0]} · ${x[1]}</div><div style="font-size:14px">${x[2]}</div></div>`).join(''), 'margin-top:12px')}`);

  // =============== screens the bottom bar needs: attendance and leave, profiles, Manage hub, leave requests, Navigation settings (ids 190-199) ===============
  const prow2 = (ic, hi, en, extra = '') => `<div class="row" style="padding:12px 16px"><span class="link">${I(ic, 22)}</span><div class="tx t1" style="font-size:15px">${hi}<div style="font-size:12px;font-weight:400;color:var(--muted)">${en}</div></div>${extra}${I('chev', 18)}</div>`;
  const whoCard = (a, hi, role, id) => `<div style="display:flex;gap:14px;align-items:center;margin-top:8px">${av(a, 60)}<div><h1 class="h1" style="font-size:22px;margin:0">${hi}</h1><div class="sub" style="margin:2px 0 0;font-size:13px">${id} · ${role}</div></div></div>`;
  const logoutRow = `<div class="row" style="padding:12px 16px;color:var(--err)"><span>${I('x', 22)}</span><div class="tx t1" style="font-size:15px;color:var(--err)">लॉग आउट<div style="font-size:12px;font-weight:400">Log out</div></div></div>`;

  // 190 Attendance tab root (Engineer Field and Workshop): my history, in and out times, apply for leave
  scr('190-att-my', 'Attendance: my history', { back: false }, `${H('मेरी उपस्थिति', 'Attendance · my history')}<div style="margin-top:12px">${seg(['इतिहास / History', 'छुट्टी / Leave'], 0)}</div>
    <div style="display:flex;gap:8px;margin-top:12px">${kpi(24, 'उपस्थित', 'Present', 'ok')}${kpi(1, 'आधा दिन', 'Half day', 'warn')}${kpi(1, 'अनुपस्थित', 'Absent', 'err')}</div>
    ${card(`<div style="display:flex;justify-content:space-between;align-items:center"><b>आज · 27 Nov 2026</b>${pl('ok', 'Present')}</div><div class="t2" style="margin:6px 0 0">अंदर / In: 09:05 · बाहर / Out: --</div>`, 'margin-top:10px;padding:12px 16px')}
    ${lst([['26 Nov', '09:02', '18:15', 'ok', 'Present'], ['25 Nov', '09:10', '18:20', 'ok', 'Present'], ['24 Nov', '09:40', '13:10', 'warn', 'Half day'], ['23 Nov', '-', '-', 'neu', 'Leave']].map(x => `<div class="row" style="padding:10px 16px"><div class="tx"><div class="t1" style="font-size:14px">${x[0]}</div><div class="t2" style="margin:0">In ${x[1]} · Out ${x[2]}</div></div>${pl(x[3], x[4])}</div>`).join(''), 'margin-top:10px')}`, btn('छुट्टी के लिए आवेदन', 'Apply for leave'));
  scr('191-att-apply-leave', 'Attendance: apply for leave', { back: true }, `${H('छुट्टी के लिए आवेदन', 'Apply for leave')}
    ${body(`<div>${cap('प्रकार', 'Leave type')}${seg(['Casual', 'Sick', 'Other'], 0)}</div>${fl('से', 'From', '01 Dec 2026', 'cal', { chev: true })}${fl('तक', 'To', '02 Dec 2026', 'cal', { chev: true })}${fl('कारण', 'Reason', 'परिवार में शादी / family wedding', '', { h: 70 })}`)}
    <div class="note" style="margin-top:12px">आवेदन मैनेजर के पास जाता है। मंज़ूर होने पर उन दिनों की उपस्थिति में छुट्टी दिखेगी / The request goes to the Manager. Once approved the days show as Leave in attendance.</div>`, btn('आवेदन भेजें', 'Send request'));
  scr('192-att-leave-status', 'Attendance: my leave requests', { back: true }, `${H('मेरी छुट्टियाँ', 'My leave requests')}<div style="margin-top:12px">${seg(['इतिहास / History', 'छुट्टी / Leave'], 1)}</div>
    ${lst([['01-02 Dec', 'Casual', 'warn', 'Pending'], ['22-23 Nov', 'Sick', 'ok', 'Approved'], ['10 Oct', 'Casual', 'err', 'Rejected']].map(x => `<div class="row" style="padding:12px 16px"><div class="tx"><div class="t1" style="font-size:15px">${x[0]}</div><div class="t2" style="margin:0">${x[1]}</div></div>${pl(x[2], x[3])}</div>`).join(''), 'margin-top:12px')}`, btn('नया आवेदन', 'New request'));

  // 193-196 Profile tab roots
  scr('193-prof-eng', 'Profile (Engineer)', { back: false }, `${whoCard('अ', 'अमित कुमार', 'Engineer', 'EMP012')}
    ${lst(prow2('user', 'मेरी जानकारी', 'My details') + prow2('rupee', 'मेरी पे-स्लिप', 'My payslips') + prow2('clock', 'दिन शुरू / खत्म', 'Start / End Day') + prow2('globe', 'भाषा और थीम', 'Language and theme') + prow2('lock', 'पासवर्ड बदलें', 'Change password') + logoutRow, 'margin-top:14px')}`);
  scr('194-prof-mgr', 'Profile (Manager)', { back: false }, `${whoCard('प्र', 'प्रिया सिंह', 'Manager', 'EMP003')}
    ${lst(prow2('bell', 'सूचनाएँ', 'Alerts', pl('warn', '2')) + prow2('bell', 'याद दिलाएँ', 'Send reminder') + prow2('clock', 'छुट्टी के आवेदन', 'Leave requests', pl('warn', '1')) + prow2('clock', 'उपस्थिति', 'Attendance') + prow2('rupee', 'मेरी पे-स्लिप', 'My payslips') + prow2('globe', 'भाषा और थीम', 'Language and theme') + logoutRow, 'margin-top:14px')}`);
  scr('195-prof-adm', 'Profile (Admin)', { back: false }, `${whoCard('अं', 'अंशु गुप्ता', 'Admin', 'EMP001')}
    ${lst(prow2('users', 'ग्राहक', 'Customers') + prow2('archive', 'संग्रह', 'Archives') + prow2('shield', 'वारंटी', 'Warranty') + prow2('mail', 'ईमेल लिखें', 'Write mail') + prow2('approve', 'नई ID मंज़ूर', 'Approve new IDs', pl('warn', '2')) + prow2('clock', 'छुट्टी के आवेदन', 'Leave requests', pl('warn', '1')) + prow2('clock', 'उपस्थिति', 'Attendance') + prow2('settings', 'नेविगेशन सेटिंग', 'Navigation settings') + logoutRow, 'margin-top:14px')}`);
  scr('196-prof-sup', 'Profile (Super Admin)', { back: false }, `${whoCard('SA', 'Super Admin', 'Super Admin', 'EMP000')}
    ${lst(prow2('key', 'लॉगिन', 'Logins') + prow2('bell', 'पुश सूचनाएँ', 'Push notifications') + prow2('bar', 'रिपोर्ट', 'Reports') + prow2('settings', 'नेविगेशन सेटिंग', 'Navigation settings') + prow2('lock', 'सुरक्षा', 'Security') + prow2('globe', 'भाषा और थीम', 'Language and theme') + logoutRow, 'margin-top:14px')}`);

  // 197 Super Admin: the Manage tab
  scr('197-sa-manage', 'Super Admin: Manage', { back: false }, `${H('प्रबंधन', 'Manage · Super Admin')}
    ${lst(prow2('rupee', 'पेरोल', 'Payroll · Super Admin only') + prow2('users', 'उपयोगकर्ता और भूमिकाएँ', 'Users and roles') + prow2('approve', 'नई ID मंज़ूर', 'Approve new IDs', pl('warn', '2')) + prow2('users', 'ग्राहक', 'Customers') + prow2('box', 'स्टॉक', 'Stock') + prow2('shield', 'ऑडिट लॉग', 'Audit log'), 'margin-top:12px')}`);

  // 198 Navigation settings (Admin and Super Admin): slots 2, 3, 4 are configurable
  scr('198-nav-settings', 'Navigation settings', { back: true }, `${H('नेविगेशन सेटिंग', 'Navigation settings · Admin and Super Admin')}
    <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">${['Field', 'Workshop', 'Manager', 'Admin'].map((r, i) => `<span style="padding:7px 12px;border-radius:18px;font-size:13px;font-weight:600;${i === 2 ? 'background:var(--ink);color:var(--onink)' : 'border:1px solid var(--line);color:var(--muted)'}">${r}</span>`).join('')}</div>
    ${card(`<div style="display:flex;gap:6px">${[['home', 'होम', 'Home', 0], ['clip', 'काम', 'Jobs', 1], ['box', 'स्टॉक', 'Stock', 1], ['bar', 'रिपोर्ट', 'Reports', 1], ['user', 'प्रोफ़ाइल', 'Profile', 0]].map((t, i) => `<div style="flex:1;text-align:center;padding:9px 2px;border-radius:14px;${t[3] ? 'border:1.5px dashed var(--accent);background:var(--card)' : 'background:var(--var);color:var(--muted)'};${i === 2 ? 'outline:2px solid var(--accent)' : ''}">${I(t[0], 20)}<div style="font-size:10.5px;font-weight:600;margin-top:2px">${t[1]}</div><div style="font-size:9px;color:var(--muted)">${t[3] ? 'बदलें / change' : 'तय / fixed'}</div></div>`).join('')}</div>`, 'margin-top:12px;padding:12px')}
    <div class="lbl" style="margin:14px 0 6px"><b>स्लॉट 3 के लिए चुनें</b> <small>/ Pick for slot 3 · only tabs this role may open</small></div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${[['Jobs', 1, 0], ['Stock', 1, 1], ['Reports', 1, 0], ['Attendance', 1, 0], ['Customers', 1, 0], ['Payroll', 0, 0], ['Audit', 0, 0]].map(c => `<span style="padding:7px 12px;border-radius:18px;font-size:13px;font-weight:600;${!c[1] ? 'color:var(--muted);text-decoration:line-through;border:1px dashed var(--line)' : c[2] ? 'background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--ink);border:1px solid var(--accent)' : 'border:1px solid var(--line)'}">${c[0]}</span>`).join('')}</div>
    <div class="note" style="margin-top:12px">होम और प्रोफ़ाइल अपनी जगह रहते हैं। बार से हटाई चीज़ें प्रोफ़ाइल में मिलती हैं। हर बदलाव ऑडिट में दर्ज होता है / Home and Profile stay in place. Anything removed from the bar is found in Profile. Every change is written to the audit log.</div>`, `${btn('सेव करें', 'Save')}${btn('डिफ़ॉल्ट पर लौटें', 'Reset to default', 'ghost')}`);

  // 199 Leave requests (Manager, Admin, Super Admin)
  scr('199-leave-requests', 'Leave requests', { back: true }, `${H('छुट्टी के आवेदन', 'Leave requests')}${tabs('बाकी / Pending 2', 'मंज़ूर / Approved', 'रद्द / Rejected', 0)}
    ${lst([['अ', 'अमित कुमार', '01-02 Dec · Casual', 'परिवार में शादी / family wedding'], ['स', 'सुनील यादव', '05 Dec · Sick', 'बुखार / fever']].map(x => `<div class="row" style="flex-direction:column;align-items:stretch;gap:8px;padding:12px 16px"><div style="display:flex;gap:12px;align-items:center">${av(x[0], 40)}<div class="tx"><div class="t1" style="font-size:15px">${x[1]}</div><div class="t2" style="margin:0">${x[2]}</div></div></div><div style="font-size:13px;color:var(--muted)">${x[3]}</div><div style="display:flex;gap:8px"><span style="flex:1;text-align:center;padding:10px;border-radius:14px;background:var(--ink);color:var(--onink);font-weight:700;font-size:13.5px">मंज़ूर / Approve</span><span style="flex:1;text-align:center;padding:10px;border-radius:14px;background:var(--var);font-weight:700;font-size:13.5px">रद्द / Reject</span></div></div>`).join(''), 'margin-top:12px')}`);

}

// ======================= web =======================
export function ticketsWeb({ theme, W, HEAD, CO, chip, stat, th, td, page, sideCompany }) {
  const pill = (cls, t) => pl(cls, t);
  const NAV = [['clip', 'काम', 'Jobs'], ['box', 'स्टॉक', 'Stock'], ['doc', 'बिल', 'Bills']];
  const shell = (id, title, role, nav, inner) => W.push({ id, title, html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">निहारिका एंटरप्राइज़ेज़ <span style="font-weight:500;color:var(--muted)">/ ${CO.name}</span></span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="pillst" style="background:var(--var);color:var(--ink)">${role}</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>
    <div style="height:50px;display:flex;align-items:center;gap:6px;padding:0 24px;border-bottom:1px solid var(--line);flex:none">${NAV.map((n, i) => `<span style="display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:20px;font-size:14px;font-weight:600;${i === nav ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${I(n[0], 18)}${n[1]} <span style="font-weight:400;opacity:.8">/ ${n[2]}</span></span>`).join('')}</div>${inner}</div></body></html>` });
  const ROLE = 'अंशु गुप्ता · Admin';
  const h1 = (hi, en) => `<div><h1 class="serif" style="font-size:28px;font-weight:700">${hi}</h1><p style="margin-top:4px;color:var(--muted)">${en}</p></div>`;
  const btnP = (hi, en, st = '') => `<div class="wbtn" style="margin:0;height:50px;${st}">${hi} <span style="font-weight:500;opacity:.8">(${en})</span></div>`;
  const btnO = (hi, en) => `<div class="wbtn out" style="height:48px">${hi} / ${en}</div>`;
  const tbl = (hs, rows, sel = -1) => `<div class="card" style="overflow:hidden;border-radius:16px"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr>${hs.map(th).join('')}</tr>${rows.map((r, i) => `<tr style="${i === sel ? 'background:var(--var)' : ''}">${r.map(c => `<td style="${td}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const sub2 = (a, b) => `<b>${a}</b><div style="font-size:12px;color:var(--muted)">${b}</div>`;
  const srch = (ph) => `<div class="field" style="flex:1;height:44px;border-radius:12px">${I('search', 18)}<span class="ph">${ph}</span></div>`;
  const kv = (rows) => rows.map(([k, v]) => `<div class="sumrow" style="padding:9px 0"><div><div class="k">${k}</div><div class="v" style="font-size:14px">${v}</div></div></div>`).join('');
  const tlw = (items, gap = 14) => `<div style="display:flex;flex-direction:column;gap:${gap}px">${items.map(([c, t, s]) => `<div style="display:flex;gap:12px;align-items:flex-start"><span class="pillst ${c}" style="padding:0;width:22px;height:22px;justify-content:center;border-radius:50%;flex:none">${c === 'ok' ? I('check', 13) : ''}</span><div><div style="font-weight:600;font-size:14px">${t}</div><div style="font-size:12.5px;color:var(--muted);margin-top:2px">${s}</div></div></div>`).join('')}</div>`;
  const panelShell = (inner) => `<div style="width:440px;border-left:1px solid var(--line);padding:24px 28px;display:flex;flex-direction:column;gap:14px;flex:none">${inner}</div>`;
  const main = (inner, fx = '1.3') => `<div style="flex:${fx};padding:24px 32px;display:flex;flex-direction:column;gap:16px;min-width:0">${inner}</div>`;
  const dim = (inner) => `<div style="padding:24px 32px;opacity:.45;display:flex;flex-direction:column;gap:16px;height:100%;overflow:hidden">${inner}</div>`;
  const JW = [
    ['JID0421126', 'शर्मा एग्रो फ़ार्म', 'Sharma Agro Farm', 'Kirloskar 5 HP', 'अमित कुमार', 'pend', 'Field', 'in', 'Water not pumping'],
    ['JID0411126', 'गुप्ता वाटर सप्लाई', 'Gupta Water Supply', 'Crompton 2 HP', 'राहुल वर्मा', 'new', 'Workshop', 'out', 'Low pressure'],
    ['JID0401126', 'कपूर होटल', 'Kapoor Hotel', 'Lubi 3 HP', 'सुनील यादव', 'done', 'Field', 'in', 'Auto turn off'],
    ['JID0391126', 'मीना वर्मा', 'Meena Verma', 'Texmo 1 HP', 'राहुल वर्मा', 'pend', 'Workshop', 'out', 'Turning on'],
    ['JID0381126', 'अनिल यादव', 'Anil Yadav', 'Havells 1.5 HP', 'अमित कुमार', 'end', 'Field', 'in', 'Start takes time'],
  ];
  const jRow = (t) => [`<b style="white-space:nowrap">${t[0]}</b><div style="font-size:12px;color:var(--muted)">${t[3]}</div>`, sub2(t[1], t[2]), `<div style="white-space:nowrap">${t[4]}</div><div style="font-size:12px;color:var(--muted)">${t[6] === 'Field' ? 'फील्ड / Field' : 'वर्कशॉप / Workshop'}</div>`, pill(ST[t[5]][0], ST[t[5]][1]), pill(WR[t[7]][0], t[7] === 'in' ? 'वारंटी में' : 'बाहर')];
  const JH = ['काम / Job', 'ग्राहक / Customer', 'इंजीनियर / Engineer', 'स्थिति / Status', 'वारंटी / Warranty'];
  const jfilters = `<div style="display:flex;gap:10px;align-items:center">${srch('काम, ग्राहक या मेक खोजें / Search')}${chip('सभी / All', true)}${chip('नया / New')}${chip('लंबित / Pending')}${chip('पूरा / Completed')}${chip('बंद / Ended')}</div>`;
  const dimJobs = dim(`${h1('काम', 'Jobs')}${jfilters}${tbl(JH, JW.map(jRow))}`);
  const wf = (hi, en, v, ic, h) => `<div><div class="lbl2"><span><b>${hi}</b> <small>(${en})</small></span></div><div class="field" style="height:${h || 46}px;border-radius:12px;${h ? 'align-items:flex-start;padding-top:12px' : ''}">${ic ? I(ic, 20) : ''}<span class="v">${v}</span></div></div>`;
  const wseg = (items, on) => `<div style="display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--var)">${items.map((t, i) => `<span style="flex:1;text-align:center;padding:9px 6px;border-radius:9px;font-size:13px;font-weight:600;${i === on ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${t}</span>`).join('')}</div>`;
  const wcap = (hi, en) => `<div class="lbl2"><span><b>${hi}</b> <small>(${en})</small></span></div>`;
  const pchk = (t, on) => `<span style="display:flex;align-items:center;gap:8px;font-size:14px"><span class="box" style="margin:0;width:20px;height:20px;${on ? '' : 'background:transparent;border:2px solid var(--line);color:transparent'}">${I('check', 12)}</span>${t}</span>`;
  const ph = (n, t, done) => `<div style="border-radius:14px;padding:12px 6px;text-align:center;background:var(--var);${done ? 'border:2px solid var(--ok)' : 'border:2px dashed var(--line)'};font-size:12.5px;font-weight:600"><span class="${done ? 'ok' : 'link'}">${I(done ? 'check' : 'camera', 20)}</span><div style="margin-top:3px">${t}</div></div>`;

  // 30 jobs table + status panel (Manager view)
  shell('30-jb-table', 'Jobs table', ROLE, 0, `<div style="display:flex;flex:1;min-height:0">${main(`<div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('काम', 'Jobs · Manager, Admin, Owner see all')}<div style="width:240px">${btnP('नया काम', 'New job')}</div></div>
    <div style="display:flex;gap:14px">${stat(2, 'नया', 'New', 'warn')}${stat(6, 'लंबित', 'Pending', 'ink')}${stat(41, 'पूरे', 'Completed', 'ok')}</div>${jfilters}${tbl(JH, JW.map(jRow), 0)}`)}
    ${panelShell(`<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="link" style="font-size:14px">JID0421126</div><div class="serif" style="font-size:22px;font-weight:700;margin-top:2px">शर्मा एग्रो फ़ार्म</div></div>${pill('neu', 'लंबित / Pending')}</div>
      <div class="card" style="border-radius:16px;padding:6px 16px">${kv([['सौंपा / Assigned to', 'अमित कुमार'], ['तरीका और प्रकार / Method · type', 'By Mobile Call · Field'], ['मेक, सीरियल / Make, SL no', 'Kirloskar · KS-5H-20418'], ['वारंटी / Warranty', 'In Warranty']])}</div>
      <div style="display:flex;gap:8px">${chip('Edit')}${chip('WhatsApp')}${chip('Call')}</div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('स्थिति अपडेट', 'Update repair status')}<div style="display:flex;gap:10px"><div style="flex:1">${btnO('पुर्ज़े', 'Spare parts')}</div><div style="flex:1">${btnO('बिल', 'Detailed bill')}</div></div>${btnO('बंद / फिर खोलें', 'End / Reopen')}</div>`)}</div>`);

  // 31 new job (the same fields as the Android form, on one page)
  shell('31-jb-create', 'New job form', ROLE, 0, `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${dimJobs}
    <div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;align-items:center;justify-content:center"><div class="card" style="width:1000px;padding:26px 32px;border-radius:24px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h2 class="serif" style="font-size:26px;font-weight:700">नया काम</h2><div style="color:var(--muted);margin-top:2px">New job · Manager, Admin, Owner, Engineer (Workshop)</div></div><span style="color:var(--muted)">${I('x', 22)}</span></div>
      <div class="wgrid">${wf('ग्राहक का नाम', 'Customer name', 'शर्मा एग्रो फ़ार्म', 'user')}${wf('संपर्क नंबर', 'Contract no.', '98111 22334', 'phone')}</div>
      <div class="wgrid"><div>${wcap('ग्राहक प्रकार', 'Customer type')}${wseg(['Regular', 'VIP'], 0)}</div><div>${wcap('शिकायत का प्रकार', 'Complaint type')}${wseg(['Field', 'Workshop'], 0)}</div></div>
      <div>${wcap('शिकायत का तरीका', 'Complaint method')}${wseg(['Online', 'By Mobile Call', 'Walk-in', 'Other'], 1)}</div>
      <div class="wgrid">${wf('मेक', 'Make', 'Kirloskar', 'box')}${wf('सीरियल नंबर', 'SL No · camera reads it', 'KS-5H-20418', 'camera')}</div>
      <div class="wgrid">${wf('खरीद तारीख', 'Purchase date', '12-03-2025', 'cal')}<div>${wcap('वारंटी', 'Warranty status')}${wseg(['In Warranty', 'Out of Warranty'], 0)}</div></div>
      <div>${wcap('पंप की समस्या', 'Problem or issue in pump')}<div style="display:flex;gap:22px;flex-wrap:wrap;margin-top:6px">${pchk('Turning on', 0)}${pchk('Water not pumping', 1)}${pchk('Low pressure', 1)}${pchk('High pressure', 0)}${pchk('Auto turn off', 0)}${pchk('Start takes time', 0)}</div></div>
      <div class="wgrid">${wf('समस्या का विवरण', 'Issue description', 'पंप चलता है पर पानी ऊपर नहीं आता।', 'mic', 60)}${wf('इंजीनियर', 'Assigned to · Engineer (Field)', 'अमित कुमार', 'user')}</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px">${[['Pump (Initial)', 1], ['Pump (Close-up)', 1], ['Meter Reading', 1], ['Bill Copy', 0], ['Extra Equipment', 0], ['Other', 0]].map(x => ph(0, x[0], x[1])).join('')}</div>
      <div style="display:flex;gap:12px;margin-top:4px"><div style="flex:1">${btnO('रद्द करें', 'Cancel')}</div><div style="flex:2">${btnP('काम बनाएँ', 'Create job')}</div></div></div></div></div>`);

  // 32 job detail: the engineer updates are the story of the cycle (cycle 3 shown)
  shell('32-jb-detail', 'Job detail with engineer updates', ROLE, 0, `<div style="display:flex;flex-direction:column;flex:1;min-height:0;padding:24px 32px;gap:16px">
    <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:16px;align-items:center">${av('श', 56)}<div><div class="link">JID0421126</div><div class="serif" style="font-size:26px;font-weight:700">शर्मा एग्रो फ़ार्म</div><div style="color:var(--muted);font-size:14px">Kirloskar 5 HP · Water not pumping</div></div></div><div style="display:flex;gap:10px;align-items:center">${pill('neu', 'लंबित / Pending')}${pill('ok', 'वारंटी में / In warranty')}<div style="width:220px">${btnP('स्थिति अपडेट', 'Update status')}</div></div></div>
    <div style="display:flex;gap:8px">${chip('विवरण / Details')}${chip('इंजीनियर अपडेट / Updates', true)}${chip('पुर्ज़े / Parts')}${chip('बिल / Bill')}</div>
    <div style="display:flex;gap:20px;flex:1;min-height:0">
      <div class="card" style="flex:1;border-radius:16px;padding:24px">${tlw([['ok', 'बना · Field · अमित कुमार / Created', '26 Nov · By Mobile Call · 3 photos'], ['ok', 'अमित: साइट पर जाँच / Site visit update', '27 Nov · Workshop Repair: Needed · motor burnt · 4 photos'], ['ok', 'मैनेजर: वर्कशॉप में भेजा / Manager Edit job', '27 Nov · Complaint type Workshop · राहुल वर्मा · Pending'], ['ok', 'राहुल: ओवरहॉल और टेस्ट / Workshop update', '29 Nov · Pump Received, parts used, Pump Handover photos'], ['warn', 'मैनेजर: फिर साइट के लिए / Manager Edit job', '30 Nov · Complaint type Field · अमित कुमार · Pending'], ['', 'अमित: लगाया और वायरिंग / Install and wiring', 'बाकी / Pending → Complete'], ['', 'बिल और बंद / Bill and End', 'बाकी / Pending']], 22)}</div>
      <div style="width:430px;display:flex;flex-direction:column;gap:16px;flex:none">
        <div class="card" style="border-radius:16px;padding:6px 18px">${kv([['सौंपा / Assigned to', 'अमित कुमार (फील्ड)'], ['संपर्क / Contract no.', '98111 22334'], ['तरीका / Method', 'By Mobile Call'], ['सीरियल / SL no', 'KS-5H-20418']])}</div>
        <div class="card" style="border-radius:16px;overflow:hidden"><div style="padding:14px 18px 6px;font-size:12px;color:var(--muted)">पुर्ज़े / Spare parts used</div><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><td style="${td}">SP014 मैकेनिकल सील</td><td style="${td};text-align:right">× 1</td></tr><tr><td style="${td}">SP021 बेयरिंग 6205</td><td style="${td};text-align:right">× 2</td></tr></table></div>
        <div class="note2">स्थिति: New, Pending, Completed, Ended। वर्कशॉप जाना कोई अलग स्थिति नहीं, प्रकार और इंजीनियर बदलना है / Only four statuses exist. The workshop trip is a change of type and engineer.</div></div></div></div>`);

  // 33 edit job drawer
  shell('33-jb-edit', 'Edit job panel', ROLE, 0, `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${dimJobs}
    <div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;justify-content:flex-end"><div style="width:520px;height:100%;background:var(--bg);border-left:1px solid var(--line);padding:28px 30px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h2 class="serif" style="font-size:26px;font-weight:700">काम एडिट करें</h2><div style="color:var(--muted);margin-top:2px">Edit job · JID0421126</div></div><span style="color:var(--muted)">${I('x', 22)}</span></div>
      ${wf('ग्राहक का नाम', 'Customer name', 'शर्मा एग्रो फ़ार्म', 'user')}
      <div>${wcap('शिकायत का प्रकार', 'Complaint type')}${wseg(['Field', 'Workshop'], 1)}</div>
      ${wf('इंजीनियर', 'Assigned to · Engineer (Workshop)', 'राहुल वर्मा', 'user')}
      ${wf('वारंटी', 'Warranty status', 'In Warranty', 'check')}
      <div class="note2">प्रकार और इंजीनियर बदलने से काम दूसरे इंजीनियर की सूची में जाता है। स्थिति इससे नहीं बदलती / Changing type and engineer moves the job to the other engineer's list. The status is not changed.</div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('काम अपडेट करें', 'Update job')}${btnO('रद्द करें', 'Cancel')}</div></div></div></div>`);

  // 34 detailed bill (v1 table: item code, item, quantity, cost, total; discount; PDF on the company letterhead)
  const ir = (c, a, b, q, r, t) => `<tr><td style="${td}">${c}</td><td style="${td}"><b>${a}</b><div style="font-size:12px;color:var(--muted)">${b}</div></td><td style="${td};text-align:right">${q}</td><td style="${td};text-align:right">${r}</td><td style="${td};text-align:right">${t}</td></tr>`;
  shell('34-jb-bill', 'Detailed bill', ROLE, 0, `<div style="display:flex;flex:1;min-height:0;background:var(--var)">
    <div style="flex:1;display:flex;justify-content:center;padding:26px 0 20px"><div style="width:720px;height:100%;background:#FFFEFB;color:#22201C;border-radius:6px;box-shadow:0 10px 36px rgba(0,0,0,.18);padding:34px 42px;display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #A67C37;padding-bottom:14px"><div style="display:flex;gap:14px;align-items:center"><img src="${CO.logo}" style="width:54px;height:54px;border-radius:50%"><div><div class="serif" style="font-size:22px;font-weight:700">निहारिका एंटरप्राइज़ेज़</div><div style="font-size:12px;color:#6F6B62">Niharika Enterprises</div></div></div><div style="text-align:right"><div class="serif" style="font-size:20px;font-weight:700">विस्तृत बिल / Detailed bill</div><div style="font-size:12px;color:#6F6B62">JID0421126</div></div></div>
      <table style="width:100%;border-collapse:collapse;font-size:13.5px;margin-top:16px;color:#22201C"><tr>${['कोड / Code', 'पुर्ज़ा / Item', 'मात्रा / Qty', 'दर / Cost', 'कुल / Total'].map((h, i) => `<th style="text-align:${i > 1 ? 'right' : 'left'};font-weight:600;color:#6F6B62;padding:10px 6px;border-bottom:1px solid #E4E0D6;font-size:12px">${h}</th>`).join('')}</tr>
        ${ir('SP014', 'मैकेनिकल सील', 'Mechanical seal', 1, '₹450', '₹450')}${ir('SP021', 'बेयरिंग 6205', 'Bearing 6205', 2, '₹180', '₹360')}${ir('-', 'अन्य (मिसमैच)', 'Mismatch: labour and visit', 1, '₹500', '₹500')}</table>
      <div style="margin-left:auto;width:290px;margin-top:16px;font-size:14px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between"><span>कुल / Total</span><span>₹1,310</span></div><div style="display:flex;justify-content:space-between"><span>छूट / Discount</span><span>− ₹110</span></div><div style="display:flex;justify-content:space-between;border-top:2px solid #22201C;padding-top:10px;font-size:20px;font-weight:700"><span class="serif">अंतिम बिल / Final bill</span><span class="serif">₹1,200</span></div></div>
      <div style="margin-top:auto;display:flex;justify-content:space-between;font-size:12px;color:#6F6B62;border-top:1px solid #E4E0D6;padding-top:12px"><span>धन्यवाद / Thank you</span><span>Powered by TGB MPM</span></div></div></div>
    <div style="width:340px;border-left:1px solid var(--line);background:var(--bg);padding:26px 28px;display:flex;flex-direction:column;gap:14px;flex:none"><div class="serif" style="font-size:22px;font-weight:700">बिल / Bill</div>${pill('warn', 'मसौदा / Draft')}
      <div class="card" style="border-radius:16px;padding:6px 16px">${kv([['पंक्तियाँ / Lines', 'पुर्ज़े सूची से अपने आप / from the final parts list'], ['छूट / Discount', 'संख्या डालें / type a number'], ['मिसमैच / Mismatch', 'हाथ से पंक्ति जोड़ें / add a line by hand']])}</div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('बिल फ़ाइनल और PDF', 'Finalize bill')}${btnO('बिल सेव करें', 'Update bill')}</div></div></div>`);

  // ---------- web screens for the steps that differ per cycle (ids 35-41). Engineers fill their forms on the phone. ----------
  const overlay = (inner, justify = 'center') => `<div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;align-items:center;justify-content:${justify}">${inner}</div>`;

  // 35 manager alert (engineer ticked Needed)
  shell('35-jb-alert', 'Manager alert: workshop repair needed', ROLE, 0, `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${dimJobs}
    <div style="position:absolute;top:10px;right:28px;width:460px;background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:0 14px 40px rgba(0,0,0,.25);padding:18px 20px;display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;justify-content:space-between"><b class="serif" style="font-size:20px">सूचनाएँ / Notifications</b><span style="color:var(--muted)">${I('x', 20)}</span></div>
      <div style="border-left:4px solid var(--accent);padding:10px 12px;background:var(--var);border-radius:10px"><div style="display:flex;justify-content:space-between"><b>वर्कशॉप मरम्मत ज़रूरी</b><span style="font-size:12px;color:var(--muted)">27 Nov · 11:40</span></div><div style="font-size:13px;margin-top:2px"><span class="link">JID0421126</span> · शर्मा एग्रो फ़ार्म</div><div style="font-size:13.5px;margin-top:4px">अमित कुमार: मोटर जली, साइट पर ठीक नहीं हो सकता।</div><div style="font-size:12px;color:var(--muted)">Workshop Repair: Needed · motor burnt</div></div>
      <div style="padding:10px 12px;border:1px solid var(--line);border-radius:10px"><div style="display:flex;justify-content:space-between"><b>दूसरा इंजीनियर चाहिए</b><span style="font-size:12px;color:var(--muted)">26 Nov · 16:05</span></div><div style="font-size:13px;margin-top:2px"><span class="link">JID0391126</span> · मीना वर्मा</div></div>
      <div style="display:flex;gap:10px"><div style="flex:1">${btnP('काम खोलें', 'Open job')}</div><div style="flex:1">${btnO('एडिट', 'Edit job')}</div></div>
      <div class="note2">v1 में यह केवल लॉग होता है / v1 only logs this, v2 sends it</div></div></div>`);

  // 36 new job, walk-in workshop (cycle 2)
  shell('36-jb-create-ws', 'New job, walk-in workshop (cycle 2)', ROLE, 0, `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${dimJobs}
    ${overlay(`<div class="card" style="width:1000px;padding:26px 32px;border-radius:24px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h2 class="serif" style="font-size:26px;font-weight:700">पंप वर्कशॉप में लाया गया</h2><div style="color:var(--muted);margin-top:2px">New job · Cycle 2 · customer brings the pump</div></div><span style="color:var(--muted)">${I('x', 22)}</span></div>
      <div class="wgrid">${wf('ग्राहक का नाम', 'Customer name', 'गुप्ता वाटर सप्लाई', 'user')}${wf('संपर्क नंबर', 'Contract no.', '98765 43210', 'phone')}</div>
      <div class="wgrid"><div>${wcap('ग्राहक प्रकार', 'Customer type')}${wseg(['Regular', 'VIP'], 1)}</div><div>${wcap('शिकायत का प्रकार', 'Complaint type')}${wseg(['Field', 'Workshop'], 1)}</div></div>
      <div>${wcap('शिकायत का तरीका', 'Complaint method')}${wseg(['Online', 'By Mobile Call', 'Walk-in', 'Other'], 2)}</div>
      <div class="wgrid">${wf('मेक', 'Make', 'Crompton', 'box')}${wf('सीरियल नंबर', 'SL No', 'CR-2H-77310', 'camera')}</div>
      <div class="wgrid">${wf('खरीद तारीख', 'Purchase date', '04-06-2024', 'cal')}<div>${wcap('वारंटी', 'Warranty status')}${wseg(['In Warranty', 'Out of Warranty'], 1)}</div></div>
      <div>${wcap('पंप की समस्या', 'Problem or issue in pump')}<div style="display:flex;gap:22px;flex-wrap:wrap;margin-top:6px">${pchk('Turning on', 0)}${pchk('Water not pumping', 0)}${pchk('Low pressure', 1)}${pchk('High pressure', 0)}${pchk('Auto turn off', 0)}${pchk('Start takes time', 0)}</div></div>
      <div class="wgrid">${wf('समस्या का विवरण', 'Issue description', 'दबाव कम है, आवाज़ आती है।', 'mic', 56)}${wf('इंजीनियर', 'Assigned to · list of Engineer (Workshop)', 'राहुल वर्मा', 'user')}</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px">${[['Pump (Initial)', 1], ['Pump (Close-up)', 1], ['Meter Reading', 0], ['Bill Copy', 1], ['Extra Equipment', 0], ['Other', 0]].map(x => ph(0, x[0], x[1])).join('')}</div>
      <div style="display:flex;gap:12px"><div style="flex:1">${btnO('रद्द करें', 'Cancel')}</div><div style="flex:2">${btnP('काम बनाएँ', 'Create job')}</div></div></div>`)}</div>`);

  // 37 the two status dialogs
  shell('37-jb-dialogs', 'Update Status and End / Reopen dialogs', ROLE, 0, `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${dimJobs}
    ${overlay(`<div style="display:flex;gap:28px;align-items:flex-start">
      <div class="card" style="width:380px;padding:24px 26px;border-radius:24px"><h2 class="serif" style="font-size:22px;font-weight:700">Update Status</h2><div style="color:var(--muted);font-size:13px;margin:2px 0 8px">JID0421126 · Manager, Admin, Owner</div><div style="padding:14px 4px;border-bottom:1px solid var(--line)"><b>लंबित</b> <span style="color:var(--muted)">/ Pending</span></div><div style="padding:14px 4px"><b>पूरा</b> <span style="color:var(--muted)">/ Completed</span></div><div class="note2" style="margin-top:8px">केवल स्थिति बदलती है, इंजीनियर नहीं / Changes the status only, not the engineer</div></div>
      <div class="card" style="width:380px;padding:24px 26px;border-radius:24px"><h2 class="serif" style="font-size:22px;font-weight:700">Choose Action</h2><div style="color:var(--muted);font-size:14px;margin:8px 0 18px">Do you want to End this job or Reopen it?</div><div style="display:flex;justify-content:flex-end;gap:22px;font-weight:700;color:var(--accent)"><span>Reopen</span><span>End</span></div><div class="note2" style="margin-top:14px">End: स्थिति Ended / status Ended. Reopen: काम एडिट खुलता है, स्थिति वही / opens Edit job, status unchanged</div></div></div>`)}</div>`);

  // 38 send the overhauled pump back to the field (cycle 3)
  shell('38-jb-edit-back', 'Edit job: back to site (cycle 3)', ROLE, 0, `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${dimJobs}
    ${overlay(`<div style="width:520px;height:100%;background:var(--bg);border-left:1px solid var(--line);padding:28px 30px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h2 class="serif" style="font-size:26px;font-weight:700">वापस साइट पर भेजें</h2><div style="color:var(--muted);margin-top:2px">Edit job · JID0421126 · pump overhauled and tested</div></div><span style="color:var(--muted)">${I('x', 22)}</span></div>
      <div>${wcap('शिकायत का प्रकार', 'Complaint type · back to Field')}${wseg(['Field', 'Workshop'], 0)}</div>
      ${wf('इंजीनियर', 'Assigned to · Engineer (Field)', 'अमित कुमार', 'user')}
      <div class="card" style="border-radius:14px;padding:12px 16px"><div style="font-size:12px;color:var(--muted)">अंतिम वर्कशॉप अपडेट / Last workshop update</div><b>राहुल वर्मा · 29-11-2026</b><div style="font-size:13px;color:var(--muted)">ओवरहॉल, टेस्ट ठीक · Pump Handover फ़ोटो</div></div>
      <div class="note2">इसके बाद Update Repair Status से Pending चुनें / Then choose Pending in Update Repair Status</div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('काम अपडेट करें', 'Update job')}${btnO('रद्द करें', 'Cancel')}</div></div>`, 'flex-end')}</div>`);

  // 39 an engineer update as the manager reads it (Workshop update, nine photos)
  shell('39-jb-eng-update', 'Engineer update as read by the manager', ROLE, 0, `<div style="display:flex;flex-direction:column;flex:1;min-height:0;padding:24px 32px;gap:16px">
    <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:16px;align-items:center">${av('श', 56)}<div><div class="link">JID0421126</div><div class="serif" style="font-size:26px;font-weight:700">शर्मा एग्रो फ़ार्म</div><div style="color:var(--muted);font-size:14px">Kirloskar 5 HP · Workshop update by राहुल वर्मा · 29 Nov</div></div></div>${pill('neu', 'लंबित / Pending')}</div>
    <div style="display:flex;gap:8px">${chip('विवरण / Details')}${chip('इंजीनियर अपडेट / Updates', true)}${chip('पुर्ज़े / Parts')}${chip('बिल / Bill')}</div>
    <div style="display:flex;gap:20px;flex:1;min-height:0">
      <div class="card" style="width:420px;border-radius:16px;padding:6px 18px;flex:none">${kv([['वारंटी अपडेट / Warranty', 'Out of Warranty'], ['समस्या / Problems', 'Low pressure'], ['टिप्पणी / Comments', 'ओवरहॉल किया, बेयरिंग और सील बदली, टेस्ट ठीक।'], ['अगले दिन मरम्मत / Next-Day Repair', 'Not-Needed'], ['दूसरा इंजीनियर / Another engineer', 'Not-Needed'], ['लगे पुर्ज़े / Spare parts used', 'बेयरिंग 6205, मैकेनिकल सील']])}</div>
      <div class="card" style="flex:1;border-radius:16px;padding:20px"><div style="font-size:12px;color:var(--muted);margin-bottom:10px">फ़ोटो / Photos · 9</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${['Pump Received', 'Accessories with Pump', 'Faulty Part #1', 'Faulty Part #2', 'Spare Part Used #1', 'Spare Part Used #2', 'Spare Part Used #3', 'Other / Optional', 'Pump Handover'].map(x => ph(0, x, 1)).join('')}</div></div></div></div>`);

  // 40 final parts list (manager) with price and stock links
  const pr = (c, n, e, q, s) => [c, `<b>${n}</b><div style="font-size:12px;color:var(--muted)">${e}</div>`, `<div style="text-align:right">${q}</div>`, `<div style="text-align:right">${s}</div>`];
  shell('40-jb-parts', 'Final parts list for the job', ROLE, 1, `<div style="display:flex;flex:1;min-height:0">${main(`<div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('काम के पुर्ज़े', 'Final parts list · JID0421126')}<div style="display:flex;gap:10px;width:440px"><div style="flex:1">${btnO('कीमत सूची', 'Price list')}</div><div style="flex:1">${btnO('स्टॉक', 'Stock')}</div></div></div>
    ${tbl(['कोड / Code', 'पुर्ज़ा / Item', 'मात्रा / Qty', 'स्टॉक / On hand'], [pr('SP014', 'मैकेनिकल सील', 'Mechanical seal', 1, 8), pr('SP021', 'बेयरिंग 6205', 'Bearing 6205', 2, 12)])}
    <div class="note2">सेव पर स्टॉक शून्य से नीचे जाए तो मना होता है / A save that would take stock below zero is refused</div>
    <div style="display:flex;gap:12px;width:520px"><div style="flex:1">${btnP('सेव करें', 'Save')}</div><div style="flex:1">${btnO('जोड़ें / हटाएँ', 'Add / Remove')}</div></div>`)}
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">इंजीनियर के अनुसार / As used</div>${kv([['अमित कुमार (Field)', 'SP014 × 1, SP021 × 1'], ['राहुल वर्मा (Workshop)', 'SP021 × 1']])}<div class="note2">अंतिम सूची मैनेजर बनाता है और बिल इसी से बनता है / The manager sets the final list and the bill is built from it</div>`)}</div>`);

  // 41 completed jobs waiting for the bill
  const CH = ['काम / Job', 'ग्राहक / Customer', 'पूरा किया / Completed by', 'तारीख / Date', 'वारंटी / Warranty', ''];
  const crow = (t, by, d) => [`<b>${t[0]}</b><div style="font-size:12px;color:var(--muted)">${t[3]}</div>`, sub2(t[1], t[2]), by, d, pill(WR[t[7]][0], t[7] === 'in' ? 'वारंटी में' : 'बाहर'), `<span class="link" style="font-weight:600">बिल / Bill ›</span>`];
  shell('41-jb-completed', 'Completed jobs, ready for the bill', ROLE, 2, `<div style="display:flex;flex:1;min-height:0">${main(`${h1('पूरे हुए काम', 'Completed jobs · engineer pressed Complete, the manager bills and ends')}
    <div style="display:flex;gap:14px">${stat(3, 'बिल बाकी', 'To bill', 'warn')}${stat(2, 'बिल बना', 'Billed', 'ink')}${stat(41, 'बंद', 'Ended', 'ok')}</div>
    ${tbl(CH, [crow(JW[0], 'Engineer (Field): अमित कुमार', '30 Nov'), crow(JW[2], 'Engineer (Field): सुनील यादव', '28 Nov'), crow(JW[3], 'Engineer (Workshop): राहुल वर्मा', '27 Nov')], 0)}`)}
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">अगला कदम / Next step</div><div class="card" style="border-radius:16px;padding:16px">${tlw([['ok', 'इंजीनियर: Complete / Engineer pressed Complete', 'स्थिति Completed, इंजीनियर हटा / status Completed, engineer cleared'], ['warn', 'मैनेजर: पुर्ज़े और बिल / Final parts and bill', 'Detailed bill, Finalize, PDF'], ['', 'मैनेजर: End / Manager ends the job', 'स्थिति Ended / status Ended']])}</div>`)}</div>`);

  // ---------- stock cycle on web (ids 42-46): Price list -> Order -> Receive -> Stock -> Used on a job ----------
  const SKW = [['SP001', 'कंट्रोलर', 'Controller', 6, '₹2,400'], ['SP002', 'मोटर 1 HP', 'Motor 1 HP', 3, '₹3,800'], ['SP014', 'मैकेनिकल सील', 'Mechanical seal', 8, '₹450'], ['SP021', 'बेयरिंग 6205', 'Bearing 6205', 12, '₹180'], ['SP030', 'इम्पेलर', 'Impeller', 4, '₹650']];
  const stSteps = (n) => `<div style="display:flex;gap:6px">${['कीमत / Price list', 'ऑर्डर / Order', 'प्राप्त / Receive', 'स्टॉक / Stock', 'काम में / Used on a job'].map((t, i) => `<span style="padding:7px 14px;border-radius:20px;font-size:13px;font-weight:600;${i === n ? 'background:var(--ink);color:var(--onink)' : 'background:var(--var);color:var(--muted)'}">${i + 1}. ${t}</span>`).join('')}</div>`;
  const wOcard = (id, by, on, items, st, on1) => `<div class="card" style="border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between;align-items:center"><b>Order ID: ${id}</b>${pill(st === 'Pending' ? 'warn' : 'ok', st)}</div><div style="font-size:12.5px;color:var(--muted)">Ordered By: ${by} · ${on}</div><div style="font-size:13.5px">${items}</div><div style="display:flex;gap:8px"><span style="flex:1;text-align:center;padding:11px 4px;border-radius:12px;background:var(--ink);color:var(--onink);font-weight:700;font-size:13.5px">Arrived</span><span style="flex:1;text-align:center;padding:11px 4px;border-radius:12px;border:1.5px solid var(--ink);font-weight:700;font-size:13.5px">Partial</span><span style="flex:1;text-align:center;padding:11px 4px;border-radius:12px;border:1.5px solid var(--ink);font-weight:700;font-size:13.5px">Not Arrived</span></div></div>`;
  const W1 = wOcard('SPODR.261126.1015', 'Manager: अंशु गुप्ता', '26/11/2026 10:15 AM', 'SP014 - Mechanical seal (x10), SP021 - Bearing 6205 (x20)', 'Pending');
  const W2 = wOcard('SPODR.241126.1620', 'Admin: अंशु गुप्ता', '24/11/2026 04:20 PM', 'SP030 - Impeller (x6)', 'Partially Arrived');

  shell('42-st-stock', 'Stock on hand with pending orders', ROLE, 1, `<div style="display:flex;flex:1;min-height:0">${main(`<div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('स्टॉक', 'Spare parts stock')}<div style="display:flex;gap:10px;width:760px"><div style="flex:1">${btnP('पुर्ज़े ऑर्डर', 'Parts Order')}</div><div style="flex:1">${btnO('कीमत सूची', 'Price List')}</div><div style="flex:1">${btnO('जोड़ें / हटाएँ', 'Add / Remove')}</div></div></div>${stSteps(3)}
    ${tbl(['कोड / Item code', 'पुर्ज़ा / Item', 'मात्रा / Quantity'], SKW.map(r => [r[0], sub2(r[1], r[2]), `<b class="serif" style="font-size:18px">${r[3]}</b>`]), 2)}
    <div class="note2">Add / Remove खोलने पर मात्रा बदली जा सकती है, पंक्ति दबाकर रखने पर हटती है / Add / Remove makes quantities editable, long-press removes a row</div>`)}
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">बाकी ऑर्डर / Orders not completed</div>${W1}${W2}`)}</div>`);

  shell('43-st-price', 'Price list', ROLE, 1, `<div style="display:flex;flex:1;min-height:0">${main(`<div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('कीमत सूची', 'Spare parts price list')}<div style="display:flex;gap:10px;width:520px"><div style="flex:1">${btnP('कीमत अपडेट', 'Update Price')}</div><div style="flex:1">${btnO('नया पुर्ज़ा', 'Add New Spare Part')}</div></div></div>${stSteps(0)}
    ${tbl(['कोड / Code', 'पुर्ज़ा / Item', 'कीमत / Price'], SKW.map((r, i) => [r[0], sub2(r[1], r[2]), i === 2 ? `<span style="display:inline-block;padding:6px 14px;border-radius:10px;border:1.5px solid var(--accent);font-weight:700">${r[4]}</span>` : `<b>${r[4]}</b>`]), 2)}
    <div style="display:flex;gap:10px;width:780px"><div style="flex:1">${btnO('स्टॉक', 'Stock')}</div><div style="flex:1">${btnO('ऑर्डर', 'Order')}</div><div style="flex:1">${btnO('कीमत इतिहास', 'Price History')}</div></div>`)}
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">नया पुर्ज़ा / New spare part</div>${wf('कोड', 'Item code', 'SP041', 'box')}${wf('पुर्ज़ा', 'Item name', 'वॉटर सील 20 mm', 'doc')}${wf('कीमत', 'Price', '₹ 120', 'rupee')}<div class="note2">हर सेव पर कीमत इतिहास में पंक्ति जुड़ती है: कौन और कब / Every save adds a price history line: who and when</div><div style="margin-top:auto">${btnP('सेव करें', 'Save')}</div>`)}</div>`);

  shell('44-st-order', 'Order parts', ROLE, 1, `<div style="display:flex;flex:1;min-height:0">${main(`<div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('पुर्ज़े ऑर्डर', 'Create an order from the price list')}<div style="display:flex;gap:10px;width:700px"><div style="flex:1">${btnO('स्टॉक', 'Stock')}</div><div style="flex:1">${btnO('कीमत सूची', 'Price List')}</div><div style="flex:1">${btnO('इतिहास', 'Order History')}</div></div></div>${stSteps(1)}
    ${tbl(['पुर्ज़ा / Item', 'कीमत / Price', 'मात्रा / Quantity'], [[sub2('SP014 · मैकेनिकल सील', 'Mechanical seal'), '₹450', '<b>10</b>'], [sub2('SP021 · बेयरिंग 6205', 'Bearing 6205'), '₹180', '<b>20</b>'], [`<span class="link" style="font-weight:600">+ पंक्ति जोड़ें / Add row</span>`, '', '']])}
    <div style="width:420px">${btnP('ऑर्डर बनाएँ', 'Create Order')}</div>`)}
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">ऑर्डर कैसे बनता है / How it is made</div><div class="card" style="border-radius:16px;padding:16px">${tlw([['ok', 'पुर्ज़े और मात्रा चुनें / Pick parts and quantities', 'कीमत सूची से / from the price list'], ['ok', 'ऑर्डर नंबर अपने आप / Order id is automatic', 'SPODR + तारीख + समय / date + time'], ['warn', 'स्थिति Pending / Status starts Pending', 'अगला कदम: माल आने पर Arrived, Partial या Not Arrived']])}</div>`)}</div>`);

  shell('45-st-receive', 'Receive an order with the partial dialog', ROLE, 1, `<div style="position:relative;flex:1;min-height:0;overflow:hidden"><div style="padding:24px 32px;opacity:.45;display:flex;flex-direction:column;gap:16px;height:100%">${h1('माल प्राप्त करें', 'Orders waiting to arrive')}${stSteps(2)}${W1}${W2}</div>
    ${overlay(`<div class="card" style="width:560px;padding:28px 32px;border-radius:24px;display:flex;flex-direction:column;gap:14px"><h2 class="serif" style="font-size:24px;font-weight:700">Partial Arrival Confirmation</h2>${wf('SP014 - Mechanical seal', 'Received qty · ordered 10', '6', 'box')}${wf('SP021 - Bearing 6205', 'Received qty · ordered 20', '20', 'box')}<div class="note2">केवल लिखी मात्रा स्टॉक में जुड़ती है, बाकी ऑर्डर पर रहती है / Only the typed quantity is added to stock, the rest stays on the order</div><div style="display:flex;gap:12px"><div style="flex:1">${btnO('रद्द करें', 'Cancel')}</div><div style="flex:1">${btnP('पुष्टि', 'Confirm')}</div></div></div>`)}</div>`);

  shell('46-st-history', 'Order history and price history', ROLE, 1, `<div style="display:flex;flex:1;min-height:0">${main(`${h1('ऑर्डर इतिहास', 'Spare Parts Order History')}
    ${tbl(['Order ID', 'Item', 'Qty', 'Status', 'Ordered On', 'Confirmed On'], [['SPODR.261126.1015', 'SP014 Mechanical seal', 10, pill('ok', 'Completed'), '26/11 10:15', '27/11 09:40'], ['SPODR.261126.1015', 'SP021 Bearing 6205', 20, pill('ok', 'Completed'), '26/11 10:15', '27/11 09:40'], ['SPODR.241126.1620', 'SP030 Impeller', 6, pill('warn', 'Partially Arrived'), '24/11 16:20', '25/11 11:05'], ['SPODR.201126.0930', 'SP002 Motor 1 HP', 2, pill('err', 'Not Arrived'), '20/11 09:30', '-']])}
    <div class="note2">v1 में यह स्क्रीन खाली रहती है (fault E.15) / In v1 both history screens stay empty (fault E.15). v2 shows every line.</div>`)}
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">कीमत इतिहास / Price Update History</div>${tbl(['Code', 'Price', 'By · On'], [['SP014', '₹450', 'अंशु गुप्ता · 25/11'], ['SP021', '₹180', 'अंशु गुप्ता · 25/11'], ['SP030', '₹650', 'अंशु गुप्ता · 20/11'], ['SP014', '₹420', 'अंशु गुप्ता · 02/10']])}`)}</div>`);

  // ---------- analytics on web (ids 50-55): dashboard, statistics, reports. Sample numbers. ----------
  const NAVA = [['clip', 'काम', 'Jobs'], ['box', 'स्टॉक', 'Stock'], ['doc', 'बिल', 'Bills'], ['bar', 'आँकड़े', 'Statistics'], ['archive', 'रिपोर्ट', 'Reports']];
  const shellA = (id, title, nav, inner) => W.push({ id, title, html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">निहारिका एंटरप्राइज़ेज़ <span style="font-weight:500;color:var(--muted)">/ ${CO.name}</span></span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="pillst" style="background:var(--var);color:var(--ink)">${ROLE}</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>
    <div style="height:50px;display:flex;align-items:center;gap:6px;padding:0 24px;border-bottom:1px solid var(--line);flex:none">${NAVA.map((n, i) => `<span style="display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:20px;font-size:14px;font-weight:600;${i === nav ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${I(n[0], 18)}${n[1]} <span style="font-weight:400;opacity:.8">/ ${n[2]}</span></span>`).join('')}</div>${inner}</div></body></html>` });
  const wb = (lab, v, max, col = 'var(--accent)', sub = '') => `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:4px"><span style="font-weight:600">${lab}${sub ? ` <span style="font-weight:400;color:var(--muted);font-size:12.5px">${sub}</span>` : ''}</span><b>${v}</b></div><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="width:${Math.round(v / max * 100)}%;height:100%;background:${col}"></div></div></div>`;
  const wstack = (parts) => { const tot = parts.reduce((a, x) => a + x[1], 0); return `<div style="display:flex;height:22px;border-radius:11px;overflow:hidden">${parts.map(x => `<div style="width:${x[1] / tot * 100}%;background:${x[2]}"></div>`).join('')}</div><div style="display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:13px">${parts.map(x => `<span style="display:flex;align-items:center;gap:6px"><i style="width:11px;height:11px;border-radius:3px;background:${x[2]};display:inline-block"></i>${x[0]} <b>${x[1]}</b></span>`).join('')}</div>`; };
  const pan = (hi, en, inner, fx = 1) => `<div class="card" style="flex:${fx};border-radius:16px;padding:18px 20px;min-width:0"><div style="margin-bottom:12px"><b class="serif" style="font-size:17px">${hi}</b> <span style="color:var(--muted);font-size:13px">/ ${en}</span></div>${inner}</div>`;
  const per = `<div style="display:flex;gap:8px">${chip('आज / Today')}${chip('सप्ताह / Week')}${chip('माह / Month', true)}${chip('साल / Year')}</div>`;
  const months = `<div style="display:flex;align-items:flex-end;gap:18px;height:190px">${[['Jun', 31, 28], ['Jul', 38, 35], ['Aug', 42, 40], ['Sep', 47, 44], ['Oct', 51, 49], ['Nov', 54, 45]].map(m => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px"><div style="display:flex;align-items:flex-end;gap:5px;height:160px"><div style="width:22px;height:${m[1] / 54 * 158}px;background:var(--ink);border-radius:5px 5px 0 0"></div><div style="width:22px;height:${m[2] / 54 * 158}px;background:var(--ok);border-radius:5px 5px 0 0"></div></div><span style="font-size:12.5px">${m[0]}</span></div>`).join('')}</div><div style="display:flex;gap:16px;margin-top:8px;font-size:13px"><span><i style="width:11px;height:11px;border-radius:3px;background:var(--ink);display:inline-block"></i> नए / Created</span><span><i style="width:11px;height:11px;border-radius:3px;background:var(--ok);display:inline-block"></i> पूरे / Completed</span></div>`;

  // 50 dashboard (Manager, Admin, Owner)
  shellA('50-an-dashboard', 'Dashboard with counts', 0, `<div style="flex:1;padding:24px 32px;display:flex;flex-direction:column;gap:16px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('डैशबोर्ड', 'Dashboard · each card opens the jobs list for that status')}<div style="width:240px">${btnP('नया काम', 'New job')}</div></div>
    <div style="display:flex;gap:14px">${stat(3, 'नया', 'New', 'warn')}${stat(6, 'लंबित', 'Pending', 'ink')}${stat(9, 'पूरा', 'Completed', 'ok')}${stat(36, 'बंद', 'Ended', 'ink')}</div>
    <div style="display:flex;gap:16px;flex:1;min-height:0">
      ${pan('ध्यान दें', 'Needs attention', `<div style="font-size:15px;line-height:1.9"><b style="color:var(--err);font-size:20px">3</b> काम 7 दिन से लंबित / jobs pending over 7 days<br><b style="color:var(--warn);font-size:20px">9</b> पूरे काम बिल के इंतज़ार में / completed jobs waiting for the bill<br><b style="font-size:20px">2</b> ऑर्डर माल के इंतज़ार में / orders waiting to arrive</div>`)}
      ${pan('नए और पूरे काम', 'Created and completed, 6 months', months, 1.6)}</div>
    <div class="note2">v1 में Manager को केवल Completed गिनती दिखती है / v1 shows a Manager only the Completed count</div></div>`);

  // 51 statistics: jobs
  shellA('51-an-stats-jobs', 'Statistics: jobs', 3, `<div style="flex:1;padding:24px 32px;display:flex;flex-direction:column;gap:16px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:center">${h1('आँकड़े', 'Statistics · jobs')}${per}</div>
    <div style="display:flex;gap:14px">${stat(54, 'कुल काम', 'Total', 'ink')}${stat(9, 'खुले', 'Open', 'warn')}${stat(45, 'पूरे', 'Done', 'ok')}${stat(16, 'वारंटी के बाहर', 'Out of warranty', 'err')}</div>
    <div style="display:flex;gap:16px">${pan('स्थिति', 'By status', wstack([['New', 3, 'var(--warn)'], ['Pending', 6, 'var(--ink)'], ['Completed', 9, 'var(--ok)'], ['Ended', 36, 'var(--muted)']]))}${pan('ग्राहक प्रकार', 'Customer type', wstack([['Regular', 47, 'var(--ink)'], ['VIP', 7, 'var(--accent)']]))}</div>
    <div style="display:flex;gap:16px;flex:1;min-height:0">
      ${pan('प्रकार और वारंटी', 'Type and warranty', `${wb('Field / फील्ड', 33, 54)}${wb('Workshop / वर्कशॉप', 21, 54, 'var(--ink)')}${wb('In Warranty', 38, 54, 'var(--ok)')}${wb('Out of Warranty', 16, 54, 'var(--err)')}`)}
      ${pan('शिकायत का तरीका', 'Complaint method', `${wb('By Mobile Call', 27, 27)}${wb('Walk-in', 15, 27, 'var(--ink)')}${wb('Online', 9, 27, 'var(--ok)')}${wb('Other', 3, 27, 'var(--muted)')}`)}
      ${pan('पंप की समस्याएँ', 'Problems ticked', `${wb('Water not pumping', 19, 19)}${wb('Low pressure', 14, 19)}${wb('Turning on', 12, 19)}${wb('Auto turn off', 8, 19)}${wb('Start takes time', 6, 19)}${wb('High pressure', 5, 19)}`)}</div></div>`);

  // 52 statistics: engineers and trend
  shellA('52-an-stats-eng', 'Statistics: engineers and trend', 3, `<div style="flex:1;padding:24px 32px;display:flex;flex-direction:column;gap:16px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:center">${h1('इंजीनियर और रुझान', 'Statistics · engineers and trend')}${per}</div>
    <div style="display:flex;gap:16px;flex:1;min-height:0">
      <div style="flex:1.2;display:flex;flex-direction:column;gap:16px">${tbl(['इंजीनियर / Engineer', 'प्रकार / Type', 'पूरे / Completed', 'खुले अभी / Open now', 'खर्च / Expense'], [['अमित कुमार', 'Field', '<b>14</b>', 3, '₹4,200'], ['राहुल वर्मा', 'Workshop', '<b>12</b>', 2, '-'], ['सुनील यादव', 'Field', '<b>9</b>', 1, '₹2,650'], ['मोहित शर्मा', 'Field', '<b>7</b>', 4, '₹1,800']])}
        <div class="note2">v1 में Complete पर इंजीनियर का नाम काम से हट जाता है, इसलिए पूरे काम completedBy से गिने जाते हैं। खर्च केवल Field इंजीनियर भरता है और टेक्स्ट में रहता है / v1 clears the engineer on Complete, so completed jobs are counted from completedBy. Expense is filled by Field engineers only and stored as text.</div></div>
      ${pan('नए और पूरे काम', 'Created and completed', months, 1.1)}</div>
    <div style="display:flex;gap:14px">${stat('3.4', 'दिन में पूरा', 'Days to complete (needs completedAt)', 'ink')}${stat('₹3,400', 'प्रति काम बिल', 'Billed per job (needs saved bill)', 'ok')}</div></div>`);

  // 53 statistics: parts and orders
  shellA('53-an-stats-parts', 'Statistics: parts and orders', 3, `<div style="flex:1;padding:24px 32px;display:flex;flex-direction:column;gap:16px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:center">${h1('पुर्ज़े और ऑर्डर', 'Statistics · parts used, stock and orders')}${per}</div>
    <div style="display:flex;gap:14px">${stat(64, 'पुर्ज़े लगे', 'Parts used', 'ink')}${stat(2, 'कम स्टॉक', 'Low stock', 'warn')}${stat(2, 'खुले ऑर्डर', 'Open orders', 'ok')}</div>
    <div style="display:flex;gap:16px;flex:1;min-height:0">
      ${pan('सबसे ज़्यादा लगे', 'Most used on jobs', `${wb('SP021 बेयरिंग 6205', 28, 28)}${wb('SP014 मैकेनिकल सील', 19, 28)}${wb('SP030 इम्पेलर', 11, 28)}${wb('SP001 कंट्रोलर', 6, 28)}`)}
      <div style="flex:1;display:flex;flex-direction:column;gap:16px">${pan('कम स्टॉक', 'Low stock', tbl(['कोड / Code', 'पुर्ज़ा / Item', 'मात्रा / Qty'], [['SP002', 'मोटर 1 HP', '<b style="color:var(--err)">3</b>'], ['SP030', 'इम्पेलर', '<b style="color:var(--warn)">4</b>']]))}${pan('ऑर्डर', 'Orders by status', wstack([['Completed', 18, 'var(--ok)'], ['Pending', 2, 'var(--warn)'], ['Partially', 1, 'var(--accent)'], ['Not Arrived', 1, 'var(--err)']]))}</div></div></div>`);

  // 54 reports builder
  shellA('54-an-reports', 'Reports builder', 4, `<div style="display:flex;flex:1;min-height:0">
    <div style="width:460px;border-right:1px solid var(--line);padding:24px 28px;display:flex;flex-direction:column;gap:14px;flex:none">${h1('रिपोर्ट', 'Generate report')}
      ${['काम की रिपोर्ट / Jobs report', 'इंजीनियर रिपोर्ट / Engineer work', 'पुर्ज़े और स्टॉक / Parts used, stock and orders', 'बिल सारांश / Billing summary'].map((t, i) => `<div class="card" style="border-radius:14px;padding:12px 16px;display:flex;align-items:center;gap:12px;${i === 0 ? 'border:2px solid var(--accent)' : ''}"><div class="radio${i === 0 ? ' on' : ''}"></div><b>${t}</b></div>`).join('')}
      ${wf('अवधि', 'Period', '1 Nov 2026 से 30 Nov 2026', 'cal')}<div>${wcap('प्रकार', 'Complaint type')}${wseg(['All', 'Field', 'Workshop'], 0)}</div><div>${wcap('फ़ॉर्मेट', 'Export')}${wseg(['PDF', 'CSV'], 0)}</div>
      <div style="margin-top:auto">${btnP('रिपोर्ट बनाएँ', 'Generate report')}</div></div>
    <div style="flex:1;padding:24px 32px;display:flex;flex-direction:column;gap:14px;min-width:0"><div style="color:var(--muted)">पूर्वावलोकन / Preview · 54 काम / jobs</div>${tbl(['काम / Job', 'ग्राहक / Customer', 'प्रकार / Type', 'स्थिति / Status', 'वारंटी / Warranty'], [['JID0541126', 'शर्मा एग्रो फ़ार्म', 'Field', pill('neu', 'Pending'), pill('ok', 'वारंटी में')], ['JID0531126', 'गुप्ता वाटर सप्लाई', 'Workshop', pill('ok', 'Completed'), pill('err', 'बाहर')], ['JID0521126', 'कपूर होटल', 'Field', pill('neu', 'Ended'), pill('ok', 'वारंटी में')], ['JID0511126', 'मीना वर्मा', 'Workshop', pill('neu', 'Ended'), pill('err', 'बाहर')]])}
      <div class="note2">CSV में हर काम एक पंक्ति है; PDF कंपनी के लेटरहेड पर बनता है / CSV has one row per job; the PDF is built on the company letterhead</div>
      <div style="margin-top:auto"><b>हाल की रिपोर्ट / Recent</b><div class="card" style="border-radius:14px;padding:12px 16px;margin-top:8px;display:flex;justify-content:space-between"><span>Jobs_Report_Oct_2026.pdf</span><span class="link">${I('download', 18)}</span></div></div></div></div>`);

  // 55 generated PDF
  shellA('55-an-report-pdf', 'Report PDF on the letterhead', 4, `<div style="display:flex;flex:1;min-height:0;background:var(--var)"><div style="flex:1;display:flex;justify-content:center;padding:26px 0 20px"><div style="width:720px;height:100%;background:#FFFEFB;color:#22201C;border-radius:6px;box-shadow:0 10px 36px rgba(0,0,0,.18);padding:34px 42px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #A67C37;padding-bottom:14px"><div style="display:flex;gap:14px;align-items:center"><img src="${CO.logo}" style="width:54px;height:54px;border-radius:50%"><div><div class="serif" style="font-size:22px;font-weight:700">निहारिका एंटरप्राइज़ेज़</div><div style="font-size:12px;color:#6F6B62">Niharika Enterprises</div></div></div><div style="text-align:right"><div class="serif" style="font-size:20px;font-weight:700">काम की रिपोर्ट / Jobs report</div><div style="font-size:12px;color:#6F6B62">1 Nov 2026 to 30 Nov 2026</div></div></div>
    <div style="display:flex;gap:12px;margin-top:16px">${[['54', 'कुल / Total'], ['9', 'खुले / Open'], ['45', 'पूरे / Done'], ['16', 'वारंटी के बाहर / Out']].map(x => `<div style="flex:1;border:1px solid #E4E0D6;border-radius:10px;padding:10px 12px"><div class="serif" style="font-size:22px;font-weight:700">${x[0]}</div><div style="font-size:11.5px;color:#6F6B62">${x[1]}</div></div>`).join('')}</div>
    <table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:18px;color:#22201C"><tr>${['काम / Job', 'ग्राहक / Customer', 'प्रकार', 'स्थिति'].map(h => `<th style="text-align:left;font-weight:600;color:#6F6B62;padding:8px 4px;border-bottom:1px solid #E4E0D6;font-size:12px">${h}</th>`).join('')}</tr>${[['JID0541126', 'शर्मा एग्रो फ़ार्म', 'Field', 'Pending'], ['JID0531126', 'गुप्ता वाटर सप्लाई', 'Workshop', 'Completed'], ['JID0521126', 'कपूर होटल', 'Field', 'Ended'], ['JID0511126', 'मीना वर्मा', 'Workshop', 'Ended'], ['JID0501126', 'अनिल यादव', 'Field', 'Ended']].map(r => `<tr>${r.map(c => `<td style="padding:9px 4px;border-bottom:1px solid #E4E0D6">${c}</td>`).join('')}</tr>`).join('')}</table>
    <div style="margin-top:auto;display:flex;justify-content:space-between;font-size:12px;color:#6F6B62;border-top:1px solid #E4E0D6;padding-top:12px"><span>पेज 1 / 2 · Page 1 of 2</span><span>Powered by TGB MPM</span></div></div></div>
    <div style="width:340px;border-left:1px solid var(--line);background:var(--bg);padding:26px 28px;display:flex;flex-direction:column;gap:14px;flex:none"><div class="serif" style="font-size:22px;font-weight:700">रिपोर्ट तैयार / Report ready</div>${pill('ok', 'PDF · 180 KB')}<div class="card" style="border-radius:16px;padding:6px 16px">${kv([['प्रकार / Type', 'Jobs report'], ['अवधि / Period', 'Nov 2026'], ['पंक्तियाँ / Rows', '54 काम / jobs']])}</div><div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('PDF साझा करें', 'Share')}${btnO('PDF डाउनलोड', 'Download PDF')}${btnO('CSV डाउनलोड', 'Download CSV')}</div></div></div>`);

  // ---------- Attendance module on web: the manager and admin pages of the Attendance app, in our Admin and Super Admin (ids 60-68) ----------
  const NAVB = [['bar', 'डैशबोर्ड', 'Dashboard'], ['users', 'कर्मचारी', 'Employees'], ['doc', 'रिपोर्ट', 'Reports'], ['settings', 'सेटिंग', 'Settings']];
  const shellB = (id, title, who, nav, inner) => W.push({ id, title, html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">निहारिका एंटरप्राइज़ेज़ <span style="font-weight:500;color:var(--muted)">/ उपस्थिति · Attendance</span></span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="pillst" style="background:var(--var);color:var(--ink)">${who}</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>
    <div style="height:50px;display:flex;align-items:center;gap:6px;padding:0 24px;border-bottom:1px solid var(--line);flex:none">${NAVB.map((n, i) => `<span style="display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:20px;font-size:14px;font-weight:600;${i === nav ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${I(n[0], 18)}${n[1]} <span style="font-weight:400;opacity:.8">/ ${n[2]}</span></span>`).join('')}</div>${inner}</div></body></html>` });
  const ADM = 'अंशु गुप्ता · Admin', SUP = 'Super Admin';
  const bw = (lab, v, max, col = 'var(--accent)') => `<div style="margin-bottom:11px"><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:4px"><span style="font-weight:600">${lab}</span><b>${v}</b></div><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="width:${Math.round(v / max * 100)}%;height:100%;background:${col}"></div></div></div>`;
  const pn = (hi, en, inner, fx = 1) => `<div class="card" style="flex:${fx};border-radius:16px;padding:18px 20px;min-width:0"><div style="margin-bottom:12px"><b class="serif" style="font-size:17px">${hi}</b> <span style="color:var(--muted);font-size:13px">/ ${en}</span></div>${inner}</div>`;
  const who = (n, role, extra) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)">${av(n[0], 34)}<div style="flex:1"><b>${n}</b><div style="font-size:12px;color:var(--muted)">${role}${extra ? ' · ' + extra : ''}</div></div></div>`;
  const abadge = (k) => k === 'in' ? pill('ok', 'उपस्थित / Present') : k === 'half' ? pill('warn', 'आधा दिन / Half day') : k === 'off' ? pill('neu', 'बंद / Switched off') : pill('err', 'अनुपस्थित / Absent');
  const wcal = () => { const col = { ok: 'color-mix(in srgb,var(--ok) 25%,transparent)', half: 'color-mix(in srgb,var(--warn) 30%,transparent)', err: 'color-mix(in srgb,var(--err) 25%,transparent)' }; let c = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div style="text-align:center;font-size:12px;color:var(--muted)">${d}</div>`).join('') + '<div></div>'.repeat(6); for (let d = 1; d <= 30; d++) { const dow = (d - 1 + 6) % 7; const k = d > 27 || dow === 6 ? '' : d === 11 ? 'err' : d === 19 ? 'half' : 'ok'; c += `<div style="padding:10px 4px;border-radius:10px;text-align:center;background:${k ? col[k] : 'transparent'};${d === 27 ? 'outline:2px solid var(--accent)' : ''}"><b style="font-size:14px;${k ? '' : 'color:var(--muted)'}">${d}</b>${k && k !== 'err' ? '<div style="font-size:10px;color:var(--muted)">09:05</div>' : ''}</div>`; } return `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">${c}</div>`; };
  const ldrop = (inner) => `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${inner}</div>`;

  // 60 dashboard (Admin and Super Admin)
  shellB('60-att-dashboard', 'Attendance dashboard', ADM, 0, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-end">${h1('डैशबोर्ड', 'Attendance dashboard · today 27 Nov 2026')}<div style="display:flex;gap:8px">${chip('7 दिन / Last 7 days')}${chip('30 दिन / Last 30 days')}${chip('इस माह / This month', true)}</div></div>
    <div style="display:flex;gap:12px">${stat(24, 'कुल कर्मचारी', 'Employees', 'ink')}${stat(17, 'आज उपस्थित', 'Present', 'ok')}${stat(2, 'आज आधा दिन', 'Half day', 'warn')}${stat(3, 'आज अनुपस्थित', 'Absent', 'err')}${stat(4, 'आज देर से', 'Late (after 09:45)', 'warn')}${stat('88%', 'सप्ताह दर', 'Week rate', 'ink')}${stat('91%', 'माह दर', 'Month rate', 'ok')}</div>
    <div style="display:flex;gap:14px;flex:1;min-height:0">
      ${pn('आज अनुपस्थित', 'Absent today', who('मोहित शर्मा', 'Engineer (Field)') + who('दीपक राठौर', 'Engineer (Workshop)') + who('नीता जोशी', 'Manager'))}
      ${pn('आज आधा दिन', 'Half day today', who('सुनील यादव', 'Engineer (Field)', '09:40 → 13:10') + who('रवि पाल', 'Engineer (Workshop)', '10:05 → 14:00'))}
      ${pn('उपस्थिति', 'Attendance by day', `<div style="display:flex;align-items:flex-end;gap:10px;height:150px">${[[17, 2, 3], [19, 1, 2], [18, 2, 2], [20, 1, 1], [16, 3, 3], [19, 2, 1], [17, 2, 3]].map(d => `<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%"><div style="height:${d[2] * 9}px;background:var(--err)"></div><div style="height:${d[1] * 9}px;background:var(--warn)"></div><div style="height:${d[0] * 5}px;background:var(--ok);border-radius:4px 4px 0 0"></div></div>`).join('')}</div><div style="display:flex;gap:14px;margin-top:8px;font-size:12.5px"><span><i style="width:10px;height:10px;border-radius:3px;background:var(--ok);display:inline-block"></i> Present</span><span><i style="width:10px;height:10px;border-radius:3px;background:var(--warn);display:inline-block"></i> Half</span><span><i style="width:10px;height:10px;border-radius:3px;background:var(--err);display:inline-block"></i> Absent</span></div>`, 1.4)}
      ${pn('अंदर और बाहर', 'Entries vs exits', `${bw('Entries', 120, 120)}${bw('Exits', 112, 120, 'var(--muted)')}<div style="margin-top:10px"><b style="font-size:13px">सबसे अच्छी उपस्थिति / Best attendance</b></div>${bw('अमित कुमार', 26, 26, 'var(--ok)')}${bw('राहुल वर्मा', 25, 26, 'var(--ok)')}`)}</div></div>`);

  // 61 employees table
  const ER = [['अ', 'अमित कुमार', 'EMP012', 'Engineer (Field)', '98111 22334', 'in', '09:05 – 18:20'], ['र', 'राहुल वर्मा', 'EMP007', 'Engineer (Workshop)', '98765 43210', 'in', '09:12 – --'], ['स', 'सुनील यादव', 'EMP015', 'Engineer (Field)', '97654 32109', 'half', '09:40 – 13:10'], ['म', 'मोहित शर्मा', 'EMP019', 'Engineer (Field)', '96543 21098', 'out', ''], ['प्र', 'प्रिया सिंह', 'EMP003', 'Manager', '95432 10987', 'in', '09:00 – --'], ['द', 'दीपक राठौर', 'EMP021', 'Engineer (Workshop)', '94321 09876', 'off', '']];
  const acts = `<span class="link" style="font-size:13px;font-weight:600">देखें / View</span> · <span class="link" style="font-size:13px;font-weight:600">आज चिह्नित / Mark today</span> · <span class="link" style="font-size:13px;font-weight:600">बंद / Switch off</span> · <span style="color:var(--err);font-size:13px;font-weight:600">हटाएँ / Delete</span>`;
  const erTable = () => tbl(['', 'नाम / Name', 'पद / Role', 'फ़ोन / Phone', 'स्थिति / Status', 'काम / Actions'], ER.map(e => [av(e[0], 34), `<b>${e[1]}</b><div style="font-size:12px;color:var(--muted)">${e[2]}</div>`, e[3], e[4], abadge(e[5]) + (e[6] ? `<div style="font-size:12px;color:var(--muted)">${e[6]}</div>` : ''), acts]), 0);
  shellB('61-att-employees', 'Attendance employees', ADM, 1, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('कर्मचारी', 'Employees · 24')}<div style="width:260px">${btnP('कर्मचारी जोड़ें', 'Add employee')}</div></div>
    <div style="display:flex;gap:10px;align-items:center">${srch('नाम, ID या फ़ोन / Search')}${chip('सभी पद / All roles', true)}${chip('बंद कर्मचारी दिखाएँ / Show switched off')}</div>${erTable()}</div>`);

  // 62 add employee modal
  shellB('62-att-employee-form', 'Add employee form', ADM, 1, ldrop(`<div style="padding:22px 32px;opacity:.45;display:flex;flex-direction:column;gap:14px;height:100%">${h1('कर्मचारी', 'Employees · 24')}${erTable()}</div>
    <div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;align-items:center;justify-content:center"><div class="card" style="width:780px;padding:26px 32px;border-radius:24px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between"><div><h2 class="serif" style="font-size:26px;font-weight:700">कर्मचारी जोड़ें</h2><div style="color:var(--muted);margin-top:2px">Add employee</div></div><span style="color:var(--muted)">${I('x', 22)}</span></div>
      <div class="wgrid">${wf('पूरा नाम', 'Full name', 'दीपक राठौर', 'user')}${wf('फ़ोन', 'Phone · 10 digits', '9876501234', 'phone')}</div>
      <div class="wgrid">${wf('आधार नंबर', 'Aadhaar · 12 digits', '•••• •••• 4821', 'id')}<div>${wcap('पद', 'Role / position')}${wseg(['Eng. Workshop', 'Eng. Field', 'Manager', 'Admin'], 1)}</div></div>
      ${wf('पता', 'Address', 'सेक्टर 62, नोएडा', 'pin')}
      <div class="wgrid"><div>${wcap('प्रोफ़ाइल फ़ोटो', 'Profile photo · face')}<div style="border:2px dashed var(--line);border-radius:14px;padding:16px;text-align:center;color:var(--muted)">${I('camera', 22)}<div>JPEG चुनें / Choose a JPEG</div></div></div><div>${wcap('पहचान पत्र फ़ोटो', 'ID photo')}<div style="border:2px dashed var(--line);border-radius:14px;padding:16px;text-align:center;color:var(--muted)">${I('camera', 22)}<div>JPEG चुनें / Choose a JPEG</div></div></div></div>
      <div class="note2">कर्मचारी ID और चेहरे का टेम्पलेट सर्वर बनाता है / The server makes the employee ID and the face template</div>
      <div style="display:flex;gap:12px"><div style="flex:1">${btnO('रद्द करें', 'Cancel')}</div><div style="flex:2">${btnP('सेव करें', 'Save')}</div></div></div></div>`));

  // 63 profile and calendar
  shellB('63-att-profile', 'Employee profile and calendar', ADM, 1, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div class="card" style="border-radius:16px;padding:16px 20px;display:flex;gap:18px;align-items:center">${av('अ', 72)}<div style="flex:1"><div class="serif" style="font-size:24px;font-weight:700">अमित कुमार</div><div style="color:var(--muted);font-size:14px;margin-top:4px">EMP012 · Engineer (Field) · 98111 22334 · सेक्टर 18, नोएडा</div><div style="font-size:14px;margin-top:4px">आधार / Aadhaar: •••• •••• 4821 <span class="link" style="font-weight:600">· देखें (ऑडिट में दर्ज) / Reveal (audited)</span> · जुड़े / Enrolled 12-03-2026</div></div><div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px">${chip('एडिट / Edit')}${chip('बंद करें / Switch off')}${chip('हटाएँ / Delete')}</div><div style="display:flex;gap:8px">${chip('CSV')}${chip('PDF')}</div></div></div>
    <div style="display:flex;gap:14px;flex:1;min-height:0">
      <div class="card" style="flex:2;border-radius:16px;padding:18px 22px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><span class="link" style="font-weight:600">← पिछला / Previous</span><b class="serif" style="font-size:20px">November 2026</b><span style="color:var(--muted)">अगला / Next →</span></div>${wcal()}<div style="display:flex;gap:16px;margin-top:12px;font-size:13px"><span><i style="width:11px;height:11px;border-radius:3px;background:var(--ok);display:inline-block"></i> उपस्थित / Present</span><span><i style="width:11px;height:11px;border-radius:3px;background:var(--warn);display:inline-block"></i> आधा दिन / Half day</span><span><i style="width:11px;height:11px;border-radius:3px;background:var(--err);display:inline-block"></i> अनुपस्थित / Absent</span></div></div>
      ${pn('दिन का ब्यौरा', 'Day details', `<div style="display:flex;justify-content:space-between"><b>2026-11-27</b>${pill('ok', 'Present')}</div><div style="margin:10px 0;font-size:14px">अंदर / In: 09:05<br>बाहर / Out: 18:20</div><div style="display:flex;gap:10px"><div style="flex:1">${btnP('दिन एडिट', 'Edit day')}</div><div style="flex:1">${btnO('दिन हटाएँ', 'Delete day')}</div></div>`)}</div></div>`);

  // 64 reports and export
  shellB('64-att-reports', 'Reports and export', ADM, 2, `<div style="display:flex;flex:1;min-height:0">
    <div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-width:0">${h1('रिपोर्ट और एक्सपोर्ट', 'Reports and export')}
      ${pn('उपस्थिति एक्सपोर्ट', 'Export attendance', `<div class="wgrid">${wf('से', 'From', '2026-11-01', 'cal')}${wf('तक', 'To', '2026-11-27', 'cal')}</div><div style="display:flex;gap:8px;margin:10px 0">${chip('इस सप्ताह / This week')}${chip('इस माह / This month', true)}${chip('पिछला माह / Last month')}${chip('30 दिन / Last 30')}</div><div style="margin-bottom:6px"><b style="font-size:13.5px">कर्मचारी / Employees</b> <span style="color:var(--muted);font-size:12.5px">· कोई नहीं चुना = सब / nobody selected = everyone</span></div><div style="display:flex;gap:8px;flex-wrap:wrap">${chip('अमित कुमार', true)}${chip('राहुल वर्मा', true)}${chip('सुनील यादव')}${chip('मोहित शर्मा')}${chip('प्रिया सिंह')}</div><div style="display:flex;gap:22px;margin:12px 0">${pchk('रोज़ की पंक्ति / One row per day', 1)}${pchk('हर कर्मचारी की एक पंक्ति / One line per employee', 0)}</div><div style="display:flex;gap:10px;width:440px"><div style="flex:1">${btnP('CSV डाउनलोड', 'Download CSV')}</div><div style="flex:1">${btnP('PDF डाउनलोड', 'Download PDF')}</div></div>`)}</div>
    <div style="flex:1.1;padding:22px 32px 22px 0;display:flex;flex-direction:column;gap:14px;min-width:0"><div style="height:62px"></div>${pn('मासिक सारांश', 'Monthly summary · November 2026', tbl(['नाम / Name', 'दिन / Days', 'उपस्थित / Present', 'आधा / Half', 'अनुपस्थित / Absent', 'घंटे / Hours'], [['अमित कुमार', 26, 24, 1, 1, '212'], ['राहुल वर्मा', 26, 23, 2, 1, '205'], ['सुनील यादव', 26, 20, 3, 3, '171'], ['मोहित शर्मा', 26, 19, 2, 5, '160']]))}<div style="width:240px">${btnO('सारांश CSV', 'Download summary CSV')}</div></div></div>`);

  // 65 settings as the Admin sees it: only change my password and About
  shellB('65-att-settings-admin', 'Settings (Admin)', ADM, 3, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">${h1('सेटिंग', 'Settings · Admin')}
    <div style="display:flex;gap:14px">${pn('मेरा पासवर्ड बदलें', 'Change my password', `${wf('वर्तमान पासवर्ड', 'Current password', '••••••••••', 'lock')}<div style="height:10px"></div>${wf('नया पासवर्ड', 'New password · 10+ characters', '••••••••••••', 'key')}<div style="margin-top:14px;width:200px">${btnP('बदलें', 'Change')}</div>`)}
      ${pn('जानकारी', 'About', `<div style="display:flex;gap:14px;align-items:center"><img src="${CO.logo}" style="width:54px;height:54px;border-radius:50%"><div><b>Niharika Attendance</b><div style="color:var(--muted);font-size:13px">सर्वर संस्करण / Server version: 0.4.1</div></div></div><div style="margin-top:14px;border:1px solid var(--line);border-radius:14px;padding:12px 16px;font-size:13px"><b>Built and maintained by TGB</b><div style="color:var(--muted)">tgbagupta.com · hello@tgbagupta.com</div></div>`)}</div>
    <div class="note2">Logins और Push notifications के कार्ड Admin को नहीं दिखते, केवल Super Admin को / The Logins and Push notifications cards are hidden from the Admin and shown to the Super Admin only</div></div>`);

  // 66 Super Admin settings: logins
  shellB('66-sa-logins', 'Super Admin: logins', SUP, 3, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('लॉगिन', 'Logins · Super Admin only')}<div style="width:240px">${btnP('नया लॉगिन', 'New login')}</div></div>
    ${tbl(['यूज़रनाम / Username', 'भूमिका / Role', 'स्थिति / Status', 'अंतिम लॉगिन / Last login', 'काम / Actions'], [['<b>amit.admin</b>', 'Admin', pill('ok', 'Enabled'), '27 Nov 2026, 09:02', `<span class="link" style="font-weight:600;font-size:13px">पासवर्ड रीसेट / Reset password</span> · <span class="link" style="font-weight:600;font-size:13px">बंद / Disable</span> · <span style="color:var(--err);font-weight:600;font-size:13px">हटाएँ / Delete</span>`], ['<b>priya.manager</b>', 'Manager', pill('ok', 'Enabled'), '26 Nov 2026, 18:40', `<span class="link" style="font-weight:600;font-size:13px">पासवर्ड रीसेट / Reset password</span> · <span class="link" style="font-weight:600;font-size:13px">बंद / Disable</span> · <span style="color:var(--err);font-weight:600;font-size:13px">हटाएँ / Delete</span>`], ['<b>kiosk.gate</b>', 'User · kiosk phone', pill('ok', 'Enabled'), '27 Nov 2026, 07:55', `<span class="link" style="font-weight:600;font-size:13px">पासवर्ड रीसेट / Reset password</span> · <span class="link" style="font-weight:600;font-size:13px">बंद / Disable</span> · <span style="color:var(--err);font-weight:600;font-size:13px">हटाएँ / Delete</span>`], ['<b>old.manager</b>', 'Manager', pill('neu', 'Disabled'), 'कभी नहीं / never', `<span class="link" style="font-weight:600;font-size:13px">पासवर्ड रीसेट / Reset password</span> · <span class="link" style="font-weight:600;font-size:13px">चालू / Enable</span> · <span style="color:var(--err);font-weight:600;font-size:13px">हटाएँ / Delete</span>`]], 0)}
    <div class="note2">भूमिकाएँ: user (केवल हाज़िरी कियोस्क), manager (सब कुछ, पर Logins और Push नहीं), admin (सब कुछ) / Roles: user is the kiosk phone, manager sees everything except Logins and Push, admin sees everything</div></div>`);

  // 67 Super Admin settings: push
  shellB('67-sa-push', 'Super Admin: push notifications', SUP, 3, `<div style="flex:1;padding:22px 32px;display:flex;gap:14px;min-height:0">${pn('पुश सूचनाएँ', 'Push notifications · Super Admin only', `<div style="display:flex;align-items:center;gap:8px;color:var(--ok);font-weight:600;margin-bottom:12px">${I('check', 18)} FCM जुड़ा है / FCM is configured</div><div style="margin-bottom:14px">${pchk('सूचनाएँ भेजें / Send notifications', 1)}</div><div class="wgrid">${wf('याद दिलाने का समय', 'Reminder time', '09:30', 'bell')}${wf('देर के बाद', 'Late after', '09:45', 'clock')}</div><div style="display:flex;gap:10px;margin-top:16px"><div style="flex:1">${btnP('सेव करें', 'Save')}</div><div style="flex:1">${btnO('टेस्ट: Admin फ़ोन', 'Send test: Admin phones')}</div><div style="flex:1">${btnO('टेस्ट: Kiosk फ़ोन', 'Send test: Kiosk phones')}</div></div>`, 1.4)}
    ${pn('कौन-सी सूचना', 'What it sends', `${bw('देर से आने पर Admin को / Late alert to admin phones', 4, 4)}<div style="font-size:14px;line-height:1.8;color:var(--muted)">• समय पर याद: kiosk फ़ोन पर / Reminder at the set time to kiosk phones<br>• Manager को push नहीं मिलता / Managers get no push alerts</div>`)}</div>`);

  // 68 new login modal
  shellB('68-sa-new-login', 'Super Admin: new login', SUP, 3, ldrop(`<div style="padding:22px 32px;opacity:.45;display:flex;flex-direction:column;gap:14px;height:100%">${h1('लॉगिन', 'Logins')}${tbl(['यूज़रनाम / Username', 'भूमिका / Role', 'स्थिति / Status'], [['amit.admin', 'Admin', pill('ok', 'Enabled')], ['priya.manager', 'Manager', pill('ok', 'Enabled')], ['kiosk.gate', 'User', pill('ok', 'Enabled')]])}</div>
    <div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;align-items:center;justify-content:center"><div class="card" style="width:520px;padding:28px 32px;border-radius:24px;display:flex;flex-direction:column;gap:14px"><h2 class="serif" style="font-size:24px;font-weight:700">नया लॉगिन / New login</h2>${wf('यूज़रनाम', 'Username', 'dev.manager', 'user')}<div>${wcap('भूमिका', 'Role')}${wseg(['User (kiosk)', 'Manager', 'Admin'], 1)}</div>${wf('पासवर्ड', 'Password · 10+ characters', '••••••••••••', 'key')}<div style="display:flex;gap:12px"><div style="flex:1">${btnO('रद्द करें', 'Cancel')}</div><div style="flex:1">${btnP('बनाएँ', 'Create')}</div></div></div></div>`));

  // ---------- Payroll on web (ids 70-79): all payroll tasks, Super Admin only ----------
  const NAVP = [['bar', 'डैशबोर्ड', 'Dashboard'], ['users', 'कर्मचारी', 'Employees'], ['rupee', 'पेरोल', 'Payroll'], ['doc', 'रिपोर्ट', 'Reports'], ['settings', 'सेटिंग', 'Settings']];
  const shellP = (id, title, nav, inner) => W.push({ id, title, html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">निहारिका एंटरप्राइज़ेज़ <span style="font-weight:500;color:var(--muted)">/ पेरोल · Payroll</span></span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="pillst" style="background:var(--ink);color:var(--onink)">Super Admin</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>
    <div style="height:50px;display:flex;align-items:center;gap:6px;padding:0 24px;border-bottom:1px solid var(--line);flex:none">${NAVP.map((n, i) => `<span style="display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:20px;font-size:14px;font-weight:600;${i === nav ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${I(n[0], 18)}${n[1]} <span style="font-weight:400;opacity:.8">/ ${n[2]}</span></span>`).join('')}</div>${inner}</div></body></html>` });
  const PRW = PAYROLL.rows;
  const pstep = (n) => `<div style="display:flex;gap:6px">${['1. मसौदा / Draft', '2. समीक्षा / Review', '3. अंतिम / Finalized', '4. भुगतान / Paid'].map((t, i) => `<span style="padding:7px 14px;border-radius:20px;font-size:13px;font-weight:600;${i === n ? 'background:var(--ink);color:var(--onink)' : i < n ? 'background:color-mix(in srgb,var(--ok) 25%,transparent)' : 'background:var(--var);color:var(--muted)'}">${t}</span>`).join('')}</div>`;
  const pan2 = (hi, en, inner, fx = 1) => `<div class="card" style="flex:${fx};border-radius:16px;padding:18px 20px;min-width:0"><div style="margin-bottom:12px"><b class="serif" style="font-size:17px">${hi}</b> <span style="color:var(--muted);font-size:13px">/ ${en}</span></div>${inner}</div>`;
  const pw = (lab, v, max, col, sub) => `<div style="margin-bottom:11px"><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:4px"><span style="font-weight:600">${lab}</span><b>${sub}</b></div><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="width:${Math.round(v / max * 100)}%;height:100%;background:${col}"></div></div></div>`;
  const pdrop = (inner) => `<div style="position:relative;flex:1;min-height:0;overflow:hidden">${inner}</div>`;
  const pover = (inner, j = 'center') => `<div style="position:absolute;inset:0;background:rgba(34,32,28,.5);display:flex;align-items:center;justify-content:${j}">${inner}</div>`;
  const runTable = () => tbl(['कर्मचारी / Employee', 'दिन / Days', 'आधार / Base', 'इंसेंटिव / Jobs', 'खर्च / Refund', 'एडवांस / Advance', 'शुद्ध / Net'], PRW.map(r => [`<b>${r.hi}</b><div style="font-size:12px;color:var(--muted)">${r.id} · ${r.role}</div>`, `${r.payDays}<div style="font-size:12px;color:var(--muted)">P${r.pres} H${r.half} A${r.abs}</div>`, inr(r.base), `${inr(r.incentive)}<div style="font-size:12px;color:var(--muted)">${r.jobs} काम / jobs</div>`, inr(r.exp), r.adv ? '− ' + inr(r.adv) : '-', `<b class="serif" style="font-size:16px">${inr(r.net)}</b>`]), 0);

  // 70 overview
  shellP('70-pay-overview', 'Payroll overview', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('पेरोल', 'Payroll · Super Admin only · internal bookkeeping, no payment gateway')}<div style="width:400px">${btnP('इस माह का रन खोलें', 'Open November run')}</div></div>${pstep(1)}
    <div style="display:flex;gap:12px">${stat(inr(PAYROLL.totalNet), 'शुद्ध देय', 'Net payable, Nov 2026', 'ink')}${stat(5, 'कर्मचारी', 'Employees', 'ok')}${stat(inr(PAYROLL.totalAdv), 'एडवांस वसूली', 'Advance recovery', 'warn')}${stat(inr(PAYROLL.totalExp), 'खर्च वापसी', 'Expense refund', 'ink')}</div>
    <div style="display:flex;gap:14px;flex:1;min-height:0">
      ${pan2('इस माह की रचना', 'This month', `${pw('आधार वेतन / Base pay', PAYROLL.totalBase, PAYROLL.totalGross, 'var(--ink)', inr(PAYROLL.totalBase))}${pw('काम इंसेंटिव / Job incentive', PAYROLL.totalIncentive, PAYROLL.totalGross, 'var(--accent)', inr(PAYROLL.totalIncentive))}${pw('खर्च वापसी / Expense refund', PAYROLL.totalExp, PAYROLL.totalGross, 'var(--ok)', inr(PAYROLL.totalExp))}${pw('एडवांस कटौती / Advance recovery', PAYROLL.totalAdv, PAYROLL.totalGross, 'var(--err)', inr(PAYROLL.totalAdv))}`, 1.2)}
      ${pan2('पिछले रन', 'Recent runs', tbl(['माह / Month', 'शुद्ध / Net', 'स्थिति / Status'], [['अक्टूबर 2026', '₹1,12,430', pill('ok', 'Paid')], ['सितंबर 2026', '₹1,08,960', pill('ok', 'Paid')], ['अगस्त 2026', '₹1,05,200', pill('ok', 'Paid')]]), 1)}
      ${pan2('कार्य', 'Tasks', `<div style="display:flex;flex-direction:column;gap:10px">${[['वेतन प्रोफ़ाइल', 'Pay profiles'], ['एडवांस और कटौती', 'Advances and deductions'], ['पेरोल सेटिंग', 'Payroll settings'], ['इतिहास और रिपोर्ट', 'History and reports'], ['अनुमति और ऑडिट', 'Access and audit']].map(x => btnO(x[0], x[1])).join('')}</div>`, 0.9)}</div></div>`);

  // 71 settings
  shellP('71-pay-settings', 'Payroll settings', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">${h1('पेरोल सेटिंग', 'Payroll settings · applies to the company')}
    <div style="display:flex;gap:14px">${pan2('वेतन का आधार', 'Pay basis', `<div style="margin-bottom:10px">${wseg(['निश्चित / Fixed', 'उपस्थिति / Attendance', 'काम / Per job', 'मिश्रित / Mixed'], 3)}</div>${wf('माह के दिन', 'Days counted per month', '26', 'cal')}<div style="height:10px"></div>${wf('आधा दिन', 'Half day counts as', '0.5 दिन / day', 'clock')}<div style="height:10px"></div>${wf('हर पूरे काम पर इंसेंटिव', 'Incentive per completed job', '₹ 100', 'rupee')}`)}
      ${pan2('नियम', 'Rules', `${wf('वेतन तारीख', 'Pay day', 'अगले माह की 3 तारीख / 3rd of next month', 'cal')}<div style="height:10px"></div>${wf('देर की कटौती', 'Late deduction', 'कोई नहीं / none', 'clock')}<div style="height:10px"></div><div style="display:flex;flex-direction:column;gap:10px"><div>${pchk('Field खर्च वापसी जोड़ें / Add Field expense refund', 1)}</div><div>${pchk('एडवांस अपने आप काटें / Recover advances automatically', 1)}</div><div>${pchk('कर्मचारी को पे-स्लिप दिखाएँ / Show payslips to employees', 1)}</div></div>`)}</div>
    <div style="width:320px">${btnP('सेव करें', 'Save settings')}</div>
    <div class="note2">सेटिंग बदलने पर पहले से अंतिम रन नहीं बदलते / Changing settings never changes a finalized run</div></div>`);

  // 72 pay profiles
  shellP('72-pay-profiles', 'Employee pay profiles', 2, `<div style="display:flex;flex:1;min-height:0">
    <div style="flex:1.4;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-width:0">${h1('वेतन प्रोफ़ाइल', 'Employee pay profiles')}${tbl(['कर्मचारी / Employee', 'आधार / Basis', 'मासिक / Monthly', 'एडवांस बकाया / Advance due'], PRW.map(r => [`<b>${r.hi}</b><div style="font-size:12px;color:var(--muted)">${r.id} · ${r.role}</div>`, r.role.includes('Manager') ? 'Fixed' : 'Mixed', inr(r.fixed), r.adv ? inr(r.adv * 2) : '-']), 0)}</div>
    <div style="width:430px;border-left:1px solid var(--line);padding:22px 28px;display:flex;flex-direction:column;gap:12px;flex:none"><div style="display:flex;gap:12px;align-items:center">${av('अ', 50)}<div><b class="serif" style="font-size:20px">अमित कुमार</b><div style="font-size:13px;color:var(--muted)">EMP012 · Engineer (Field)</div></div></div>
      ${wf('मासिक वेतन', 'Monthly pay', '₹ 24,000', 'rupee')}<div>${wcap('आधार', 'Basis')}${wseg(['Fixed', 'Attendance', 'Mixed'], 2)}</div>${wf('काम इंसेंटिव', 'Incentive per job', '₹ 100', 'rupee')}${wf('भुगतान का तरीका', 'Usual payment mode', 'Bank', 'doc')}
      <div class="note2">बैंक या UPI का ब्योरा केवल रिकॉर्ड के लिए है, पैसा सिस्टम से नहीं जाता / Bank or UPI details are for the record only. No money moves through the system.</div><div style="margin-top:auto">${btnP('सेव करें', 'Save profile')}</div></div></div>`);

  // 73 the run
  shellP('73-pay-run', 'Payroll run', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('नवंबर 2026', 'Payroll run · attendance, jobs and expenses pulled in automatically')}<div style="display:flex;gap:10px;width:700px"><div style="flex:1">${btnO('दोबारा गणना', 'Recalculate')}</div><div style="flex:1">${btnO('मसौदा सेव', 'Save draft')}</div><div style="flex:1">${btnP('अंतिम करें', 'Finalize')}</div></div></div>${pstep(1)}${runTable()}
    <div style="display:flex;justify-content:flex-end;gap:30px;font-size:15px"><span>कुल आय / Gross <b>${inr(PAYROLL.totalGross)}</b></span><span>कटौती / Deductions <b>− ${inr(PAYROLL.totalAdv)}</b></span><span class="serif" style="font-size:20px">शुद्ध देय / Net <b>${inr(PAYROLL.totalNet)}</b></span></div>
    <div class="note2">P = उपस्थित, H = आधा दिन, A = अनुपस्थित। उपस्थिति Attendance मॉड्यूल से, काम और खर्च जॉब से आते हैं / P present, H half day, A absent. Attendance comes from the Attendance module, jobs and expenses from the job records.</div></div>`);

  // 74 one employee, with adjustments
  const R0w = PRW[0];
  shellP('74-pay-employee', 'One employee in the run', 2, `<div style="flex:1;padding:22px 32px;display:flex;gap:16px;min-height:0">
    <div style="flex:1.2;display:flex;flex-direction:column;gap:14px"><div class="card" style="border-radius:16px;padding:16px 20px;display:flex;gap:16px;align-items:center">${av('अ', 56)}<div style="flex:1"><div class="serif" style="font-size:22px;font-weight:700">${R0w.hi}</div><div style="color:var(--muted);font-size:13.5px">${R0w.id} · ${R0w.role} · नवंबर 2026</div></div><div style="text-align:right"><div style="font-size:12px;color:var(--muted)">शुद्ध देय / Net</div><div class="serif" style="font-size:26px;font-weight:700">${inr(R0w.net)}</div></div></div>
      ${pan2('गणना', 'Calculation', `${[['आधार', `₹24,000 ÷ ${PAYROLL.DAYS} × ${R0w.payDays} दिन`, inr(R0w.base)], ['काम इंसेंटिव', `${R0w.jobs} पूरे काम × ₹100`, inr(R0w.incentive)], ['Field खर्च वापसी', '5 अपडेट की खर्च पंक्तियाँ / 5 update expense lines', inr(R0w.exp)], ['एडवांस कटौती', 'किस्त 1 / instalment 1', '− ' + inr(R0w.adv)]].map(x => `<div style="display:flex;padding:10px 0;border-bottom:1px solid var(--line)"><div style="flex:1"><b>${x[0]}</b><div style="font-size:12.5px;color:var(--muted)">${x[1]}</div></div><b>${x[2]}</b></div>`).join('')}`)}</div>
    <div style="flex:1;display:flex;flex-direction:column;gap:14px">${pan2('उपस्थिति', 'Attendance, from the calendar', `<div style="font-size:15px;line-height:1.8">उपस्थित ${R0w.pres} · आधा दिन ${R0w.half} · अनुपस्थित ${R0w.abs}<br>भुगतान दिन <b>${R0w.payDays}</b> / ${PAYROLL.DAYS}</div><span class="link" style="font-weight:600">कैलेंडर खोलें / Open calendar ›</span>`)}
      ${pan2('समायोजन जोड़ें', 'Add an adjustment', `<div>${wcap('प्रकार', 'Type')}${wseg(['बोनस / Bonus', 'कटौती / Deduction', 'वापसी / Refund'], 0)}</div><div style="height:10px"></div>${wf('रकम', 'Amount', '₹ 500', 'rupee')}<div style="height:10px"></div>${wf('कारण', 'Reason', 'दिवाली बोनस / Diwali bonus', 'doc')}<div style="margin-top:12px;width:260px">${btnP('जोड़ें', 'Add')}</div>`)}</div></div>`);

  // 75 advances
  shellP('75-pay-advances', 'Advances and deductions', 2, `<div style="display:flex;flex:1;min-height:0">
    <div style="flex:1.4;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-width:0"><div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('एडवांस और कटौती', 'Advances and deductions')}<div style="width:240px">${btnP('नया एडवांस', 'New advance')}</div></div>${tbl(['कर्मचारी / Employee', 'दिया / Given', 'रकम / Amount', 'हर माह / Per month', 'बकाया / Balance'], [['अमित कुमार', '12 Sep 2026', '₹6,000', '₹2,000', '₹4,000'], ['मोहित शर्मा', '20 Oct 2026', '₹4,000', '₹1,000', '₹3,000'], ['सुनील यादव', '02 Aug 2026', '₹2,000', '₹1,000', pill('ok', 'चुकता / Cleared')]], 0)}</div>
    <div style="width:430px;border-left:1px solid var(--line);padding:22px 28px;display:flex;flex-direction:column;gap:12px;flex:none"><div class="serif" style="font-size:20px;font-weight:700">नया एडवांस / New advance</div>${wf('कर्मचारी', 'Employee', 'मोहित शर्मा', 'user')}${wf('रकम', 'Amount', '₹ 5,000', 'rupee')}${wf('हर माह कटौती', 'Recover per month', '₹ 1,000', 'rupee')}<div>${wcap('रूप', 'Type')}${wseg(['Advance', 'Loan'], 0)}</div><div class="note2">हर रन में किस्त अपने आप कटती है / The instalment is recovered in each run</div><div style="margin-top:auto">${btnP('सेव करें', 'Save advance')}</div></div></div>`);

  // 76 record payment
  shellP('76-pay-record', 'Record payments', 2, pdrop(`<div style="padding:22px 32px;opacity:.45;display:flex;flex-direction:column;gap:14px;height:100%">${h1('नवंबर 2026', 'Payroll run · finalized')}${pstep(3)}${runTable()}</div>
    ${pover(`<div class="card" style="width:560px;padding:28px 32px;border-radius:24px;display:flex;flex-direction:column;gap:14px"><h2 class="serif" style="font-size:24px;font-weight:700">भुगतान दर्ज करें / Record payment</h2><div style="color:var(--muted)">${PRW[1].hi} · ${inr(PRW[1].net)} · केवल रिकॉर्ड, पैसा सिस्टम से नहीं जाता / record only</div><div>${wcap('तरीका', 'Mode')}${wseg(['Cash', 'Bank', 'UPI'], 1)}</div>${wf('रकम', 'Amount', inr(PRW[1].net), 'rupee')}${wf('संदर्भ / UTR', 'Reference', '4182937710', 'doc')}${wf('तारीख', 'Paid on', '03 Dec 2026', 'cal')}<div style="display:flex;gap:12px"><div style="flex:1">${btnO('रद्द करें', 'Cancel')}</div><div style="flex:1">${btnP('चुकता दर्ज करें', 'Mark paid')}</div></div></div>`)}`));

  // 77 payslip preview
  shellP('77-pay-payslip', 'Payslip on the letterhead', 2, `<div style="display:flex;flex:1;min-height:0;background:var(--var)"><div style="flex:1;display:flex;justify-content:center;padding:26px 0 20px"><div style="width:700px;height:100%;background:#FFFEFB;color:#22201C;border-radius:6px;box-shadow:0 10px 36px rgba(0,0,0,.18);padding:34px 42px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #A67C37;padding-bottom:14px"><div style="display:flex;gap:14px;align-items:center"><img src="${CO.logo}" style="width:54px;height:54px;border-radius:50%"><div><div class="serif" style="font-size:22px;font-weight:700">निहारिका एंटरप्राइज़ेज़</div><div style="font-size:12px;color:#6F6B62">Niharika Enterprises</div></div></div><div style="text-align:right"><div class="serif" style="font-size:20px;font-weight:700">पे-स्लिप / Payslip</div><div style="font-size:12px;color:#6F6B62">November 2026</div></div></div>
    <div style="display:flex;justify-content:space-between;margin-top:16px;font-size:13.5px"><div><b>${R0w.hi}</b><div style="color:#6F6B62">${R0w.id} · ${R0w.role}</div></div><div style="text-align:right;color:#6F6B62">भुगतान दिन / Paid days<div style="color:#22201C"><b>${R0w.payDays} / ${PAYROLL.DAYS}</b></div></div></div>
    <table style="width:100%;border-collapse:collapse;font-size:13.5px;margin-top:18px;color:#22201C"><tr><th style="text-align:left;color:#6F6B62;padding:8px 0;border-bottom:1px solid #E4E0D6;font-size:12px">विवरण / Item</th><th style="text-align:right;color:#6F6B62;padding:8px 0;border-bottom:1px solid #E4E0D6;font-size:12px">रकम / Amount</th></tr>${[['आधार वेतन / Base pay', inr(R0w.base)], ['काम इंसेंटिव / Job incentive (' + R0w.jobs + ')', inr(R0w.incentive)], ['खर्च वापसी / Expense refund', inr(R0w.exp)], ['एडवांस कटौती / Advance recovery', '− ' + inr(R0w.adv)]].map(r => `<tr><td style="padding:10px 0;border-bottom:1px solid #E4E0D6">${r[0]}</td><td style="text-align:right;border-bottom:1px solid #E4E0D6">${r[1]}</td></tr>`).join('')}</table>
    <div style="margin-left:auto;width:290px;margin-top:16px;display:flex;justify-content:space-between;border-top:2px solid #22201C;padding-top:10px;font-size:20px;font-weight:700"><span class="serif">शुद्ध / Net pay</span><span class="serif">${inr(R0w.net)}</span></div>
    <div style="margin-top:auto;display:flex;justify-content:space-between;font-size:12px;color:#6F6B62;border-top:1px solid #E4E0D6;padding-top:12px"><span>कंप्यूटर से बनी पे-स्लिप / Computer generated</span><span>Powered by TGB MPM</span></div></div></div>
    <div style="width:340px;border-left:1px solid var(--line);background:var(--bg);padding:26px 28px;display:flex;flex-direction:column;gap:14px;flex:none"><div class="serif" style="font-size:22px;font-weight:700">पे-स्लिप / Payslip</div>${pill('ok', 'Paid · Bank')}<div class="card" style="border-radius:16px;padding:6px 16px">${kv([['कर्मचारी / Employee', R0w.hi], ['माह / Month', 'Nov 2026'], ['कर्मचारी को दिखे / Visible to employee', 'हाँ / yes']])}</div><div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('PDF साझा करें', 'Share PDF')}${btnO('PDF डाउनलोड', 'Download PDF')}${btnO('सभी पे-स्लिप ज़िप', 'All payslips (zip)')}</div></div></div>`);

  // 78 history
  shellP('78-pay-history', 'Payroll history and reports', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('इतिहास और रिपोर्ट', 'Payroll history and reports')}<div style="display:flex;gap:10px;width:440px"><div style="flex:1">${btnO('CSV', 'Export CSV')}</div><div style="flex:1">${btnO('PDF', 'Export PDF')}</div></div></div>
    <div style="display:flex;gap:8px">${chip('रन / Runs', true)}${chip('कर्मचारी बही / Employee ledger')}${chip('एडवांस / Advances')}</div>
    ${tbl(['माह / Month', 'कर्मचारी / Employees', 'कुल आय / Gross', 'कटौती / Deductions', 'शुद्ध / Net', 'स्थिति / Status', ''], [['नवंबर 2026', 5, inr(PAYROLL.totalGross), inr(PAYROLL.totalAdv), `<b>${inr(PAYROLL.totalNet)}</b>`, pill('warn', 'Review'), `<span class="link" style="font-weight:600">खोलें / Open</span>`], ['अक्टूबर 2026', 5, '₹1,15,430', '₹3,000', '<b>₹1,12,430</b>', pill('ok', 'Paid'), `<span class="link" style="font-weight:600">खोलें / Open</span>`], ['सितंबर 2026', 5, '₹1,10,960', '₹2,000', '<b>₹1,08,960</b>', pill('ok', 'Paid'), `<span class="link" style="font-weight:600">खोलें / Open</span>`], ['अगस्त 2026', 4, '₹1,06,200', '₹1,000', '<b>₹1,05,200</b>', pill('ok', 'Paid'), `<span class="link" style="font-weight:600">खोलें / Open</span>`]], 0)}
    <div style="display:flex;gap:14px">${pan2('हर माह का खर्च', 'Payroll cost per month', `<div style="display:flex;align-items:flex-end;gap:16px;height:120px">${[['Aug', 105], ['Sep', 109], ['Oct', 112], ['Nov', Math.round(PAYROLL.totalNet / 1000)]].map(m => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px"><div style="width:100%;height:${m[1] / 115 * 96}px;background:var(--accent);border-radius:6px 6px 0 0"></div><span style="font-size:12.5px">${m[0]} ₹${m[1]}k</span></div>`).join('')}</div>`)}</div></div>`);

  // 79 access and audit
  shellP('79-pay-access', 'Payroll access and audit log', 2, `<div style="flex:1;padding:22px 32px;display:flex;gap:16px;min-height:0">
    <div style="flex:1;display:flex;flex-direction:column;gap:14px">${h1('अनुमति', 'Who can do what in payroll')}${tbl(['भूमिका / Role', 'अनुमति / Permission', 'पहुँच / Access'], [['<b>Super Admin</b>', 'payouts.manage', pill('ok', 'चलाना, तय करना, भुगतान दर्ज / run, set, record')], ['Owner', '-', pill('err', 'कोई नहीं / none')], ['Admin', '-', pill('err', 'कोई नहीं / none')], ['Manager', '-', pill('err', 'कोई नहीं / none')], ['हर कर्मचारी / Every employee', 'own payslip', pill('neu', 'केवल अपनी पे-स्लिप / own payslips')]], 0)}
      <div class="note2">अनुमति सर्वर पर जाँची जाती है। Owner और Admin के पेरोल बटन और पेज छिपे रहते हैं / The server checks the permission. The payroll buttons and pages are hidden for Owner and Admin.</div></div>
    ${pan2('ऑडिट लॉग', 'Audit log', `${[['27 Nov 10:42', 'Super Admin', 'नवंबर रन खोला / opened the November run'], ['27 Nov 10:55', 'Super Admin', 'अमित: बोनस ₹500 जोड़ा / added bonus ₹500'], ['27 Nov 11:10', 'Super Admin', 'मोहित: एडवांस ₹5,000 / advance ₹5,000'], ['03 Nov 09:30', 'Super Admin', 'अक्टूबर रन चुकता / October run marked paid']].map(x => `<div style="padding:9px 0;border-bottom:1px solid var(--line)"><div style="font-size:12px;color:var(--muted)">${x[0]} · ${x[1]}</div><div style="font-size:14px">${x[2]}</div></div>`).join('')}`, 1.1)}</div>`);

  // ---------- Admin web pages (ids 80-83) and Super Admin web pages (ids 90-96) ----------
  const mkShell = (nav, who, sub) => (id, title, idx, inner) => W.push({ id, title, html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">निहारिका एंटरप्राइज़ेज़ <span style="font-weight:500;color:var(--muted)">/ ${sub}</span></span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="pillst" style="${who === 'Super Admin' ? 'background:var(--ink);color:var(--onink)' : 'background:var(--var);color:var(--ink)'}">${who}</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>
    <div style="height:50px;display:flex;align-items:center;gap:6px;padding:0 24px;border-bottom:1px solid var(--line);flex:none">${nav.map((n, i) => `<span style="display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:20px;font-size:14px;font-weight:600;${i === idx ? 'background:var(--ink);color:var(--onink)' : 'color:var(--muted)'}">${I(n[0], 18)}${n[1]} <span style="font-weight:400;opacity:.8">/ ${n[2]}</span></span>`).join('')}</div>${inner}</div></body></html>` });
  const shellC = mkShell([['clip', 'काम', 'Jobs'], ['users', 'ग्राहक', 'Customers'], ['archive', 'संग्रह', 'Archives'], ['shield', 'वारंटी', 'Warranty'], ['mail', 'मेल', 'Mail']], 'अंशु गुप्ता · Admin', 'Admin');
  const shellS = mkShell([['bar', 'डैशबोर्ड', 'Dashboard'], ['users', 'उपयोगकर्ता', 'Users'], ['shield', 'भूमिकाएँ', 'Roles'], ['settings', 'कंपनी', 'Company'], ['doc', 'ऑडिट', 'Audit'], ['lock', 'सुरक्षा', 'Security']], 'Super Admin', 'Super Admin');
  const lk = (t) => `<span class="link" style="font-weight:600;font-size:13px">${t}</span>`;
  const CUW = [['श', 'शर्मा एग्रो फ़ार्म', 'Sharma Agro Farm', '98111 22334', 6], ['ग', 'गुप्ता वाटर सप्लाई', 'Gupta Water Supply', '98765 43210', 3], ['क', 'कपूर होटल', 'Kapoor Hotel', '97654 32109', 9], ['म', 'मीना वर्मा', 'Meena Verma', '96543 21098', 2], ['कृ', 'कृष्णा डेयरी', 'Krishna Dairy', '95432 10987', 4]];

  // 80 customers with the detail panel
  shellC('80-adm-customers', 'Customers', 1, `<div style="display:flex;flex:1;min-height:0"><div style="flex:1.3;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-width:0"><div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('ग्राहक', 'Customer list')}<div style="width:240px">${btnP('नया ग्राहक', 'New customer')}</div></div><div style="display:flex;gap:10px">${srch('नाम या फ़ोन खोजें / Search')}</div>
    ${tbl(['ग्राहक / Customer', 'संपर्क / Contract no.', 'काम / Jobs'], CUW.map(c => [`<div style="display:flex;gap:12px;align-items:center">${av(c[0], 36)}${sub2(c[1], c[2])}</div>`, c[3], `<b>${c[4]}</b>`]), 0)}
    <div class="note2">v1 हर काम पर नया ग्राहक रिकॉर्ड बनाता है (दोहराव), v2 में पुराना ग्राहक चुना जाता है / v1 makes a new customer record for every job. v2 reuses the customer.</div></div>
    ${panelShell(`<div style="display:flex;gap:14px;align-items:center">${av('श', 54)}<div><b class="serif" style="font-size:20px">शर्मा एग्रो फ़ार्म</b><div style="font-size:13px;color:var(--muted)">Sharma Agro Farm · Regular</div></div></div><div class="card" style="border-radius:16px;padding:6px 16px">${kv([['संपर्क / Contract no.', '98111 22334'], ['ईमेल / Email', 'sharma.agro@example.com (v2)'], ['कुल काम / Jobs', '6']])}</div><div style="font-weight:600">काम / Jobs</div>${tbl(['काम / Job', 'स्थिति / Status'], [['JID0421126', pill('neu', 'Pending')], ['JID0381126', pill('neu', 'Ended')]])}<div style="margin-top:auto;display:flex;gap:10px"><div style="flex:1">${btnP('नया काम', 'New job')}</div><div style="flex:1">${btnO('ईमेल', 'Mail')}</div></div>`)}</div>`);

  // 81 archives
  shellC('81-adm-archives', 'Archives', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">${h1('संग्रह', 'Archives · ended jobs, read only')}
    <div style="display:flex;gap:10px;align-items:center">${srch('संग्रह में खोजें / Search archives')}${chip('सभी / All', true)}${chip('इस माह / This month')}${chip('पिछला माह / Last month')}</div>
    ${tbl(['काम / Job', 'ग्राहक / Customer', 'इंजीनियर / Engineer', 'बंद / Ended', 'बिल / Bill', ''], [['<b>JID0381126</b>', 'शर्मा एग्रो फ़ार्म', 'अमित कुमार', '18 Nov 2026', '₹1,200', lk('फिर खोलें / Reopen')], ['<b>JID0371126</b>', 'कपूर होटल', 'सुनील यादव', '16 Nov 2026', '₹2,450', lk('फिर खोलें / Reopen')], ['<b>JID0351126</b>', 'मीना वर्मा', 'राहुल वर्मा', '12 Nov 2026', '₹980', lk('फिर खोलें / Reopen')], ['<b>JID0331126</b>', 'अनिल यादव', 'अमित कुमार', '09 Nov 2026', '₹1,650', lk('फिर खोलें / Reopen')]], 0)}
    <div class="note2">Ended काम संग्रह में पढ़ने के लिए रहते हैं। Reopen केवल Admin और Owner / Ended jobs are read only here. Reopen is for Admin and Owner.</div></div>`);

  // 82 warranty
  shellC('82-adm-warranty', 'Warranty status', 3, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">${h1('वारंटी', 'Warranty Status')}
    <div style="display:flex;gap:14px">${stat(38, 'वारंटी में', 'In Warranty', 'ok')}${stat(16, 'वारंटी के बाहर', 'Out of Warranty', 'err')}${stat(4, 'जल्द खत्म (v2)', 'Ending soon (needs warranty period)', 'warn')}</div>
    <div style="display:flex;gap:10px">${srch('काम, ग्राहक या मेक / Search')}${chip('सभी / All', true)}${chip('वारंटी में / In')}${chip('बाहर / Out')}</div>${tbl(['काम / Job', 'ग्राहक / Customer', 'मेक / Make', 'खरीद / Purchase', 'वारंटी / Warranty'], [['<b>JID0421126</b>', 'शर्मा एग्रो फ़ार्म', 'Kirloskar 5 HP', '12-03-2025', pill('ok', 'वारंटी में / In')], ['<b>JID0411126</b>', 'गुप्ता वाटर सप्लाई', 'Crompton 2 HP', '04-06-2024', pill('err', 'बाहर / Out')], ['<b>JID0391126</b>', 'मीना वर्मा', 'Texmo 1 HP', '19-01-2024', pill('err', 'बाहर / Out')], ['<b>JID0361126</b>', 'कृष्णा डेयरी', 'Lubi 3 HP', '02-09-2025', pill('ok', 'वारंटी में / In')]], 0)}
    <div class="note2">v1 केवल In या Out रखता है। जल्द खत्म की सूची के लिए वारंटी अवधि चाहिए (v2 में नई) / v1 keeps only In or Out. The ending-soon list needs a warranty period, new in v2.</div></div>`);

  // 83 mail
  shellC('83-adm-mail', 'Write mail', 4, `<div style="display:flex;flex:1;min-height:0"><div style="flex:1.4;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-width:0">${h1('ईमेल लिखें', 'Write mail · from a job or customer')}${wf('भेजने वाला', 'From', 'service@niharika.example', 'mail')}${wf('प्राप्तकर्ता', 'To', 'sharma.agro@example.com', 'user')}${wf('विषय', 'Subject', 'काम JID0421126 की जानकारी', 'doc')}${wf('संदेश', 'Message', 'नमस्ते, आपका पंप ठीक हो गया है। बिल संलग्न है।', 'doc', 110)}<div>${pchk('बिल PDF जोड़ें / Attach bill PDF', 1)}</div><div style="width:280px">${btnP('ईमेल भेजें', 'Send mail')}</div></div>
    ${panelShell(`<div class="serif" style="font-size:20px;font-weight:700">भेजे गए / Sent</div>${tbl(['काम / Job', 'प्राप्तकर्ता / To', 'तारीख / Date'], [['JID0381126', 'कपूर होटल', '18 Nov'], ['JID0371126', 'मीना वर्मा', '16 Nov']])}<div class="note2">भेजा गया मेल काम के इतिहास में दर्ज होता है। ग्राहक का ईमेल v2 में नया फ़ील्ड है / The sent mail is logged on the job. Customer email is a new field in v2.</div>`)}</div>`);

  // 90 Super Admin company dashboard
  shellS('90-sa-dashboard', 'Super Admin dashboard', 0, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">${h1('कंपनी डैशबोर्ड', 'Company dashboard · Super Admin')}
    <div style="display:flex;gap:12px">${stat(24, 'उपयोगकर्ता', 'Users', 'ink')}${stat(2, 'अनुमोदन बाकी', 'Approvals pending', 'warn')}${stat(9, 'खुले काम', 'Open jobs', 'ink')}${stat('Review', 'नवंबर पेरोल', 'November payroll', 'warn')}${stat(4, 'चालू लॉगिन', 'Active logins', 'ok')}</div>
    <div style="display:flex;gap:14px;flex:1;min-height:0">
      ${pn('भूमिका के अनुसार', 'Users by role', `${bw('Engineer (Field)', 9, 12)}${bw('Engineer (Workshop)', 6, 12, 'var(--ink)')}${bw('Manager', 3, 12)}${bw('Admin', 2, 12, 'var(--ink)')}${bw('Owner / Super Admin', 2, 12)}`)}
      ${pn('कार्य', 'Needs your attention', `<div style="font-size:15px;line-height:2">${I('user', 18)} 2 नए खाते अनुमोदन के इंतज़ार में / accounts waiting for approval<br>${I('rupee', 18)} नवंबर पेरोल समीक्षा में / November payroll in review<br>${I('key', 18)} 1 लॉगिन बंद है / 1 login disabled</div>`)}
      ${pn('हाल का ऑडिट', 'Recent audit', `${[['27 Nov 11:10', 'मोहित: एडवांस ₹5,000'], ['27 Nov 09:02', 'amit.admin लॉगिन / login'], ['26 Nov 17:40', 'दीपक का पासवर्ड रीसेट / password reset']].map(x => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div style="font-size:12px;color:var(--muted)">${x[0]}</div><div style="font-size:14px">${x[1]}</div></div>`).join('')}`)}</div></div>`);

  // 91 users and roles
  shellS('91-sa-users', 'Users and roles', 1, `<div style="display:flex;flex:1;min-height:0"><div style="flex:1.4;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-width:0"><div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('उपयोगकर्ता और भूमिकाएँ', 'Users and roles')}<div style="width:260px">${btnP('उपयोगकर्ता जोड़ें', 'Add user')}</div></div><div style="display:flex;gap:10px">${srch('नाम या फ़ोन / Search')}${chip('सभी भूमिकाएँ / All roles', true)}</div>
    ${tbl(['नाम / Name', 'भूमिका / Role', 'स्थिति / Status', 'अंतिम लॉगिन / Last login'], [['<b>अमित कुमार</b>', 'Engineer (Field)', pill('ok', 'Active'), '27 Nov 09:05'], ['<b>राहुल वर्मा</b>', 'Engineer (Workshop)', pill('ok', 'Active'), '27 Nov 09:12'], ['<b>प्रिया सिंह</b>', 'Manager', pill('ok', 'Active'), '26 Nov 18:40'], ['<b>अंशु गुप्ता</b>', 'Admin', pill('ok', 'Active'), '27 Nov 09:02'], ['<b>दीपक राठौर</b>', 'Engineer (Workshop)', pill('neu', 'Disabled'), 'कभी नहीं / never']], 0)}</div>
    ${panelShell(`<div style="display:flex;gap:12px;align-items:center">${av('अ', 50)}<div><b class="serif" style="font-size:20px">अमित कुमार</b><div style="font-size:13px;color:var(--muted)">98111 22334 · EMP012</div></div></div>${wf('भूमिका', 'Role', 'Engineer (Field)', 'shield')}<div style="display:flex;flex-direction:column;gap:10px">${btnO('भूमिका बदलें', 'Change role')}${btnO('पासवर्ड रीसेट', 'Reset password (temporary)')}${btnO('बंद करें', 'Disable')}</div><div class="note2">रीसेट पर एक अस्थायी पासवर्ड बनता है जो अगली बार बदलना होगा। कोई नहीं देख सकता कि स्थायी पासवर्ड क्या है। ऑडिट में दर्ज और उपयोगकर्ता को सूचना / A reset makes a one-time temporary password that must be changed at next login. Audited, and the user is notified.</div><div class="note2">नए खाते में भूमिका अनुमोदक देता है, उपयोगकर्ता खुद नहीं चुनता / The approver assigns the role, the user does not pick it</div>`)}</div>`);

  // 92 roles and permissions matrix
  const PERM = [['jobs.create', 'काम बनाना', [1, 1, 1, 1, 0]], ['jobs.view.all, jobs.edit', 'सभी काम देखना और एडिट', [1, 1, 1, 0, 0]], ['jobs.update.add', 'इंजीनियर अपडेट', [0, 0, 0, 1, 1]], ['jobs.contact', 'WhatsApp, कॉल', [1, 1, 1, 0, 1]], ['parts.price.edit, parts.order.create', 'कीमत और ऑर्डर', [1, 1, 0, 0, 0]], ['billing.edit, reports.generate', 'बिल और रिपोर्ट', [1, 1, 1, 0, 0]], ['users.verify, users.approve, users.manage', 'अनुमोदन और उपयोगकर्ता', [1, 1, 0, 0, 0]], ['attendance.manage', 'उपस्थिति', [1, 1, 0, 0, 0]], ['config.edit', 'कॉन्फ़िग', [1, 0, 0, 0, 0]], ['payouts.manage', 'पेरोल', [0, 0, 0, 0, 0]]];
  const tick = (v) => v ? `<span style="color:var(--ok);font-weight:700">${I('check', 18)}</span>` : '<span style="color:var(--muted)">-</span>';
  shellS('92-sa-roles', 'Roles and permissions', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:12px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('भूमिकाएँ और अनुमतियाँ', 'Roles and permissions · config.edit')}<div style="display:flex;gap:10px;width:460px"><div style="flex:1">${btnO('नई भूमिका', 'New role')}</div><div style="flex:1">${btnP('सेव करें', 'Save')}</div></div></div>
    ${tbl(['अनुमति / Permission', 'Super Admin', 'Owner', 'Admin', 'Manager', 'Eng. Workshop', 'Eng. Field'], PERM.map(p => [`<b>${p[1]}</b><div style="font-size:11.5px;color:var(--muted)">${p[0]}</div>`, tick(1), ...p[2].map(tick)]))}
    <div class="note2">payouts.manage केवल Super Admin के पास है और किसी और भूमिका को नहीं दिया जा सकता (22)। अनुमति सर्वर जाँचता है / payouts.manage is held only by the Super Admin and cannot be given to another role (22). The server checks every permission.</div></div>`);

  // 93 workflow configuration
  shellS('93-sa-workflow', 'Workflow: statuses and transitions', 2, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">${h1('काम का वर्कफ़्लो', 'Job workflow · statuses and transitions')}
    <div style="display:flex;gap:14px;flex:1;min-height:0">
      ${pn('स्थितियाँ', 'Statuses', tbl(['Key', 'हिंदी / English', 'गिनती / Counts as', 'अंतिम / Terminal'], [['new', 'नया / New', 'pending', '-'], ['pending', 'लंबित / Pending', 'pending', '-'], ['in_progress', 'जारी / In progress (v2)', 'pending', '-'], ['completed', 'पूरा / Completed', 'completed', '-'], ['ended', 'बंद / Ended', 'completed', 'हाँ / yes'], ['reopened', 'फिर खुला / Reopened (v2)', 'pending', '-']]), 1)}
      ${pn('बदलाव', 'Transitions', tbl(['Key', 'से / From', 'तक / To', 'भूमिकाएँ / Roles'], [['set_pending', 'new, in_progress', 'pending', 'Admin roles'], ['start', 'new, pending', 'in_progress', 'Engineers, Admin roles'], ['complete', 'new, pending, in_progress', 'completed', 'Engineers, Admin roles'], ['end', 'completed', 'ended', 'Admin roles'], ['reopen', 'completed, ended', 'reopened', 'Admin roles']]), 1.1)}</div>
    <div class="note2">v1 में केवल New, Pending, Completed, Ended थे। in_progress और reopened v2 के जोड़ हैं। प्रकाशित करने से पहले जाँच होती है: हर स्थिति पहुँच में हो, कोई काम बिना स्थिति के न रहे / v1 had only four statuses. in_progress and reopened are v2 additions. Publishing is validated: every status reachable, no orphaned jobs.</div></div>`);

  // 94 company profile, letterhead and billing template
  shellS('94-sa-company', 'Company, letterhead and bill template', 3, `<div style="flex:1;padding:22px 32px;display:flex;gap:16px;min-height:0">
    <div style="flex:1;display:flex;flex-direction:column;gap:12px">${h1('कंपनी और बिल टेम्पलेट', 'Company profile and bill template')}${wf('कानूनी नाम', 'Legal name', 'Niharika Enterprises', 'doc')}${wf('पता', 'Address', 'सेक्टर 62, नोएडा', 'pin')}${wf('संपर्क', 'Contact', 'service@niharika.example · 98111 00000', 'phone')}<div class="wgrid">${wf('GSTIN', 'GST number', '09ABCDE1234F1Z5', 'doc')}${wf('कर दर', 'Tax rate', 'GST 18% · exclusive', 'rupee')}</div></div>
    <div style="flex:1;display:flex;flex-direction:column;gap:12px"><div style="height:62px"></div><div class="wgrid">${wf('बिल श्रृंखला', 'Bill number series', 'INV-2026-', 'doc')}${wf('वित्त वर्ष', 'Financial year', 'अप्रैल से मार्च / April to March', 'cal')}</div>${wf('शर्तें', 'Terms and notes', 'भुगतान 7 दिन में / Payment within 7 days', 'doc', 70)}<div class="wgrid"><div>${wcap('लेटरहेड', 'Letterhead header and footer')}<div style="border:2px dashed var(--line);border-radius:14px;padding:16px;text-align:center;color:var(--muted)">${I('camera', 22)}<div>चित्र चुनें / Choose images</div></div></div><div>${wcap('हस्ताक्षर और मुहर', 'Signature and stamp')}<div style="border:2px dashed var(--line);border-radius:14px;padding:16px;text-align:center;color:var(--muted)">${I('camera', 22)}<div>चित्र चुनें / Choose image</div></div></div></div><div style="margin-top:auto">${btnP('सेव करें', 'Save')}</div><div class="note2">जारी बिल बदले नहीं जाते, सुधार क्रेडिट नोट से होता है / Issued invoices are immutable, corrections go through credit notes</div></div></div>`);

  // 95 company audit log
  shellS('95-sa-audit', 'Audit log', 4, `<div style="flex:1;padding:22px 32px;display:flex;flex-direction:column;gap:14px;min-height:0">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${h1('ऑडिट लॉग', 'Audit log · logins, approvals, role and config changes, exports, payroll')}<div style="width:200px">${btnO('CSV एक्सपोर्ट', 'Export CSV')}</div></div>
    <div style="display:flex;gap:10px;align-items:center">${srch('खोजें / Search')}${chip('सब / All', true)}${chip('लॉगिन / Logins')}${chip('अनुमोदन / Approvals')}${chip('भूमिका और कॉन्फ़िग / Role and config')}${chip('पेरोल / Payroll')}${chip('एक्सपोर्ट / Exports')}</div>
    ${tbl(['समय / Time', 'किसने / Who', 'क्या / What', 'विवरण / Detail'], [['27 Nov 11:10', 'Super Admin', 'पेरोल / Payroll', 'मोहित शर्मा: एडवांस ₹5,000'], ['27 Nov 10:55', 'Super Admin', 'पेरोल / Payroll', 'अमित कुमार: बोनस ₹500'], ['27 Nov 09:02', 'amit.admin', 'लॉगिन / Login', 'Android · Noida'], ['26 Nov 17:40', 'Super Admin', 'पासवर्ड रीसेट / Password reset', 'दीपक राठौर (अस्थायी)'], ['26 Nov 12:15', 'अंशु गुप्ता', 'आधार देखा / Aadhaar revealed', 'EMP012'], ['25 Nov 10:30', 'Super Admin', 'भूमिका / Role change', 'प्रिया सिंह → Manager'], ['24 Nov 16:00', 'Owner', 'एक्सपोर्ट / Export', 'Jobs report Oct 2026 (PDF)']], 0)}</div>`);

  // 96 security: sessions and MFA
  shellS('96-sa-security', 'Security: sessions and sign-in', 5, `<div style="flex:1;padding:22px 32px;display:flex;gap:16px;min-height:0">
    <div style="flex:1.3;display:flex;flex-direction:column;gap:14px">${h1('सुरक्षा', 'Security · sessions and sign-in')}${pn('मेरे सत्र', 'My sessions', tbl(['डिवाइस / Device', 'अंतिम सक्रिय / Last active', ''], [['Chrome · Windows · Noida', 'अभी / now', pill('ok', 'यह डिवाइस / this device')], ['Android · Pixel 8', '26 Nov 18:20', lk('हटाएँ / Revoke')], ['Chrome · Android', '20 Nov 11:02', lk('हटाएँ / Revoke')]]))}<div style="width:340px">${btnO('सभी अन्य सत्र हटाएँ', 'Sign out all other sessions')}</div></div>
    <div style="flex:1;display:flex;flex-direction:column;gap:14px"><div style="height:62px"></div>${pn('साइन-इन नियम', 'Sign-in rules', `<div style="display:flex;flex-direction:column;gap:12px">${pchk('TOTP ऑथेंटिकेटर (वैकल्पिक, अनुशंसित) / TOTP authenticator (optional, recommended)', 1)}${pchk('पासवर्ड 10+ अक्षर / Password 10+ characters', 1)}${pchk('गलत प्रयासों पर लॉकआउट / Lockout after repeated failures', 1)}</div><div class="note2" style="margin-top:12px">पासवर्ड कभी दिखाया या लॉग नहीं होता। पासवर्ड भूलने पर ईमेल कोड, या Admin का अस्थायी रीसेट / Passwords are never shown or logged. Forgot password uses an email code, or an admin temporary reset.</div>`)}</div></div>`);
}
