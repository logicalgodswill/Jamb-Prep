"""Exercise worker replacement on an isolated project subpath with a real browser."""
from regression import ROOT, Handler, ThreadingHTTPServer, partial, threading, sync_playwright, os, which
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import subprocess, shutil, sys

class UpdateHandler(Handler):
    def do_GET(self):
        # Do not collapse two fixture builds occurring in the same second into a 304.
        if 'If-Modified-Since' in self.headers:
            del self.headers['If-Modified-Since']
        super().do_GET()

def copy_site(folder,ref=None):
    paths=ROOT.iterdir() if not ref else (ROOT/name for name in subprocess.check_output(["git","ls-tree","--name-only",ref],cwd=ROOT,text=True).splitlines())
    for path in paths:
        if path.suffix not in {'.js','.css','.html','.webmanifest','.png'}:continue
        if ref:
            data=subprocess.run(['git','show',ref+':'+path.name],cwd=ROOT,capture_output=True)
            if data.returncode==0:(folder/path.name).write_bytes(data.stdout)
        else:shutil.copyfile(path,folder/path.name)

def ready(p):
    p.wait_for_function("navigator.serviceWorker.controller && $('networkStatus').dataset.ready==='true'")

def exercise(browser,base,url,ref):
    folder=base/'study'
    folder.mkdir(exist_ok=True)
    copy_site(folder,ref)
    ctx=browser.new_context(viewport={'width':360,'height':720},has_touch=True)
    p=ctx.new_page()
    p.set_default_timeout(10000)
    p.on("pageerror",lambda e:print("error",e))
    p.on('dialog',lambda d:d.accept())
    p.goto(url)
    p.wait_for_function("navigator.serviceWorker.controller")
    old=p.evaluate("""() => {
      data.goal=240;save();startNewRun();
      run.picks[5]=2;run.flags[5]=true;run.pos=5;saveRun();
      return {endAt:run.endAt, slots:run.ids, questions:run.ids.map(i=>questionBank[run.ids.indexOf(i)].q)};
    }""")
    p.evaluate("caches.open('unrelated-cache').then(c=>c.put('./other',new Response('safe')))")
    sw=folder/'sw.js'
    copy_site(folder)
    worker=sw.read_text()
    if not ref:
        # Simulate an interrupted/mixed release with one corrupt core dependency.
        sw.write_text(worker.replace('v2.8.0','v2.8.1'))
        (folder/'identity.js').write_text('/* incomplete */')
        status=p.evaluate("""async () => {
          const reg=await navigator.serviceWorker.ready;
          const installed=new Promise(resolve=>reg.onupdatefound=()=>{
            const w=reg.installing;
            w.onstatechange=()=>{if(['installed','redundant'].includes(w.state))resolve(w.state)};
          });
          await reg.update();return installed;
        }""")
        assert status=='redundant'
        ctx.set_offline(True)
        p.reload()
        ready(p)
        assert p.evaluate('savedRun().flags[5]')
        ctx.set_offline(False)
        copy_site(folder)
        sw.write_text(worker.replace('v2.8.0','v2.8.2'))
    p.evaluate('navigator.serviceWorker.ready.then(reg=>reg.update()).then(()=>true)')
    p.wait_for_function('async()=>!!(await navigator.serviceWorker.ready).waiting')
    p.close()
    # Allow the browser to release clients from the previous worker.
    import time
    time.sleep(1)
    p=ctx.new_page()
    p.set_default_timeout(10000)
    p.on("pageerror",lambda e:print("error",e))
    p.on('dialog',lambda d:d.accept())
    p.goto(url)
    ready(p)
    if not ref:assert p.evaluate("async()=> (await caches.keys()).some(k=>k.includes('v2.8.2'))")
    assert p.evaluate("caches.has('unrelated-cache')")
    ctx.set_offline(True)
    p.reload()
    ready(p)
    assert p.evaluate('data.goal===240 && savedRun().flags[5] && savedRun().pos===5 && savedRun().picks[5]===2')
    assert p.evaluate('startTest();run.endAt')==old['endAt']
    new=p.evaluate('questionBank.map(q=>q.q)')
    revisions=json.loads((ROOT/'curriculum/legacy-stems.json').read_text())
    assert len(new)==len(old['questions'])==180
    assert old['slots']==p.evaluate('run.ids'), 'recovered paper changed slots'
    for index,a,b in zip(old['slots'],old['questions'],new):
        if a!=b and not (ref=='34d113e' and 'colloid' in a and 'colloid' in b):
            assert revisions.get(str(index))==[a,b],(index,a,b)
    p.evaluate("""async()=> {
      const key=(await caches.keys()).find(k=>k.includes(':jamb350-v'));
      await (await caches.open(key)).delete('./icon-192.png');
      await checkOffline();
    }""")
    assert p.evaluate("$('networkStatus').dataset.ready")== 'false'
    ctx.set_offline(False)
    p.evaluate("checkOffline(true)")
    ready(p)
    print('PASS',ref or 'failed then successful update','offline resume, unrelated cache and eviction detection')
    ctx.close()

if __name__=='__main__':
    with TemporaryDirectory() as temp, ThreadingHTTPServer(('127.0.0.1',0),partial(UpdateHandler,directory=temp)) as http:
        threading.Thread(target=http.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or which('chromium'))
            for ref in sys.argv[1:]+[None]:
                print("Testing",ref)
                exercise(browser,Path(temp),'http://127.0.0.1:%d/study/'%http.server_port,ref)
            browser.close()
        http.shutdown()
