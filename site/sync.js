// Optional account: keeps the progress the same on the phone and on the website. Without the two values below there is no account and nothing is ever sent.
// They come from the Firebase console and are not secret: what somebody may read or write is decided by tools/firestore.rules.
{const KEY='',PROJECT='';
const HERE='profi_konto',AUTH='https://identitytoolkit.googleapis.com/v1/accounts:',TOKEN='https://securetoken.googleapis.com/v1/token?key=',ROOT='projects/'+PROJECT+'/databases/(default)/documents',DATA='https://firestore.googleapis.com/v1/'+ROOT;
let me=null,pass={t:'',till:0};try{me=JSON.parse(localStorage.getItem(HERE))}catch(e){}
const keep=()=>{try{me?localStorage.setItem(HERE,JSON.stringify(me)):localStorage.removeItem(HERE)}catch(e){}},stop=c=>{throw Object.assign(Error(c),{code:c})};
async function ask(url,o){const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);let r,b;
 try{r=await fetch(url,{...o,signal:c.signal,cache:'no-store',credentials:'omit'});b=await r.json().catch(()=>({}))}catch(e){stop('net')}finally{clearTimeout(t)}
 return{ok:r.ok,n:r.status,b,code:String(b.error?.message||r.status).split(/[ :]/)[0],state:b.error?.status}}
const json=x=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(x)});
async function auth(what,x){const r=await ask(AUTH+what+'?key='+KEY,json(x));if(!r.ok)stop(r.n>=500?'net':r.code);return r.b}
function came(b){me={uid:b.localId,mail:b.email,rt:b.refreshToken};pass={t:b.idToken,till:Date.now()+(b.expiresIn-120)*1e3};keep()}
// The short-lived pass for every request. When the account is gone or its password was changed, somebody has to sign in again.
async function token(){if(!me?.rt)stop('again');if(pass.t&&Date.now()<pass.till)return pass.t;const who=me.uid,
 r=await ask(TOKEN+KEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(me.rt)});
 if(me?.uid!==who)stop('again');
 if(!r.ok){if(r.n===400&&/TOKEN|USER/.test(r.code)){me.rt='';keep();stop('again')}stop('net')}
 me.rt=r.b.refresh_token;keep();pass={t:r.b.id_token,till:Date.now()+(r.b.expires_in-120)*1e3};return pass.t}
async function doc(o={},to){const t=await token(),r=await ask(DATA+(to||'/users/'+me.uid),{...o,headers:{Authorization:'Bearer '+t,...(o.body?{'Content-Type':'application/json'}:{})}});if(r.n===401)pass.t='';return r}
window.SY={on:!!KEY&&!window.claude?.use,me:()=>me,
 async enter(isNew,email,password){came(await auth(isNew?'signUp':'signInWithPassword',{email,password,returnSecureToken:true}))},
 forgot:email=>auth('sendOobCode',{requestType:'PASSWORD_RESET',email}),
 leave(){me=null;pass={t:'',till:0};keep()},
 // Deletes what is stored and the account itself. The password is asked for again, so nobody else can do it on an open phone.
 async erase(password){const b=await auth('signInWithPassword',{email:me.mail,password,returnSecureToken:true});came(b);const r=await doc({method:'DELETE'});if(!r.ok)stop(r.n>=500?'net':r.code);await auth('delete',{idToken:b.idToken});SY.leave()},
 // The stored progress and its time stamp, or null when nothing is stored yet
 async load(){const r=await doc();if(r.n===404)return null;if(!r.ok)stop(r.n>=500||r.n===429?'net':'no');return{s:JSON.parse(r.b.fields.s.stringValue),at:r.b.updateTime}},
 // Only succeeds when nobody else has written since `at`; otherwise "old", and the caller reads again.
 async store(s,at){const r=await doc({method:'POST',body:JSON.stringify({writes:[{update:{name:ROOT+'/users/'+me.uid,fields:{s:{stringValue:s}}},currentDocument:at?{updateTime:at}:{exists:false}}]})},':commit');
  if(!r.ok)stop(/FAILED_PRECONDITION|ALREADY_EXISTS|ABORTED|NOT_FOUND/.test(r.state)?'old':r.n>=500||r.n===429?'net':'no')}}}
