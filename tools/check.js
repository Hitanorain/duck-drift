// node tools/check.js [关卡号]：每关按提示做能过关、什么都不做不能过关
process.env.F=require('path').join(__dirname,'..','index.html');
const a=require('./sim.js');const only=process.argv[2]?+process.argv[2]:0;
a.LEVELS.forEach((def,k)=>{ if(only&&k+1!==only)return;
  const run=(acts,N)=>{const w=a.makeWorld(def);let ai=0;for(let s=0;s<N;s++){while(ai<acts.length&&acts[ai][0]<=w.step)a.applyAction(w,acts[ai++]);a.stepWorld(w);if(w.home)break;}return w;};
  const w1=run(a.hintActions(def),2600),w0=run([],1500);
  const b=w1.boats.find(b=>b.duck)||w1.boats[0];
  console.log(String(k+1).padStart(2),(w1.home?'WIN ':'FAIL')+' step '+String(w1.step).padStart(4)+' stars '+w1.bugs.filter(x=>x.got).length,(w0.home?'NOINPUT-WINS!':'ok'),def.name.zh, w1.home?'':`boat(${b.x.toFixed(1)},${b.y.toFixed(1)}) sub${b.sub.toFixed(2)} lv${(b.level||0).toFixed(1)} n${w1.n}`);
});
