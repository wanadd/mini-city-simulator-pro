import {describe,it,expect} from 'vitest';
import {at,neighbors,analyze,build,undo,tick,emptyCity,demoCity,encode,decode,cityLink,type City,type Tile} from './engine';
function place(c:City,x:number,z:number,t:Tile){const r=build(c,at(x,z),t);expect(r.error).toBeUndefined();return r.city}
function connected(){let c=emptyCity();for(let x=2;x<8;x++)c=place(c,x,5,1);c=place(c,2,4,6);c=place(c,3,4,2);c=place(c,4,4,3);return c}
describe('construction',()=>{
 it('400 cells and all seven tile types in demo',()=>{expect(emptyCity().tiles).toHaveLength(400);expect(new Set(demoCity().tiles).size).toBe(7)});
 it('price and immutable input',()=>{const c=emptyCity(),r=build(c,0,2);expect(r.city.budget).toBe(47400);expect(c.tiles[0]).toBe(0);expect(r.city.tiles[0]).toBe(2)});
 it('reject invalid coordinates and type',()=>{for(const i of [-1,400,1.2,NaN])expect(build(emptyCity(),i,2).error).toBeTruthy();expect(build(emptyCity(),0,9 as Tile).error).toBeTruthy()});
 it('reject occupied and duplicate',()=>{const c=place(emptyCity(),0,0,1);expect(build(c,0,2).error).toBeTruthy();expect(build(c,0,1).error).toBeTruthy()});
 it('insufficient cash does not mutate',()=>{const c={...emptyCity(),budget:10};expect(build(c,0,2).city).toBe(c)});
 it('demolition and undo',()=>{const c=place(emptyCity(),0,0,2),r=build(c,0,0);expect(r.city.budget).toBe(c.budget-40);expect(r.city.tiles[0]).toBe(0);expect(undo(r.city,r.undo!)).toEqual(c)});
 it('undo retains elapsed time and tax',()=>{const c=emptyCity(),r=build(c,0,1),later={...r.city,hour:42,tax:15,budget:r.city.budget+250};expect(undo(later,r.undo!)).toMatchObject({hour:42,tax:15,budget:c.budget+250})});
 it('edge neighbors do not wrap',()=>{expect(neighbors(19)).not.toContain(20);expect(neighbors(20)).not.toContain(19);expect(neighbors(0)).toEqual([1,20])});
});
describe('infrastructure',()=>{
 it('isolated house has no capacity',()=>{const c=place(emptyCity(),0,0,2),m=analyze(c);expect(m.unroad).toBe(1);expect(m.capacity).toBe(0)});
 it('road without electricity insufficient',()=>{let c=place(emptyCity(),0,0,1);c=place(c,1,0,2);expect(analyze(c).unpower).toBe(1)});
 it('powered road component enables residence and commerce',()=>{const m=analyze(connected());expect(m.energy).toBe(260);expect(m.served).toBe(11);expect(m.capacity).toBe(36);expect(m.jobs).toBe(34)});
 it('electricity cannot jump disconnected roads',()=>{let c=connected();c=place(c,12,10,1);c=place(c,12,9,2);expect(analyze(c).powered[at(12,9)]).toBe(false)});
 it('road removal disconnects downstream building',()=>{const c=connected(),r=build(c,at(3,5),0);expect(analyze(r.city).powered[at(4,4)]).toBe(false)});
 it('finite power is allocated deterministically',()=>{let c={...emptyCity(),budget:200000};for(let x=0;x<20;x++)c=place(c,x,5,1);c=place(c,0,4,6);for(let x=1;x<20;x++)c=place(c,x,4,4);for(let x=0;x<20;x++)c=place(c,x,6,4);const m=analyze(c);expect(m.served).toBeLessThanOrEqual(260);expect(m.unpower).toBeGreaterThan(0);expect(analyze(c)).toEqual(m)});
 it('park improves ecology and factory reduces it',()=>{const c=connected();expect(analyze(place(c,5,4,5)).ecology).toBeGreaterThan(analyze(c).ecology);expect(analyze(place(c,5,4,4)).ecology).toBeLessThan(analyze(c).ecology)});
});
describe('economy',()=>{
 it('tax changes income and happiness',()=>{const c={...connected(),pop:20};expect(analyze({...c,tax:18}).income).toBeGreaterThan(analyze({...c,tax:3}).income);expect(analyze({...c,tax:18}).happiness).toBeLessThan(analyze({...c,tax:3}).happiness)});
 it('deterministic tick and budget balance',()=>{const c={...connected(),pop:12},m=analyze(c),a=tick(c);expect(a).toEqual(tick(c));expect(a.budget).toBe(c.budget+m.income-m.expense);expect(a.hour).toBe(c.hour+1)});
 it('population respects active housing and history cap',()=>{let c=connected();for(let i=0;i<100;i++)c=tick(c);expect(c.pop).toBeGreaterThan(0);expect(c.pop).toBeLessThanOrEqual(analyze(c).capacity);expect(c.history).toHaveLength(48)});
 it('capacity loss reduces population',()=>{const c={...connected(),pop:36};expect(tick(build(c,at(2,4),0).city).pop).toBe(0)});
});
describe('persistence',()=>{
 it('demo round trip including history',()=>{const c=demoCity();expect(decode(encode(c))).toEqual(c)});
 it('after many ticks round trip',()=>{let c=demoCity();for(let i=0;i<72;i++)c=tick(c);expect(decode(encode(c))).toEqual(c)});
 it('URL independent copy',()=>{const c=demoCity(),d=decode(new URL(cityLink(c,'https://example.test/game/')).hash.slice(6));d.tiles[0]=2;expect(c.tiles[0]).toBe(0)});
 it('reject invalid payloads',()=>{const p=JSON.parse(atob(encode(emptyCity()).replace(/-/g,'+').replace(/_/g,'/')));for(const bad of [{...p,v:2},{...p,t:'7'.repeat(400)},{...p,t:'0'},{...p,b:1e12},{...p,p:-1},{...p,r:21},{...p,s:[[9,1,1,1]]},{...p,s:[[1,0,0,101]]}])expect(()=>decode(btoa(JSON.stringify(bad)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''))).toThrow();expect(()=>decode('%%%')).toThrow();expect(()=>decode('x'.repeat(16001))).toThrow()});
});
describe('review regression cases',()=>{
 it('consumer draws from any adjacent powered road without merging networks',()=>{
  let c=emptyCity();c=place(c,1,0,1);c=place(c,0,1,1);c=place(c,0,2,6);c=place(c,1,1,2);
  const m=analyze(c);expect(m.components).toBe(2);expect(m.powered[at(1,1)]).toBe(true);expect(m.capacity).toBe(36);expect(m.served).toBe(4);
 });
 it('maximum imported hour stops the entire simulation consistently',()=>{
  const c=decode(encode({...emptyCity(),hour:1e9}));const n=tick(c);expect(n).toBe(c);expect(decode(encode(n))).toEqual(n);
 });
});
