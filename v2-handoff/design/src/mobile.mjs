// Mobile auth screens (Android = Material 3 Expressive, iOS = Liquid Glass).
// Structure follows the web design the owner approved: status + language row, card forms,
// a three-phase stepper, document rows, attempt pill and admin note.
import { approvalMobile } from './approvals.mjs';
import { ticketsMobile, withNav } from './tickets.mjs';
import { icon, head, top, prog, field, fieldList, btn, coMark, coBig, CO } from './lib.mjs';

const wm = (size) => `<div class="wm serif" style="font-size:${size}px">TGB <i>MPM</i></div>`;
const logoImg = (theme, h) => `<img class="logo" src="../../assets/tgb_logo_${theme === 'dark' ? 'dark' : 'light'}.png" style="height:${h}px;border-radius:10px">`;
const link = (t) => `<span class="link">${t}</span>`;
const statusRow = () => `<div class="status-row"><span class="st"><i class="dot"></i>सिस्टम चालू / All normal</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div>`;
const phases = (n) => {
  const d = [['विवरण', 'Details'], ['दस्तावेज़', 'Documents'], ['सत्यापन', 'Verification']];
  return `<div class="mph-wrap">${d.map((x, i) => `<div class="mph ${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}"><div class="n">${i + 1 < n ? icon('check', 15) : i + 1}</div><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}</div>`;
};
const rules = (a, b, c) => `<div style="display:flex;flex-direction:column;gap:6px;font-size:13px;margin-top:14px"><span class="ok">${icon('check', 15)} ${a}</span><span class="ok">${icon('check', 15)} ${b}</span><span class="mut">${icon('check', 15)} ${c}</span></div>`;

const cookie = (R = 44, n = 10, amp = 3.6) => { let d = ''; for (let i = 0; i <= 140; i++) { const t = (i / 140) * 2 * Math.PI; const r = R + amp * Math.cos(n * t); d += (i ? 'L' : 'M') + (50 + r * Math.cos(t)).toFixed(2) + ' ' + (50 + r * Math.sin(t)).toFixed(2); } return d + 'Z'; };
const COOKIE = cookie();
const TONE = { accent: 'var(--accent)', ok: 'var(--ok)', muted: 'var(--muted)' };
const heroOf = (p, ic, tone) => p === 'ios'
  ? `<div class="hg" style="color:${TONE[tone]}">${icon(ic, 40)}</div>`
  : `<div class="hero" style="position:relative;width:104px;height:104px"><svg viewBox="0 0 100 100" width="104" height="104"><path d="${COOKIE}" fill="color-mix(in srgb, ${TONE[tone]} 22%, var(--card))"/></svg><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:${TONE[tone]}">${icon(ic, 40)}</div></div>`;

