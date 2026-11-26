import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDownToLine,ArrowUpFromLine,BarChart3,Building2,Check,ChevronDown,ChevronUp,CircleHelp,Copy,Factory,FolderOpen,House,Leaf,Map,Maximize,Minus,Moon,MousePointer2,Pause,Play,Plus,RotateCw,Route,Save,Share2,Sun,Trash2,Undo2,Users,Wallet,X,Zap} from 'lucide-react';
import {Scene} from './scene';
import {analyze,at,build,cityLink,decode,demoCity,emptyCity,encode,initial,SAVE_KEY,tick,TYPES,undo,xy,type City,type Tile,type Undo} from './engine';
import './style.css';
const money=(x:number)=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(x);
const icons=[Map,Route,House,Building2,Factory,Leaf,Zap];
const tools=[1,2,3,4,5,6] as const;
const speedOptions=[0,1,2,4];
type Tool=Tile|'inspect';
type Modal='share'|'new'|'help'|null;
type Graph='budget'|'pop'|'happy';
function Chart({city,kind,happiness}:{city:City;kind:Graph;happiness:number}){
 const current=kind==='budget'?city.budget:kind==='pop'?city.pop:happiness,values=city.history.filter(r=>r.hour<city.hour).map(r=>r[kind]);
 const a=values.length?[...values,current]:[current,current],lo=Math.min(...a),hi=Math.max(...a),range=Math.max(1,hi-lo);
 const points=a.map((v,i)=>[i/(a.length-1)*238,59-(v-lo)/range*45]);const path=points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
 return <svg className="chart" viewBox="0 0 238 72" role="img" aria-label={'График: '+(kind==='budget'?'бюджет':kind==='pop'?'население':'удовлетворённость')}>
 <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#55968c" stopOpacity=".3"/><stop offset="1" stopColor="#55968c" stopOpacity="0"/></linearGradient></defs>
 {[14,37,60].map(y=><line key={y} x1="0" x2="238" y1={y} y2={y} stroke="#dce4db" strokeDasharray="3 4"/>)}
 <path d={path+' L238 70 L0 70 Z'} fill="url(#chart-fill)"/><path d={path} fill="none" stroke="#397e73" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round"/><circle cx={points.at(-1)![0]} cy={points.at(-1)![1]} r="3.5" fill="#397e73"/>
 </svg>;
}
function App(){
 const start=useMemo(initial,[]);const [city,setCity]=useState(start.city),[tool,setTool]=useState<Tool>('inspect'),[undos,setUndos]=useState<Undo[]>([]),[speed,setSpeed]=useState(0),[override,setOverride]=useState<boolean|null>(null),[mode,setMode]=useState<'normal'|'power'|'road'>('normal'),[selected,setSelected]=useState(-1),[hover,setHover]=useState(-1),[built,setBuilt]=useState(-1),[modal,setModal]=useState<Modal>(null),[notice,setNotice]=useState(start.error??''),[error,setError]=useState(!!start.error),[graph,setGraph]=useState<Graph>('pop'),[mobile,setMobile]=useState<'build'|'stats'|null>(null),[coord,setCoord]=useState('10,10'),[camera,setCamera]=useState<{id:number,action:'reset'|'in'|'out'|'rotate'}>({id:0,action:'reset'});
 const metrics=useMemo(()=>analyze(city),[city]);const night=override??(city.hour%24<6||city.hour%24>=19);
 const [dialogStatus,setDialogStatus]=useState<{text:string;error:boolean}|null>(null);
 const alert=(s:string,e=false)=>{setNotice(s);setError(e)};
 useEffect(()=>{setDialogStatus(null)},[modal]);
 useEffect(()=>{if(city.hour>=1e9)setSpeed(0)},[city.hour]);
 useEffect(()=>{if(!speed)return;const t=setInterval(()=>setCity(c=>tick(c)),1900/speed);return()=>clearInterval(t)},[speed]);
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),4000);return()=>clearTimeout(t)},[notice]);
 useEffect(()=>{if(built<0)return;const t=setTimeout(()=>setBuilt(-1),450);return()=>clearTimeout(t)},[built]);
 useEffect(()=>{const h=()=>{if(!location.hash.startsWith('#city='))return;const n=initial();setCity(n.city);setUndos([]);setSelected(-1);setSpeed(0);setOverride(null);setModal(null);setTool('inspect');setNotice(n.error??'Открыта независимая копия города');setError(!!n.error)};const k=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')){setModal(null);setTool('inspect');setMobile(null)}};addEventListener('hashchange',h);addEventListener('keydown',k);return()=>{removeEventListener('hashchange',h);removeEventListener('keydown',k)}},[]);
 const choose=(v:Tool)=>{setTool(v);setMobile(null)};
 const reset=(c:City)=>{setCity(c);setUndos([]);setSelected(-1);setBuilt(-1);setSpeed(0);setOverride(null);setModal(null);setTool('inspect');history.replaceState(null,'',location.pathname+location.search);alert('Новый город открыт')};
 const pick=(i:number)=>{
  setSelected(i);if(tool==='inspect')return true;
  const r=build(city,i,tool);if(r.error){if(modal)setDialogStatus({text:r.error,error:true});else alert(r.error,true);return false;}setCity(r.city);setUndos(a=>[...a.slice(-19),r.undo!]);setBuilt(tool===0?-1:i);alert(tool===0?'Участок освобождён':TYPES[tool].name+' — построено');return true;
 };
 const save=()=>{try{localStorage.setItem(SAVE_KEY,encode(city));alert('Город сохранён на этом устройстве')}catch{alert('Не удалось сохранить город',true)}};
 const load=()=>{try{const s=localStorage.getItem(SAVE_KEY);if(!s){alert('Нет сохранённого города',true);return}reset(decode(s));alert('Сохранение загружено')}catch{alert('Сохранение повреждено',true)}};
 const undoAction=()=>{const last=undos.at(-1);if(!last)return;setCity(c=>undo(c,last));setUndos(u=>u.slice(0,-1));setBuilt(-1);alert('Строительное действие отменено')};
 const shareURL=modal==='share'?cityLink(city,location.href):'';
 const shareInput=useRef<HTMLInputElement>(null),dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=dialog.current;if(!modal||!d)return;const previous=document.activeElement as HTMLElement|null;if(!d.open)d.showModal();return()=>{if(d.open)d.close();previous?.focus();}},[modal]);
 const copy=async()=>{let ok=false;try{await navigator.clipboard.writeText(shareURL);ok=true}catch{try{shareInput.current?.select();ok=document.execCommand('copy')}catch{/* Manual copy remains available. */}}setDialogStatus({text:ok?'Ссылка скопирована':'Выделите и скопируйте ссылку вручную',error:!ok})};
 const cam=(action:typeof camera.action)=>setCamera(c=>({id:c.id+1,action}));
 const inspect=selected>=0?city.tiles[selected]:0;
 const hour=String(city.hour%24).padStart(2,'0')+':00';
 const net=metrics.income-metrics.expense;
 const warnings=[metrics.unroad?{title:'Нет дороги',body:metrics.unroad+' объектов без подключения',bad:true}:null,metrics.unpower?{title:'Дефицит энергии',body:metrics.unpower+' объектов без питания',bad:true}:null,net<0?{title:'Отрицательный баланс',body:'Доходы ниже расходов',bad:true}:null].filter(Boolean) as {title:string;body:string;bad:boolean}[];
 const good=!warnings.length;
 const metricCards=[{icon:Wallet,label:'Казна',value:money(city.budget)+' ₽',sub:(net>=0?'+':'')+money(net)+' / час',color:net>=0?'green':'red'},{icon:Users,label:'Население',value:money(city.pop),sub:'из '+money(metrics.capacity)+' мест',color:'green'},{icon:Building2,label:'Рабочие места',value:money(metrics.jobs),sub:'активные предприятия',color:'none'},{icon:Zap,label:'Энергия',value:metrics.served+' / '+metrics.energy,sub:'кВт · спрос '+metrics.demand,color:metrics.unpower?'red':'green'},{icon:Leaf,label:'Счастье',value:metrics.happiness+'%',sub:'экология '+metrics.ecology+'%',color:'green'}];
 const iconButton=(Icon:typeof Plus,label:string,fn:()=>void,disabled=false)=> <button className="icon-button" aria-label={label} title={label} onClick={fn} disabled={disabled}><Icon size={17}/></button>;
 return <div className={'app'+(night?' night':'')}>
  <header className="header">
   <div className="brand"><div className="brand-icon"><Map size={23} strokeWidth={2.5}/></div><div><b>АТЛАС<span>.</span></b><small>MINI CITY SIMULATOR / 03</small></div></div>
   <div className="header-center"><span className="live-dot"/><span>Солнечная гавань</span><span className="header-divider"/><span>День {Math.floor(city.hour/24)+1} · {hour}</span></div>
   <div className="header-actions">{iconButton(Plus,'Новый город',()=>setModal('new'))}{iconButton(Save,'Сохранить',save)}{iconButton(FolderOpen,'Загрузить',load)}<button className="share-button" onClick={()=>setModal('share')} aria-label="Поделиться"><Share2 size={16}/><span>Поделиться</span></button></div>
  </header>
  <section className="metrics" aria-label="Показатели города">{metricCards.map(({icon:Icon,label,value,sub,color})=><div className="metric" key={label} data-testid={'metric-'+label}><span className="metric-icon"><Icon size={20}/></span><div className="metric-content"><span>{label}</span><strong>{value}</strong><small className={color}>{sub}</small></div></div>)}</section>
  <main className="workspace">
   <Scene city={city} metrics={metrics} night={night} mode={mode} selected={selected} built={built} paused={!speed} onPick={i=>{if(!modal)pick(i)}} onHover={setHover} cameraAction={camera}/>
   <div className="map-title"><span><span className="map-dot"/>ОБЛАСТЬ 01 / 20 × 20</span><h1>Солнечная<br/>гавань<span>.</span></h1><small>Город начинается с одной улицы.</small></div>
   <aside className={'panel build-panel'+(mobile==='build'?' mobile-open':'')} aria-label="Строительство">
    <div className="panel-heading"><div><span className="section-number">01 / КАТАЛОГ</span><h2>Строительство</h2></div><button className="close-mobile" aria-label="Закрыть строительство" onClick={()=>setMobile(null)}><X size={18}/></button></div>
    <button className={'inspect'+(tool==='inspect'?' active':'')} onClick={()=>choose('inspect')} aria-label="Осмотр территории"><MousePointer2 size={16}/> Осмотр территории <span>ESC</span></button>
    <div className="tools">{tools.map(t=>{const Icon=icons[t];return <button className={'tool'+(tool===t?' active':'')} data-testid={'tool-'+['empty','road','home','shop','factory','park','power'][t]} key={t} onClick={()=>choose(t)} aria-pressed={tool===t} style={{'--tool-color':TYPES[t].color} as React.CSSProperties}><span className="tool-icon"><Icon size={21} strokeWidth={1.8}/></span><span className="tool-text"><b>{TYPES[t].short}</b><small>{money(TYPES[t].cost)} ₽</small></span>{tool===t?<Check size={15} className="tool-check"/>:null}</button>})}</div>
    <div className="build-footer"><button onClick={undoAction} disabled={!undos.length} aria-label="Отмена"><Undo2 size={16}/> Отмена</button><button className={tool===0?'demolish active':'demolish'} onClick={()=>choose(0)} aria-label="Снос"><Trash2 size={16}/> Снос</button></div>
    <div className="build-hint"><span className="hint-mark"/>{tool==='inspect'?'Выберите объект, чтобы узнать его состояние.':tool===0?'Коснитесь здания, чтобы снести его за 40 ₽.':'Выберите свободную клетку на карте.'}</div>
   </aside>
   <aside className={'panel stats-panel'+(mobile==='stats'?' mobile-open':'')} aria-label="Статистика">
    <div className="panel-heading"><div><span className="section-number">02 / МОНИТОРИНГ</span><h2>Город в цифрах</h2></div><button className="close-mobile" aria-label="Закрыть статистику" onClick={()=>setMobile(null)}><X size={18}/></button></div>
    <div className={'status '+(good?'ok':'warn')}><span className="status-circle">{good?<Check size={15}/>:<Zap size={15}/>}</span><div><strong>{good?'Город процветает':'Нужно внимание'}</strong><small>{good?'Инфраструктура в норме':warnings.length+' предупреждения'}</small></div></div>
    <div className="stat-bars">{[{name:'Удовлетворённость',v:metrics.happiness,c:'#55968c'},{name:'Экология',v:metrics.ecology,c:'#85aa6e'},{name:'Электроснабжение',v:metrics.demand?Math.round(metrics.served/metrics.demand*100):100,c:'#d3a55d'}].map(a=><div className="bar-item" key={a.name}><div><span>{a.name}</span><b>{a.v}%</b></div><div className="bar"><i style={{width:a.v+'%',background:a.c}}/></div></div>)}</div>
    <div className="stat-chart"><div className="small-head"><b>Динамика города</b><BarChart3 size={14}/></div><div className="graph-tabs">{([{v:'pop',l:'Жители'},{v:'budget',l:'Бюджет'},{v:'happy',l:'Счастье'}] as const).map(a=><button key={a.v} className={graph===a.v?'active':''} onClick={()=>setGraph(a.v)}>{a.l}</button>)}</div><Chart city={city} kind={graph} happiness={metrics.happiness}/><div className="chart-labels"><span>Прошлое</span><span>Сейчас</span></div></div>
    <div className="tax"><div className="small-head"><label htmlFor="tax">Налоговая ставка</label><strong>{city.tax}%</strong></div><input id="tax" type="range" min="1" max="20" step="1" value={city.tax} onChange={e=>setCity(c=>({...c,tax:Number(e.target.value)}))}/><div className="chart-labels"><span>1%</span><span>20%</span></div><div className="cashflow"><span>Доходы</span><b className="green">+{money(metrics.income)}</b><span>Расходы</span><b className="red">−{money(metrics.expense)}</b></div></div>
    <div className="notifications"><div className="small-head"><b>Уведомления</b><span className="notification-count">{warnings.length}</span></div>{good?<p className="no-alert">Все системы функционируют.</p>:warnings.map(w=><div key={w.title} className="warning"><span/><div><b>{w.title}</b><small>{w.body}</small></div></div>)}</div>
   </aside>
   <div className="map-tools" aria-label="Камера">{iconButton(Plus,'Приблизить',()=>cam('in'))}{iconButton(Minus,'Отдалить',()=>cam('out'))}{iconButton(RotateCw,'Повернуть карту',()=>cam('rotate'))}{iconButton(Maximize,'Сброс камеры',()=>cam('reset'))}</div>
   <div className="map-layers"><span>СЛОЙ</span>{([{v:'normal',l:'Карта'},{v:'power',l:'Энергия'},{v:'road',l:'Дороги'}] as const).map(a=><button key={a.v} className={mode===a.v?'active':''} onClick={()=>setMode(a.v)}>{a.l}</button>)}</div>
   <div className="coordinates"><span className="crosshair">⌖</span> {hover>=0?xy(hover).map(v=>String(v+1).padStart(2,'0')).join(' / '):'— / —'}<span>·</span>400 участков</div>
   {selected>=0&&<div className="inspect-card"><span className="inspect-color" style={{background:TYPES[inspect].color}}/><div><strong>{TYPES[inspect].name}</strong><small>{inspect===0?'Свободный участок':inspect===1?'Дорожная сеть':(metrics.road[selected]?'Дорога ✓':'Нет дороги')+' · '+(inspect===5?'Парк':metrics.powered[selected]?'Энергия ✓':'Нет энергии')}</small></div><button className="close-inline" aria-label="Закрыть осмотр" onClick={()=>setSelected(-1)}><X size={15}/></button></div>}
   {notice&&<div className={'toast '+(error?'error':'')} role="status">{error?<Zap size={16}/>:<Check size={16}/>}<span>{notice}</span><button onClick={()=>setNotice('')} aria-label="Закрыть уведомление"><X size={14}/></button></div>}
  </main>
  <footer className="footer"><div className="footer-left"><button onClick={()=>setMobile(mobile==='build'?null:'build')} aria-label="Строить" className="mobile-button"><Building2 size={17}/> {tool==='inspect'?'Строить':tool===0?'Снос':TYPES[tool].short}</button><button onClick={()=>setMobile(mobile==='stats'?null:'stats')} className="mobile-button"><BarChart3 size={17}/> Отчёт</button><button className="desktop-help" aria-label="Справка" onClick={()=>setModal('help')}><CircleHelp size={17}/> Управление</button></div><div className="clock"><div className="time-controls">{speedOptions.map(s=><button key={s} onClick={()=>setSpeed(s)} disabled={s>0&&city.hour>=1e9} aria-label={s===0?'Пауза':'Скорость '+s+'x'} className={speed===s?'active':''}>{s===0?<Pause size={15}/>:s===1?<Play size={15}/>:s+'×'}</button>)}</div><span className="clock-state">{speed?'Время ×'+speed:'Пауза'}</span></div><div className="footer-right"><button className="sun-toggle" onClick={()=>setOverride(!night)} aria-label={night?'Дневной режим':'Ночной режим'}>{night?<Moon size={17}/>:<Sun size={17}/>}<span>{night?'Ночь':'День'}</span></button><button className="mobile-help" aria-label="Справка" onClick={()=>setModal('help')}><CircleHelp size={18}/></button><span className="version">АТЛАС / 1.0</span></div></footer>
  {modal&&<dialog ref={dialog} className="modal native-dialog" aria-modal="true" aria-label={modal==='share'?'Поделиться городом':modal==='new'?'Новый город':'Справка'} onCancel={e=>{e.preventDefault();setModal(null)}} onKeyDown={e=>{if(e.key!=='Tab')return;const nodes=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),a[href],[tabindex="0"]'));if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1],active=document.activeElement;if(e.shiftKey&&(active===first||!nodes.includes(active as HTMLElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(active===last||!nodes.includes(active as HTMLElement))){e.preventDefault();first.focus()}}} onClick={e=>{if(e.target===e.currentTarget){const b=e.currentTarget.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)setModal(null)}}}><button className="modal-close" onClick={()=>setModal(null)} aria-label="Закрыть"><X size={19}/></button>
   {modal==='share'?<><div className="modal-symbol"><Share2/></div><h2>Поделитесь городом</h2><p>Друг получит независимую копию карты, бюджета и истории. Изменения не затронут ваш город.</p><label htmlFor="share-url">Ссылка на копию</label><div className="copy-line"><input ref={shareInput} id="share-url" value={shareURL} readOnly/><button onClick={copy}><Copy size={16}/> Копировать</button></div></>:modal==='new'?<><div className="modal-symbol"><Map/></div><h2>Начать заново</h2><p>Текущий город будет заменён. Сохраните его заранее, если хотите вернуться.</p><button className="modal-option" onClick={()=>reset(emptyCity())}><Plus/><span><b>Чистый участок</b><small>400 свободных клеток · 48 000 ₽</small></span></button><button className="modal-option" onClick={()=>reset(demoCity())}><Building2/><span><b>Демонстрационный город</b><small>Готовые кварталы, дороги и энергия</small></span></button></>:<><div className="modal-symbol"><CircleHelp/></div><h2>Управление</h2><p>Перетаскивайте карту для вращения, колесо — масштаб, правую кнопку — перемещение. На телефоне вращайте одним пальцем, двумя — масштаб и перемещение. Нажмите на клетку для строительства.</p><label htmlFor="coords">Координаты клетки (1–20)</label><div className="copy-line"><input id="coords" value={coord} onChange={e=>{setCoord(e.target.value);setDialogStatus(null)}}/><button onClick={()=>{const m=coord.match(/^\s*(\d+)\s*[,; ]\s*(\d+)\s*$/);if(!m||+m[1]<1||+m[1]>20||+m[2]<1||+m[2]>20){setDialogStatus({text:'Координаты должны быть от 1 до 20',error:true});return}if(pick(at(+m[1]-1,+m[2]-1)))setModal(null)}}>Выбрать</button></div><p className="keyboard-note">Клавиатура: фокус на карте, стрелки и Enter. Esc — режим осмотра.</p></>}
   {dialogStatus&&<p className={'dialog-status'+(dialogStatus.error?' error':'')} role={dialogStatus.error?'alert':'status'}>{dialogStatus.text}</p>}
  </dialog>}
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>);
