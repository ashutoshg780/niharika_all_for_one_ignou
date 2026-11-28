// Web (desktop) auth screens. Structure follows the first Stitch web design the owner liked
// (left feature panel, status + language bar, card form, stepper, document rows),
// in the current ivory / ink / brass palette.
import { icon, css, CO } from './lib.mjs';
import { approvalWeb } from './approvals.mjs';
import { ticketsWeb } from './tickets.mjs';

const css2 = `
:root[data-theme=light]{--sidebg:#22201C}
:root[data-theme=dark]{--sidebg:#202023}
.w2{width:1280px;height:1000px;display:flex;background:var(--bg);color:var(--ink);overflow:hidden}
.w2 .side{width:480px;background:var(--sidebg);color:#F6F4EE;padding:44px 52px 36px;display:flex;flex-direction:column}
.brandrow{display:flex;align-items:center;gap:16px}
.brandrow img{width:64px;height:64px;border-radius:50%;border:1px solid rgba(255,255,255,.18)}
.brandrow .bn{font-family:'Noto Serif','Noto Serif Devanagari',serif;font-weight:700;font-size:26px;line-height:1.15}
.brandrow .bs{font-size:13px;opacity:.7;margin-top:3px}
.tgbmark{display:flex;align-items:baseline;gap:10px}
.chip{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;margin-top:44px;padding:7px 14px;border:1px solid rgba(255,255,255,.2);border-radius:20px;font-size:13px;color:rgba(246,244,238,.85)}
.w2 .side h2{font-family:'Noto Serif','Noto Serif Devanagari',serif;font-weight:700;font-size:44px;line-height:1.3;margin-top:22px}
.w2 .side .en{font-size:20px;color:#D1A85C;margin-top:12px}
.w2 .side p{font-size:15px;line-height:1.6;color:rgba(246,244,238,.72);margin-top:18px;max-width:400px}
.fc{display:flex;flex-direction:column;gap:14px;margin-top:36px}
.fc .c{display:flex;gap:16px;padding:18px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
.fc .ic{width:44px;height:44px;border-radius:10px;background:rgba(209,168,92,.14);color:#D1A85C;display:flex;align-items:center;justify-content:center;flex:none}
.fc .t{font-weight:700;font-size:16px}.fc .t small{font-weight:400;opacity:.75}
.fc .d{font-size:13.5px;line-height:1.5;color:rgba(246,244,238,.68);margin-top:3px}
.w2 .sf{margin-top:auto;display:flex;justify-content:space-between;font-size:13px;color:rgba(246,244,238,.6);padding-top:20px;border-top:1px solid rgba(255,255,255,.12)}
.wmain{flex:1;display:flex;flex-direction:column;min-width:0}
.tb{height:72px;display:flex;justify-content:space-between;align-items:center;padding:0 40px;font-size:14px;color:var(--muted)}
.tb .st{display:flex;align-items:center;gap:10px}.tb .dot{width:10px;height:10px;border-radius:50%;background:var(--ok)}
.tb .r{display:flex;align-items:center;gap:20px}
.lang{display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--card)}
.lang span{padding:8px 16px;font-size:14px;color:var(--muted)}.lang span.on{background:var(--ink);color:var(--onink);font-weight:600}
.stage{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 40px 8px;gap:18px;min-height:0}
.wcard{width:560px;background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);padding:36px 40px}
.wcard.wide{width:700px}
.wh{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.wh h1{font-family:'Noto Serif','Noto Serif Devanagari',serif;font-size:30px;font-weight:700;line-height:1.3}
.wh span{font-size:19px;color:var(--muted)}
.wp{color:var(--muted);font-size:15px;line-height:1.5;margin-top:8px}
.wf{margin-top:24px;display:flex;flex-direction:column;gap:18px}
.wgrid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.req{color:var(--err)}
.lbl2{display:flex;justify-content:space-between;font-size:14px;font-weight:500;margin-bottom:8px}.lbl2 small{color:var(--muted);font-weight:400}
.wbtn{margin-top:24px;height:54px;border-radius:12px;background:var(--ink);color:var(--onink);display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:16px}
.wbtn.out{background:transparent;color:var(--ink);border:1.5px solid var(--ink);margin-top:0}
.wbtn.off{opacity:.38}
.or{display:flex;align-items:center;gap:14px;color:var(--muted);font-size:14px;margin:18px 0}
.or:before,.or:after{content:"";flex:1;height:1px;background:var(--line)}
.chk{display:flex;align-items:center;justify-content:space-between;font-size:14px;color:var(--muted)}
.chk .l{display:flex;align-items:center}
.box{width:20px;height:20px;border-radius:5px;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;margin-right:10px}
.box svg{width:13px;height:13px;stroke-width:3}
.steps{width:700px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 32px;display:flex;justify-content:space-between}
.stp{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:14px;text-align:center;flex:1}
.stp .n{width:32px;height:32px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;background:var(--bg)}
.stp.done .n{background:var(--ok);border-color:var(--ok);color:#fff}.stp.now .n{border-color:var(--accent);color:var(--accent)}
.stp b{font-weight:600}.stp small{color:var(--muted);display:block;font-size:13px}
.doc{border:1px solid var(--line);border-radius:14px;padding:14px 18px;display:flex;align-items:center;gap:16px;background:var(--bg)}
.doc.bad{border:1.5px solid var(--err);background:color-mix(in srgb,var(--err) 4%,var(--bg))}
.doc .tx{flex:1;min-width:0}.doc .t1{font-weight:600;font-size:15px}.doc .t2{font-size:13px;color:var(--muted);margin-top:2px}
.pillst{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:20px;font-size:13px;font-weight:600;white-space:nowrap}
.pillst svg{width:15px;height:15px}
.pillst.ok{background:color-mix(in srgb,var(--ok) 14%,transparent);color:var(--ok)}
.pillst.err{background:color-mix(in srgb,var(--err) 12%,transparent);color:var(--err)}
.pillst.warn{background:color-mix(in srgb,var(--warn) 16%,transparent);color:var(--warn)}
.bar2{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin-top:8px}.bar2 i{display:block;height:100%;background:var(--accent)}
.dz2{border:1.5px dashed var(--line);border-radius:14px;padding:18px;text-align:center;color:var(--muted);font-size:14px;background:var(--card)}
.dz2.err{border-color:var(--err)}
.note2{background:color-mix(in srgb,var(--warn) 12%,transparent);border:1px solid color-mix(in srgb,var(--warn) 35%,transparent);border-radius:14px;padding:14px 18px;font-size:14px;line-height:1.5}
.note2 .h{font-size:13px;color:var(--muted);display:flex;justify-content:space-between;margin-bottom:4px}
.foot2{height:60px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 40px;color:var(--muted);font-size:13px}
.codes2{display:flex;gap:12px}.codes2 div{flex:1;height:64px;border-radius:12px;border:1px solid var(--line);background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700}
.codes2 div.focus{border:2px solid var(--accent)}
.bk{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:14px;margin-bottom:18px}
.seg{display:flex;gap:6px;margin-bottom:22px}.seg span{flex:1;height:3px;border-radius:2px;background:var(--line)}.seg span.on{background:var(--accent)}
.rules{display:flex;flex-direction:column;gap:6px;font-size:14px}
.sumrow{display:flex;align-items:center;gap:14px;padding:14px 0}.sumrow+.sumrow{border-top:1px solid var(--line)}
.sumrow .k{font-size:13px;color:var(--muted)}.sumrow .v{font-weight:600}
`;

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700&family=Noto+Serif:wght@600;700&display=swap" rel="stylesheet"><style>${css}${css2}</style>`;

