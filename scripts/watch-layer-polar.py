import os,sys,json,math,numpy as np,cv2
import sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from ppgeom import G,CX,CY,PXMM,ROT
def bgmask(name):
    im=cv2.imread(G+name); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    white=((hsv[...,2]>=243)&(hsv[...,1]<=22)).astype(np.uint8)
    # background = white connected to the border
    h,w=white.shape; ff=white.copy()*255; m=np.zeros((h+2,w+2),np.uint8)
    for x in range(0,w,8):
        for y in (0,h-1):
            if ff[y,x]==255: cv2.floodFill(ff,m,(x,y),128)
    for y in range(0,h,8):
        for x in (0,w-1):
            if ff[y,x]==255: cv2.floodFill(ff,m,(x,y),128)
    fg=(ff!=128).astype(np.uint8)*255
    fg=cv2.morphologyEx(fg,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    return im,fg
def from_mm(x,y,cx,cy):
    xw=-x; sx=xw*math.cos(ROT)-y*math.sin(ROT); sy=xw*math.sin(ROT)+y*math.cos(ROT)
    return cx+sx*PXMM, cy-sy*PXMM
def profile(fg,cx,cy,step=2):
    out=[]
    for d in range(0,360,step):
        a=math.radians(d); runs=[];on=None
        for k in range(0,int(16.5/0.04)):
            r=k*0.04; px,py=from_mm(r*math.cos(a),r*math.sin(a),cx,cy)
            v=0<=int(py)<fg.shape[0] and 0<=int(px)<fg.shape[1] and fg[int(py),int(px)]>0
            if v and on is None: on=r
            if not v and on is not None:
                if r-on>0.25: runs.append((round(on,2),round(r,2)))
                on=None
        out.append((d,runs))
    return out
if __name__=='__main__':
    name=sys.argv[1]; cx=float(sys.argv[2]) if len(sys.argv)>2 else CX; cy=float(sys.argv[3]) if len(sys.argv)>3 else CY
    im,fg=bgmask(name+'.jpg'); cv2.imwrite(name+'_fg.png',fg)
    step=int(sys.argv[4]) if len(sys.argv)>4 else 6
    for d,runs in profile(fg,cx,cy,step): print(d,runs)
