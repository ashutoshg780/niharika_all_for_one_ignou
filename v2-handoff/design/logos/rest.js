const fs=require('fs');const D='file:///C:/Users/ashut/AppData/Local/Temp/claude/3904edbbb7a75917/2762db96-e51d-4bd5-903c-1f520c7c736a/images/';
const items=[['25.webp',1392,768,'brand-sheet-light'],['26.webp',1392,768,'brand-sheet-dark'],['27.webp',1376,768,'app-icons']];
for(const [f,w,h,n] of items)fs.writeFileSync('rs-'+n+'.html','<body style="margin:0"><img src="'+D+f+'" style="display:block;width:'+w+'px;height:'+h+'px"></body>');