const fcard = (ic, hi, en, d) => `<div class="c"><div class="ic">${icon(ic, 22)}</div><div><div class="t">${hi} <small>/ ${en}</small></div><div class="d">${d}</div></div></div>`;

const sideCompany = () => `<aside class="side">
  <div class="brandrow"><img src="${CO.logo}"><div><div class="bn">${CO.name}</div><div class="bs">Powered by TGB MPM</div></div></div>
  <div class="chip">${icon('building', 16)} आपका कार्यक्षेत्र / Your workspace</div>
  <h2>आपका व्यवसाय,<br>एक ही जगह</h2><div class="en">Your business, in one place</div>
  <p>मालिक, मैनेजर और इंजीनियर, सब एक साझा कार्यक्षेत्र में काम करें।</p>
  <div class="fc">${fcard('clip', 'काम और टिकट', 'Jobs and tickets', 'शिकायत से पूरा होने तक हर काम का हिसाब।')}${fcard('box', 'पुर्ज़े और स्टॉक', 'Parts and stock', 'स्टॉक, ऑर्डर और कीमत एक जगह।')}${fcard('doc', 'बिल और रिपोर्ट', 'Billing and reports', 'जॉब से सीधा बिल, रिपोर्ट एक क्लिक में।')}</div>
  <div class="sf"><span>Powered by TGB MPM</span><span>24x7 सहायता / Support</span></div></aside>`;

