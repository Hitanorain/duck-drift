// node tools/wrong.js [关卡号]：51 关以后，少做一步或者做错一步都不能过关
// 数字 = 只做提示里的第几步（从 0 数）；对象 = 别的做法 { hint, ht }
process.env.F=require('path').join(__dirname,'..','index.html');
const a=require('./sim.js');const only=process.argv[2]?+process.argv[2]:0;
const bal=(...o)=>({hint:o.map(o=>({k:'bal',o})),ht:o.map((_,i)=>i*15)});
const W={
  52:[[0]],55:[[0],[1]],56:[[0],[1]],58:[[2],[0,2]],59:[[0],[1]],60:[[0],[1]],
  61:[[]],62:[[0,1],bal(1,2),bal(1,2,3)],63:[bal(1,2,3),bal(1,2),[0,1,2,3]],64:[bal(1,2),bal(1,2,3)],65:[bal(1,2),bal(1,2,3,4)],66:[[0],[1,2],[1]],67:[bal(1,2,3),bal(1,2)],
  68:[[0],[0,1],{hint:[{k:'drag',o:0,to:[38,35.8]},{k:'bal',o:2},{k:'bal',o:3}],ht:[0,100,120]}],69:[[0]],70:[[0,1,2],[0,1,2,3]],
  71:[[0]],73:[[0,1]],74:[{hint:[{k:'drag',o:0,to:[44,34]},{k:'drag',o:2,to:[38,34]}],ht:[0,40]}],75:[[0]],76:[{hint:[{k:'drag',o:0,via:[[30,27],[15,27]],to:[15,40]},{k:'drag',o:0,from:[15,40],via:[[15,27]],to:[60,27]}],ht:[0,140]}],
  77:[[0,1]],78:[[0],[1]],79:[[0,1],[2,3],[0,1,2]],80:[[0],[1,2]],
  81:[{hint:[{k:"drag",o:0,to:[84,25]}]}],84:[[0],[0,1]],85:[[0,1],[2]],86:[[0],[0,1]],88:[[0,1,2],[0,1,2,3,4,5,6]],89:[[0],[1]],90:[[0],[1]],
  93:[[0]],94:[[0]],97:[[0],[1]],98:[[0],[1]],99:[[0],[0,1]],100:[[0],[1,2,3],[1,2,3,4],[0,1,2,3]],
};
let bad=0;
for(const L in W){ if(only&&+L!==only)continue; const def=a.LEVELS[L-1];
  W[L].forEach(v=>{ const h=Array.isArray(v)?{hint:v.map(i=>def.hint[i]),ht:v.map(i=>(def.ht||[])[i]||0)}:v;
    const acts=a.hintActions(Object.assign({},def,h)),w=a.makeWorld(def);let ai=0;
    for(let s=0;s<2000&&!w.home;s++){while(ai<acts.length&&acts[ai][0]<=w.step)a.applyAction(w,acts[ai++]);a.stepWorld(w);}
    if(w.home){bad++;console.log(L.padStart(3),'WRONG-WINS!',def.name.zh,'step',w.step,JSON.stringify(v));}
  });
}
console.log(bad?bad+' wrong ways win':'ok');
