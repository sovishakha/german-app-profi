// A browser context without the first-time pages of the exercises, for tests that go straight to an exercise
module.exports=async(b,o)=>{const c=await b.newContext(o);await c.addInitScript(()=>{window.NOINTRO=1});return c};
