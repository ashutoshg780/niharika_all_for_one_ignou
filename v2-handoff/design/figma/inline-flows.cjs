const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
for(const f of ['job-cycle-flow','stock-cycle-flow']){
  let h=fs.readFileSync(path.join(root,f+'.html'),'utf8');let miss=0,n=0;
  h=h.replace(/src="([^"]+\.png)"/g,(m,p)=>{const fp=path.join(root,p);if(!fs.existsSync(fp)){miss++;return m}n++;return 'src="data:image/png;base64,'+fs.readFileSync(fp).toString('base64')+'"'});
  fs.writeFileSync(path.join(__dirname,'flows-'+f+'.html'),h);
  console.log(f,'images inlined',n,'missing',miss,(h.length/1e6).toFixed(1)+'MB');
}
