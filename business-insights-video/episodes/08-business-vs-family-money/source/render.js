const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs=require('fs');
(async()=>{
  const mode=process.argv[2]||'test';
  const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  page.on('console',m=>console.log('console:',m.text()));page.on('pageerror',e=>console.log('PAGEERR',e.message));
  await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/video.html');
  await page.waitForFunction(()=>window.READY===true,null,{timeout:120000});
  const total=await page.evaluate(()=>window.TOTAL);
  await page.evaluate(()=>{window.renderAt(0.5);window.renderAt(0);});
  fs.writeFileSync('build/sfx.json',JSON.stringify(await page.evaluate(()=>window.SFX)));
  if(mode==='test'){
    const ts=process.argv.slice(3).map(Number);
    for(const t of ts){const t0=Date.now();await page.evaluate(t=>window.renderAt(t),t);await page.screenshot({path:`frames_test/t${t}.jpg`,type:'jpeg',quality:80});console.log(t,Date.now()-t0,'ms');}
  } else {
    const fps=30;const N=Math.ceil(total*fps);
    const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','build/video_noaudio.mp4'],{stdio:['pipe','ignore','inherit']});
    const t0=Date.now();
    for(let f=0;f<N;f++){await page.evaluate(t=>window.renderAt(t),f/fps);const buf=await page.screenshot({type:'jpeg',quality:93});
      if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
      if(f%60==0)console.log('frame',f,'/',N,((Date.now()-t0)/1000).toFixed(0)+'s');}
    ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done');
  }
  await browser.close();
})();
