import os,subprocess,sys
d=os.path.dirname(os.path.abspath(__file__))
names=["01-rejected","02-max-attempts","03-admin-ask-changes","04-reject-reason","05-send-back","06-login-error","07-account-locked","08-account-disabled","09-document-viewer","10-terms-privacy"]
edge=r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
for i,(out,grp) in enumerate([("web-dark-overview",names[:5]),("web-dark-overview-2",names[5:])]):
    cells="".join('<div class="c"><img src="%s.png" onerror="this.style.visibility=\'hidden\'"><p>%s</p></div>'%(n,n) for n in grp)
    h='<html><body style="margin:0;background:#0d0d0e;color:#9A968C;font:14px sans-serif"><div style="display:grid;grid-template-columns:800px 800px;gap:16px;padding:16px;width:1632px">%s</div><style>img{width:800px;height:500px;display:block}p{margin:4px 0 0}</style></body></html>'%cells
    open(os.path.join(d,out+".html"),"w").write(h)
    subprocess.run([edge,"--headless=new","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files","--window-size=1664,1700","--virtual-time-budget=6000","--screenshot="+os.path.join(d,out+".png"),"file:///"+os.path.join(d,out+".html").replace("\\","/")])
