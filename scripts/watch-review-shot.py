import sys,json,base64,asyncio,subprocess,time,os
from playwright.sync_api import sync_playwright
# usage: shot.py out_prefix view1 view2 ...   views: name:rot:tilt:hide(csv regex):mmhalf
out=sys.argv[1];views=sys.argv[2:]
srv=subprocess.Popen(['python3','-m','http.server','8799','--bind','127.0.0.1'],cwd=os.path.dirname(os.path.dirname(os.path.abspath(__file__))),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport={'width':900,'height':900},device_scale_factor=1)
    errs=[];pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8799/index.html?t=%d#projects'%time.time())
    pg.click('.watch-launch')
    pg.wait_for_selector('.gx-stage.ready',timeout=180000)
    pg.wait_for_timeout(1500)
    pg.evaluate("""()=>{const st=document.querySelector('.gx-stage');const d=st.gxDebug;d.stop();
      const {T,watch,scene,renderer,rig}=d;renderer.setPixelRatio(1);renderer.setSize(1100,1100,false);
      rig.position.set(0,0,0);rig.rotation.set(0,0,0);watch.pose(0);watch.tilt(0,0);watch.animate(0,d.sim);
      window.__shot=(rot,tilt,hide,half,persp)=>{
        const show=hide&&hide[0]==='!';const rx=hide?new RegExp(show?hide.slice(1):hide):null;for(const p of watch.parts){const m=rx?rx.test(p.id):false;p.node.visible=show?m:!m;}
        rig.rotation.set(tilt,Math.PI,0);rig.updateMatrixWorld(true);if(scene.environmentRotation)scene.environmentRotation.y=0;
        const c=new T.Vector3(0,0,-3).applyMatrix4(rig.matrixWorld);
        const cam=new T.OrthographicCamera(-half,half,half,-half,1,500);cam.position.set(c.x,c.y,c.z+150);
        cam.up.set(Math.sin(rot),Math.cos(rot),0);cam.lookAt(c);cam.updateProjectionMatrix();
        scene.add(cam);renderer.render(scene,cam);scene.remove(cam);return renderer.domElement.toDataURL('image/jpeg',.92);};}""")
    for v in views:
      name,rot,tilt,hide,half=(v.split(':')+['','','',''])[:5]
      url=pg.evaluate("([r,t,h,m])=>__shot(r,t,h,m,0)",[float(rot or 0),float(tilt or 0),hide,float(half or 15)])
      open(f'{out}_{name}.jpg','wb').write(base64.b64decode(url.split(',')[1]));print('saved',name)
    if errs: print('ERR',errs[:5])
    b.close()
finally:
  srv.terminate()
