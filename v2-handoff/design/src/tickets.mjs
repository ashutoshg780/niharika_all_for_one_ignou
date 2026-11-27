// Job (ticket) lifecycle screens built from the real v1 forms: jobs list, new job, job status, edit job, engineer update, spare parts used, detailed bill.
// Mobile ids 50-77 and 80-89 (stock), web ids 30-41 and 42-46 (stock). See docs/18-job-cycle-screens.md.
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
  scr('50-jb-list', 'Jobs list', { back: true }, `${H('काम की सूची', 'Jobs · Manager sees all, an engineer sees only own jobs')}${tabs('नया 2', 'लंबित 6', 'पूरा 41', 1)}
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
  scr('77-jb-eng-list', 'Engineer jobs list (own jobs only)', { back: true }, `${H('मेरे काम', 'My jobs · Engineer (Field)')}${tabs('लंबित 2', 'पूरा 14', 'बंद 3', 0)}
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
  scr('80-st-stock', 'Stock on hand with pending orders', { back: true }, `${H('स्टॉक', 'Spare parts stock')}${flowStrip(3)}${stockTable(false, 3)}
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
}
