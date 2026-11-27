const fs=require('fs');
const D='file:///'+process.argv[2]+'/';
const jobs=[
 {name:'brand-sheet-light-gold',file:'25.webp',w:1392,h:768,dark:false,keep:[[585,68,805,168],[298,466,448,532],[108,622,218,670],[418,622,520,670],[1192,452,1304,490]]},
 {name:'brand-sheet-dark-gold',file:'26.webp',w:1392,h:768,dark:true,keep:[[585,68,805,168],[298,466,448,532],[108,622,218,670],[418,622,520,670],[1192,452,1304,490]]},
 {name:"app-icons-gold",file:"27.webp",w:1376,h:768,dark:false,keep:[[262,190,448,275],[925,190,1112,275]]}
];
const js=`
function run(file,w,h,keep,dark){return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,w,h),a=d.data;
const stops=dark?[[0xA2,0xA0,0x9A],[0xC2,0xBE,0xB2],[0xEC,0xDF,0xB4]]:[[0x82,0x7F,0x79],[0xA9,0xA5,0x9C],[0xDD,0xCF,0x9E]];
const ramp=t=>{t=Math.max(0,Math.min(1,t));const k=t*2,i=Math.min(1,Math.floor(k)),f=k-i;return [0,1,2].map(j=>stops[i][j]*(1-f)+stops[i+1][j]*f)};
for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){let skip=false;for(const r of keep){if(xx>=r[0]&&xx<=r[2]&&yy>=r[1]&&yy<=r[3]){skip=true;break}}if(skip)continue;
const i=(yy*w+xx)*4;const R=a[i]/255,G=a[i+1]/255,B=a[i+2]/255;const mx=Math.max(R,G,B),mn=Math.min(R,G,B),s=mx-mn;if(s<((dark||(w==1376&&xx>688))?0.17:(w==1376?0.13:0.085)))continue;
let hh;if(mx==R)hh=((G-B)/s)%6;else if(mx==G)hh=(B-R)/s+2;else hh=(R-G)/s+4;hh*=60;if(hh<0)hh+=360;
if(hh<165||hh>335)continue;
const wgt=Math.max(0,Math.min(1,(s-((dark||(w==1376&&xx>688))?0.17:(w==1376?0.13:0.085)))/0.16));
const t0=Math.max(0,Math.min(1,(hh-185)/(300-185)));const t=Math.pow(t0,2.0);const base=ramp(t);const L=0.2126*R+0.7152*G+0.0722*B;const lref=dark?0.5:0.5;const k=Math.max(0.82,Math.min(1.28,L/lref));
const o=[base[0]*k,base[1]*k,base[2]*k];
a[i]=Math.min(255,a[i]*(1-wgt)+o[0]*wgt);a[i+1]=Math.min(255,a[i+1]*(1-wgt)+o[1]*wgt);a[i+2]=Math.min(255,a[i+2]*(1-wgt)+o[2]*wgt);}
x.putImageData(d,0,0);document.body.appendChild(c);res();};im.src=SRC+file;});}
`;
for(const j of jobs){fs.writeFileSync('r-'+j.name+'.html','<body style="margin:0;background:#000"><script>const SRC="'+D+'";'+js+'run("'+j.file+'",'+j.w+','+j.h+','+JSON.stringify(j.keep)+','+j.dark+');</script></body>');}
console.log(jobs.map(j=>j.name+' '+j.w+'x'+j.h).join('|'));
