import sys,json,math,numpy as np,cv2
sys.path.insert(0,'/home/claude/work')
from polar import bgmask
G='/home/claude/gem/'
S=1.2318;PXMM=283*S/14.1;ROT=0.80
PC=(356*S,318*S)            # plate centre (crop frame)
def to_mm(px,py,c):
    sx=(px-c[0])/PXMM; sy=-(py-c[1])/PXMM
    xw=sx*math.cos(ROT)+sy*math.sin(ROT); yw=-sx*math.sin(ROT)+sy*math.cos(ROT)
    return [round(float(-xw),3),round(float(yw),3)]
def from_mm(x,y,c):
    xw=-x; sx=xw*math.cos(ROT)-y*math.sin(ROT); sy=xw*math.sin(ROT)+y*math.cos(ROT)
    return c[0]+sx*PXMM, c[1]-sy*PXMM
def prof(fg,c,rmax=16.5):
    out=[]
    for d in range(360):
        a=math.radians(d);runs=[];on=None
        for k in range(int(rmax/0.03)):
            r=k*0.03;px,py=from_mm(r*math.cos(a),r*math.sin(a),c)
            v=0<=int(py)<fg.shape[0] and 0<=int(px)<fg.shape[1] and fg[int(py),int(px)]>0
            if v and on is None:on=r
            if (not v) and on is not None:
                if r-on>0.3:runs.append([round(on,2),round(r,2)])
                on=None
        out.append(runs)
    return out
def circles(im,c,rmin=8,rmax=23):
    g=cv2.medianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),5);hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    cs=cv2.HoughCircles(g,cv2.HOUGH_GRADIENT,dp=1.2,minDist=22,param1=120,param2=24,minRadius=rmin,maxRadius=rmax)
    res=[]
    if cs is None:return res
    for x,y,r in cs[0]:
        m=np.zeros(g.shape,np.uint8);cv2.circle(m,(int(x),int(y)),max(3,int(r*.6)),255,-1)
        H,Sa,V=[float(v) for v in cv2.mean(hsv,mask=m)[:3]]
        kind='jewel' if (H>130 and Sa>45) else 'gold' if (12<H<40 and Sa>70) else 'dark' if V<95 else 'screw'
        res.append(dict(px=[float(x),float(y)],r=round(float(r)/PXMM,2),kind=kind,mm=to_mm(x,y,c),V=round(V)))
    return res
out={}
# ---- L3 outer ring
im,fg=bgmask('L3_outer_bridges.jpg');p=prof(fg,PC)
ring=[]
for d,runs in enumerate(p):
    runs=[r for r in runs if r[1]>11.5]
    if not runs: ring.append(None);continue
    r=max(runs,key=lambda r:r[1]-r[0]); ring.append([r[0],r[1]])
out['ring']=ring;c3=circles(im,PC);out['ringCircles']=c3
vis=im.copy()
for q in c3: cv2.circle(vis,(int(q['px'][0]),int(q['px'][1])),int(q['r']*PXMM),{'screw':(0,0,255),'dark':(255,0,0),'jewel':(255,0,255),'gold':(0,200,255)}[q['kind']],2)
for d,r in enumerate(ring):
    if r:
        for rr in r: x,y=from_mm(rr*math.cos(math.radians(d)),rr*math.sin(math.radians(d)),PC);cv2.circle(vis,(int(x),int(y)),1,(0,255,0),-1)
    if d%30==0: x,y=from_mm(15.2*math.cos(math.radians(d)),15.2*math.sin(math.radians(d)),PC);cv2.putText(vis,str(d),(int(x)-12,int(y)),cv2.FONT_HERSHEY_SIMPLEX,.45,(0,0,0),1)
cv2.imwrite('x3.jpg',vis)
# ---- L1 round bridge (centre = rotor post jewel)
C1=(459.0,385.0);im,fg=bgmask('L1_auto_bridge.jpg');p=prof(fg,C1,13)
out['disc']=[ (max(r[1] for r in runs) if runs else 0) for runs in p];c1=circles(im,C1,6,20);out['discCircles']=c1
vis1=im.copy()
for q in c1: cv2.circle(vis1,(int(q['px'][0]),int(q['px'][1])),int(q['r']*PXMM),{'screw':(0,0,255),'dark':(255,0,0),'jewel':(255,0,255),'gold':(0,200,255)}[q['kind']],2)
for d in range(0,360,30): x,y=from_mm(9.6*math.cos(math.radians(d)),9.6*math.sin(math.radians(d)),C1);cv2.putText(vis1,str(d),(int(x)-12,int(y)),cv2.FONT_HERSHEY_SIMPLEX,.45,(0,0,0),1)
cv2.imwrite('x1.jpg',vis1)
# ---- L2 balance bridge: bright low-saturation steel only, anchored on the shock jewel
C2=(589.0,553.0);im=cv2.imread(G+'L2_balance.jpg');hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);_,fg2=bgmask('L2_balance.jpg')
gm=np.full(im.shape[:2],cv2.GC_PR_BGD,np.uint8)
axis=np.array([[735,715],[800,668],[850,620],[878,588],[935,520],[965,470],[1010,430],[1055,415],[1072,470],[1055,540]])-[319,0]
tmp=np.zeros(im.shape[:2],np.uint8);cv2.polylines(tmp,[axis.reshape(-1,1,2)],False,255,95);gm[tmp>0]=cv2.GC_PR_FGD
tmp[:]=0;cv2.polylines(tmp,[axis.reshape(-1,1,2)],False,255,14);gm[tmp>0]=cv2.GC_FGD
gold=((hsv[...,0]>10)&(hsv[...,0]<40)&(hsv[...,1]>75)).astype(np.uint8);gold=cv2.dilate(gold,np.ones((3,3),np.uint8))
gm[gold>0]=cv2.GC_BGD;gm[fg2==0]=cv2.GC_BGD
cv2.circle(gm,(589,553),30,cv2.GC_BGD,-1)
bg_=np.zeros((1,65),np.float64);fg_=np.zeros((1,65),np.float64)
cv2.grabCut(im,gm,None,bg_,fg_,6,cv2.GC_INIT_WITH_MASK)
m=((gm==cv2.GC_FGD)|(gm==cv2.GC_PR_FGD)).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cnt=max(cs,key=cv2.contourArea)
ap=cv2.approxPolyDP(cnt,1.6,True)[:,0,:]
out['balanceBridge']=[to_mm(x,y,C2) for x,y in ap];c2=circles(im,C2,8,22);out['balanceCircles']=c2
vis2=im.copy();cv2.polylines(vis2,[ap.reshape(-1,1,2)],True,(0,0,255),2)
for q in c2: cv2.circle(vis2,(int(q['px'][0]),int(q['px'][1])),int(q['r']*PXMM),(255,0,0),2)
cv2.imwrite('x2.jpg',vis2[340:765,350:800])
json.dump(out,open('traced.json','w'))
print('ring gaps',[d for d,r in enumerate(ring) if r is None][:3],'...',sum(r is None for r in ring))
for n_,cc in (('ring',c3),('disc',c1),('bal',c2)):
    print(n_,[(q['kind'],q['mm'],q['r']) for q in cc])
print('bridge pts',len(ap))