const sideTgb = () => `<aside class="side">
  <div class="tgbmark"><div class="wm serif" style="font-size:44px;color:#F6F4EE">TGB <i style="color:#D1A85C;font-style:normal">MPM</i></div></div>
  <div class="chip">${icon('shield', 16)} TGB कंसोल / TGB console</div>
  <h2>कंपनियाँ और खाते,<br>एक कंसोल से</h2><div class="en">Tenant management for TGB staff</div>
  <p>केवल TGB स्टाफ़ के लिए। हर लॉगिन के लिए सुरक्षा कोड ज़रूरी है।</p>
  <div class="fc">${fcard('building', 'कंपनियाँ', 'Companies', 'नई कंपनी बनाएँ, ब्रांड और मॉड्यूल चुनें।')}${fcard('users', 'खाते और रीसेट', 'Accounts and resets', 'पासवर्ड रीसेट और खातों की जाँच।')}${fcard('doc', 'ऑडिट', 'Audit log', 'हर बदलाव का रिकॉर्ड।')}</div>
  <div class="sf"><span>Built by TGB</span><span>MFA required</span></div></aside>`;

const topbar = () => `<div class="tb"><div class="st"><span class="dot"></span><span>सिस्टम चालू / All systems normal</span></div><div class="r"><span>${icon('search', 16)}</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>`;
const footer = () => `<div class="foot2"><span>TGB MPM · सुरक्षित पोर्टल / Secure portal</span><span>गोपनीयता / Privacy &nbsp;·&nbsp; शर्तें / Terms &nbsp;·&nbsp; सहायता / Help</span></div>`;

const page = (theme, side, stage) => `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2">${side}<main class="wmain">${topbar()}<div class="stage">${stage}</div>${footer()}</main></div></body></html>`;

const lbl = (hi, en, req, extra = '') => `<div class="lbl2"><span><b>${hi}</b> <small>(${en})</small>${req ? ' <span class="req">*</span>' : ''}</span>${extra}</div>`;
const fld = ({ hi, en, req = true, ph, v, ic, pw, focus, chev, extra }) => `<div>${lbl(hi, en, req, extra)}<div class="field${focus ? ' focus' : ''}">${ic ? icon(ic) : ''}<span class="${v ? 'v' : 'ph'}">${v || ph || ''}</span>${pw ? icon('eyeoff') : ''}${chev ? icon('chev') : ''}</div></div>`;
const wbtn = (hi, en, cls = '', arrow = true) => `<div class="wbtn ${cls}">${hi} <span style="font-weight:500;opacity:.8">(${en})</span>${arrow ? icon('chev') : ''}</div>`;
const link = (t) => `<span class="link">${t}</span>`;
const head = (hi, en, p) => `<div class="wh"><h1>${hi}</h1><span>${en}</span></div>${p ? `<p class="wp">${p}</p>` : ''}`;
const steps = (n) => {
  const defs = [['विवरण', 'Details'], ['दस्तावेज़', 'Documents'], ['सत्यापन', 'Verification']];
  return `<div class="steps">${defs.map((d, i) => `<div class="stp ${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}"><div class="n">${i + 1 < n ? icon('check', 16) : i + 1}</div><div><b>चरण ${i + 1}: ${d[0]}</b><small>Step ${i + 1}: ${d[1]}</small></div></div>`).join('')}</div>`;
};
const seg = (n, of) => `<div class="seg">${Array.from({ length: of }, (_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>`;
const back = (t = 'वापस / Back') => `<div class="bk">${icon('chevl', 18)} ${t}</div>`;

