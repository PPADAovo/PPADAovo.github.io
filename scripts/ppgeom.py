# Trace Gemini layer cut-outs into movement-millimetre contours (model coordinates, front-view x/y).
import os,sys,json,math,numpy as np,cv2
G=os.environ.get('PPADA_REF_DIR','./')+'/'
S=1.2318            # screenshot px per original-photo px
CX,CY,PXMM=356*S,318*S,283*S/14.1   # outer plate circle in the cut-out frame
ROT=0.80
def to_mm(px,py,cx=CX,cy=CY):
    sx=(px-cx)/PXMM; sy=-(py-cy)/PXMM
    xw=sx*math.cos(ROT)+sy*math.sin(ROT); yw=-sx*math.sin(ROT)+sy*math.cos(ROT)
    return -xw,yw
def mask(name):
    im=cv2.imread(G+name); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    m=((hsv[...,2]<236)|(hsv[...,1]>28)).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    return im,m
if __name__=='__main__':
    for n in ['L1_auto_bridge','L3_outer_bridges','L2_balance']:
        im,m=mask(n+'.jpg'); cs,h=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
        big=[(cv2.contourArea(c),i) for i,c in enumerate(cs)]; big.sort(reverse=True)
        print(n,[(int(a),int(h[0][i][3])) for a,i in big[:8]])
        vis=im.copy(); cv2.drawContours(vis,[cs[i] for a,i in big if a>150],-1,(0,0,255),1)
        # mm grid
        for r in range(2,15,2): cv2.circle(vis,(int(CX),int(CY)),int(r*PXMM),(255,160,0),1)
        cv2.imwrite(n+'_trace.jpg',vis)
