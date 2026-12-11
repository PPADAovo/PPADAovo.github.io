import cv2,numpy as np,json
src='/tmp/claude-tool-results/ecfbc46f-ee9e-58ac-a367-50c9d2cdd0b9/mcp-claude-in-chrome-blob-1796947924013-jn5yrk-1ae5a4a5.jpg'
im=cv2.imread(src);L=292.5;W=954.2;S=W/755
cut=im[:, int(L):int(L+W)];cv2.imwrite('/home/claude/gem/P_balance_bridge.jpg',cut)
g=cv2.cvtColor(cut,cv2.COLOR_BGR2GRAY);m=(g<200).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
# erase the mouse cursor blob: keep only the largest component
n,lab,st,_=cv2.connectedComponentsWithStats(m);k=1+int(np.argmax(st[1:,4]));m=(lab==k).astype(np.uint8)*255
cs,h=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
keep=[(c,h[0][i][3]) for i,c in enumerate(cs) if cv2.contourArea(c)>120]
ph=cv2.imread('/home/claude/gem/real_rotor_off.png');Z=2;big=cv2.resize(ph,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC)
out=[]
for c,par in keep:
    p=cv2.approxPolyDP(c,0.8,True)[:,0,:].astype(float)/S
    out.append({'hole':bool(par!=-1),'pts':np.round(p,2).tolist()})
    cv2.polylines(big,[np.round(p*Z).astype(np.int32).reshape(-1,1,2)],True,(0,0,255) if par==-1 else (255,120,0),2,cv2.LINE_AA)
json.dump(out,open('bb_photo_px.json','w'))
x0,y0,x1,y1=318,290,650,621
cv2.imwrite('bb_overlay.jpg',big[y0*Z:y1*Z,x0*Z:x1*Z],[cv2.IMWRITE_JPEG_QUALITY,90])
side=np.hstack([cv2.resize(ph[y0:y1,x0:x1],None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC),big[y0*Z:y1*Z,x0*Z:x1*Z]])
cv2.imwrite('/home/claude/gem/balance_bridge_outline_check.jpg',side,[cv2.IMWRITE_JPEG_QUALITY,90])
print([(o['hole'],len(o['pts'])) for o in out])
