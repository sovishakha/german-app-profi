// Reading aloud: speed button, change while speaking, stop, remembered choice. Also: a tapped word stays visible, translation can be reached.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const {spawn}=require('child_process'),path=require('path');
const ok=(c,m)=>{console.log(c?'ok  ':'FAIL',m);if(!c)process.exitCode=1};
(async()=>{const sv=spawn('python3',['-m','http.server','8135','-d',path.join(__dirname,'../site')],{stdio:'ignore'});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),p=await b.newPage({reducedMotion:'reduce',viewport:{width:360,height:740},colorScheme:'dark'});await p.addInitScript(()=>{window.NOINTRO=1});p.on('pageerror',e=>ok(false,e.message));
// stand-in for the Android voice: records every call, finishes only when told to
await p.addInitScript(()=>{window.calls=[];window.WortApp={say:(t,r,i)=>{calls.push([t,+r.toFixed(3),i]);return true},hush(){},bar(){}};window.done=()=>wortSaid(calls.at(-1)[2])});
await p.goto('http://localhost:8135/#stories');await p.waitForSelector('.sc svg');ok(!/Szenen|\d+ Wörter/.test(await p.textContent('.cards')),'no word or scene counts on the home page');
const open=async()=>{await p.goto('http://localhost:8135/#s05-lesen');await p.waitForFunction(()=>document.querySelectorAll('.art svg').length===6)},C=()=>p.evaluate(()=>calls);
await open();ok(await p.textContent('#sp')==='1×','starts at 1×');await p.click('#al');let c=await C();ok(c.length===1&&c[0][1]===.92,'speaks the first sentence');ok(await p.textContent('#al')==='Stopp','button turns into stop');
await p.evaluate(()=>done());c=await C();ok(c.length===2&&c[1][0]!==c[0][0],'goes on to the second sentence');
await p.click('#sp');c=await C();ok(c.length===3&&c[2][0]===c[1][0]&&Math.abs(c[2][1]-1.15)<1e-9&&await p.textContent('#sp')==='1,25×','1,25×: same sentence again, faster');await p.screenshot({path:'/home/user/shots/sp125.png'});
await p.click('#sp');c=await C();ok(c.length===4&&c[3][0]===c[1][0]&&Math.abs(c[3][1]-1.38)<1e-9&&await p.textContent('#sp')==='1,5×','1,5×: same sentence again, faster');await p.screenshot({path:'/home/user/shots/sp1.png'});
await p.click('#al');ok(await p.locator('.say').count()===0&&await p.textContent('#al')==='Vorlesen','stop');
await p.click('#al');for(let i=0;i<5;i++)await p.evaluate(()=>done());ok(await p.textContent('#al')==='Vorlesen','ends by itself after the last sentence');
await p.reload();await p.waitForSelector('#sp');ok(await p.textContent('#sp')==='1,5×','choice remembered');await p.click('#sp');ok(await p.textContent('#sp')==='1×','back to 1×');
await p.evaluate(()=>{const g=document.querySelector('#pages');g.scrollTo({left:g.clientWidth,behavior:'instant'})});await p.waitForTimeout(300);await p.click('#al');c=await C();ok(/^Untersucht/.test(c.at(-1)[0]),'reads the scene on screen');await p.click('[data-a=pg][data-d="1"]');await p.waitForTimeout(900);ok(await p.textContent('#al')==='Vorlesen','turning the page stops it');await p.click('[data-a=pg][data-d="-1"]');await p.waitForTimeout(900);
await p.locator('[aria-label="Szene 2"] .w').last().click();await p.waitForTimeout(100);ok(await p.evaluate(()=>{const a=document.querySelector('.w.on').getBoundingClientRect(),s=document.querySelector('#sheet').getBoundingClientRect();return a.bottom<=s.top&&a.top>60}),'last word stays above its panel');await p.screenshot({path:'/home/user/shots/sp2.png'});await p.keyboard.press('Escape');
await p.click('#enb');await p.waitForTimeout(200);ok(await p.evaluate(()=>{const e=document.querySelector('#en1').getBoundingClientRect(),t=document.querySelector('#en1').parentElement.getBoundingClientRect();return e.top>=t.top-1&&(e.top<t.top+60||e.bottom<=t.bottom)}),'translation comes into view');await p.screenshot({path:'/home/user/shots/sp3.png'});
await b.close();sv.kill()})();
