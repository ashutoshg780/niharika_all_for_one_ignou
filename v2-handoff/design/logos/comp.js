const fs=require('fs');
const D='file:///C:/Users/ashut/AppData/Local/Temp/claude/3904edbbb7a75917/2762db96-e51d-4bd5-903c-1f520c7c736a/images/';
const defs=(x1,x2)=>'<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="0" x2="'+x2+'" y2="0"><stop offset="0" stop-color="#19C6F0"/><stop offset="0.35" stop-color="#2F6BF2"/><stop offset="0.7" stop-color="#7B4DF0"/><stop offset="1" stop-color="#D14BFF"/></linearGradient></defs>';
const line=(w,h,x1,x2,y,xs,fill,sw,r)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" style="position:absolute;left:0;top:0">'+defs(x1,x2)+'<path d="M'+x1+' '+y+'H'+x2+'" stroke="url(#g)" stroke-width="'+sw+'" stroke-linecap="round"/>'+xs.map(c=>'<circle cx="'+c+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="url(#g)" stroke-width="'+(sw-1)+'"/>').join('')+'</svg>';
const items=[
 ['app-icon-light','16.webp',1024,1024,line(1024,1024,178,880,700,[292,505,745],'#FFFFFF',7,13)],
 ['brand-sheet-light','17.webp',1392,768,line(1392,768,375,1020,376,[490,705,912],'#F4F7FC',4,6)],
 ['brand-sheet-dark','18.webp',1392,768,line(1392,768,375,1020,376,[490,705,912],'#0B0F22',4,6)],
 ['app-icon-dark','19.webp',1024,1024,line(1024,1024,178,880,700,[292,505,745],'#141A33',7,13)]
];
for(const [n,f,w,h,svg] of items){fs.writeFileSync('c-'+n+'.html','<body style="margin:0"><div style="position:relative;width:'+w+'px;height:'+h+'px"><img src="'+D+f+'" style="width:'+w+'px;height:'+h+'px;display:block">'+svg+'</div></body>');}
console.log(items.map(i=>i[0]+' '+i[2]+'x'+i[3]).join('|'));
