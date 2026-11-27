// Two-step approval screens: Admin verifies and sends -> Super Admin gives the final approval -> person can log in.
// Mobile (Android + iOS share the markup) and web. Split into short steps, no scrolling screens.
import { icon } from './lib.mjs';

const av = (t, s = 44, bg = 'var(--var)') => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;font-family:'Noto Serif','Noto Serif Devanagari',serif;font-weight:700;font-size:${Math.round(s * .42)}px;flex:none">${t}</div>`;

// ---------------- mobile ----------------
export function approvalMobile({ p, add, std, card, heroOf, btn, link, prog, fieldList }) {
  const pill = (cls, t, ic) => `<span class="pillst ${cls}">${ic ? icon(ic) : ''}${t}</span>`;
  const person = (sub = 'फील्ड इंजीनियर · +91 98765 43210') => card(`<div class="row">${av('अ', 52)}<div class="tx"><div class="t1" style="font-size:18px">अमित कुमार</div><div class="t2">${sub}</div></div></div>`, 'margin-top:16px;padding:0');
  const tabs = (a, b, c, on) => `<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:nowrap">${[a, b, c].map((t, i) => `<span style="padding:8px 13px;border-radius:20px;font-size:13px;font-weight:600;white-space:nowrap;${i === on ? 'background:var(--ink);color:var(--onink)' : 'border:1px solid var(--line);color:var(--muted)'}">${t}</span>`).join('')}</div>`;
  const listRow = (n, name, role, line, right) => `<div class="row">${av(n, 44)}<div class="tx"><div class="t1">${name}</div><div class="t2">${role}</div><div class="t2" style="margin-top:4px">${line}</div></div>${right}</div>`;
  const docRow = (ic, t1, t2, right) => `<div class="doc"><span class="ok">${icon(ic, 22)}</span><div class="tx"><div class="t1">${t1}</div>${t2 ? `<div class="t2">${t2}</div>` : ''}</div>${right}</div>`;
  const tl = (items) => `<div class="tl" style="margin-top:0">${items.map(([cls, t, s]) => `<div><span class="dot ${cls}">${cls === 'done' ? icon('check', 14) : ''}</span><span><b>${t}</b><small>${s}</small></span></div>`).join('')}</div>`;
  const sum = (rows) => rows.map(([k, v]) => `<div class="row" style="padding:13px 16px"><div class="tx"><div class="t2">${k}</div><div class="t1" style="font-size:15px;margin-top:3px">${v}</div></div></div>`).join('');

  // ---- Admin ----
  add('23-adm-queue', 'Admin: accounts to verify', std({ back: false, co: true }, `<h1 class="h1" style="font-size:30px;margin-top:14px">जाँच के लिए खाते</h1><p class="sub">New accounts to verify</p>
    ${tabs('जाँच बाकी 4', 'भेजे गए 3', 'बदलाव 1', 0)}
    ${card(
      listRow('अ', 'अमित कुमार', 'Field engineer', 'जमा 24 Nov, 10:30 · दस्तावेज़ 3/3', pill('warn', 'जाँच बाकी')) +
      listRow('स', 'सुनीता देवी', 'Manager', 'जमा 24 Nov, 09:10 · दस्तावेज़ 3/3', pill('warn', 'जाँच बाकी')) +
      listRow('प', 'प्रिया सिंह', 'Admin', 'जमा 23 Nov, 15:05 · दस्तावेज़ 3/3', pill('warn', 'जाँच बाकी')) +
      listRow('म', 'मोहित शर्मा', 'Field engineer', 'जमा 23 Nov, 11:20 · दस्तावेज़ 1/3', pill('err', 'अधूरा')), 'margin-top:16px;padding:0;overflow:hidden')}
    <div class="note">आप जाँच कर सकते हैं; अंतिम मंज़ूरी सुपर एडमिन देगा / You verify; the Super Admin approves</div>`));

  add('24-adm-verify-1-docs', 'Admin verify 1/3: documents', std({ step: '1 / 3' }, `<div style="margin-top:8px">${prog(1, 3)}</div>
    <h1 class="h1" style="font-size:30px">दस्तावेज़ जाँचें</h1><p class="sub">Check each document</p>${person()}
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px">
      ${docRow('user', 'पासपोर्ट फ़ोटो', 'photo_amit.jpg', pill('ok', 'स्वीकृत', 'check'))}
      ${docRow('id', 'पहचान पत्र', 'aadhaar_front.pdf', pill('ok', 'स्वीकृत', 'check'))}
      ${docRow('home', 'पते का प्रमाण', 'electricity_bill.jpg', `<span class="link">खोलें / Open</span>`)}
    </div>`, `${btn('आगे', 'Next', 'off')}`));

  add('25-adm-verify-2-note', 'Admin verify 2/3: note', std({ step: '2 / 3' }, `<div style="margin-top:8px">${prog(2, 3)}</div>
    <h1 class="h1" style="font-size:30px">सुपर एडमिन के लिए नोट</h1><p class="sub">Optional, helps the final decision</p>
    ${card(`<div style="font-size:12px;color:var(--muted);margin-bottom:8px"><b style="color:var(--ink)">नोट</b> / Note</div><div class="field" style="height:auto;min-height:118px;align-items:flex-start;padding:14px"><span class="v" style="line-height:1.5">पहचान पत्र और पते का प्रमाण एक ही नाम पर हैं।<br><span style="color:var(--muted)">ID and address proof match.</span></span></div>`, 'margin-top:18px;padding:18px')}
    <div class="note2" style="margin-top:14px">आप केवल जाँच कर सकते हैं। मंज़ूरी के बाद ही अमित लॉग इन कर पाएगा।<div class="mut" style="font-size:12px;margin-top:2px">You can only verify. Amit can log in only after the Super Admin approves.</div></div>`, `${btn('आगे', 'Next')}`));

  add('26-adm-verify-3-send', 'Admin verify 3/3: review and send', std({ step: '3 / 3' }, `<div style="margin-top:8px">${prog(3, 3)}</div>
    <h1 class="h1" style="font-size:30px">भेजने से पहले देखें</h1><p class="sub">Review and send</p>
    ${card(sum([['व्यक्ति / Person', 'अमित कुमार · Field engineer'], ['दस्तावेज़ / Documents', '3 / 3 आपने जाँचे / verified by you'], ['नोट / Note', 'ID and address proof match.'], ['अगला / Next', 'सुपर एडमिन की अंतिम मंज़ूरी / Super Admin final approval']]), 'margin-top:16px;padding:0;overflow:hidden')}`,
    `${btn('सुपर एडमिन को भेजें', 'Send to Super Admin')}${btn('बदलाव माँगें', 'Ask for changes', 'ghost')}<div class="center" style="color:var(--err)">अस्वीकार करें / Reject</div>`));

  add('27-adm-sent', 'Admin: sent to Super Admin', std({ back: false }, `<div style="margin-top:22px">${heroOf(p, 'check', 'ok')}</div>
    <h1 class="h1" style="font-size:30px;margin-top:18px">सुपर एडमिन को भेज दिया</h1><p class="sub">Sent for final approval</p>
    ${card(tl([['done', 'जमा हुआ', 'Submitted · 24 Nov, 10:30'], ['done', 'आपने जाँचा', 'Verified by you · 24 Nov, 11:20'], ['now', 'सुपर एडमिन की मंज़ूरी', 'Final approval · waiting']]), 'margin-top:20px;padding:18px')}`,
    `${btn('अगला खाता', 'Next account')}${btn('सूची पर जाएँ', 'Back to list', 'ghost')}`));

  // ---- Super Admin ----
  add('28-sa-queue', 'Super Admin: final approvals', std({ back: false }, `<h1 class="h1" style="font-size:30px;margin-top:14px">अंतिम मंज़ूरी</h1><p class="sub">Verified by admins, waiting for you</p>
    ${tabs('आपके लिए 3', 'मंज़ूर', 'लौटाए', 0)}
    ${card(
      listRow('अ', 'अमित कुमार', 'Field engineer', 'रवि शर्मा ने जाँचा · 24 Nov, 11:20', pill('ok', '3/3', 'check')) +
      listRow('स', 'सुनीता देवी', 'Manager', 'रवि शर्मा ने जाँचा · 24 Nov, 11:24', pill('ok', '3/3', 'check')) +
      listRow('प', 'प्रिया सिंह', 'Admin', 'रवि शर्मा ने जाँचा · 24 Nov, 11:30', pill('ok', '3/3', 'check')), 'margin-top:16px;padding:0;overflow:hidden')}
    <div class="note">चुनें और अंतिम फ़ैसला दें / Open one to give the final decision</div>`));

  add('29-sa-review-1', 'Super Admin review 1/2: admin check', std({ step: '1 / 2' }, `<div style="margin-top:8px">${prog(1, 2)}</div>
    <h1 class="h1" style="font-size:30px">एडमिन की जाँच</h1><p class="sub">What the Admin checked</p>${person('Field engineer')}
    ${card(`<div class="row" style="align-items:flex-start">${av('RS', 40, 'color-mix(in srgb,var(--accent) 22%,var(--card))')}<div class="tx"><div class="t1">रवि शर्मा · Admin</div><div class="t2">24 Nov, 11:20</div><div style="margin-top:8px;font-size:14px;line-height:1.45">“पहचान पत्र और पते का प्रमाण एक ही नाम पर हैं।”<div class="mut" style="font-size:12px;margin-top:2px">ID and address proof match.</div></div></div></div>`, 'margin-top:14px;padding:0')}
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">
      ${docRow('user', 'पासपोर्ट फ़ोटो', '', pill('ok', 'जाँचा', 'check'))}${docRow('id', 'पहचान पत्र', '', pill('ok', 'जाँचा', 'check'))}${docRow('home', 'पते का प्रमाण', '', pill('ok', 'जाँचा', 'check'))}</div>`, `${btn('आगे', 'Next')}`));

  add('30-sa-review-2', 'Super Admin review 2/2: approve', std({ step: '2 / 2' }, `<div style="margin-top:8px">${prog(2, 2)}</div>
    <h1 class="h1" style="font-size:30px">भूमिका और मंज़ूरी</h1><p class="sub">Assign the role and approve</p>
    ${card(fieldList(p, [{ hi: 'भूमिका', en: 'Role to assign', v: 'फील्ड इंजीनियर', ic: 'user', focus: true }]), 'margin-top:18px;padding:18px')}
    <div class="note2" style="margin-top:14px">मंज़ूरी के बाद अमित अपने फ़ोन और पासवर्ड से लॉग इन कर सकेगा।<div class="mut" style="font-size:12px;margin-top:2px">After approval Amit can log in with his phone and password.</div></div>`,
    `${btn('मंज़ूर करें, लॉग इन चालू', 'Approve & allow login')}${btn('एडमिन को वापस भेजें', 'Send back to Admin', 'ghost')}<div class="center" style="color:var(--err)">अस्वीकार करें / Reject</div>`));

  add('31-sa-done', 'Super Admin: approved', std({ back: false }, `<div style="margin-top:22px">${heroOf(p, 'check', 'ok')}</div>
    <h1 class="h1" style="font-size:30px;margin-top:18px">अमित अब लॉग इन कर सकता है</h1><p class="sub">Amit can log in now</p>
    ${card(sum([['जाँच / Verified', 'रवि शर्मा (Admin) · 11:20'], ['मंज़ूरी / Approved', 'आप (Super Admin) · 11:42'], ['सूचना / Notified', 'ईमेल और नोटिफ़िकेशन भेजा / Email and notification sent']]), 'margin-top:18px;padding:0;overflow:hidden')}`,
    `${btn('अगला आवेदन', 'Next application')}${btn('सूची पर जाएँ', 'Back to list', 'ghost')}`));

  // ---- Applicant ----
  add('32-waiting-final', 'Applicant: waiting for final approval', std({ back: false }, `<h1 class="h1" style="font-size:30px;margin-top:14px">अंतिम मंज़ूरी का इंतज़ार</h1><p class="sub">Waiting for final approval · your documents are verified</p>
    ${card(tl([['done', 'जमा हुआ', 'Submitted · 24 Nov, 10:30'], ['done', 'एडमिन ने जाँचा', 'Verified by Admin · 24 Nov, 11:20'], ['now', 'सुपर एडमिन की मंज़ूरी', 'Final approval · in progress'], ['', 'लॉग इन चालू', 'Login enabled · after approval']]) + `<div class="chk" style="border-top:1px solid var(--line);padding-top:12px;margin-top:6px"><span>संदर्भ / Ref</span><b style="color:var(--ink)">APP-2026-0412</b></div>`, 'margin-top:18px;padding:18px 18px 14px')}`,
    `${btn('स्थिति देखें', 'Check status', 'ghost')}<div class="center">${link('लॉग आउट / Log out')}</div>`));

  // ---- Extra screens (missing set) ----
  const para = (hi, en) => '<p class="sub" style="margin-top:14px">' + hi + '</p><p class="sub" style="margin-top:4px;font-size:14px">' + en + '</p>';
  add('40-m-document-viewer', 'Document viewer', std({}, '<h1 class="h1" style="font-size:28px;margin-top:10px">पहचान पत्र</h1><p class="sub">ID proof · aadhaar_front.pdf</p>' + card('<div style="height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--muted)">' + icon('id', 76) + '<div style="font-size:13px">aadhaar_front.pdf · 3.8 MB</div></div>', 'margin-top:16px;padding:12px') + '<div style="display:flex;justify-content:center;gap:10px;margin-top:16px">' + ['minus', 'plus', 'refresh'].map(i => '<span style="width:52px;height:44px;border-radius:22px;background:var(--var);display:flex;align-items:center;justify-content:center">' + icon(i, 20) + '</span>').join('') + '</div>', btn('स्वीकार करें', 'Accept') + btn('बदलें', 'Needs change', 'ghost')));
  add('41-m-terms-privacy', 'Terms and privacy', std({}, '<h1 class="h1" style="font-size:30px;margin-top:10px">शर्तें और गोपनीयता</h1><p class="sub">Terms and privacy</p>' + card([['आपके दस्तावेज़ सुरक्षित रहते हैं', 'Your documents stay private'], ['सिर्फ़ एडमिन आपके दस्तावेज़ देखेंगे', 'Only admins can view them'], ['हर देखना ऑडिट होता है', 'Every view is logged']].map(r => '<div class="row"><span class="ok">' + icon('check', 20) + '</span><div class="tx"><div class="t1" style="font-size:15px">' + r[0] + '</div><div class="t2">' + r[1] + '</div></div></div>').join(''), 'margin-top:18px;padding:0;overflow:hidden') + '<div class="chk" style="margin-top:18px;justify-content:flex-start;gap:12px"><span class="box">' + icon('check', 13) + '</span><span style="font-size:15px;color:var(--ink)"><b>मैं सहमत हूँ</b> / I agree</span></div><div class="note" style="margin-top:14px">' + link('गोपनीयता नीति / Privacy policy') + ' &nbsp;·&nbsp; ' + link('शर्तें / Terms') + '</div>', btn('आगे', 'Continue')));
  add('42-m-account-locked', 'Account locked', std({ back: false }, '<div style="margin-top:28px">' + heroOf(p, 'lock', 'accent') + '</div><h1 class="h1" style="font-size:30px;margin-top:20px">खाता लॉक हो गया</h1><p class="sub">Account locked</p>' + para('बहुत ज़्यादा गलत कोशिशें। 15 मिनट बाद फिर कोशिश करें।', 'Too many wrong attempts. Try again in 15 minutes.') + '<div style="margin-top:18px">' + pill('warn', '14:32', 'clock') + '</div>', btn('पासवर्ड रीसेट करें', 'Reset password') + '<div class="center">' + link('एडमिन से संपर्क करें / Contact admin') + '</div>'));
  add('43-m-notification-permission', 'Notification permission', std({ back: false }, '<div style="margin-top:28px">' + heroOf(p, 'bell', 'accent') + '</div><h1 class="h1" style="font-size:30px;margin-top:20px">सूचनाओं की अनुमति</h1><p class="sub">Notification permission</p>' + para('मंज़ूरी और काम की सूचना पाएँ।', 'Get approval and job updates.'), btn('अनुमति दें', 'Allow notifications') + '<div class="center">' + link('अभी नहीं / Not now') + '</div>'));
  add('44-m-welcome', 'Welcome first login', std({ back: false }, '<div style="margin-top:20px">' + heroOf(p, 'check', 'ok') + '</div><h1 class="h1" style="font-size:30px;margin-top:18px">स्वागत है, अमित!</h1><p class="sub">Welcome, Amit!</p>' + para('आपका खाता तैयार है।', 'Your account is ready.') + card([['wrench', 'काम और टिकट', 'Jobs and tickets'], ['box', 'पुर्ज़े और स्टॉक', 'Parts and stock'], ['clock', 'उपस्थिति', 'Attendance']].map(r => '<div class="row"><span class="link">' + icon(r[0], 24) + '</span><div class="tx"><div class="t1">' + r[1] + '</div><div class="t2">' + r[2] + '</div></div></div>').join(''), 'margin-top:20px;padding:0;overflow:hidden'), btn('शुरू करें', 'Get started')));
}