export function mobileScreens(p, theme) {
  const S = [];
  const add = (id, title, html) => S.push({ id, title, html });
  const std = (o, body, act) => `${top(p, { back: o.back !== false, step: o.step || '', co: o.co !== false })}${body}${act ? `<div class="actions">${act}</div>` : ''}`;
  const cardFields = (list, extra = '') => p === 'ios'
    ? `<div style="margin-top:18px">${fieldList(p, list)}${extra}</div>`
    : `<div class="card" style="margin-top:18px;padding:18px;display:flex;flex-direction:column;gap:16px">${fieldList(p, list)}${extra}</div>`;
  const card = (inner, style = '') => `<div class="card" style="${style}">${inner}</div>`;

  // 01 splash (TGB MPM only)
  const wave = '<svg width="150" height="14" viewBox="0 0 150 14"><path d="M0 7 Q9.4 0 18.75 7 T37.5 7 T56.25 7 T75 7 T93.75 7 T112.5 7 T131.25 7 T150 7" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/></svg>';
  const bar = '<div style="width:120px;height:4px;border-radius:2px;background:var(--line);margin:0 auto;overflow:hidden"><div style="width:55%;height:100%;background:var(--accent)"></div></div>';
  add('01-splash', 'Splash', `<div class="splash" style="position:absolute;inset:0">
    <div style="margin-top:-24px;text-align:center">${wm(50)}<div style="color:var(--muted);margin-top:8px;font-size:15px">Multi-Platform Management</div></div>
    <div style="position:absolute;bottom:60px;left:0;right:0;text-align:center;color:var(--muted)">
      <div style="margin-bottom:26px">${p === 'android' ? wave : bar}</div>
      <div style="font-size:12px;font-weight:500;margin-bottom:6px">Built by TGB</div>${logoImg(theme, 72)}</div></div>`);

  // 02 find company
  add('02-find-company', 'Find your company', `${statusRow()}<div style="margin-top:6px">${wm(24)}</div>${head('अपनी कंपनी खोजें', 'Enter the code your company gave you')}
    ${cardFields([{ hi: 'कंपनी कोड', en: 'Company code', v: 'NE-1024', ic: 'building', focus: true }])}
    ${card(`<div style="display:flex;align-items:center;gap:14px;padding:14px"><img src="${CO.logo}" style="width:48px;height:48px;border-radius:50%;border:1px solid var(--line)"><div style="flex:1"><div style="font-weight:700;font-size:16px">${CO.name}</div><div class="mut" style="font-size:13px">आपकी कंपनी मिल गई / Company found</div></div><span class="ok">${icon('check')}</span></div>`, 'margin-top:14px')}
    <div class="note">कोड नहीं है? अपने एडमिन से पूछें / Don't have it? Ask your admin</div>
    <div class="actions">${btn('आगे', 'Next')}</div>`);

  // 03 language
  add('03-language', 'Language', std({ back: false }, `${head('अपनी भाषा चुनें', 'Choose your language')}
    <div class="body" style="gap:14px"><div class="choice sel"><div class="big">अ</div><div class="tx">हिन्दी<small>Hindi</small></div><div class="radio on"></div></div>
    <div class="choice"><div class="big">A</div><div class="tx">English<small>अंग्रेज़ी</small></div><div class="radio"></div></div></div>
    <div class="note">आप इसे बाद में बदल सकते हैं / You can change this later</div>`, btn('आगे', 'Continue')));

  // 04-06 intro
  const intro = (n, ic, hi, en, line, ct, cen, cd, last) => `<div style="display:flex;justify-content:space-between;height:44px;align-items:center">${coMark()}<span class="link" style="${last ? 'visibility:hidden' : ''}">छोड़ें / Skip</span></div>
    <div style="margin-top:30px">${heroOf(p, ic, 'accent')}</div><h1 class="h1" style="font-size:34px;margin-top:22px">${hi}</h1><p class="sub">${en}</p><p class="sub" style="margin-top:12px">${line}</p>
    ${card(`<div class="fcard"><div class="ic">${icon(ic, 22)}</div><div><div class="t">${ct} <small>/ ${cen}</small></div><div class="d">${cd}</div></div></div>`, 'margin-top:28px;padding:0')}
    <div class="actions"><div style="display:flex;justify-content:center;gap:8px;margin-bottom:6px">${[1, 2, 3].map(i => `<span style="height:6px;width:${i === n ? 22 : 6}px;border-radius:3px;background:${i === n ? 'var(--accent)' : 'var(--line)'}"></span>`).join('')}</div>${btn(last ? 'शुरू करें' : 'आगे', last ? 'Get started' : 'Next')}</div>`;
  add('04-intro-1', 'Intro 1', intro(1, 'clip', 'हर काम का हिसाब, एक जगह', 'Every job, from complaint to completion', 'नया काम बनाएँ, इंजीनियर चुनें, स्थिति देखें।', 'काम और टिकट', 'Jobs and tickets', 'शिकायत से पूरा होने तक हर काम का हिसाब।'));
  add('05-intro-2', 'Intro 2', intro(2, 'cloud', 'बिना इंटरनेट भी काम करें', 'Works even without internet', 'फ़ोटो और आवाज़ के साथ काम अपडेट करें।', 'ऑफ़लाइन मोड', 'Offline mode', 'नेटवर्क आते ही सब अपने आप सिंक हो जाता है।'));
  add('06-intro-3', 'Intro 3', intro(3, 'box', 'पुर्ज़े और बिल, साफ़ हिसाब', 'Spare parts and bills, kept clear', 'जॉब में लगे पुर्ज़े दर्ज करें, स्टॉक सही रखें।', 'पुर्ज़े और बिल', 'Parts and billing', 'जॉब से सीधा बिल, रिपोर्ट एक क्लिक में।', true));

  // 07 login
  const loginFields = (inner => p === "ios" ? inner : `<div style="display:flex;flex-direction:column;gap:16px">${inner}</div>`)(fieldList(p, [{ hi: 'मोबाइल नंबर', en: 'Mobile number', ph: '+91 98765 43210', ic: 'phone' }, { hi: 'पासवर्ड', en: 'Password', ph: '••••••••', ic: 'lock', pw: true }]));
  const loginBody = `${loginFields}
    <div class="chk" style="margin-top:14px"><span class="l"><span class="box">${icon('check')}</span>याद रखें / Remember</span>${link('भूल गए? / Forgot?')}</div>`;
  add('07-login', 'Login', `${statusRow()}<div style="margin-top:6px">${coBig('आपका कार्यक्षेत्र / Your workspace')}</div>
    ${p === 'ios' ? `<div style="margin-top:22px">${loginBody}</div>` : card(loginBody, 'margin-top:22px;padding:18px')}
    <div style="margin-top:16px;display:flex;flex-direction:column;gap:12px">${btn('लॉग इन करें', 'Log in')}<div class="or">या / or</div>${btn('नया खाता बनाएँ', 'Create account', 'ghost')}</div>
    <div style="position:absolute;bottom:30px;left:0;right:0;text-align:center;color:var(--muted);font-size:12px">Powered by TGB MPM<div style="margin-top:4px">${logoImg(theme, 40)}</div></div>`);

  // 08-11 create account (phase 1)
  const su = (id, title, step, hi, en, body, act) => add(id, title, std({ step }, `${phases(1)}${head(hi, en)}${body}`, act));
  su('08-signup-1-details', 'Create account: details', '1 / 4', 'आपकी जानकारी', 'We use this to set up your account',
    cardFields([{ hi: 'पूरा नाम', en: 'Full name', ph: 'उदा. अमित कुमार', ic: 'user', focus: true }, { hi: 'मोबाइल नंबर', en: 'Mobile number', ph: '98765 43210', ic: 'phone' }, { hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail' }]), btn('आगे', 'Next'));
  su('09-signup-2-role', 'Create account: role', '2 / 4', 'आपका काम क्या है?', 'Your admin will confirm this',
    `<div class="body" style="gap:10px;margin-top:18px"><div class="choice sel"><div class="tx">फील्ड इंजीनियर<small>Field engineer</small></div><div class="radio on"></div></div><div class="choice"><div class="tx">वर्कशॉप इंजीनियर<small>Workshop engineer</small></div><div class="radio"></div></div><div class="choice"><div class="tx">मैनेजर<small>Manager</small></div><div class="radio"></div></div><div class="choice"><div class="tx">एडमिन<small>Admin</small></div><div class="radio"></div></div></div>`, btn('आगे', 'Next'));
  su('10-signup-3-password', 'Create account: password', '3 / 4', 'पासवर्ड बनाएँ', 'You will use it every time you log in',
    cardFields([{ hi: 'पासवर्ड', en: 'Password', ph: '••••••••••', ic: 'lock', pw: true, focus: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true }], rules('कम से कम 10 अक्षर / 10 characters', 'एक बड़ा अक्षर / One capital letter', 'एक संख्या / One number')), btn('ईमेल पर कोड भेजें', 'Send code to email'));
  su('11-signup-email-code', 'Verify email code', '4 / 4', 'ईमेल पर कोड भेजा गया', 'Enter the 6-digit code sent to ra***@gmail.com',
    `${card(`<div class="codes"><div class="focus">4</div><div>2</div><div></div><div></div><div></div><div></div></div><div class="chk" style="margin-top:16px"><span>कोड नहीं मिला? / No code?</span><span>00:30</span></div>`, 'margin-top:18px;padding:18px')}`, btn('जाँचें', 'Verify'));

  // error states taken from the old app's messages (incorrect password, account does not exist, phone already registered, passwords do not match)
  const errNote = (hi, en) => `<div style="display:flex;gap:8px;align-items:flex-start;margin-top:12px;color:var(--err);font-size:13.5px;font-weight:600">${icon('warn', 18)}<span>${hi}<span style="font-weight:400"> / ${en}</span></span></div>`;
  const loginErr = (id, title, mob, err, primary) => add(id, title, `${statusRow()}<div style="margin-top:6px">${coBig('आपका कार्यक्षेत्र / Your workspace')}</div>
    ${p === 'ios' ? `<div style="margin-top:22px">${fieldList(p, [{ hi: 'मोबाइल नंबर', en: 'Mobile number', v: mob, ic: 'phone' }, { hi: 'पासवर्ड', en: 'Password', v: '••••••••', ic: 'lock', pw: true }])}${err}</div>` : card(`<div style="display:flex;flex-direction:column;gap:16px">${fieldList(p, [{ hi: 'मोबाइल नंबर', en: 'Mobile number', v: mob, ic: 'phone' }, { hi: 'पासवर्ड', en: 'Password', v: '••••••••', ic: 'lock', pw: true }])}</div>${err}`, 'margin-top:22px;padding:18px')}
    <div style="margin-top:16px;display:flex;flex-direction:column;gap:12px">${primary}</div>`);
  loginErr('45-login-wrong-password', 'Login: incorrect password', '98765 43210', errNote('पासवर्ड गलत है', 'Incorrect password') + '<div style="margin-top:10px">' + link('पासवर्ड भूल गए? / Forgot password?') + '</div>', btn('फिर कोशिश करें', 'Try again') + btn('नया खाता बनाएँ', 'Create account', 'ghost'));
  loginErr('46-login-no-account', 'Login: account does not exist', '91234 56789', errNote('यह खाता नहीं मिला', 'Account does not exist'), btn('नया खाता बनाएँ', 'Create account') + btn('नंबर बदलें', 'Change number', 'ghost'));
  su('47-signup-phone-exists', 'Create account: phone already registered', '1 / 4', 'आपकी जानकारी', 'We use this to set up your account',
    cardFields([{ hi: 'पूरा नाम', en: 'Full name', v: 'अमित कुमार', ic: 'user' }, { hi: 'मोबाइल नंबर', en: 'Mobile number', v: '98765 43210', ic: 'phone' }, { hi: 'ईमेल', en: 'Email', v: 'amit@example.com', ic: 'mail' }]) + errNote('यह नंबर पहले से पंजीकृत है', 'Phone number already registered') + '<div style="margin-top:10px">' + link('लॉग इन करें / Log in instead') + '</div>', btn('आगे', 'Next'));
  su('48-signup-password-mismatch', 'Create account: passwords do not match', '3 / 4', 'पासवर्ड बनाएँ', 'You will use it every time you log in',
    cardFields([{ hi: 'पासवर्ड', en: 'Password', v: '••••••••••••', ic: 'lock', pw: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', v: '••••••••••', ic: 'lock', pw: true, focus: true }]) + errNote('पासवर्ड मेल नहीं खाते', 'Passwords do not match'), btn('ईमेल पर कोड भेजें', 'Send code to email'));

  // 12-13 documents (phase 2)
  add('12-documents', 'Documents checklist', std({}, `${phases(2)}${head('दस्तावेज़ अपलोड करें', 'Your admin will check these')}
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:18px">
      <div class="doc"><span class="ok">${icon('user', 24)}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div><div class="t2">photo_amit.jpg · 2.4 MB</div></div><span class="pillst ok">${icon('check')} जुड़ गया</span></div>
      <div class="doc"><span class="mut">${icon('id', 24)}</span><div class="tx"><div class="t1">पहचान पत्र</div><div class="t2">aadhaar_front.pdf · 3.8 MB</div><div class="bar2"><i style="width:72%"></i></div></div><span class="pillst warn">72%</span></div>
      <div class="doc" style="display:block"><div style="display:flex;align-items:center;gap:12px"><span class="mut">${icon('home', 24)}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2">Bill, rent agreement or passbook</div></div><span class="pillst warn">ज़रूरी</span></div><div class="dz2" style="margin-top:10px">${icon('upload', 18)} फ़ाइल चुनें / Choose a file</div></div></div>`,
    btn('जाँच के लिए भेजें', 'Submit for review', 'off')));
  add('13-capture-id', 'Add ID proof', std({}, `${phases(2)}${head('पहचान पत्र की फ़ोटो', 'Add Aadhaar, PAN or driving licence')}
    ${card(`<div class="row"><span class="link">${icon('camera', 26)}</span><div class="tx"><div class="t1">कैमरा से लें</div><div class="t2">Take a photo</div></div>${icon('chev')}</div><div class="row"><span class="link">${icon('image', 26)}</span><div class="tx"><div class="t1">गैलरी से चुनें</div><div class="t2">Choose from gallery</div></div>${icon('chev')}</div>`, 'margin-top:18px;overflow:hidden')}
    <div class="note">चारों कोने साफ़ दिखने चाहिए / All four corners must be visible</div>`));

  // 14-16 verification (phase 3)
  add('14-waiting', 'Waiting for approval', std({ back: false }, `${phases(3)}${head('आवेदन जाँच में है', 'Your admin will check your documents')}
    ${card(`<div class="tl" style="margin-top:0"><div><span class="dot done">${icon('check', 14)}</span><span><b>जमा हुआ</b><small>Submitted · 24 Nov, 10:30</small></span></div><div><span class="dot now"></span><span><b>जाँच जारी</b><small>Under review</small></span></div><div><span class="dot"></span><span><b>मंज़ूरी</b><small>ईमेल और नोटिफ़िकेशन आएगा / Email and notification</small></span></div></div><div class="chk" style="border-top:1px solid var(--line);padding-top:12px"><span>संदर्भ / Ref</span><b style="color:var(--ink)">APP-2026-0412</b></div>`, 'margin-top:18px;padding:18px 18px 14px')}`,
    `${btn('स्थिति देखें', 'Check status', 'ghost')}<div class="center">${link('लॉग आउट / Log out')}</div>`));
  add('15-needs-changes', 'Needs changes', std({ back: false }, `<div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px"><div style="display:flex;gap:12px;align-items:center"><span class="warn">${icon('warn', 34)}</span><div><div class="serif" style="font-size:22px;font-weight:700;line-height:1.25">बदलाव ज़रूरी</div><div class="mut" style="font-size:13px">Changes needed · APP-2026-0412</div></div></div><span class="pillst warn">1 / 3</span></div>
    <div class="note2" style="margin-top:16px"><div class="h"><span>एडमिन का संदेश / Admin's note</span><span>11:20</span></div>पहचान पत्र की फ़ोटो धुंधली है, साफ़ फ़ोटो भेजें।<div class="mut" style="font-size:12px;margin-top:2px">ID photo is blurry, please upload a clear one.</div></div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">
      <div class="doc"><span class="ok">${icon('user', 22)}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div></div><span class="pillst ok">${icon('check')} स्वीकृत</span></div>
      <div class="doc bad" style="display:block"><div style="display:flex;align-items:center;gap:12px"><span class="err">${icon('id', 22)}</span><div class="tx"><div class="t1">पहचान पत्र</div><div class="t2 err">धुंधली फ़ोटो / Blurry</div></div><span class="pillst err">${icon('x')} बदलें</span></div><div class="dz2 err" style="margin-top:10px">${icon('upload', 18)} नई फ़ाइल चुनें / Choose a new file</div></div>
      <div class="doc"><span class="ok">${icon('home', 22)}</span><div class="tx"><div class="t1">पते का प्रमाण</div></div><span class="pillst ok">${icon('check')} स्वीकृत</span></div></div>`, btn('दोबारा जमा करें', 'Resubmit')));
  add('16-approved', 'Approved', std({ back: false }, `${phases(4)}<div style="margin-top:16px">${heroOf(p, 'check', 'ok')}</div>${head('आपका खाता तैयार है', 'Your login is ready')}
    ${card(`<div class="row"><span class="mut">${icon('building')}</span><div class="tx"><div class="t2">कंपनी / Company</div><div class="t1">${CO.name}</div></div></div><div class="row"><span class="mut">${icon('user')}</span><div class="tx"><div class="t2">भूमिका / Role</div><div class="t1">फील्ड इंजीनियर</div></div></div>`, 'margin-top:18px;overflow:hidden')}
    <div class="note">वही पासवर्ड इस्तेमाल करें जो आपने बनाया था / Use the password you created</div>`, btn('लॉग इन', 'Log in')));

  // 17-20 forgot password
  const fp = (n, id, title, hi, en, body, act) => add(id, title, std({ step: `${n} / 3` }, `<div style="margin-top:8px">${prog(n, 3)}</div>${head(hi, en)}${body}`, act));
  fp(1, '17-forgot-1-email', 'Forgot 1: email', 'पासवर्ड भूल गए?', 'Enter your registered email and we will send a code',
    `${cardFields([{ hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail', focus: true }])}<div class="note">ईमेल नहीं है? अपने एडमिन से रीसेट करवाएँ / No email? Ask your admin</div>`, btn('कोड भेजें', 'Send code'));
  fp(2, '18-forgot-2-code', 'Forgot 2: code', 'कोड डालें', 'The 6-digit code was sent to ra***@gmail.com',
    card(`<div class="codes"><div class="focus">7</div><div>1</div><div>4</div><div></div><div></div><div></div></div><div class="chk" style="margin-top:16px"><span>10 मिनट मान्य / Valid 10 min</span><span>00:30</span></div>`, 'margin-top:18px;padding:18px'), btn('जाँचें', 'Verify'));
  fp(3, '19-forgot-3-password', 'Forgot 3: new password', 'नया पासवर्ड', 'Choose a password you have not used before',
    cardFields([{ hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true }]), btn('पासवर्ड बदलें', 'Change password'));
  add('20-forgot-done', 'Password changed', std({ back: false }, `<div style="margin-top:40px">${heroOf(p, 'check', 'ok')}</div>${head('पासवर्ड बदल गया', 'Log in with your new password')}<div class="note">बाकी डिवाइस से आप लॉग आउट हो गए हैं / You were signed out of other devices</div>`, btn('लॉग इन', 'Log in')));

  // 21-22 other
  add('21-temp-password', 'Change temporary password', std({ back: false }, `${head('नया पासवर्ड रखें', 'Your admin gave you a temporary password')}
    ${cardFields([{ hi: 'अस्थायी पासवर्ड', en: 'Temporary password', ph: '••••••', ic: 'key', pw: true }, { hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true }])}`,
    `${btn('सेव करें', 'Save and continue')}<div class="center">${link('लॉग आउट / Log out')}</div>`));
  add('22-no-internet', 'No internet', std({ back: false }, `<div style="margin-top:40px">${heroOf(p, 'wifioff', 'muted')}</div>${head('इंटरनेट नहीं है', 'You need internet to log in')}<p class="sub" style="margin-top:14px">लॉग इन के बाद आप ऑफ़लाइन भी काम कर सकते हैं। / After you log in you can also work offline.</p>`,
    `${btn('फिर कोशिश करें', 'Try again')}<div class="center">${link('नेटवर्क सेटिंग / Network settings')}</div>`));
  approvalMobile({ p, add, std, card, heroOf, btn, link, prog, fieldList });
  ticketsMobile({ p, add, std, card, heroOf, btn, link, prog, fieldList });
  return withNav(S, p);
}
