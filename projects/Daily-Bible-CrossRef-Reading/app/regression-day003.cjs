const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const js=fs.readFileSync(require('path').join(__dirname,'index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
let successes=0;const test=(name,fn)=>{fn();successes++;console.log('PASS '+name)};
class Node{constructor(tag){this.tagName=tag;this.children=[];this.textContent='';this.events={}}append(n){this.children.push(n)}replaceChildren(){this.children=[]}setAttribute(k,v){this[k]=v}addEventListener(k,v){this.events[k]=v}}
function boot(search='',data=new Map()){const app=new Node('main');const document={getElementById:()=>app,createElement:tag=>new Node(tag),addEventListener(){}};const context=vm.createContext({document,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},location:{search},URLSearchParams});vm.runInContext(js,context);const all=()=>{let o=[];function walk(n){o.push(n);n.children.forEach(walk)}walk(app);return o};return {data,app,all,txt:()=>all().map(x=>x.textContent).join(' '),click:(prefix)=>{let b=all().find(n=>n.tagName==='button'&&n.textContent.startsWith(prefix));assert(b,prefix);assert(!b.disabled,prefix+' disabled');b.onclick()},run:s=>vm.runInContext(s,context)}}
let a;
test('fresh home current day 003',()=>{a=boot();assert.match(a.txt(),/Day 003/);assert.match(a.txt(),/PREVIOUS PASSAGE/)});
test('deep link opens current choices',()=>{a=boot('?day=003');assert.match(a.txt(),/Choose 1–3/);assert.equal(a.run('choices3.length'),5);assert.deepEqual(Array.from(a.run('choices3.map(x=>x.count)')),[42,27,23,23,21]);assert(a.all().find(x=>x.textContent==='START READING').disabled)});
test('three maximum selections',()=>{a.click('3:15');a.click('3:16');a.click('3:5');assert(a.all().find(x=>x.textContent.startsWith('3:19')).disabled);a.click('START READING');assert.match(a.txt(),/OF 12/);assert.match(a.txt(),/Genesis 3:15/)});
test('four stage sequencing and back',()=>{a.click('NEXT PASSAGE');assert.match(a.txt(),/Psalm 132:11/);a.click('NEXT PASSAGE');assert.match(a.txt(),/Matthew 1:23/);a.click('NEXT PASSAGE');assert.match(a.txt(),/Romans 16:20/);a.click('NEXT PASSAGE');assert.match(a.txt(),/Genesis 3:16/);a.click('BACK');assert.match(a.txt(),/Romans 16:20/)});
test('resume deep link',()=>{a=boot('?day=003',a.data);assert.match(a.txt(),/Romans 16:20/);assert.match(a.txt(),/4 OF 12/)});
test('complete then same-day selection',()=>{for(let i=3;i<11;i++)a.click('NEXT PASSAGE');a.click('FINISH');assert.match(a.txt(),/PASSAGE COMPLETE/);a.click('CHOOSE DIFFERENT EXTRACTS');assert.match(a.txt(),/GENESIS 3/);assert.match(a.txt(),/Choose 1–3/)});
test('previous preserved',()=>{a.click('HOME');a.click('PREVIOUS PASSAGE');assert.match(a.txt(),/Genesis 2:7/);a.click('NEXT PASSAGE');assert.match(a.txt(),/Psalm 104/);a.click('HOME')});
test('topic preserved and white',()=>{a.click('CHOOSE TOPIC');assert.equal(a.app.className,'white');assert.match(a.txt(),/Nehemiah 8:10/)});
test('invalid stored selection fails safe',()=>{let b=boot('?day=003',new Map([['rhema-dev-day003-v1','{"ids":["bogus"],"pos":3}']]));assert.match(b.txt(),/Choose 1–3/)});
test('unsupported day never masquerades as current reading',()=>{let b=boot('?day=004');assert.match(b.txt(),/READING NOT AVAILABLE/);assert.doesNotMatch(b.txt(),/Choose 1–3/);b.click('RETURN TO CURRENT DAY');assert.match(b.txt(),/Day 003/)});
console.log(successes+' tests passed');