// ---------------- web ----------------
export function approvalWeb({ theme, W, HEAD, CO, chip, stat, th, td, page, sideCompany }) {
  const pill = (cls, t) => `<span class="pillst ${cls}">${t}</span>`;
  const shell = (id, title, role, inner) => W.push({ id, title, html: `<!doctype html><html lang="hi" data-theme="${theme}"><head>${HEAD}</head><body><div class="w2" style="flex-direction:column">
    <div style="height:68px;display:flex;align-items:center;padding:0 32px;border-bottom:1px solid var(--line);justify-content:space-between;flex:none"><div class="co" style="font-size:18px"><img src="${CO.logo}" style="width:38px;height:38px"><span class="serif" style="font-weight:700">${CO.name}</span></div><div style="display:flex;align-items:center;gap:18px;color:var(--muted);font-size:14px"><span class="pillst" style="background:var(--var);color:var(--ink)">${role}</span><div class="lang"><span class="on">हिन्दी</span><span>English</span></div></div></div>${inner}</div></body></html>` });
  const btnP = (hi, en) => `<div class="wbtn" style="margin:0">${hi} <span style="font-weight:500;opacity:.8">(${en})</span></div>`;
  const btnO = (hi, en) => `<div class="wbtn out" style="height:50px">${hi} / ${en}</div>`;
  const rej = `<div style="text-align:center;color:var(--err);font-size:14px">अस्वीकार करें / Reject</div>`;
  const timeline = (items) => `<div style="display:flex;flex-direction:column;gap:14px">${items.map(([c, t, s]) => `<div style="display:flex;gap:12px;align-items:flex-start"><span class="pillst ${c}" style="padding:0;width:22px;height:22px;justify-content:center;border-radius:50%;flex:none">${c === 'ok' ? icon('check', 13) : ''}</span><div><div style="font-weight:600;font-size:14px">${t}</div><div style="font-size:12.5px;color:var(--muted);margin-top:2px">${s}</div></div></div>`).join('')}</div>`;
  const rowsSA = [['अमित कुमार', 'Field engineer', '24 Nov, 11:20', 'ID and address proof match.', true], ['सुनीता देवी', 'Manager', '24 Nov, 11:24', 'All documents are clear.'], ['प्रिया सिंह', 'Admin', '24 Nov, 11:30', 'Checked with the owner.'], ['रीना गुप्ता', 'Workshop engineer', '23 Nov, 18:30', 'Resubmitted after changes.'], ['विकास यादव', 'Field engineer', '23 Nov, 12:15', 'Address proof is a rent deed.']];

  // 17 send for final approval (modal)
  shell('17-send-final', 'Admin: send for final approval', 'रवि शर्मा · Admin', `<div style="position:relative;flex:1;min-height:0;overflow:hidden">
    <div style="padding:26px 32px;opacity:.5;display:flex;flex-direction:column;gap:18px"><h1 class="serif" style="font-size:28px;font-weight:700">नए खातों की जाँच</h1><div style="display:flex;gap:14px">${stat(5, 'जाँच बाकी', 'To verify', 'warn')}${stat(3, 'सुपर एडमिन को भेजे', 'Sent to Super Admin', 'ok')}${stat(1, 'बदलाव माँगे', 'Changes asked', 'err')}</div><div class="card" style="height:300px;border-radius:16px"></div></div>
    <div style="position:absolute;inset:0;background:rgba(34,32,28,.45);display:flex;align-items:center;justify-content:center"><div class="card" style="width:560px;padding:32px;border-radius:24px;display:flex;flex-direction:column;gap:16px">
      <div><h2 class="serif" style="font-size:26px;font-weight:700">सुपर एडमिन को भेजें</h2><div style="color:var(--muted);margin-top:4px">Send for final approval</div></div>
      <div class="card" style="padding:14px 16px;border-radius:14px;background:var(--var);display:flex;gap:12px;align-items:center">${av('अ', 44, 'var(--card)')}<div><b>अमित कुमार</b> · Field engineer<div style="font-size:13px;color:var(--muted);margin-top:2px">3 / 3 दस्तावेज़ आपने जाँचे / documents verified by you</div></div></div>
      <div><div style="font-size:13px;margin-bottom:6px"><b>नोट</b> <span style="color:var(--muted)">/ Note for Super Admin (optional)</span></div><div class="field" style="height:auto;min-height:84px;padding:14px;align-items:flex-start"><span class="v">ID and address proof match.</span></div></div>
      <div class="note2">मंज़ूरी के बाद ही अमित लॉग इन कर पाएगा / Amit can log in only after the Super Admin approves</div>
      ${btnP('सुपर एडमिन को भेजें', 'Send for final approval')}<div style="text-align:center;color:var(--muted)">रद्द करें / Cancel</div></div></div></div>`);

  // 18 Super Admin queue
  shell('18-sa-queue', 'Super Admin: final approvals', 'अंशु गुप्ता · Super Admin', `<div style="display:flex;flex:1;min-height:0">
    <div style="flex:1.25;padding:26px 32px;display:flex;flex-direction:column;gap:18px;min-width:0">
      <div><h1 class="serif" style="font-size:28px;font-weight:700">अंतिम मंज़ूरी</h1><p style="margin-top:4px;color:var(--muted)">Verified by admins, waiting for you</p></div>
      <div style="display:flex;gap:14px">${stat(5, 'आपके लिए', 'For you', 'warn')}${stat(4, 'आज मंज़ूर', 'Approved today', 'ok')}${stat(1, 'लौटाए', 'Sent back', 'err')}</div>
      <div style="display:flex;gap:10px">${chip('आपके लिए / For you', true)}${chip('मंज़ूर / Approved')}${chip('लौटाए / Sent back')}</div>
      <div class="card" style="overflow:hidden;border-radius:16px"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr>${th('नाम / Name')}${th('किसने जाँचा / Verified by')}${th('जाँचा / When')}${th('दस्तावेज़ / Docs')}</tr>${rowsSA.map(r => `<tr style="${r[4] ? 'background:var(--var)' : ''}"><td style="${td}"><div style="display:flex;align-items:center;gap:12px">${av(r[0][0])}<div><b>${r[0]}</b><div style="font-size:12px;color:var(--muted)">${r[1]}</div></div></div></td><td style="${td}">रवि शर्मा · Admin</td><td style="${td}">${r[2]}</td><td style="${td}">${pill('ok', '3/3 ✓')}</td></tr>`).join('')}</table></div></div>
    <div style="width:480px;border-left:1px solid var(--line);padding:26px 30px;display:flex;flex-direction:column;gap:16px;flex:none">
      <div style="display:flex;gap:14px;align-items:center">${av('अ', 56)}<div><div class="serif" style="font-size:22px;font-weight:700">अमित कुमार</div><div style="color:var(--muted);font-size:14px">Field engineer · +91 98765 43210</div></div></div>
      <div class="card" style="border-radius:16px;padding:16px;border-left:4px solid var(--accent)"><div style="display:flex;gap:10px;align-items:center">${av('RS', 34)}<div><b>रवि शर्मा · Admin</b><div style="font-size:12px;color:var(--muted)">24 Nov, 11:20</div></div></div><div style="margin-top:10px;font-size:14px;line-height:1.5">“ID and address proof match.”</div></div>
      <div style="display:flex;gap:8px">${pill('ok', 'पासपोर्ट फ़ोटो ✓')}${pill('ok', 'पहचान पत्र ✓')}${pill('ok', 'पते का प्रमाण ✓')}</div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('मंज़ूर करें, लॉग इन चालू', 'Approve & allow login')}${btnO('एडमिन को वापस भेजें', 'Send back to Admin')}${rej}</div></div></div>`);

  // 19 Super Admin detail
  shell('19-sa-detail', 'Super Admin: final approval detail', 'अंशु गुप्ता · Super Admin', `<div style="display:flex;flex:1;min-height:0">
    <div style="flex:1.3;padding:26px 32px;display:flex;flex-direction:column;gap:16px;min-width:0">
      <div style="display:flex;gap:14px;align-items:center">${av('अ', 56)}<div><div class="serif" style="font-size:26px;font-weight:700">अमित कुमार</div><div style="color:var(--muted)">Field engineer · APP-2026-0412</div></div><span style="margin-left:auto">${pill('ok', 'रवि शर्मा ने जाँचा ✓')}</span></div>
      <div style="display:flex;gap:8px">${chip('पासपोर्ट फ़ोटो')}${chip('पहचान पत्र', true)}${chip('पते का प्रमाण')}</div>
      <div style="flex:1;border-radius:20px;background:var(--var);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--muted)">${icon('id', 72)}<div>aadhaar_front.pdf · 3.8 MB</div><div style="display:flex;gap:8px">${pill('ok', 'साफ़ / Clear')}<span class="link">बड़ा करें / Zoom</span></div></div></div>
    <div style="width:470px;border-left:1px solid var(--line);padding:26px 30px;display:flex;flex-direction:column;gap:18px;flex:none">
      <div class="card" style="border-radius:16px;padding:16px;border-left:4px solid var(--accent)"><div style="font-size:12px;color:var(--muted);margin-bottom:8px">एडमिन की जाँच / Admin check</div><div style="display:flex;gap:10px;align-items:center">${av('RS', 36)}<div><b>रवि शर्मा · Admin</b><div style="font-size:12px;color:var(--muted)">24 Nov, 11:20</div></div></div><div style="margin-top:10px;font-size:14px;line-height:1.5">“ID and address proof match.”</div></div>
      <div><div style="font-size:13px;margin-bottom:6px"><b>भूमिका</b> <span style="color:var(--muted)">/ Role to assign</span></div><div class="field" style="height:48px;border-radius:12px"><span class="v">फील्ड इंजीनियर</span>${icon('chev')}</div></div>
      ${timeline([['ok', 'जमा हुआ / Submitted', '24 Nov, 10:30'], ['ok', 'एडमिन ने जाँचा / Verified by Admin', '24 Nov, 11:20 · रवि शर्मा'], ['warn', 'आपकी मंज़ूरी / Your approval', 'अब / Now']])}
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btnP('मंज़ूर करें, लॉग इन चालू', 'Approve & allow login')}${btnO('एडमिन को वापस भेजें', 'Send back to Admin')}${rej}</div></div></div>`);

  // 20 done
  shell('20-sa-done', 'Super Admin: approved', 'अंशु गुप्ता · Super Admin', `<div style="flex:1;display:flex;align-items:center;justify-content:center"><div class="card" style="width:620px;padding:40px;border-radius:24px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center">
    <div style="width:84px;height:84px;border-radius:50%;background:color-mix(in srgb,var(--ok) 18%,var(--card));color:var(--ok);display:flex;align-items:center;justify-content:center">${icon('check', 40)}</div>
    <h1 class="serif" style="font-size:30px;font-weight:700">अमित अब लॉग इन कर सकता है</h1><div style="color:var(--muted)">Amit can log in now</div>
    <div style="width:100%;text-align:left;margin-top:8px"><div class="sumrow"><span class="ok">${icon('check')}</span><div><div class="k">जाँच / Verified</div><div class="v">रवि शर्मा (Admin) · 11:20</div></div></div><div class="sumrow"><span class="ok">${icon('check')}</span><div><div class="k">मंज़ूरी / Approved</div><div class="v">आप (Super Admin) · 11:42</div></div></div><div class="sumrow"><span class="ok">${icon('check')}</span><div><div class="k">सूचना / Notified</div><div class="v">ईमेल और नोटिफ़िकेशन भेजा / Email and notification sent</div></div></div></div>
    <div style="width:100%;display:flex;gap:12px;margin-top:8px"><div class="wbtn" style="margin:0;flex:1">अगला आवेदन <span style="font-weight:500;opacity:.8">(Next application)</span></div><div class="wbtn out" style="flex:1;height:auto">सूची पर जाएँ / Back to list</div></div></div></div>`);

  // 21 applicant waiting (company panel)
  W.push({ id: '21-waiting-final', title: 'Applicant: waiting for final approval', html: page(theme, sideCompany(), `<div class="wcard"><div class="wh"><h1>अंतिम मंज़ूरी का इंतज़ार</h1><span>Waiting for final approval</span></div><p class="wp">आपके दस्तावेज़ एडमिन ने जाँच लिए हैं। Your documents are verified.</p>
    <div style="margin-top:24px">${timeline([['ok', 'जमा हुआ / Submitted', '24 Nov, 10:30'], ['ok', 'एडमिन ने जाँचा / Verified by Admin', '24 Nov, 11:20'], ['warn', 'सुपर एडमिन की मंज़ूरी / Final approval', 'चल रही है / In progress'], ['', 'लॉग इन चालू / Login enabled', 'मंज़ूरी के बाद / After approval']])}</div>
    <div class="sumrow" style="margin-top:18px;border-top:1px solid var(--line)"><div><div class="k">संदर्भ / Ref</div><div class="v">APP-2026-0412</div></div></div>
    <div class="wbtn out" style="margin-top:14px;height:50px">स्थिति देखें / Check status</div></div>`) });

  // 22 document viewer (Admin)
  shell('22-doc-viewer', 'Admin: document viewer', 'रवि शर्मा · Admin', '<div style="display:flex;flex:1;min-height:0"><div style="flex:1.3;padding:26px 32px;display:flex;flex-direction:column;gap:16px;min-width:0"><div style="display:flex;gap:8px">' + chip('पासपोर्ट फ़ोटो') + chip('पहचान पत्र', true) + chip('पते का प्रमाण') + '</div><div style="flex:1;border-radius:20px;background:var(--var);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--muted)">' + icon('id', 80) + '<div>aadhaar_front.pdf · 3.8 MB</div></div><div style="display:flex;justify-content:center;gap:10px">' + ['minus', 'plus', 'refresh'].map(i => '<span style="width:64px;height:44px;border-radius:22px;background:var(--var);display:flex;align-items:center;justify-content:center">' + icon(i, 20) + '</span>').join('') + '</div></div><div style="width:440px;border-left:1px solid var(--line);padding:26px 30px;display:flex;flex-direction:column;gap:18px;flex:none"><div style="display:flex;gap:14px;align-items:center">' + av('अ', 56) + '<div><div class="serif" style="font-size:22px;font-weight:700">अमित कुमार</div><div style="color:var(--muted);font-size:14px">Field engineer · APP-2026-0412</div></div></div><div style="display:flex;gap:8px">' + pill('warn', 'जाँच जारी / Reviewing') + '</div><div class="card" style="border-radius:16px;padding:16px;font-size:14px;line-height:1.6;color:var(--muted)">दस्तावेज़ साफ़ है? नाम और फ़ोटो मिलाएँ।<br>Is the document clear? Match the name and photo.</div><div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">' + btnP('स्वीकार करें', 'Accept') + btnO('बदलें', 'Needs change') + '</div></div></div>');
}
