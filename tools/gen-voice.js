// 从 index.html 的 LEVELS 生成 VOICE 表（写回 VOICE-BEGIN/END 之间）
const fs = require('fs'), F = process.argv[2];
let src = fs.readFileSync(F, 'utf8');
const cut = (a, b) => src.slice(src.indexOf(a), src.indexOf(b));
const LEVELS = new Function(cut('// SIM-BEGIN', '// SIM-END') + cut('// LEVELS-BEGIN', '// LEVELS-END') + ';return LEVELS;')();
const base = {
  zh: {
    start: ['帮鸭鸭回到妈妈身边吧！', '鸭鸭要回家啦！'],
    startPick: ['鸭鸭不会游泳，给它找一个会浮的东西吧！'],
    board: ['跳上船啦！', '鸭鸭坐好啦！'],
    float: ['浮起来啦！', '水涨船高！'],
    sink: ['哎呀，沉下去了！', '这个会沉，换一个吧！'],
    bug: ['拿到小星星！', '亮晶晶的星星！'],
    home: ['鸭鸭到家啦！', '找到妈妈啦！'],
    star3: ['三颗星星都拿到啦！'],
    plug: ['木塞拔掉啦！'],
    rock: ['石头太硬，挖不动，换个地方吧！'],
    mill: ['水车转起来，闸门打开啦！'],
    melt: ['冰化成水啦！'],
    cut: ['咔嚓，绳子剪断啦！'],
    smash: ['砰，木塞被顶开啦！'],
    wmill: ['风车转起来，闸门打开啦！'],
    rain: ['下雨啦！'],
    tie: ['气球系好啦！'],
    bang: ['砰！气球破啦！'],
    full: ['海绵吸饱水啦！'],
    squeeze: ['挤一挤，水出来啦！'],
    stick: ['吸住啦！'],
    mdoor: ['铁门打开啦！'],
    tideup: ['涨潮啦，海水升高了！'],
    tidedown: ['退潮啦，海水降低了！'],
  },
  en: {
    start: ['Help the duckling get home!', 'Time to go home, little duck!'],
    startPick: ["The duckling can't swim yet. Find something that floats!"],
    board: ['Hop in!', 'All aboard!'],
    float: ['It floats!', 'Up goes the water, up goes the boat!'],
    sink: ['Oh no, it sank!', 'That one sinks. Try another!'],
    bug: ['A shiny star!', 'Got a star!'],
    home: ['The duckling is home!', 'Found Mommy!'],
    star3: ['All three stars!'],
    plug: ['Pop goes the plug!'],
    rock: ['Rock is too hard to dig. Try another spot!'],
    mill: ['The wheel turns and the gate opens!'],
    melt: ['The ice melts into water!'],
    cut: ['Snip! The rope is cut!'],
    smash: ['Bang! The plug pops out!'],
    wmill: ['The windmill turns and the gate opens!'],
    rain: ["It's raining!"],
    tie: ['The balloon is tied on!'],
    bang: ['Bang! The balloon popped!'],
    full: ['The sponge is full!'],
    squeeze: ['Squeeze! Out comes the water!'],
    stick: ['It sticks!'],
    mdoor: ['The iron door is open!'],
    tideup: ['High tide! The sea is rising!'],
    tidedown: ['Low tide! The sea is going down!'],
  },
};
const V = { zh: { ...base.zh }, en: { ...base.en } };
LEVELS.forEach((d, i) => {
  const n = i + 1, vk = d.vk || 'k' + n;
  if (d.tip) { V.zh['t' + n] = [d.tip.zh]; V.en['t' + n] = [d.tip.en]; }
  V.zh[vk] = [d.know.zh]; V.en[vk] = [d.know.en];
  V.en['w_' + d.know.w[0]] = [d.know.w[0]];
});
const json = JSON.stringify(V, null, 2).replace(/\[\n\s+("[^\n]*")\n\s+\]/g, '[$1]').replace(/",\n\s+"(?=[^:]*"\])/g, '","');
const a = src.indexOf('// VOICE-BEGIN'), b = src.indexOf('// VOICE-END');
if (a < 0 || b < 0) throw 'markers';
src = src.slice(0, a) + '// VOICE-BEGIN\n// 这张表由 tools/gen-voice.js 从关卡数据生成；tools/make-voice.ps1 照着它用 Azure 生成 voice/<语言>/<组>-<序号>.mp3\nconst VOICE = ' + json + ';\n' + src.slice(b);
fs.writeFileSync(F, src);
let c = 0; for (const l in V) for (const g in V[l]) c += V[l][g].length;
console.log('voice lines:', c);
