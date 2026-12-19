// node sim.js <file> [level] [steps] [nohint]
const fs=require("fs");const src=fs.readFileSync(process.env.F||process.argv[2]||require("path").join(__dirname,"..","index.html"),"utf8");
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));
const api=new Function(cut('// SIM-BEGIN','// SIM-END')+cut('// LEVELS-BEGIN','// LEVELS-END')+';return {SIM,LEVELS,makeWorld,stepWorld,applyAction,hintActions,isWon,boatWater};')();
module.exports=api;
if(require.main===module){
  const L=+(process.argv[3]||1),N=+(process.argv[4]||2600),noh=process.argv[5]==='nohint';
  const def=api.LEVELS[L-1],w=api.makeWorld(def),acts=noh?[]:api.hintActions(def);let ai=0;
  for(let s=0;s<N;s++){while(ai<acts.length&&acts[ai][0]<=w.step)api.applyAction(w,acts[ai++]);api.stepWorld(w);
    if(s%100==0||w.home&&!w._p){w._p=w.home;const b=w.boats.map(b=>`#${b.k}(${b.x.toFixed(1)},${b.y.toFixed(1)}) sub${b.sub.toFixed(2)} lv${(b.level||0).toFixed(1)} vx${b.vx.toFixed(3)} fe${(b.fe||0).toFixed(2)}${b.duck?'🦆':''}`).join(' ');console.log(s,'n',w.n,b,'stars',w.bugs.filter(x=>x.got).length,w.home?'HOME':'');}
    if(w.home&&s>0){console.log('WON at',w.step);break;}}
}
