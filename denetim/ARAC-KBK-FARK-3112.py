# KBK=0 / KBK=1 farki: ek parcalar, bugunku ulke ortusmesi, oteki cinslerde fark
import json,math,sys,collections
from shapely.geometry import Polygon,shape,box,Point
from shapely.ops import unary_union
from shapely import STRtree
def al(s,ad):
 a="window."+ad+" = "; i=s.find(a); return json.JSONDecoder().raw_decode(s,i+len(a))[0] if i>=0 else None
def yuk(p):
 s=open(p,encoding="utf-8").read(); P,H,D=al(s,"DOLGU_PARCALAR"),al(s,"DOLGU_PARCA_HALKA"),al(s,"DOLGU")
 def g(p):
  hs=H[p] if H else [p]; hs=hs if isinstance(hs,list) else [hs]
  return Polygon(P[hs[0]],[P[x] for x in hs[1:]]).buffer(0)
 return g,D
def km2(g):
 t=0
 for q in getattr(g,"geoms",[g]):
  if q.geom_type!="Polygon": continue
  for k,h in enumerate([q.exterior]+list(q.interiors)):
   u=0; c=list(h.coords)
   for a,b in zip(c,c[1:]): u+=math.radians(b[0]-a[0])*(2+math.sin(math.radians(a[1]))+math.sin(math.radians(b[1])))
   t+=abs(u*6371.0088**2/2)*(1 if k==0 else -1)
 return t
C=sys.argv[1]; F=json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson"))["features"]
U=[shape(f["geometry"]).buffer(0) for f in F]; N=[f["properties"].get("ADMIN") for f in F]; T=STRtree(U)
g0,D0=yuk(C+"/kbk0.dolgu.js"); g1,D1=yuk(C+"/kbk1.dolgu.js")
for gun in ("1800-01-01","1850-01-01","1914-01-01","1950-01-01","2000-01-01"):
 def sec(g,D,kbk):
  o=collections.Counter(); L=[]
  for d in D:
   if d["f"]<=gun<d["t"]:
    for p in d["p"]:
     if d["c"]=="kapali-bosluk": L.append((d["k"],g(p)))
     else: o[(d["k"],d["c"],g(p).normalize().wkb)]+=1
  return o,L
 a,_=sec(g0,D0,0); b,L=sec(g1,D1,1)
 print("==",gun,"oteki cins farki:",sum((a-b).values()),sum((b-a).values()),"| KBK parca",len(L),"km2",round(sum(km2(q) for k,q in L)))
 R=[]
 for k,q in L:
  o=[]
  for i in T.query(q):
   z=km2(q.intersection(U[i]))
   if z>1: o.append((round(z),N[i]))
  o.sort(reverse=True); c=q.representative_point(); R.append((round(km2(q)),k,round(c.x,1),round(c.y,1),o[:4]))
 R.sort(key=lambda x:-x[0])
 for x in R[:22]: print(" ",*x)
 tot=collections.Counter()
 for x in R:
  for z,n in x[4]: tot[(x[1],n)]+=z
 print("  SAHIP-ULKE",[(k,v) for k,v in tot.most_common(70)])
 for ad,ku in (("Cukotka",box(-180,62,-168,73)),("Alaska",box(-168,54,-141,72)),("Gronland",box(-60,60,-15,84)),("Svalbard",box(9,76,34,81))):
  print("  ",ad,[(k,round(km2(q.intersection(ku)))) for k,q in L if q.intersects(ku) and km2(q.intersection(ku))>1][:8])
