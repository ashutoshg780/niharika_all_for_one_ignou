// Generates the TGB MPM auth mockups (Android, iOS, Web) as standalone HTML files.
// Run: node src/build.mjs   (from the design folder)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { webScreens } from './web.mjs';
import { mobileScreens } from './mobile.mjs';
import { icon, bi, head, top, prog, field, fieldList, btn, frame, webFrame, css, coMark, coBig, CO } from './lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...a) => path.join(root, ...a);
for (const d of ['android', 'ios', 'web']) fs.mkdirSync(out(d), { recursive: true });

const fields = (p, list) => {
  return `<div class="body">${fieldList(p, list)}</div>`;
};
const wm = (size) => `<div class="wm serif" ${size ? `style="font-size:${size}px"` : ''}>TGB <i>MPM</i></div>`;
const logoImg = (theme, h = 56) => `<img class="logo" src="../../assets/tgb_logo_${theme === 'dark' ? 'dark' : 'light'}.png" style="height:${h}px;border-radius:10px">`;
const link = (t) => `<span class="link">${t}</span>`;
const actions = (inner) => `<div class="actions">${inner}</div>`;
const stepper = (n, of) => ({ step: `${n} / ${of}`, prog: prog(n, of) });

// ---- screens that share content across Android and iOS ----
function mobileScreensOld(p, theme) {
  const S = [];
  const add = (id, title, html) => S.push({ id, title, html });
  const std = (opts, body, act) => `${top(p, { back: opts.back !== false, step: opts.step || '', co: opts.co !== false })}${opts.prog || ''}${body}${act ? actions(act) : ''}`;

  // 01 splash
  add('01-splash', 'Splash', `<div class="splash" style="position:absolute;inset:0;top:0">
    <div style="margin-top:-24px;text-align:center">${wm(48)}<div style="color:var(--muted);margin-top:8px;font-size:15px">Multi-Platform Management</div></div>
    <div style="position:absolute;bottom:64px;left:0;right:0;text-align:center;color:var(--muted)">
      <div style="width:120px;height:3px;border-radius:2px;background:var(--line);margin:0 auto 28px;overflow:hidden"><div style="width:55%;height:100%;background:var(--accent)"></div></div>
      <div style="font-size:12px;font-weight:500;margin-bottom:6px">Built by TGB</div>${logoImg(theme, 72)}</div></div>`);

  // 02 find company: the only screen besides the splash that is not company branded
  add('02-find-company', 'Find your company', std({ back: false, co: false }, `<div style="margin-top:4px">${wm(22)}</div>${head('अपनी कंपनी खोजें', 'Enter the code your company gave you')}
    ${fields(p, [{ hi: 'कंपनी कोड', en: 'Company code', v: 'NE-1024', ic: 'building', focus: true }])}
    <div class="card" style="margin-top:18px;padding:14px;display:flex;align-items:center;gap:14px"><img src="${CO.logo}" style="width:48px;height:48px;border-radius:50%;border:1px solid var(--line)"><div style="flex:1"><div style="font-weight:700;font-size:16px">${CO.name}</div><div class="mut" style="font-size:13px">आपकी कंपनी मिल गई / Company found</div></div><span class="ok">${icon('check')}</span></div>
    <div class="note">कोड नहीं है? अपने एडमिन से पूछें / Don't have it? Ask your admin</div>`, btn('आगे', 'Next')));

  // 03 language
  add('03-language', 'Language', std({ back: false }, `${head('अपनी भाषा चुनें', 'Choose your language')}
    <div class="body" style="gap:14px">
      <div class="choice sel"><div class="big">अ</div><div class="tx">हिन्दी<small>Hindi</small></div><div class="radio on"></div></div>
      <div class="choice"><div class="big">A</div><div class="tx">English<small>अंग्रेज़ी</small></div><div class="radio"></div></div>
    </div><div class="note">आप इसे बाद में बदल सकते हैं / You can change this later</div>`,
    btn('आगे', 'Continue')));

  // 03-05 intro
  const intro = (n, ic, hi, en, line, last) => `<div style="display:flex;justify-content:space-between;height:44px;align-items:center">${coMark()}<span class="link" style="${last ? 'visibility:hidden' : ''}">छोड़ें / Skip</span></div>
    <div class="hero-motif" style="margin-top:56px">${icon(ic)}</div>
    <h1 class="h1" style="font-size:34px;margin-top:28px">${hi}</h1><p class="sub">${en}</p>
    <p class="sub" style="margin-top:14px">${line}</p>
    ${actions(`<div style="display:flex;justify-content:center;gap:8px;margin-bottom:6px">${[1, 2, 3].map(i => `<span style="height:6px;width:${i === n ? 22 : 6}px;border-radius:3px;background:${i === n ? 'var(--accent)' : 'var(--line)'}"></span>`).join('')}</div>${btn(last ? 'शुरू करें' : 'आगे', last ? 'Get started' : 'Next')}`)}`;
  add('04-intro-1', 'Intro 1', intro(1, 'clip', 'हर काम का हिसाब, एक जगह', 'Every job, from complaint to completion', 'नया काम बनाएँ, इंजीनियर चुनें, स्थिति देखें।'));
  add('05-intro-2', 'Intro 2', intro(2, 'cloud', 'बिना इंटरनेट भी काम करें', 'Works even without internet', 'फ़ोटो और आवाज़ के साथ काम अपडेट करें। नेटवर्क आते ही सब सिंक हो जाएगा।'));
  add('06-intro-3', 'Intro 3', intro(3, 'box', 'पुर्ज़े और बिल, साफ़ हिसाब', 'Spare parts and bills, kept clear', 'जॉब में लगे पुर्ज़े दर्ज करें, स्टॉक सही रखें, बिल तैयार पाएँ।', true));

  // 06 login (card, like the Attendance app)
  add('07-login', 'Login', `<div style="display:flex;justify-content:flex-end;height:44px;align-items:center;gap:6px;color:var(--muted);font-size:14px"><b style="color:var(--ink);border-bottom:2px solid var(--accent)">हिन्दी</b> | English</div>
    <div style="margin-top:10px">${coBig('आपका कार्यक्षेत्र / Your workspace')}</div>
    <div class="${p === 'ios' ? '' : 'card'}" style="margin-top:28px;${p === 'ios' ? '' : 'padding:22px;'}display:flex;flex-direction:column;gap:16px">
      ${fieldList(p, [{ hi: 'मोबाइल नंबर', en: 'Mobile number', ph: '+91 98765 43210', ic: 'phone' }, { hi: 'पासवर्ड', en: 'Password', ph: '••••••••', ic: 'lock', pw: true }])}
      <div style="text-align:right">${link('पासवर्ड भूल गए? / Forgot password')}</div>
      ${btn('लॉग इन', 'Log in')}
    </div>
    <div class="center" style="margin-top:20px">नया खाता? / New here? ${link('खाता बनाएँ / Create account')}</div>
    <div style="position:absolute;bottom:34px;left:0;right:0;text-align:center;color:var(--muted);font-size:12px">Powered by TGB MPM<div style="margin-top:4px">${logoImg(theme, 44)}</div></div>`);

  // 07-11 create account
  const ca = (n, id, title, hi, en, body, act) => add(id, title, std({ ...stepper(n, 3) }, `${head(hi, en)}${body}`, act));
  ca(1, '08-signup-1-details', 'Create account 1: your details', 'आपकी जानकारी', 'We use this to set up your account',
    fields(p, [{ hi: 'पूरा नाम', en: 'Full name', ph: 'उदा. अमित कुमार', ic: 'user', focus: true }, { hi: 'मोबाइल नंबर', en: 'Mobile number', ph: '98765 43210', ic: 'phone' }, { hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail' }]),
    btn('आगे', 'Next'));
  ca(2, '09-signup-2-role', 'Create account 2: your role', 'आपका काम क्या है?', 'Your admin will confirm this',
    `<div class="body" style="gap:12px">
      <div class="choice sel"><div class="tx">फील्ड इंजीनियर<small>Field engineer</small></div><div class="radio on"></div></div>
      <div class="choice"><div class="tx">वर्कशॉप इंजीनियर<small>Workshop engineer</small></div><div class="radio"></div></div>
      <div class="choice"><div class="tx">मैनेजर<small>Manager</small></div><div class="radio"></div></div>
      <div class="choice"><div class="tx">एडमिन<small>Admin</small></div><div class="radio"></div></div></div>`,
    btn('आगे', 'Next'));
  ca(3, '10-signup-3-password', 'Create account 3: password', 'पासवर्ड बनाएँ', 'You will use it every time you log in',
    `${fields(p, [{ hi: 'पासवर्ड', en: 'Password', ph: '••••••••••', ic: 'lock', pw: true, focus: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true }])}
    <div style="margin-top:16px;display:flex;flex-direction:column;gap:6px;font-size:14px"><span class="ok">${icon('check', 16)} कम से कम 8 अक्षर / 8 characters</span><span class="ok">${icon('check', 16)} एक बड़ा अक्षर / One capital letter</span><span class="mut">${icon('check', 16)} एक संख्या / One number</span></div>`,
    btn('ईमेल पर कोड भेजें', 'Send code to email'));
  add('11-signup-email-code', 'Verify email code', std({ step: '', prog: '' }, `${head('ईमेल पर कोड भेजा गया', 'Enter the 6-digit code sent to ra***@gmail.com')}
    <div class="body"><div class="codes"><div class="focus">4</div><div>2</div><div></div><div></div><div></div><div></div></div>
    <div class="center" style="text-align:left">कोड नहीं मिला? / No code? <span class="mut">फिर भेजें 00:30 / Resend in 00:30</span></div></div>`, btn('जाँचें', 'Verify')));

  // 12-13 documents
  add('12-documents', 'Documents checklist', std({ step: '', prog: '' }, `${head('दस्तावेज़ जोड़ें', 'Your company admin will check these')}
    <div class="card" style="margin-top:28px;overflow:hidden">
      <div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div><div class="t2">Passport-size photo</div></div><span class="ok" style="font-size:13px;font-weight:600">जुड़ गया</span></div>
      <div class="row"><span class="mut">${icon('id')}</span><div class="tx"><div class="t1">पहचान पत्र</div><div class="t2">Aadhaar, PAN or driving licence</div></div><span class="link">जोड़ें</span></div>
      <div class="row"><span class="mut">${icon('home')}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2">Electricity bill, rent agreement or passbook</div></div><span class="link">जोड़ें</span></div></div>
    <div class="note">तीनों दस्तावेज़ ज़रूरी हैं / All three are required</div>`, btn('जाँच के लिए भेजें', 'Submit for review', 'off')));
  add('13-capture-id', 'Add ID proof', std({}, `${head('पहचान पत्र की फ़ोटो', 'Add Aadhaar, PAN or driving licence')}
    <div class="card" style="margin-top:28px;overflow:hidden">
      <div class="row"><span class="link">${icon('camera', 26)}</span><div class="tx"><div class="t1">कैमरा से लें</div><div class="t2">Take a photo</div></div>${icon('chev')}</div>
      <div class="row"><span class="link">${icon('image', 26)}</span><div class="tx"><div class="t1">गैलरी से चुनें</div><div class="t2">Choose from gallery</div></div>${icon('chev')}</div></div>
    <div class="note">चारों कोने साफ़ दिखने चाहिए / All four corners must be visible</div>`));

  // 14-16 status
  add('14-waiting', 'Waiting for approval', std({ back: false }, `${head('आवेदन जाँच में है', 'Your admin will check your documents')}
    <div class="tl" style="margin-top:34px"><div><span class="dot done">${icon('check', 14)}</span><span><b>जमा हुआ</b><small>Submitted · 24 Nov, 10:30</small></span></div>
    <div><span class="dot now"></span><span><b>जाँच जारी</b><small>Under review</small></span></div>
    <div><span class="dot"></span><span><b>मंज़ूरी</b><small>You will get an email and a notification</small></span></div></div>`,
    `${btn('स्थिति देखें', 'Check status', 'ghost')}<div class="center">${link('लॉग आउट / Log out')}</div>`));
  add('15-needs-changes', 'Needs changes', std({ back: false }, `${head('कुछ दस्तावेज़ बदलें', 'Your admin asked for a change')}
    <div class="card" style="margin-top:28px;padding:16px"><div class="t2" style="color:var(--muted);font-size:13px">एडमिन का संदेश · Admin's note</div><div style="font-size:16px;margin-top:6px;line-height:1.45">पते का प्रमाण धुंधला है, कृपया साफ़ फ़ोटो भेजें।<div class="mut" style="font-size:14px;margin-top:4px">Address proof is blurry, please send a clear photo.</div></div></div>
    <div class="card" style="margin-top:16px;overflow:hidden">
      <div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div></div></div>
      <div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पहचान पत्र</div></div></div>
      <div class="row"><span class="err">${icon('x')}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2 err">बदलना है / Replace</div></div></div></div>
    <div class="note">प्रयास 1 / 3 · Attempt 1 of 3</div>`, btn('दस्तावेज़ बदलें', 'Replace document')));
  add('16-approved', 'Approved', std({ back: false }, `<div class="hero-motif ok" style="margin-top:40px;color:var(--ok)">${icon('check')}</div>${head('आपका खाता तैयार है', 'Your admin has approved you')}
    <div class="card" style="margin-top:28px;overflow:hidden"><div class="row"><span class="mut">${icon('building')}</span><div class="tx"><div class="t2">कंपनी / Company</div><div class="t1">${CO.name}</div></div></div>
    <div class="row"><span class="mut">${icon('user')}</span><div class="tx"><div class="t2">भूमिका / Role</div><div class="t1">फील्ड इंजीनियर</div></div></div></div>
    <div class="note">वही पासवर्ड इस्तेमाल करें जो आपने बनाया था / Use the password you created</div>`, btn('लॉग इन', 'Log in')));

  // 17-20 forgot password
  const fp = (n, id, title, hi, en, body, act) => add(id, title, std({ ...stepper(n, 3) }, `${head(hi, en)}${body}`, act));
  fp(1, '17-forgot-1-email', 'Forgot 1: email', 'पासवर्ड भूल गए?', 'Enter your registered email and we will send a code',
    `${fields(p, [{ hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail', focus: true }])}<div class="note">ईमेल नहीं है? अपने एडमिन से पासवर्ड रीसेट करवाएँ / No email? Ask your admin to reset it</div>`, btn('कोड भेजें', 'Send code'));
  fp(2, '18-forgot-2-code', 'Forgot 2: code', 'कोड डालें', 'The 6-digit code was sent to ra***@gmail.com',
    `<div class="body"><div class="codes"><div class="focus">7</div><div>1</div><div>4</div><div></div><div></div><div></div></div><div class="note" style="margin-top:0">कोड 10 मिनट तक चलेगा · फिर भेजें 00:30 / Valid for 10 minutes · Resend in 00:30</div></div>`, btn('जाँचें', 'Verify'));
  fp(3, '19-forgot-3-password', 'Forgot 3: new password', 'नया पासवर्ड', 'Choose a password you have not used before',
    fields(p, [{ hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true }]), btn('पासवर्ड बदलें', 'Change password'));
  add('20-forgot-done', 'Password changed', std({ back: false }, `<div class="hero-motif" style="margin-top:56px;color:var(--ok)">${icon('check')}</div>${head('पासवर्ड बदल गया', 'Log in with your new password')}<div class="note">सुरक्षा के लिए बाकी डिवाइस से आप लॉग आउट हो गए हैं / You were signed out of other devices</div>`, btn('लॉग इन', 'Log in')));

  // 21-22 other
  add('21-temp-password', 'Change temporary password', std({ back: false }, `${head('नया पासवर्ड रखें', 'Your admin gave you a temporary password')}
    ${fields(p, [{ hi: 'अस्थायी पासवर्ड', en: 'Temporary password', ph: '••••••', ic: 'key', pw: true }, { hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true }, { hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true }])}`,
    `${btn('सेव करें', 'Save and continue')}<div class="center">${link('लॉग आउट / Log out')}</div>`));
  add('22-no-internet', 'No internet', std({ back: false }, `<div class="hero-motif" style="margin-top:56px;color:var(--muted)">${icon('wifioff')}</div>${head('इंटरनेट नहीं है', 'You need internet to log in')}<p class="sub" style="margin-top:14px">लॉग इन के बाद आप ऑफ़लाइन भी काम कर सकते हैं। / After you log in you can also work offline.</p>`,
    `${btn('फिर कोशिश करें', 'Try again')}<div class="center">${link('नेटवर्क सेटिंग / Network settings')}</div>`));
  return S;
}

// ---- web (desktop) ----
function webScreensOld(theme) {
  const W = [];
  const brand = (line, sub) => `<div class="brand">${`<div class="wm serif">TGB <i>MPM</i></div>`}<div><p>${line}</p><small>${sub}</small></div><div style="opacity:.9"><small style="margin:0 0 6px">Built by TGB</small><img src="../../assets/tgb_logo_dark.png" style="height:64px;border-radius:10px"></div></div>`;
  const coBrand = (line, sub) => `<div class="brand"><div style="display:flex;align-items:center;gap:18px"><img src="${CO.logo}" style="width:84px;height:84px;border-radius:50%"><div class="wm serif" style="font-size:40px;line-height:1.15">${CO.name}</div></div><div><p>${line}</p><small>${sub}</small></div><div style="opacity:.9"><small style="margin:0 0 6px">Powered by TGB MPM</small><img src="../../assets/tgb_logo_dark.png" style="height:48px;border-radius:8px"></div></div>`;
  const B1 = coBrand('आपकी टीम का काम, एक जगह।', 'Jobs, parts and billing for your whole team');
  const col = (inner) => inner;
  const add = (id, title, html, b = B1) => W.push({ id, title, html: webFrame(theme, b, html) });
  const f = (o) => field('web', o);
  const topLine = (n, of) => `<div class="topline"><span>${n ? '← Back' : ''}</span><span>${n ? `${n} / ${of}` : ''}</span></div>${n ? prog(n, of) : ''}`;
  const act = (inner) => `<div style="margin-top:32px;display:flex;flex-direction:column;gap:14px">${inner}</div>`;
  const ctr = (t) => `<div class="center">${t}</div>`;

  add('01-login', 'Login', `<div class="note" style="margin:0">niharika.tgbagupta.com</div>${head('लॉग इन करें', 'Log in to your company workspace')}<div class="body">${f({ hi: 'मोबाइल या ईमेल', en: 'Mobile or email', ph: '98765 43210', ic: 'user' })}${f({ hi: 'पासवर्ड', en: 'Password', ph: '••••••••', ic: 'lock', pw: true })}<div style="text-align:right">${link('पासवर्ड भूल गए? / Forgot password')}</div></div>${act(btn('लॉग इन', 'Log in') + ctr(`नया खाता? ${link('खाता बनाएँ / Create account')}`))}`);
  const ca = (n, id, t, hi, en, body, b) => add(id, t, `${topLine(n, 3)}${head(hi, en)}${body}${act(btn(b[0], b[1]))}`);
  ca(1, '02-signup-1-details', 'Create account 1', 'आपकी जानकारी', 'We use this to set up your account', `<div class="body">${f({ hi: 'पूरा नाम', en: 'Full name', ph: 'उदा. अमित कुमार', ic: 'user', focus: true })}${f({ hi: 'मोबाइल नंबर', en: 'Mobile number', ph: '98765 43210', ic: 'phone' })}${f({ hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail' })}</div>`, ['आगे', 'Next']);
  ca(2, '03-signup-2-role', 'Create account 2', 'आपका काम क्या है?', 'Your admin will confirm this', `<div class="body" style="gap:12px"><div class="choice sel"><div class="tx">फील्ड इंजीनियर<small>Field engineer</small></div><div class="radio on"></div></div><div class="choice"><div class="tx">वर्कशॉप इंजीनियर<small>Workshop engineer</small></div><div class="radio"></div></div><div class="choice"><div class="tx">मैनेजर<small>Manager</small></div><div class="radio"></div></div></div>`, ['आगे', 'Next']);
  ca(3, '04-signup-3-password', 'Create account 3', 'पासवर्ड बनाएँ', 'You will use it every time you log in', `<div class="body">${f({ hi: 'पासवर्ड', en: 'Password', ph: '••••••••••', ic: 'lock', pw: true, focus: true })}${f({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true })}</div>`, ['ईमेल पर कोड भेजें', 'Send code to email']);
  add('06-signup-email-code', 'Verify email', `${head('ईमेल पर कोड भेजा गया', 'Enter the 6-digit code sent to ra***@gmail.com')}<div class="body"><div class="codes"><div class="focus">4</div><div>2</div><div></div><div></div><div></div><div></div></div></div>${act(btn('जाँचें', 'Verify') + ctr(`<span class="mut">फिर भेजें 00:30 / Resend in 00:30</span>`))}`);
  add('07-documents', 'Documents', `${head('दस्तावेज़ जोड़ें', 'Your company admin will check these')}<div class="card" style="margin-top:28px;overflow:hidden"><div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div><div class="t2">Passport-size photo</div></div><span class="ok" style="font-size:13px;font-weight:600">जुड़ गया</span></div><div class="row"><span class="mut">${icon('id')}</span><div class="tx"><div class="t1">पहचान पत्र</div><div class="t2">Aadhaar, PAN or driving licence</div></div><span class="link">जोड़ें</span></div><div class="row"><span class="mut">${icon('home')}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2">Bill, rent agreement or passbook</div></div><span class="link">जोड़ें</span></div></div><div class="dz" style="margin-top:16px">फ़ाइल यहाँ खींचें या चुनें / Drag a file here or choose</div>${act(btn('जाँच के लिए भेजें', 'Submit for review', 'off'))}`);
  add('08-waiting', 'Waiting', `${head('आवेदन जाँच में है', 'Your admin will check your documents')}<div class="tl" style="margin-top:34px"><div><span class="dot done">${icon('check', 14)}</span><span><b>जमा हुआ</b><small>Submitted · 24 Nov, 10:30</small></span></div><div><span class="dot now"></span><span><b>जाँच जारी</b><small>Under review</small></span></div><div><span class="dot"></span><span><b>मंज़ूरी</b><small>You will get an email and a notification</small></span></div></div>${act(btn('स्थिति देखें', 'Check status', 'ghost') + ctr(link('लॉग आउट / Log out')))}`);
  add('09-needs-changes', 'Needs changes', `${head('कुछ दस्तावेज़ बदलें', 'Your admin asked for a change')}<div class="card" style="margin-top:24px;padding:16px"><div style="color:var(--muted);font-size:13px">एडमिन का संदेश · Admin's note</div><div style="margin-top:6px;line-height:1.45">पते का प्रमाण धुंधला है, कृपया साफ़ फ़ोटो भेजें।<div class="mut" style="font-size:14px;margin-top:4px">Address proof is blurry, please send a clear photo.</div></div></div><div class="card" style="margin-top:14px;overflow:hidden"><div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div></div></div><div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पहचान पत्र</div></div></div><div class="row"><span class="err">${icon('x')}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2 err">बदलना है / Replace</div></div></div></div>${act(btn('दस्तावेज़ बदलें', 'Replace document'))}`);
  add('10-approved', 'Approved', `<div class="ok" style="color:var(--ok)">${icon('check', 44)}</div>${head('आपका खाता तैयार है', 'Your admin has approved you')}<div class="card" style="margin-top:24px;overflow:hidden"><div class="row"><span class="mut">${icon('building')}</span><div class="tx"><div class="t2">कंपनी / Company</div><div class="t1">${CO.name}</div></div></div><div class="row"><span class="mut">${icon('user')}</span><div class="tx"><div class="t2">भूमिका / Role</div><div class="t1">फील्ड इंजीनियर</div></div></div></div>${act(btn('लॉग इन', 'Log in'))}`);
  const fp = (n, id, t, hi, en, body, b) => add(id, t, `${topLine(n, 3)}${head(hi, en)}${body}${act(btn(b[0], b[1]))}`);
  fp(1, '11-forgot-1-email', 'Forgot 1', 'पासवर्ड भूल गए?', 'Enter your registered email and we will send a code', `<div class="body">${f({ hi: 'ईमेल', en: 'Email', ph: 'name@example.com', ic: 'mail', focus: true })}<div class="note">ईमेल नहीं है? अपने एडमिन से रीसेट करवाएँ / No email? Ask your admin to reset it</div></div>`, ['कोड भेजें', 'Send code']);
  fp(2, '12-forgot-2-code', 'Forgot 2', 'कोड डालें', 'The 6-digit code was sent to ra***@gmail.com', `<div class="body"><div class="codes"><div class="focus">7</div><div>1</div><div>4</div><div></div><div></div><div></div></div></div>`, ['जाँचें', 'Verify']);
  fp(3, '13-forgot-3-password', 'Forgot 3', 'नया पासवर्ड', 'Choose a password you have not used before', `<div class="body">${f({ hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true })}${f({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true })}</div>`, ['पासवर्ड बदलें', 'Change password']);
  add('14-forgot-done', 'Password changed', `<div style="color:var(--ok)">${icon('check', 44)}</div>${head('पासवर्ड बदल गया', 'Log in with your new password')}${act(btn('लॉग इन', 'Log in'))}`);
  add('15-temp-password', 'Temporary password', `${head('नया पासवर्ड रखें', 'Your admin gave you a temporary password')}<div class="body">${f({ hi: 'अस्थायी पासवर्ड', en: 'Temporary password', ph: '••••••', ic: 'key', pw: true })}${f({ hi: 'नया पासवर्ड', en: 'New password', ph: '••••••••••', ic: 'lock', pw: true, focus: true })}${f({ hi: 'पासवर्ड दोहराएँ', en: 'Confirm password', ph: '••••••••••', ic: 'lock', pw: true })}</div>${act(btn('सेव करें', 'Save and continue'))}`);
  add('16-session-expired', 'Session expired', `<div style="color:var(--muted)">${icon('clock', 44)}</div>${head('सेशन खत्म हो गया', 'For your safety you were logged out')}${act(btn('फिर से लॉग इन', 'Log in again'))}`);
  const B2 = brand('कंपनियाँ और खाते, एक कंसोल से।', 'TGB master console · tenant management');
  add('17-master-login', 'Master login', `${head('TGB मास्टर लॉग इन', 'Tenant management console')}<div class="body">${f({ hi: 'ईमेल', en: 'Email', ph: 'admin@tgbagupta.com', ic: 'mail' })}${f({ hi: 'पासवर्ड', en: 'Password', ph: '••••••••', ic: 'lock', pw: true })}</div>${act(btn('आगे', 'Continue'))}`, B2);
  add('18-master-mfa', 'Master MFA', `${head('सुरक्षा कोड डालें', 'Enter the 6-digit code from your authenticator app')}<div class="body"><div class="codes"><div class="focus">3</div><div>8</div><div>0</div><div></div><div></div><div></div></div></div>${act(btn('जाँचें', 'Verify') + ctr(link('रिकवरी कोड इस्तेमाल करें / Use a recovery code')))}`, B2);
  // verifier queue: full width admin layout
  const rows = [['अमित कुमार', 'Field engineer', '24 Nov, 10:30', 'Waiting', true], ['सुनीता देवी', 'Manager', '24 Nov, 09:10', 'Waiting', false], ['राहुल वर्मा', 'Workshop engineer', '23 Nov, 17:42', 'Changes asked', false]];
  W.push({ id: '19-approve-users', title: 'Approve new users', html: `<!doctype html><html lang="hi" data-theme="${theme}"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700&family=Noto+Serif:wght@600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body><div class="web" style="flex-direction:column">
    <div style="height:64px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between"><div class="co" style="font-size:17px"><img src="${CO.logo}" style="width:34px;height:34px"><span class="serif" style="font-weight:700">${CO.name}</span></div><span class="mut" style="font-size:14px">एडमिन / Admin · Powered by TGB MPM</span></div>
    <div style="display:flex;flex:1;min-height:0"><div style="flex:1.2;padding:28px 32px;overflow:hidden"><h1 class="serif" style="font-size:26px;font-weight:700">नए खातों की जाँच</h1><p class="mut" style="margin:4px 0 18px">New accounts waiting for your review · 3</p>
      <div class="card" style="overflow:hidden"><table><tr><th>नाम / Name</th><th>भूमिका / Role</th><th>जमा / Submitted</th><th>स्थिति / Status</th></tr>${rows.map(r => `<tr class="${r[4] ? 'sel' : ''}"><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td class="${r[3] === 'Waiting' ? 'warn' : 'mut'}">${r[3]}</td></tr>`).join('')}</table></div></div>
      <div style="width:440px;border-left:1px solid var(--line);padding:28px 32px;display:flex;flex-direction:column"><div class="serif" style="font-size:22px;font-weight:700">अमित कुमार</div><div class="mut" style="margin:2px 0 18px">Field engineer · +91 98765 43210</div>
        <div class="card" style="overflow:hidden"><div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पासपोर्ट फ़ोटो</div></div><span class="link">देखें</span></div><div class="row"><span class="ok">${icon('check')}</span><div class="tx"><div class="t1">पहचान पत्र</div></div><span class="link">देखें</span></div><div class="row"><span class="warn">${icon('clock')}</span><div class="tx"><div class="t1">पते का प्रमाण</div><div class="t2">जाँच बाकी / Not reviewed</div></div><span class="link">देखें</span></div></div>
        <div style="margin-top:auto;display:flex;flex-direction:column;gap:12px">${btn('मंज़ूर करें', 'Approve')}<div class="btn ghost" style="border-radius:10px;height:48px">बदलाव माँगें / Ask for changes</div><div class="center err">अस्वीकार करें / Reject</div></div></div></div></div></body></html>` });
  return W;
}

// ---- write files + galleries ----
const themes = ['light', 'dark'];
const galleries = [];
for (const p of ['android', 'ios']) {
  for (const theme of themes) {
    const list = mobileScreens(p, theme);
    const dir = out(p, theme);
    fs.mkdirSync(dir, { recursive: true });
    for (const s of list) fs.writeFileSync(path.join(dir, `${s.id}.html`), frame(p, theme, s.html));
    if (theme === 'light') galleries.push({ p, list, w: 390, h: 844 });
  }
}
{
  for (const theme of themes) {
    const list = webScreens(theme);
    const dir = out('web', theme);
    fs.mkdirSync(dir, { recursive: true });
    for (const s of list) fs.writeFileSync(path.join(dir, `${s.id}.html`), s.html);
    if (theme === 'light') galleries.push({ p: 'web', list, w: 1280, h: 1000 });
  }
}
for (const g of galleries) {
  const label = g.p === 'ios' ? 'iOS' : g.p === 'web' ? 'Web' : 'Android';
  const figs = g.list.map(s => `<figure><figcaption>${s.id.split('-')[0]} ${s.title}</figcaption><iframe data-f="${g.p}/%T/${s.id}.html" width="${g.w}" height="${g.h}"></iframe></figure>`).join('');
  fs.writeFileSync(out(`${g.p}.html`), `<!doctype html><html data-theme="light"><head><meta charset="utf-8"><title>TGB MPM auth: ${label}</title><style>${css}</style></head><body><div class="bar">TGB MPM auth screens: ${label}<button id="t">Light / Dark</button></div><div class="gal">${figs}</div><script>let th='light';function load(){document.documentElement.dataset.theme=th;document.querySelectorAll('iframe').forEach(f=>f.src=f.dataset.f.replace('%T',th))}document.getElementById('t').onclick=()=>{th=th==='light'?'dark':'light';load()};load();</script></body></html>`);
}
console.log('built', galleries.map(g => `${g.p}:${g.list.length}`).join(' '));