export function webScreens(theme) {
  const W = [];
  const add = (id, title, side, stage) => W.push({ id, title, html: page(theme, side, stage) });
  const S = sideCompany();

  add('01-login', 'Login', S, `<div class="mut" style="font-size:13px;display:flex;align-items:center;gap:8px;color:var(--muted)">${icon('lock', 16)} niharika.tgbagupta.com</div>
    <div class="wcard">${head('लॉग इन', 'Log in', 'अपनी कंपनी के कार्यक्षेत्र में प्रवेश करें / Sign in to your company workspace')}
      <div class="wf">${fld({ hi: 'मोबाइल या ईमेल', en: 'Mobile or email', ph: '98765 43210 या name@example.com', ic: 'user' })}
      ${fld({ hi: 'पासवर्ड', en: 'Password', ph: '••••••••••', ic: 'lock', pw: true, extra: link('पासवर्ड भूल गए? / Forgot?') })}
      <div class="chk"><span class="l"><span class="box">${icon('check')}</span>मुझे याद रखें / Remember me</span><span>30 दिन / days</span></div></div>
      ${wbtn('लॉग इन करें', 'Log in')}<div class="or">या / or</div>${wbtn('नया खाता बनाएँ', 'Create account', 'out', false)}</div>`);

  add('02-signup-1-details', 'Create account: details', S, `${steps(1)}<div class="wcard wide">${head('खाता बनाएँ', 'Create account', 'आपकी जानकारी और पासवर्ड / Your details and a password')}
    <div class="wf"><div class="wgrid">${fld({ hi: 'पूरा नाम', en: 'Full name', ph: 'उदा. अमित कुमार', ic: 'user', focus: true })}${fld({ hi: 'मोबाइल नंबर', en: 'Mobile number', ph: '98765 43210', ic: 'phone' })}
      ${fld({ hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail' })}${fld({ hi: 'आपकी भूमिका', en: 'Your role', v: 'फील्ड इंजीनियर', ic: 'id', chev: true })}
      ${fld({ hi: 'पासवर्ड', en: 'Password', ph: '••••••••••', ic: 'lock', pw: true })}${fld({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true })}</div>
      <div class="rules"><span class="ok">${icon('check', 15)} कम से कम 10 अक्षर / 10 characters</span><span class="mut">${icon('check', 15)} एक बड़ा अक्षर और एक संख्या / One capital letter and one number</span></div></div>
    ${wbtn('आगे: ईमेल की पुष्टि', 'Next: verify email')}<div class="center" style="margin-top:16px;text-align:center;color:var(--muted);font-size:14px">पहले से खाता है? ${link('लॉग इन / Log in')}</div></div>`);


  // error states from the old app's messages: incorrect password, account does not exist, phone already registered, passwords do not match
  const errw = (hi, en) => `<div style="display:flex;gap:8px;align-items:center;color:var(--err);font-size:14px;font-weight:600">${icon('warn', 18)}<span>${hi}<span style="font-weight:400"> / ${en}</span></span></div>`;
  const fe = (o) => fld(o).replace('class="field', 'style="border:2px solid var(--err)" class="field');
  add('24-login-wrong-password', 'Login: incorrect password', S, `<div class="mut" style="font-size:13px;display:flex;align-items:center;gap:8px;color:var(--muted)">${icon('lock', 16)} niharika.tgbagupta.com</div>
    <div class="wcard">${head('लॉग इन', 'Log in', 'अपनी कंपनी के कार्यक्षेत्र में प्रवेश करें / Sign in to your company workspace')}
      <div class="wf">${fld({ hi: 'मोबाइल या ईमेल', en: 'Mobile or email', v: '98765 43210', ic: 'user' })}${fe({ hi: 'पासवर्ड', en: 'Password', v: '••••••••', ic: 'lock', pw: true, extra: link('पासवर्ड भूल गए? / Forgot?') })}${errw('पासवर्ड गलत है', 'Incorrect password')}</div>
      ${wbtn('फिर कोशिश करें', 'Try again')}<div class="or">या / or</div>${wbtn('नया खाता बनाएँ', 'Create account', 'out', false)}</div>`);
  add('25-login-no-account', 'Login: account does not exist', S, `<div class="mut" style="font-size:13px;display:flex;align-items:center;gap:8px;color:var(--muted)">${icon('lock', 16)} niharika.tgbagupta.com</div>
    <div class="wcard">${head('लॉग इन', 'Log in', 'अपनी कंपनी के कार्यक्षेत्र में प्रवेश करें / Sign in to your company workspace')}
      <div class="wf">${fe({ hi: 'मोबाइल या ईमेल', en: 'Mobile or email', v: '91234 56789', ic: 'user' })}${fld({ hi: 'पासवर्ड', en: 'Password', v: '••••••••', ic: 'lock', pw: true })}${errw('यह खाता नहीं मिला', 'Account does not exist')}</div>
      ${wbtn('नया खाता बनाएँ', 'Create account')}<div class="or">या / or</div>${wbtn('नंबर बदलें', 'Change number', 'out', false)}</div>`);
  add('26-signup-phone-exists', 'Create account: phone already registered', S, `${steps(1)}<div class="wcard wide">${head('खाता बनाएँ', 'Create account', 'आपकी जानकारी और पासवर्ड / Your details and a password')}
    <div class="wf"><div class="wgrid">${fld({ hi: 'पूरा नाम', en: 'Full name', v: 'अमित कुमार', ic: 'user' })}${fe({ hi: 'मोबाइल नंबर', en: 'Mobile number', v: '98765 43210', ic: 'phone' })}
      ${fld({ hi: 'ईमेल', en: 'Email', v: 'amit@example.com', ic: 'mail' })}${fld({ hi: 'आपकी भूमिका', en: 'Your role', v: 'फील्ड इंजीनियर', ic: 'id', chev: true })}</div>${errw('यह नंबर पहले से पंजीकृत है', 'Phone number already registered')}<div>${link('लॉग इन करें / Log in instead')}</div></div>
    ${wbtn('आगे: ईमेल की पुष्टि', 'Next: verify email')}</div>`);
  add('27-signup-password-mismatch', 'Create account: passwords do not match', S, `${steps(1)}<div class="wcard wide">${head('खाता बनाएँ', 'Create account', 'आपकी जानकारी और पासवर्ड / Your details and a password')}
    <div class="wf"><div class="wgrid">${fld({ hi: 'पासवर्ड', en: 'Password', v: '••••••••••••', ic: 'lock', pw: true })}${fe({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', v: '••••••••••', ic: 'lock', pw: true })}</div>${errw('पासवर्ड मेल नहीं खाते', 'Passwords do not match')}
      <div class="rules"><span class="ok">${icon('check', 15)} कम से कम 10 अक्षर / 10 characters</span><span class="ok">${icon('check', 15)} एक बड़ा अक्षर और एक संख्या / One capital letter and one number</span></div></div>
    ${wbtn('आगे: ईमेल की पुष्टि', 'Next: verify email')}</div>`);

  add('03-signup-email-code', 'Verify email', S, `${steps(1)}<div class="wcard">${back()}${head('ईमेल पर कोड भेजा गया', 'Check your email', '6 अंकों का कोड ra***@gmail.com पर भेजा गया / 6-digit code sent to ra***@gmail.com')}
    <div class="wf"><div class="codes2"><div class="focus">4</div><div>2</div><div></div><div></div><div></div><div></div></div><div class="chk"><span>कोड नहीं मिला? / No code?</span><span>फिर भेजें 00:30 / Resend in 00:30</span></div></div>${wbtn('जाँचें', 'Verify')}</div>`);

  add('04-documents', 'Documents', S, `${steps(2)}<div class="wcard wide">${head('दस्तावेज़ अपलोड करें', 'Upload documents', 'आपकी कंपनी का एडमिन इन्हें जाँचेगा / Your company admin will check these')}
    <div class="wf" style="gap:12px">
      <div class="doc"><span class="ok">${icon('user', 26)}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो <span class="mut" style="font-weight:400">(Passport photo)</span></div><div class="t2">passport_photo_amit.jpg · 2.4 MB</div></div><span class="pillst ok">${icon('check')} जुड़ गया / Uploaded</span><span class="link">देखें / View</span></div>
      <div class="doc"><span class="mut">${icon('id', 26)}</span><div class="tx"><div class="t1">पहचान पत्र <span class="mut" style="font-weight:400">(ID proof: Aadhaar, PAN or licence)</span></div><div class="t2">aadhaar_front.pdf · 3.8 MB</div><div class="bar2"><i style="width:72%"></i></div></div><span class="pillst warn">${icon('clock')} 72%</span></div>
      <div class="doc" style="display:block"><div style="display:flex;align-items:center;gap:16px"><span class="mut">${icon('home', 26)}</span><div class="tx"><div class="t1">पते का प्रमाण <span class="mut" style="font-weight:400">(Address proof)</span></div><div class="t2">बिजली बिल, किराया समझौता या पासबुक / Bill, rent agreement or passbook</div></div><span class="pillst warn">ज़रूरी / Required</span></div>
        <div class="dz2" style="margin-top:12px">${icon('upload', 20)} फ़ाइल यहाँ खींचें या चुनें / Drag a file here or choose</div></div></div>
    ${wbtn('जाँच के लिए भेजें', 'Submit for review', 'off')}</div>`);

  add('05-waiting', 'Waiting for approval', S, `${steps(3)}<div class="wcard wide">${head('आवेदन जाँच में है', 'Under review', 'आपका एडमिन आपके दस्तावेज़ देख रहा है / Your admin is checking your documents')}
    <div class="tl" style="margin-top:26px"><div><span class="dot done">${icon('check', 14)}</span><span><b>जमा हुआ</b><small>Submitted · 24 Nov, 10:30</small></span></div><div><span class="dot now"></span><span><b>जाँच जारी</b><small>Under review</small></span></div><div><span class="dot"></span><span><b>मंज़ूरी</b><small>ईमेल और नोटिफ़िकेशन आएगा / You will get an email and a notification</small></span></div></div>
    <div style="border-top:1px solid var(--line);margin-top:6px"><div class="sumrow"><span class="mut">${icon('user')}</span><div><div class="k">नाम / Name</div><div class="v">अमित कुमार · फील्ड इंजीनियर</div></div></div><div class="sumrow"><span class="mut">${icon('doc')}</span><div><div class="k">संदर्भ / Reference</div><div class="v">APP-2026-0412</div></div></div></div>
    <div style="display:flex;gap:14px;margin-top:20px"><div style="flex:1">${wbtn('स्थिति देखें', 'Check status', 'out', false)}</div><div style="flex:1">${wbtn('लॉग आउट', 'Log out', 'out', false)}</div></div></div>`);

  add('06-needs-changes', 'Needs changes', S, `<div class="wcard wide" style="padding:30px 36px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start"><div style="display:flex;gap:16px;align-items:center"><span class="warn">${icon('warn', 40)}</span><div>${head('आवेदन में बदलाव ज़रूरी', 'Changes needed')}<div class="wp" style="margin-top:4px">संदर्भ / Ref: APP-2026-0412</div></div></div><span class="pillst warn">प्रयास 1 / 3 · Attempt 1 of 3</span></div>
    <div class="note2" style="margin-top:20px"><div class="h"><span>एडमिन का संदेश / Admin's note</span><span>आज 11:20</span></div>"पहचान पत्र की फ़ोटो धुंधली है, कृपया साफ़ फ़ोटो भेजें।"<div class="mut" style="font-size:13px;margin-top:2px">ID photo is blurry, please upload a clear one.</div></div>
    <div style="margin-top:18px;font-weight:600">दस्तावेज़ की स्थिति <span class="mut" style="font-weight:400">/ Document status</span></div>
    <div class="wf" style="gap:10px;margin-top:12px">
      <div class="doc"><span class="ok">${icon('user', 24)}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div></div><span class="pillst ok">${icon('check')} स्वीकृत / Accepted</span></div>
      <div class="doc bad" style="display:block"><div style="display:flex;align-items:center;gap:16px"><span class="err">${icon('id', 24)}</span><div class="tx"><div class="t1">पहचान पत्र</div><div class="t2 err">अस्वीकृत: धुंधली फ़ोटो / Rejected: blurry</div></div><span class="pillst err">${icon('x')} बदलें / Replace</span></div><div class="dz2 err" style="margin-top:12px">${icon('upload', 20)} नई फ़ाइल यहाँ खींचें या चुनें / Drag a new file here or choose</div></div>
      <div class="doc"><span class="ok">${icon('home', 24)}</span><div class="tx"><div class="t1">पते का प्रमाण</div></div><span class="pillst ok">${icon('check')} स्वीकृत / Accepted</span></div></div>
    <div class="chk" style="margin-top:16px"><span class="l"><span class="box">${icon('check')}</span>मैं पुष्टि करता/करती हूँ कि नया दस्तावेज़ साफ़ और सही है / I confirm the new document is clear and valid</span></div>
    ${wbtn('दोबारा जमा करें', 'Resubmit')}</div>`);

  add('07-approved', 'Approved', S, `<div class="wcard"><div class="ok" style="color:var(--ok)">${icon('check', 44)}</div><div style="margin-top:14px">${head('आपका खाता तैयार है', 'Your login is ready', 'आपके एडमिन ने आपको मंज़ूरी दे दी है / Your admin has approved you')}</div>
    <div style="margin-top:18px;border-top:1px solid var(--line)"><div class="sumrow"><span class="mut">${icon('building')}</span><div><div class="k">कंपनी / Company</div><div class="v">${CO.name}</div></div></div><div class="sumrow"><span class="mut">${icon('user')}</span><div><div class="k">भूमिका / Role</div><div class="v">फील्ड इंजीनियर</div></div></div></div>
    ${wbtn('लॉग इन', 'Log in')}<div class="wp" style="text-align:center;margin-top:14px">वही पासवर्ड इस्तेमाल करें जो आपने बनाया था / Use the password you created</div></div>`);

  const fp = (n, id, title, hi, en, p, body, b) => add(id, title, S, `<div class="wcard">${back('लॉग इन पर वापस / Back to log in')}${seg(n, 3)}${head(hi, en, p)}<div class="wf">${body}</div>${wbtn(b[0], b[1])}</div>`);
  fp(1, '08-forgot-1-email', 'Forgot password 1', 'पासवर्ड भूल गए?', 'Forgot password', 'अपना रजिस्टर्ड ईमेल डालें, हम कोड भेजेंगे / Enter your registered email and we will send a code',
    `${fld({ hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail', focus: true })}<div class="wp" style="margin:0">ईमेल नहीं है? अपने एडमिन से पासवर्ड रीसेट करवाएँ / No email? Ask your admin to reset it</div>`, ['कोड भेजें', 'Send code']);
  fp(2, '09-forgot-2-code', 'Forgot password 2', 'कोड डालें', 'Enter code', '6 अंकों का कोड ra***@gmail.com पर भेजा गया / 6-digit code sent to ra***@gmail.com',
    `<div class="codes2"><div class="focus">7</div><div>1</div><div>4</div><div></div><div></div><div></div></div><div class="chk"><span>10 मिनट तक मान्य / Valid for 10 minutes</span><span>फिर भेजें 00:30 / Resend in 00:30</span></div>`, ['जाँचें', 'Verify']);
  fp(3, '10-forgot-3-password', 'Forgot password 3', 'नया पासवर्ड', 'New password', 'ऐसा पासवर्ड चुनें जो पहले इस्तेमाल न किया हो / Choose a password you have not used before',
    `${fld({ hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true })}${fld({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true })}`, ['पासवर्ड बदलें', 'Change password']);
  add('11-forgot-done', 'Password changed', S, `<div class="wcard"><div style="color:var(--ok)">${icon('check', 44)}</div><div style="margin-top:14px">${head('पासवर्ड बदल गया', 'Password changed', 'नए पासवर्ड से लॉग इन करें / Log in with your new password')}</div><div class="wp">सुरक्षा के लिए बाकी डिवाइस से आप लॉग आउट हो गए हैं / You were signed out of other devices</div>${wbtn('लॉग इन', 'Log in')}</div>`);
  add('12-temp-password', 'Temporary password', S, `<div class="wcard">${head('नया पासवर्ड रखें', 'Set a new password', 'आपके एडमिन ने अस्थायी पासवर्ड दिया है / Your admin gave you a temporary password')}
    <div class="wf">${fld({ hi: 'अस्थायी पासवर्ड', en: 'Temporary password', ph: '••••••', ic: 'key', pw: true })}${fld({ hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true })}${fld({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true })}</div>${wbtn('सेव करें', 'Save and continue')}</div>`);
  add('13-session-expired', 'Session expired', S, `<div class="wcard"><div style="color:var(--muted)">${icon('clock', 44)}</div><div style="margin-top:14px">${head('सेशन खत्म हो गया', 'Session expired', 'आपकी सुरक्षा के लिए आप लॉग आउट हो गए / You were logged out for your safety')}</div>${wbtn('फिर से लॉग इन', 'Log in again')}</div>`);

  const T = sideTgb();
  add('14-master-login', 'TGB master login', T, `<div class="wcard">${head('TGB मास्टर लॉग इन', 'Master login', 'केवल TGB स्टाफ़ के लिए / For TGB staff only')}<div class="wf">${fld({ hi: 'ईमेल', en: 'Email', ph: 'admin@tgbagupta.com', ic: 'mail' })}${fld({ hi: 'पासवर्ड', en: 'Password', ph: '••••••••••', ic: 'lock', pw: true })}</div>${wbtn('आगे', 'Continue')}</div>`);
  add('15-master-mfa', 'TGB master MFA', T, `<div class="wcard">${back()}${head('सुरक्षा कोड डालें', 'Enter your security code', 'अपने ऑथेंटिकेटर ऐप का 6 अंकों का कोड / The 6-digit code from your authenticator app')}<div class="wf"><div class="codes2"><div class="focus">3</div><div>8</div><div>0</div><div></div><div></div><div></div></div></div>${wbtn('जाँचें', 'Verify')}<div class="center" style="text-align:center;margin-top:16px">${link('रिकवरी कोड इस्तेमाल करें / Use a recovery code')}</div></div>`);

  // verifier queue (admin app, no marketing panel)
  const people = [['अमित कुमार', '98765 43210', 'Field engineer', '24 Nov, 10:30', '2/3', 'Waiting', true], ['सुनीता देवी', '98111 22334', 'Manager', '24 Nov, 09:10', '3/3', 'Waiting'], ['राहुल वर्मा', '99887 76655', 'Workshop engineer', '23 Nov, 17:42', '3/3', 'Changes asked'], ['प्रिया सिंह', '97654 32109', 'Admin', '23 Nov, 15:05', '3/3', 'Waiting'], ['मोहित शर्मा', '98123 45670', 'Field engineer', '23 Nov, 11:20', '1/3', 'Waiting'], ['रीना गुप्ता', '96543 21098', 'Workshop engineer', '22 Nov, 18:30', '3/3', 'Waiting'], ['विकास यादव', '95432 10987', 'Field engineer', '22 Nov, 12:15', '2/3', 'Waiting']];
  const stat = (n, hi, en, tone) => `<div class="card" style="flex:1;padding:16px 18px;border-radius:16px"><div style="font-size:28px;font-weight:700;color:var(--${tone})">${n}</div><div style="font-size:13px;color:var(--muted);margin-top:2px">${hi} / ${en}</div></div>`;
  const av = (t, s = 36) => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:var(--var);display:flex;align-items:center;justify-content:center;font-family:'Noto Serif','Noto Serif Devanagari',serif;font-weight:700;font-size:${Math.round(s * .45)}px;flex:none">${t}</div>`;
  const th = (t) => `<th style="text-align:left;font-weight:500;color:var(--muted);padding:12px 16px;border-bottom:1px solid var(--line);font-size:13px">${t}</th>`;
  const td = 'padding:12px 16px;border-bottom:1px solid var(--line)';
  const chip = (t, on) => `<span style="padding:7px 14px;border-radius:20px;font-size:13px;font-weight:600;${on ? 'background:var(--ink);color:var(--onink)' : 'border:1px solid var(--line);color:var(--muted);background:var(--card)'}">${t}</span>`;
  W.push({ id: '16-approve-users', title: 'Approve new users', html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">${CO.name}</span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="st" style="display:flex;align-items:center;gap:8px"><span class="dot" style="width:9px;height:9px;border-radius:50%;background:var(--ok)"></span>सिस्टम चालू / All normal</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>
    <div style="display:flex;flex:1;min-height:0">
      <div style="flex:1.25;padding:26px 32px;display:flex;flex-direction:column;gap:18px;min-width:0">
        <div><h1 class="serif" style="font-size:28px;font-weight:700">नए खातों की जाँच</h1><p style="margin-top:4px;color:var(--muted)">New accounts waiting for your review</p></div>
        <div style="display:flex;gap:14px">${stat(5, 'प्रतीक्षा में', 'Waiting', 'warn')}${stat(1, 'बदलाव माँगे', 'Changes asked', 'err')}${stat(3, 'सुपर एडमिन को भेजे', 'Sent to Super Admin', 'ok')}</div>
        <div style="display:flex;gap:10px;align-items:center"><div class="field" style="flex:1;height:44px;border-radius:12px">${icon('search', 18)}<span class="ph">नाम या मोबाइल खोजें</span></div>${chip('सभी / All', true)}${chip('प्रतीक्षा में / Waiting')}${chip('बदलाव / Changes')}</div>
        <div class="card" style="overflow:hidden;border-radius:16px"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr>${th('नाम / Name')}${th('भूमिका / Role')}${th('जमा / Submitted')}${th('दस्तावेज़ / Docs')}${th('स्थिति / Status')}</tr>${people.map(r => `<tr style="${r[6] ? 'background:var(--var)' : ''}"><td style="${td}"><div style="display:flex;align-items:center;gap:12px">${av(r[0][0])}<div><b>${r[0]}</b><div style="font-size:12px;color:var(--muted)">${r[1]}</div></div></div></td><td style="${td}">${r[2]}</td><td style="${td}">${r[3]}</td><td style="${td}">${r[4]}</td><td style="${td}"><span class="pillst ${r[5] === 'Waiting' ? 'warn' : 'err'}">${r[5]}</span></td></tr>`).join('')}</table></div>
      </div>
      <div style="width:480px;border-left:1px solid var(--line);padding:26px 30px;display:flex;flex-direction:column;gap:16px;flex:none">
        <div style="display:flex;gap:14px;align-items:center">${av('अ', 56)}<div><div class="serif" style="font-size:22px;font-weight:700">अमित कुमार</div><div style="color:var(--muted);font-size:14px">+91 98765 43210 · amit@example.com</div></div></div>
        <div style="display:flex;gap:12px"><div style="flex:1">${lbl('भूमिका', 'Role to assign', false)}<div class="field" style="height:48px;border-radius:12px"><span class="v">फील्ड इंजीनियर</span>${icon('chev')}</div></div><div style="flex:1">${lbl('जमा', 'Submitted', false)}<div class="field" style="height:48px;border-radius:12px"><span class="v">24 Nov, 10:30 · 1/3</span></div></div></div>
        <div style="display:flex;gap:8px">${chip('पासपोर्ट फ़ोटो')}${chip('पहचान पत्र', true)}${chip('पते का प्रमाण')}</div>
        <div style="height:190px;border-radius:16px;background:var(--var);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--muted)">${icon('id', 52)}<div style="font-size:13px">aadhaar_front.pdf · 3.8 MB</div><div style="display:flex;gap:8px"><span class="pillst ok">${icon('check')} साफ़ / Clear</span><span class="link" style="font-size:13px">बड़ा करें / Zoom</span></div></div>
        <div class="card" style="border-radius:16px;overflow:hidden"><div class="row" style="padding:12px 16px"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div></div><span class="pillst ok">स्वीकृत</span></div><div class="row" style="padding:12px 16px"><span class="warn">${icon('clock')}</span><div class="tx"><div class="t1">पहचान पत्र</div><div class="t2">देख रहे हैं / Reviewing</div></div><span class="link" style="font-size:13px">स्वीकार / Accept</span></div><div class="row" style="padding:12px 16px"><span class="mut">${icon('home')}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2">जाँच बाकी / Not reviewed</div></div><span class="link" style="font-size:13px">देखें / View</span></div></div>
        <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px"><div class="wbtn" style="margin:0">जाँच पूरी, सुपर एडमिन को भेजें <span style="font-weight:500;opacity:.8">(Verify &amp; send to Super Admin)</span></div><div class="wbtn out" style="height:50px">बदलाव माँगें / Ask for changes</div><div style="text-align:center;color:var(--err);font-size:14px">अस्वीकार करें / Reject</div></div>
      </div></div></div></body></html>` });
  approvalWeb({ theme, W, HEAD, CO, chip, stat, th, td, page, sideCompany });
  ticketsWeb({ theme, W, HEAD, CO, chip, stat, th, td, page, sideCompany });
  return W;
}
