import {test,expect,type Page} from '@playwright/test';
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