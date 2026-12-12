import { chromium } from 'playwright';
import { spawn } from 'child_process';
const [,, url, out] = process.argv; const FPS = 30, DUR = 56;
const ff = spawn('ffmpeg', ['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','png','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','slow','-tune','animation','-movflags','+faststart',out], { stdio: ['pipe','inherit','inherit'] });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await p.goto(url); await p.waitForFunction(() => window.__ready);
for (let f = 0; f < FPS * DUR; f++) {
  await p.evaluate(t => window.__seek(t), f / FPS);
  const buf = await p.screenshot({ type: 'png' });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
}
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('done');
