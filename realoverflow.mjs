import { chromium } from 'playwright';
const b = await chromium.launch();
for (const w of [1440, 1280, 1024, 768, 390]) {
  const ctx = await b.newContext({ viewport:{width:w,height:900}, colorScheme:'light' });
  const p = await ctx.newPage();
  await p.goto('http://localhost:5173/', { waitUntil:'networkidle' });
  // Unmask: overflow-x:hidden on body hides real overflow from measurement
  await p.addStyleTag({content:'html,body{overflow-x:visible !important}'});
  await p.waitForTimeout(400);
  const r = await p.evaluate(() => {
    const docW = document.documentElement.clientWidth;
    const bad = [];
    document.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      if (rect.right > docW + 1 || rect.left < -1) {
        bad.push({ cls: (el.className||el.tagName).toString().slice(0,50),
                   left: Math.round(rect.left), right: Math.round(rect.right) });
      }
    });
    return { docW, scrollW: document.documentElement.scrollWidth, bad: bad.slice(0,8) };
  });
  console.log(`--- ${w}px --- doc=${r.docW} scroll=${r.scrollW} overflow=${r.scrollW-r.docW}`);
  r.bad.forEach(x => console.log('   ', x.cls, `[${x.left} → ${x.right}]`));
  await ctx.close();
}
await b.close();
