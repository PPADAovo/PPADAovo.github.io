import sys,re,json,math,numpy as np,cv2
sys.path.insert(0,'/home/claude/work')
import rot_trace as R
U,S=R.U,R.S;k=R.k
src=open('/home/claude/ppadaovo.github.io/watch-model.mjs').read()
a=src.index('  const RP = {');b=src.index('  };',a)
old=src[a:b]
oldrim=json.loads(re.search(r'rim: (\[\[.*?\]\]),?\n',old,re.S).group(1))
outer=[d for d,r in oldrim if r>13.5];M=18.265;print('old rim span',min(outer),max(outer),'mid',M)
# ellipse through the outer rim arc (image px, photo scale)
part=max(R.C['part'],key=len);ys=part[:,1];xs=part[:,0]
xl,xr=xs.min(),xs.max();yend=np.median(ys[(xs<xl+6)|(xs>xr-6)])
brg=max(R.C['brg'],key=len);cx,cy=brg.mean(axis=0);A=(xr-xl)/2;B=cy-ys.min()
print('centre',round(cx,1),round(cy,1),'mid-x of rim',round((xl+xr)/2,1),'a',round(A,1),'b',round(B,1),'ends y',round(yend,1))
def pol(p):
    u=(p[0]-cx)/A*13.92;v=(p[1]-cy)/B*13.92;r=math.hypot(u,v);phi=math.degrees(math.atan2(u,-v))
    return [round(M+phi,2),round(r,3)]
bc=max(R.C['brg'],key=len).mean(axis=0);print('bearing centre (deg,r):',pol(bc))
def poly(c,eps=0.6):
    c=cv2.approxPolyDP(np.round(c*8).astype(np.int32).reshape(-1,1,2),eps*8,True)[:,0,:]/8.0
    q=[pol(p) for p in c]
    xy=[(r*math.sin(math.radians(d-M)),r*math.cos(math.radians(d-M))) for d,r in q]
    for _ in range(2):
        n=len(xy);xy=[v for i in range(n) for v in ((.75*xy[i][0]+.25*xy[(i+1)%n][0],.75*xy[i][1]+.25*xy[(i+1)%n][1]),(.25*xy[i][0]+.75*xy[(i+1)%n][0],.25*xy[i][1]+.75*xy[(i+1)%n][1]))]
    return [[round(M+math.degrees(math.atan2(x,y)),2),round(math.hypot(x,y),3)] for x,y in xy]
web=poly(max(R.C['web'],key=len));rim=poly(max(R.C['rim'],key=len))
wins=[poly(c[:,0,:].astype(float)/U/S,0.5) for c in cv2.findContours(cv2.dilate(R.win,k(47)),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0] if cv2.contourArea(c)>150]
thr=[]
for c in cv2.findContours(cv2.erode(R.win,k(15)),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0]:
    if cv2.contourArea(c)>150: thr.append(poly(c[:,0,:].astype(float)/U/S,0.5))
# The oblique photo foreshortens the far side: normalise each direction so the rim's inner edge is a
# true circle of 11.1 mm (uniform rim width, as on the part), then rebuild the rim as a clean annulus sector.
RIN=11.1;D0,D1=-74.1,113.9
edge=sorted([(d,r) for d,r in web if D0+3<d<D1-3 and r>9.4])
import bisect
ds=[e[0] for e in edge]
def rin(d):
    d=min(max(d,ds[0]),ds[-1]);i=bisect.bisect_left(ds,d)
    lo=max(0,i-4);hi=min(len(edge),i+5);return sum(r for _,r in edge[lo:hi])/(hi-lo)
def wrap(d):
    return (d-M+180)%360-180+M
def fix(P):
    return [[d,round(r*RIN/rin(wrap(d)),3)] for d,r in P]
web=[p for p in fix(web) if p[1]<=11.45];
# The near side of the oblique photo is magnified: the round tongue under the bearing is brought back to
# a lobe just outside the hub flange (about 4.2 mm), blending in from the rim ends.
def tongue(P):
    out=[]
    for d,r in P:
        a=abs(wrap(d)-M);t=min(1,max(0,(a-100)/50));t=t*t*(3-2*t);out.append([d,round(r*(1-t*(1-3.85/7.18)),3)])
    return out
web=tongue(web);wins=[fix(w) for w in wins];thr=[fix(w) for w in thr]
arc=lambda r,a,b,n=90:[[round(a+(b-a)*i/n,2),r] for i in range(n+1)]
rim=arc(13.92,D0,D1)+arc(RIN,D1,D0)
for n,P in (('web',web),('rim',rim)): rr=[r for d,r in P];dd=[d for d,r in P];print(n,len(P),'r',min(rr),max(rr),'deg',min(dd),max(dd))
print('wins',[(len(w),round(min(r for d,r in w),2),round(max(r for d,r in w),2),round(min(d for d,r in w)),round(max(d for d,r in w))) for w in wins],'thr',len(thr))
json.dump({'web':web,'rim':rim,'channels':wins,'through':thr,'M':M},open('rotor_rp.json','w'))
# plan-view preview
vis=np.full((520,760,3),255,np.uint8)
def P2(d,r):
    a=math.radians(d-M);return [380+r*math.sin(a)*24,330-r*math.cos(a)*24]
for P,col in [(rim,(0,0,255)),(web,(0,160,0))]+[(w,(255,120,0)) for w in wins]+[(w,(160,0,160)) for w in thr]:
    cv2.polylines(vis,[np.array([P2(*p) for p in P],np.int32).reshape(-1,1,2)],True,col,2,cv2.LINE_AA)
cv2.circle(vis,(380,330),int(14*24),(200,200,200),1);cv2.imwrite('rot_plan.jpg',vis)

f=lambda P:json.dumps(P,separators=(',',':'))
new='  const RP = {\n    web: '+f(web)+',\n    channels: '+f(wins)+',\n    through: '+f(thr)+',\n    rim: '+f(rim)+',\n'
p='/home/claude/ppadaovo.github.io/watch-model.mjs';src=open(p).read();a=src.index('  const RP = {');b=src.index('  };',a)
src=src[:a]+new+src[b:]
src=src.replace("// Rotor outlines traced from the isolated 3230 rotor photo (alpha silhouette + edge contours, bore","// Rotor outlines traced 2026-12-11 from a photograph of the genuine 3230/3235 oscillating weight (flat-shaded\n  // drawing aligned to the photo, then projected to plan view about the bearing centre). Previously: bore")
open(p,'w').write(src);print('written')
