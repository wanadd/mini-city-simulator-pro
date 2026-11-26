export const SIZE=20, COUNT=SIZE*SIZE;
export type Tile=0|1|2|3|4|5|6;
export const TYPES = [
 {name:'Пустой участок',cost:0,color:'#92b078',short:'Земля'},
 {name:'Дорога',cost:80,color:'#6e7d7d',short:'Дороги'},
 {name:'Жилой квартал',cost:600,color:'#cb7757',short:'Жильё'},
 {name:'Коммерция',cost:950,color:'#488f96',short:'Бизнес'},
 {name:'Промышленность',cost:1300,color:'#a69a72',short:'Заводы'},
 {name:'Парк',cost:220,color:'#68a568',short:'Парки'},
 {name:'Электростанция',cost:2400,color:'#d3ad4b',short:'Энергия'}
] as const;
export type RecordPoint={hour:number,budget:number,pop:number,happy:number};
export type City={tiles:Tile[],budget:number,pop:number,tax:number,hour:number,history:RecordPoint[]};
export type Undo={index:number,before:Tile,after:Tile,delta:number};
export type Metrics={road:boolean[],powered:boolean[],capacity:number,jobs:number,energy:number,demand:number,served:number,unroad:number,unpower:number,ecology:number,happiness:number,income:number,expense:number,counts:number[],components:number};
export const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));
export const at=(x:number,z:number)=>z*SIZE+x;
export const xy=(i:number)=>[i%SIZE,Math.floor(i/SIZE)] as const;
export function neighbors(i:number):number[]{const [x,z]=xy(i);return [x>0?i-1:-1,x<SIZE-1?i+1:-1,z>0?i-SIZE:-1,z<SIZE-1?i+SIZE:-1].filter(n=>n>=0);}
export function emptyCity():City{return {tiles:Array(COUNT).fill(0),budget:48000,pop:0,tax:8,hour:8,history:[]};}
export function demoCity():City{
 const c=emptyCity(),t=c.tiles;
 for(let z=1;z<19;z++)for(let x=1;x<19;x++)if([4,9,14].includes(x)||[4,9,14].includes(z))t[at(x,z)]=1;
 for(let z=1;z<19;z++)for(let x=1;x<19;x++){
  let i=at(x,z);if(t[i]!==0||!neighbors(i).some(j=>t[j]===1))continue;
  const p=(x*37+z*19+x*z*7)%13;
  if(p===0||p===3)t[i]=5;
  else if(p===1||p===6)t[i]=0;
  else if(x>=15&&z<10)t[i]=p%3?4:3;
  else if(z>=10&&x>=9)t[i]=p%3?3:2;
  else t[i]=p%4===0?3:2;
 }
 t[at(3,4)]=1;t[at(3,3)]=6;t[at(15,4)]=1;t[at(15,3)]=6;t[at(9,15)]=1;t[at(10,15)]=6;
 c.pop=486;c.budget=68500;c.hour=33;c.history=Array.from({length:12},(_,i)=>({hour:i,budget:64980+i*320,pop:410+i*7,happy:76+i%4}));return c;
}
const need=[0,0,4,7,12,0,0];
export function analyze(c:City):Metrics{
 const t=c.tiles, labels=new Int16Array(COUNT).fill(-1),grid:number[][]=[];
 for(let i=0;i<COUNT;i++)if(t[i]===1&&labels[i]<0){
  const id=grid.length, q=[i];labels[i]=id;
  for(let h=0;h<q.length;h++)for(const n of neighbors(q[h]))if(t[n]===1&&labels[n]<0){labels[n]=id;q.push(n);}
  grid.push(q);
 }
 const road=Array(COUNT).fill(false) as boolean[],powered=Array(COUNT).fill(false) as boolean[];
 const comps=Array.from({length:COUNT},()=>[] as number[]),supply=grid.map(()=>0), counts=Array(7).fill(0) as number[];
 let capacity=0,jobs=0,energy=0,demand=0,served=0,unroad=0,unpower=0,parks=0,factories=0,expense=0;
 t.forEach((v,i)=>{
  counts[v]++;if(v===0)return;
  if(v===1){road[i]=true;expense+=1;return;}
  const adjacent=[...new Set(neighbors(i).filter(n=>t[n]===1).map(n=>labels[n]))].sort((a,b)=>a-b);
  if(adjacent.length){road[i]=true;comps[i]=adjacent;}else unroad++;
  // A plant feeds one component; consumers may draw from any adjacent component with capacity.
  if(v===6&&adjacent.length){supply[adjacent[0]]+=260;energy+=260;powered[i]=true;}
  if(v===5&&road[i])parks++;
  demand+=need[v];expense+=[0,0,3,5,8,2,20][v];
 });
 // Fixed index order gives deterministic allocation; homes have priority, then commerce and factories.
 for(const v of [2,3,4] as const) for(let i=0;i<COUNT;i++)if(t[i]===v){
  const r=comps[i].find(id=>supply[id]>=need[v]);if(r!==undefined){supply[r]-=need[v];served+=need[v];powered[i]=true;
   if(v===2)capacity+=36;if(v===3)jobs+=34;if(v===4){jobs+=58;factories++;}
  }else if(comps[i].length)unpower++;
 }
 const ecology=clamp(Math.round(86+parks*1.8-factories*2.9-counts[6]*2),15,100);
 const jobScore=c.pop===0?1:clamp(jobs/(c.pop*.52),0,1);
 const happiness=clamp(Math.round(66+(ecology-60)*.35+jobScore*14+Math.min(parks,10)*1.1-(c.tax-8)*2.5-unroad*1.8-unpower*2),5,100);
 const workers=Math.min(jobs,Math.floor(c.pop*.52));
 const income=Math.round(c.pop*c.tax/16+workers*c.tax/11);
 return {road,powered,capacity,jobs,energy,demand,served,unroad,unpower,ecology,happiness,income,expense,counts,components:grid.length};
}
export function build(c:City,index:number,kind:Tile):{city:City,undo?:Undo,error?:string}{
 if(!Number.isInteger(index)||index<0||index>=COUNT||!Number.isInteger(kind)||kind<0||kind>6)return {city:c,error:'Недопустимый участок'};
 const before=c.tiles[index];
 if(before===kind)return {city:c,error:'Здесь уже есть этот объект'};
 if(before!==0&&kind!==0)return {city:c,error:'Сначала освободите участок'};
 if(before===0&&kind===0)return {city:c,error:'Участок уже свободен'};
 const cost=kind===0?40:TYPES[kind].cost;
 if(c.budget<cost)return {city:c,error:'Недостаточно средств'};
 const tiles=c.tiles.slice();tiles[index]=kind;
 return {city:{...c,tiles,budget:c.budget-cost},undo:{index,before,after:kind,delta:cost}};
}
export function undo(c:City,u:Undo):City{
 if(c.tiles[u.index]!==u.after)return c;
 const tiles=c.tiles.slice();tiles[u.index]=u.before;
 return {...c,tiles,budget:clamp(c.budget+u.delta,-1e9,1e9)};
}
export function tick(c:City):City{
 if(c.hour>=1e9)return c;
 const m=analyze(c);
 const target=Math.floor(m.capacity*(.25+.75*m.happiness/100));
 let pop=Math.min(c.pop,m.capacity);
 if(pop<target)pop=Math.min(target,pop+Math.max(1,Math.ceil((target-pop)*.05)));
 else if(pop>target)pop=Math.max(target,pop-Math.max(1,Math.ceil((pop-target)*.06)));
 const budget=clamp(c.budget+m.income-m.expense,-1e9,1e9),hour=Math.min(1e9,c.hour+1);
 return {...c,pop,budget,hour,history:[...c.history,{hour,budget,pop,happy:m.happiness}].slice(-48)};
}
export function encode(c:City):string{return btoa(JSON.stringify({v:1,t:c.tiles.join(''),b:c.budget,p:c.pop,r:c.tax,h:c.hour,s:c.history.map(r=>[r.hour,r.budget,r.pop,r.happy])})).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function int(v:unknown,min:number,max:number):v is number{return typeof v==='number'&&Number.isInteger(v)&&v>=min&&v<=max;}
export function decode(s:string):City{
 if(!s||s.length>16000||!/^[A-Za-z0-9_-]+$/.test(s))throw Error('Некорректное сохранение');
 const o=JSON.parse(atob(s.replace(/-/g,'+').replace(/_/g,'/')));
 if(!o||o.v!==1||typeof o.t!=='string'||!new RegExp('^[0-6]{'+COUNT+'}$').test(o.t)||!int(o.b,-1e9,1e9)||!int(o.p,0,14400)||!int(o.r,1,20)||!int(o.h,0,1e9)||!Array.isArray(o.s)||o.s.length>48)throw Error('Некорректное сохранение');
 let last=-1;
 const history:RecordPoint[]=o.s.map((r:unknown)=>{
  if(!Array.isArray(r)||r.length!==4||!int(r[0],0,o.h)||r[0]<last||!int(r[1],-1e9,1e9)||!int(r[2],0,14400)||!int(r[3],0,100))throw Error('Некорректная история');
  last=r[0];return {hour:r[0],budget:r[1],pop:r[2],happy:r[3]};
 });
 return {tiles:o.t.split('').map(Number) as Tile[],budget:o.b,pop:o.p,tax:o.r,hour:o.h,history};
}
export function cityLink(c:City,base:string){const u=new URL(base);u.hash='city='+encode(c);return u.toString();}
export const SAVE_KEY='atlas.city.v1';
export function initial():{city:City,error?:string}{
 if(location.hash.startsWith('#city=')){try{return {city:decode(location.hash.slice(6))}}catch{return {city:demoCity(),error:'Повреждённая ссылка. Открыта демо-карта.'}}}
 return {city:demoCity()};
}
