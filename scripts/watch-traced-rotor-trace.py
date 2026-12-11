import cv2,numpy as np,glob,json,math,sys
src=glob.glob('/tmp/claude-tool-results/ecfbc46f-ee9e-58ac-a367-50c9d2cdd0b9/*h7sfc1*')[0]
d=cv2.imread(src);L=300.3;S=967.7/754
g=cv2.cvtColor(d,cv2.COLOR_BGR2GRAY)[:, int(L):int(L+967.7)]
ph=cv2.imread('/home/claude/gem/rotor_real_top.jpg');Z=2
U=3;gu=cv2.resize(g,None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
def comp(lo,hi,op=7):
    m=((gu>=lo)&(gu<=hi)).astype(np.uint8)*255;return cv2.morphologyEx(m,cv2.MORPH_OPEN,k(op))
rim=comp(0x30,0x5c);web=comp(0x70,0xA4);win=comp(0xB4,0xE2);brg=comp(0,0x20)
part=cv2.morphologyEx(((gu<0xE8)).astype(np.uint8)*255,cv2.MORPH_OPEN,k(7))
def cont(m,amin=300,mode=cv2.RETR_EXTERNAL):
    cs,_=cv2.findContours(m,mode,cv2.CHAIN_APPROX_NONE);return [c[:,0,:].astype(float)/U/S for c in cs if cv2.contourArea(c)>amin]
C={'rim':cont(rim),'web':cont(web),'win':cont(win,150),'brg':cont(brg),'part':cont(part)}
if __name__=='__main__':
    big=cv2.resize(ph,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC)
    for key,col in (('rim',(0,0,255)),('web',(0,200,0)),('win',(255,120,0)),('brg',(0,220,255))):
        for c in C[key]: cv2.polylines(big,[np.round(c*Z).astype(np.int32).reshape(-1,1,2)],True,col,2,cv2.LINE_AA)
    x0,y0,x1,y1=40,80,720,400
    side=np.vstack([cv2.resize(ph[y0:y1,x0:x1],None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC),big[y0*Z:y1*Z,x0*Z:x1*Z]])
    cv2.imwrite('/home/claude/gem/rotor_outline_check.jpg',side,[cv2.IMWRITE_JPEG_QUALITY,88]);cv2.imwrite('rot_ov.jpg',cv2.resize(side,None,fx=.62,fy=.62))
    print({k:len(v) for k,v in C.items()})
