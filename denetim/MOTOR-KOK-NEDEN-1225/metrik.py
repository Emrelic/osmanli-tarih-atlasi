import re,sys,glob,os,json
rows=[]
for f in sorted(glob.glob(sys.argv[1]+'/n/*.txt'),key=lambda p:int(os.path.basename(p)[:-4])):
    t=open(f,encoding='utf8').read(); n=int(os.path.basename(f)[:-4])
    m=re.search(r'\*\*Not \(Emrelic\):\*\*\n\n(.*?)\n\n---',t,re.S)
    e=(m.group(1) if m else '').lower()
    tar=re.search(r'\[(\d{4}-\d\d-\d\d)\]',t.split('\n')[0]); yil=tar.group(1)[:4] if tar else '?'
    ic=re.findall(r'İçindeki yerleşimler\*\* \((\d+)\)',t)
    sah=re.findall(r'Alandaki sahipler\*\* \((\d+) örnek nokta\): (.*)',t)
    yak=re.findall(r'En yakın yerleşimler:\*\* ([^\n]*)',t)
    boy=re.findall(r'≈ (\d+) × (\d+) km',t)
    kw=[]
    for k,pat in [('dayanm','dayanm|oturmu|oturmam|yaslan|taş'),('bosluk','boşluk|boş |bos|renksiz'),('ustuste','üst|binen|binmi|üstü'),('yuvarlak','yuvarlak|daire'),('kod','kod'),('turkiye','türkiye görn|türkiye mi'),('devlet_var_mi','varmı|var mı|varmıymış|doğru mu|doğrumu')]:
        if re.search(pat,e): kw.append(k)
    ar=int(re.search(r'(\d+)',ic[0]).group(1)) if ic else None
    rows.append(dict(n=n,yil=yil,ic=ar,sah=(sah[0][1][:90] if sah else ''),boy=boy[0] if boy else None,yak=(yak[0][:110] if yak else ''),kw=kw))
json.dump(rows,open(sys.argv[1]+'/metrik.json','w'),ensure_ascii=False)
for r in rows: print(r['n'],r['yil'],'ic=',r['ic'],r['boy'],','.join(r['kw']),'|',r['sah'][:70],'|',r['yak'][:70])
