import {test,expect,type Page} from '@playwright/test';
import {PerspectiveCamera,Vector3} from 'three';
async function ready(page:Page){await page.goto('./');await expect(page.getByTestId('scene').locator('canvas')).toBeVisible();await expect.poll(async()=>Number(await page.getByTestId('scene').getAttribute('data-fps')),{timeout:15000}).toBeGreaterThan(0)}
async function clean(page:Page){await page.getByRole('button',{name:'Новый город',exact:true}).click();await page.getByRole('button',{name:/Чистый участок/}).click()}
async function coordinate(page:Page,x:number,y:number){await page.getByRole('button',{name:'Справка',exact:true}).filter({visible:true}).click();await page.locator('#coords').fill(x+','+y);await page.getByRole('button',{name:'Выбрать',exact:true}).click()}
const cash=(page:Page)=>page.getByTestId('metric-Казна').locator('strong');
test('desktop construction, electricity, undo, demolition, save and tax',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await ready(page);await clean(page);
 await page.getByTestId('tool-road').click();await coordinate(page,2,2);await expect(cash(page)).toContainText('47');
 await page.getByTestId('tool-home').click();await coordinate(page,2,3);await expect(page.getByText('Дефицит энергии',{exact:true})).toBeVisible();
 await page.getByTestId('tool-power').click();await coordinate(page,2,1);await expect(page.getByText('Дефицит энергии',{exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();const saved=await cash(page).innerText();
 await page.getByRole('button',{name:'Отмена',exact:true}).click();await expect(page.getByText('Дефицит энергии',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Загрузить',exact:true}).click();await expect(cash(page)).toHaveText(saved);
 await page.getByRole('button',{name:'Снос',exact:true}).click();await coordinate(page,2,1);await expect(page.getByText('Дефицит энергии',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Отмена',exact:true}).click();await expect(page.getByText('Дефицит энергии',{exact:true})).toHaveCount(0);
 await page.locator('#tax').fill('15');await expect(page.getByText('15%',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Скорость 4x'}).click();await expect.poll(async()=>await page.getByTestId('metric-Население').locator('strong').innerText()).not.toBe('0');await page.getByRole('button',{name:'Пауза',exact:true}).click();
 expect(errors).toEqual([]);
});
test('independent URL and corrupted hash recovery',async({page,browser})=>{
 await ready(page);await page.getByRole('button',{name:'Поделиться',exact:true}).click();const url=await page.locator('#share-url').inputValue();expect(url).toContain('#city=');const original=await cash(page).innerText();
 const context=await browser.newContext();const copy=await context.newPage();try{await copy.goto(url);await expect(cash(copy)).toHaveText(original);await clean(copy);await expect(cash(copy)).not.toHaveText(original);await expect(cash(page)).toHaveText(original);await copy.goto(url.split('#')[0]+'#city=bad');await expect(copy.getByText(/Повреждённая ссылка/)).toBeVisible()}finally{await context.close()}
});
test('map click, drag safety, keyboard navigation',async({page})=>{
 await ready(page);await clean(page);await page.getByTestId('tool-road').click();const canvas=page.getByTestId('scene').locator('canvas'),b=(await canvas.boundingBox())!,x=b.x+b.width/2,y=b.y+b.height/2;
 const before=await cash(page).innerText();await page.mouse.click(x,y);await expect(cash(page)).not.toHaveText(before);const after=await cash(page).innerText();
 await page.mouse.move(x+35,y+25);await page.mouse.down();await page.mouse.move(x+140,y+60,{steps:10});await page.mouse.up();await expect(cash(page)).toHaveText(after);
 await canvas.focus();await page.keyboard.press('ArrowLeft');await page.keyboard.press('Enter');await expect(cash(page)).not.toHaveText(after);
 await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Осмотр территории'})).toHaveClass(/active/);
});
test('day and night screenshots, map layers, repeated FPS samples',async({page})=>{
 await ready(page);await page.screenshot({path:'screenshots/day.png'});const sample=[];for(let i=0;i<3;i++){await page.waitForTimeout(1100);sample.push(Number(await page.getByTestId('scene').getAttribute('data-fps')))}console.log('DESKTOP_FPS',JSON.stringify(sample),'DRAW_CALLS',await page.getByTestId('scene').getAttribute('data-drawcalls'));
 await page.getByRole('button',{name:'Ночной режим'}).click();await expect(page.locator('.app')).toHaveClass(/night/);await page.waitForTimeout(400);await page.screenshot({path:'screenshots/night.png'});
 await page.locator('.map-layers').getByRole('button',{name:'Энергия',exact:true}).click();await expect(page.locator('.map-layers').getByRole('button',{name:'Энергия',exact:true})).toHaveClass(/active/);
 await page.getByRole('button',{name:'Дневной режим'}).click();await expect(page.locator('.app')).not.toHaveClass(/night/);
});
test('mobile touch, responsive screenshot, share',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const page=await context.newPage();
 try{await ready(page);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);await page.screenshot({path:'screenshots/mobile.png'});const sample=[];for(let i=0;i<3;i++){await page.waitForTimeout(1100);sample.push(Number(await page.getByTestId('scene').getAttribute('data-fps')))}console.log('MOBILE_FPS',JSON.stringify(sample),'DRAW_CALLS',await page.getByTestId('scene').getAttribute('data-drawcalls'));
 await clean(page);await page.getByRole('button',{name:'Строить',exact:true}).click();await page.getByTestId('tool-road').click();const b=(await page.getByTestId('scene').locator('canvas').boundingBox())!;await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expect(page.getByText('Дорога — построено')).toBeVisible();await page.getByRole('button',{name:'Поделиться',exact:true}).click();await expect(page.locator('#share-url')).toHaveValue(/#city=/);
 }finally{await context.close()}
});
test('native modal isolates keyboard, restores focus, clipboard and pause stability',async({page,context})=>{
 await ready(page);await clean(page);await page.getByTestId('tool-road').click();
 const before=await cash(page).innerText(),trigger=page.getByRole('button',{name:'Поделиться',exact:true});
 await trigger.click();const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.querySelector('dialog')?.contains(document.activeElement))).toBe(true);
 for(let i=0;i<7;i++){await page.keyboard.press('Tab');expect(await page.evaluate(()=>document.querySelector('dialog')?.contains(document.activeElement))).toBe(true)}
 await page.evaluate(()=>document.querySelector('canvas')?.focus());
 expect(await page.evaluate(()=>document.activeElement?.tagName)).not.toBe('CANVAS');
 await expect(cash(page)).toHaveText(before);
 await context.grantPermissions(['clipboard-read','clipboard-write']);const url=await page.locator('#share-url').inputValue();
 await dialog.getByRole('button',{name:'Копировать'}).click();expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(url);await expect(dialog.getByRole('status')).toHaveText('Ссылка скопирована');
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(trigger).toBeFocused();
 await page.getByRole('button',{name:'Скорость 4x'}).click();await page.waitForTimeout(650);await page.getByRole('button',{name:'Пауза',exact:true}).click();
 const paused=await page.locator('.header-center').innerText();await page.waitForTimeout(1100);expect(await page.locator('.header-center').innerText()).toBe(paused);
});
test('roof hit targets the actual building after rotation',async({page})=>{
 await ready(page);await clean(page);await page.getByTestId('tool-shop').click();await coordinate(page,10,10);await page.waitForTimeout(550);
 const canvas=page.getByTestId('scene').locator('canvas'),box=(await canvas.boundingBox())!;
 await page.getByRole('button',{name:'Осмотр территории'}).click();
 const idx=9*20+9,r=((Math.sin(idx*127.1+43.1)*43758.5453)%1+1)%1,h=.92+r*1.15;
 function project(angle:number){const camera=new PerspectiveCamera(40,box.width/box.height,.1,180);const a=new Vector3(19.8,20.6,23.1);a.applyAxisAngle(new Vector3(0,1,0),angle);camera.position.copy(a);camera.lookAt(0,0,0);camera.updateMatrixWorld();const p=new Vector3(-.5,.15+h+.035,-.5).project(camera);return [box.x+(p.x+1)*box.width/2,box.y+(1-p.y)*box.height/2] as const;}
 for(const angle of [0,Math.PI/4]){if(angle){await page.getByRole('button',{name:'Повернуть карту'}).click();await page.waitForTimeout(250)}const [x,y]=project(angle);await page.mouse.click(x,y);console.log('ROOF_TEST',angle,x,y,await page.locator('.inspect-card strong').innerText());await expect(page.locator('.inspect-card strong')).toHaveText('Коммерция')}
 await page.getByRole('button',{name:'Снос',exact:true}).click();const [x,y]=project(Math.PI/4);await page.mouse.click(x,y);await expect(page.locator('.inspect-card strong')).toHaveText('Пустой участок');
});
test('mobile multi-touch does not construct',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const page=await context.newPage();
 try{await ready(page);await clean(page);await page.getByRole('button',{name:'Строить',exact:true}).click();await page.getByTestId('tool-road').click();const before=await cash(page).innerText(),b=(await page.getByTestId('scene').locator('canvas').boundingBox())!,x=b.x+b.width/2,y=b.y+b.height/2;
 const cdp=await context.newCDPSession(page);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x-25,y,id:1},{x:x+25,y,id:2}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-55,y,id:1},{x:x+55,y,id:2}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
 await expect(cash(page)).toHaveText(before);
 await page.touchscreen.tap(x,y);await expect(cash(page)).not.toHaveText(before);
 }finally{await context.close()}
});

test('invalid coordinates and occupied build give dialog feedback',async({page})=>{
 await ready(page);await clean(page);await page.getByTestId('tool-road').click();
 await page.getByRole('button',{name:'Справка',exact:true}).filter({visible:true}).click();
 const d=page.getByRole('dialog');await d.locator('#coords').fill('21,1');await d.getByRole('button',{name:'Выбрать',exact:true}).click();await expect(d.getByRole('alert')).toContainText('от 1 до 20');
 await d.locator('#coords').fill('2,2');await d.getByRole('button',{name:'Выбрать',exact:true}).click();await expect(d).toHaveCount(0);
 await page.getByRole('button',{name:'Справка',exact:true}).filter({visible:true}).click();await d.getByRole('button',{name:'Выбрать',exact:true}).click();await expect(d.getByRole('alert')).toContainText('уже есть');
});
test('empty terrain selection agrees at an oblique cell boundary',async({page})=>{
 await ready(page);await clean(page);await page.getByTestId('tool-road').click();
 const box=(await page.getByTestId('scene').locator('canvas').boundingBox())!;
 const camera=new PerspectiveCamera(40,box.width/box.height,.1,180);camera.position.set(19.8,20.6,23.1);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const p=new Vector3(-.002,.07,-.5).project(camera);await page.mouse.click(box.x+(p.x+1)*box.width/2,box.y+(1-p.y)*box.height/2);
 await page.getByRole('button',{name:'Поделиться',exact:true}).click();const url=await page.locator('#share-url').inputValue();const raw=new URL(url).hash.slice(6).replace(/-/g,'+').replace(/_/g,'/');const data=JSON.parse(Buffer.from(raw,'base64').toString('utf8'));
 expect(data.t[9*20+9]).toBe('1');
});
