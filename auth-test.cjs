const harness=require('fs').readFileSync('check.cjs','utf8').split("vm.runInContext(fs.readFileSync('lessons.js'")[0];
eval(harness+`
ctx.document.getElementById('authForm').reset=()=>{};
let requested=false, role='user', roleWait=null;
ctx.window.supabase={createClient:(url,key)=>{
 assert.equal(url,'https://oggsqhvxifhmekzvoozc.supabase.co');
 assert(key.startsWith('sb_publishable_'));
 return {auth:{onAuthStateChange(){},signUp:async()=>{requested=true;return {data:{session:null}}},signInWithPassword:async()=>({data:{session:{user:{id:'test',email:'test@example.org'}}}})},
 from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>{if(roleWait)await roleWait;return {data:{role}}}}),order:async()=>({data:[]})})})}
}};
(async()=>{
 await ctx.connectAccount();
 const submit=()=>nodes.authForm.events.submit({preventDefault(){}});
 nodes.authEmailInput.value='test@example.org';nodes.authPasswordInput.value='mock-password';
 ctx.setAuthModalMode('register');await submit();assert(requested);
 ctx.setAuthModalMode('login');
 for(role of ['user','teacher','admin']){
  await submit();
  assert.equal(vm.runInContext('isAdminUser',ctx),role==='admin');
  assert.equal(vm.runInContext('canEditLessons',ctx),role!=='user');
 }
 let release;roleWait=new Promise(r=>release=r);
 const pending=ctx.applyAuthSession({user:{id:'test',email:'test@example.org'}});
 assert.equal(vm.runInContext('isAdminUser',ctx),true);
 release();await pending;roleWait=null;
 assert.equal(vm.runInContext('isAdminUser',ctx),true);
 console.log('PASS same-account auth revalidation retains admin during file picker return');
 console.log('PASS simulated signup, login, admin, teacher, user');
})().catch(e=>{console.error(e);process.exitCode=1});
`);
