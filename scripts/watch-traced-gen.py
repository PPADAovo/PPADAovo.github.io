import json,math,statistics as st
d=json.load(open('traced.json'))
ring=d['ring'];n=360
rin=[r[0] if r else None for r in ring];rout=[r[1] if r else None for r in ring]
def med(a,i,w=2):
    v=[a[(i+k)%n] for k in range(-w,w+1) if a[(i+k)%n] is not None];return st.median(v)
R=[None]*n
for i in range(n):
    if ring[i] is None: continue
    ro=med(rout,i,6);R[i]=round(med(rin,i,2)*13.9/ro,3)
def piece(a0,a1):
    pts=[]
    A=[a0+.3]+list(range(a0+1,a1))+[a1-.3]
    def r_at(a):
        i=int(round(a))%n
        for k in range(0,6):
            for j in (i+k,i-k):
                if R[j%n] is not None:return R[j%n]
    for a in A: pts.append([round(13.9*math.cos(math.radians(a)),3),round(13.9*math.sin(math.radians(a)),3)])
    for a in reversed(A):
        r=r_at(a);pts.append([round(r*math.cos(math.radians(a)),3),round(r*math.sin(math.radians(a)),3)])
    return pts
gap=[i for i in range(n) if ring[i] is None];g0,g1=min(gap),max(gap)
print('gap',g0,g1)
pieces={'barrel-bridge':piece(307,393),'train-bridge':piece(165,222),'outer-bridge-a':piece(33,165),'outer-bridge-b':piece(222,g0-1),'outer-bridge-c':piece(g1+1,307)}
def chaikin(p):
    q=[]
    for i in range(len(p)):
        a,b=p[i],p[(i+1)%len(p)];q+= [[round(.75*a[0]+.25*b[0],3),round(.75*a[1]+.25*b[1],3)],[round(.25*a[0]+.75*b[0],3),round(.25*a[1]+.75*b[1],3)]]
    return q
out={'ringPieces':pieces,
 'ringScrews':[[q['mm'][0],q['mm'][1],q['r']] for q in d['ringCircles'] if q['kind']!='gold'],
 'regulator':[[q['mm'][0],q['mm'][1],q['r']] for q in d['ringCircles'] if q['kind']=='gold'],
 'discCut':{'start':236,'values':[round(v,2) for v in d['disc'][236:325]]},
 'discScrews':[[-7.04,-0.4],[3.02,6.61],[3.81,4.01]],
 'balanceBridge':chaikin(chaikin(d['balanceBridge'][::2])),
 'balanceScrews':[[7.834,-0.549],[-7.215,-1.902]]}
open('/home/claude/ppadaovo.github.io/watch-traced-layers.mjs','w').write('// Contours traced from the layer cut-outs of the rotor-off reference photograph (model mm, front-view x/y).\n// Generated 2026-12-11; see docs/watch-layer-measurements-2026-12-11.md. Accuracy about +-0.5 mm.\nexport const TRACED='+json.dumps(out,separators=(',',':'))+';\n')
print({k:len(v) for k,v in pieces.items()},len(out['balanceBridge']),out['discCut']['values'][::8])

# ---- balance bridge from the single-part cut-out (photo pixels -> mm relative to the shock-setting hole)
bb=json.load(open('bb_photo_px.json'));PX=283/14.1;ROT=0.80
def cen(p):
    return [sum(q[0] for q in p)/len(p),sum(q[1] for q in p)/len(p)]
holes=[o['pts'] for o in bb if o['hole']];outer=[o['pts'] for o in bb if not o['hole']][0]
def area(p): return abs(sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p))))/2
holes.sort(key=area,reverse=True);c0=cen(holes[0])
def rel(p):
    sx=(p[0]-c0[0])/PX;sy=-(p[1]-c0[1])/PX
    xw=sx*math.cos(ROT)+sy*math.sin(ROT);yw=-sx*math.sin(ROT)+sy*math.cos(ROT)
    return [round(-xw,3),round(yw,3)]
H=[[rel(q) for q in h] for h in holes]
cs=[cen(h) for h in H[1:]];d=[math.hypot(*c) for c in cs]
# the lone foot and the outer hole of the pair are screws; the inner hole of the pair is the regulator window
pair=sorted(range(3),key=lambda i:-sum(math.hypot(cs[i][0]-cs[j][0],cs[i][1]-cs[j][1]) for j in range(3)))
lone=pair[0];two=[i for i in range(3) if i!=lone];outer_i=max(two,key=lambda i:d[i])
out['balanceBridge']=chaikin([rel(q) for q in outer]);out['balanceHoles']=H
out['balanceScrews']=[[round(v,3) for v in cs[lone]],[round(v,3) for v in cs[outer_i]]]
print('holes',[ (round(c[0],2),round(c[1],2)) for c in cs],'screws',out['balanceScrews'],'centre r',round(math.sqrt(area(H[0])/math.pi),2))
open('/home/claude/ppadaovo.github.io/watch-traced-layers.mjs','w').write('// Contours traced from the layer cut-outs of the rotor-off reference photograph (model mm, front-view x/y).\n// Generated 2026-12-11; see docs/watch-layer-measurements-2026-12-11.md. Accuracy about +-0.5 mm.\nexport const TRACED='+json.dumps(out,separators=(',',':'))+';\n')

# ---- round automatic bridge from the flat-shaded drawing
dj=json.load(open('disc.json'))
def circ(p):
    A=area(p);P=sum(math.hypot(p[i][0]-p[(i+1)%len(p)][0],p[i][1]-p[(i+1)%len(p)][1]) for i in range(len(p)));return 4*math.pi*A/P/P
out['disc']={'outer':dj['outer'],'inner':dj['inner'],'windows':[w for w in dj['windows'] if circ(w)<0.8]}
print('disc windows kept',len(out['disc']['windows']))
open('/home/claude/ppadaovo.github.io/watch-traced-layers.mjs','w').write('// Contours traced from the layer cut-outs of the rotor-off reference photograph (model mm, front-view x/y).\n// Generated 2026-12-11; see docs/watch-layer-measurements-2026-12-11.md. Accuracy about +-0.5 mm.\nexport const TRACED='+json.dumps(out,separators=(',',':'))+';\n')
