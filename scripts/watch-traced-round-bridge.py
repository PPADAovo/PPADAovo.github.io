import cv2,numpy as np,glob,json,math
src=glob.glob('/tmp/claude-tool-results/ecfbc46f-ee9e-58ac-a367-50c9d2cdd0b9/*yi5f01*')[0]
g=cv2.cvtColor(cv2.imread(src),cv2.COLOR_BGR2GRAY);U=4;L=159.4;S=0.6162;PX=283/14.1;ROT=0.80
gu=cv2.resize(g,None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR)
k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
C=((gu>=0xBC)&(gu<=0xE8)).astype(np.uint8)*255;C=cv2.morphologyEx(C,cv2.MORPH_OPEN,k(9))
n,lab,st,cen=cv2.connectedComponentsWithStats(C);i=1+int(np.argmax(st[1:,4]));c0=cen[i];postR=math.sqrt(st[i][4]/math.pi)/U/S/PX
def mm(p):
    sx=(p[0]-c0[0])/U/S/PX;sy=-(p[1]-c0[1])/U/S/PX
    xw=sx*math.cos(ROT)+sy*math.sin(ROT);yw=-sx*math.sin(ROT)+sy*math.cos(ROT);return [round(float(-xw),3),round(float(yw),3)]
def chaikin(p):
    q=[]
    for i in range(len(p)):
        a,b=p[i],p[(i+1)%len(p)];q+=[[round(.75*a[0]+.25*b[0],3),round(.75*a[1]+.25*b[1],3)],[round(.25*a[0]+.75*b[0],3),round(.25*a[1]+.75*b[1],3)]]
    return q
def poly(c,eps=2.5): return chaikin([mm(p) for p in cv2.approxPolyDP(c,eps,True)[:,0,:]])
# inner disc = mid + light greys
BC=((gu>=0x82)&(gu<=0xE8)).astype(np.uint8)*255;BC=cv2.morphologyEx(BC,cv2.MORPH_OPEN,k(13));BC=cv2.morphologyEx(BC,cv2.MORPH_CLOSE,k(23))
n2,lab2,st2,_=cv2.connectedComponentsWithStats(BC);BC=(lab2==lab2[int(c0[1]),int(c0[0])+int(2.5*PX*S*U)]).astype(np.uint8)*255
cs,h=cv2.findContours(BC,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
ext=max([c for i,c in enumerate(cs) if h[0][i][3]==-1],key=cv2.contourArea);inner=poly(ext)
wins=[]
for i,c in enumerate(cs):
    if h[0][i][3]!=-1:
        a=cv2.contourArea(c)/(U*S*PX)**2;m=cv2.moments(c);cx,cy=mm([m['m10']/m['m00'],m['m01']/m['m00']])
        if a>1.0 and math.hypot(cx,cy)>1.5: wins.append(poly(c,2))
# whole part silhouette, clipped to the real disc radius
ALL=(gu<0xE8).astype(np.uint8)*255;R=int(8.6*PX*S*U);clip=np.zeros_like(ALL);cv2.circle(clip,(int(c0[0]),int(c0[1])),R,255,-1);ALL&=clip
ALL=cv2.morphologyEx(ALL,cv2.MORPH_OPEN,k(17))
n3,lab3,st3,_=cv2.connectedComponentsWithStats(ALL);ALL=(lab3==lab3[int(c0[1]),int(c0[0])+int(2.5*PX*S*U)]).astype(np.uint8)*255
ALL=cv2.morphologyEx(ALL,cv2.MORPH_CLOSE,k(15))
cs,_=cv2.findContours(ALL,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);outer=poly(max(cs,key=cv2.contourArea))
ri=[math.hypot(*p) for p in inner];ro=[math.hypot(*p) for p in outer]
print('post r',round(postR,2),'inner r',round(min(ri),2),round(sum(ri)/len(ri),2),round(max(ri),2),'outer r min',round(min(ro),2),'windows',len(wins),[len(w) for w in wins],'pts',len(inner),len(outer))
json.dump({'outer':outer,'inner':inner,'windows':wins,'postR':round(postR,2)},open('disc.json','w'))

vis=np.full((700,700,3),255,np.uint8)
for P,col in ((outer,(0,0,255)),(inner,(0,160,0)))+tuple((w,(255,120,0)) for w in wins):
    cv2.polylines(vis,[np.array([[350+p[0]*36,350-p[1]*36] for p in P],np.int32).reshape(-1,1,2)],True,col,2,cv2.LINE_AA)
cv2.imwrite('disc_plot.jpg',cv2.resize(vis,(420,420)))
