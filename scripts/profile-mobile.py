import os,statistics,shutil
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),H)
threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
 p=b.new_page(viewport={'width':360,'height':720},has_touch=True)
 p.on('pageerror',lambda e:print(e))
 p.goto('http://127.0.0.1:%s/'%s.server_port)
 p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 p.context.set_offline(True)
 c=p.context.new_cdp_session(p)
 rows=[]
 for i in range(7):
  p.reload()
  v=p.evaluate("""() => {
   let time=fn=>{let t=performance.now();fn();return performance.now()-t};
   return [performance.now(),time(()=>{for(let i=0;i<10;i++)renderSyllabus()}),time(()=>{for(let i=0;i<30;i++)startPractice()}),time(()=>{for(let i=0;i<30;i++)document.querySelectorAll('.nav-tab')[i%4].click()}),performance.getEntriesByName('bank')[0]?.duration||0]
  }""")
  c.send('HeapProfiler.collectGarbage')
  rows.append(v+[round(c.send('Runtime.getHeapUsage')['usedSize']/1048576,2)])
 print("Median of seven runs: reload ms, 10 syllabus renders ms, 30 practice starts ms, 30 tab clicks ms, bank ms, GC heap MiB")
 print([round(statistics.median(z),2) for z in zip(*rows)])
