var FS=Object.defineProperty;var HS=(r,t,n)=>t in r?FS(r,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[t]=n;var c_=(r,t,n)=>HS(r,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var Ch={exports:{}},Xo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u_;function GS(){if(u_)return Xo;u_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:r,type:a,key:u,ref:o!==void 0?o:null,props:c}}return Xo.Fragment=t,Xo.jsx=n,Xo.jsxs=n,Xo}var f_;function VS(){return f_||(f_=1,Ch.exports=GS()),Ch.exports}var X=VS(),Dh={exports:{}},pe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function kS(){if(h_)return pe;h_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function v(N){return N===null||typeof N!="object"?null:(N=_&&N[_]||N["@@iterator"],typeof N=="function"?N:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,A={};function S(N,Q,_t){this.props=N,this.context=Q,this.refs=A,this.updater=_t||y}S.prototype.isReactComponent={},S.prototype.setState=function(N,Q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Q,"setState")},S.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function x(){}x.prototype=S.prototype;function P(N,Q,_t){this.props=N,this.context=Q,this.refs=A,this.updater=_t||y}var U=P.prototype=new x;U.constructor=P,E(U,S.prototype),U.isPureReactComponent=!0;var T=Array.isArray,I={H:null,A:null,T:null,S:null,V:null},H=Object.prototype.hasOwnProperty;function F(N,Q,_t,wt,Ht,at){return _t=at.ref,{$$typeof:r,type:N,key:Q,ref:_t!==void 0?_t:null,props:at}}function z(N,Q){return F(N.type,Q,void 0,void 0,void 0,N.props)}function R(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function C(N){var Q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(_t){return Q[_t]})}var O=/\/+/g;function tt(N,Q){return typeof N=="object"&&N!==null&&N.key!=null?C(""+N.key):Q.toString(36)}function ot(){}function dt(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(ot,ot):(N.status="pending",N.then(function(Q){N.status==="pending"&&(N.status="fulfilled",N.value=Q)},function(Q){N.status==="pending"&&(N.status="rejected",N.reason=Q)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function ht(N,Q,_t,wt,Ht){var at=typeof N;(at==="undefined"||at==="boolean")&&(N=null);var xt=!1;if(N===null)xt=!0;else switch(at){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(N.$$typeof){case r:case t:xt=!0;break;case g:return xt=N._init,ht(xt(N._payload),Q,_t,wt,Ht)}}if(xt)return Ht=Ht(N),xt=wt===""?"."+tt(N,0):wt,T(Ht)?(_t="",xt!=null&&(_t=xt.replace(O,"$&/")+"/"),ht(Ht,Q,_t,"",function(Zt){return Zt})):Ht!=null&&(R(Ht)&&(Ht=z(Ht,_t+(Ht.key==null||N&&N.key===Ht.key?"":(""+Ht.key).replace(O,"$&/")+"/")+xt)),Q.push(Ht)),1;xt=0;var Dt=wt===""?".":wt+":";if(T(N))for(var Xt=0;Xt<N.length;Xt++)wt=N[Xt],at=Dt+tt(wt,Xt),xt+=ht(wt,Q,_t,at,Ht);else if(Xt=v(N),typeof Xt=="function")for(N=Xt.call(N),Xt=0;!(wt=N.next()).done;)wt=wt.value,at=Dt+tt(wt,Xt++),xt+=ht(wt,Q,_t,at,Ht);else if(at==="object"){if(typeof N.then=="function")return ht(dt(N),Q,_t,wt,Ht);throw Q=String(N),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return xt}function B(N,Q,_t){if(N==null)return N;var wt=[],Ht=0;return ht(N,wt,"","",function(at){return Q.call(_t,at,Ht++)}),wt}function k(N){if(N._status===-1){var Q=N._result;Q=Q(),Q.then(function(_t){(N._status===0||N._status===-1)&&(N._status=1,N._result=_t)},function(_t){(N._status===0||N._status===-1)&&(N._status=2,N._result=_t)}),N._status===-1&&(N._status=0,N._result=Q)}if(N._status===1)return N._result.default;throw N._result}var Z=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function St(){}return pe.Children={map:B,forEach:function(N,Q,_t){B(N,function(){Q.apply(this,arguments)},_t)},count:function(N){var Q=0;return B(N,function(){Q++}),Q},toArray:function(N){return B(N,function(Q){return Q})||[]},only:function(N){if(!R(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},pe.Component=S,pe.Fragment=n,pe.Profiler=o,pe.PureComponent=P,pe.StrictMode=a,pe.Suspense=m,pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,pe.__COMPILER_RUNTIME={__proto__:null,c:function(N){return I.H.useMemoCache(N)}},pe.cache=function(N){return function(){return N.apply(null,arguments)}},pe.cloneElement=function(N,Q,_t){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var wt=E({},N.props),Ht=N.key,at=void 0;if(Q!=null)for(xt in Q.ref!==void 0&&(at=void 0),Q.key!==void 0&&(Ht=""+Q.key),Q)!H.call(Q,xt)||xt==="key"||xt==="__self"||xt==="__source"||xt==="ref"&&Q.ref===void 0||(wt[xt]=Q[xt]);var xt=arguments.length-2;if(xt===1)wt.children=_t;else if(1<xt){for(var Dt=Array(xt),Xt=0;Xt<xt;Xt++)Dt[Xt]=arguments[Xt+2];wt.children=Dt}return F(N.type,Ht,void 0,void 0,at,wt)},pe.createContext=function(N){return N={$$typeof:u,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},pe.createElement=function(N,Q,_t){var wt,Ht={},at=null;if(Q!=null)for(wt in Q.key!==void 0&&(at=""+Q.key),Q)H.call(Q,wt)&&wt!=="key"&&wt!=="__self"&&wt!=="__source"&&(Ht[wt]=Q[wt]);var xt=arguments.length-2;if(xt===1)Ht.children=_t;else if(1<xt){for(var Dt=Array(xt),Xt=0;Xt<xt;Xt++)Dt[Xt]=arguments[Xt+2];Ht.children=Dt}if(N&&N.defaultProps)for(wt in xt=N.defaultProps,xt)Ht[wt]===void 0&&(Ht[wt]=xt[wt]);return F(N,at,void 0,void 0,null,Ht)},pe.createRef=function(){return{current:null}},pe.forwardRef=function(N){return{$$typeof:h,render:N}},pe.isValidElement=R,pe.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:k}},pe.memo=function(N,Q){return{$$typeof:p,type:N,compare:Q===void 0?null:Q}},pe.startTransition=function(N){var Q=I.T,_t={};I.T=_t;try{var wt=N(),Ht=I.S;Ht!==null&&Ht(_t,wt),typeof wt=="object"&&wt!==null&&typeof wt.then=="function"&&wt.then(St,Z)}catch(at){Z(at)}finally{I.T=Q}},pe.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},pe.use=function(N){return I.H.use(N)},pe.useActionState=function(N,Q,_t){return I.H.useActionState(N,Q,_t)},pe.useCallback=function(N,Q){return I.H.useCallback(N,Q)},pe.useContext=function(N){return I.H.useContext(N)},pe.useDebugValue=function(){},pe.useDeferredValue=function(N,Q){return I.H.useDeferredValue(N,Q)},pe.useEffect=function(N,Q,_t){var wt=I.H;if(typeof _t=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return wt.useEffect(N,Q)},pe.useId=function(){return I.H.useId()},pe.useImperativeHandle=function(N,Q,_t){return I.H.useImperativeHandle(N,Q,_t)},pe.useInsertionEffect=function(N,Q){return I.H.useInsertionEffect(N,Q)},pe.useLayoutEffect=function(N,Q){return I.H.useLayoutEffect(N,Q)},pe.useMemo=function(N,Q){return I.H.useMemo(N,Q)},pe.useOptimistic=function(N,Q){return I.H.useOptimistic(N,Q)},pe.useReducer=function(N,Q,_t){return I.H.useReducer(N,Q,_t)},pe.useRef=function(N){return I.H.useRef(N)},pe.useState=function(N){return I.H.useState(N)},pe.useSyncExternalStore=function(N,Q,_t){return I.H.useSyncExternalStore(N,Q,_t)},pe.useTransition=function(){return I.H.useTransition()},pe.version="19.1.1",pe}var d_;function mp(){return d_||(d_=1,Dh.exports=kS()),Dh.exports}var Ae=mp(),Uh={exports:{}},Wo={},Lh={exports:{}},Nh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function XS(){return p_||(p_=1,(function(r){function t(B,k){var Z=B.length;B.push(k);t:for(;0<Z;){var St=Z-1>>>1,N=B[St];if(0<o(N,k))B[St]=k,B[Z]=N,Z=St;else break t}}function n(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var k=B[0],Z=B.pop();if(Z!==k){B[0]=Z;t:for(var St=0,N=B.length,Q=N>>>1;St<Q;){var _t=2*(St+1)-1,wt=B[_t],Ht=_t+1,at=B[Ht];if(0>o(wt,Z))Ht<N&&0>o(at,wt)?(B[St]=at,B[Ht]=Z,St=Ht):(B[St]=wt,B[_t]=Z,St=_t);else if(Ht<N&&0>o(at,Z))B[St]=at,B[Ht]=Z,St=Ht;else break t}}return k}function o(B,k){var Z=B.sortIndex-k.sortIndex;return Z!==0?Z:B.id-k.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();r.unstable_now=function(){return u.now()-h}}var m=[],p=[],g=1,_=null,v=3,y=!1,E=!1,A=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function T(B){for(var k=n(p);k!==null;){if(k.callback===null)a(p);else if(k.startTime<=B)a(p),k.sortIndex=k.expirationTime,t(m,k);else break;k=n(p)}}function I(B){if(A=!1,T(B),!E)if(n(m)!==null)E=!0,H||(H=!0,tt());else{var k=n(p);k!==null&&ht(I,k.startTime-B)}}var H=!1,F=-1,z=5,R=-1;function C(){return S?!0:!(r.unstable_now()-R<z)}function O(){if(S=!1,H){var B=r.unstable_now();R=B;var k=!0;try{t:{E=!1,A&&(A=!1,P(F),F=-1),y=!0;var Z=v;try{e:{for(T(B),_=n(m);_!==null&&!(_.expirationTime>B&&C());){var St=_.callback;if(typeof St=="function"){_.callback=null,v=_.priorityLevel;var N=St(_.expirationTime<=B);if(B=r.unstable_now(),typeof N=="function"){_.callback=N,T(B),k=!0;break e}_===n(m)&&a(m),T(B)}else a(m);_=n(m)}if(_!==null)k=!0;else{var Q=n(p);Q!==null&&ht(I,Q.startTime-B),k=!1}}break t}finally{_=null,v=Z,y=!1}k=void 0}}finally{k?tt():H=!1}}}var tt;if(typeof U=="function")tt=function(){U(O)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,dt=ot.port2;ot.port1.onmessage=O,tt=function(){dt.postMessage(null)}}else tt=function(){x(O,0)};function ht(B,k){F=x(function(){B(r.unstable_now())},k)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return v},r.unstable_next=function(B){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var Z=v;v=k;try{return B()}finally{v=Z}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(B,k){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=v;v=B;try{return k()}finally{v=Z}},r.unstable_scheduleCallback=function(B,k,Z){var St=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?St+Z:St):Z=St,B){case 1:var N=-1;break;case 2:N=250;break;case 5:N=1073741823;break;case 4:N=1e4;break;default:N=5e3}return N=Z+N,B={id:g++,callback:k,priorityLevel:B,startTime:Z,expirationTime:N,sortIndex:-1},Z>St?(B.sortIndex=Z,t(p,B),n(m)===null&&B===n(p)&&(A?(P(F),F=-1):A=!0,ht(I,Z-St))):(B.sortIndex=N,t(m,B),E||y||(E=!0,H||(H=!0,tt()))),B},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(B){var k=v;return function(){var Z=v;v=k;try{return B.apply(this,arguments)}finally{v=Z}}}})(Nh)),Nh}var m_;function WS(){return m_||(m_=1,Lh.exports=XS()),Lh.exports}var Oh={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function qS(){if(g_)return Nn;g_=1;var r=mp();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,p,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:_==null?null:""+_,children:m,containerInfo:p,implementation:g}}var u=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Nn.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,g)},Nn.flushSync=function(m){var p=u.T,g=a.p;try{if(u.T=null,a.p=2,m)return m()}finally{u.T=p,a.p=g,a.d.f()}},Nn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(m,p))},Nn.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},Nn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,_=h(g,p.crossOrigin),v=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?a.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:v,fetchPriority:y}):g==="script"&&a.d.X(m,{crossOrigin:_,integrity:v,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Nn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=h(p.as,p.crossOrigin);a.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(m)},Nn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,_=h(g,p.crossOrigin);a.d.L(m,g,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Nn.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=h(p.as,p.crossOrigin);a.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(m)},Nn.requestFormReset=function(m){a.d.r(m)},Nn.unstable_batchedUpdates=function(m,p){return m(p)},Nn.useFormState=function(m,p,g){return u.H.useFormState(m,p,g)},Nn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Nn.version="19.1.1",Nn}var __;function YS(){if(__)return Oh.exports;__=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Oh.exports=qS(),Oh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function jS(){if(v_)return Wo;v_=1;var r=WS(),t=mp(),n=YS();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,s=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(s=i.return),e=i.return;while(e)}return i.tag===3?s:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(c(e)!==e)throw Error(a(188))}function m(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var s=e,l=i;;){var f=s.return;if(f===null)break;var d=f.alternate;if(d===null){if(l=f.return,l!==null){s=l;continue}break}if(f.child===d.child){for(d=f.child;d;){if(d===s)return h(f),e;if(d===l)return h(f),i;d=d.sibling}throw Error(a(188))}if(s.return!==l.return)s=f,l=d;else{for(var M=!1,w=f.child;w;){if(w===s){M=!0,s=f,l=d;break}if(w===l){M=!0,l=f,s=d;break}w=w.sibling}if(!M){for(w=d.child;w;){if(w===s){M=!0,s=d,l=f;break}if(w===l){M=!0,l=d,s=f;break}w=w.sibling}if(!M)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:i}function p(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=p(e),i!==null)return i;e=e.sibling}return null}var g=Object.assign,_=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),x=Symbol.for("react.provider"),P=Symbol.for("react.consumer"),U=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),R=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),O=Symbol.iterator;function tt(e){return e===null||typeof e!="object"?null:(e=O&&e[O]||e["@@iterator"],typeof e=="function"?e:null)}var ot=Symbol.for("react.client.reference");function dt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ot?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case E:return"Fragment";case S:return"Profiler";case A:return"StrictMode";case I:return"Suspense";case H:return"SuspenseList";case R:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case y:return"Portal";case U:return(e.displayName||"Context")+".Provider";case P:return(e._context.displayName||"Context")+".Consumer";case T:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case F:return i=e.displayName||null,i!==null?i:dt(e.type)||"Memo";case z:i=e._payload,e=e._init;try{return dt(e(i))}catch{}}return null}var ht=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},St=[],N=-1;function Q(e){return{current:e}}function _t(e){0>N||(e.current=St[N],St[N]=null,N--)}function wt(e,i){N++,St[N]=e.current,e.current=i}var Ht=Q(null),at=Q(null),xt=Q(null),Dt=Q(null);function Xt(e,i){switch(wt(xt,i),wt(at,e),wt(Ht,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?Ig(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=Ig(i),e=Bg(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}_t(Ht),wt(Ht,e)}function Zt(){_t(Ht),_t(at),_t(xt)}function ie(e){e.memoizedState!==null&&wt(Dt,e);var i=Ht.current,s=Bg(i,e.type);i!==s&&(wt(at,e),wt(Ht,s))}function Te(e){at.current===e&&(_t(Ht),_t(at)),Dt.current===e&&(_t(Dt),Fo._currentValue=Z)}var re=Object.prototype.hasOwnProperty,V=r.unstable_scheduleCallback,Tt=r.unstable_cancelCallback,vt=r.unstable_shouldYield,Nt=r.unstable_requestPaint,gt=r.unstable_now,kt=r.unstable_getCurrentPriorityLevel,Ut=r.unstable_ImmediatePriority,Y=r.unstable_UserBlockingPriority,Lt=r.unstable_NormalPriority,$t=r.unstable_LowPriority,L=r.unstable_IdlePriority,b=r.log,et=r.unstable_setDisableYieldValue,ft=null,Mt=null;function pt(e){if(typeof b=="function"&&et(e),Mt&&typeof Mt.setStrictMode=="function")try{Mt.setStrictMode(ft,e)}catch{}}var qt=Math.clz32?Math.clz32:mt,Gt=Math.log,te=Math.LN2;function mt(e){return e>>>=0,e===0?32:31-(Gt(e)/te|0)|0}var rt=256,bt=4194304;function At(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pt(e,i,s){var l=e.pendingLanes;if(l===0)return 0;var f=0,d=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var w=l&134217727;return w!==0?(l=w&~d,l!==0?f=At(l):(M&=w,M!==0?f=At(M):s||(s=w&~e,s!==0&&(f=At(s))))):(w=l&~d,w!==0?f=At(w):M!==0?f=At(M):s||(s=l&~e,s!==0&&(f=At(s)))),f===0?0:i!==0&&i!==f&&(i&d)===0&&(d=f&-f,s=i&-i,d>=s||d===32&&(s&4194048)!==0)?i:f}function zt(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Qt(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function W(){var e=rt;return rt<<=1,(rt&4194048)===0&&(rt=256),e}function Ot(){var e=bt;return bt<<=1,(bt&62914560)===0&&(bt=4194304),e}function It(e){for(var i=[],s=0;31>s;s++)i.push(e);return i}function Kt(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Bt(e,i,s,l,f,d){var M=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var w=e.entanglements,G=e.expirationTimes,it=e.hiddenUpdates;for(s=M&~s;0<s;){var yt=31-qt(s),Rt=1<<yt;w[yt]=0,G[yt]=-1;var st=it[yt];if(st!==null)for(it[yt]=null,yt=0;yt<st.length;yt++){var lt=st[yt];lt!==null&&(lt.lane&=-536870913)}s&=~Rt}l!==0&&Ct(e,l,0),d!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=d&~(M&~i))}function Ct(e,i,s){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-qt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|s&4194090}function ne(e,i){var s=e.entangledLanes|=i;for(e=e.entanglements;s;){var l=31-qt(s),f=1<<l;f&i|e[l]&i&&(e[l]|=i),s&=~f}}function de(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Oe(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ce(){var e=k.p;return e!==0?e:(e=window.event,e===void 0?32:i_(e.type))}function xi(e,i){var s=k.p;try{return k.p=e,i()}finally{k.p=s}}var hn=Math.random().toString(36).slice(2),dn="__reactFiber$"+hn,$e="__reactProps$"+hn,Ci="__reactContainer$"+hn,Ps="__reactEvents$"+hn,xl="__reactListeners$"+hn,zs="__reactHandles$"+hn,Kr="__reactResources$"+hn,Di="__reactMarker$"+hn;function Is(e){delete e[dn],delete e[$e],delete e[Ps],delete e[xl],delete e[zs]}function ki(e){var i=e[dn];if(i)return i;for(var s=e.parentNode;s;){if(i=s[Ci]||s[dn]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(e=Vg(e);e!==null;){if(s=e[dn])return s;e=Vg(e)}return i}e=s,s=e.parentNode}return null}function ga(e){if(e=e[dn]||e[Ci]){var i=e.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return e}return null}function es(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function _a(e){var i=e[Kr];return i||(i=e[Kr]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function ln(e){e[Di]=!0}var yl=new Set,Sl={};function D(e,i){K(e,i),K(e+"Capture",i)}function K(e,i){for(Sl[e]=i,e=0;e<i.length;e++)yl.add(i[e])}var ct=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ut={},$={};function Ft(e){return re.call($,e)?!0:re.call(ut,e)?!1:ct.test(e)?$[e]=!0:(ut[e]=!0,!1)}function Wt(e,i,s){if(Ft(i))if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+s)}}function Jt(e,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+s)}}function Yt(e,i,s,l){if(l===null)e.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(i,s,""+l)}}var le,ue;function ae(e){if(le===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);le=i&&i[1]||"",ue=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+le+e+ue}var ge=!1;function De(e,i){if(!e||ge)return"";ge=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Rt=function(){throw Error()};if(Object.defineProperty(Rt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Rt,[])}catch(lt){var st=lt}Reflect.construct(e,[],Rt)}else{try{Rt.call()}catch(lt){st=lt}e.call(Rt.prototype)}}else{try{throw Error()}catch(lt){st=lt}(Rt=e())&&typeof Rt.catch=="function"&&Rt.catch(function(){})}}catch(lt){if(lt&&st&&typeof lt.stack=="string")return[lt.stack,st.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),M=d[0],w=d[1];if(M&&w){var G=M.split(`
`),it=w.split(`
`);for(f=l=0;l<G.length&&!G[l].includes("DetermineComponentFrameRoot");)l++;for(;f<it.length&&!it[f].includes("DetermineComponentFrameRoot");)f++;if(l===G.length||f===it.length)for(l=G.length-1,f=it.length-1;1<=l&&0<=f&&G[l]!==it[f];)f--;for(;1<=l&&0<=f;l--,f--)if(G[l]!==it[f]){if(l!==1||f!==1)do if(l--,f--,0>f||G[l]!==it[f]){var yt=`
`+G[l].replace(" at new "," at ");return e.displayName&&yt.includes("<anonymous>")&&(yt=yt.replace("<anonymous>",e.displayName)),yt}while(1<=l&&0<=f);break}}}finally{ge=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?ae(s):""}function Ze(e){switch(e.tag){case 26:case 27:case 5:return ae(e.type);case 16:return ae("Lazy");case 13:return ae("Suspense");case 19:return ae("SuspenseList");case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return ae("Activity");default:return""}}function Ie(e){try{var i="";do i+=Ze(e),e=e.return;while(e);return i}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}function _e(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function oe(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function je(e){var i=oe(e)?"checked":"value",s=Object.getOwnPropertyDescriptor(e.constructor.prototype,i),l=""+e[i];if(!e.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var f=s.get,d=s.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){l=""+M,d.call(this,M)}}),Object.defineProperty(e,i,{enumerable:s.enumerable}),{getValue:function(){return l},setValue:function(M){l=""+M},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function Me(e){e._valueTracker||(e._valueTracker=je(e))}function Dn(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return e&&(l=oe(e)?e.checked?"true":"false":e.value),e=l,e!==s?(i.setValue(e),!0):!1}function yi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var zn=/[\n"\\]/g;function xn(e){return e.replace(zn,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Xe(e,i,s,l,f,d,M,w){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),i!=null?M==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+_e(i)):e.value!==""+_e(i)&&(e.value=""+_e(i)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),i!=null?Un(e,M,_e(i)):s!=null?Un(e,M,_e(s)):l!=null&&e.removeAttribute("value"),f==null&&d!=null&&(e.defaultChecked=!!d),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+_e(w):e.removeAttribute("name")}function In(e,i,s,l,f,d,M,w){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),i!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||i!=null))return;s=s!=null?""+_e(s):"",i=i!=null?""+_e(i):s,w||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=w?e.checked:!!l,e.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M)}function Un(e,i,s){i==="number"&&yi(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function tn(e,i,s,l){if(e=e.options,i){i={};for(var f=0;f<s.length;f++)i["$"+s[f]]=!0;for(s=0;s<e.length;s++)f=i.hasOwnProperty("$"+e[s].value),e[s].selected!==f&&(e[s].selected=f),f&&l&&(e[s].defaultSelected=!0)}else{for(s=""+_e(s),i=null,f=0;f<e.length;f++){if(e[f].value===s){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function Tn(e,i,s){if(i!=null&&(i=""+_e(i),i!==e.value&&(e.value=i),s==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=s!=null?""+_e(s):""}function Bs(e,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(ht(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=_e(i),e.defaultValue=s,l=e.textContent,l===s&&l!==""&&l!==null&&(e.value=l)}function Gn(e,i){if(i){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=i;return}}e.textContent=i}var zx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ip(e,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,s):typeof s!="number"||s===0||zx.has(i)?i==="float"?e.cssFloat=s:e[i]=(""+s).trim():e[i]=s+"px"}function Bp(e,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var f in i)l=i[f],i.hasOwnProperty(f)&&s[f]!==l&&Ip(e,f,l)}else for(var d in i)i.hasOwnProperty(d)&&Ip(e,d,i[d])}function Ru(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ix=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Bx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ml(e){return Bx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var wu=null;function Cu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fs=null,Hs=null;function Fp(e){var i=ga(e);if(i&&(e=i.stateNode)){var s=e[$e]||null;t:switch(e=i.stateNode,i.type){case"input":if(Xe(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+xn(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==e&&l.form===e.form){var f=l[$e]||null;if(!f)throw Error(a(90));Xe(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===e.form&&Dn(l)}break t;case"textarea":Tn(e,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&tn(e,!!s.multiple,i,!1)}}}var Du=!1;function Hp(e,i,s){if(Du)return e(i,s);Du=!0;try{var l=e(i);return l}finally{if(Du=!1,(Fs!==null||Hs!==null)&&(oc(),Fs&&(i=Fs,e=Hs,Hs=Fs=null,Fp(i),e)))for(i=0;i<e.length;i++)Fp(e[i])}}function Qr(e,i){var s=e.stateNode;if(s===null)return null;var l=s[$e]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var Xi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uu=!1;if(Xi)try{var Jr={};Object.defineProperty(Jr,"passive",{get:function(){Uu=!0}}),window.addEventListener("test",Jr,Jr),window.removeEventListener("test",Jr,Jr)}catch{Uu=!1}var va=null,Lu=null,El=null;function Gp(){if(El)return El;var e,i=Lu,s=i.length,l,f="value"in va?va.value:va.textContent,d=f.length;for(e=0;e<s&&i[e]===f[e];e++);var M=s-e;for(l=1;l<=M&&i[s-l]===f[d-l];l++);return El=f.slice(e,1<l?1-l:void 0)}function bl(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Tl(){return!0}function Vp(){return!1}function Vn(e){function i(s,l,f,d,M){this._reactName=s,this._targetInst=f,this.type=l,this.nativeEvent=d,this.target=M,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(s=e[w],this[w]=s?s(d):d[w]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Tl:Vp,this.isPropagationStopped=Vp,this}return g(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),i}var ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Al=Vn(ns),$r=g({},ns,{view:0,detail:0}),Fx=Vn($r),Nu,Ou,to,Rl=g({},$r,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==to&&(to&&e.type==="mousemove"?(Nu=e.screenX-to.screenX,Ou=e.screenY-to.screenY):Ou=Nu=0,to=e),Nu)},movementY:function(e){return"movementY"in e?e.movementY:Ou}}),kp=Vn(Rl),Hx=g({},Rl,{dataTransfer:0}),Gx=Vn(Hx),Vx=g({},$r,{relatedTarget:0}),Pu=Vn(Vx),kx=g({},ns,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=Vn(kx),Wx=g({},ns,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),qx=Vn(Wx),Yx=g({},ns,{data:0}),Xp=Vn(Yx),jx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qx(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=Kx[e])?!!i[e]:!1}function zu(){return Qx}var Jx=g({},$r,{key:function(e){if(e.key){var i=jx[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=bl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Zx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zu,charCode:function(e){return e.type==="keypress"?bl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?bl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$x=Vn(Jx),ty=g({},Rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wp=Vn(ty),ey=g({},$r,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zu}),ny=Vn(ey),iy=g({},ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),ay=Vn(iy),sy=g({},Rl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ry=Vn(sy),oy=g({},ns,{newState:0,oldState:0}),ly=Vn(oy),cy=[9,13,27,32],Iu=Xi&&"CompositionEvent"in window,eo=null;Xi&&"documentMode"in document&&(eo=document.documentMode);var uy=Xi&&"TextEvent"in window&&!eo,qp=Xi&&(!Iu||eo&&8<eo&&11>=eo),Yp=" ",jp=!1;function Zp(e,i){switch(e){case"keyup":return cy.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Gs=!1;function fy(e,i){switch(e){case"compositionend":return Kp(i);case"keypress":return i.which!==32?null:(jp=!0,Yp);case"textInput":return e=i.data,e===Yp&&jp?null:e;default:return null}}function hy(e,i){if(Gs)return e==="compositionend"||!Iu&&Zp(e,i)?(e=Gp(),El=Lu=va=null,Gs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return qp&&i.locale!=="ko"?null:i.data;default:return null}}var dy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!dy[e.type]:i==="textarea"}function Jp(e,i,s,l){Fs?Hs?Hs.push(l):Hs=[l]:Fs=l,i=dc(i,"onChange"),0<i.length&&(s=new Al("onChange","change",null,s,l),e.push({event:s,listeners:i}))}var no=null,io=null;function py(e){Lg(e,0)}function wl(e){var i=es(e);if(Dn(i))return e}function $p(e,i){if(e==="change")return i}var tm=!1;if(Xi){var Bu;if(Xi){var Fu="oninput"in document;if(!Fu){var em=document.createElement("div");em.setAttribute("oninput","return;"),Fu=typeof em.oninput=="function"}Bu=Fu}else Bu=!1;tm=Bu&&(!document.documentMode||9<document.documentMode)}function nm(){no&&(no.detachEvent("onpropertychange",im),io=no=null)}function im(e){if(e.propertyName==="value"&&wl(io)){var i=[];Jp(i,io,e,Cu(e)),Hp(py,i)}}function my(e,i,s){e==="focusin"?(nm(),no=i,io=s,no.attachEvent("onpropertychange",im)):e==="focusout"&&nm()}function gy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wl(io)}function _y(e,i){if(e==="click")return wl(i)}function vy(e,i){if(e==="input"||e==="change")return wl(i)}function xy(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Zn=typeof Object.is=="function"?Object.is:xy;function ao(e,i){if(Zn(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var s=Object.keys(e),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var f=s[l];if(!re.call(i,f)||!Zn(e[f],i[f]))return!1}return!0}function am(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function sm(e,i){var s=am(e);e=0;for(var l;s;){if(s.nodeType===3){if(l=e+s.textContent.length,e<=i&&l>=i)return{node:s,offset:i-e};e=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=am(s)}}function rm(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?rm(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function om(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=yi(e.document);i instanceof e.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)e=i.contentWindow;else break;i=yi(e.document)}return i}function Hu(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var yy=Xi&&"documentMode"in document&&11>=document.documentMode,Vs=null,Gu=null,so=null,Vu=!1;function lm(e,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Vu||Vs==null||Vs!==yi(l)||(l=Vs,"selectionStart"in l&&Hu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),so&&ao(so,l)||(so=l,l=dc(Gu,"onSelect"),0<l.length&&(i=new Al("onSelect","select",null,i,s),e.push({event:i,listeners:l}),i.target=Vs)))}function is(e,i){var s={};return s[e.toLowerCase()]=i.toLowerCase(),s["Webkit"+e]="webkit"+i,s["Moz"+e]="moz"+i,s}var ks={animationend:is("Animation","AnimationEnd"),animationiteration:is("Animation","AnimationIteration"),animationstart:is("Animation","AnimationStart"),transitionrun:is("Transition","TransitionRun"),transitionstart:is("Transition","TransitionStart"),transitioncancel:is("Transition","TransitionCancel"),transitionend:is("Transition","TransitionEnd")},ku={},cm={};Xi&&(cm=document.createElement("div").style,"AnimationEvent"in window||(delete ks.animationend.animation,delete ks.animationiteration.animation,delete ks.animationstart.animation),"TransitionEvent"in window||delete ks.transitionend.transition);function as(e){if(ku[e])return ku[e];if(!ks[e])return e;var i=ks[e],s;for(s in i)if(i.hasOwnProperty(s)&&s in cm)return ku[e]=i[s];return e}var um=as("animationend"),fm=as("animationiteration"),hm=as("animationstart"),Sy=as("transitionrun"),My=as("transitionstart"),Ey=as("transitioncancel"),dm=as("transitionend"),pm=new Map,Xu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xu.push("scrollEnd");function Si(e,i){pm.set(e,i),D(i,[e])}var mm=new WeakMap;function oi(e,i){if(typeof e=="object"&&e!==null){var s=mm.get(e);return s!==void 0?s:(i={value:e,source:i,stack:Ie(i)},mm.set(e,i),i)}return{value:e,source:i,stack:Ie(i)}}var li=[],Xs=0,Wu=0;function Cl(){for(var e=Xs,i=Wu=Xs=0;i<e;){var s=li[i];li[i++]=null;var l=li[i];li[i++]=null;var f=li[i];li[i++]=null;var d=li[i];if(li[i++]=null,l!==null&&f!==null){var M=l.pending;M===null?f.next=f:(f.next=M.next,M.next=f),l.pending=f}d!==0&&gm(s,f,d)}}function Dl(e,i,s,l){li[Xs++]=e,li[Xs++]=i,li[Xs++]=s,li[Xs++]=l,Wu|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function qu(e,i,s,l){return Dl(e,i,s,l),Ul(e)}function Ws(e,i){return Dl(e,null,null,i),Ul(e)}function gm(e,i,s){e.lanes|=s;var l=e.alternate;l!==null&&(l.lanes|=s);for(var f=!1,d=e.return;d!==null;)d.childLanes|=s,l=d.alternate,l!==null&&(l.childLanes|=s),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(f=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,f&&i!==null&&(f=31-qt(s),e=d.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=s|536870912),d):null}function Ul(e){if(50<Uo)throw Uo=0,$f=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var qs={};function by(e,i,s,l){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(e,i,s,l){return new by(e,i,s,l)}function Yu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wi(e,i){var s=e.alternate;return s===null?(s=Kn(e.tag,i,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=i,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,i=e.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function _m(e,i){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,i=s.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Ll(e,i,s,l,f,d){var M=0;if(l=e,typeof e=="function")Yu(e)&&(M=1);else if(typeof e=="string")M=AS(e,s,Ht.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case R:return e=Kn(31,s,i,f),e.elementType=R,e.lanes=d,e;case E:return ss(s.children,f,d,i);case A:M=8,f|=24;break;case S:return e=Kn(12,s,i,f|2),e.elementType=S,e.lanes=d,e;case I:return e=Kn(13,s,i,f),e.elementType=I,e.lanes=d,e;case H:return e=Kn(19,s,i,f),e.elementType=H,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case x:case U:M=10;break t;case P:M=9;break t;case T:M=11;break t;case F:M=14;break t;case z:M=16,l=null;break t}M=29,s=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=Kn(M,s,i,f),i.elementType=e,i.type=l,i.lanes=d,i}function ss(e,i,s,l){return e=Kn(7,e,l,i),e.lanes=s,e}function ju(e,i,s){return e=Kn(6,e,null,i),e.lanes=s,e}function Zu(e,i,s){return i=Kn(4,e.children!==null?e.children:[],e.key,i),i.lanes=s,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var Ys=[],js=0,Nl=null,Ol=0,ci=[],ui=0,rs=null,qi=1,Yi="";function os(e,i){Ys[js++]=Ol,Ys[js++]=Nl,Nl=e,Ol=i}function vm(e,i,s){ci[ui++]=qi,ci[ui++]=Yi,ci[ui++]=rs,rs=e;var l=qi;e=Yi;var f=32-qt(l)-1;l&=~(1<<f),s+=1;var d=32-qt(i)+f;if(30<d){var M=f-f%5;d=(l&(1<<M)-1).toString(32),l>>=M,f-=M,qi=1<<32-qt(i)+f|s<<f|l,Yi=d+e}else qi=1<<d|s<<f|l,Yi=e}function Ku(e){e.return!==null&&(os(e,1),vm(e,1,0))}function Qu(e){for(;e===Nl;)Nl=Ys[--js],Ys[js]=null,Ol=Ys[--js],Ys[js]=null;for(;e===rs;)rs=ci[--ui],ci[ui]=null,Yi=ci[--ui],ci[ui]=null,qi=ci[--ui],ci[ui]=null}var Bn=null,en=null,Ne=!1,ls=null,Ui=!1,Ju=Error(a(519));function cs(e){var i=Error(a(418,""));throw lo(oi(i,e)),Ju}function xm(e){var i=e.stateNode,s=e.type,l=e.memoizedProps;switch(i[dn]=e,i[$e]=l,s){case"dialog":be("cancel",i),be("close",i);break;case"iframe":case"object":case"embed":be("load",i);break;case"video":case"audio":for(s=0;s<No.length;s++)be(No[s],i);break;case"source":be("error",i);break;case"img":case"image":case"link":be("error",i),be("load",i);break;case"details":be("toggle",i);break;case"input":be("invalid",i),In(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),Me(i);break;case"select":be("invalid",i);break;case"textarea":be("invalid",i),Bs(i,l.value,l.defaultValue,l.children),Me(i)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||zg(i.textContent,s)?(l.popover!=null&&(be("beforetoggle",i),be("toggle",i)),l.onScroll!=null&&be("scroll",i),l.onScrollEnd!=null&&be("scrollend",i),l.onClick!=null&&(i.onclick=pc),i=!0):i=!1,i||cs(e)}function ym(e){for(Bn=e.return;Bn;)switch(Bn.tag){case 5:case 13:Ui=!1;return;case 27:case 3:Ui=!0;return;default:Bn=Bn.return}}function ro(e){if(e!==Bn)return!1;if(!Ne)return ym(e),Ne=!0,!1;var i=e.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||mh(e.type,e.memoizedProps)),s=!s),s&&en&&cs(e),ym(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));t:{for(e=e.nextSibling,i=0;e;){if(e.nodeType===8)if(s=e.data,s==="/$"){if(i===0){en=Ei(e.nextSibling);break t}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++;e=e.nextSibling}en=null}}else i===27?(i=en,Oa(e.type)?(e=xh,xh=null,en=e):en=i):en=Bn?Ei(e.stateNode.nextSibling):null;return!0}function oo(){en=Bn=null,Ne=!1}function Sm(){var e=ls;return e!==null&&(Wn===null?Wn=e:Wn.push.apply(Wn,e),ls=null),e}function lo(e){ls===null?ls=[e]:ls.push(e)}var $u=Q(null),us=null,ji=null;function xa(e,i,s){wt($u,i._currentValue),i._currentValue=s}function Zi(e){e._currentValue=$u.current,_t($u)}function tf(e,i,s){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===s)break;e=e.return}}function ef(e,i,s,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var d=f.dependencies;if(d!==null){var M=f.child;d=d.firstContext;t:for(;d!==null;){var w=d;d=f;for(var G=0;G<i.length;G++)if(w.context===i[G]){d.lanes|=s,w=d.alternate,w!==null&&(w.lanes|=s),tf(d.return,s,e),l||(M=null);break t}d=w.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(a(341));M.lanes|=s,d=M.alternate,d!==null&&(d.lanes|=s),tf(M,s,e),M=null}else M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===e){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function co(e,i,s,l){e=null;for(var f=i,d=!1;f!==null;){if(!d){if((f.flags&524288)!==0)d=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var w=f.type;Zn(f.pendingProps.value,M.value)||(e!==null?e.push(w):e=[w])}}else if(f===Dt.current){if(M=f.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Fo):e=[Fo])}f=f.return}e!==null&&ef(i,e,s,l),i.flags|=262144}function Pl(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function fs(e){us=e,ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ln(e){return Mm(us,e)}function zl(e,i){return us===null&&fs(e),Mm(e,i)}function Mm(e,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},ji===null){if(e===null)throw Error(a(308));ji=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else ji=ji.next=i;return s}var Ty=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(s,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(s){return s()})}},Ay=r.unstable_scheduleCallback,Ry=r.unstable_NormalPriority,pn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nf(){return{controller:new Ty,data:new Map,refCount:0}}function uo(e){e.refCount--,e.refCount===0&&Ay(Ry,function(){e.controller.abort()})}var fo=null,af=0,Zs=0,Ks=null;function wy(e,i){if(fo===null){var s=fo=[];af=0,Zs=rh(),Ks={status:"pending",value:void 0,then:function(l){s.push(l)}}}return af++,i.then(Em,Em),i}function Em(){if(--af===0&&fo!==null){Ks!==null&&(Ks.status="fulfilled");var e=fo;fo=null,Zs=0,Ks=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function Cy(e,i){var s=[],l={status:"pending",value:null,reason:null,then:function(f){s.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<s.length;f++)(0,s[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<s.length;f++)(0,s[f])(void 0)}),l}var bm=B.S;B.S=function(e,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&wy(e,i),bm!==null&&bm(e,i)};var hs=Q(null);function sf(){var e=hs.current;return e!==null?e:Ye.pooledCache}function Il(e,i){i===null?wt(hs,hs.current):wt(hs,i.pool)}function Tm(){var e=sf();return e===null?null:{parent:pn._currentValue,pool:e}}var ho=Error(a(460)),Am=Error(a(474)),Bl=Error(a(542)),rf={then:function(){}};function Rm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Fl(){}function wm(e,i,s){switch(s=e[s],s===void 0?e.push(i):s!==i&&(i.then(Fl,Fl),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Dm(e),e;default:if(typeof i.status=="string")i.then(Fl,Fl);else{if(e=Ye,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Dm(e),e}throw po=i,ho}}var po=null;function Cm(){if(po===null)throw Error(a(459));var e=po;return po=null,e}function Dm(e){if(e===ho||e===Bl)throw Error(a(483))}var ya=!1;function of(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lf(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ma(e,i,s){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Pe&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Ul(e),gm(e,null,s),i}return Dl(e,l,i,s),Ul(e)}function mo(e,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,ne(e,s)}}function cf(e,i){var s=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var f=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var M={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?f=d=M:d=d.next=M,s=s.next}while(s!==null);d===null?f=d=i:d=d.next=i}else f=d=i;s={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=i:e.next=i,s.lastBaseUpdate=i}var uf=!1;function go(){if(uf){var e=Ks;if(e!==null)throw e}}function _o(e,i,s,l){uf=!1;var f=e.updateQueue;ya=!1;var d=f.firstBaseUpdate,M=f.lastBaseUpdate,w=f.shared.pending;if(w!==null){f.shared.pending=null;var G=w,it=G.next;G.next=null,M===null?d=it:M.next=it,M=G;var yt=e.alternate;yt!==null&&(yt=yt.updateQueue,w=yt.lastBaseUpdate,w!==M&&(w===null?yt.firstBaseUpdate=it:w.next=it,yt.lastBaseUpdate=G))}if(d!==null){var Rt=f.baseState;M=0,yt=it=G=null,w=d;do{var st=w.lane&-536870913,lt=st!==w.lane;if(lt?(we&st)===st:(l&st)===st){st!==0&&st===Zs&&(uf=!0),yt!==null&&(yt=yt.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var he=e,ce=w;st=i;var He=s;switch(ce.tag){case 1:if(he=ce.payload,typeof he=="function"){Rt=he.call(He,Rt,st);break t}Rt=he;break t;case 3:he.flags=he.flags&-65537|128;case 0:if(he=ce.payload,st=typeof he=="function"?he.call(He,Rt,st):he,st==null)break t;Rt=g({},Rt,st);break t;case 2:ya=!0}}st=w.callback,st!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=f.callbacks,lt===null?f.callbacks=[st]:lt.push(st))}else lt={lane:st,tag:w.tag,payload:w.payload,callback:w.callback,next:null},yt===null?(it=yt=lt,G=Rt):yt=yt.next=lt,M|=st;if(w=w.next,w===null){if(w=f.shared.pending,w===null)break;lt=w,w=lt.next,lt.next=null,f.lastBaseUpdate=lt,f.shared.pending=null}}while(!0);yt===null&&(G=Rt),f.baseState=G,f.firstBaseUpdate=it,f.lastBaseUpdate=yt,d===null&&(f.shared.lanes=0),Da|=M,e.lanes=M,e.memoizedState=Rt}}function Um(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function Lm(e,i){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)Um(s[e],i)}var Qs=Q(null),Hl=Q(0);function Nm(e,i){e=na,wt(Hl,e),wt(Qs,i),na=e|i.baseLanes}function ff(){wt(Hl,na),wt(Qs,Qs.current)}function hf(){na=Hl.current,_t(Qs),_t(Hl)}var Ea=0,xe=null,Be=null,cn=null,Gl=!1,Js=!1,ds=!1,Vl=0,vo=0,$s=null,Dy=0;function sn(){throw Error(a(321))}function df(e,i){if(i===null)return!1;for(var s=0;s<i.length&&s<e.length;s++)if(!Zn(e[s],i[s]))return!1;return!0}function pf(e,i,s,l,f,d){return Ea=d,xe=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=e===null||e.memoizedState===null?g0:_0,ds=!1,d=s(l,f),ds=!1,Js&&(d=Pm(i,s,l,f)),Om(e),d}function Om(e){B.H=jl;var i=Be!==null&&Be.next!==null;if(Ea=0,cn=Be=xe=null,Gl=!1,vo=0,$s=null,i)throw Error(a(300));e===null||yn||(e=e.dependencies,e!==null&&Pl(e)&&(yn=!0))}function Pm(e,i,s,l){xe=e;var f=0;do{if(Js&&($s=null),vo=0,Js=!1,25<=f)throw Error(a(301));if(f+=1,cn=Be=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}B.H=Iy,d=i(s,l)}while(Js);return d}function Uy(){var e=B.H,i=e.useState()[0];return i=typeof i.then=="function"?xo(i):i,e=e.useState()[0],(Be!==null?Be.memoizedState:null)!==e&&(xe.flags|=1024),i}function mf(){var e=Vl!==0;return Vl=0,e}function gf(e,i,s){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~s}function _f(e){if(Gl){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}Gl=!1}Ea=0,cn=Be=xe=null,Js=!1,vo=Vl=0,$s=null}function kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?xe.memoizedState=cn=e:cn=cn.next=e,cn}function un(){if(Be===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Be.next;var i=cn===null?xe.memoizedState:cn.next;if(i!==null)cn=i,Be=e;else{if(e===null)throw xe.alternate===null?Error(a(467)):Error(a(310));Be=e,e={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},cn===null?xe.memoizedState=cn=e:cn=cn.next=e}return cn}function vf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xo(e){var i=vo;return vo+=1,$s===null&&($s=[]),e=wm($s,e,i),i=xe,(cn===null?i.memoizedState:cn.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?g0:_0),e}function kl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return xo(e);if(e.$$typeof===U)return Ln(e)}throw Error(a(438,String(e)))}function xf(e){var i=null,s=xe.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=xe.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=vf(),xe.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(e),l=0;l<e;l++)s[l]=C;return i.index++,s}function Ki(e,i){return typeof i=="function"?i(e):i}function Xl(e){var i=un();return yf(i,Be,e)}function yf(e,i,s){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var f=e.baseQueue,d=l.pending;if(d!==null){if(f!==null){var M=f.next;f.next=d.next,d.next=M}i.baseQueue=f=d,l.pending=null}if(d=e.baseState,f===null)e.memoizedState=d;else{i=f.next;var w=M=null,G=null,it=i,yt=!1;do{var Rt=it.lane&-536870913;if(Rt!==it.lane?(we&Rt)===Rt:(Ea&Rt)===Rt){var st=it.revertLane;if(st===0)G!==null&&(G=G.next={lane:0,revertLane:0,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),Rt===Zs&&(yt=!0);else if((Ea&st)===st){it=it.next,st===Zs&&(yt=!0);continue}else Rt={lane:0,revertLane:it.revertLane,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},G===null?(w=G=Rt,M=d):G=G.next=Rt,xe.lanes|=st,Da|=st;Rt=it.action,ds&&s(d,Rt),d=it.hasEagerState?it.eagerState:s(d,Rt)}else st={lane:Rt,revertLane:it.revertLane,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},G===null?(w=G=st,M=d):G=G.next=st,xe.lanes|=Rt,Da|=Rt;it=it.next}while(it!==null&&it!==i);if(G===null?M=d:G.next=w,!Zn(d,e.memoizedState)&&(yn=!0,yt&&(s=Ks,s!==null)))throw s;e.memoizedState=d,e.baseState=M,e.baseQueue=G,l.lastRenderedState=d}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Sf(e){var i=un(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var l=s.dispatch,f=s.pending,d=i.memoizedState;if(f!==null){s.pending=null;var M=f=f.next;do d=e(d,M.action),M=M.next;while(M!==f);Zn(d,i.memoizedState)||(yn=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),s.lastRenderedState=d}return[d,l]}function zm(e,i,s){var l=xe,f=un(),d=Ne;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=i();var M=!Zn((Be||f).memoizedState,s);M&&(f.memoizedState=s,yn=!0),f=f.queue;var w=Fm.bind(null,l,f,e);if(yo(2048,8,w,[e]),f.getSnapshot!==i||M||cn!==null&&cn.memoizedState.tag&1){if(l.flags|=2048,tr(9,Wl(),Bm.bind(null,l,f,s,i),null),Ye===null)throw Error(a(349));d||(Ea&124)!==0||Im(l,i,s)}return s}function Im(e,i,s){e.flags|=16384,e={getSnapshot:i,value:s},i=xe.updateQueue,i===null?(i=vf(),xe.updateQueue=i,i.stores=[e]):(s=i.stores,s===null?i.stores=[e]:s.push(e))}function Bm(e,i,s,l){i.value=s,i.getSnapshot=l,Hm(i)&&Gm(e)}function Fm(e,i,s){return s(function(){Hm(i)&&Gm(e)})}function Hm(e){var i=e.getSnapshot;e=e.value;try{var s=i();return!Zn(e,s)}catch{return!0}}function Gm(e){var i=Ws(e,2);i!==null&&ei(i,e,2)}function Mf(e){var i=kn();if(typeof e=="function"){var s=e;if(e=s(),ds){pt(!0);try{s()}finally{pt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:e},i}function Vm(e,i,s,l){return e.baseState=s,yf(e,Be,typeof l=="function"?l:Ki)}function Ly(e,i,s,l,f){if(Yl(e))throw Error(a(485));if(e=i.action,e!==null){var d={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){d.listeners.push(M)}};B.T!==null?s(!0):d.isTransition=!1,l(d),s=i.pending,s===null?(d.next=i.pending=d,km(i,d)):(d.next=s.next,i.pending=s.next=d)}}function km(e,i){var s=i.action,l=i.payload,f=e.state;if(i.isTransition){var d=B.T,M={};B.T=M;try{var w=s(f,l),G=B.S;G!==null&&G(M,w),Xm(e,i,w)}catch(it){Ef(e,i,it)}finally{B.T=d}}else try{d=s(f,l),Xm(e,i,d)}catch(it){Ef(e,i,it)}}function Xm(e,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){Wm(e,i,l)},function(l){return Ef(e,i,l)}):Wm(e,i,s)}function Wm(e,i,s){i.status="fulfilled",i.value=s,qm(i),e.state=s,i=e.pending,i!==null&&(s=i.next,s===i?e.pending=null:(s=s.next,i.next=s,km(e,s)))}function Ef(e,i,s){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,qm(i),i=i.next;while(i!==l)}e.action=null}function qm(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function Ym(e,i){return i}function jm(e,i){if(Ne){var s=Ye.formState;if(s!==null){t:{var l=xe;if(Ne){if(en){e:{for(var f=en,d=Ui;f.nodeType!==8;){if(!d){f=null;break e}if(f=Ei(f.nextSibling),f===null){f=null;break e}}d=f.data,f=d==="F!"||d==="F"?f:null}if(f){en=Ei(f.nextSibling),l=f.data==="F!";break t}}cs(l)}l=!1}l&&(i=s[0])}}return s=kn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ym,lastRenderedState:i},s.queue=l,s=d0.bind(null,xe,l),l.dispatch=s,l=Mf(!1),d=wf.bind(null,xe,!1,l.queue),l=kn(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,s=Ly.bind(null,xe,f,d,s),f.dispatch=s,l.memoizedState=e,[i,s,!1]}function Zm(e){var i=un();return Km(i,Be,e)}function Km(e,i,s){if(i=yf(e,i,Ym)[0],e=Xl(Ki)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=xo(i)}catch(M){throw M===ho?Bl:M}else l=i;i=un();var f=i.queue,d=f.dispatch;return s!==i.memoizedState&&(xe.flags|=2048,tr(9,Wl(),Ny.bind(null,f,s),null)),[l,d,e]}function Ny(e,i){e.action=i}function Qm(e){var i=un(),s=Be;if(s!==null)return Km(i,s,e);un(),i=i.memoizedState,s=un();var l=s.queue.dispatch;return s.memoizedState=e,[i,l,!1]}function tr(e,i,s,l){return e={tag:e,create:s,deps:l,inst:i,next:null},i=xe.updateQueue,i===null&&(i=vf(),xe.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=e.next=e:(l=s.next,s.next=e,e.next=l,i.lastEffect=e),e}function Wl(){return{destroy:void 0,resource:void 0}}function Jm(){return un().memoizedState}function ql(e,i,s,l){var f=kn();l=l===void 0?null:l,xe.flags|=e,f.memoizedState=tr(1|i,Wl(),s,l)}function yo(e,i,s,l){var f=un();l=l===void 0?null:l;var d=f.memoizedState.inst;Be!==null&&l!==null&&df(l,Be.memoizedState.deps)?f.memoizedState=tr(i,d,s,l):(xe.flags|=e,f.memoizedState=tr(1|i,d,s,l))}function $m(e,i){ql(8390656,8,e,i)}function t0(e,i){yo(2048,8,e,i)}function e0(e,i){return yo(4,2,e,i)}function n0(e,i){return yo(4,4,e,i)}function i0(e,i){if(typeof i=="function"){e=e();var s=i(e);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function a0(e,i,s){s=s!=null?s.concat([e]):null,yo(4,4,i0.bind(null,i,e),s)}function bf(){}function s0(e,i){var s=un();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&df(i,l[1])?l[0]:(s.memoizedState=[e,i],e)}function r0(e,i){var s=un();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&df(i,l[1]))return l[0];if(l=e(),ds){pt(!0);try{e()}finally{pt(!1)}}return s.memoizedState=[l,i],l}function Tf(e,i,s){return s===void 0||(Ea&1073741824)!==0?e.memoizedState=i:(e.memoizedState=s,e=cg(),xe.lanes|=e,Da|=e,s)}function o0(e,i,s,l){return Zn(s,i)?s:Qs.current!==null?(e=Tf(e,s,l),Zn(e,i)||(yn=!0),e):(Ea&42)===0?(yn=!0,e.memoizedState=s):(e=cg(),xe.lanes|=e,Da|=e,i)}function l0(e,i,s,l,f){var d=k.p;k.p=d!==0&&8>d?d:8;var M=B.T,w={};B.T=w,wf(e,!1,i,s);try{var G=f(),it=B.S;if(it!==null&&it(w,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var yt=Cy(G,l);So(e,i,yt,ti(e))}else So(e,i,l,ti(e))}catch(Rt){So(e,i,{then:function(){},status:"rejected",reason:Rt},ti())}finally{k.p=d,B.T=M}}function Oy(){}function Af(e,i,s,l){if(e.tag!==5)throw Error(a(476));var f=c0(e).queue;l0(e,f,i,Z,s===null?Oy:function(){return u0(e),s(l)})}function c0(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:Z},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:s},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function u0(e){var i=c0(e).next.queue;So(e,i,{},ti())}function Rf(){return Ln(Fo)}function f0(){return un().memoizedState}function h0(){return un().memoizedState}function Py(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var s=ti();e=Sa(s);var l=Ma(i,e,s);l!==null&&(ei(l,i,s),mo(l,i,s)),i={cache:nf()},e.payload=i;return}i=i.return}}function zy(e,i,s){var l=ti();s={lane:l,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null},Yl(e)?p0(i,s):(s=qu(e,i,s,l),s!==null&&(ei(s,e,l),m0(s,i,l)))}function d0(e,i,s){var l=ti();So(e,i,s,l)}function So(e,i,s,l){var f={lane:l,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null};if(Yl(e))p0(i,f);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var M=i.lastRenderedState,w=d(M,s);if(f.hasEagerState=!0,f.eagerState=w,Zn(w,M))return Dl(e,i,f,0),Ye===null&&Cl(),!1}catch{}finally{}if(s=qu(e,i,f,l),s!==null)return ei(s,e,l),m0(s,i,l),!0}return!1}function wf(e,i,s,l){if(l={lane:2,revertLane:rh(),action:l,hasEagerState:!1,eagerState:null,next:null},Yl(e)){if(i)throw Error(a(479))}else i=qu(e,s,l,2),i!==null&&ei(i,e,2)}function Yl(e){var i=e.alternate;return e===xe||i!==null&&i===xe}function p0(e,i){Js=Gl=!0;var s=e.pending;s===null?i.next=i:(i.next=s.next,s.next=i),e.pending=i}function m0(e,i,s){if((s&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,ne(e,s)}}var jl={readContext:Ln,use:kl,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn},g0={readContext:Ln,use:kl,useCallback:function(e,i){return kn().memoizedState=[e,i===void 0?null:i],e},useContext:Ln,useEffect:$m,useImperativeHandle:function(e,i,s){s=s!=null?s.concat([e]):null,ql(4194308,4,i0.bind(null,i,e),s)},useLayoutEffect:function(e,i){return ql(4194308,4,e,i)},useInsertionEffect:function(e,i){ql(4,2,e,i)},useMemo:function(e,i){var s=kn();i=i===void 0?null:i;var l=e();if(ds){pt(!0);try{e()}finally{pt(!1)}}return s.memoizedState=[l,i],l},useReducer:function(e,i,s){var l=kn();if(s!==void 0){var f=s(i);if(ds){pt(!0);try{s(i)}finally{pt(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=zy.bind(null,xe,e),[l.memoizedState,e]},useRef:function(e){var i=kn();return e={current:e},i.memoizedState=e},useState:function(e){e=Mf(e);var i=e.queue,s=d0.bind(null,xe,i);return i.dispatch=s,[e.memoizedState,s]},useDebugValue:bf,useDeferredValue:function(e,i){var s=kn();return Tf(s,e,i)},useTransition:function(){var e=Mf(!1);return e=l0.bind(null,xe,e.queue,!0,!1),kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,s){var l=xe,f=kn();if(Ne){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),Ye===null)throw Error(a(349));(we&124)!==0||Im(l,i,s)}f.memoizedState=s;var d={value:s,getSnapshot:i};return f.queue=d,$m(Fm.bind(null,l,d,e),[e]),l.flags|=2048,tr(9,Wl(),Bm.bind(null,l,d,s,i),null),s},useId:function(){var e=kn(),i=Ye.identifierPrefix;if(Ne){var s=Yi,l=qi;s=(l&~(1<<32-qt(l)-1)).toString(32)+s,i="«"+i+"R"+s,s=Vl++,0<s&&(i+="H"+s.toString(32)),i+="»"}else s=Dy++,i="«"+i+"r"+s.toString(32)+"»";return e.memoizedState=i},useHostTransitionStatus:Rf,useFormState:jm,useActionState:jm,useOptimistic:function(e){var i=kn();i.memoizedState=i.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=wf.bind(null,xe,!0,s),s.dispatch=i,[e,i]},useMemoCache:xf,useCacheRefresh:function(){return kn().memoizedState=Py.bind(null,xe)}},_0={readContext:Ln,use:kl,useCallback:s0,useContext:Ln,useEffect:t0,useImperativeHandle:a0,useInsertionEffect:e0,useLayoutEffect:n0,useMemo:r0,useReducer:Xl,useRef:Jm,useState:function(){return Xl(Ki)},useDebugValue:bf,useDeferredValue:function(e,i){var s=un();return o0(s,Be.memoizedState,e,i)},useTransition:function(){var e=Xl(Ki)[0],i=un().memoizedState;return[typeof e=="boolean"?e:xo(e),i]},useSyncExternalStore:zm,useId:f0,useHostTransitionStatus:Rf,useFormState:Zm,useActionState:Zm,useOptimistic:function(e,i){var s=un();return Vm(s,Be,e,i)},useMemoCache:xf,useCacheRefresh:h0},Iy={readContext:Ln,use:kl,useCallback:s0,useContext:Ln,useEffect:t0,useImperativeHandle:a0,useInsertionEffect:e0,useLayoutEffect:n0,useMemo:r0,useReducer:Sf,useRef:Jm,useState:function(){return Sf(Ki)},useDebugValue:bf,useDeferredValue:function(e,i){var s=un();return Be===null?Tf(s,e,i):o0(s,Be.memoizedState,e,i)},useTransition:function(){var e=Sf(Ki)[0],i=un().memoizedState;return[typeof e=="boolean"?e:xo(e),i]},useSyncExternalStore:zm,useId:f0,useHostTransitionStatus:Rf,useFormState:Qm,useActionState:Qm,useOptimistic:function(e,i){var s=un();return Be!==null?Vm(s,Be,e,i):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:xf,useCacheRefresh:h0},er=null,Mo=0;function Zl(e){var i=Mo;return Mo+=1,er===null&&(er=[]),wm(er,e,i)}function Eo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Kl(e,i){throw i.$$typeof===_?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function v0(e){var i=e._init;return i(e._payload)}function x0(e){function i(J,j){if(e){var nt=J.deletions;nt===null?(J.deletions=[j],J.flags|=16):nt.push(j)}}function s(J,j){if(!e)return null;for(;j!==null;)i(J,j),j=j.sibling;return null}function l(J){for(var j=new Map;J!==null;)J.key!==null?j.set(J.key,J):j.set(J.index,J),J=J.sibling;return j}function f(J,j){return J=Wi(J,j),J.index=0,J.sibling=null,J}function d(J,j,nt){return J.index=nt,e?(nt=J.alternate,nt!==null?(nt=nt.index,nt<j?(J.flags|=67108866,j):nt):(J.flags|=67108866,j)):(J.flags|=1048576,j)}function M(J){return e&&J.alternate===null&&(J.flags|=67108866),J}function w(J,j,nt,Et){return j===null||j.tag!==6?(j=ju(nt,J.mode,Et),j.return=J,j):(j=f(j,nt),j.return=J,j)}function G(J,j,nt,Et){var ee=nt.type;return ee===E?yt(J,j,nt.props.children,Et,nt.key):j!==null&&(j.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===z&&v0(ee)===j.type)?(j=f(j,nt.props),Eo(j,nt),j.return=J,j):(j=Ll(nt.type,nt.key,nt.props,null,J.mode,Et),Eo(j,nt),j.return=J,j)}function it(J,j,nt,Et){return j===null||j.tag!==4||j.stateNode.containerInfo!==nt.containerInfo||j.stateNode.implementation!==nt.implementation?(j=Zu(nt,J.mode,Et),j.return=J,j):(j=f(j,nt.children||[]),j.return=J,j)}function yt(J,j,nt,Et,ee){return j===null||j.tag!==7?(j=ss(nt,J.mode,Et,ee),j.return=J,j):(j=f(j,nt),j.return=J,j)}function Rt(J,j,nt){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=ju(""+j,J.mode,nt),j.return=J,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case v:return nt=Ll(j.type,j.key,j.props,null,J.mode,nt),Eo(nt,j),nt.return=J,nt;case y:return j=Zu(j,J.mode,nt),j.return=J,j;case z:var Et=j._init;return j=Et(j._payload),Rt(J,j,nt)}if(ht(j)||tt(j))return j=ss(j,J.mode,nt,null),j.return=J,j;if(typeof j.then=="function")return Rt(J,Zl(j),nt);if(j.$$typeof===U)return Rt(J,zl(J,j),nt);Kl(J,j)}return null}function st(J,j,nt,Et){var ee=j!==null?j.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return ee!==null?null:w(J,j,""+nt,Et);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case v:return nt.key===ee?G(J,j,nt,Et):null;case y:return nt.key===ee?it(J,j,nt,Et):null;case z:return ee=nt._init,nt=ee(nt._payload),st(J,j,nt,Et)}if(ht(nt)||tt(nt))return ee!==null?null:yt(J,j,nt,Et,null);if(typeof nt.then=="function")return st(J,j,Zl(nt),Et);if(nt.$$typeof===U)return st(J,j,zl(J,nt),Et);Kl(J,nt)}return null}function lt(J,j,nt,Et,ee){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return J=J.get(nt)||null,w(j,J,""+Et,ee);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case v:return J=J.get(Et.key===null?nt:Et.key)||null,G(j,J,Et,ee);case y:return J=J.get(Et.key===null?nt:Et.key)||null,it(j,J,Et,ee);case z:var Se=Et._init;return Et=Se(Et._payload),lt(J,j,nt,Et,ee)}if(ht(Et)||tt(Et))return J=J.get(nt)||null,yt(j,J,Et,ee,null);if(typeof Et.then=="function")return lt(J,j,nt,Zl(Et),ee);if(Et.$$typeof===U)return lt(J,j,nt,zl(j,Et),ee);Kl(j,Et)}return null}function he(J,j,nt,Et){for(var ee=null,Se=null,se=j,fe=j=0,Mn=null;se!==null&&fe<nt.length;fe++){se.index>fe?(Mn=se,se=null):Mn=se.sibling;var Ue=st(J,se,nt[fe],Et);if(Ue===null){se===null&&(se=Mn);break}e&&se&&Ue.alternate===null&&i(J,se),j=d(Ue,j,fe),Se===null?ee=Ue:Se.sibling=Ue,Se=Ue,se=Mn}if(fe===nt.length)return s(J,se),Ne&&os(J,fe),ee;if(se===null){for(;fe<nt.length;fe++)se=Rt(J,nt[fe],Et),se!==null&&(j=d(se,j,fe),Se===null?ee=se:Se.sibling=se,Se=se);return Ne&&os(J,fe),ee}for(se=l(se);fe<nt.length;fe++)Mn=lt(se,J,fe,nt[fe],Et),Mn!==null&&(e&&Mn.alternate!==null&&se.delete(Mn.key===null?fe:Mn.key),j=d(Mn,j,fe),Se===null?ee=Mn:Se.sibling=Mn,Se=Mn);return e&&se.forEach(function(Fa){return i(J,Fa)}),Ne&&os(J,fe),ee}function ce(J,j,nt,Et){if(nt==null)throw Error(a(151));for(var ee=null,Se=null,se=j,fe=j=0,Mn=null,Ue=nt.next();se!==null&&!Ue.done;fe++,Ue=nt.next()){se.index>fe?(Mn=se,se=null):Mn=se.sibling;var Fa=st(J,se,Ue.value,Et);if(Fa===null){se===null&&(se=Mn);break}e&&se&&Fa.alternate===null&&i(J,se),j=d(Fa,j,fe),Se===null?ee=Fa:Se.sibling=Fa,Se=Fa,se=Mn}if(Ue.done)return s(J,se),Ne&&os(J,fe),ee;if(se===null){for(;!Ue.done;fe++,Ue=nt.next())Ue=Rt(J,Ue.value,Et),Ue!==null&&(j=d(Ue,j,fe),Se===null?ee=Ue:Se.sibling=Ue,Se=Ue);return Ne&&os(J,fe),ee}for(se=l(se);!Ue.done;fe++,Ue=nt.next())Ue=lt(se,J,fe,Ue.value,Et),Ue!==null&&(e&&Ue.alternate!==null&&se.delete(Ue.key===null?fe:Ue.key),j=d(Ue,j,fe),Se===null?ee=Ue:Se.sibling=Ue,Se=Ue);return e&&se.forEach(function(BS){return i(J,BS)}),Ne&&os(J,fe),ee}function He(J,j,nt,Et){if(typeof nt=="object"&&nt!==null&&nt.type===E&&nt.key===null&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case v:t:{for(var ee=nt.key;j!==null;){if(j.key===ee){if(ee=nt.type,ee===E){if(j.tag===7){s(J,j.sibling),Et=f(j,nt.props.children),Et.return=J,J=Et;break t}}else if(j.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===z&&v0(ee)===j.type){s(J,j.sibling),Et=f(j,nt.props),Eo(Et,nt),Et.return=J,J=Et;break t}s(J,j);break}else i(J,j);j=j.sibling}nt.type===E?(Et=ss(nt.props.children,J.mode,Et,nt.key),Et.return=J,J=Et):(Et=Ll(nt.type,nt.key,nt.props,null,J.mode,Et),Eo(Et,nt),Et.return=J,J=Et)}return M(J);case y:t:{for(ee=nt.key;j!==null;){if(j.key===ee)if(j.tag===4&&j.stateNode.containerInfo===nt.containerInfo&&j.stateNode.implementation===nt.implementation){s(J,j.sibling),Et=f(j,nt.children||[]),Et.return=J,J=Et;break t}else{s(J,j);break}else i(J,j);j=j.sibling}Et=Zu(nt,J.mode,Et),Et.return=J,J=Et}return M(J);case z:return ee=nt._init,nt=ee(nt._payload),He(J,j,nt,Et)}if(ht(nt))return he(J,j,nt,Et);if(tt(nt)){if(ee=tt(nt),typeof ee!="function")throw Error(a(150));return nt=ee.call(nt),ce(J,j,nt,Et)}if(typeof nt.then=="function")return He(J,j,Zl(nt),Et);if(nt.$$typeof===U)return He(J,j,zl(J,nt),Et);Kl(J,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,j!==null&&j.tag===6?(s(J,j.sibling),Et=f(j,nt),Et.return=J,J=Et):(s(J,j),Et=ju(nt,J.mode,Et),Et.return=J,J=Et),M(J)):s(J,j)}return function(J,j,nt,Et){try{Mo=0;var ee=He(J,j,nt,Et);return er=null,ee}catch(se){if(se===ho||se===Bl)throw se;var Se=Kn(29,se,null,J.mode);return Se.lanes=Et,Se.return=J,Se}finally{}}}var nr=x0(!0),y0=x0(!1),fi=Q(null),Li=null;function ba(e){var i=e.alternate;wt(mn,mn.current&1),wt(fi,e),Li===null&&(i===null||Qs.current!==null||i.memoizedState!==null)&&(Li=e)}function S0(e){if(e.tag===22){if(wt(mn,mn.current),wt(fi,e),Li===null){var i=e.alternate;i!==null&&i.memoizedState!==null&&(Li=e)}}else Ta()}function Ta(){wt(mn,mn.current),wt(fi,fi.current)}function Qi(e){_t(fi),Li===e&&(Li=null),_t(mn)}var mn=Q(0);function Ql(e){for(var i=e;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||vh(s)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Cf(e,i,s,l){i=e.memoizedState,s=s(l,i),s=s==null?i:g({},i,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var Df={enqueueSetState:function(e,i,s){e=e._reactInternals;var l=ti(),f=Sa(l);f.payload=i,s!=null&&(f.callback=s),i=Ma(e,f,l),i!==null&&(ei(i,e,l),mo(i,e,l))},enqueueReplaceState:function(e,i,s){e=e._reactInternals;var l=ti(),f=Sa(l);f.tag=1,f.payload=i,s!=null&&(f.callback=s),i=Ma(e,f,l),i!==null&&(ei(i,e,l),mo(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var s=ti(),l=Sa(s);l.tag=2,i!=null&&(l.callback=i),i=Ma(e,l,s),i!==null&&(ei(i,e,s),mo(i,e,s))}};function M0(e,i,s,l,f,d,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,d,M):i.prototype&&i.prototype.isPureReactComponent?!ao(s,l)||!ao(f,d):!0}function E0(e,i,s,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==e&&Df.enqueueReplaceState(i,i.state,null)}function ps(e,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(e=e.defaultProps){s===i&&(s=g({},s));for(var f in e)s[f]===void 0&&(s[f]=e[f])}return s}var Jl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function b0(e){Jl(e)}function T0(e){console.error(e)}function A0(e){Jl(e)}function $l(e,i){try{var s=e.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function R0(e,i,s){try{var l=e.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Uf(e,i,s){return s=Sa(s),s.tag=3,s.payload={element:null},s.callback=function(){$l(e,i)},s}function w0(e){return e=Sa(e),e.tag=3,e}function C0(e,i,s,l){var f=s.type.getDerivedStateFromError;if(typeof f=="function"){var d=l.value;e.payload=function(){return f(d)},e.callback=function(){R0(i,s,l)}}var M=s.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){R0(i,s,l),typeof f!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var w=l.stack;this.componentDidCatch(l.value,{componentStack:w!==null?w:""})})}function By(e,i,s,l,f){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&co(i,s,f,!0),s=fi.current,s!==null){switch(s.tag){case 13:return Li===null?eh():s.alternate===null&&nn===0&&(nn=3),s.flags&=-257,s.flags|=65536,s.lanes=f,l===rf?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),ih(e,l,f)),!1;case 22:return s.flags|=65536,l===rf?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),ih(e,l,f)),!1}throw Error(a(435,s.tag))}return ih(e,l,f),eh(),!1}if(Ne)return i=fi.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==Ju&&(e=Error(a(422),{cause:l}),lo(oi(e,s)))):(l!==Ju&&(i=Error(a(423),{cause:l}),lo(oi(i,s))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=oi(l,s),f=Uf(e.stateNode,l,f),cf(e,f),nn!==4&&(nn=2)),!1;var d=Error(a(520),{cause:l});if(d=oi(d,s),Do===null?Do=[d]:Do.push(d),nn!==4&&(nn=2),i===null)return!0;l=oi(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,e=f&-f,s.lanes|=e,e=Uf(s.stateNode,l,e),cf(s,e),!1;case 1:if(i=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ua===null||!Ua.has(d))))return s.flags|=65536,f&=-f,s.lanes|=f,f=w0(f),C0(f,e,s,l),cf(s,f),!1}s=s.return}while(s!==null);return!1}var D0=Error(a(461)),yn=!1;function An(e,i,s,l){i.child=e===null?y0(i,null,s,l):nr(i,e.child,s,l)}function U0(e,i,s,l,f){s=s.render;var d=i.ref;if("ref"in l){var M={};for(var w in l)w!=="ref"&&(M[w]=l[w])}else M=l;return fs(i),l=pf(e,i,s,M,d,f),w=mf(),e!==null&&!yn?(gf(e,i,f),Ji(e,i,f)):(Ne&&w&&Ku(i),i.flags|=1,An(e,i,l,f),i.child)}function L0(e,i,s,l,f){if(e===null){var d=s.type;return typeof d=="function"&&!Yu(d)&&d.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=d,N0(e,i,d,l,f)):(e=Ll(s.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(d=e.child,!Ff(e,f)){var M=d.memoizedProps;if(s=s.compare,s=s!==null?s:ao,s(M,l)&&e.ref===i.ref)return Ji(e,i,f)}return i.flags|=1,e=Wi(d,l),e.ref=i.ref,e.return=i,i.child=e}function N0(e,i,s,l,f){if(e!==null){var d=e.memoizedProps;if(ao(d,l)&&e.ref===i.ref)if(yn=!1,i.pendingProps=l=d,Ff(e,f))(e.flags&131072)!==0&&(yn=!0);else return i.lanes=e.lanes,Ji(e,i,f)}return Lf(e,i,s,l,f)}function O0(e,i,s){var l=i.pendingProps,f=l.children,d=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((i.flags&128)!==0){if(l=d!==null?d.baseLanes|s:s,e!==null){for(f=i.child=e.child,d=0;f!==null;)d=d|f.lanes|f.childLanes,f=f.sibling;i.childLanes=d&~l}else i.childLanes=0,i.child=null;return P0(e,i,l,s)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Il(i,d!==null?d.cachePool:null),d!==null?Nm(i,d):ff(),S0(i);else return i.lanes=i.childLanes=536870912,P0(e,i,d!==null?d.baseLanes|s:s,s)}else d!==null?(Il(i,d.cachePool),Nm(i,d),Ta(),i.memoizedState=null):(e!==null&&Il(i,null),ff(),Ta());return An(e,i,f,s),i.child}function P0(e,i,s,l){var f=sf();return f=f===null?null:{parent:pn._currentValue,pool:f},i.memoizedState={baseLanes:s,cachePool:f},e!==null&&Il(i,null),ff(),S0(i),e!==null&&co(e,i,l,!0),null}function tc(e,i){var s=i.ref;if(s===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(i.flags|=4194816)}}function Lf(e,i,s,l,f){return fs(i),s=pf(e,i,s,l,void 0,f),l=mf(),e!==null&&!yn?(gf(e,i,f),Ji(e,i,f)):(Ne&&l&&Ku(i),i.flags|=1,An(e,i,s,f),i.child)}function z0(e,i,s,l,f,d){return fs(i),i.updateQueue=null,s=Pm(i,l,s,f),Om(e),l=mf(),e!==null&&!yn?(gf(e,i,d),Ji(e,i,d)):(Ne&&l&&Ku(i),i.flags|=1,An(e,i,s,d),i.child)}function I0(e,i,s,l,f){if(fs(i),i.stateNode===null){var d=qs,M=s.contextType;typeof M=="object"&&M!==null&&(d=Ln(M)),d=new s(l,d),i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Df,i.stateNode=d,d._reactInternals=i,d=i.stateNode,d.props=l,d.state=i.memoizedState,d.refs={},of(i),M=s.contextType,d.context=typeof M=="object"&&M!==null?Ln(M):qs,d.state=i.memoizedState,M=s.getDerivedStateFromProps,typeof M=="function"&&(Cf(i,s,M,l),d.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(M=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),M!==d.state&&Df.enqueueReplaceState(d,d.state,null),_o(i,l,d,f),go(),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){d=i.stateNode;var w=i.memoizedProps,G=ps(s,w);d.props=G;var it=d.context,yt=s.contextType;M=qs,typeof yt=="object"&&yt!==null&&(M=Ln(yt));var Rt=s.getDerivedStateFromProps;yt=typeof Rt=="function"||typeof d.getSnapshotBeforeUpdate=="function",w=i.pendingProps!==w,yt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(w||it!==M)&&E0(i,d,l,M),ya=!1;var st=i.memoizedState;d.state=st,_o(i,l,d,f),go(),it=i.memoizedState,w||st!==it||ya?(typeof Rt=="function"&&(Cf(i,s,Rt,l),it=i.memoizedState),(G=ya||M0(i,s,G,l,st,it,M))?(yt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(i.flags|=4194308)):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=it),d.props=l,d.state=it,d.context=M,l=G):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{d=i.stateNode,lf(e,i),M=i.memoizedProps,yt=ps(s,M),d.props=yt,Rt=i.pendingProps,st=d.context,it=s.contextType,G=qs,typeof it=="object"&&it!==null&&(G=Ln(it)),w=s.getDerivedStateFromProps,(it=typeof w=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(M!==Rt||st!==G)&&E0(i,d,l,G),ya=!1,st=i.memoizedState,d.state=st,_o(i,l,d,f),go();var lt=i.memoizedState;M!==Rt||st!==lt||ya||e!==null&&e.dependencies!==null&&Pl(e.dependencies)?(typeof w=="function"&&(Cf(i,s,w,l),lt=i.memoizedState),(yt=ya||M0(i,s,yt,l,st,lt,G)||e!==null&&e.dependencies!==null&&Pl(e.dependencies))?(it||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,lt,G),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,lt,G)),typeof d.componentDidUpdate=="function"&&(i.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof d.componentDidUpdate!="function"||M===e.memoizedProps&&st===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&st===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=lt),d.props=l,d.state=lt,d.context=G,l=yt):(typeof d.componentDidUpdate!="function"||M===e.memoizedProps&&st===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&st===e.memoizedState||(i.flags|=1024),l=!1)}return d=l,tc(e,i),l=(i.flags&128)!==0,d||l?(d=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:d.render(),i.flags|=1,e!==null&&l?(i.child=nr(i,e.child,null,f),i.child=nr(i,null,s,f)):An(e,i,s,f),i.memoizedState=d.state,e=i.child):e=Ji(e,i,f),e}function B0(e,i,s,l){return oo(),i.flags|=256,An(e,i,s,l),i.child}var Nf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Of(e){return{baseLanes:e,cachePool:Tm()}}function Pf(e,i,s){return e=e!==null?e.childLanes&~s:0,i&&(e|=hi),e}function F0(e,i,s){var l=i.pendingProps,f=!1,d=(i.flags&128)!==0,M;if((M=d)||(M=e!==null&&e.memoizedState===null?!1:(mn.current&2)!==0),M&&(f=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,e===null){if(Ne){if(f?ba(i):Ta(),Ne){var w=en,G;if(G=w){t:{for(G=w,w=Ui;G.nodeType!==8;){if(!w){w=null;break t}if(G=Ei(G.nextSibling),G===null){w=null;break t}}w=G}w!==null?(i.memoizedState={dehydrated:w,treeContext:rs!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},G=Kn(18,null,null,0),G.stateNode=w,G.return=i,i.child=G,Bn=i,en=null,G=!0):G=!1}G||cs(i)}if(w=i.memoizedState,w!==null&&(w=w.dehydrated,w!==null))return vh(w)?i.lanes=32:i.lanes=536870912,null;Qi(i)}return w=l.children,l=l.fallback,f?(Ta(),f=i.mode,w=ec({mode:"hidden",children:w},f),l=ss(l,f,s,null),w.return=i,l.return=i,w.sibling=l,i.child=w,f=i.child,f.memoizedState=Of(s),f.childLanes=Pf(e,M,s),i.memoizedState=Nf,l):(ba(i),zf(i,w))}if(G=e.memoizedState,G!==null&&(w=G.dehydrated,w!==null)){if(d)i.flags&256?(ba(i),i.flags&=-257,i=If(e,i,s)):i.memoizedState!==null?(Ta(),i.child=e.child,i.flags|=128,i=null):(Ta(),f=l.fallback,w=i.mode,l=ec({mode:"visible",children:l.children},w),f=ss(f,w,s,null),f.flags|=2,l.return=i,f.return=i,l.sibling=f,i.child=l,nr(i,e.child,null,s),l=i.child,l.memoizedState=Of(s),l.childLanes=Pf(e,M,s),i.memoizedState=Nf,i=f);else if(ba(i),vh(w)){if(M=w.nextSibling&&w.nextSibling.dataset,M)var it=M.dgst;M=it,l=Error(a(419)),l.stack="",l.digest=M,lo({value:l,source:null,stack:null}),i=If(e,i,s)}else if(yn||co(e,i,s,!1),M=(s&e.childLanes)!==0,yn||M){if(M=Ye,M!==null&&(l=s&-s,l=(l&42)!==0?1:de(l),l=(l&(M.suspendedLanes|s))!==0?0:l,l!==0&&l!==G.retryLane))throw G.retryLane=l,Ws(e,l),ei(M,e,l),D0;w.data==="$?"||eh(),i=If(e,i,s)}else w.data==="$?"?(i.flags|=192,i.child=e.child,i=null):(e=G.treeContext,en=Ei(w.nextSibling),Bn=i,Ne=!0,ls=null,Ui=!1,e!==null&&(ci[ui++]=qi,ci[ui++]=Yi,ci[ui++]=rs,qi=e.id,Yi=e.overflow,rs=i),i=zf(i,l.children),i.flags|=4096);return i}return f?(Ta(),f=l.fallback,w=i.mode,G=e.child,it=G.sibling,l=Wi(G,{mode:"hidden",children:l.children}),l.subtreeFlags=G.subtreeFlags&65011712,it!==null?f=Wi(it,f):(f=ss(f,w,s,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,l=f,f=i.child,w=e.child.memoizedState,w===null?w=Of(s):(G=w.cachePool,G!==null?(it=pn._currentValue,G=G.parent!==it?{parent:it,pool:it}:G):G=Tm(),w={baseLanes:w.baseLanes|s,cachePool:G}),f.memoizedState=w,f.childLanes=Pf(e,M,s),i.memoizedState=Nf,l):(ba(i),s=e.child,e=s.sibling,s=Wi(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,e!==null&&(M=i.deletions,M===null?(i.deletions=[e],i.flags|=16):M.push(e)),i.child=s,i.memoizedState=null,s)}function zf(e,i){return i=ec({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function ec(e,i){return e=Kn(22,e,null,i),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function If(e,i,s){return nr(i,e.child,null,s),e=zf(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function H0(e,i,s){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),tf(e.return,i,s)}function Bf(e,i,s,l,f){var d=e.memoizedState;d===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:f}:(d.isBackwards=i,d.rendering=null,d.renderingStartTime=0,d.last=l,d.tail=s,d.tailMode=f)}function G0(e,i,s){var l=i.pendingProps,f=l.revealOrder,d=l.tail;if(An(e,i,l.children,s),l=mn.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&H0(e,s,i);else if(e.tag===19)H0(e,s,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(wt(mn,l),f){case"forwards":for(s=i.child,f=null;s!==null;)e=s.alternate,e!==null&&Ql(e)===null&&(f=s),s=s.sibling;s=f,s===null?(f=i.child,i.child=null):(f=s.sibling,s.sibling=null),Bf(i,!1,f,s,d);break;case"backwards":for(s=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&Ql(e)===null){i.child=f;break}e=f.sibling,f.sibling=s,s=f,f=e}Bf(i,!0,s,null,d);break;case"together":Bf(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ji(e,i,s){if(e!==null&&(i.dependencies=e.dependencies),Da|=i.lanes,(s&i.childLanes)===0)if(e!==null){if(co(e,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,s=Wi(e,e.pendingProps),i.child=s,s.return=i;e.sibling!==null;)e=e.sibling,s=s.sibling=Wi(e,e.pendingProps),s.return=i;s.sibling=null}return i.child}function Ff(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Pl(e)))}function Fy(e,i,s){switch(i.tag){case 3:Xt(i,i.stateNode.containerInfo),xa(i,pn,e.memoizedState.cache),oo();break;case 27:case 5:ie(i);break;case 4:Xt(i,i.stateNode.containerInfo);break;case 10:xa(i,i.type,i.memoizedProps.value);break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(ba(i),i.flags|=128,null):(s&i.child.childLanes)!==0?F0(e,i,s):(ba(i),e=Ji(e,i,s),e!==null?e.sibling:null);ba(i);break;case 19:var f=(e.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(co(e,i,s,!1),l=(s&i.childLanes)!==0),f){if(l)return G0(e,i,s);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),wt(mn,mn.current),l)break;return null;case 22:case 23:return i.lanes=0,O0(e,i,s);case 24:xa(i,pn,e.memoizedState.cache)}return Ji(e,i,s)}function V0(e,i,s){if(e!==null)if(e.memoizedProps!==i.pendingProps)yn=!0;else{if(!Ff(e,s)&&(i.flags&128)===0)return yn=!1,Fy(e,i,s);yn=(e.flags&131072)!==0}else yn=!1,Ne&&(i.flags&1048576)!==0&&vm(i,Ol,i.index);switch(i.lanes=0,i.tag){case 16:t:{e=i.pendingProps;var l=i.elementType,f=l._init;if(l=f(l._payload),i.type=l,typeof l=="function")Yu(l)?(e=ps(l,e),i.tag=1,i=I0(null,i,l,e,s)):(i.tag=0,i=Lf(null,i,l,e,s));else{if(l!=null){if(f=l.$$typeof,f===T){i.tag=11,i=U0(null,i,l,e,s);break t}else if(f===F){i.tag=14,i=L0(null,i,l,e,s);break t}}throw i=dt(l)||l,Error(a(306,i,""))}}return i;case 0:return Lf(e,i,i.type,i.pendingProps,s);case 1:return l=i.type,f=ps(l,i.pendingProps),I0(e,i,l,f,s);case 3:t:{if(Xt(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var d=i.memoizedState;f=d.element,lf(e,i),_o(i,l,null,s);var M=i.memoizedState;if(l=M.cache,xa(i,pn,l),l!==d.cache&&ef(i,[pn],s,!0),go(),l=M.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){i=B0(e,i,l,s);break t}else if(l!==f){f=oi(Error(a(424)),i),lo(f),i=B0(e,i,l,s);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Ei(e.firstChild),Bn=i,Ne=!0,ls=null,Ui=!0,s=y0(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(oo(),l===f){i=Ji(e,i,s);break t}An(e,i,l,s)}i=i.child}return i;case 26:return tc(e,i),e===null?(s=qg(i.type,null,i.pendingProps,null))?i.memoizedState=s:Ne||(s=i.type,e=i.pendingProps,l=mc(xt.current).createElement(s),l[dn]=i,l[$e]=e,wn(l,s,e),ln(l),i.stateNode=l):i.memoizedState=qg(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return ie(i),e===null&&Ne&&(l=i.stateNode=kg(i.type,i.pendingProps,xt.current),Bn=i,Ui=!0,f=en,Oa(i.type)?(xh=f,en=Ei(l.firstChild)):en=f),An(e,i,i.pendingProps.children,s),tc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Ne&&((f=l=en)&&(l=dS(l,i.type,i.pendingProps,Ui),l!==null?(i.stateNode=l,Bn=i,en=Ei(l.firstChild),Ui=!1,f=!0):f=!1),f||cs(i)),ie(i),f=i.type,d=i.pendingProps,M=e!==null?e.memoizedProps:null,l=d.children,mh(f,d)?l=null:M!==null&&mh(f,M)&&(i.flags|=32),i.memoizedState!==null&&(f=pf(e,i,Uy,null,null,s),Fo._currentValue=f),tc(e,i),An(e,i,l,s),i.child;case 6:return e===null&&Ne&&((e=s=en)&&(s=pS(s,i.pendingProps,Ui),s!==null?(i.stateNode=s,Bn=i,en=null,e=!0):e=!1),e||cs(i)),null;case 13:return F0(e,i,s);case 4:return Xt(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=nr(i,null,l,s):An(e,i,l,s),i.child;case 11:return U0(e,i,i.type,i.pendingProps,s);case 7:return An(e,i,i.pendingProps,s),i.child;case 8:return An(e,i,i.pendingProps.children,s),i.child;case 12:return An(e,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,xa(i,i.type,l.value),An(e,i,l.children,s),i.child;case 9:return f=i.type._context,l=i.pendingProps.children,fs(i),f=Ln(f),l=l(f),i.flags|=1,An(e,i,l,s),i.child;case 14:return L0(e,i,i.type,i.pendingProps,s);case 15:return N0(e,i,i.type,i.pendingProps,s);case 19:return G0(e,i,s);case 31:return l=i.pendingProps,s=i.mode,l={mode:l.mode,children:l.children},e===null?(s=ec(l,s),s.ref=i.ref,i.child=s,s.return=i,i=s):(s=Wi(e.child,l),s.ref=i.ref,i.child=s,s.return=i,i=s),i;case 22:return O0(e,i,s);case 24:return fs(i),l=Ln(pn),e===null?(f=sf(),f===null&&(f=Ye,d=nf(),f.pooledCache=d,d.refCount++,d!==null&&(f.pooledCacheLanes|=s),f=d),i.memoizedState={parent:l,cache:f},of(i),xa(i,pn,f)):((e.lanes&s)!==0&&(lf(e,i),_o(i,null,null,s),go()),f=e.memoizedState,d=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),xa(i,pn,l)):(l=d.cache,xa(i,pn,l),l!==f.cache&&ef(i,[pn],s,!0))),An(e,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function $i(e){e.flags|=4}function k0(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Qg(i)){if(i=fi.current,i!==null&&((we&4194048)===we?Li!==null:(we&62914560)!==we&&(we&536870912)===0||i!==Li))throw po=rf,Am;e.flags|=8192}}function nc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Ot():536870912,e.lanes|=i,rr|=i)}function bo(e,i){if(!Ne)switch(e.tailMode){case"hidden":i=e.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Qe(e){var i=e.alternate!==null&&e.alternate.child===e.child,s=0,l=0;if(i)for(var f=e.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=s,i}function Hy(e,i,s){var l=i.pendingProps;switch(Qu(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(i),null;case 1:return Qe(i),null;case 3:return s=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Zi(pn),Zt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(ro(i)?$i(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Sm())),Qe(i),null;case 26:return s=i.memoizedState,e===null?($i(i),s!==null?(Qe(i),k0(i,s)):(Qe(i),i.flags&=-16777217)):s?s!==e.memoizedState?($i(i),Qe(i),k0(i,s)):(Qe(i),i.flags&=-16777217):(e.memoizedProps!==l&&$i(i),Qe(i),i.flags&=-16777217),null;case 27:Te(i),s=xt.current;var f=i.type;if(e!==null&&i.stateNode!=null)e.memoizedProps!==l&&$i(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Qe(i),null}e=Ht.current,ro(i)?xm(i):(e=kg(f,l,s),i.stateNode=e,$i(i))}return Qe(i),null;case 5:if(Te(i),s=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&$i(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Qe(i),null}if(e=Ht.current,ro(i))xm(i);else{switch(f=mc(xt.current),e){case 1:e=f.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:e=f.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":e=f.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":e=f.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?f.createElement("select",{is:l.is}):f.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?f.createElement(s,{is:l.is}):f.createElement(s)}}e[dn]=i,e[$e]=l;t:for(f=i.child;f!==null;){if(f.tag===5||f.tag===6)e.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===i)break t;for(;f.sibling===null;){if(f.return===null||f.return===i)break t;f=f.return}f.sibling.return=f.return,f=f.sibling}i.stateNode=e;t:switch(wn(e,s,l),s){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&$i(i)}}return Qe(i),i.flags&=-16777217,null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&$i(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=xt.current,ro(i)){if(e=i.stateNode,s=i.memoizedProps,l=null,f=Bn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[dn]=i,e=!!(e.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||zg(e.nodeValue,s)),e||cs(i)}else e=mc(e).createTextNode(l),e[dn]=i,i.stateNode=e}return Qe(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=ro(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[dn]=i}else oo(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Qe(i),f=!1}else f=Sm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(Qi(i),i):(Qi(i),null)}if(Qi(i),(i.flags&128)!==0)return i.lanes=s,i;if(s=l!==null,e=e!==null&&e.memoizedState!==null,s){l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool);var d=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==f&&(l.flags|=2048)}return s!==e&&s&&(i.child.flags|=8192),nc(i,i.updateQueue),Qe(i),null;case 4:return Zt(),e===null&&uh(i.stateNode.containerInfo),Qe(i),null;case 10:return Zi(i.type),Qe(i),null;case 19:if(_t(mn),f=i.memoizedState,f===null)return Qe(i),null;if(l=(i.flags&128)!==0,d=f.rendering,d===null)if(l)bo(f,!1);else{if(nn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(d=Ql(e),d!==null){for(i.flags|=128,bo(f,!1),e=d.updateQueue,i.updateQueue=e,nc(i,e),i.subtreeFlags=0,e=s,s=i.child;s!==null;)_m(s,e),s=s.sibling;return wt(mn,mn.current&1|2),i.child}e=e.sibling}f.tail!==null&&gt()>sc&&(i.flags|=128,l=!0,bo(f,!1),i.lanes=4194304)}else{if(!l)if(e=Ql(d),e!==null){if(i.flags|=128,l=!0,e=e.updateQueue,i.updateQueue=e,nc(i,e),bo(f,!0),f.tail===null&&f.tailMode==="hidden"&&!d.alternate&&!Ne)return Qe(i),null}else 2*gt()-f.renderingStartTime>sc&&s!==536870912&&(i.flags|=128,l=!0,bo(f,!1),i.lanes=4194304);f.isBackwards?(d.sibling=i.child,i.child=d):(e=f.last,e!==null?e.sibling=d:i.child=d,f.last=d)}return f.tail!==null?(i=f.tail,f.rendering=i,f.tail=i.sibling,f.renderingStartTime=gt(),i.sibling=null,e=mn.current,wt(mn,l?e&1|2:e&1),i):(Qe(i),null);case 22:case 23:return Qi(i),hf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(Qe(i),i.subtreeFlags&6&&(i.flags|=8192)):Qe(i),s=i.updateQueue,s!==null&&nc(i,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),e!==null&&_t(hs),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),Zi(pn),Qe(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function Gy(e,i){switch(Qu(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return Zi(pn),Zt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Te(i),null;case 13:if(Qi(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));oo()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return _t(mn),null;case 4:return Zt(),null;case 10:return Zi(i.type),null;case 22:case 23:return Qi(i),hf(),e!==null&&_t(hs),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return Zi(pn),null;case 25:return null;default:return null}}function X0(e,i){switch(Qu(i),i.tag){case 3:Zi(pn),Zt();break;case 26:case 27:case 5:Te(i);break;case 4:Zt();break;case 13:Qi(i);break;case 19:_t(mn);break;case 10:Zi(i.type);break;case 22:case 23:Qi(i),hf(),e!==null&&_t(hs);break;case 24:Zi(pn)}}function To(e,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var f=l.next;s=f;do{if((s.tag&e)===e){l=void 0;var d=s.create,M=s.inst;l=d(),M.destroy=l}s=s.next}while(s!==f)}}catch(w){We(i,i.return,w)}}function Aa(e,i,s){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var d=f.next;l=d;do{if((l.tag&e)===e){var M=l.inst,w=M.destroy;if(w!==void 0){M.destroy=void 0,f=i;var G=s,it=w;try{it()}catch(yt){We(f,G,yt)}}}l=l.next}while(l!==d)}}catch(yt){We(i,i.return,yt)}}function W0(e){var i=e.updateQueue;if(i!==null){var s=e.stateNode;try{Lm(i,s)}catch(l){We(e,e.return,l)}}}function q0(e,i,s){s.props=ps(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(l){We(e,i,l)}}function Ao(e,i){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof s=="function"?e.refCleanup=s(l):s.current=l}}catch(f){We(e,i,f)}}function Ni(e,i){var s=e.ref,l=e.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(f){We(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(f){We(e,i,f)}else s.current=null}function Y0(e){var i=e.type,s=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(f){We(e,e.return,f)}}function Hf(e,i,s){try{var l=e.stateNode;lS(l,e.type,s,i),l[$e]=i}catch(f){We(e,e.return,f)}}function j0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Oa(e.type)||e.tag===4}function Gf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||j0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vf(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(e),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=pc));else if(l!==4&&(l===27&&Oa(e.type)&&(s=e.stateNode,i=null),e=e.child,e!==null))for(Vf(e,i,s),e=e.sibling;e!==null;)Vf(e,i,s),e=e.sibling}function ic(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?s.insertBefore(e,i):s.appendChild(e);else if(l!==4&&(l===27&&Oa(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(ic(e,i,s),e=e.sibling;e!==null;)ic(e,i,s),e=e.sibling}function Z0(e){var i=e.stateNode,s=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);wn(i,l,s),i[dn]=e,i[$e]=s}catch(d){We(e,e.return,d)}}var ta=!1,rn=!1,kf=!1,K0=typeof WeakSet=="function"?WeakSet:Set,Sn=null;function Vy(e,i){if(e=e.containerInfo,dh=Sc,e=om(e),Hu(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var f=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break t}var M=0,w=-1,G=-1,it=0,yt=0,Rt=e,st=null;e:for(;;){for(var lt;Rt!==s||f!==0&&Rt.nodeType!==3||(w=M+f),Rt!==d||l!==0&&Rt.nodeType!==3||(G=M+l),Rt.nodeType===3&&(M+=Rt.nodeValue.length),(lt=Rt.firstChild)!==null;)st=Rt,Rt=lt;for(;;){if(Rt===e)break e;if(st===s&&++it===f&&(w=M),st===d&&++yt===l&&(G=M),(lt=Rt.nextSibling)!==null)break;Rt=st,st=Rt.parentNode}Rt=lt}s=w===-1||G===-1?null:{start:w,end:G}}else s=null}s=s||{start:0,end:0}}else s=null;for(ph={focusedElem:e,selectionRange:s},Sc=!1,Sn=i;Sn!==null;)if(i=Sn,e=i.child,(i.subtreeFlags&1024)!==0&&e!==null)e.return=i,Sn=e;else for(;Sn!==null;){switch(i=Sn,d=i.alternate,e=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,s=i,f=d.memoizedProps,d=d.memoizedState,l=s.stateNode;try{var he=ps(s.type,f,s.elementType===s.type);e=l.getSnapshotBeforeUpdate(he,d),l.__reactInternalSnapshotBeforeUpdate=e}catch(ce){We(s,s.return,ce)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,s=e.nodeType,s===9)_h(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":_h(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Sn=e;break}Sn=i.return}}function Q0(e,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:Ra(e,s),l&4&&To(5,s);break;case 1:if(Ra(e,s),l&4)if(e=s.stateNode,i===null)try{e.componentDidMount()}catch(M){We(s,s.return,M)}else{var f=ps(s.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(M){We(s,s.return,M)}}l&64&&W0(s),l&512&&Ao(s,s.return);break;case 3:if(Ra(e,s),l&64&&(e=s.updateQueue,e!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Lm(e,i)}catch(M){We(s,s.return,M)}}break;case 27:i===null&&l&4&&Z0(s);case 26:case 5:Ra(e,s),i===null&&l&4&&Y0(s),l&512&&Ao(s,s.return);break;case 12:Ra(e,s);break;case 13:Ra(e,s),l&4&&tg(e,s),l&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=Qy.bind(null,s),mS(e,s))));break;case 22:if(l=s.memoizedState!==null||ta,!l){i=i!==null&&i.memoizedState!==null||rn,f=ta;var d=rn;ta=l,(rn=i)&&!d?wa(e,s,(s.subtreeFlags&8772)!==0):Ra(e,s),ta=f,rn=d}break;case 30:break;default:Ra(e,s)}}function J0(e){var i=e.alternate;i!==null&&(e.alternate=null,J0(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Is(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ke=null,Xn=!1;function ea(e,i,s){for(s=s.child;s!==null;)$0(e,i,s),s=s.sibling}function $0(e,i,s){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(ft,s)}catch{}switch(s.tag){case 26:rn||Ni(s,i),ea(e,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:rn||Ni(s,i);var l=Ke,f=Xn;Oa(s.type)&&(Ke=s.stateNode,Xn=!1),ea(e,i,s),Po(s.stateNode),Ke=l,Xn=f;break;case 5:rn||Ni(s,i);case 6:if(l=Ke,f=Xn,Ke=null,ea(e,i,s),Ke=l,Xn=f,Ke!==null)if(Xn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(s.stateNode)}catch(d){We(s,i,d)}else try{Ke.removeChild(s.stateNode)}catch(d){We(s,i,d)}break;case 18:Ke!==null&&(Xn?(e=Ke,Gg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),ko(e)):Gg(Ke,s.stateNode));break;case 4:l=Ke,f=Xn,Ke=s.stateNode.containerInfo,Xn=!0,ea(e,i,s),Ke=l,Xn=f;break;case 0:case 11:case 14:case 15:rn||Aa(2,s,i),rn||Aa(4,s,i),ea(e,i,s);break;case 1:rn||(Ni(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&q0(s,i,l)),ea(e,i,s);break;case 21:ea(e,i,s);break;case 22:rn=(l=rn)||s.memoizedState!==null,ea(e,i,s),rn=l;break;default:ea(e,i,s)}}function tg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ko(e)}catch(s){We(i,i.return,s)}}function ky(e){switch(e.tag){case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new K0),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new K0),i;default:throw Error(a(435,e.tag))}}function Xf(e,i){var s=ky(e);i.forEach(function(l){var f=Jy.bind(null,e,l);s.has(l)||(s.add(l),l.then(f,f))})}function Qn(e,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var f=s[l],d=e,M=i,w=M;t:for(;w!==null;){switch(w.tag){case 27:if(Oa(w.type)){Ke=w.stateNode,Xn=!1;break t}break;case 5:Ke=w.stateNode,Xn=!1;break t;case 3:case 4:Ke=w.stateNode.containerInfo,Xn=!0;break t}w=w.return}if(Ke===null)throw Error(a(160));$0(d,M,f),Ke=null,Xn=!1,d=f.alternate,d!==null&&(d.return=null),f.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)eg(i,e),i=i.sibling}var Mi=null;function eg(e,i){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Qn(i,e),Jn(e),l&4&&(Aa(3,e,e.return),To(3,e),Aa(5,e,e.return));break;case 1:Qn(i,e),Jn(e),l&512&&(rn||s===null||Ni(s,s.return)),l&64&&ta&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var f=Mi;if(Qn(i,e),Jn(e),l&512&&(rn||s===null||Ni(s,s.return)),l&4){var d=s!==null?s.memoizedState:null;if(l=e.memoizedState,s===null)if(l===null)if(e.stateNode===null){t:{l=e.type,s=e.memoizedProps,f=f.ownerDocument||f;e:switch(l){case"title":d=f.getElementsByTagName("title")[0],(!d||d[Di]||d[dn]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=f.createElement(l),f.head.insertBefore(d,f.querySelector("head > title"))),wn(d,l,s),d[dn]=e,ln(d),l=d;break t;case"link":var M=Zg("link","href",f).get(l+(s.href||""));if(M){for(var w=0;w<M.length;w++)if(d=M[w],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){M.splice(w,1);break e}}d=f.createElement(l),wn(d,l,s),f.head.appendChild(d);break;case"meta":if(M=Zg("meta","content",f).get(l+(s.content||""))){for(w=0;w<M.length;w++)if(d=M[w],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){M.splice(w,1);break e}}d=f.createElement(l),wn(d,l,s),f.head.appendChild(d);break;default:throw Error(a(468,l))}d[dn]=e,ln(d),l=d}e.stateNode=l}else Kg(f,e.type,e.stateNode);else e.stateNode=jg(f,l,e.memoizedProps);else d!==l?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,l===null?Kg(f,e.type,e.stateNode):jg(f,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Hf(e,e.memoizedProps,s.memoizedProps)}break;case 27:Qn(i,e),Jn(e),l&512&&(rn||s===null||Ni(s,s.return)),s!==null&&l&4&&Hf(e,e.memoizedProps,s.memoizedProps);break;case 5:if(Qn(i,e),Jn(e),l&512&&(rn||s===null||Ni(s,s.return)),e.flags&32){f=e.stateNode;try{Gn(f,"")}catch(lt){We(e,e.return,lt)}}l&4&&e.stateNode!=null&&(f=e.memoizedProps,Hf(e,f,s!==null?s.memoizedProps:f)),l&1024&&(kf=!0);break;case 6:if(Qn(i,e),Jn(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,s=e.stateNode;try{s.nodeValue=l}catch(lt){We(e,e.return,lt)}}break;case 3:if(vc=null,f=Mi,Mi=gc(i.containerInfo),Qn(i,e),Mi=f,Jn(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{ko(i.containerInfo)}catch(lt){We(e,e.return,lt)}kf&&(kf=!1,ng(e));break;case 4:l=Mi,Mi=gc(e.stateNode.containerInfo),Qn(i,e),Jn(e),Mi=l;break;case 12:Qn(i,e),Jn(e);break;case 13:Qn(i,e),Jn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Kf=gt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Xf(e,l)));break;case 22:f=e.memoizedState!==null;var G=s!==null&&s.memoizedState!==null,it=ta,yt=rn;if(ta=it||f,rn=yt||G,Qn(i,e),rn=yt,ta=it,Jn(e),l&8192)t:for(i=e.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,f&&(s===null||G||ta||rn||ms(e)),s=null,i=e;;){if(i.tag===5||i.tag===26){if(s===null){G=s=i;try{if(d=G.stateNode,f)M=d.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{w=G.stateNode;var Rt=G.memoizedProps.style,st=Rt!=null&&Rt.hasOwnProperty("display")?Rt.display:null;w.style.display=st==null||typeof st=="boolean"?"":(""+st).trim()}}catch(lt){We(G,G.return,lt)}}}else if(i.tag===6){if(s===null){G=i;try{G.stateNode.nodeValue=f?"":G.memoizedProps}catch(lt){We(G,G.return,lt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,Xf(e,s))));break;case 19:Qn(i,e),Jn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Xf(e,l)));break;case 30:break;case 21:break;default:Qn(i,e),Jn(e)}}function Jn(e){var i=e.flags;if(i&2){try{for(var s,l=e.return;l!==null;){if(j0(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var f=s.stateNode,d=Gf(e);ic(e,d,f);break;case 5:var M=s.stateNode;s.flags&32&&(Gn(M,""),s.flags&=-33);var w=Gf(e);ic(e,w,M);break;case 3:case 4:var G=s.stateNode.containerInfo,it=Gf(e);Vf(e,it,G);break;default:throw Error(a(161))}}catch(yt){We(e,e.return,yt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function ng(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;ng(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Ra(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Q0(e,i.alternate,i),i=i.sibling}function ms(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Aa(4,i,i.return),ms(i);break;case 1:Ni(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&q0(i,i.return,s),ms(i);break;case 27:Po(i.stateNode);case 26:case 5:Ni(i,i.return),ms(i);break;case 22:i.memoizedState===null&&ms(i);break;case 30:ms(i);break;default:ms(i)}e=e.sibling}}function wa(e,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,f=e,d=i,M=d.flags;switch(d.tag){case 0:case 11:case 15:wa(f,d,s),To(4,d);break;case 1:if(wa(f,d,s),l=d,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(it){We(l,l.return,it)}if(l=d,f=l.updateQueue,f!==null){var w=l.stateNode;try{var G=f.shared.hiddenCallbacks;if(G!==null)for(f.shared.hiddenCallbacks=null,f=0;f<G.length;f++)Um(G[f],w)}catch(it){We(l,l.return,it)}}s&&M&64&&W0(d),Ao(d,d.return);break;case 27:Z0(d);case 26:case 5:wa(f,d,s),s&&l===null&&M&4&&Y0(d),Ao(d,d.return);break;case 12:wa(f,d,s);break;case 13:wa(f,d,s),s&&M&4&&tg(f,d);break;case 22:d.memoizedState===null&&wa(f,d,s),Ao(d,d.return);break;case 30:break;default:wa(f,d,s)}i=i.sibling}}function Wf(e,i){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&uo(s))}function qf(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&uo(e))}function Oi(e,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)ig(e,i,s,l),i=i.sibling}function ig(e,i,s,l){var f=i.flags;switch(i.tag){case 0:case 11:case 15:Oi(e,i,s,l),f&2048&&To(9,i);break;case 1:Oi(e,i,s,l);break;case 3:Oi(e,i,s,l),f&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&uo(e)));break;case 12:if(f&2048){Oi(e,i,s,l),e=i.stateNode;try{var d=i.memoizedProps,M=d.id,w=d.onPostCommit;typeof w=="function"&&w(M,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(G){We(i,i.return,G)}}else Oi(e,i,s,l);break;case 13:Oi(e,i,s,l);break;case 23:break;case 22:d=i.stateNode,M=i.alternate,i.memoizedState!==null?d._visibility&2?Oi(e,i,s,l):Ro(e,i):d._visibility&2?Oi(e,i,s,l):(d._visibility|=2,ir(e,i,s,l,(i.subtreeFlags&10256)!==0)),f&2048&&Wf(M,i);break;case 24:Oi(e,i,s,l),f&2048&&qf(i.alternate,i);break;default:Oi(e,i,s,l)}}function ir(e,i,s,l,f){for(f=f&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var d=e,M=i,w=s,G=l,it=M.flags;switch(M.tag){case 0:case 11:case 15:ir(d,M,w,G,f),To(8,M);break;case 23:break;case 22:var yt=M.stateNode;M.memoizedState!==null?yt._visibility&2?ir(d,M,w,G,f):Ro(d,M):(yt._visibility|=2,ir(d,M,w,G,f)),f&&it&2048&&Wf(M.alternate,M);break;case 24:ir(d,M,w,G,f),f&&it&2048&&qf(M.alternate,M);break;default:ir(d,M,w,G,f)}i=i.sibling}}function Ro(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=e,l=i,f=l.flags;switch(l.tag){case 22:Ro(s,l),f&2048&&Wf(l.alternate,l);break;case 24:Ro(s,l),f&2048&&qf(l.alternate,l);break;default:Ro(s,l)}i=i.sibling}}var wo=8192;function ar(e){if(e.subtreeFlags&wo)for(e=e.child;e!==null;)ag(e),e=e.sibling}function ag(e){switch(e.tag){case 26:ar(e),e.flags&wo&&e.memoizedState!==null&&wS(Mi,e.memoizedState,e.memoizedProps);break;case 5:ar(e);break;case 3:case 4:var i=Mi;Mi=gc(e.stateNode.containerInfo),ar(e),Mi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=wo,wo=16777216,ar(e),wo=i):ar(e));break;default:ar(e)}}function sg(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Co(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Sn=l,og(l,e)}sg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)rg(e),e=e.sibling}function rg(e){switch(e.tag){case 0:case 11:case 15:Co(e),e.flags&2048&&Aa(9,e,e.return);break;case 3:Co(e);break;case 12:Co(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,ac(e)):Co(e);break;default:Co(e)}}function ac(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Sn=l,og(l,e)}sg(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Aa(8,i,i.return),ac(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,ac(i));break;default:ac(i)}e=e.sibling}}function og(e,i){for(;Sn!==null;){var s=Sn;switch(s.tag){case 0:case 11:case 15:Aa(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:uo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Sn=l;else t:for(s=e;Sn!==null;){l=Sn;var f=l.sibling,d=l.return;if(J0(l),l===s){Sn=null;break t}if(f!==null){f.return=d,Sn=f;break t}Sn=d}}}var Xy={getCacheForType:function(e){var i=Ln(pn),s=i.data.get(e);return s===void 0&&(s=e(),i.data.set(e,s)),s}},Wy=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ye=null,Ee=null,we=0,ze=0,$n=null,Ca=!1,sr=!1,Yf=!1,na=0,nn=0,Da=0,gs=0,jf=0,hi=0,rr=0,Do=null,Wn=null,Zf=!1,Kf=0,sc=1/0,rc=null,Ua=null,Rn=0,La=null,or=null,lr=0,Qf=0,Jf=null,lg=null,Uo=0,$f=null;function ti(){if((Pe&2)!==0&&we!==0)return we&-we;if(B.T!==null){var e=Zs;return e!==0?e:rh()}return Ce()}function cg(){hi===0&&(hi=(we&536870912)===0||Ne?W():536870912);var e=fi.current;return e!==null&&(e.flags|=32),hi}function ei(e,i,s){(e===Ye&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(cr(e,0),Na(e,we,hi,!1)),Kt(e,s),((Pe&2)===0||e!==Ye)&&(e===Ye&&((Pe&2)===0&&(gs|=s),nn===4&&Na(e,we,hi,!1)),Pi(e))}function ug(e,i,s){if((Pe&6)!==0)throw Error(a(327));var l=!s&&(i&124)===0&&(i&e.expiredLanes)===0||zt(e,i),f=l?jy(e,i):nh(e,i,!0),d=l;do{if(f===0){sr&&!l&&Na(e,i,0,!1);break}else{if(s=e.current.alternate,d&&!qy(s)){f=nh(e,i,!1),d=!1;continue}if(f===2){if(d=i,e.errorRecoveryDisabledLanes&d)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;t:{var w=e;f=Do;var G=w.current.memoizedState.isDehydrated;if(G&&(cr(w,M).flags|=256),M=nh(w,M,!1),M!==2){if(Yf&&!G){w.errorRecoveryDisabledLanes|=d,gs|=d,f=4;break t}d=Wn,Wn=f,d!==null&&(Wn===null?Wn=d:Wn.push.apply(Wn,d))}f=M}if(d=!1,f!==2)continue}}if(f===1){cr(e,0),Na(e,i,0,!0);break}t:{switch(l=e,d=f,d){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Na(l,i,hi,!Ca);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=Kf+300-gt(),10<f)){if(Na(l,i,hi,!Ca),Pt(l,0,!0)!==0)break t;l.timeoutHandle=Fg(fg.bind(null,l,s,Wn,rc,Zf,i,hi,gs,rr,Ca,d,2,-0,0),f);break t}fg(l,s,Wn,rc,Zf,i,hi,gs,rr,Ca,d,0,-0,0)}}break}while(!0);Pi(e)}function fg(e,i,s,l,f,d,M,w,G,it,yt,Rt,st,lt){if(e.timeoutHandle=-1,Rt=i.subtreeFlags,(Rt&8192||(Rt&16785408)===16785408)&&(Bo={stylesheets:null,count:0,unsuspend:RS},ag(i),Rt=CS(),Rt!==null)){e.cancelPendingCommit=Rt(vg.bind(null,e,i,d,s,l,f,M,w,G,yt,1,st,lt)),Na(e,d,M,!it);return}vg(e,i,d,s,l,f,M,w,G)}function qy(e){for(var i=e;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var f=s[l],d=f.getSnapshot;f=f.value;try{if(!Zn(d(),f))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Na(e,i,s,l){i&=~jf,i&=~gs,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var d=31-qt(f),M=1<<d;l[d]=-1,f&=~M}s!==0&&Ct(e,s,i)}function oc(){return(Pe&6)===0?(Lo(0),!1):!0}function th(){if(Ee!==null){if(ze===0)var e=Ee.return;else e=Ee,ji=us=null,_f(e),er=null,Mo=0,e=Ee;for(;e!==null;)X0(e.alternate,e),e=e.return;Ee=null}}function cr(e,i){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,uS(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),th(),Ye=e,Ee=s=Wi(e.current,null),we=i,ze=0,$n=null,Ca=!1,sr=zt(e,i),Yf=!1,rr=hi=jf=gs=Da=nn=0,Wn=Do=null,Zf=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var f=31-qt(l),d=1<<f;i|=e[f],l&=~d}return na=i,Cl(),s}function hg(e,i){xe=null,B.H=jl,i===ho||i===Bl?(i=Cm(),ze=3):i===Am?(i=Cm(),ze=4):ze=i===D0?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,$n=i,Ee===null&&(nn=1,$l(e,oi(i,e.current)))}function dg(){var e=B.H;return B.H=jl,e===null?jl:e}function pg(){var e=B.A;return B.A=Xy,e}function eh(){nn=4,Ca||(we&4194048)!==we&&fi.current!==null||(sr=!0),(Da&134217727)===0&&(gs&134217727)===0||Ye===null||Na(Ye,we,hi,!1)}function nh(e,i,s){var l=Pe;Pe|=2;var f=dg(),d=pg();(Ye!==e||we!==i)&&(rc=null,cr(e,i)),i=!1;var M=nn;t:do try{if(ze!==0&&Ee!==null){var w=Ee,G=$n;switch(ze){case 8:th(),M=6;break t;case 3:case 2:case 9:case 6:fi.current===null&&(i=!0);var it=ze;if(ze=0,$n=null,ur(e,w,G,it),s&&sr){M=0;break t}break;default:it=ze,ze=0,$n=null,ur(e,w,G,it)}}Yy(),M=nn;break}catch(yt){hg(e,yt)}while(!0);return i&&e.shellSuspendCounter++,ji=us=null,Pe=l,B.H=f,B.A=d,Ee===null&&(Ye=null,we=0,Cl()),M}function Yy(){for(;Ee!==null;)mg(Ee)}function jy(e,i){var s=Pe;Pe|=2;var l=dg(),f=pg();Ye!==e||we!==i?(rc=null,sc=gt()+500,cr(e,i)):sr=zt(e,i);t:do try{if(ze!==0&&Ee!==null){i=Ee;var d=$n;e:switch(ze){case 1:ze=0,$n=null,ur(e,i,d,1);break;case 2:case 9:if(Rm(d)){ze=0,$n=null,gg(i);break}i=function(){ze!==2&&ze!==9||Ye!==e||(ze=7),Pi(e)},d.then(i,i);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Rm(d)?(ze=0,$n=null,gg(i)):(ze=0,$n=null,ur(e,i,d,7));break;case 5:var M=null;switch(Ee.tag){case 26:M=Ee.memoizedState;case 5:case 27:var w=Ee;if(!M||Qg(M)){ze=0,$n=null;var G=w.sibling;if(G!==null)Ee=G;else{var it=w.return;it!==null?(Ee=it,lc(it)):Ee=null}break e}}ze=0,$n=null,ur(e,i,d,5);break;case 6:ze=0,$n=null,ur(e,i,d,6);break;case 8:th(),nn=6;break t;default:throw Error(a(462))}}Zy();break}catch(yt){hg(e,yt)}while(!0);return ji=us=null,B.H=l,B.A=f,Pe=s,Ee!==null?0:(Ye=null,we=0,Cl(),nn)}function Zy(){for(;Ee!==null&&!vt();)mg(Ee)}function mg(e){var i=V0(e.alternate,e,na);e.memoizedProps=e.pendingProps,i===null?lc(e):Ee=i}function gg(e){var i=e,s=i.alternate;switch(i.tag){case 15:case 0:i=z0(s,i,i.pendingProps,i.type,void 0,we);break;case 11:i=z0(s,i,i.pendingProps,i.type.render,i.ref,we);break;case 5:_f(i);default:X0(s,i),i=Ee=_m(i,na),i=V0(s,i,na)}e.memoizedProps=e.pendingProps,i===null?lc(e):Ee=i}function ur(e,i,s,l){ji=us=null,_f(i),er=null,Mo=0;var f=i.return;try{if(By(e,f,i,s,we)){nn=1,$l(e,oi(s,e.current)),Ee=null;return}}catch(d){if(f!==null)throw Ee=f,d;nn=1,$l(e,oi(s,e.current)),Ee=null;return}i.flags&32768?(Ne||l===1?e=!0:sr||(we&536870912)!==0?e=!1:(Ca=e=!0,(l===2||l===9||l===3||l===6)&&(l=fi.current,l!==null&&l.tag===13&&(l.flags|=16384))),_g(i,e)):lc(i)}function lc(e){var i=e;do{if((i.flags&32768)!==0){_g(i,Ca);return}e=i.return;var s=Hy(i.alternate,i,na);if(s!==null){Ee=s;return}if(i=i.sibling,i!==null){Ee=i;return}Ee=i=e}while(i!==null);nn===0&&(nn=5)}function _g(e,i){do{var s=Gy(e.alternate,e);if(s!==null){s.flags&=32767,Ee=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(e=e.sibling,e!==null)){Ee=e;return}Ee=e=s}while(e!==null);nn=6,Ee=null}function vg(e,i,s,l,f,d,M,w,G){e.cancelPendingCommit=null;do cc();while(Rn!==0);if((Pe&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(d=i.lanes|i.childLanes,d|=Wu,Bt(e,s,d,M,w,G),e===Ye&&(Ee=Ye=null,we=0),or=i,La=e,lr=s,Qf=d,Jf=f,lg=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,$y(Lt,function(){return Eg(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,f=k.p,k.p=2,M=Pe,Pe|=4;try{Vy(e,i,s)}finally{Pe=M,k.p=f,B.T=l}}Rn=1,xg(),yg(),Sg()}}function xg(){if(Rn===1){Rn=0;var e=La,i=or,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var l=k.p;k.p=2;var f=Pe;Pe|=4;try{eg(i,e);var d=ph,M=om(e.containerInfo),w=d.focusedElem,G=d.selectionRange;if(M!==w&&w&&w.ownerDocument&&rm(w.ownerDocument.documentElement,w)){if(G!==null&&Hu(w)){var it=G.start,yt=G.end;if(yt===void 0&&(yt=it),"selectionStart"in w)w.selectionStart=it,w.selectionEnd=Math.min(yt,w.value.length);else{var Rt=w.ownerDocument||document,st=Rt&&Rt.defaultView||window;if(st.getSelection){var lt=st.getSelection(),he=w.textContent.length,ce=Math.min(G.start,he),He=G.end===void 0?ce:Math.min(G.end,he);!lt.extend&&ce>He&&(M=He,He=ce,ce=M);var J=sm(w,ce),j=sm(w,He);if(J&&j&&(lt.rangeCount!==1||lt.anchorNode!==J.node||lt.anchorOffset!==J.offset||lt.focusNode!==j.node||lt.focusOffset!==j.offset)){var nt=Rt.createRange();nt.setStart(J.node,J.offset),lt.removeAllRanges(),ce>He?(lt.addRange(nt),lt.extend(j.node,j.offset)):(nt.setEnd(j.node,j.offset),lt.addRange(nt))}}}}for(Rt=[],lt=w;lt=lt.parentNode;)lt.nodeType===1&&Rt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<Rt.length;w++){var Et=Rt[w];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}Sc=!!dh,ph=dh=null}finally{Pe=f,k.p=l,B.T=s}}e.current=i,Rn=2}}function yg(){if(Rn===2){Rn=0;var e=La,i=or,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var l=k.p;k.p=2;var f=Pe;Pe|=4;try{Q0(e,i.alternate,i)}finally{Pe=f,k.p=l,B.T=s}}Rn=3}}function Sg(){if(Rn===4||Rn===3){Rn=0,Nt();var e=La,i=or,s=lr,l=lg;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Rn=5:(Rn=0,or=La=null,Mg(e,e.pendingLanes));var f=e.pendingLanes;if(f===0&&(Ua=null),Oe(s),i=i.stateNode,Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(ft,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,f=k.p,k.p=2,B.T=null;try{for(var d=e.onRecoverableError,M=0;M<l.length;M++){var w=l[M];d(w.value,{componentStack:w.stack})}}finally{B.T=i,k.p=f}}(lr&3)!==0&&cc(),Pi(e),f=e.pendingLanes,(s&4194090)!==0&&(f&42)!==0?e===$f?Uo++:(Uo=0,$f=e):Uo=0,Lo(0)}}function Mg(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,uo(i)))}function cc(e){return xg(),yg(),Sg(),Eg()}function Eg(){if(Rn!==5)return!1;var e=La,i=Qf;Qf=0;var s=Oe(lr),l=B.T,f=k.p;try{k.p=32>s?32:s,B.T=null,s=Jf,Jf=null;var d=La,M=lr;if(Rn=0,or=La=null,lr=0,(Pe&6)!==0)throw Error(a(331));var w=Pe;if(Pe|=4,rg(d.current),ig(d,d.current,M,s),Pe=w,Lo(0,!1),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(ft,d)}catch{}return!0}finally{k.p=f,B.T=l,Mg(e,i)}}function bg(e,i,s){i=oi(s,i),i=Uf(e.stateNode,i,2),e=Ma(e,i,2),e!==null&&(Kt(e,2),Pi(e))}function We(e,i,s){if(e.tag===3)bg(e,e,s);else for(;i!==null;){if(i.tag===3){bg(i,e,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ua===null||!Ua.has(l))){e=oi(s,e),s=w0(2),l=Ma(i,s,2),l!==null&&(C0(s,l,i,e),Kt(l,2),Pi(l));break}}i=i.return}}function ih(e,i,s){var l=e.pingCache;if(l===null){l=e.pingCache=new Wy;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(s)||(Yf=!0,f.add(s),e=Ky.bind(null,e,i,s),i.then(e,e))}function Ky(e,i,s){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,Ye===e&&(we&s)===s&&(nn===4||nn===3&&(we&62914560)===we&&300>gt()-Kf?(Pe&2)===0&&cr(e,0):jf|=s,rr===we&&(rr=0)),Pi(e)}function Tg(e,i){i===0&&(i=Ot()),e=Ws(e,i),e!==null&&(Kt(e,i),Pi(e))}function Qy(e){var i=e.memoizedState,s=0;i!==null&&(s=i.retryLane),Tg(e,s)}function Jy(e,i){var s=0;switch(e.tag){case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(s=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),Tg(e,s)}function $y(e,i){return V(e,i)}var uc=null,fr=null,ah=!1,fc=!1,sh=!1,_s=0;function Pi(e){e!==fr&&e.next===null&&(fr===null?uc=fr=e:fr=fr.next=e),fc=!0,ah||(ah=!0,eS())}function Lo(e,i){if(!sh&&fc){sh=!0;do for(var s=!1,l=uc;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var d=0;else{var M=l.suspendedLanes,w=l.pingedLanes;d=(1<<31-qt(42|e)+1)-1,d&=f&~(M&~w),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,Cg(l,d))}else d=we,d=Pt(l,l===Ye?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||zt(l,d)||(s=!0,Cg(l,d));l=l.next}while(s);sh=!1}}function tS(){Ag()}function Ag(){fc=ah=!1;var e=0;_s!==0&&(cS()&&(e=_s),_s=0);for(var i=gt(),s=null,l=uc;l!==null;){var f=l.next,d=Rg(l,i);d===0?(l.next=null,s===null?uc=f:s.next=f,f===null&&(fr=s)):(s=l,(e!==0||(d&3)!==0)&&(fc=!0)),l=f}Lo(e)}function Rg(e,i){for(var s=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var M=31-qt(d),w=1<<M,G=f[M];G===-1?((w&s)===0||(w&l)!==0)&&(f[M]=Qt(w,i)):G<=i&&(e.expiredLanes|=w),d&=~w}if(i=Ye,s=we,s=Pt(e,e===i?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,s===0||e===i&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Tt(l),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||zt(e,s)){if(i=s&-s,i===e.callbackPriority)return i;switch(l!==null&&Tt(l),Oe(s)){case 2:case 8:s=Y;break;case 32:s=Lt;break;case 268435456:s=L;break;default:s=Lt}return l=wg.bind(null,e),s=V(s,l),e.callbackPriority=i,e.callbackNode=s,i}return l!==null&&l!==null&&Tt(l),e.callbackPriority=2,e.callbackNode=null,2}function wg(e,i){if(Rn!==0&&Rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(cc()&&e.callbackNode!==s)return null;var l=we;return l=Pt(e,e===Ye?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(ug(e,l,i),Rg(e,gt()),e.callbackNode!=null&&e.callbackNode===s?wg.bind(null,e):null)}function Cg(e,i){if(cc())return null;ug(e,i,!0)}function eS(){fS(function(){(Pe&6)!==0?V(Ut,tS):Ag()})}function rh(){return _s===0&&(_s=W()),_s}function Dg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ml(""+e)}function Ug(e,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,e.id&&s.setAttribute("form",e.id),i.parentNode.insertBefore(s,i),e=new FormData(e),s.parentNode.removeChild(s),e}function nS(e,i,s,l,f){if(i==="submit"&&s&&s.stateNode===f){var d=Dg((f[$e]||null).action),M=l.submitter;M&&(i=(i=M[$e]||null)?Dg(i.formAction):M.getAttribute("formAction"),i!==null&&(d=i,M=null));var w=new Al("action","action",null,l,f);e.push({event:w,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(_s!==0){var G=M?Ug(f,M):new FormData(f);Af(s,{pending:!0,data:G,method:f.method,action:d},null,G)}}else typeof d=="function"&&(w.preventDefault(),G=M?Ug(f,M):new FormData(f),Af(s,{pending:!0,data:G,method:f.method,action:d},d,G))},currentTarget:f}]})}}for(var oh=0;oh<Xu.length;oh++){var lh=Xu[oh],iS=lh.toLowerCase(),aS=lh[0].toUpperCase()+lh.slice(1);Si(iS,"on"+aS)}Si(um,"onAnimationEnd"),Si(fm,"onAnimationIteration"),Si(hm,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(Sy,"onTransitionRun"),Si(My,"onTransitionStart"),Si(Ey,"onTransitionCancel"),Si(dm,"onTransitionEnd"),K("onMouseEnter",["mouseout","mouseover"]),K("onMouseLeave",["mouseout","mouseover"]),K("onPointerEnter",["pointerout","pointerover"]),K("onPointerLeave",["pointerout","pointerover"]),D("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),D("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),D("onBeforeInput",["compositionend","keypress","textInput","paste"]),D("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),D("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),D("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var No="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(No));function Lg(e,i){i=(i&4)!==0;for(var s=0;s<e.length;s++){var l=e[s],f=l.event;l=l.listeners;t:{var d=void 0;if(i)for(var M=l.length-1;0<=M;M--){var w=l[M],G=w.instance,it=w.currentTarget;if(w=w.listener,G!==d&&f.isPropagationStopped())break t;d=w,f.currentTarget=it;try{d(f)}catch(yt){Jl(yt)}f.currentTarget=null,d=G}else for(M=0;M<l.length;M++){if(w=l[M],G=w.instance,it=w.currentTarget,w=w.listener,G!==d&&f.isPropagationStopped())break t;d=w,f.currentTarget=it;try{d(f)}catch(yt){Jl(yt)}f.currentTarget=null,d=G}}}}function be(e,i){var s=i[Ps];s===void 0&&(s=i[Ps]=new Set);var l=e+"__bubble";s.has(l)||(Ng(i,e,2,!1),s.add(l))}function ch(e,i,s){var l=0;i&&(l|=4),Ng(s,e,l,i)}var hc="_reactListening"+Math.random().toString(36).slice(2);function uh(e){if(!e[hc]){e[hc]=!0,yl.forEach(function(s){s!=="selectionchange"&&(sS.has(s)||ch(s,!1,e),ch(s,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[hc]||(i[hc]=!0,ch("selectionchange",!1,i))}}function Ng(e,i,s,l){switch(i_(i)){case 2:var f=LS;break;case 8:f=NS;break;default:f=bh}s=f.bind(null,i,s,e),f=void 0,!Uu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,s,{capture:!0,passive:f}):e.addEventListener(i,s,!0):f!==void 0?e.addEventListener(i,s,{passive:f}):e.addEventListener(i,s,!1)}function fh(e,i,s,l,f){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var w=l.stateNode.containerInfo;if(w===f)break;if(M===4)for(M=l.return;M!==null;){var G=M.tag;if((G===3||G===4)&&M.stateNode.containerInfo===f)return;M=M.return}for(;w!==null;){if(M=ki(w),M===null)return;if(G=M.tag,G===5||G===6||G===26||G===27){l=d=M;continue t}w=w.parentNode}}l=l.return}Hp(function(){var it=d,yt=Cu(s),Rt=[];t:{var st=pm.get(e);if(st!==void 0){var lt=Al,he=e;switch(e){case"keypress":if(bl(s)===0)break t;case"keydown":case"keyup":lt=$x;break;case"focusin":he="focus",lt=Pu;break;case"focusout":he="blur",lt=Pu;break;case"beforeblur":case"afterblur":lt=Pu;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=kp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Gx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=ny;break;case um:case fm:case hm:lt=Xx;break;case dm:lt=ay;break;case"scroll":case"scrollend":lt=Fx;break;case"wheel":lt=ry;break;case"copy":case"cut":case"paste":lt=qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Wp;break;case"toggle":case"beforetoggle":lt=ly}var ce=(i&4)!==0,He=!ce&&(e==="scroll"||e==="scrollend"),J=ce?st!==null?st+"Capture":null:st;ce=[];for(var j=it,nt;j!==null;){var Et=j;if(nt=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||nt===null||J===null||(Et=Qr(j,J),Et!=null&&ce.push(Oo(j,Et,nt))),He)break;j=j.return}0<ce.length&&(st=new lt(st,he,null,s,yt),Rt.push({event:st,listeners:ce}))}}if((i&7)===0){t:{if(st=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",st&&s!==wu&&(he=s.relatedTarget||s.fromElement)&&(ki(he)||he[Ci]))break t;if((lt||st)&&(st=yt.window===yt?yt:(st=yt.ownerDocument)?st.defaultView||st.parentWindow:window,lt?(he=s.relatedTarget||s.toElement,lt=it,he=he?ki(he):null,he!==null&&(He=c(he),ce=he.tag,he!==He||ce!==5&&ce!==27&&ce!==6)&&(he=null)):(lt=null,he=it),lt!==he)){if(ce=kp,Et="onMouseLeave",J="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(ce=Wp,Et="onPointerLeave",J="onPointerEnter",j="pointer"),He=lt==null?st:es(lt),nt=he==null?st:es(he),st=new ce(Et,j+"leave",lt,s,yt),st.target=He,st.relatedTarget=nt,Et=null,ki(yt)===it&&(ce=new ce(J,j+"enter",he,s,yt),ce.target=nt,ce.relatedTarget=He,Et=ce),He=Et,lt&&he)e:{for(ce=lt,J=he,j=0,nt=ce;nt;nt=hr(nt))j++;for(nt=0,Et=J;Et;Et=hr(Et))nt++;for(;0<j-nt;)ce=hr(ce),j--;for(;0<nt-j;)J=hr(J),nt--;for(;j--;){if(ce===J||J!==null&&ce===J.alternate)break e;ce=hr(ce),J=hr(J)}ce=null}else ce=null;lt!==null&&Og(Rt,st,lt,ce,!1),he!==null&&He!==null&&Og(Rt,He,he,ce,!0)}}t:{if(st=it?es(it):window,lt=st.nodeName&&st.nodeName.toLowerCase(),lt==="select"||lt==="input"&&st.type==="file")var ee=$p;else if(Qp(st))if(tm)ee=vy;else{ee=gy;var Se=my}else lt=st.nodeName,!lt||lt.toLowerCase()!=="input"||st.type!=="checkbox"&&st.type!=="radio"?it&&Ru(it.elementType)&&(ee=$p):ee=_y;if(ee&&(ee=ee(e,it))){Jp(Rt,ee,s,yt);break t}Se&&Se(e,st,it),e==="focusout"&&it&&st.type==="number"&&it.memoizedProps.value!=null&&Un(st,"number",st.value)}switch(Se=it?es(it):window,e){case"focusin":(Qp(Se)||Se.contentEditable==="true")&&(Vs=Se,Gu=it,so=null);break;case"focusout":so=Gu=Vs=null;break;case"mousedown":Vu=!0;break;case"contextmenu":case"mouseup":case"dragend":Vu=!1,lm(Rt,s,yt);break;case"selectionchange":if(yy)break;case"keydown":case"keyup":lm(Rt,s,yt)}var se;if(Iu)t:{switch(e){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else Gs?Zp(e,s)&&(fe="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(fe="onCompositionStart");fe&&(qp&&s.locale!=="ko"&&(Gs||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&Gs&&(se=Gp()):(va=yt,Lu="value"in va?va.value:va.textContent,Gs=!0)),Se=dc(it,fe),0<Se.length&&(fe=new Xp(fe,e,null,s,yt),Rt.push({event:fe,listeners:Se}),se?fe.data=se:(se=Kp(s),se!==null&&(fe.data=se)))),(se=uy?fy(e,s):hy(e,s))&&(fe=dc(it,"onBeforeInput"),0<fe.length&&(Se=new Xp("onBeforeInput","beforeinput",null,s,yt),Rt.push({event:Se,listeners:fe}),Se.data=se)),nS(Rt,e,it,s,yt)}Lg(Rt,i)})}function Oo(e,i,s){return{instance:e,listener:i,currentTarget:s}}function dc(e,i){for(var s=i+"Capture",l=[];e!==null;){var f=e,d=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||d===null||(f=Qr(e,s),f!=null&&l.unshift(Oo(e,f,d)),f=Qr(e,i),f!=null&&l.push(Oo(e,f,d))),e.tag===3)return l;e=e.return}return[]}function hr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Og(e,i,s,l,f){for(var d=i._reactName,M=[];s!==null&&s!==l;){var w=s,G=w.alternate,it=w.stateNode;if(w=w.tag,G!==null&&G===l)break;w!==5&&w!==26&&w!==27||it===null||(G=it,f?(it=Qr(s,d),it!=null&&M.unshift(Oo(s,it,G))):f||(it=Qr(s,d),it!=null&&M.push(Oo(s,it,G)))),s=s.return}M.length!==0&&e.push({event:i,listeners:M})}var rS=/\r\n?/g,oS=/\u0000|\uFFFD/g;function Pg(e){return(typeof e=="string"?e:""+e).replace(rS,`
`).replace(oS,"")}function zg(e,i){return i=Pg(i),Pg(e)===i}function pc(){}function Fe(e,i,s,l,f,d){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||Gn(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&Gn(e,""+l);break;case"className":Jt(e,"class",l);break;case"tabIndex":Jt(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Jt(e,s,l);break;case"style":Bp(e,l,d);break;case"data":if(i!=="object"){Jt(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){e.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ml(""+l),e.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(i!=="input"&&Fe(e,i,"name",f.name,f,null),Fe(e,i,"formEncType",f.formEncType,f,null),Fe(e,i,"formMethod",f.formMethod,f,null),Fe(e,i,"formTarget",f.formTarget,f,null)):(Fe(e,i,"encType",f.encType,f,null),Fe(e,i,"method",f.method,f,null),Fe(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ml(""+l),e.setAttribute(s,l);break;case"onClick":l!=null&&(e.onclick=pc);break;case"onScroll":l!=null&&be("scroll",e);break;case"onScrollEnd":l!=null&&be("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}s=Ml(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""+l):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":l===!0?e.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,l):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(s,l):e.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(s):e.setAttribute(s,l);break;case"popover":be("beforetoggle",e),be("toggle",e),Wt(e,"popover",l);break;case"xlinkActuate":Yt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Yt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Yt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Yt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Yt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Yt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Wt(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=Ix.get(s)||s,Wt(e,s,l))}}function hh(e,i,s,l,f,d){switch(s){case"style":Bp(e,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof l=="string"?Gn(e,l):(typeof l=="number"||typeof l=="bigint")&&Gn(e,""+l);break;case"onScroll":l!=null&&be("scroll",e);break;case"onScrollEnd":l!=null&&be("scrollend",e);break;case"onClick":l!=null&&(e.onclick=pc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Sl.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(f=s.endsWith("Capture"),i=s.slice(2,f?s.length-7:void 0),d=e[$e]||null,d=d!=null?d[s]:null,typeof d=="function"&&e.removeEventListener(i,d,f),typeof l=="function")){typeof d!="function"&&d!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(i,l,f);break t}s in e?e[s]=l:l===!0?e.setAttribute(s,""):Wt(e,s,l)}}}function wn(e,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",e),be("load",e);var l=!1,f=!1,d;for(d in s)if(s.hasOwnProperty(d)){var M=s[d];if(M!=null)switch(d){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Fe(e,i,d,M,s,null)}}f&&Fe(e,i,"srcSet",s.srcSet,s,null),l&&Fe(e,i,"src",s.src,s,null);return;case"input":be("invalid",e);var w=d=M=f=null,G=null,it=null;for(l in s)if(s.hasOwnProperty(l)){var yt=s[l];if(yt!=null)switch(l){case"name":f=yt;break;case"type":M=yt;break;case"checked":G=yt;break;case"defaultChecked":it=yt;break;case"value":d=yt;break;case"defaultValue":w=yt;break;case"children":case"dangerouslySetInnerHTML":if(yt!=null)throw Error(a(137,i));break;default:Fe(e,i,l,yt,s,null)}}In(e,d,w,G,it,M,f,!1),Me(e);return;case"select":be("invalid",e),l=M=d=null;for(f in s)if(s.hasOwnProperty(f)&&(w=s[f],w!=null))switch(f){case"value":d=w;break;case"defaultValue":M=w;break;case"multiple":l=w;default:Fe(e,i,f,w,s,null)}i=d,s=M,e.multiple=!!l,i!=null?tn(e,!!l,i,!1):s!=null&&tn(e,!!l,s,!0);return;case"textarea":be("invalid",e),d=f=l=null;for(M in s)if(s.hasOwnProperty(M)&&(w=s[M],w!=null))switch(M){case"value":l=w;break;case"defaultValue":f=w;break;case"children":d=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(a(91));break;default:Fe(e,i,M,w,s,null)}Bs(e,l,f,d),Me(e);return;case"option":for(G in s)if(s.hasOwnProperty(G)&&(l=s[G],l!=null))switch(G){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Fe(e,i,G,l,s,null)}return;case"dialog":be("beforetoggle",e),be("toggle",e),be("cancel",e),be("close",e);break;case"iframe":case"object":be("load",e);break;case"video":case"audio":for(l=0;l<No.length;l++)be(No[l],e);break;case"image":be("error",e),be("load",e);break;case"details":be("toggle",e);break;case"embed":case"source":case"link":be("error",e),be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in s)if(s.hasOwnProperty(it)&&(l=s[it],l!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Fe(e,i,it,l,s,null)}return;default:if(Ru(i)){for(yt in s)s.hasOwnProperty(yt)&&(l=s[yt],l!==void 0&&hh(e,i,yt,l,s,void 0));return}}for(w in s)s.hasOwnProperty(w)&&(l=s[w],l!=null&&Fe(e,i,w,l,s,null))}function lS(e,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,d=null,M=null,w=null,G=null,it=null,yt=null;for(lt in s){var Rt=s[lt];if(s.hasOwnProperty(lt)&&Rt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":G=Rt;default:l.hasOwnProperty(lt)||Fe(e,i,lt,null,l,Rt)}}for(var st in l){var lt=l[st];if(Rt=s[st],l.hasOwnProperty(st)&&(lt!=null||Rt!=null))switch(st){case"type":d=lt;break;case"name":f=lt;break;case"checked":it=lt;break;case"defaultChecked":yt=lt;break;case"value":M=lt;break;case"defaultValue":w=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(a(137,i));break;default:lt!==Rt&&Fe(e,i,st,lt,l,Rt)}}Xe(e,M,w,G,it,yt,d,f);return;case"select":lt=M=w=st=null;for(d in s)if(G=s[d],s.hasOwnProperty(d)&&G!=null)switch(d){case"value":break;case"multiple":lt=G;default:l.hasOwnProperty(d)||Fe(e,i,d,null,l,G)}for(f in l)if(d=l[f],G=s[f],l.hasOwnProperty(f)&&(d!=null||G!=null))switch(f){case"value":st=d;break;case"defaultValue":w=d;break;case"multiple":M=d;default:d!==G&&Fe(e,i,f,d,l,G)}i=w,s=M,l=lt,st!=null?tn(e,!!s,st,!1):!!l!=!!s&&(i!=null?tn(e,!!s,i,!0):tn(e,!!s,s?[]:"",!1));return;case"textarea":lt=st=null;for(w in s)if(f=s[w],s.hasOwnProperty(w)&&f!=null&&!l.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Fe(e,i,w,null,l,f)}for(M in l)if(f=l[M],d=s[M],l.hasOwnProperty(M)&&(f!=null||d!=null))switch(M){case"value":st=f;break;case"defaultValue":lt=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==d&&Fe(e,i,M,f,l,d)}Tn(e,st,lt);return;case"option":for(var he in s)if(st=s[he],s.hasOwnProperty(he)&&st!=null&&!l.hasOwnProperty(he))switch(he){case"selected":e.selected=!1;break;default:Fe(e,i,he,null,l,st)}for(G in l)if(st=l[G],lt=s[G],l.hasOwnProperty(G)&&st!==lt&&(st!=null||lt!=null))switch(G){case"selected":e.selected=st&&typeof st!="function"&&typeof st!="symbol";break;default:Fe(e,i,G,st,l,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ce in s)st=s[ce],s.hasOwnProperty(ce)&&st!=null&&!l.hasOwnProperty(ce)&&Fe(e,i,ce,null,l,st);for(it in l)if(st=l[it],lt=s[it],l.hasOwnProperty(it)&&st!==lt&&(st!=null||lt!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(a(137,i));break;default:Fe(e,i,it,st,l,lt)}return;default:if(Ru(i)){for(var He in s)st=s[He],s.hasOwnProperty(He)&&st!==void 0&&!l.hasOwnProperty(He)&&hh(e,i,He,void 0,l,st);for(yt in l)st=l[yt],lt=s[yt],!l.hasOwnProperty(yt)||st===lt||st===void 0&&lt===void 0||hh(e,i,yt,st,l,lt);return}}for(var J in s)st=s[J],s.hasOwnProperty(J)&&st!=null&&!l.hasOwnProperty(J)&&Fe(e,i,J,null,l,st);for(Rt in l)st=l[Rt],lt=s[Rt],!l.hasOwnProperty(Rt)||st===lt||st==null&&lt==null||Fe(e,i,Rt,st,l,lt)}var dh=null,ph=null;function mc(e){return e.nodeType===9?e:e.ownerDocument}function Ig(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Bg(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function mh(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var gh=null;function cS(){var e=window.event;return e&&e.type==="popstate"?e===gh?!1:(gh=e,!0):(gh=null,!1)}var Fg=typeof setTimeout=="function"?setTimeout:void 0,uS=typeof clearTimeout=="function"?clearTimeout:void 0,Hg=typeof Promise=="function"?Promise:void 0,fS=typeof queueMicrotask=="function"?queueMicrotask:typeof Hg<"u"?function(e){return Hg.resolve(null).then(e).catch(hS)}:Fg;function hS(e){setTimeout(function(){throw e})}function Oa(e){return e==="head"}function Gg(e,i){var s=i,l=0,f=0;do{var d=s.nextSibling;if(e.removeChild(s),d&&d.nodeType===8)if(s=d.data,s==="/$"){if(0<l&&8>l){s=l;var M=e.ownerDocument;if(s&1&&Po(M.documentElement),s&2&&Po(M.body),s&4)for(s=M.head,Po(s),M=s.firstChild;M;){var w=M.nextSibling,G=M.nodeName;M[Di]||G==="SCRIPT"||G==="STYLE"||G==="LINK"&&M.rel.toLowerCase()==="stylesheet"||s.removeChild(M),M=w}}if(f===0){e.removeChild(d),ko(i);return}f--}else s==="$"||s==="$?"||s==="$!"?f++:l=s.charCodeAt(0)-48;else l=0;s=d}while(s);ko(i)}function _h(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":_h(s),Is(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function dS(e,i,s,l){for(;e.nodeType===1;){var f=s;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Di])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var d=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=Ei(e.nextSibling),e===null)break}return null}function pS(e,i,s){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=Ei(e.nextSibling),e===null))return null;return e}function vh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function mS(e,i){var s=e.ownerDocument;if(e.data!=="$?"||s.readyState==="complete")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ei(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return e}var xh=null;function Vg(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return e;i--}else s==="/$"&&i++}e=e.previousSibling}return null}function kg(e,i,s){switch(i=mc(s),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function Po(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Is(e)}var di=new Map,Xg=new Set;function gc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ia=k.d;k.d={f:gS,r:_S,D:vS,C:xS,L:yS,m:SS,X:ES,S:MS,M:bS};function gS(){var e=ia.f(),i=oc();return e||i}function _S(e){var i=ga(e);i!==null&&i.tag===5&&i.type==="form"?u0(i):ia.r(e)}var dr=typeof document>"u"?null:document;function Wg(e,i,s){var l=dr;if(l&&typeof i=="string"&&i){var f=xn(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof s=="string"&&(f+='[crossorigin="'+s+'"]'),Xg.has(f)||(Xg.add(f),e={rel:e,crossOrigin:s,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),wn(i,"link",e),ln(i),l.head.appendChild(i)))}}function vS(e){ia.D(e),Wg("dns-prefetch",e,null)}function xS(e,i){ia.C(e,i),Wg("preconnect",e,i)}function yS(e,i,s){ia.L(e,i,s);var l=dr;if(l&&e&&i){var f='link[rel="preload"][as="'+xn(i)+'"]';i==="image"&&s&&s.imageSrcSet?(f+='[imagesrcset="'+xn(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(f+='[imagesizes="'+xn(s.imageSizes)+'"]')):f+='[href="'+xn(e)+'"]';var d=f;switch(i){case"style":d=pr(e);break;case"script":d=mr(e)}di.has(d)||(e=g({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:e,as:i},s),di.set(d,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(zo(d))||i==="script"&&l.querySelector(Io(d))||(i=l.createElement("link"),wn(i,"link",e),ln(i),l.head.appendChild(i)))}}function SS(e,i){ia.m(e,i);var s=dr;if(s&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+xn(l)+'"][href="'+xn(e)+'"]',d=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=mr(e)}if(!di.has(d)&&(e=g({rel:"modulepreload",href:e},i),di.set(d,e),s.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Io(d)))return}l=s.createElement("link"),wn(l,"link",e),ln(l),s.head.appendChild(l)}}}function MS(e,i,s){ia.S(e,i,s);var l=dr;if(l&&e){var f=_a(l).hoistableStyles,d=pr(e);i=i||"default";var M=f.get(d);if(!M){var w={loading:0,preload:null};if(M=l.querySelector(zo(d)))w.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":i},s),(s=di.get(d))&&yh(e,s);var G=M=l.createElement("link");ln(G),wn(G,"link",e),G._p=new Promise(function(it,yt){G.onload=it,G.onerror=yt}),G.addEventListener("load",function(){w.loading|=1}),G.addEventListener("error",function(){w.loading|=2}),w.loading|=4,_c(M,i,l)}M={type:"stylesheet",instance:M,count:1,state:w},f.set(d,M)}}}function ES(e,i){ia.X(e,i);var s=dr;if(s&&e){var l=_a(s).hoistableScripts,f=mr(e),d=l.get(f);d||(d=s.querySelector(Io(f)),d||(e=g({src:e,async:!0},i),(i=di.get(f))&&Sh(e,i),d=s.createElement("script"),ln(d),wn(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(f,d))}}function bS(e,i){ia.M(e,i);var s=dr;if(s&&e){var l=_a(s).hoistableScripts,f=mr(e),d=l.get(f);d||(d=s.querySelector(Io(f)),d||(e=g({src:e,async:!0,type:"module"},i),(i=di.get(f))&&Sh(e,i),d=s.createElement("script"),ln(d),wn(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(f,d))}}function qg(e,i,s,l){var f=(f=xt.current)?gc(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=pr(s.href),s=_a(f).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=pr(s.href);var d=_a(f).hoistableStyles,M=d.get(e);if(M||(f=f.ownerDocument||f,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,M),(d=f.querySelector(zo(e)))&&!d._p&&(M.instance=d,M.state.loading=5),di.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},di.set(e,s),d||TS(f,e,s,M.state))),i&&l===null)throw Error(a(528,""));return M}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=mr(s),s=_a(f).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function pr(e){return'href="'+xn(e)+'"'}function zo(e){return'link[rel="stylesheet"]['+e+"]"}function Yg(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function TS(e,i,s,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),wn(i,"link",s),ln(i),e.head.appendChild(i))}function mr(e){return'[src="'+xn(e)+'"]'}function Io(e){return"script[async]"+e}function jg(e,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+xn(s.href)+'"]');if(l)return i.instance=l,ln(l),l;var f=g({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ln(l),wn(l,"style",f),_c(l,s.precedence,e),i.instance=l;case"stylesheet":f=pr(s.href);var d=e.querySelector(zo(f));if(d)return i.state.loading|=4,i.instance=d,ln(d),d;l=Yg(s),(f=di.get(f))&&yh(l,f),d=(e.ownerDocument||e).createElement("link"),ln(d);var M=d;return M._p=new Promise(function(w,G){M.onload=w,M.onerror=G}),wn(d,"link",l),i.state.loading|=4,_c(d,s.precedence,e),i.instance=d;case"script":return d=mr(s.src),(f=e.querySelector(Io(d)))?(i.instance=f,ln(f),f):(l=s,(f=di.get(d))&&(l=g({},s),Sh(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),ln(f),wn(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,_c(l,s.precedence,e));return i.instance}function _c(e,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,d=f,M=0;M<l.length;M++){var w=l[M];if(w.dataset.precedence===i)d=w;else if(d!==f)break}d?d.parentNode.insertBefore(e,d.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(e,i.firstChild))}function yh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function Sh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var vc=null;function Zg(e,i,s){if(vc===null){var l=new Map,f=vc=new Map;f.set(s,l)}else f=vc,l=f.get(s),l||(l=new Map,f.set(s,l));if(l.has(e))return l;for(l.set(e,null),s=s.getElementsByTagName(e),f=0;f<s.length;f++){var d=s[f];if(!(d[Di]||d[dn]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var M=d.getAttribute(i)||"";M=e+M;var w=l.get(M);w?w.push(d):l.set(M,[d])}}return l}function Kg(e,i,s){e=e.ownerDocument||e,e.head.insertBefore(s,i==="title"?e.querySelector("head > title"):null)}function AS(e,i,s){if(s===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Qg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Bo=null;function RS(){}function wS(e,i,s){if(Bo===null)throw Error(a(475));var l=Bo;if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var f=pr(s.href),d=e.querySelector(zo(f));if(d){e=d._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=xc.bind(l),e.then(l,l)),i.state.loading|=4,i.instance=d,ln(d);return}d=e.ownerDocument||e,s=Yg(s),(f=di.get(f))&&yh(s,f),d=d.createElement("link"),ln(d);var M=d;M._p=new Promise(function(w,G){M.onload=w,M.onerror=G}),wn(d,"link",s),i.instance=d}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(l.count++,i=xc.bind(l),e.addEventListener("load",i),e.addEventListener("error",i))}}function CS(){if(Bo===null)throw Error(a(475));var e=Bo;return e.stylesheets&&e.count===0&&Mh(e,e.stylesheets),0<e.count?function(i){var s=setTimeout(function(){if(e.stylesheets&&Mh(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(s)}}:null}function xc(){if(this.count--,this.count===0){if(this.stylesheets)Mh(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var yc=null;function Mh(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,yc=new Map,i.forEach(DS,e),yc=null,xc.call(e))}function DS(e,i){if(!(i.state.loading&4)){var s=yc.get(e);if(s)var l=s.get(null);else{s=new Map,yc.set(e,s);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<f.length;d++){var M=f[d];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(s.set(M.dataset.precedence,M),l=M)}l&&s.set(null,l)}f=i.instance,M=f.getAttribute("data-precedence"),d=s.get(M)||l,d===l&&s.set(null,f),s.set(M,f),this.count++,l=xc.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),d?d.parentNode.insertBefore(f,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var Fo={$$typeof:U,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function US(e,i,s,l,f,d,M,w){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=It(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=It(0),this.hiddenUpdates=It(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=d,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=w,this.incompleteTransitions=new Map}function Jg(e,i,s,l,f,d,M,w,G,it,yt,Rt){return e=new US(e,i,s,M,w,G,it,Rt),i=1,d===!0&&(i|=24),d=Kn(3,null,null,i),e.current=d,d.stateNode=e,i=nf(),i.refCount++,e.pooledCache=i,i.refCount++,d.memoizedState={element:l,isDehydrated:s,cache:i},of(d),e}function $g(e){return e?(e=qs,e):qs}function t_(e,i,s,l,f,d){f=$g(f),l.context===null?l.context=f:l.pendingContext=f,l=Sa(i),l.payload={element:s},d=d===void 0?null:d,d!==null&&(l.callback=d),s=Ma(e,l,i),s!==null&&(ei(s,e,i),mo(s,e,i))}function e_(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<i?s:i}}function Eh(e,i){e_(e,i),(e=e.alternate)&&e_(e,i)}function n_(e){if(e.tag===13){var i=Ws(e,67108864);i!==null&&ei(i,e,67108864),Eh(e,67108864)}}var Sc=!0;function LS(e,i,s,l){var f=B.T;B.T=null;var d=k.p;try{k.p=2,bh(e,i,s,l)}finally{k.p=d,B.T=f}}function NS(e,i,s,l){var f=B.T;B.T=null;var d=k.p;try{k.p=8,bh(e,i,s,l)}finally{k.p=d,B.T=f}}function bh(e,i,s,l){if(Sc){var f=Th(l);if(f===null)fh(e,i,l,Mc,s),a_(e,l);else if(PS(f,e,i,s,l))l.stopPropagation();else if(a_(e,l),i&4&&-1<OS.indexOf(e)){for(;f!==null;){var d=ga(f);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var M=At(d.pendingLanes);if(M!==0){var w=d;for(w.pendingLanes|=2,w.entangledLanes|=2;M;){var G=1<<31-qt(M);w.entanglements[1]|=G,M&=~G}Pi(d),(Pe&6)===0&&(sc=gt()+500,Lo(0))}}break;case 13:w=Ws(d,2),w!==null&&ei(w,d,2),oc(),Eh(d,2)}if(d=Th(l),d===null&&fh(e,i,l,Mc,s),d===f)break;f=d}f!==null&&l.stopPropagation()}else fh(e,i,l,null,s)}}function Th(e){return e=Cu(e),Ah(e)}var Mc=null;function Ah(e){if(Mc=null,e=ki(e),e!==null){var i=c(e);if(i===null)e=null;else{var s=i.tag;if(s===13){if(e=u(i),e!==null)return e;e=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Mc=e,null}function i_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kt()){case Ut:return 2;case Y:return 8;case Lt:case $t:return 32;case L:return 268435456;default:return 32}default:return 32}}var Rh=!1,Pa=null,za=null,Ia=null,Ho=new Map,Go=new Map,Ba=[],OS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function a_(e,i){switch(e){case"focusin":case"focusout":Pa=null;break;case"dragenter":case"dragleave":za=null;break;case"mouseover":case"mouseout":Ia=null;break;case"pointerover":case"pointerout":Ho.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Go.delete(i.pointerId)}}function Vo(e,i,s,l,f,d){return e===null||e.nativeEvent!==d?(e={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:d,targetContainers:[f]},i!==null&&(i=ga(i),i!==null&&n_(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function PS(e,i,s,l,f){switch(i){case"focusin":return Pa=Vo(Pa,e,i,s,l,f),!0;case"dragenter":return za=Vo(za,e,i,s,l,f),!0;case"mouseover":return Ia=Vo(Ia,e,i,s,l,f),!0;case"pointerover":var d=f.pointerId;return Ho.set(d,Vo(Ho.get(d)||null,e,i,s,l,f)),!0;case"gotpointercapture":return d=f.pointerId,Go.set(d,Vo(Go.get(d)||null,e,i,s,l,f)),!0}return!1}function s_(e){var i=ki(e.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){e.blockedOn=i,xi(e.priority,function(){if(s.tag===13){var l=ti();l=de(l);var f=Ws(s,l);f!==null&&ei(f,s,l),Eh(s,l)}});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ec(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var s=Th(e.nativeEvent);if(s===null){s=e.nativeEvent;var l=new s.constructor(s.type,s);wu=l,s.target.dispatchEvent(l),wu=null}else return i=ga(s),i!==null&&n_(i),e.blockedOn=s,!1;i.shift()}return!0}function r_(e,i,s){Ec(e)&&s.delete(i)}function zS(){Rh=!1,Pa!==null&&Ec(Pa)&&(Pa=null),za!==null&&Ec(za)&&(za=null),Ia!==null&&Ec(Ia)&&(Ia=null),Ho.forEach(r_),Go.forEach(r_)}function bc(e,i){e.blockedOn===i&&(e.blockedOn=null,Rh||(Rh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,zS)))}var Tc=null;function o_(e){Tc!==e&&(Tc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Tc===e&&(Tc=null);for(var i=0;i<e.length;i+=3){var s=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(Ah(l||s)===null)continue;break}var d=ga(s);d!==null&&(e.splice(i,3),i-=3,Af(d,{pending:!0,data:f,method:s.method,action:l},l,f))}}))}function ko(e){function i(G){return bc(G,e)}Pa!==null&&bc(Pa,e),za!==null&&bc(za,e),Ia!==null&&bc(Ia,e),Ho.forEach(i),Go.forEach(i);for(var s=0;s<Ba.length;s++){var l=Ba[s];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ba.length&&(s=Ba[0],s.blockedOn===null);)s_(s),s.blockedOn===null&&Ba.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var f=s[l],d=s[l+1],M=f[$e]||null;if(typeof d=="function")M||o_(s);else if(M){var w=null;if(d&&d.hasAttribute("formAction")){if(f=d,M=d[$e]||null)w=M.formAction;else if(Ah(f)!==null)continue}else w=M.action;typeof w=="function"?s[l+1]=w:(s.splice(l,3),l-=3),o_(s)}}}function wh(e){this._internalRoot=e}Ac.prototype.render=wh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=ti();t_(s,l,e,i,null,null)},Ac.prototype.unmount=wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;t_(e.current,2,null,e,null,null),oc(),i[Ci]=null}};function Ac(e){this._internalRoot=e}Ac.prototype.unstable_scheduleHydration=function(e){if(e){var i=Ce();e={blockedOn:null,target:e,priority:i};for(var s=0;s<Ba.length&&i!==0&&i<Ba[s].priority;s++);Ba.splice(s,0,e),s===0&&s_(e)}};var l_=t.version;if(l_!=="19.1.1")throw Error(a(527,l_,"19.1.1"));k.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(i),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var IS={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Rc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Rc.isDisabled&&Rc.supportsFiber)try{ft=Rc.inject(IS),Mt=Rc}catch{}}return Wo.createRoot=function(e,i){if(!o(e))throw Error(a(299));var s=!1,l="",f=b0,d=T0,M=A0,w=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(d=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(w=i.unstable_transitionCallbacks)),i=Jg(e,1,!1,null,null,s,l,f,d,M,w,null),e[Ci]=i.current,uh(e),new wh(i)},Wo.hydrateRoot=function(e,i,s){if(!o(e))throw Error(a(299));var l=!1,f="",d=b0,M=T0,w=A0,G=null,it=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(M=s.onCaughtError),s.onRecoverableError!==void 0&&(w=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(G=s.unstable_transitionCallbacks),s.formState!==void 0&&(it=s.formState)),i=Jg(e,1,!0,i,s??null,l,f,d,M,w,G,it),i.context=$g(null),s=i.current,l=ti(),l=de(l),f=Sa(l),f.callback=null,Ma(s,f,l),s=l,i.current.lanes=s,Kt(i,s),Pi(i),e[Ci]=i.current,uh(e),new Ac(i)},Wo.version="19.1.1",Wo}var x_;function ZS(){if(x_)return Uh.exports;x_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Uh.exports=jS(),Uh.exports}var KS=ZS();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Gv=(...r)=>r.filter((t,n,a)=>!!t&&t.trim()!==""&&a.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var JS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=Ae.forwardRef(({color:r="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:a,className:o="",children:c,iconNode:u,...h},m)=>Ae.createElement("svg",{ref:m,...JS,width:t,height:t,stroke:r,strokeWidth:a?Number(n)*24/Number(t):n,className:Gv("lucide",o),...h},[...u.map(([p,g])=>Ae.createElement(p,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=(r,t)=>{const n=Ae.forwardRef(({className:a,...o},c)=>Ae.createElement($S,{ref:c,iconNode:t,className:Gv(`lucide-${QS(r)}`,a),...o}));return n.displayName=`${r}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ou=ke("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=ke("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=ke("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=ke("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=ke("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=ke("Factory",[["path",{d:"M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",key:"159hny"}],["path",{d:"M17 18h1",key:"uldtlt"}],["path",{d:"M12 18h1",key:"s9uhes"}],["path",{d:"M7 18h1",key:"1neino"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=ke("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=ke("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=ke("Leaf",[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Md=ke("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=ke("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=ke("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rM=ke("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=ke("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=ke("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cM=ke("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=ke("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=ke("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=ke("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=ke("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=ke("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=ke("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=ke("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=ke("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=ke("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=ke("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qo=ke("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=ke("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gp="179",zr={ROTATE:0,DOLLY:1,PAN:2},Lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vM=0,M_=1,xM=2,kv=1,Xv=2,ca=3,$a=0,jn=1,pa=2,Qa=0,Ir=1,E_=2,b_=3,T_=4,yM=5,Ts=100,SM=101,MM=102,EM=103,bM=104,TM=200,AM=201,RM=202,wM=203,Ed=204,bd=205,CM=206,DM=207,UM=208,LM=209,NM=210,OM=211,PM=212,zM=213,IM=214,Td=0,Ad=1,Rd=2,Hr=3,wd=4,Cd=5,Dd=6,Ud=7,Wv=0,BM=1,FM=2,Ja=0,HM=1,GM=2,VM=3,qv=4,kM=5,XM=6,WM=7,Yv=300,Gr=301,Vr=302,Ld=303,Nd=304,Eu=306,Od=1e3,Rs=1001,Pd=1002,si=1003,qM=1004,wc=1005,Ii=1006,Bh=1007,ws=1008,Hi=1009,jv=1010,Zv=1011,ll=1012,_p=1013,Cs=1014,Bi=1015,ml=1016,vp=1017,xp=1018,cl=1020,Kv=35902,Qv=1021,Jv=1022,Ri=1023,ul=1026,fl=1027,yp=1028,Sp=1029,$v=1030,Mp=1031,Ep=1033,cu=33776,uu=33777,fu=33778,hu=33779,zd=35840,Id=35841,Bd=35842,Fd=35843,Hd=36196,Gd=37492,Vd=37496,kd=37808,Xd=37809,Wd=37810,qd=37811,Yd=37812,jd=37813,Zd=37814,Kd=37815,Qd=37816,Jd=37817,$d=37818,tp=37819,ep=37820,np=37821,du=36492,ip=36494,ap=36495,tx=36283,sp=36284,rp=36285,op=36286,YM=3200,jM=3201,ex=0,ZM=1,Ka="",mi="srgb",kr="srgb-linear",gu="linear",Ge="srgb",gr=7680,A_=519,KM=512,QM=513,JM=514,nx=515,$M=516,t1=517,e1=518,n1=519,R_=35044,i1=35048,w_="300 es",Fi=2e3,_u=2001;class Ns{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],il=Math.PI/180,lp=180/Math.PI;function qr(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[a&255]+On[a>>8&255]+On[a>>16&255]+On[a>>24&255]).toLowerCase()}function ye(r,t,n){return Math.max(t,Math.min(n,r))}function a1(r,t){return(r%t+t)%t}function Fh(r,t,n){return(1-n)*r+n*t}function Yo(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function qn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const s1={DEG2RAD:il};class Vt{constructor(t=0,n=0){Vt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ye(this.x,t.x,n.x),this.y=ye(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ye(this.x,t,n),this.y=ye(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(ye(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(ye(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ds{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,u,h){let m=a[o+0],p=a[o+1],g=a[o+2],_=a[o+3];const v=c[u+0],y=c[u+1],E=c[u+2],A=c[u+3];if(h===0){t[n+0]=m,t[n+1]=p,t[n+2]=g,t[n+3]=_;return}if(h===1){t[n+0]=v,t[n+1]=y,t[n+2]=E,t[n+3]=A;return}if(_!==A||m!==v||p!==y||g!==E){let S=1-h;const x=m*v+p*y+g*E+_*A,P=x>=0?1:-1,U=1-x*x;if(U>Number.EPSILON){const I=Math.sqrt(U),H=Math.atan2(I,x*P);S=Math.sin(S*H)/I,h=Math.sin(h*H)/I}const T=h*P;if(m=m*S+v*T,p=p*S+y*T,g=g*S+E*T,_=_*S+A*T,S===1-h){const I=1/Math.sqrt(m*m+p*p+g*g+_*_);m*=I,p*=I,g*=I,_*=I}}t[n]=m,t[n+1]=p,t[n+2]=g,t[n+3]=_}static multiplyQuaternionsFlat(t,n,a,o,c,u){const h=a[o],m=a[o+1],p=a[o+2],g=a[o+3],_=c[u],v=c[u+1],y=c[u+2],E=c[u+3];return t[n]=h*E+g*_+m*y-p*v,t[n+1]=m*E+g*v+p*_-h*y,t[n+2]=p*E+g*y+h*v-m*_,t[n+3]=g*E-h*_-m*v-p*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,u=t._order,h=Math.cos,m=Math.sin,p=h(a/2),g=h(o/2),_=h(c/2),v=m(a/2),y=m(o/2),E=m(c/2);switch(u){case"XYZ":this._x=v*g*_+p*y*E,this._y=p*y*_-v*g*E,this._z=p*g*E+v*y*_,this._w=p*g*_-v*y*E;break;case"YXZ":this._x=v*g*_+p*y*E,this._y=p*y*_-v*g*E,this._z=p*g*E-v*y*_,this._w=p*g*_+v*y*E;break;case"ZXY":this._x=v*g*_-p*y*E,this._y=p*y*_+v*g*E,this._z=p*g*E+v*y*_,this._w=p*g*_-v*y*E;break;case"ZYX":this._x=v*g*_-p*y*E,this._y=p*y*_+v*g*E,this._z=p*g*E-v*y*_,this._w=p*g*_+v*y*E;break;case"YZX":this._x=v*g*_+p*y*E,this._y=p*y*_+v*g*E,this._z=p*g*E-v*y*_,this._w=p*g*_-v*y*E;break;case"XZY":this._x=v*g*_-p*y*E,this._y=p*y*_-v*g*E,this._z=p*g*E+v*y*_,this._w=p*g*_+v*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],u=n[1],h=n[5],m=n[9],p=n[2],g=n[6],_=n[10],v=a+h+_;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(g-m)*y,this._y=(c-p)*y,this._z=(u-o)*y}else if(a>h&&a>_){const y=2*Math.sqrt(1+a-h-_);this._w=(g-m)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(c+p)/y}else if(h>_){const y=2*Math.sqrt(1+h-a-_);this._w=(c-p)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(m+g)/y}else{const y=2*Math.sqrt(1+_-a-h);this._w=(u-o)/y,this._x=(c+p)/y,this._y=(m+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,u=t._w,h=n._x,m=n._y,p=n._z,g=n._w;return this._x=a*g+u*h+o*p-c*m,this._y=o*g+u*m+c*h-a*p,this._z=c*g+u*p+a*m-o*h,this._w=u*g-a*h-o*m-c*p,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const a=this._x,o=this._y,c=this._z,u=this._w;let h=u*t._w+a*t._x+o*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=u,this._x=a,this._y=o,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-n;return this._w=y*u+n*this._w,this._x=y*a+n*this._x,this._y=y*o+n*this._y,this._z=y*c+n*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,h),_=Math.sin((1-n)*g)/p,v=Math.sin(n*g)/p;return this._w=u*_+this._w*v,this._x=a*_+this._x*v,this._y=o*_+this._y*v,this._z=c*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,n=0,a=0){q.prototype.isVector3=!0,this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(C_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(C_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,u=t.y,h=t.z,m=t.w,p=2*(u*o-h*a),g=2*(h*n-c*o),_=2*(c*a-u*n);return this.x=n+m*p+u*_-h*g,this.y=a+m*g+h*p-c*_,this.z=o+m*_+c*g-u*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ye(this.x,t.x,n.x),this.y=ye(this.y,t.y,n.y),this.z=ye(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ye(this.x,t,n),this.y=ye(this.y,t,n),this.z=ye(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(ye(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,u=n.x,h=n.y,m=n.z;return this.x=o*m-c*h,this.y=c*u-a*m,this.z=a*h-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(ye(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hh=new q,C_=new Ds;class me{constructor(t,n,a,o,c,u,h,m,p){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,m,p)}set(t,n,a,o,c,u,h,m,p){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=m,g[6]=a,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[3],m=a[6],p=a[1],g=a[4],_=a[7],v=a[2],y=a[5],E=a[8],A=o[0],S=o[3],x=o[6],P=o[1],U=o[4],T=o[7],I=o[2],H=o[5],F=o[8];return c[0]=u*A+h*P+m*I,c[3]=u*S+h*U+m*H,c[6]=u*x+h*T+m*F,c[1]=p*A+g*P+_*I,c[4]=p*S+g*U+_*H,c[7]=p*x+g*T+_*F,c[2]=v*A+y*P+E*I,c[5]=v*S+y*U+E*H,c[8]=v*x+y*T+E*F,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8];return n*u*g-n*h*p-a*c*g+a*h*m+o*c*p-o*u*m}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8],_=g*u-h*p,v=h*m-g*c,y=p*c-u*m,E=n*_+a*v+o*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=_*A,t[1]=(o*p-g*a)*A,t[2]=(h*a-o*u)*A,t[3]=v*A,t[4]=(g*n-o*m)*A,t[5]=(o*c-h*n)*A,t[6]=y*A,t[7]=(a*m-p*n)*A,t[8]=(u*n-a*c)*A,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,u,h){const m=Math.cos(c),p=Math.sin(c);return this.set(a*m,a*p,-a*(m*u+p*h)+u+t,-o*p,o*m,-o*(-p*u+m*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(Gh.makeScale(t,n)),this}rotate(t){return this.premultiply(Gh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Gh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Gh=new me;function ix(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function vu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function r1(){const r=vu("canvas");return r.style.display="block",r}const D_={};function Br(r){r in D_||(D_[r]=!0,console.warn(r))}function o1(r,t,n){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}const U_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l1(){const r={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Ge&&(o.r=ma(o.r),o.g=ma(o.g),o.b=ma(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ge&&(o.r=Fr(o.r),o.g=Fr(o.g),o.b=Fr(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ka?gu:this.spaces[o].transfer},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[kr]:{primaries:t,whitePoint:a,transfer:gu,toXYZ:U_,fromXYZ:L_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:a,transfer:Ge,toXYZ:U_,fromXYZ:L_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),r}const Le=l1();function ma(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Fr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let _r;class c1{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{_r===void 0&&(_r=vu("canvas")),_r.width=t.width,_r.height=t.height;const o=_r.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=_r}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=vu("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=ma(c[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(ma(n[a]/255)*255):n[a]=ma(n[a]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let u1=0;class bp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?c.push(Vh(o[u].image)):c.push(Vh(o[u]))}else c=Vh(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function Vh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?c1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let f1=0;const kh=new q;class Hn extends Ns{constructor(t=Hn.DEFAULT_IMAGE,n=Hn.DEFAULT_MAPPING,a=Rs,o=Rs,c=Ii,u=ws,h=Ri,m=Hi,p=Hn.DEFAULT_ANISOTROPY,g=Ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=qr(),this.name="",this.source=new bp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Od:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case Pd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Od:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case Pd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Yv;Hn.DEFAULT_ANISOTROPY=1;class an{constructor(t=0,n=0,a=0,o=1){an.prototype.isVector4=!0,this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const m=t.elements,p=m[0],g=m[4],_=m[8],v=m[1],y=m[5],E=m[9],A=m[2],S=m[6],x=m[10];if(Math.abs(g-v)<.01&&Math.abs(_-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+A)<.1&&Math.abs(E+S)<.1&&Math.abs(p+y+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const U=(p+1)/2,T=(y+1)/2,I=(x+1)/2,H=(g+v)/4,F=(_+A)/4,z=(E+S)/4;return U>T&&U>I?U<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(U),o=H/a,c=F/a):T>I?T<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(T),a=H/o,c=z/o):I<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(I),a=F/c,o=z/c),this.set(a,o,c,n),this}let P=Math.sqrt((S-E)*(S-E)+(_-A)*(_-A)+(v-g)*(v-g));return Math.abs(P)<.001&&(P=1),this.x=(S-E)/P,this.y=(_-A)/P,this.z=(v-g)/P,this.w=Math.acos((p+y+x-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ye(this.x,t.x,n.x),this.y=ye(this.y,t.y,n.y),this.z=ye(this.z,t.z,n.z),this.w=ye(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ye(this.x,t,n),this.y=ye(this.y,t,n),this.z=ye(this.z,t,n),this.w=ye(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(ye(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class h1 extends Ns{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new an(0,0,t,n),this.scissorTest=!1,this.viewport=new an(0,0,t,n);const o={width:t,height:n,depth:a.depth},c=new Hn(o);this.textures=[];const u=a.count;for(let h=0;h<u;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(t={}){const n={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new bp(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends h1{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class ax extends Hn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=si,this.minFilter=si,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class d1 extends Hn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=si,this.minFilter=si,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Os{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(bi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(bi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=bi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let u=0,h=c.count;u<h;u++)t.isMesh===!0?t.getVertexPosition(u,bi):bi.fromBufferAttribute(c,u),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Cc.copy(a.boundingBox)),Cc.applyMatrix4(t.matrixWorld),this.union(Cc)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),Dc.subVectors(this.max,jo),vr.subVectors(t.a,jo),xr.subVectors(t.b,jo),yr.subVectors(t.c,jo),Ha.subVectors(xr,vr),Ga.subVectors(yr,xr),vs.subVectors(vr,yr);let n=[0,-Ha.z,Ha.y,0,-Ga.z,Ga.y,0,-vs.z,vs.y,Ha.z,0,-Ha.x,Ga.z,0,-Ga.x,vs.z,0,-vs.x,-Ha.y,Ha.x,0,-Ga.y,Ga.x,0,-vs.y,vs.x,0];return!Xh(n,vr,xr,yr,Dc)||(n=[1,0,0,0,1,0,0,0,1],!Xh(n,vr,xr,yr,Dc))?!1:(Uc.crossVectors(Ha,Ga),n=[Uc.x,Uc.y,Uc.z],Xh(n,vr,xr,yr,Dc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(aa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const aa=[new q,new q,new q,new q,new q,new q,new q,new q],bi=new q,Cc=new Os,vr=new q,xr=new q,yr=new q,Ha=new q,Ga=new q,vs=new q,jo=new q,Dc=new q,Uc=new q,xs=new q;function Xh(r,t,n,a,o){for(let c=0,u=r.length-3;c<=u;c+=3){xs.fromArray(r,c);const h=o.x*Math.abs(xs.x)+o.y*Math.abs(xs.y)+o.z*Math.abs(xs.z),m=t.dot(xs),p=n.dot(xs),g=a.dot(xs);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const p1=new Os,Zo=new q,Wh=new q;class Yr{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):p1.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);const n=Zo.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(Zo,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Wh)),this.expandByPoint(Zo.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const sa=new q,qh=new q,Lc=new q,Va=new q,Yh=new q,Nc=new q,jh=new q;class bu{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=sa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(sa.copy(this.origin).addScaledVector(this.direction,n),sa.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){qh.copy(t).add(n).multiplyScalar(.5),Lc.copy(n).sub(t).normalize(),Va.copy(this.origin).sub(qh);const c=t.distanceTo(n)*.5,u=-this.direction.dot(Lc),h=Va.dot(this.direction),m=-Va.dot(Lc),p=Va.lengthSq(),g=Math.abs(1-u*u);let _,v,y,E;if(g>0)if(_=u*m-h,v=u*h-m,E=c*g,_>=0)if(v>=-E)if(v<=E){const A=1/g;_*=A,v*=A,y=_*(_+u*v+2*h)+v*(u*_+v+2*m)+p}else v=c,_=Math.max(0,-(u*v+h)),y=-_*_+v*(v+2*m)+p;else v=-c,_=Math.max(0,-(u*v+h)),y=-_*_+v*(v+2*m)+p;else v<=-E?(_=Math.max(0,-(-u*c+h)),v=_>0?-c:Math.min(Math.max(-c,-m),c),y=-_*_+v*(v+2*m)+p):v<=E?(_=0,v=Math.min(Math.max(-c,-m),c),y=v*(v+2*m)+p):(_=Math.max(0,-(u*c+h)),v=_>0?c:Math.min(Math.max(-c,-m),c),y=-_*_+v*(v+2*m)+p);else v=u>0?-c:c,_=Math.max(0,-(u*v+h)),y=-_*_+v*(v+2*m)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(qh).addScaledVector(Lc,v),y}intersectSphere(t,n){sa.subVectors(t.center,this.origin);const a=sa.dot(this.direction),o=sa.dot(sa)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),h=a-u,m=a+u;return m<0?null:h<0?this.at(m,n):this.at(h,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,u,h,m;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(a=(t.min.x-v.x)*p,o=(t.max.x-v.x)*p):(a=(t.max.x-v.x)*p,o=(t.min.x-v.x)*p),g>=0?(c=(t.min.y-v.y)*g,u=(t.max.y-v.y)*g):(c=(t.max.y-v.y)*g,u=(t.min.y-v.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),_>=0?(h=(t.min.z-v.z)*_,m=(t.max.z-v.z)*_):(h=(t.max.z-v.z)*_,m=(t.min.z-v.z)*_),a>m||h>o)||((h>a||a!==a)&&(a=h),(m<o||o!==o)&&(o=m),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,sa)!==null}intersectTriangle(t,n,a,o,c){Yh.subVectors(n,t),Nc.subVectors(a,t),jh.crossVectors(Yh,Nc);let u=this.direction.dot(jh),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;Va.subVectors(this.origin,t);const m=h*this.direction.dot(Nc.crossVectors(Va,Nc));if(m<0)return null;const p=h*this.direction.dot(Yh.cross(Va));if(p<0||m+p>u)return null;const g=-h*Va.dot(jh);return g<0?null:this.at(g/u,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,n,a,o,c,u,h,m,p,g,_,v,y,E,A,S){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,m,p,g,_,v,y,E,A,S)}set(t,n,a,o,c,u,h,m,p,g,_,v,y,E,A,S){const x=this.elements;return x[0]=t,x[4]=n,x[8]=a,x[12]=o,x[1]=c,x[5]=u,x[9]=h,x[13]=m,x[2]=p,x[6]=g,x[10]=_,x[14]=v,x[3]=y,x[7]=E,x[11]=A,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,a=t.elements,o=1/Sr.setFromMatrixColumn(t,0).length(),c=1/Sr.setFromMatrixColumn(t,1).length(),u=1/Sr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),h=Math.sin(a),m=Math.cos(o),p=Math.sin(o),g=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const v=u*g,y=u*_,E=h*g,A=h*_;n[0]=m*g,n[4]=-m*_,n[8]=p,n[1]=y+E*p,n[5]=v-A*p,n[9]=-h*m,n[2]=A-v*p,n[6]=E+y*p,n[10]=u*m}else if(t.order==="YXZ"){const v=m*g,y=m*_,E=p*g,A=p*_;n[0]=v+A*h,n[4]=E*h-y,n[8]=u*p,n[1]=u*_,n[5]=u*g,n[9]=-h,n[2]=y*h-E,n[6]=A+v*h,n[10]=u*m}else if(t.order==="ZXY"){const v=m*g,y=m*_,E=p*g,A=p*_;n[0]=v-A*h,n[4]=-u*_,n[8]=E+y*h,n[1]=y+E*h,n[5]=u*g,n[9]=A-v*h,n[2]=-u*p,n[6]=h,n[10]=u*m}else if(t.order==="ZYX"){const v=u*g,y=u*_,E=h*g,A=h*_;n[0]=m*g,n[4]=E*p-y,n[8]=v*p+A,n[1]=m*_,n[5]=A*p+v,n[9]=y*p-E,n[2]=-p,n[6]=h*m,n[10]=u*m}else if(t.order==="YZX"){const v=u*m,y=u*p,E=h*m,A=h*p;n[0]=m*g,n[4]=A-v*_,n[8]=E*_+y,n[1]=_,n[5]=u*g,n[9]=-h*g,n[2]=-p*g,n[6]=y*_+E,n[10]=v-A*_}else if(t.order==="XZY"){const v=u*m,y=u*p,E=h*m,A=h*p;n[0]=m*g,n[4]=-_,n[8]=p*g,n[1]=v*_+A,n[5]=u*g,n[9]=y*_-E,n[2]=E*_-y,n[6]=h*g,n[10]=A*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m1,t,g1)}lookAt(t,n,a){const o=this.elements;return ni.subVectors(t,n),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ka.crossVectors(a,ni),ka.lengthSq()===0&&(Math.abs(a.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ka.crossVectors(a,ni)),ka.normalize(),Oc.crossVectors(ni,ka),o[0]=ka.x,o[4]=Oc.x,o[8]=ni.x,o[1]=ka.y,o[5]=Oc.y,o[9]=ni.y,o[2]=ka.z,o[6]=Oc.z,o[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[4],m=a[8],p=a[12],g=a[1],_=a[5],v=a[9],y=a[13],E=a[2],A=a[6],S=a[10],x=a[14],P=a[3],U=a[7],T=a[11],I=a[15],H=o[0],F=o[4],z=o[8],R=o[12],C=o[1],O=o[5],tt=o[9],ot=o[13],dt=o[2],ht=o[6],B=o[10],k=o[14],Z=o[3],St=o[7],N=o[11],Q=o[15];return c[0]=u*H+h*C+m*dt+p*Z,c[4]=u*F+h*O+m*ht+p*St,c[8]=u*z+h*tt+m*B+p*N,c[12]=u*R+h*ot+m*k+p*Q,c[1]=g*H+_*C+v*dt+y*Z,c[5]=g*F+_*O+v*ht+y*St,c[9]=g*z+_*tt+v*B+y*N,c[13]=g*R+_*ot+v*k+y*Q,c[2]=E*H+A*C+S*dt+x*Z,c[6]=E*F+A*O+S*ht+x*St,c[10]=E*z+A*tt+S*B+x*N,c[14]=E*R+A*ot+S*k+x*Q,c[3]=P*H+U*C+T*dt+I*Z,c[7]=P*F+U*O+T*ht+I*St,c[11]=P*z+U*tt+T*B+I*N,c[15]=P*R+U*ot+T*k+I*Q,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],u=t[1],h=t[5],m=t[9],p=t[13],g=t[2],_=t[6],v=t[10],y=t[14],E=t[3],A=t[7],S=t[11],x=t[15];return E*(+c*m*_-o*p*_-c*h*v+a*p*v+o*h*y-a*m*y)+A*(+n*m*y-n*p*v+c*u*v-o*u*y+o*p*g-c*m*g)+S*(+n*p*_-n*h*y-c*u*_+a*u*y+c*h*g-a*p*g)+x*(-o*h*g-n*m*_+n*h*v+o*u*_-a*u*v+a*m*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8],_=t[9],v=t[10],y=t[11],E=t[12],A=t[13],S=t[14],x=t[15],P=_*S*p-A*v*p+A*m*y-h*S*y-_*m*x+h*v*x,U=E*v*p-g*S*p-E*m*y+u*S*y+g*m*x-u*v*x,T=g*A*p-E*_*p+E*h*y-u*A*y-g*h*x+u*_*x,I=E*_*m-g*A*m-E*h*v+u*A*v+g*h*S-u*_*S,H=n*P+a*U+o*T+c*I;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/H;return t[0]=P*F,t[1]=(A*v*c-_*S*c-A*o*y+a*S*y+_*o*x-a*v*x)*F,t[2]=(h*S*c-A*m*c+A*o*p-a*S*p-h*o*x+a*m*x)*F,t[3]=(_*m*c-h*v*c-_*o*p+a*v*p+h*o*y-a*m*y)*F,t[4]=U*F,t[5]=(g*S*c-E*v*c+E*o*y-n*S*y-g*o*x+n*v*x)*F,t[6]=(E*m*c-u*S*c-E*o*p+n*S*p+u*o*x-n*m*x)*F,t[7]=(u*v*c-g*m*c+g*o*p-n*v*p-u*o*y+n*m*y)*F,t[8]=T*F,t[9]=(E*_*c-g*A*c-E*a*y+n*A*y+g*a*x-n*_*x)*F,t[10]=(u*A*c-E*h*c+E*a*p-n*A*p-u*a*x+n*h*x)*F,t[11]=(g*h*c-u*_*c-g*a*p+n*_*p+u*a*y-n*h*y)*F,t[12]=I*F,t[13]=(g*A*o-E*_*o+E*a*v-n*A*v-g*a*S+n*_*S)*F,t[14]=(E*h*o-u*A*o-E*a*m+n*A*m+u*a*S-n*h*S)*F,t[15]=(u*_*o-g*h*o+g*a*m-n*_*m-u*a*v+n*h*v)*F,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,u=t.x,h=t.y,m=t.z,p=c*u,g=c*h;return this.set(p*u+a,p*h-o*m,p*m+o*h,0,p*h+o*m,g*h+a,g*m-o*u,0,p*m-o*h,g*m+o*u,c*m*m+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,u=n._y,h=n._z,m=n._w,p=c+c,g=u+u,_=h+h,v=c*p,y=c*g,E=c*_,A=u*g,S=u*_,x=h*_,P=m*p,U=m*g,T=m*_,I=a.x,H=a.y,F=a.z;return o[0]=(1-(A+x))*I,o[1]=(y+T)*I,o[2]=(E-U)*I,o[3]=0,o[4]=(y-T)*H,o[5]=(1-(v+x))*H,o[6]=(S+P)*H,o[7]=0,o[8]=(E+U)*F,o[9]=(S-P)*F,o[10]=(1-(v+A))*F,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;let c=Sr.set(o[0],o[1],o[2]).length();const u=Sr.set(o[4],o[5],o[6]).length(),h=Sr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),t.x=o[12],t.y=o[13],t.z=o[14],Ti.copy(this);const p=1/c,g=1/u,_=1/h;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=g,Ti.elements[5]*=g,Ti.elements[6]*=g,Ti.elements[8]*=_,Ti.elements[9]*=_,Ti.elements[10]*=_,n.setFromRotationMatrix(Ti),a.x=c,a.y=u,a.z=h,this}makePerspective(t,n,a,o,c,u,h=Fi,m=!1){const p=this.elements,g=2*c/(n-t),_=2*c/(a-o),v=(n+t)/(n-t),y=(a+o)/(a-o);let E,A;if(m)E=c/(u-c),A=u*c/(u-c);else if(h===Fi)E=-(u+c)/(u-c),A=-2*u*c/(u-c);else if(h===_u)E=-u/(u-c),A=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,u,h=Fi,m=!1){const p=this.elements,g=2/(n-t),_=2/(a-o),v=-(n+t)/(n-t),y=-(a+o)/(a-o);let E,A;if(m)E=1/(u-c),A=u/(u-c);else if(h===Fi)E=-2/(u-c),A=-(u+c)/(u-c);else if(h===_u)E=-1/(u-c),A=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const Sr=new q,Ti=new qe,m1=new q(0,0,0),g1=new q(1,1,1),ka=new q,Oc=new q,ni=new q,N_=new qe,O_=new Ds;class Gi{constructor(t=0,n=0,a=0,o=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],h=o[8],m=o[1],p=o[5],g=o[9],_=o[2],v=o[6],y=o[10];switch(n){case"XYZ":this._y=Math.asin(ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(ye(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-ye(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(ye(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return N_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N_,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return O_.setFromEuler(this),this.setFromQuaternion(O_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Tp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _1=0;const P_=new q,Mr=new Ds,ra=new qe,Pc=new q,Ko=new q,v1=new q,x1=new Ds,z_=new q(1,0,0),I_=new q(0,1,0),B_=new q(0,0,1),F_={type:"added"},y1={type:"removed"},Er={type:"childadded",child:null},Zh={type:"childremoved",child:null};class on extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const t=new q,n=new Gi,a=new Ds,o=new q(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new qe},normalMatrix:{value:new me}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Mr.setFromAxisAngle(t,n),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,n){return Mr.setFromAxisAngle(t,n),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(z_,t)}rotateY(t){return this.rotateOnAxis(I_,t)}rotateZ(t){return this.rotateOnAxis(B_,t)}translateOnAxis(t,n){return P_.copy(t).applyQuaternion(this.quaternion),this.position.add(P_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(z_,t)}translateY(t){return this.translateOnAxis(I_,t)}translateZ(t){return this.translateOnAxis(B_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ra.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Pc.copy(t):Pc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ra.lookAt(Ko,Pc,this.up):ra.lookAt(Pc,Ko,this.up),this.quaternion.setFromRotationMatrix(ra),o&&(ra.extractRotation(o.matrixWorld),Mr.setFromRotationMatrix(ra),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(F_),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(y1),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(F_),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,v1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,x1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const _=m[p];c(t.shapes,_)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];o.animations.push(c(t.animations,m))}}if(n){const h=u(t.geometries),m=u(t.materials),p=u(t.textures),g=u(t.images),_=u(t.shapes),v=u(t.skeletons),y=u(t.animations),E=u(t.nodes);h.length>0&&(a.geometries=h),m.length>0&&(a.materials=m),p.length>0&&(a.textures=p),g.length>0&&(a.images=g),_.length>0&&(a.shapes=_),v.length>0&&(a.skeletons=v),y.length>0&&(a.animations=y),E.length>0&&(a.nodes=E)}return a.object=o,a;function u(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}on.DEFAULT_UP=new q(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new q,oa=new q,Kh=new q,la=new q,br=new q,Tr=new q,H_=new q,Qh=new q,Jh=new q,$h=new q,td=new an,ed=new an,nd=new an;class _i{constructor(t=new q,n=new q,a=new q){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),Ai.subVectors(t,n),o.cross(Ai);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){Ai.subVectors(o,n),oa.subVectors(a,n),Kh.subVectors(t,n);const u=Ai.dot(Ai),h=Ai.dot(oa),m=Ai.dot(Kh),p=oa.dot(oa),g=oa.dot(Kh),_=u*p-h*h;if(_===0)return c.set(0,0,0),null;const v=1/_,y=(p*m-h*g)*v,E=(u*g-h*m)*v;return c.set(1-y-E,E,y)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,la)===null?!1:la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(t,n,a,o,c,u,h,m){return this.getBarycoord(t,n,a,o,la)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,la.x),m.addScaledVector(u,la.y),m.addScaledVector(h,la.z),m)}static getInterpolatedAttribute(t,n,a,o,c,u){return td.setScalar(0),ed.setScalar(0),nd.setScalar(0),td.fromBufferAttribute(t,n),ed.fromBufferAttribute(t,a),nd.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(td,c.x),u.addScaledVector(ed,c.y),u.addScaledVector(nd,c.z),u}static isFrontFacing(t,n,a,o){return Ai.subVectors(a,n),oa.subVectors(t,n),Ai.cross(oa).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),Ai.cross(oa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return _i.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return _i.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let u,h;br.subVectors(o,a),Tr.subVectors(c,a),Qh.subVectors(t,a);const m=br.dot(Qh),p=Tr.dot(Qh);if(m<=0&&p<=0)return n.copy(a);Jh.subVectors(t,o);const g=br.dot(Jh),_=Tr.dot(Jh);if(g>=0&&_<=g)return n.copy(o);const v=m*_-g*p;if(v<=0&&m>=0&&g<=0)return u=m/(m-g),n.copy(a).addScaledVector(br,u);$h.subVectors(t,c);const y=br.dot($h),E=Tr.dot($h);if(E>=0&&y<=E)return n.copy(c);const A=y*p-m*E;if(A<=0&&p>=0&&E<=0)return h=p/(p-E),n.copy(a).addScaledVector(Tr,h);const S=g*E-y*_;if(S<=0&&_-g>=0&&y-E>=0)return H_.subVectors(c,o),h=(_-g)/(_-g+(y-E)),n.copy(o).addScaledVector(H_,h);const x=1/(S+A+v);return u=A*x,h=v*x,n.copy(a).addScaledVector(br,u).addScaledVector(Tr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},zc={h:0,s:0,l:0};function id(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}class Re{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Le.workingColorSpace){return this.r=t,this.g=n,this.b=a,Le.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Le.workingColorSpace){if(t=a1(t,1),n=ye(n,0,1),a=ye(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=id(u,c,t+1/3),this.g=id(u,c,t),this.b=id(u,c,t-1/3)}return Le.colorSpaceToWorking(this,o),this}setStyle(t,n=mi){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=mi){const a=sx[t.toLowerCase()];return a!==void 0?this.setHex(a,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return Le.workingToColorSpace(Pn.copy(this),t),Math.round(ye(Pn.r*255,0,255))*65536+Math.round(ye(Pn.g*255,0,255))*256+Math.round(ye(Pn.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Le.workingColorSpace){Le.workingToColorSpace(Pn.copy(this),n);const a=Pn.r,o=Pn.g,c=Pn.b,u=Math.max(a,o,c),h=Math.min(a,o,c);let m,p;const g=(h+u)/2;if(h===u)m=0,p=0;else{const _=u-h;switch(p=g<=.5?_/(u+h):_/(2-u-h),u){case a:m=(o-c)/_+(o<c?6:0);break;case o:m=(c-a)/_+2;break;case c:m=(a-o)/_+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,n=Le.workingColorSpace){return Le.workingToColorSpace(Pn.copy(this),n),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=mi){Le.workingToColorSpace(Pn.copy(this),t);const n=Pn.r,a=Pn.g,o=Pn.b;return t!==mi?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(Xa),this.setHSL(Xa.h+t,Xa.s+n,Xa.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(Xa),t.getHSL(zc);const a=Fh(Xa.h,zc.h,n),o=Fh(Xa.s,zc.s,n),c=Fh(Xa.l,zc.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Re;Re.NAMES=sx;let S1=0;class jr extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=Ir,this.side=$a,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=bd,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(a.blending=this.blending),this.side!==$a&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Ed&&(a.blendSrc=this.blendSrc),this.blendDst!==bd&&(a.blendDst=this.blendDst),this.blendEquation!==Ts&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const h in c){const m=c[h];delete m.metadata,u.push(m)}return u}if(n){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class al extends jr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Wv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fn=new q,Ic=new Vt;let M1=0;class wi{constructor(t,n,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M1++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=R_,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Ic.fromBufferAttribute(this,n),Ic.applyMatrix3(t),this.setXY(n,Ic.x,Ic.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix3(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix4(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)fn.fromBufferAttribute(this,n),fn.applyNormalMatrix(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)fn.fromBufferAttribute(this,n),fn.transformDirection(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=Yo(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=qn(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Yo(n,this.array)),n}setX(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Yo(n,this.array)),n}setY(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Yo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Yo(n,this.array)),n}setW(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=qn(n,this.array),a=qn(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=qn(n,this.array),a=qn(a,this.array),o=qn(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=qn(n,this.array),a=qn(a,this.array),o=qn(o,this.array),c=qn(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==R_&&(t.usage=this.usage),t}}class rx extends wi{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class ox extends wi{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class bn extends wi{constructor(t,n,a){super(new Float32Array(t),n,a)}}let E1=0;const pi=new qe,ad=new on,Ar=new q,ii=new Os,Qo=new Os,En=new q;class ri extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ix(t)?ox:rx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new me().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,n,a){return pi.makeTranslation(t,n,a),this.applyMatrix4(pi),this}scale(t,n,a){return pi.makeScale(t,n,a),this.applyMatrix4(pi),this}lookAt(t){return ad.lookAt(t),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new bn(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const a=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),n)for(let c=0,u=n.length;c<u;c++){const h=n[c];Qo.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ii.min,Qo.min),ii.expandByPoint(En),En.addVectors(ii.max,Qo.max),ii.expandByPoint(En)):(ii.expandByPoint(Qo.min),ii.expandByPoint(Qo.max))}ii.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)En.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(En));if(n)for(let c=0,u=n.length;c<u;c++){const h=n[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)En.fromBufferAttribute(h,p),m&&(Ar.fromBufferAttribute(t,p),En.add(Ar)),o=Math.max(o,a.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*a.count),4));const u=this.getAttribute("tangent"),h=[],m=[];for(let z=0;z<a.count;z++)h[z]=new q,m[z]=new q;const p=new q,g=new q,_=new q,v=new Vt,y=new Vt,E=new Vt,A=new q,S=new q;function x(z,R,C){p.fromBufferAttribute(a,z),g.fromBufferAttribute(a,R),_.fromBufferAttribute(a,C),v.fromBufferAttribute(c,z),y.fromBufferAttribute(c,R),E.fromBufferAttribute(c,C),g.sub(p),_.sub(p),y.sub(v),E.sub(v);const O=1/(y.x*E.y-E.x*y.y);isFinite(O)&&(A.copy(g).multiplyScalar(E.y).addScaledVector(_,-y.y).multiplyScalar(O),S.copy(_).multiplyScalar(y.x).addScaledVector(g,-E.x).multiplyScalar(O),h[z].add(A),h[R].add(A),h[C].add(A),m[z].add(S),m[R].add(S),m[C].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let z=0,R=P.length;z<R;++z){const C=P[z],O=C.start,tt=C.count;for(let ot=O,dt=O+tt;ot<dt;ot+=3)x(t.getX(ot+0),t.getX(ot+1),t.getX(ot+2))}const U=new q,T=new q,I=new q,H=new q;function F(z){I.fromBufferAttribute(o,z),H.copy(I);const R=h[z];U.copy(R),U.sub(I.multiplyScalar(I.dot(R))).normalize(),T.crossVectors(H,R);const O=T.dot(m[z])<0?-1:1;u.setXYZW(z,U.x,U.y,U.z,O)}for(let z=0,R=P.length;z<R;++z){const C=P[z],O=C.start,tt=C.count;for(let ot=O,dt=O+tt;ot<dt;ot+=3)F(t.getX(ot+0)),F(t.getX(ot+1)),F(t.getX(ot+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new wi(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,y=a.count;v<y;v++)a.setXYZ(v,0,0,0);const o=new q,c=new q,u=new q,h=new q,m=new q,p=new q,g=new q,_=new q;if(t)for(let v=0,y=t.count;v<y;v+=3){const E=t.getX(v+0),A=t.getX(v+1),S=t.getX(v+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),g.subVectors(u,c),_.subVectors(o,c),g.cross(_),h.fromBufferAttribute(a,E),m.fromBufferAttribute(a,A),p.fromBufferAttribute(a,S),h.add(g),m.add(g),p.add(g),a.setXYZ(E,h.x,h.y,h.z),a.setXYZ(A,m.x,m.y,m.z),a.setXYZ(S,p.x,p.y,p.z)}else for(let v=0,y=n.count;v<y;v+=3)o.fromBufferAttribute(n,v+0),c.fromBufferAttribute(n,v+1),u.fromBufferAttribute(n,v+2),g.subVectors(u,c),_.subVectors(o,c),g.cross(_),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)En.fromBufferAttribute(t,n),En.normalize(),t.setXYZ(n,En.x,En.y,En.z)}toNonIndexed(){function t(h,m){const p=h.array,g=h.itemSize,_=h.normalized,v=new p.constructor(m.length*g);let y=0,E=0;for(let A=0,S=m.length;A<S;A++){h.isInterleavedBufferAttribute?y=m[A]*h.data.stride+h.offset:y=m[A]*g;for(let x=0;x<g;x++)v[E++]=p[y++]}return new wi(v,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ri,a=this.index.array,o=this.attributes;for(const h in o){const m=o[h],p=t(m,a);n.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,_=p.length;g<_;g++){const v=p[g],y=t(v,a);m.push(y)}n.morphAttributes[h]=m}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,m=u.length;h<m;h++){const p=u[h];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const m in a){const p=a[m];t.data.attributes[m]=p.toJSON(t.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let _=0,v=p.length;_<v;_++){const y=p[_];g.push(y.toJSON(t.data))}g.length>0&&(o[m]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const c=t.morphAttributes;for(const p in c){const g=[],_=c[p];for(let v=0,y=_.length;v<y;v++)g.push(_[v].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const G_=new qe,ys=new bu,Bc=new Yr,V_=new q,Fc=new q,Hc=new q,Gc=new q,sd=new q,Vc=new q,k_=new q,kc=new q;class Cn extends on{constructor(t=new ri,n=new al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){Vc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],_=c[m];g!==0&&(sd.fromBufferAttribute(_,t),u?Vc.addScaledVector(sd,g):Vc.addScaledVector(sd.sub(n),g))}n.add(Vc)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Bc.copy(a.boundingSphere),Bc.applyMatrix4(c),ys.copy(t.ray).recast(t.near),!(Bc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Bc,V_)===null||ys.origin.distanceToSquared(V_)>(t.far-t.near)**2))&&(G_.copy(c).invert(),ys.copy(t.ray).applyMatrix4(G_),!(a.boundingBox!==null&&ys.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,ys)))}_computeIntersections(t,n,a){let o;const c=this.geometry,u=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,v=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(u))for(let E=0,A=v.length;E<A;E++){const S=v[E],x=u[S.materialIndex],P=Math.max(S.start,y.start),U=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let T=P,I=U;T<I;T+=3){const H=h.getX(T),F=h.getX(T+1),z=h.getX(T+2);o=Xc(this,x,t,a,p,g,_,H,F,z),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,y.start),A=Math.min(h.count,y.start+y.count);for(let S=E,x=A;S<x;S+=3){const P=h.getX(S),U=h.getX(S+1),T=h.getX(S+2);o=Xc(this,u,t,a,p,g,_,P,U,T),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let E=0,A=v.length;E<A;E++){const S=v[E],x=u[S.materialIndex],P=Math.max(S.start,y.start),U=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let T=P,I=U;T<I;T+=3){const H=T,F=T+1,z=T+2;o=Xc(this,x,t,a,p,g,_,H,F,z),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,y.start),A=Math.min(m.count,y.start+y.count);for(let S=E,x=A;S<x;S+=3){const P=S,U=S+1,T=S+2;o=Xc(this,u,t,a,p,g,_,P,U,T),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function b1(r,t,n,a,o,c,u,h){let m;if(t.side===jn?m=a.intersectTriangle(u,c,o,!0,h):m=a.intersectTriangle(o,c,u,t.side===$a,h),m===null)return null;kc.copy(h),kc.applyMatrix4(r.matrixWorld);const p=n.ray.origin.distanceTo(kc);return p<n.near||p>n.far?null:{distance:p,point:kc.clone(),object:r}}function Xc(r,t,n,a,o,c,u,h,m,p){r.getVertexPosition(h,Fc),r.getVertexPosition(m,Hc),r.getVertexPosition(p,Gc);const g=b1(r,t,n,a,Fc,Hc,Gc,k_);if(g){const _=new q;_i.getBarycoord(k_,Fc,Hc,Gc,_),o&&(g.uv=_i.getInterpolatedAttribute(o,h,m,p,_,new Vt)),c&&(g.uv1=_i.getInterpolatedAttribute(c,h,m,p,_,new Vt)),u&&(g.normal=_i.getInterpolatedAttribute(u,h,m,p,_,new q),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new q,materialIndex:0};_i.getNormal(Fc,Hc,Gc,v.normal),g.face=v,g.barycoord=_}return g}class ai extends ri{constructor(t=1,n=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const h=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],g=[],_=[];let v=0,y=0;E("z","y","x",-1,-1,a,n,t,u,c,0),E("z","y","x",1,-1,a,n,-t,u,c,1),E("x","z","y",1,1,t,a,n,o,u,2),E("x","z","y",1,-1,t,a,-n,o,u,3),E("x","y","z",1,-1,t,n,a,o,c,4),E("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(m),this.setAttribute("position",new bn(p,3)),this.setAttribute("normal",new bn(g,3)),this.setAttribute("uv",new bn(_,2));function E(A,S,x,P,U,T,I,H,F,z,R){const C=T/F,O=I/z,tt=T/2,ot=I/2,dt=H/2,ht=F+1,B=z+1;let k=0,Z=0;const St=new q;for(let N=0;N<B;N++){const Q=N*O-ot;for(let _t=0;_t<ht;_t++){const wt=_t*C-tt;St[A]=wt*P,St[S]=Q*U,St[x]=dt,p.push(St.x,St.y,St.z),St[A]=0,St[S]=0,St[x]=H>0?1:-1,g.push(St.x,St.y,St.z),_.push(_t/F),_.push(1-N/z),k+=1}}for(let N=0;N<z;N++)for(let Q=0;Q<F;Q++){const _t=v+Q+ht*N,wt=v+Q+ht*(N+1),Ht=v+(Q+1)+ht*(N+1),at=v+(Q+1)+ht*N;m.push(_t,wt,at),m.push(wt,Ht,at),Z+=6}h.addGroup(y,Z,R),y+=Z,v+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xr(r){const t={};for(const n in r){t[n]={};for(const a in r[n]){const o=r[n][a];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone():Array.isArray(o)?t[n][a]=o.slice():t[n][a]=o}}return t}function Fn(r){const t={};for(let n=0;n<r.length;n++){const a=Xr(r[n]);for(const o in a)t[o]=a[o]}return t}function T1(r){const t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function lx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const A1={clone:Xr,merge:Fn};var R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends jr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=T1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class cx extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wa=new q,X_=new Vt,W_=new Vt;class gi extends cx{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=lp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lp*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){Wa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wa.x,Wa.y).multiplyScalar(-t/Wa.z),Wa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Wa.x,Wa.y).multiplyScalar(-t/Wa.z)}getViewSize(t,n){return this.getViewBounds(t,X_,W_),n.subVectors(W_,X_)}setViewOffset(t,n,a,o,c,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(il*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,n-=u.offsetY*a/p,o*=u.width/m,a*=u.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Rr=-90,wr=1;class C1 extends on{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new gi(Rr,wr,t,n);o.layers=this.layers,this.add(o);const c=new gi(Rr,wr,t,n);c.layers=this.layers,this.add(c);const u=new gi(Rr,wr,t,n);u.layers=this.layers,this.add(u);const h=new gi(Rr,wr,t,n);h.layers=this.layers,this.add(h);const m=new gi(Rr,wr,t,n);m.layers=this.layers,this.add(m);const p=new gi(Rr,wr,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,u,h,m]=n;for(const p of n)this.remove(p);if(t===Fi)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===_u)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,h,m,p,g]=this.children,_=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const A=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,o),t.render(n,c),t.setRenderTarget(a,1,o),t.render(n,u),t.setRenderTarget(a,2,o),t.render(n,h),t.setRenderTarget(a,3,o),t.render(n,m),t.setRenderTarget(a,4,o),t.render(n,p),a.texture.generateMipmaps=A,t.setRenderTarget(a,5,o),t.render(n,g),t.setRenderTarget(_,v,y),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class ux extends Hn{constructor(t=[],n=Gr,a,o,c,u,h,m,p,g){super(t,n,a,o,c,u,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class D1 extends Us{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new ux(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new ai(5,5,5),c=new ts({name:"CubemapFromEquirect",uniforms:Xr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:jn,blending:Qa});c.uniforms.tEquirect.value=n;const u=new Cn(o,c),h=n.minFilter;return n.minFilter===ws&&(n.minFilter=Ii),new C1(1,10,this).update(t,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(c)}}class Nr extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U1={type:"move"};class rd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,u=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){u=!0;for(const A of t.hand.values()){const S=n.getJointPose(A,a),x=this._getHandJoint(p,A);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=g.position.distanceTo(_.position),y=.02,E=.005;p.inputState.pinching&&v>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return h!==null&&(h.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new Nr;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}class xu{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(t),this.density=n}clone(){return new xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}let L1=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};class N1 extends Hn{constructor(t=null,n=1,a=1,o,c,u,h,m,p=si,g=si,_,v){super(null,u,h,m,p,g,o,c,_,v),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class q_ extends wi{constructor(t,n,a,o=1){super(t,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cr=new qe,Y_=new qe,Wc=[],j_=new Os,O1=new qe,Jo=new Cn,$o=new Yr;class fa extends Cn{constructor(t,n,a){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new q_(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<a;o++)this.setMatrixAt(o,O1)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Cr),j_.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(j_)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Cr),$o.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union($o)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const a=n.morphTargetInfluences,o=this.morphTexture.source.data.data,c=a.length+1,u=t*c+1;for(let h=0;h<a.length;h++)a[h]=o[u+h]}raycast(t,n){const a=this.matrixWorld,o=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(a),t.ray.intersectsSphere($o)!==!1))for(let c=0;c<o;c++){this.getMatrixAt(c,Cr),Y_.multiplyMatrices(a,Cr),Jo.matrixWorld=Y_,Jo.raycast(t,Wc);for(let u=0,h=Wc.length;u<h;u++){const m=Wc[u];m.instanceId=c,m.object=this,n.push(m)}Wc.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new q_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const a=n.morphTargetInfluences,o=a.length+1;this.morphTexture===null&&(this.morphTexture=new N1(new Float32Array(o*this.count),o,this.count,yp,Bi));const c=this.morphTexture.source.data.data;let u=0;for(let p=0;p<a.length;p++)u+=a[p];const h=this.geometry.morphTargetsRelative?1:1-u,m=o*t;c[m]=h,c.set(a,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const od=new q,P1=new q,z1=new me;class ha{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=od.subVectors(a,n).cross(P1.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const a=t.delta(od),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||z1.getNormalMatrix(t),o=this.coplanarPoint(od).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new Yr,I1=new Vt(.5,.5),qc=new q;class Ap{constructor(t=new ha,n=new ha,a=new ha,o=new ha,c=new ha,u=new ha){this.planes=[t,n,a,o,c,u]}set(t,n,a,o,c,u){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(a),h[3].copy(o),h[4].copy(c),h[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=Fi,a=!1){const o=this.planes,c=t.elements,u=c[0],h=c[1],m=c[2],p=c[3],g=c[4],_=c[5],v=c[6],y=c[7],E=c[8],A=c[9],S=c[10],x=c[11],P=c[12],U=c[13],T=c[14],I=c[15];if(o[0].setComponents(p-u,y-g,x-E,I-P).normalize(),o[1].setComponents(p+u,y+g,x+E,I+P).normalize(),o[2].setComponents(p+h,y+_,x+A,I+U).normalize(),o[3].setComponents(p-h,y-_,x-A,I-U).normalize(),a)o[4].setComponents(m,v,S,T).normalize(),o[5].setComponents(p-m,y-v,x-S,I-T).normalize();else if(o[4].setComponents(p-m,y-v,x-S,I-T).normalize(),n===Fi)o[5].setComponents(p+m,y+v,x+S,I+T).normalize();else if(n===_u)o[5].setComponents(m,v,S,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);const n=I1.distanceTo(t.center);return Ss.radius=.7071067811865476+n,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(qc.x=o.normal.x>0?t.max.x:t.min.x,qc.y=o.normal.y>0?t.max.y:t.min.y,qc.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(qc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fx extends jr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yu=new q,Su=new q,Z_=new qe,tl=new bu,Yc=new Yr,ld=new q,K_=new q;class B1 extends on{constructor(t=new ri,n=new fx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)yu.fromBufferAttribute(n,o-1),Su.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=yu.distanceTo(Su);t.setAttribute("lineDistance",new bn(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Yc.copy(a.boundingSphere),Yc.applyMatrix4(o),Yc.radius+=c,t.ray.intersectsSphere(Yc)===!1)return;Z_.copy(o).invert(),tl.copy(t.ray).applyMatrix4(Z_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,g=a.index,v=a.attributes.position;if(g!==null){const y=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let A=y,S=E-1;A<S;A+=p){const x=g.getX(A),P=g.getX(A+1),U=jc(this,t,tl,m,x,P,A);U&&n.push(U)}if(this.isLineLoop){const A=g.getX(E-1),S=g.getX(y),x=jc(this,t,tl,m,A,S,E-1);x&&n.push(x)}}else{const y=Math.max(0,u.start),E=Math.min(v.count,u.start+u.count);for(let A=y,S=E-1;A<S;A+=p){const x=jc(this,t,tl,m,A,A+1,A);x&&n.push(x)}if(this.isLineLoop){const A=jc(this,t,tl,m,E-1,y,E-1);A&&n.push(A)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function jc(r,t,n,a,o,c,u){const h=r.geometry.attributes.position;if(yu.fromBufferAttribute(h,o),Su.fromBufferAttribute(h,c),n.distanceSqToSegment(yu,Su,ld,K_)>a)return;ld.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(ld);if(!(p<t.near||p>t.far))return{distance:p,point:K_.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const Q_=new q,J_=new q;class $_ extends B1{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[];for(let o=0,c=n.count;o<c;o+=2)Q_.fromBufferAttribute(n,o),J_.fromBufferAttribute(n,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+Q_.distanceTo(J_);t.setAttribute("lineDistance",new bn(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hx extends Hn{constructor(t,n,a=Cs,o,c,u,h=si,m=si,p,g=ul,_=1){if(g!==ul&&g!==fl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:n,depth:_};super(v,o,c,u,h,m,g,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Tu extends ri{constructor(t=1,n=1,a=1,o=32,c=1,u=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:h,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const g=[],_=[],v=[],y=[];let E=0;const A=[],S=a/2;let x=0;P(),u===!1&&(t>0&&U(!0),n>0&&U(!1)),this.setIndex(g),this.setAttribute("position",new bn(_,3)),this.setAttribute("normal",new bn(v,3)),this.setAttribute("uv",new bn(y,2));function P(){const T=new q,I=new q;let H=0;const F=(n-t)/a;for(let z=0;z<=c;z++){const R=[],C=z/c,O=C*(n-t)+t;for(let tt=0;tt<=o;tt++){const ot=tt/o,dt=ot*m+h,ht=Math.sin(dt),B=Math.cos(dt);I.x=O*ht,I.y=-C*a+S,I.z=O*B,_.push(I.x,I.y,I.z),T.set(ht,F,B).normalize(),v.push(T.x,T.y,T.z),y.push(ot,1-C),R.push(E++)}A.push(R)}for(let z=0;z<o;z++)for(let R=0;R<c;R++){const C=A[R][z],O=A[R+1][z],tt=A[R+1][z+1],ot=A[R][z+1];(t>0||R!==0)&&(g.push(C,O,ot),H+=3),(n>0||R!==c-1)&&(g.push(O,tt,ot),H+=3)}p.addGroup(x,H,0),x+=H}function U(T){const I=E,H=new Vt,F=new q;let z=0;const R=T===!0?t:n,C=T===!0?1:-1;for(let tt=1;tt<=o;tt++)_.push(0,S*C,0),v.push(0,C,0),y.push(.5,.5),E++;const O=E;for(let tt=0;tt<=o;tt++){const dt=tt/o*m+h,ht=Math.cos(dt),B=Math.sin(dt);F.x=R*B,F.y=S*C,F.z=R*ht,_.push(F.x,F.y,F.z),v.push(0,C,0),H.x=ht*.5+.5,H.y=B*.5*C+.5,y.push(H.x,H.y),E++}for(let tt=0;tt<o;tt++){const ot=I+tt,dt=O+tt;T===!0?g.push(dt,dt+1,ot):g.push(dt+1,dt,ot),z+=3}p.addGroup(x,z,T===!0?1:2),x+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rp extends Tu{constructor(t=1,n=1,a=32,o=1,c=!1,u=0,h=Math.PI*2){super(0,t,n,a,o,c,u,h),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:a,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:h}}static fromJSON(t){return new Rp(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wp extends ri{constructor(t=[],n=[],a=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:a,detail:o};const c=[],u=[];h(o),p(a),g(),this.setAttribute("position",new bn(c,3)),this.setAttribute("normal",new bn(c.slice(),3)),this.setAttribute("uv",new bn(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function h(P){const U=new q,T=new q,I=new q;for(let H=0;H<n.length;H+=3)y(n[H+0],U),y(n[H+1],T),y(n[H+2],I),m(U,T,I,P)}function m(P,U,T,I){const H=I+1,F=[];for(let z=0;z<=H;z++){F[z]=[];const R=P.clone().lerp(T,z/H),C=U.clone().lerp(T,z/H),O=H-z;for(let tt=0;tt<=O;tt++)tt===0&&z===H?F[z][tt]=R:F[z][tt]=R.clone().lerp(C,tt/O)}for(let z=0;z<H;z++)for(let R=0;R<2*(H-z)-1;R++){const C=Math.floor(R/2);R%2===0?(v(F[z][C+1]),v(F[z+1][C]),v(F[z][C])):(v(F[z][C+1]),v(F[z+1][C+1]),v(F[z+1][C]))}}function p(P){const U=new q;for(let T=0;T<c.length;T+=3)U.x=c[T+0],U.y=c[T+1],U.z=c[T+2],U.normalize().multiplyScalar(P),c[T+0]=U.x,c[T+1]=U.y,c[T+2]=U.z}function g(){const P=new q;for(let U=0;U<c.length;U+=3){P.x=c[U+0],P.y=c[U+1],P.z=c[U+2];const T=S(P)/2/Math.PI+.5,I=x(P)/Math.PI+.5;u.push(T,1-I)}E(),_()}function _(){for(let P=0;P<u.length;P+=6){const U=u[P+0],T=u[P+2],I=u[P+4],H=Math.max(U,T,I),F=Math.min(U,T,I);H>.9&&F<.1&&(U<.2&&(u[P+0]+=1),T<.2&&(u[P+2]+=1),I<.2&&(u[P+4]+=1))}}function v(P){c.push(P.x,P.y,P.z)}function y(P,U){const T=P*3;U.x=t[T+0],U.y=t[T+1],U.z=t[T+2]}function E(){const P=new q,U=new q,T=new q,I=new q,H=new Vt,F=new Vt,z=new Vt;for(let R=0,C=0;R<c.length;R+=9,C+=6){P.set(c[R+0],c[R+1],c[R+2]),U.set(c[R+3],c[R+4],c[R+5]),T.set(c[R+6],c[R+7],c[R+8]),H.set(u[C+0],u[C+1]),F.set(u[C+2],u[C+3]),z.set(u[C+4],u[C+5]),I.copy(P).add(U).add(T).divideScalar(3);const O=S(I);A(H,C+0,P,O),A(F,C+2,U,O),A(z,C+4,T,O)}}function A(P,U,T,I){I<0&&P.x===1&&(u[U]=P.x-1),T.x===0&&T.z===0&&(u[U]=I/2/Math.PI+.5)}function S(P){return Math.atan2(P.z,-P.x)}function x(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wp(t.vertices,t.indices,t.radius,t.details)}}const Zc=new q,Kc=new q,cd=new q,Qc=new _i;class F1 extends ri{constructor(t=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:n},t!==null){const o=Math.pow(10,4),c=Math.cos(il*n),u=t.getIndex(),h=t.getAttribute("position"),m=u?u.count:h.count,p=[0,0,0],g=["a","b","c"],_=new Array(3),v={},y=[];for(let E=0;E<m;E+=3){u?(p[0]=u.getX(E),p[1]=u.getX(E+1),p[2]=u.getX(E+2)):(p[0]=E,p[1]=E+1,p[2]=E+2);const{a:A,b:S,c:x}=Qc;if(A.fromBufferAttribute(h,p[0]),S.fromBufferAttribute(h,p[1]),x.fromBufferAttribute(h,p[2]),Qc.getNormal(cd),_[0]=`${Math.round(A.x*o)},${Math.round(A.y*o)},${Math.round(A.z*o)}`,_[1]=`${Math.round(S.x*o)},${Math.round(S.y*o)},${Math.round(S.z*o)}`,_[2]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let P=0;P<3;P++){const U=(P+1)%3,T=_[P],I=_[U],H=Qc[g[P]],F=Qc[g[U]],z=`${T}_${I}`,R=`${I}_${T}`;R in v&&v[R]?(cd.dot(v[R].normal)<=c&&(y.push(H.x,H.y,H.z),y.push(F.x,F.y,F.z)),v[R]=null):z in v||(v[z]={index0:p[P],index1:p[U],normal:cd.clone()})}}for(const E in v)if(v[E]){const{index0:A,index1:S}=v[E];Zc.fromBufferAttribute(h,A),Kc.fromBufferAttribute(h,S),y.push(Zc.x,Zc.y,Zc.z),y.push(Kc.x,Kc.y,Kc.z)}this.setAttribute("position",new bn(y,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const c=a.length;let u;n?u=n:u=t*a[c-1];let h=0,m=c-1,p;for(;h<=m;)if(o=Math.floor(h+(m-h)/2),p=a[o]-u,p<0)h=o+1;else if(p>0)m=o-1;else{m=o;break}if(o=m,a[o]===u)return o/(c-1);const g=a[o],v=a[o+1]-g,y=(u-g)/v;return(o+y)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),h=this.getPoint(c),m=n||(u.isVector2?new Vt:new q);return m.copy(h).sub(u).normalize(),m}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new q,o=[],c=[],u=[],h=new q,m=new qe;for(let y=0;y<=t;y++){const E=y/t;o[y]=this.getTangentAt(E,new q)}c[0]=new q,u[0]=new q;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),_=Math.abs(o[0].y),v=Math.abs(o[0].z);g<=p&&(p=g,a.set(1,0,0)),_<=p&&(p=_,a.set(0,1,0)),v<=p&&a.set(0,0,1),h.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],h),u[0].crossVectors(o[0],c[0]);for(let y=1;y<=t;y++){if(c[y]=c[y-1].clone(),u[y]=u[y-1].clone(),h.crossVectors(o[y-1],o[y]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(ye(o[y-1].dot(o[y]),-1,1));c[y].applyMatrix4(m.makeRotationAxis(h,E))}u[y].crossVectors(o[y],c[y])}if(n===!0){let y=Math.acos(ye(c[0].dot(c[t]),-1,1));y/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(y=-y);for(let E=1;E<=t;E++)c[E].applyMatrix4(m.makeRotationAxis(o[E],y*E)),u[E].crossVectors(o[E],c[E])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cp extends Vi{constructor(t=0,n=0,a=1,o=1,c=0,u=Math.PI*2,h=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=u,this.aClockwise=h,this.aRotation=m}getPoint(t,n=new Vt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const u=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(u?c=0:c=o),this.aClockwise===!0&&!u&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let m=this.aX+this.xRadius*Math.cos(h),p=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),_=Math.sin(this.aRotation),v=m-this.aX,y=p-this.aY;m=v*g-y*_+this.aX,p=v*_+y*g+this.aY}return a.set(m,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class H1 extends Cp{constructor(t,n,a,o,c,u){super(t,n,a,a,o,c,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Dp(){let r=0,t=0,n=0,a=0;function o(c,u,h,m){r=c,t=h,n=-3*c+3*u-2*h-m,a=2*c-2*u+h+m}return{initCatmullRom:function(c,u,h,m,p){o(u,h,p*(h-c),p*(m-u))},initNonuniformCatmullRom:function(c,u,h,m,p,g,_){let v=(u-c)/p-(h-c)/(p+g)+(h-u)/g,y=(h-u)/g-(m-u)/(g+_)+(m-h)/_;v*=g,y*=g,o(u,h,v,y)},calc:function(c){const u=c*c,h=u*c;return r+t*c+n*u+a*h}}}const Jc=new q,ud=new Dp,fd=new Dp,hd=new Dp;class G1 extends Vi{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new q){const a=n,o=this.points,c=o.length,u=(c-(this.closed?0:1))*t;let h=Math.floor(u),m=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let p,g;this.closed||h>0?p=o[(h-1)%c]:(Jc.subVectors(o[0],o[1]).add(o[0]),p=Jc);const _=o[h%c],v=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(Jc.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(_),y),A=Math.pow(_.distanceToSquared(v),y),S=Math.pow(v.distanceToSquared(g),y);A<1e-4&&(A=1),E<1e-4&&(E=A),S<1e-4&&(S=A),ud.initNonuniformCatmullRom(p.x,_.x,v.x,g.x,E,A,S),fd.initNonuniformCatmullRom(p.y,_.y,v.y,g.y,E,A,S),hd.initNonuniformCatmullRom(p.z,_.z,v.z,g.z,E,A,S)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(p.x,_.x,v.x,g.x,this.tension),fd.initCatmullRom(p.y,_.y,v.y,g.y,this.tension),hd.initCatmullRom(p.z,_.z,v.z,g.z,this.tension));return a.set(ud.calc(m),fd.calc(m),hd.calc(m)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new q().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function tv(r,t,n,a,o){const c=(a-t)*.5,u=(o-n)*.5,h=r*r,m=r*h;return(2*n-2*a+c+u)*m+(-3*n+3*a-2*c-u)*h+c*r+n}function V1(r,t){const n=1-r;return n*n*t}function k1(r,t){return 2*(1-r)*r*t}function X1(r,t){return r*r*t}function sl(r,t,n,a){return V1(r,t)+k1(r,n)+X1(r,a)}function W1(r,t){const n=1-r;return n*n*n*t}function q1(r,t){const n=1-r;return 3*n*n*r*t}function Y1(r,t){return 3*(1-r)*r*r*t}function j1(r,t){return r*r*r*t}function rl(r,t,n,a,o){return W1(r,t)+q1(r,n)+Y1(r,a)+j1(r,o)}class dx extends Vi{constructor(t=new Vt,n=new Vt,a=new Vt,o=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Vt){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(rl(t,o.x,c.x,u.x,h.x),rl(t,o.y,c.y,u.y,h.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z1 extends Vi{constructor(t=new q,n=new q,a=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new q){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(rl(t,o.x,c.x,u.x,h.x),rl(t,o.y,c.y,u.y,h.y),rl(t,o.z,c.z,u.z,h.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class px extends Vi{constructor(t=new Vt,n=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Vt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Vt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class K1 extends Vi{constructor(t=new q,n=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new q){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new q){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mx extends Vi{constructor(t=new Vt,n=new Vt,a=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Vt){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(sl(t,o.x,c.x,u.x),sl(t,o.y,c.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Q1 extends Vi{constructor(t=new q,n=new q,a=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new q){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(sl(t,o.x,c.x,u.x),sl(t,o.y,c.y,u.y),sl(t,o.z,c.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gx extends Vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Vt){const a=n,o=this.points,c=(o.length-1)*t,u=Math.floor(c),h=c-u,m=o[u===0?u:u-1],p=o[u],g=o[u>o.length-2?o.length-1:u+1],_=o[u>o.length-3?o.length-1:u+2];return a.set(tv(h,m.x,p.x,g.x,_.x),tv(h,m.y,p.y,g.y,_.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Vt().fromArray(o))}return this}}var cp=Object.freeze({__proto__:null,ArcCurve:H1,CatmullRomCurve3:G1,CubicBezierCurve:dx,CubicBezierCurve3:Z1,EllipseCurve:Cp,LineCurve:px,LineCurve3:K1,QuadraticBezierCurve:mx,QuadraticBezierCurve3:Q1,SplineCurve:gx});class J1 extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cp[a](n,t))}return this}getPoint(t,n){const a=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=a){const u=o[c]-a,h=this.curves[c],m=h.getLength(),p=m===0?0:1-u/m;return h.getPointAt(p,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let a=0,o=this.curves.length;a<o;a++)n+=this.curves[a].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let a;for(let o=0,c=this.curves;o<c.length;o++){const u=c[o],h=u.isEllipseCurve?t*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?t*u.points.length:t,m=u.getPoints(h);for(let p=0;p<m.length;p++){const g=m[p];a&&a.equals(g)||(n.push(g),a=g)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,a=this.curves.length;n<a;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(new cp[o.type]().fromJSON(o))}return this}}class ev extends J1{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,a=t.length;n<a;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const a=new px(this.currentPoint.clone(),new Vt(t,n));return this.curves.push(a),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,a,o){const c=new mx(this.currentPoint.clone(),new Vt(t,n),new Vt(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}bezierCurveTo(t,n,a,o,c,u){const h=new dx(this.currentPoint.clone(),new Vt(t,n),new Vt(a,o),new Vt(c,u));return this.curves.push(h),this.currentPoint.set(c,u),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),a=new gx(n);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,a,o,c,u){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(t+h,n+m,a,o,c,u),this}absarc(t,n,a,o,c,u){return this.absellipse(t,n,a,a,o,c,u),this}ellipse(t,n,a,o,c,u,h,m){const p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+p,n+g,a,o,c,u,h,m),this}absellipse(t,n,a,o,c,u,h,m){const p=new Cp(t,n,a,o,c,u,h,m);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _x extends ev{constructor(t){super(t),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let a=0,o=this.holes.length;a<o;a++)n[a]=this.holes[a].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,a=this.holes.length;n<a;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(new ev().fromJSON(o))}return this}}function $1(r,t,n=2){const a=t&&t.length,o=a?t[0]*n:r.length;let c=vx(r,0,o,n,!0);const u=[];if(!c||c.next===c.prev)return u;let h,m,p;if(a&&(c=aE(r,t,c,n)),r.length>80*n){h=1/0,m=1/0;let g=-1/0,_=-1/0;for(let v=n;v<o;v+=n){const y=r[v],E=r[v+1];y<h&&(h=y),E<m&&(m=E),y>g&&(g=y),E>_&&(_=E)}p=Math.max(g-h,_-m),p=p!==0?32767/p:0}return hl(c,u,n,h,m,p,0),u}function vx(r,t,n,a,o){let c;if(o===mE(r,t,n,a)>0)for(let u=t;u<n;u+=a)c=nv(u/a|0,r[u],r[u+1],c);else for(let u=n-a;u>=t;u-=a)c=nv(u/a|0,r[u],r[u+1],c);return c&&Wr(c,c.next)&&(pl(c),c=c.next),c}function Ls(r,t){if(!r)return r;t||(t=r);let n=r,a;do if(a=!1,!n.steiner&&(Wr(n,n.next)||Je(n.prev,n,n.next)===0)){if(pl(n),n=t=n.prev,n===n.next)break;a=!0}else n=n.next;while(a||n!==t);return t}function hl(r,t,n,a,o,c,u){if(!r)return;!u&&c&&cE(r,a,o,c);let h=r;for(;r.prev!==r.next;){const m=r.prev,p=r.next;if(c?eE(r,a,o,c):tE(r)){t.push(m.i,r.i,p.i),pl(r),r=p.next,h=p.next;continue}if(r=p,r===h){u?u===1?(r=nE(Ls(r),t),hl(r,t,n,a,o,c,2)):u===2&&iE(r,t,n,a,o,c):hl(Ls(r),t,n,a,o,c,1);break}}}function tE(r){const t=r.prev,n=r,a=r.next;if(Je(t,n,a)>=0)return!1;const o=t.x,c=n.x,u=a.x,h=t.y,m=n.y,p=a.y,g=Math.min(o,c,u),_=Math.min(h,m,p),v=Math.max(o,c,u),y=Math.max(h,m,p);let E=a.next;for(;E!==t;){if(E.x>=g&&E.x<=v&&E.y>=_&&E.y<=y&&el(o,h,c,m,u,p,E.x,E.y)&&Je(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function eE(r,t,n,a){const o=r.prev,c=r,u=r.next;if(Je(o,c,u)>=0)return!1;const h=o.x,m=c.x,p=u.x,g=o.y,_=c.y,v=u.y,y=Math.min(h,m,p),E=Math.min(g,_,v),A=Math.max(h,m,p),S=Math.max(g,_,v),x=up(y,E,t,n,a),P=up(A,S,t,n,a);let U=r.prevZ,T=r.nextZ;for(;U&&U.z>=x&&T&&T.z<=P;){if(U.x>=y&&U.x<=A&&U.y>=E&&U.y<=S&&U!==o&&U!==u&&el(h,g,m,_,p,v,U.x,U.y)&&Je(U.prev,U,U.next)>=0||(U=U.prevZ,T.x>=y&&T.x<=A&&T.y>=E&&T.y<=S&&T!==o&&T!==u&&el(h,g,m,_,p,v,T.x,T.y)&&Je(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;U&&U.z>=x;){if(U.x>=y&&U.x<=A&&U.y>=E&&U.y<=S&&U!==o&&U!==u&&el(h,g,m,_,p,v,U.x,U.y)&&Je(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;T&&T.z<=P;){if(T.x>=y&&T.x<=A&&T.y>=E&&T.y<=S&&T!==o&&T!==u&&el(h,g,m,_,p,v,T.x,T.y)&&Je(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function nE(r,t){let n=r;do{const a=n.prev,o=n.next.next;!Wr(a,o)&&yx(a,n,n.next,o)&&dl(a,o)&&dl(o,a)&&(t.push(a.i,n.i,o.i),pl(n),pl(n.next),n=r=o),n=n.next}while(n!==r);return Ls(n)}function iE(r,t,n,a,o,c){let u=r;do{let h=u.next.next;for(;h!==u.prev;){if(u.i!==h.i&&hE(u,h)){let m=Sx(u,h);u=Ls(u,u.next),m=Ls(m,m.next),hl(u,t,n,a,o,c,0),hl(m,t,n,a,o,c,0);return}h=h.next}u=u.next}while(u!==r)}function aE(r,t,n,a){const o=[];for(let c=0,u=t.length;c<u;c++){const h=t[c]*a,m=c<u-1?t[c+1]*a:r.length,p=vx(r,h,m,a,!1);p===p.next&&(p.steiner=!0),o.push(fE(p))}o.sort(sE);for(let c=0;c<o.length;c++)n=rE(o[c],n);return n}function sE(r,t){let n=r.x-t.x;if(n===0&&(n=r.y-t.y,n===0)){const a=(r.next.y-r.y)/(r.next.x-r.x),o=(t.next.y-t.y)/(t.next.x-t.x);n=a-o}return n}function rE(r,t){const n=oE(r,t);if(!n)return t;const a=Sx(n,r);return Ls(a,a.next),Ls(n,n.next)}function oE(r,t){let n=t;const a=r.x,o=r.y;let c=-1/0,u;if(Wr(r,n))return n;do{if(Wr(r,n.next))return n.next;if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const _=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(_<=a&&_>c&&(c=_,u=n.x<n.next.x?n:n.next,_===a))return u}n=n.next}while(n!==t);if(!u)return null;const h=u,m=u.x,p=u.y;let g=1/0;n=u;do{if(a>=n.x&&n.x>=m&&a!==n.x&&xx(o<p?a:c,o,m,p,o<p?c:a,o,n.x,n.y)){const _=Math.abs(o-n.y)/(a-n.x);dl(n,r)&&(_<g||_===g&&(n.x>u.x||n.x===u.x&&lE(u,n)))&&(u=n,g=_)}n=n.next}while(n!==h);return u}function lE(r,t){return Je(r.prev,r,t.prev)<0&&Je(t.next,r,r.next)<0}function cE(r,t,n,a){let o=r;do o.z===0&&(o.z=up(o.x,o.y,t,n,a)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,uE(o)}function uE(r){let t,n=1;do{let a=r,o;r=null;let c=null;for(t=0;a;){t++;let u=a,h=0;for(let p=0;p<n&&(h++,u=u.nextZ,!!u);p++);let m=n;for(;h>0||m>0&&u;)h!==0&&(m===0||!u||a.z<=u.z)?(o=a,a=a.nextZ,h--):(o=u,u=u.nextZ,m--),c?c.nextZ=o:r=o,o.prevZ=c,c=o;a=u}c.nextZ=null,n*=2}while(t>1);return r}function up(r,t,n,a,o){return r=(r-n)*o|0,t=(t-a)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function fE(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function xx(r,t,n,a,o,c,u,h){return(o-u)*(t-h)>=(r-u)*(c-h)&&(r-u)*(a-h)>=(n-u)*(t-h)&&(n-u)*(c-h)>=(o-u)*(a-h)}function el(r,t,n,a,o,c,u,h){return!(r===u&&t===h)&&xx(r,t,n,a,o,c,u,h)}function hE(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!dE(r,t)&&(dl(r,t)&&dl(t,r)&&pE(r,t)&&(Je(r.prev,r,t.prev)||Je(r,t.prev,t))||Wr(r,t)&&Je(r.prev,r,r.next)>0&&Je(t.prev,t,t.next)>0)}function Je(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function Wr(r,t){return r.x===t.x&&r.y===t.y}function yx(r,t,n,a){const o=tu(Je(r,t,n)),c=tu(Je(r,t,a)),u=tu(Je(n,a,r)),h=tu(Je(n,a,t));return!!(o!==c&&u!==h||o===0&&$c(r,n,t)||c===0&&$c(r,a,t)||u===0&&$c(n,r,a)||h===0&&$c(n,t,a))}function $c(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function tu(r){return r>0?1:r<0?-1:0}function dE(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&yx(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function dl(r,t){return Je(r.prev,r,r.next)<0?Je(r,t,r.next)>=0&&Je(r,r.prev,t)>=0:Je(r,t,r.prev)<0||Je(r,r.next,t)<0}function pE(r,t){let n=r,a=!1;const o=(r.x+t.x)/2,c=(r.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==r);return a}function Sx(r,t){const n=fp(r.i,r.x,r.y),a=fp(t.i,t.x,t.y),o=r.next,c=t.prev;return r.next=t,t.prev=r,n.next=o,o.prev=n,a.next=n,n.prev=a,c.next=a,a.prev=c,a}function nv(r,t,n,a){const o=fp(r,t,n);return a?(o.next=a.next,o.prev=a,a.next.prev=o,a.next=o):(o.prev=o,o.next=o),o}function pl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function fp(r,t,n){return{i:r,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mE(r,t,n,a){let o=0;for(let c=t,u=n-a;c<n;c+=a)o+=(r[u]-r[c])*(r[c+1]+r[u+1]),u=c;return o}class gE{static triangulate(t,n,a=2){return $1(t,n,a)}}class Or{static area(t){const n=t.length;let a=0;for(let o=n-1,c=0;c<n;o=c++)a+=t[o].x*t[c].y-t[c].x*t[o].y;return a*.5}static isClockWise(t){return Or.area(t)<0}static triangulateShape(t,n){const a=[],o=[],c=[];iv(t),av(a,t);let u=t.length;n.forEach(iv);for(let m=0;m<n.length;m++)o.push(u),u+=n[m].length,av(a,n[m]);const h=gE.triangulate(a,o);for(let m=0;m<h.length;m+=3)c.push(h.slice(m,m+3));return c}}function iv(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function av(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}class Up extends ri{constructor(t=new _x([new Vt(.5,.5),new Vt(-.5,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const a=this,o=[],c=[];for(let h=0,m=t.length;h<m;h++){const p=t[h];u(p)}this.setAttribute("position",new bn(o,3)),this.setAttribute("uv",new bn(c,2)),this.computeVertexNormals();function u(h){const m=[],p=n.curveSegments!==void 0?n.curveSegments:12,g=n.steps!==void 0?n.steps:1,_=n.depth!==void 0?n.depth:1;let v=n.bevelEnabled!==void 0?n.bevelEnabled:!0,y=n.bevelThickness!==void 0?n.bevelThickness:.2,E=n.bevelSize!==void 0?n.bevelSize:y-.1,A=n.bevelOffset!==void 0?n.bevelOffset:0,S=n.bevelSegments!==void 0?n.bevelSegments:3;const x=n.extrudePath,P=n.UVGenerator!==void 0?n.UVGenerator:_E;let U,T=!1,I,H,F,z;x&&(U=x.getSpacedPoints(g),T=!0,v=!1,I=x.computeFrenetFrames(g,!1),H=new q,F=new q,z=new q),v||(S=0,y=0,E=0,A=0);const R=h.extractPoints(p);let C=R.shape;const O=R.holes;if(!Or.isClockWise(C)){C=C.reverse();for(let Tt=0,vt=O.length;Tt<vt;Tt++){const Nt=O[Tt];Or.isClockWise(Nt)&&(O[Tt]=Nt.reverse())}}function ot(Tt){const Nt=10000000000000001e-36;let gt=Tt[0];for(let kt=1;kt<=Tt.length;kt++){const Ut=kt%Tt.length,Y=Tt[Ut],Lt=Y.x-gt.x,$t=Y.y-gt.y,L=Lt*Lt+$t*$t,b=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(gt.x),Math.abs(gt.y)),et=Nt*b*b;if(L<=et){Tt.splice(Ut,1),kt--;continue}gt=Y}}ot(C),O.forEach(ot);const dt=O.length,ht=C;for(let Tt=0;Tt<dt;Tt++){const vt=O[Tt];C=C.concat(vt)}function B(Tt,vt,Nt){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Tt.clone().addScaledVector(vt,Nt)}const k=C.length;function Z(Tt,vt,Nt){let gt,kt,Ut;const Y=Tt.x-vt.x,Lt=Tt.y-vt.y,$t=Nt.x-Tt.x,L=Nt.y-Tt.y,b=Y*Y+Lt*Lt,et=Y*L-Lt*$t;if(Math.abs(et)>Number.EPSILON){const ft=Math.sqrt(b),Mt=Math.sqrt($t*$t+L*L),pt=vt.x-Lt/ft,qt=vt.y+Y/ft,Gt=Nt.x-L/Mt,te=Nt.y+$t/Mt,mt=((Gt-pt)*L-(te-qt)*$t)/(Y*L-Lt*$t);gt=pt+Y*mt-Tt.x,kt=qt+Lt*mt-Tt.y;const rt=gt*gt+kt*kt;if(rt<=2)return new Vt(gt,kt);Ut=Math.sqrt(rt/2)}else{let ft=!1;Y>Number.EPSILON?$t>Number.EPSILON&&(ft=!0):Y<-Number.EPSILON?$t<-Number.EPSILON&&(ft=!0):Math.sign(Lt)===Math.sign(L)&&(ft=!0),ft?(gt=-Lt,kt=Y,Ut=Math.sqrt(b)):(gt=Y,kt=Lt,Ut=Math.sqrt(b/2))}return new Vt(gt/Ut,kt/Ut)}const St=[];for(let Tt=0,vt=ht.length,Nt=vt-1,gt=Tt+1;Tt<vt;Tt++,Nt++,gt++)Nt===vt&&(Nt=0),gt===vt&&(gt=0),St[Tt]=Z(ht[Tt],ht[Nt],ht[gt]);const N=[];let Q,_t=St.concat();for(let Tt=0,vt=dt;Tt<vt;Tt++){const Nt=O[Tt];Q=[];for(let gt=0,kt=Nt.length,Ut=kt-1,Y=gt+1;gt<kt;gt++,Ut++,Y++)Ut===kt&&(Ut=0),Y===kt&&(Y=0),Q[gt]=Z(Nt[gt],Nt[Ut],Nt[Y]);N.push(Q),_t=_t.concat(Q)}let wt;if(S===0)wt=Or.triangulateShape(ht,O);else{const Tt=[],vt=[];for(let Nt=0;Nt<S;Nt++){const gt=Nt/S,kt=y*Math.cos(gt*Math.PI/2),Ut=E*Math.sin(gt*Math.PI/2)+A;for(let Y=0,Lt=ht.length;Y<Lt;Y++){const $t=B(ht[Y],St[Y],Ut);Zt($t.x,$t.y,-kt),gt===0&&Tt.push($t)}for(let Y=0,Lt=dt;Y<Lt;Y++){const $t=O[Y];Q=N[Y];const L=[];for(let b=0,et=$t.length;b<et;b++){const ft=B($t[b],Q[b],Ut);Zt(ft.x,ft.y,-kt),gt===0&&L.push(ft)}gt===0&&vt.push(L)}}wt=Or.triangulateShape(Tt,vt)}const Ht=wt.length,at=E+A;for(let Tt=0;Tt<k;Tt++){const vt=v?B(C[Tt],_t[Tt],at):C[Tt];T?(F.copy(I.normals[0]).multiplyScalar(vt.x),H.copy(I.binormals[0]).multiplyScalar(vt.y),z.copy(U[0]).add(F).add(H),Zt(z.x,z.y,z.z)):Zt(vt.x,vt.y,0)}for(let Tt=1;Tt<=g;Tt++)for(let vt=0;vt<k;vt++){const Nt=v?B(C[vt],_t[vt],at):C[vt];T?(F.copy(I.normals[Tt]).multiplyScalar(Nt.x),H.copy(I.binormals[Tt]).multiplyScalar(Nt.y),z.copy(U[Tt]).add(F).add(H),Zt(z.x,z.y,z.z)):Zt(Nt.x,Nt.y,_/g*Tt)}for(let Tt=S-1;Tt>=0;Tt--){const vt=Tt/S,Nt=y*Math.cos(vt*Math.PI/2),gt=E*Math.sin(vt*Math.PI/2)+A;for(let kt=0,Ut=ht.length;kt<Ut;kt++){const Y=B(ht[kt],St[kt],gt);Zt(Y.x,Y.y,_+Nt)}for(let kt=0,Ut=O.length;kt<Ut;kt++){const Y=O[kt];Q=N[kt];for(let Lt=0,$t=Y.length;Lt<$t;Lt++){const L=B(Y[Lt],Q[Lt],gt);T?Zt(L.x,L.y+U[g-1].y,U[g-1].x+Nt):Zt(L.x,L.y,_+Nt)}}}xt(),Dt();function xt(){const Tt=o.length/3;if(v){let vt=0,Nt=k*vt;for(let gt=0;gt<Ht;gt++){const kt=wt[gt];ie(kt[2]+Nt,kt[1]+Nt,kt[0]+Nt)}vt=g+S*2,Nt=k*vt;for(let gt=0;gt<Ht;gt++){const kt=wt[gt];ie(kt[0]+Nt,kt[1]+Nt,kt[2]+Nt)}}else{for(let vt=0;vt<Ht;vt++){const Nt=wt[vt];ie(Nt[2],Nt[1],Nt[0])}for(let vt=0;vt<Ht;vt++){const Nt=wt[vt];ie(Nt[0]+k*g,Nt[1]+k*g,Nt[2]+k*g)}}a.addGroup(Tt,o.length/3-Tt,0)}function Dt(){const Tt=o.length/3;let vt=0;Xt(ht,vt),vt+=ht.length;for(let Nt=0,gt=O.length;Nt<gt;Nt++){const kt=O[Nt];Xt(kt,vt),vt+=kt.length}a.addGroup(Tt,o.length/3-Tt,1)}function Xt(Tt,vt){let Nt=Tt.length;for(;--Nt>=0;){const gt=Nt;let kt=Nt-1;kt<0&&(kt=Tt.length-1);for(let Ut=0,Y=g+S*2;Ut<Y;Ut++){const Lt=k*Ut,$t=k*(Ut+1),L=vt+gt+Lt,b=vt+kt+Lt,et=vt+kt+$t,ft=vt+gt+$t;Te(L,b,et,ft)}}}function Zt(Tt,vt,Nt){m.push(Tt),m.push(vt),m.push(Nt)}function ie(Tt,vt,Nt){re(Tt),re(vt),re(Nt);const gt=o.length/3,kt=P.generateTopUV(a,o,gt-3,gt-2,gt-1);V(kt[0]),V(kt[1]),V(kt[2])}function Te(Tt,vt,Nt,gt){re(Tt),re(vt),re(gt),re(vt),re(Nt),re(gt);const kt=o.length/3,Ut=P.generateSideWallUV(a,o,kt-6,kt-3,kt-2,kt-1);V(Ut[0]),V(Ut[1]),V(Ut[3]),V(Ut[1]),V(Ut[2]),V(Ut[3])}function re(Tt){o.push(m[Tt*3+0]),o.push(m[Tt*3+1]),o.push(m[Tt*3+2])}function V(Tt){c.push(Tt.x),c.push(Tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,a=this.parameters.options;return vE(n,a,t)}static fromJSON(t,n){const a=[];for(let c=0,u=t.shapes.length;c<u;c++){const h=n[t.shapes[c]];a.push(h)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new cp[o.type]().fromJSON(o)),new Up(a,t.options)}}const _E={generateTopUV:function(r,t,n,a,o){const c=t[n*3],u=t[n*3+1],h=t[a*3],m=t[a*3+1],p=t[o*3],g=t[o*3+1];return[new Vt(c,u),new Vt(h,m),new Vt(p,g)]},generateSideWallUV:function(r,t,n,a,o,c){const u=t[n*3],h=t[n*3+1],m=t[n*3+2],p=t[a*3],g=t[a*3+1],_=t[a*3+2],v=t[o*3],y=t[o*3+1],E=t[o*3+2],A=t[c*3],S=t[c*3+1],x=t[c*3+2];return Math.abs(h-g)<Math.abs(u-p)?[new Vt(u,1-m),new Vt(p,1-_),new Vt(v,1-E),new Vt(A,1-x)]:[new Vt(h,1-m),new Vt(g,1-_),new Vt(y,1-E),new Vt(S,1-x)]}};function vE(r,t,n){if(n.shapes=[],Array.isArray(r))for(let a=0,o=r.length;a<o;a++){const c=r[a];n.shapes.push(c.uuid)}else n.shapes.push(r.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class Lp extends wp{constructor(t=1,n=0){const a=(1+Math.sqrt(5))/2,o=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,c,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Lp(t.radius,t.detail)}}class gl extends ri{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,u=n/2,h=Math.floor(a),m=Math.floor(o),p=h+1,g=m+1,_=t/h,v=n/m,y=[],E=[],A=[],S=[];for(let x=0;x<g;x++){const P=x*v-u;for(let U=0;U<p;U++){const T=U*_-c;E.push(T,-P,0),A.push(0,0,1),S.push(U/h),S.push(1-x/m)}}for(let x=0;x<m;x++)for(let P=0;P<h;P++){const U=P+p*x,T=P+p*(x+1),I=P+1+p*(x+1),H=P+1+p*x;y.push(U,T,H),y.push(T,I,H)}this.setIndex(y),this.setAttribute("position",new bn(E,3)),this.setAttribute("normal",new bn(A,3)),this.setAttribute("uv",new bn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.width,t.height,t.widthSegments,t.heightSegments)}}class Np extends jr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ex,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xE extends jr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=YM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yE extends jr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Mx extends on{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class SE extends Mx{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const dd=new qe,sv=new q,rv=new q;class ME{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ap,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;sv.setFromMatrixPosition(t.matrixWorld),n.position.copy(sv),rv.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(rv),n.updateMatrixWorld(),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd,n.coordinateSystem,n.reversedDepth),n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(dd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ex extends cx{constructor(t=-1,n=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,h=o+n,m=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class EE extends ME{constructor(){super(new Ex(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bE extends Mx{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new EE}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class TE extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ov=new qe;class AE{constructor(t,n,a=0,o=1/0){this.ray=new bu(t,n),this.near=a,this.far=o,this.camera=null,this.layers=new Tp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return ov.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ov),this}intersectObject(t,n=!0,a=[]){return hp(t,this,a,n),a.sort(lv),a}intersectObjects(t,n=!0,a=[]){for(let o=0,c=t.length;o<c;o++)hp(t[o],this,a,n);return a.sort(lv),a}}function lv(r,t){return r.distance-t.distance}function hp(r,t,n,a){let o=!0;if(r.layers.test(t.layers)&&r.raycast(t,n)===!1&&(o=!1),o===!0&&a===!0){const c=r.children;for(let u=0,h=c.length;u<h;u++)hp(c[u],t,n,!0)}}class cv{constructor(t=1,n=0,a=0){this.radius=t,this.phi=n,this.theta=a}set(t,n,a){return this.radius=t,this.phi=n,this.theta=a,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,a){return this.radius=Math.sqrt(t*t+n*n+a*a),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,a),this.phi=Math.acos(ye(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class RE extends Ns{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function uv(r,t,n,a){const o=wE(a);switch(n){case Qv:return r*t;case yp:return r*t/o.components*o.byteLength;case Sp:return r*t/o.components*o.byteLength;case $v:return r*t*2/o.components*o.byteLength;case Mp:return r*t*2/o.components*o.byteLength;case Jv:return r*t*3/o.components*o.byteLength;case Ri:return r*t*4/o.components*o.byteLength;case Ep:return r*t*4/o.components*o.byteLength;case cu:case uu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fu:case hu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Id:case Fd:return Math.max(r,16)*Math.max(t,8)/4;case zd:case Bd:return Math.max(r,8)*Math.max(t,8)/2;case Hd:case Gd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case kd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case qd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Yd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case jd:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Zd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Kd:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Qd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case $d:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case tp:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ep:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case np:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case du:case ip:case ap:return Math.ceil(r/4)*Math.ceil(t/4)*16;case tx:case sp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case rp:case op:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function wE(r){switch(r){case Hi:case jv:return{byteLength:1,components:1};case ll:case Zv:case ml:return{byteLength:2,components:1};case vp:case xp:return{byteLength:2,components:4};case Cs:case _p:case Bi:return{byteLength:4,components:1};case Kv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bx(){let r=null,t=!1,n=null,a=null;function o(c,u){n(c,u),a=r.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function CE(r){const t=new WeakMap;function n(h,m){const p=h.array,g=h.usage,_=p.byteLength,v=r.createBuffer();r.bindBuffer(m,v),r.bufferData(m,p,g),h.onUploadCallback();let y;if(p instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=r.SHORT;else if(p instanceof Uint32Array)y=r.UNSIGNED_INT;else if(p instanceof Int32Array)y=r.INT;else if(p instanceof Int8Array)y=r.BYTE;else if(p instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,m,p){const g=m.array,_=m.updateRanges;if(r.bindBuffer(p,h),_.length===0)r.bufferSubData(p,0,g);else{_.sort((y,E)=>y.start-E.start);let v=0;for(let y=1;y<_.length;y++){const E=_[v],A=_[y];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++v,_[v]=A)}_.length=v+1;for(let y=0,E=_.length;y<E;y++){const A=_[y];r.bufferSubData(p,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(r.deleteBuffer(m.buffer),t.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,n(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,h,m),p.version=h.version}}return{get:o,remove:c,update:u}}var DE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,LE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,IE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,FE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,XE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$E=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ub=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_b=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ST=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ET=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,TT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,AT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,RT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,IT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,BT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,FT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,VT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,XT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,KT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$T=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,aA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ve={alphahash_fragment:DE,alphahash_pars_fragment:UE,alphamap_fragment:LE,alphamap_pars_fragment:NE,alphatest_fragment:OE,alphatest_pars_fragment:PE,aomap_fragment:zE,aomap_pars_fragment:IE,batching_pars_vertex:BE,batching_vertex:FE,begin_vertex:HE,beginnormal_vertex:GE,bsdfs:VE,iridescence_fragment:kE,bumpmap_pars_fragment:XE,clipping_planes_fragment:WE,clipping_planes_pars_fragment:qE,clipping_planes_pars_vertex:YE,clipping_planes_vertex:jE,color_fragment:ZE,color_pars_fragment:KE,color_pars_vertex:QE,color_vertex:JE,common:$E,cube_uv_reflection_fragment:tb,defaultnormal_vertex:eb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:ab,emissivemap_pars_fragment:sb,colorspace_fragment:rb,colorspace_pars_fragment:ob,envmap_fragment:lb,envmap_common_pars_fragment:cb,envmap_pars_fragment:ub,envmap_pars_vertex:fb,envmap_physical_pars_fragment:Mb,envmap_vertex:hb,fog_vertex:db,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:gb,gradientmap_pars_fragment:_b,lightmap_pars_fragment:vb,lights_lambert_fragment:xb,lights_lambert_pars_fragment:yb,lights_pars_begin:Sb,lights_toon_fragment:Eb,lights_toon_pars_fragment:bb,lights_phong_fragment:Tb,lights_phong_pars_fragment:Ab,lights_physical_fragment:Rb,lights_physical_pars_fragment:wb,lights_fragment_begin:Cb,lights_fragment_maps:Db,lights_fragment_end:Ub,logdepthbuf_fragment:Lb,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:Pb,map_fragment:zb,map_pars_fragment:Ib,map_particle_fragment:Bb,map_particle_pars_fragment:Fb,metalnessmap_fragment:Hb,metalnessmap_pars_fragment:Gb,morphinstance_vertex:Vb,morphcolor_vertex:kb,morphnormal_vertex:Xb,morphtarget_pars_vertex:Wb,morphtarget_vertex:qb,normal_fragment_begin:Yb,normal_fragment_maps:jb,normal_pars_fragment:Zb,normal_pars_vertex:Kb,normal_vertex:Qb,normalmap_pars_fragment:Jb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:tT,clearcoat_pars_fragment:eT,iridescence_pars_fragment:nT,opaque_fragment:iT,packing:aT,premultiplied_alpha_fragment:sT,project_vertex:rT,dithering_fragment:oT,dithering_pars_fragment:lT,roughnessmap_fragment:cT,roughnessmap_pars_fragment:uT,shadowmap_pars_fragment:fT,shadowmap_pars_vertex:hT,shadowmap_vertex:dT,shadowmask_pars_fragment:pT,skinbase_vertex:mT,skinning_pars_vertex:gT,skinning_vertex:_T,skinnormal_vertex:vT,specularmap_fragment:xT,specularmap_pars_fragment:yT,tonemapping_fragment:ST,tonemapping_pars_fragment:MT,transmission_fragment:ET,transmission_pars_fragment:bT,uv_pars_fragment:TT,uv_pars_vertex:AT,uv_vertex:RT,worldpos_vertex:wT,background_vert:CT,background_frag:DT,backgroundCube_vert:UT,backgroundCube_frag:LT,cube_vert:NT,cube_frag:OT,depth_vert:PT,depth_frag:zT,distanceRGBA_vert:IT,distanceRGBA_frag:BT,equirect_vert:FT,equirect_frag:HT,linedashed_vert:GT,linedashed_frag:VT,meshbasic_vert:kT,meshbasic_frag:XT,meshlambert_vert:WT,meshlambert_frag:qT,meshmatcap_vert:YT,meshmatcap_frag:jT,meshnormal_vert:ZT,meshnormal_frag:KT,meshphong_vert:QT,meshphong_frag:JT,meshphysical_vert:$T,meshphysical_frag:tA,meshtoon_vert:eA,meshtoon_frag:nA,points_vert:iA,points_frag:aA,shadow_vert:sA,shadow_frag:rA,sprite_vert:oA,sprite_frag:lA},jt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},zi={basic:{uniforms:Fn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Fn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Re(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Fn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Fn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Fn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Fn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Fn([jt.points,jt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Fn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Fn([jt.common,jt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Fn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Fn([jt.sprite,jt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Fn([jt.common,jt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Fn([jt.lights,jt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};zi.physical={uniforms:Fn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const eu={r:0,b:0,g:0},Ms=new Gi,cA=new qe;function uA(r,t,n,a,o,c,u){const h=new Re(0);let m=c===!0?0:1,p,g,_=null,v=0,y=null;function E(U){let T=U.isScene===!0?U.background:null;return T&&T.isTexture&&(T=(U.backgroundBlurriness>0?n:t).get(T)),T}function A(U){let T=!1;const I=E(U);I===null?x(h,m):I&&I.isColor&&(x(I,1),T=!0);const H=r.xr.getEnvironmentBlendMode();H==="additive"?a.buffers.color.setClear(0,0,0,1,u):H==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,u),(r.autoClear||T)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(U,T){const I=E(T);I&&(I.isCubeTexture||I.mapping===Eu)?(g===void 0&&(g=new Cn(new ai(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:Xr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(H,F,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Ms.copy(T.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.material.uniforms.envMap.value=I,g.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(cA.makeRotationFromEuler(Ms)),g.material.toneMapped=Le.getTransfer(I.colorSpace)!==Ge,(_!==I||v!==I.version||y!==r.toneMapping)&&(g.material.needsUpdate=!0,_=I,v=I.version,y=r.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null)):I&&I.isTexture&&(p===void 0&&(p=new Cn(new gl(2,2),new ts({name:"BackgroundMaterial",uniforms:Xr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:$a,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=I,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.toneMapped=Le.getTransfer(I.colorSpace)!==Ge,I.matrixAutoUpdate===!0&&I.updateMatrix(),p.material.uniforms.uvTransform.value.copy(I.matrix),(_!==I||v!==I.version||y!==r.toneMapping)&&(p.material.needsUpdate=!0,_=I,v=I.version,y=r.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function x(U,T){U.getRGB(eu,lx(r)),a.buffers.color.setClear(eu.r,eu.g,eu.b,T,u)}function P(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,T=1){h.set(U),m=T,x(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,x(h,m)},render:A,addToRenderList:S,dispose:P}}function fA(r,t){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=v(null);let c=o,u=!1;function h(C,O,tt,ot,dt){let ht=!1;const B=_(ot,tt,O);c!==B&&(c=B,p(c.object)),ht=y(C,ot,tt,dt),ht&&E(C,ot,tt,dt),dt!==null&&t.update(dt,r.ELEMENT_ARRAY_BUFFER),(ht||u)&&(u=!1,T(C,O,tt,ot),dt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function m(){return r.createVertexArray()}function p(C){return r.bindVertexArray(C)}function g(C){return r.deleteVertexArray(C)}function _(C,O,tt){const ot=tt.wireframe===!0;let dt=a[C.id];dt===void 0&&(dt={},a[C.id]=dt);let ht=dt[O.id];ht===void 0&&(ht={},dt[O.id]=ht);let B=ht[ot];return B===void 0&&(B=v(m()),ht[ot]=B),B}function v(C){const O=[],tt=[],ot=[];for(let dt=0;dt<n;dt++)O[dt]=0,tt[dt]=0,ot[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:tt,attributeDivisors:ot,object:C,attributes:{},index:null}}function y(C,O,tt,ot){const dt=c.attributes,ht=O.attributes;let B=0;const k=tt.getAttributes();for(const Z in k)if(k[Z].location>=0){const N=dt[Z];let Q=ht[Z];if(Q===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),N===void 0||N.attribute!==Q||Q&&N.data!==Q.data)return!0;B++}return c.attributesNum!==B||c.index!==ot}function E(C,O,tt,ot){const dt={},ht=O.attributes;let B=0;const k=tt.getAttributes();for(const Z in k)if(k[Z].location>=0){let N=ht[Z];N===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(N=C.instanceColor));const Q={};Q.attribute=N,N&&N.data&&(Q.data=N.data),dt[Z]=Q,B++}c.attributes=dt,c.attributesNum=B,c.index=ot}function A(){const C=c.newAttributes;for(let O=0,tt=C.length;O<tt;O++)C[O]=0}function S(C){x(C,0)}function x(C,O){const tt=c.newAttributes,ot=c.enabledAttributes,dt=c.attributeDivisors;tt[C]=1,ot[C]===0&&(r.enableVertexAttribArray(C),ot[C]=1),dt[C]!==O&&(r.vertexAttribDivisor(C,O),dt[C]=O)}function P(){const C=c.newAttributes,O=c.enabledAttributes;for(let tt=0,ot=O.length;tt<ot;tt++)O[tt]!==C[tt]&&(r.disableVertexAttribArray(tt),O[tt]=0)}function U(C,O,tt,ot,dt,ht,B){B===!0?r.vertexAttribIPointer(C,O,tt,dt,ht):r.vertexAttribPointer(C,O,tt,ot,dt,ht)}function T(C,O,tt,ot){A();const dt=ot.attributes,ht=tt.getAttributes(),B=O.defaultAttributeValues;for(const k in ht){const Z=ht[k];if(Z.location>=0){let St=dt[k];if(St===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const N=St.normalized,Q=St.itemSize,_t=t.get(St);if(_t===void 0)continue;const wt=_t.buffer,Ht=_t.type,at=_t.bytesPerElement,xt=Ht===r.INT||Ht===r.UNSIGNED_INT||St.gpuType===_p;if(St.isInterleavedBufferAttribute){const Dt=St.data,Xt=Dt.stride,Zt=St.offset;if(Dt.isInstancedInterleavedBuffer){for(let ie=0;ie<Z.locationSize;ie++)x(Z.location+ie,Dt.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let ie=0;ie<Z.locationSize;ie++)S(Z.location+ie);r.bindBuffer(r.ARRAY_BUFFER,wt);for(let ie=0;ie<Z.locationSize;ie++)U(Z.location+ie,Q/Z.locationSize,Ht,N,Xt*at,(Zt+Q/Z.locationSize*ie)*at,xt)}else{if(St.isInstancedBufferAttribute){for(let Dt=0;Dt<Z.locationSize;Dt++)x(Z.location+Dt,St.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)S(Z.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,wt);for(let Dt=0;Dt<Z.locationSize;Dt++)U(Z.location+Dt,Q/Z.locationSize,Ht,N,Q*at,Q/Z.locationSize*Dt*at,xt)}}else if(B!==void 0){const N=B[k];if(N!==void 0)switch(N.length){case 2:r.vertexAttrib2fv(Z.location,N);break;case 3:r.vertexAttrib3fv(Z.location,N);break;case 4:r.vertexAttrib4fv(Z.location,N);break;default:r.vertexAttrib1fv(Z.location,N)}}}}P()}function I(){z();for(const C in a){const O=a[C];for(const tt in O){const ot=O[tt];for(const dt in ot)g(ot[dt].object),delete ot[dt];delete O[tt]}delete a[C]}}function H(C){if(a[C.id]===void 0)return;const O=a[C.id];for(const tt in O){const ot=O[tt];for(const dt in ot)g(ot[dt].object),delete ot[dt];delete O[tt]}delete a[C.id]}function F(C){for(const O in a){const tt=a[O];if(tt[C.id]===void 0)continue;const ot=tt[C.id];for(const dt in ot)g(ot[dt].object),delete ot[dt];delete tt[C.id]}}function z(){R(),u=!0,c!==o&&(c=o,p(c.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:z,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:H,releaseStatesOfProgram:F,initAttributes:A,enableAttribute:S,disableUnusedAttributes:P}}function hA(r,t,n){let a;function o(p){a=p}function c(p,g){r.drawArrays(a,p,g),n.update(g,a,1)}function u(p,g,_){_!==0&&(r.drawArraysInstanced(a,p,g,_),n.update(g,a,_))}function h(p,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,g,0,_);let y=0;for(let E=0;E<_;E++)y+=g[E];n.update(y,a,1)}function m(p,g,_,v){if(_===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)u(p[E],g[E],v[E]);else{y.multiDrawArraysInstancedWEBGL(a,p,0,g,0,v,0,_);let E=0;for(let A=0;A<_;A++)E+=g[A]*v[A];n.update(E,a,1)}}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function dA(r,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const F=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(F){return!(F!==Ri&&a.convert(F)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(F){const z=F===ml&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Hi&&a.convert(F)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Bi&&!z)}function m(F){if(F==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=m(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=n.logarithmicDepthBuffer===!0,v=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=E>0,H=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:y,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:P,maxVaryings:U,maxFragmentUniforms:T,vertexTextures:I,maxSamples:H}}function pA(r){const t=this;let n=null,a=0,o=!1,c=!1;const u=new ha,h=new me,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const y=_.length!==0||v||a!==0||o;return o=v,a=_.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,y){const E=_.clippingPlanes,A=_.clipIntersection,S=_.clipShadows,x=r.get(_);if(!o||E===null||E.length===0||c&&!S)c?g(null):p();else{const P=c?0:a,U=P*4;let T=x.clippingState||null;m.value=T,T=g(E,v,U,y);for(let I=0;I!==U;++I)T[I]=n[I];x.clippingState=T,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(_,v,y,E){const A=_!==null?_.length:0;let S=null;if(A!==0){if(S=m.value,E!==!0||S===null){const x=y+A*4,P=v.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<x)&&(S=new Float32Array(x));for(let U=0,T=y;U!==A;++U,T+=4)u.copy(_[U]).applyMatrix4(P,h),u.normal.toArray(S,T),S[T+3]=u.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,S}}function mA(r){let t=new WeakMap;function n(u,h){return h===Ld?u.mapping=Gr:h===Nd&&(u.mapping=Vr),u}function a(u){if(u&&u.isTexture){const h=u.mapping;if(h===Ld||h===Nd)if(t.has(u)){const m=t.get(u).texture;return n(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const p=new D1(m.height);return p.fromEquirectangularTexture(r,u),t.set(u,p),u.addEventListener("dispose",o),n(p.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}const Pr=4,fv=[.125,.215,.35,.446,.526,.582],As=20,pd=new Ex,hv=new Re;let md=null,gd=0,_d=0,vd=!1;const bs=(1+Math.sqrt(5))/2,Dr=1/bs,dv=[new q(-bs,Dr,0),new q(bs,Dr,0),new q(-Dr,0,bs),new q(Dr,0,bs),new q(0,bs,-Dr),new q(0,bs,Dr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],gA=new q;class pv{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,a=.1,o=100,c={}){const{size:u=256,position:h=gA}=c;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,a,o,m,h),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_v(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(md,gd,_d),this._renderer.xr.enabled=vd,t.scissorTest=!1,nu(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Gr||t.mapping===Vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ml,format:Ri,colorSpace:kr,depthBuffer:!1},o=mv(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mv(t,n,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_A(c)),this._blurMaterial=vA(c,t,n)}return o}_compileMaterial(t){const n=new Cn(this._lodPlanes[0],t);this._renderer.compile(n,pd)}_sceneToCubeUV(t,n,a,o,c){const m=new gi(90,1,n,a),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,y=_.toneMapping;_.getClearColor(hv),_.toneMapping=Ja,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(o),_.clearDepth(),_.setRenderTarget(null));const A=new al({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),S=new Cn(new ai,A);let x=!1;const P=t.background;P?P.isColor&&(A.color.copy(P),t.background=null,x=!0):(A.color.copy(hv),x=!0);for(let U=0;U<6;U++){const T=U%3;T===0?(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[U],c.y,c.z)):T===1?(m.up.set(0,0,p[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[U],c.z)):(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[U]));const I=this._cubeSize;nu(o,T*I,U>2?I:0,I,I),_.setRenderTarget(o),x&&_.render(S,m),_.render(t,m)}S.geometry.dispose(),S.material.dispose(),_.toneMapping=y,_.autoClear=v,t.background=P}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===Gr||t.mapping===Vr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=_v()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gv());const c=o?this._cubemapMaterial:this._equirectMaterial,u=new Cn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const m=this._cubeSize;nu(n,0,0,3*m,2*m),a.setRenderTarget(n),a.render(u,pd)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const u=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=dv[(o-c-1)%dv.length];this._blur(t,c-1,c,u,h)}n.autoClear=a}_blur(t,n,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(t,u,n,a,o,"latitudinal",c),this._halfBlur(u,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,u,h){const m=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Cn(this._lodPlanes[o],p),v=p.uniforms,y=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*As-1),A=c/E,S=isFinite(c)?1+Math.floor(g*A):As;S>As&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${As}`);const x=[];let P=0;for(let F=0;F<As;++F){const z=F/A,R=Math.exp(-z*z/2);x.push(R),F===0?P+=R:F<S&&(P+=2*R)}for(let F=0;F<x.length;F++)x[F]=x[F]/P;v.envMap.value=t.texture,v.samples.value=S,v.weights.value=x,v.latitudinal.value=u==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:U}=this;v.dTheta.value=E,v.mipInt.value=U-a;const T=this._sizeLods[o],I=3*T*(o>U-Pr?o-U+Pr:0),H=4*(this._cubeSize-T);nu(n,I,H,3*T,2*T),m.setRenderTarget(n),m.render(_,pd)}}function _A(r){const t=[],n=[],a=[];let o=r;const c=r-Pr+1+fv.length;for(let u=0;u<c;u++){const h=Math.pow(2,o);n.push(h);let m=1/h;u>r-Pr?m=fv[u-r+Pr-1]:u===0&&(m=0),a.push(m);const p=1/(h-2),g=-p,_=1+p,v=[g,g,_,g,_,_,g,g,_,_,g,_],y=6,E=6,A=3,S=2,x=1,P=new Float32Array(A*E*y),U=new Float32Array(S*E*y),T=new Float32Array(x*E*y);for(let H=0;H<y;H++){const F=H%3*2/3-1,z=H>2?0:-1,R=[F,z,0,F+2/3,z,0,F+2/3,z+1,0,F,z,0,F+2/3,z+1,0,F,z+1,0];P.set(R,A*E*H),U.set(v,S*E*H);const C=[H,H,H,H,H,H];T.set(C,x*E*H)}const I=new ri;I.setAttribute("position",new wi(P,A)),I.setAttribute("uv",new wi(U,S)),I.setAttribute("faceIndex",new wi(T,x)),t.push(I),o>Pr&&o--}return{lodPlanes:t,sizeLods:n,sigmas:a}}function mv(r,t,n){const a=new Us(r,t,n);return a.texture.mapping=Eu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function nu(r,t,n,a,o){r.viewport.set(t,n,a,o),r.scissor.set(t,n,a,o)}function vA(r,t,n){const a=new Float32Array(As),o=new q(0,1,0);return new ts({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Op(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function gv(){return new ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Op(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function _v(){return new ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Op(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Op(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xA(r){let t=new WeakMap,n=null;function a(h){if(h&&h.isTexture){const m=h.mapping,p=m===Ld||m===Nd,g=m===Gr||m===Vr;if(p||g){let _=t.get(h);const v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new pv(r)),_=p?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const y=h.image;return p&&y&&y.height>0||g&&y&&o(y)?(n===null&&(n=new pv(r)),_=p?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function o(h){let m=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:u}}function yA(r){const t={};function n(a){if(t[a]!==void 0)return t[a];let o;switch(a){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(a)}return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&Br("THREE.WebGLRenderer: "+a+" extension not supported."),o}}}function SA(r,t,n,a){const o={},c=new WeakMap;function u(_){const v=_.target;v.index!==null&&t.remove(v.index);for(const E in v.attributes)t.remove(v.attributes[E]);v.removeEventListener("dispose",u),delete o[v.id];const y=c.get(v);y&&(t.remove(y),c.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function h(_,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,n.memory.geometries++),v}function m(_){const v=_.attributes;for(const y in v)t.update(v[y],r.ARRAY_BUFFER)}function p(_){const v=[],y=_.index,E=_.attributes.position;let A=0;if(y!==null){const P=y.array;A=y.version;for(let U=0,T=P.length;U<T;U+=3){const I=P[U+0],H=P[U+1],F=P[U+2];v.push(I,H,H,F,F,I)}}else if(E!==void 0){const P=E.array;A=E.version;for(let U=0,T=P.length/3-1;U<T;U+=3){const I=U+0,H=U+1,F=U+2;v.push(I,H,H,F,F,I)}}else return;const S=new(ix(v)?ox:rx)(v,1);S.version=A;const x=c.get(_);x&&t.remove(x),c.set(_,S)}function g(_){const v=c.get(_);if(v){const y=_.index;y!==null&&v.version<y.version&&p(_)}else p(_);return c.get(_)}return{get:h,update:m,getWireframeAttribute:g}}function MA(r,t,n){let a;function o(v){a=v}let c,u;function h(v){c=v.type,u=v.bytesPerElement}function m(v,y){r.drawElements(a,y,c,v*u),n.update(y,a,1)}function p(v,y,E){E!==0&&(r.drawElementsInstanced(a,y,c,v*u,E),n.update(y,a,E))}function g(v,y,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,y,0,c,v,0,E);let S=0;for(let x=0;x<E;x++)S+=y[x];n.update(S,a,1)}function _(v,y,E,A){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<v.length;x++)p(v[x]/u,y[x],A[x]);else{S.multiDrawElementsInstancedWEBGL(a,y,0,c,v,0,A,0,E);let x=0;for(let P=0;P<E;P++)x+=y[P]*A[P];n.update(x,a,1)}}this.setMode=o,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function EA(r){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,h){switch(n.calls++,u){case r.TRIANGLES:n.triangles+=h*(c/3);break;case r.LINES:n.lines+=h*(c/2);break;case r.LINE_STRIP:n.lines+=h*(c-1);break;case r.LINE_LOOP:n.lines+=h*c;break;case r.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function bA(r,t,n){const a=new WeakMap,o=new an;function c(u,h,m){const p=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let v=a.get(h);if(v===void 0||v.count!==_){let C=function(){z.dispose(),a.delete(h),h.removeEventListener("dispose",C)};var y=C;v!==void 0&&v.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let T=0;E===!0&&(T=1),A===!0&&(T=2),S===!0&&(T=3);let I=h.attributes.position.count*T,H=1;I>t.maxTextureSize&&(H=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const F=new Float32Array(I*H*4*_),z=new ax(F,I,H,_);z.type=Bi,z.needsUpdate=!0;const R=T*4;for(let O=0;O<_;O++){const tt=x[O],ot=P[O],dt=U[O],ht=I*H*4*O;for(let B=0;B<tt.count;B++){const k=B*R;E===!0&&(o.fromBufferAttribute(tt,B),F[ht+k+0]=o.x,F[ht+k+1]=o.y,F[ht+k+2]=o.z,F[ht+k+3]=0),A===!0&&(o.fromBufferAttribute(ot,B),F[ht+k+4]=o.x,F[ht+k+5]=o.y,F[ht+k+6]=o.z,F[ht+k+7]=0),S===!0&&(o.fromBufferAttribute(dt,B),F[ht+k+8]=o.x,F[ht+k+9]=o.y,F[ht+k+10]=o.z,F[ht+k+11]=dt.itemSize===4?o.w:1)}}v={count:_,texture:z,size:new Vt(I,H)},a.set(h,v),h.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",u.morphTexture,n);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const A=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",A),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",v.texture,n),m.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:c}}function TA(r,t,n,a){let o=new WeakMap;function c(m){const p=a.render.frame,g=m.geometry,_=t.get(m,g);if(o.get(_)!==p&&(t.update(_),o.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),o.get(m)!==p&&(n.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,r.ARRAY_BUFFER),o.set(m,p))),m.isSkinnedMesh){const v=m.skeleton;o.get(v)!==p&&(v.update(),o.set(v,p))}return _}function u(){o=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:c,dispose:u}}const Tx=new Hn,vv=new hx(1,1),Ax=new ax,Rx=new d1,wx=new ux,xv=[],yv=[],Sv=new Float32Array(16),Mv=new Float32Array(9),Ev=new Float32Array(4);function Zr(r,t,n){const a=r[0];if(a<=0||a>0)return r;const o=t*n;let c=xv[o];if(c===void 0&&(c=new Float32Array(o),xv[o]=c),t!==0){a.toArray(c,0);for(let u=1,h=0;u!==t;++u)h+=n,r[u].toArray(c,h)}return c}function _n(r,t){if(r.length!==t.length)return!1;for(let n=0,a=r.length;n<a;n++)if(r[n]!==t[n])return!1;return!0}function vn(r,t){for(let n=0,a=t.length;n<a;n++)r[n]=t[n]}function Au(r,t){let n=yv[t];n===void 0&&(n=new Int32Array(t),yv[t]=n);for(let a=0;a!==t;++a)n[a]=r.allocateTextureUnit();return n}function AA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function RA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_n(n,t))return;r.uniform2fv(this.addr,t),vn(n,t)}}function wA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_n(n,t))return;r.uniform3fv(this.addr,t),vn(n,t)}}function CA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_n(n,t))return;r.uniform4fv(this.addr,t),vn(n,t)}}function DA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(_n(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),vn(n,t)}else{if(_n(n,a))return;Ev.set(a),r.uniformMatrix2fv(this.addr,!1,Ev),vn(n,a)}}function UA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(_n(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),vn(n,t)}else{if(_n(n,a))return;Mv.set(a),r.uniformMatrix3fv(this.addr,!1,Mv),vn(n,a)}}function LA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(_n(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),vn(n,t)}else{if(_n(n,a))return;Sv.set(a),r.uniformMatrix4fv(this.addr,!1,Sv),vn(n,a)}}function NA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function OA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_n(n,t))return;r.uniform2iv(this.addr,t),vn(n,t)}}function PA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_n(n,t))return;r.uniform3iv(this.addr,t),vn(n,t)}}function zA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_n(n,t))return;r.uniform4iv(this.addr,t),vn(n,t)}}function IA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function BA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_n(n,t))return;r.uniform2uiv(this.addr,t),vn(n,t)}}function FA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_n(n,t))return;r.uniform3uiv(this.addr,t),vn(n,t)}}function HA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_n(n,t))return;r.uniform4uiv(this.addr,t),vn(n,t)}}function GA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?(vv.compareFunction=nx,c=vv):c=Tx,n.setTexture2D(t||c,o)}function VA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||Rx,o)}function kA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||wx,o)}function XA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||Ax,o)}function WA(r){switch(r){case 5126:return AA;case 35664:return RA;case 35665:return wA;case 35666:return CA;case 35674:return DA;case 35675:return UA;case 35676:return LA;case 5124:case 35670:return NA;case 35667:case 35671:return OA;case 35668:case 35672:return PA;case 35669:case 35673:return zA;case 5125:return IA;case 36294:return BA;case 36295:return FA;case 36296:return HA;case 35678:case 36198:case 36298:case 36306:case 35682:return GA;case 35679:case 36299:case 36307:return VA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return XA}}function qA(r,t){r.uniform1fv(this.addr,t)}function YA(r,t){const n=Zr(t,this.size,2);r.uniform2fv(this.addr,n)}function jA(r,t){const n=Zr(t,this.size,3);r.uniform3fv(this.addr,n)}function ZA(r,t){const n=Zr(t,this.size,4);r.uniform4fv(this.addr,n)}function KA(r,t){const n=Zr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function QA(r,t){const n=Zr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function JA(r,t){const n=Zr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function $A(r,t){r.uniform1iv(this.addr,t)}function t2(r,t){r.uniform2iv(this.addr,t)}function e2(r,t){r.uniform3iv(this.addr,t)}function n2(r,t){r.uniform4iv(this.addr,t)}function i2(r,t){r.uniform1uiv(this.addr,t)}function a2(r,t){r.uniform2uiv(this.addr,t)}function s2(r,t){r.uniform3uiv(this.addr,t)}function r2(r,t){r.uniform4uiv(this.addr,t)}function o2(r,t,n){const a=this.cache,o=t.length,c=Au(n,o);_n(a,c)||(r.uniform1iv(this.addr,c),vn(a,c));for(let u=0;u!==o;++u)n.setTexture2D(t[u]||Tx,c[u])}function l2(r,t,n){const a=this.cache,o=t.length,c=Au(n,o);_n(a,c)||(r.uniform1iv(this.addr,c),vn(a,c));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||Rx,c[u])}function c2(r,t,n){const a=this.cache,o=t.length,c=Au(n,o);_n(a,c)||(r.uniform1iv(this.addr,c),vn(a,c));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||wx,c[u])}function u2(r,t,n){const a=this.cache,o=t.length,c=Au(n,o);_n(a,c)||(r.uniform1iv(this.addr,c),vn(a,c));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||Ax,c[u])}function f2(r){switch(r){case 5126:return qA;case 35664:return YA;case 35665:return jA;case 35666:return ZA;case 35674:return KA;case 35675:return QA;case 35676:return JA;case 5124:case 35670:return $A;case 35667:case 35671:return t2;case 35668:case 35672:return e2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return a2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return u2}}class h2{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=WA(n.type)}}class d2{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=f2(n.type)}}class p2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const h=o[c];h.setValue(t,n[h.id],a)}}}const xd=/(\w+)(\])?(\[|\.)?/g;function bv(r,t){r.seq.push(t),r.map[t.id]=t}function m2(r,t,n){const a=r.name,o=a.length;for(xd.lastIndex=0;;){const c=xd.exec(a),u=xd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&u+2===o){bv(n,p===void 0?new h2(h,r,t):new d2(h,r,t));break}else{let _=n.map[h];_===void 0&&(_=new p2(h),bv(n,_)),n=_}}}class pu{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<a;++o){const c=t.getActiveUniform(n,o),u=t.getUniformLocation(n,c.name);m2(c,u,this)}}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,u=n.length;c!==u;++c){const h=n[c],m=a[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function Tv(r,t,n){const a=r.createShader(t);return r.shaderSource(a,n),r.compileShader(a),a}const g2=37297;let _2=0;function v2(r,t){const n=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let u=o;u<c;u++){const h=u+1;a.push(`${h===t?">":" "} ${h}: ${n[u]}`)}return a.join(`
`)}const Av=new me;function x2(r){Le._getMatrix(Av,Le.workingColorSpace,r);const t=`mat3( ${Av.elements.map(n=>n.toFixed(4))} )`;switch(Le.getTransfer(r)){case gu:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Rv(r,t,n){const a=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const h=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+v2(r.getShaderSource(t),h)}else return c}function y2(r,t){const n=x2(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function S2(r,t){let n;switch(t){case HM:n="Linear";break;case GM:n="Reinhard";break;case VM:n="Cineon";break;case qv:n="ACESFilmic";break;case XM:n="AgX";break;case WM:n="Neutral";break;case kM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const iu=new q;function M2(){Le.getLuminanceCoefficients(iu);const r=iu.x.toFixed(4),t=iu.y.toFixed(4),n=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function b2(r){const t=[];for(const n in r){const a=r[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function T2(r,t){const n={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),u=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),n[u]={type:c.type,location:r.getAttribLocation(t,u),locationSize:h}}return n}function nl(r){return r!==""}function wv(r,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cv(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A2=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(r){return r.replace(A2,w2)}const R2=new Map;function w2(r,t){let n=ve[t];if(n===void 0){const a=R2.get(t);if(a!==void 0)n=ve[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return dp(n)}const C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dv(r){return r.replace(C2,D2)}function D2(r,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Uv(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U2(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===kv?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Xv?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ca&&(t="SHADOWMAP_TYPE_VSM"),t}function L2(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Gr:case Vr:t="ENVMAP_TYPE_CUBE";break;case Eu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N2(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Vr:t="ENVMAP_MODE_REFRACTION";break}return t}function O2(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wv:t="ENVMAP_BLENDING_MULTIPLY";break;case BM:t="ENVMAP_BLENDING_MIX";break;case FM:t="ENVMAP_BLENDING_ADD";break}return t}function P2(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function z2(r,t,n,a){const o=r.getContext(),c=n.defines;let u=n.vertexShader,h=n.fragmentShader;const m=U2(n),p=L2(n),g=N2(n),_=O2(n),v=P2(n),y=E2(n),E=b2(c),A=o.createProgram();let S,x,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(nl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(nl).join(`
`),x.length>0&&(x+=`
`)):(S=[Uv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),x=[Uv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ja?"#define TONE_MAPPING":"",n.toneMapping!==Ja?ve.tonemapping_pars_fragment:"",n.toneMapping!==Ja?S2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,y2("linearToOutputTexel",n.outputColorSpace),M2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(nl).join(`
`)),u=dp(u),u=wv(u,n),u=Cv(u,n),h=dp(h),h=wv(h,n),h=Cv(h,n),u=Dv(u),h=Dv(h),n.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",n.glslVersion===w_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===w_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const U=P+S+u,T=P+x+h,I=Tv(o,o.VERTEX_SHADER,U),H=Tv(o,o.FRAGMENT_SHADER,T);o.attachShader(A,I),o.attachShader(A,H),n.index0AttributeName!==void 0?o.bindAttribLocation(A,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(A,0,"position"),o.linkProgram(A);function F(O){if(r.debug.checkShaderErrors){const tt=o.getProgramInfoLog(A)||"",ot=o.getShaderInfoLog(I)||"",dt=o.getShaderInfoLog(H)||"",ht=tt.trim(),B=ot.trim(),k=dt.trim();let Z=!0,St=!0;if(o.getProgramParameter(A,o.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,A,I,H);else{const N=Rv(o,I,"vertex"),Q=Rv(o,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(A,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ht+`
`+N+`
`+Q)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(B===""||k==="")&&(St=!1);St&&(O.diagnostics={runnable:Z,programLog:ht,vertexShader:{log:B,prefix:S},fragmentShader:{log:k,prefix:x}})}o.deleteShader(I),o.deleteShader(H),z=new pu(o,A),R=T2(o,A)}let z;this.getUniforms=function(){return z===void 0&&F(this),z};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(A,g2)),C},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(A),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_2++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=I,this.fragmentShader=H,this}let I2=0;class B2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(a),u=this._getShaderCacheForMaterial(t);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new F2(t),n.set(t,a)),a}}class F2{constructor(t){this.id=I2++,this.code=t,this.usedTimes=0}}function H2(r,t,n,a,o,c,u){const h=new Tp,m=new B2,p=new Set,g=[],_=o.logarithmicDepthBuffer,v=o.vertexTextures;let y=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(R){return p.add(R),R===0?"uv":`uv${R}`}function S(R,C,O,tt,ot){const dt=tt.fog,ht=ot.geometry,B=R.isMeshStandardMaterial?tt.environment:null,k=(R.isMeshStandardMaterial?n:t).get(R.envMap||B),Z=k&&k.mapping===Eu?k.image.height:null,St=E[R.type];R.precision!==null&&(y=o.getMaxPrecision(R.precision),y!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",y,"instead."));const N=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Q=N!==void 0?N.length:0;let _t=0;ht.morphAttributes.position!==void 0&&(_t=1),ht.morphAttributes.normal!==void 0&&(_t=2),ht.morphAttributes.color!==void 0&&(_t=3);let wt,Ht,at,xt;if(St){const Ce=zi[St];wt=Ce.vertexShader,Ht=Ce.fragmentShader}else wt=R.vertexShader,Ht=R.fragmentShader,m.update(R),at=m.getVertexShaderID(R),xt=m.getFragmentShaderID(R);const Dt=r.getRenderTarget(),Xt=r.state.buffers.depth.getReversed(),Zt=ot.isInstancedMesh===!0,ie=ot.isBatchedMesh===!0,Te=!!R.map,re=!!R.matcap,V=!!k,Tt=!!R.aoMap,vt=!!R.lightMap,Nt=!!R.bumpMap,gt=!!R.normalMap,kt=!!R.displacementMap,Ut=!!R.emissiveMap,Y=!!R.metalnessMap,Lt=!!R.roughnessMap,$t=R.anisotropy>0,L=R.clearcoat>0,b=R.dispersion>0,et=R.iridescence>0,ft=R.sheen>0,Mt=R.transmission>0,pt=$t&&!!R.anisotropyMap,qt=L&&!!R.clearcoatMap,Gt=L&&!!R.clearcoatNormalMap,te=L&&!!R.clearcoatRoughnessMap,mt=et&&!!R.iridescenceMap,rt=et&&!!R.iridescenceThicknessMap,bt=ft&&!!R.sheenColorMap,At=ft&&!!R.sheenRoughnessMap,Pt=!!R.specularMap,zt=!!R.specularColorMap,Qt=!!R.specularIntensityMap,W=Mt&&!!R.transmissionMap,Ot=Mt&&!!R.thicknessMap,It=!!R.gradientMap,Kt=!!R.alphaMap,Bt=R.alphaTest>0,Ct=!!R.alphaHash,ne=!!R.extensions;let de=Ja;R.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(de=r.toneMapping);const Oe={shaderID:St,shaderType:R.type,shaderName:R.name,vertexShader:wt,fragmentShader:Ht,defines:R.defines,customVertexShaderID:at,customFragmentShaderID:xt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:y,batching:ie,batchingColor:ie&&ot._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&ot.instanceColor!==null,instancingMorph:Zt&&ot.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:Dt===null?r.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:kr,alphaToCoverage:!!R.alphaToCoverage,map:Te,matcap:re,envMap:V,envMapMode:V&&k.mapping,envMapCubeUVHeight:Z,aoMap:Tt,lightMap:vt,bumpMap:Nt,normalMap:gt,displacementMap:v&&kt,emissiveMap:Ut,normalMapObjectSpace:gt&&R.normalMapType===ZM,normalMapTangentSpace:gt&&R.normalMapType===ex,metalnessMap:Y,roughnessMap:Lt,anisotropy:$t,anisotropyMap:pt,clearcoat:L,clearcoatMap:qt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:te,dispersion:b,iridescence:et,iridescenceMap:mt,iridescenceThicknessMap:rt,sheen:ft,sheenColorMap:bt,sheenRoughnessMap:At,specularMap:Pt,specularColorMap:zt,specularIntensityMap:Qt,transmission:Mt,transmissionMap:W,thicknessMap:Ot,gradientMap:It,opaque:R.transparent===!1&&R.blending===Ir&&R.alphaToCoverage===!1,alphaMap:Kt,alphaTest:Bt,alphaHash:Ct,combine:R.combine,mapUv:Te&&A(R.map.channel),aoMapUv:Tt&&A(R.aoMap.channel),lightMapUv:vt&&A(R.lightMap.channel),bumpMapUv:Nt&&A(R.bumpMap.channel),normalMapUv:gt&&A(R.normalMap.channel),displacementMapUv:kt&&A(R.displacementMap.channel),emissiveMapUv:Ut&&A(R.emissiveMap.channel),metalnessMapUv:Y&&A(R.metalnessMap.channel),roughnessMapUv:Lt&&A(R.roughnessMap.channel),anisotropyMapUv:pt&&A(R.anisotropyMap.channel),clearcoatMapUv:qt&&A(R.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&A(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&A(R.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&A(R.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&A(R.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&A(R.sheenColorMap.channel),sheenRoughnessMapUv:At&&A(R.sheenRoughnessMap.channel),specularMapUv:Pt&&A(R.specularMap.channel),specularColorMapUv:zt&&A(R.specularColorMap.channel),specularIntensityMapUv:Qt&&A(R.specularIntensityMap.channel),transmissionMapUv:W&&A(R.transmissionMap.channel),thicknessMapUv:Ot&&A(R.thicknessMap.channel),alphaMapUv:Kt&&A(R.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(gt||$t),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!ht.attributes.uv&&(Te||Kt),fog:!!dt,useFog:R.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Xt,skinning:ot.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:_t,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:R.dithering,shadowMapEnabled:r.shadowMap.enabled&&O.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:Te&&R.map.isVideoTexture===!0&&Le.getTransfer(R.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ut&&R.emissiveMap.isVideoTexture===!0&&Le.getTransfer(R.emissiveMap.colorSpace)===Ge,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===pa,flipSided:R.side===jn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ne&&R.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&R.extensions.multiDraw===!0||ie)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Oe.vertexUv1s=p.has(1),Oe.vertexUv2s=p.has(2),Oe.vertexUv3s=p.has(3),p.clear(),Oe}function x(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const O in R.defines)C.push(O),C.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(P(C,R),U(C,R),C.push(r.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function P(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function U(R,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),R.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),R.push(h.mask)}function T(R){const C=E[R.type];let O;if(C){const tt=zi[C];O=A1.clone(tt.uniforms)}else O=R.uniforms;return O}function I(R,C){let O;for(let tt=0,ot=g.length;tt<ot;tt++){const dt=g[tt];if(dt.cacheKey===C){O=dt,++O.usedTimes;break}}return O===void 0&&(O=new z2(r,C,R,c),g.push(O)),O}function H(R){if(--R.usedTimes===0){const C=g.indexOf(R);g[C]=g[g.length-1],g.pop(),R.destroy()}}function F(R){m.remove(R)}function z(){m.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:T,acquireProgram:I,releaseProgram:H,releaseShaderCache:F,programs:g,dispose:z}}function G2(){let r=new WeakMap;function t(u){return r.has(u)}function n(u){let h=r.get(u);return h===void 0&&(h={},r.set(u,h)),h}function a(u){r.delete(u)}function o(u,h,m){r.get(u)[h]=m}function c(){r=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function V2(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Lv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Nv(){const r=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function u(_,v,y,E,A,S){let x=r[t];return x===void 0?(x={id:_.id,object:_,geometry:v,material:y,groupOrder:E,renderOrder:_.renderOrder,z:A,group:S},r[t]=x):(x.id=_.id,x.object=_,x.geometry=v,x.material=y,x.groupOrder=E,x.renderOrder=_.renderOrder,x.z=A,x.group=S),t++,x}function h(_,v,y,E,A,S){const x=u(_,v,y,E,A,S);y.transmission>0?a.push(x):y.transparent===!0?o.push(x):n.push(x)}function m(_,v,y,E,A,S){const x=u(_,v,y,E,A,S);y.transmission>0?a.unshift(x):y.transparent===!0?o.unshift(x):n.unshift(x)}function p(_,v){n.length>1&&n.sort(_||V2),a.length>1&&a.sort(v||Lv),o.length>1&&o.sort(v||Lv)}function g(){for(let _=t,v=r.length;_<v;_++){const y=r[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:h,unshift:m,finish:g,sort:p}}function k2(){let r=new WeakMap;function t(a,o){const c=r.get(a);let u;return c===void 0?(u=new Nv,r.set(a,[u])):o>=c.length?(u=new Nv,c.push(u)):u=c[o],u}function n(){r=new WeakMap}return{get:t,dispose:n}}function X2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new q,color:new Re};break;case"SpotLight":n={position:new q,direction:new q,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Re,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":n={color:new Re,position:new q,halfWidth:new q,halfHeight:new q};break}return r[t.id]=n,n}}}function W2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}let q2=0;function Y2(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function j2(r){const t=new X2,n=W2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new q);const o=new q,c=new qe,u=new qe;function h(p){let g=0,_=0,v=0;for(let R=0;R<9;R++)a.probe[R].set(0,0,0);let y=0,E=0,A=0,S=0,x=0,P=0,U=0,T=0,I=0,H=0,F=0;p.sort(Y2);for(let R=0,C=p.length;R<C;R++){const O=p[R],tt=O.color,ot=O.intensity,dt=O.distance,ht=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)g+=tt.r*ot,_+=tt.g*ot,v+=tt.b*ot;else if(O.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(O.sh.coefficients[B],ot);F++}else if(O.isDirectionalLight){const B=t.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const k=O.shadow,Z=n.get(O);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,a.directionalShadow[y]=Z,a.directionalShadowMap[y]=ht,a.directionalShadowMatrix[y]=O.shadow.matrix,P++}a.directional[y]=B,y++}else if(O.isSpotLight){const B=t.get(O);B.position.setFromMatrixPosition(O.matrixWorld),B.color.copy(tt).multiplyScalar(ot),B.distance=dt,B.coneCos=Math.cos(O.angle),B.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),B.decay=O.decay,a.spot[A]=B;const k=O.shadow;if(O.map&&(a.spotLightMap[I]=O.map,I++,k.updateMatrices(O),O.castShadow&&H++),a.spotLightMatrix[A]=k.matrix,O.castShadow){const Z=n.get(O);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,a.spotShadow[A]=Z,a.spotShadowMap[A]=ht,T++}A++}else if(O.isRectAreaLight){const B=t.get(O);B.color.copy(tt).multiplyScalar(ot),B.halfWidth.set(O.width*.5,0,0),B.halfHeight.set(0,O.height*.5,0),a.rectArea[S]=B,S++}else if(O.isPointLight){const B=t.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),B.distance=O.distance,B.decay=O.decay,O.castShadow){const k=O.shadow,Z=n.get(O);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,a.pointShadow[E]=Z,a.pointShadowMap[E]=ht,a.pointShadowMatrix[E]=O.shadow.matrix,U++}a.point[E]=B,E++}else if(O.isHemisphereLight){const B=t.get(O);B.skyColor.copy(O.color).multiplyScalar(ot),B.groundColor.copy(O.groundColor).multiplyScalar(ot),a.hemi[x]=B,x++}}S>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=jt.LTC_FLOAT_1,a.rectAreaLTC2=jt.LTC_FLOAT_2):(a.rectAreaLTC1=jt.LTC_HALF_1,a.rectAreaLTC2=jt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=_,a.ambient[2]=v;const z=a.hash;(z.directionalLength!==y||z.pointLength!==E||z.spotLength!==A||z.rectAreaLength!==S||z.hemiLength!==x||z.numDirectionalShadows!==P||z.numPointShadows!==U||z.numSpotShadows!==T||z.numSpotMaps!==I||z.numLightProbes!==F)&&(a.directional.length=y,a.spot.length=A,a.rectArea.length=S,a.point.length=E,a.hemi.length=x,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.pointShadow.length=U,a.pointShadowMap.length=U,a.spotShadow.length=T,a.spotShadowMap.length=T,a.directionalShadowMatrix.length=P,a.pointShadowMatrix.length=U,a.spotLightMatrix.length=T+I-H,a.spotLightMap.length=I,a.numSpotLightShadowsWithMaps=H,a.numLightProbes=F,z.directionalLength=y,z.pointLength=E,z.spotLength=A,z.rectAreaLength=S,z.hemiLength=x,z.numDirectionalShadows=P,z.numPointShadows=U,z.numSpotShadows=T,z.numSpotMaps=I,z.numLightProbes=F,a.version=q2++)}function m(p,g){let _=0,v=0,y=0,E=0,A=0;const S=g.matrixWorldInverse;for(let x=0,P=p.length;x<P;x++){const U=p[x];if(U.isDirectionalLight){const T=a.directional[_];T.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),_++}else if(U.isSpotLight){const T=a.spot[y];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),y++}else if(U.isRectAreaLight){const T=a.rectArea[E];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(S),u.identity(),c.copy(U.matrixWorld),c.premultiply(S),u.extractRotation(c),T.halfWidth.set(U.width*.5,0,0),T.halfHeight.set(0,U.height*.5,0),T.halfWidth.applyMatrix4(u),T.halfHeight.applyMatrix4(u),E++}else if(U.isPointLight){const T=a.point[v];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(S),v++}else if(U.isHemisphereLight){const T=a.hemi[A];T.direction.setFromMatrixPosition(U.matrixWorld),T.direction.transformDirection(S),A++}}}return{setup:h,setupView:m,state:a}}function Ov(r){const t=new j2(r),n=[],a=[];function o(g){p.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function u(g){a.push(g)}function h(){t.setup(n)}function m(g){t.setupView(n,g)}const p={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:u}}function Z2(r){let t=new WeakMap;function n(o,c=0){const u=t.get(o);let h;return u===void 0?(h=new Ov(r),t.set(o,[h])):c>=u.length?(h=new Ov(r),u.push(h)):h=u[c],h}function a(){t=new WeakMap}return{get:n,dispose:a}}const K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function J2(r,t,n){let a=new Ap;const o=new Vt,c=new Vt,u=new an,h=new xE({depthPacking:jM}),m=new yE,p={},g=n.maxTextureSize,_={[$a]:jn,[jn]:$a,[pa]:pa},v=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:K2,fragmentShader:Q2}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const E=new ri;E.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Cn(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kv;let x=this.type;this.render=function(H,F,z){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const R=r.getRenderTarget(),C=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),tt=r.state;tt.setBlending(Qa),tt.buffers.depth.getReversed()?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);const ot=x!==ca&&this.type===ca,dt=x===ca&&this.type!==ca;for(let ht=0,B=H.length;ht<B;ht++){const k=H[ht],Z=k.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const St=Z.getFrameExtents();if(o.multiply(St),c.copy(Z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/St.x),o.x=c.x*St.x,Z.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/St.y),o.y=c.y*St.y,Z.mapSize.y=c.y)),Z.map===null||ot===!0||dt===!0){const Q=this.type!==ca?{minFilter:si,magFilter:si}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Us(o.x,o.y,Q),Z.map.texture.name=k.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();const N=Z.getViewportCount();for(let Q=0;Q<N;Q++){const _t=Z.getViewport(Q);u.set(c.x*_t.x,c.y*_t.y,c.x*_t.z,c.y*_t.w),tt.viewport(u),Z.updateMatrices(k,Q),a=Z.getFrustum(),T(F,z,Z.camera,k,this.type)}Z.isPointLightShadow!==!0&&this.type===ca&&P(Z,z),Z.needsUpdate=!1}x=this.type,S.needsUpdate=!1,r.setRenderTarget(R,C,O)};function P(H,F){const z=t.update(A);v.defines.VSM_SAMPLES!==H.blurSamples&&(v.defines.VSM_SAMPLES=H.blurSamples,y.defines.VSM_SAMPLES=H.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Us(o.x,o.y)),v.uniforms.shadow_pass.value=H.map.texture,v.uniforms.resolution.value=H.mapSize,v.uniforms.radius.value=H.radius,r.setRenderTarget(H.mapPass),r.clear(),r.renderBufferDirect(F,null,z,v,A,null),y.uniforms.shadow_pass.value=H.mapPass.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,r.setRenderTarget(H.map),r.clear(),r.renderBufferDirect(F,null,z,y,A,null)}function U(H,F,z,R){let C=null;const O=z.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(O!==void 0)C=O;else if(C=z.isPointLight===!0?m:h,r.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const tt=C.uuid,ot=F.uuid;let dt=p[tt];dt===void 0&&(dt={},p[tt]=dt);let ht=dt[ot];ht===void 0&&(ht=C.clone(),dt[ot]=ht,F.addEventListener("dispose",I)),C=ht}if(C.visible=F.visible,C.wireframe=F.wireframe,R===ca?C.side=F.shadowSide!==null?F.shadowSide:F.side:C.side=F.shadowSide!==null?F.shadowSide:_[F.side],C.alphaMap=F.alphaMap,C.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,C.map=F.map,C.clipShadows=F.clipShadows,C.clippingPlanes=F.clippingPlanes,C.clipIntersection=F.clipIntersection,C.displacementMap=F.displacementMap,C.displacementScale=F.displacementScale,C.displacementBias=F.displacementBias,C.wireframeLinewidth=F.wireframeLinewidth,C.linewidth=F.linewidth,z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const tt=r.properties.get(C);tt.light=z}return C}function T(H,F,z,R,C){if(H.visible===!1)return;if(H.layers.test(F.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&C===ca)&&(!H.frustumCulled||a.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,H.matrixWorld);const ot=t.update(H),dt=H.material;if(Array.isArray(dt)){const ht=ot.groups;for(let B=0,k=ht.length;B<k;B++){const Z=ht[B],St=dt[Z.materialIndex];if(St&&St.visible){const N=U(H,St,R,C);H.onBeforeShadow(r,H,F,z,ot,N,Z),r.renderBufferDirect(z,null,ot,N,H,Z),H.onAfterShadow(r,H,F,z,ot,N,Z)}}}else if(dt.visible){const ht=U(H,dt,R,C);H.onBeforeShadow(r,H,F,z,ot,ht,null),r.renderBufferDirect(z,null,ot,ht,H,null),H.onAfterShadow(r,H,F,z,ot,ht,null)}}const tt=H.children;for(let ot=0,dt=tt.length;ot<dt;ot++)T(tt[ot],F,z,R,C)}function I(H){H.target.removeEventListener("dispose",I);for(const z in p){const R=p[z],C=H.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const $2={[Td]:Ad,[Rd]:Dd,[wd]:Ud,[Hr]:Cd,[Ad]:Td,[Dd]:Rd,[Ud]:wd,[Cd]:Hr};function tR(r,t){function n(){let W=!1;const Ot=new an;let It=null;const Kt=new an(0,0,0,0);return{setMask:function(Bt){It!==Bt&&!W&&(r.colorMask(Bt,Bt,Bt,Bt),It=Bt)},setLocked:function(Bt){W=Bt},setClear:function(Bt,Ct,ne,de,Oe){Oe===!0&&(Bt*=de,Ct*=de,ne*=de),Ot.set(Bt,Ct,ne,de),Kt.equals(Ot)===!1&&(r.clearColor(Bt,Ct,ne,de),Kt.copy(Ot))},reset:function(){W=!1,It=null,Kt.set(-1,0,0,0)}}}function a(){let W=!1,Ot=!1,It=null,Kt=null,Bt=null;return{setReversed:function(Ct){if(Ot!==Ct){const ne=t.get("EXT_clip_control");Ct?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Ot=Ct;const de=Bt;Bt=null,this.setClear(de)}},getReversed:function(){return Ot},setTest:function(Ct){Ct?Dt(r.DEPTH_TEST):Xt(r.DEPTH_TEST)},setMask:function(Ct){It!==Ct&&!W&&(r.depthMask(Ct),It=Ct)},setFunc:function(Ct){if(Ot&&(Ct=$2[Ct]),Kt!==Ct){switch(Ct){case Td:r.depthFunc(r.NEVER);break;case Ad:r.depthFunc(r.ALWAYS);break;case Rd:r.depthFunc(r.LESS);break;case Hr:r.depthFunc(r.LEQUAL);break;case wd:r.depthFunc(r.EQUAL);break;case Cd:r.depthFunc(r.GEQUAL);break;case Dd:r.depthFunc(r.GREATER);break;case Ud:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Kt=Ct}},setLocked:function(Ct){W=Ct},setClear:function(Ct){Bt!==Ct&&(Ot&&(Ct=1-Ct),r.clearDepth(Ct),Bt=Ct)},reset:function(){W=!1,It=null,Kt=null,Bt=null,Ot=!1}}}function o(){let W=!1,Ot=null,It=null,Kt=null,Bt=null,Ct=null,ne=null,de=null,Oe=null;return{setTest:function(Ce){W||(Ce?Dt(r.STENCIL_TEST):Xt(r.STENCIL_TEST))},setMask:function(Ce){Ot!==Ce&&!W&&(r.stencilMask(Ce),Ot=Ce)},setFunc:function(Ce,xi,hn){(It!==Ce||Kt!==xi||Bt!==hn)&&(r.stencilFunc(Ce,xi,hn),It=Ce,Kt=xi,Bt=hn)},setOp:function(Ce,xi,hn){(Ct!==Ce||ne!==xi||de!==hn)&&(r.stencilOp(Ce,xi,hn),Ct=Ce,ne=xi,de=hn)},setLocked:function(Ce){W=Ce},setClear:function(Ce){Oe!==Ce&&(r.clearStencil(Ce),Oe=Ce)},reset:function(){W=!1,Ot=null,It=null,Kt=null,Bt=null,Ct=null,ne=null,de=null,Oe=null}}}const c=new n,u=new a,h=new o,m=new WeakMap,p=new WeakMap;let g={},_={},v=new WeakMap,y=[],E=null,A=!1,S=null,x=null,P=null,U=null,T=null,I=null,H=null,F=new Re(0,0,0),z=0,R=!1,C=null,O=null,tt=null,ot=null,dt=null;const ht=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,k=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=k>=1):Z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=k>=2);let St=null,N={};const Q=r.getParameter(r.SCISSOR_BOX),_t=r.getParameter(r.VIEWPORT),wt=new an().fromArray(Q),Ht=new an().fromArray(_t);function at(W,Ot,It,Kt){const Bt=new Uint8Array(4),Ct=r.createTexture();r.bindTexture(W,Ct),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<It;ne++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Ot,0,r.RGBA,1,1,Kt,0,r.RGBA,r.UNSIGNED_BYTE,Bt):r.texImage2D(Ot+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Bt);return Ct}const xt={};xt[r.TEXTURE_2D]=at(r.TEXTURE_2D,r.TEXTURE_2D,1),xt[r.TEXTURE_CUBE_MAP]=at(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[r.TEXTURE_2D_ARRAY]=at(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),xt[r.TEXTURE_3D]=at(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),h.setClear(0),Dt(r.DEPTH_TEST),u.setFunc(Hr),Nt(!1),gt(M_),Dt(r.CULL_FACE),Tt(Qa);function Dt(W){g[W]!==!0&&(r.enable(W),g[W]=!0)}function Xt(W){g[W]!==!1&&(r.disable(W),g[W]=!1)}function Zt(W,Ot){return _[W]!==Ot?(r.bindFramebuffer(W,Ot),_[W]=Ot,W===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Ot),W===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Ot),!0):!1}function ie(W,Ot){let It=y,Kt=!1;if(W){It=v.get(Ot),It===void 0&&(It=[],v.set(Ot,It));const Bt=W.textures;if(It.length!==Bt.length||It[0]!==r.COLOR_ATTACHMENT0){for(let Ct=0,ne=Bt.length;Ct<ne;Ct++)It[Ct]=r.COLOR_ATTACHMENT0+Ct;It.length=Bt.length,Kt=!0}}else It[0]!==r.BACK&&(It[0]=r.BACK,Kt=!0);Kt&&r.drawBuffers(It)}function Te(W){return E!==W?(r.useProgram(W),E=W,!0):!1}const re={[Ts]:r.FUNC_ADD,[SM]:r.FUNC_SUBTRACT,[MM]:r.FUNC_REVERSE_SUBTRACT};re[EM]=r.MIN,re[bM]=r.MAX;const V={[TM]:r.ZERO,[AM]:r.ONE,[RM]:r.SRC_COLOR,[Ed]:r.SRC_ALPHA,[NM]:r.SRC_ALPHA_SATURATE,[UM]:r.DST_COLOR,[CM]:r.DST_ALPHA,[wM]:r.ONE_MINUS_SRC_COLOR,[bd]:r.ONE_MINUS_SRC_ALPHA,[LM]:r.ONE_MINUS_DST_COLOR,[DM]:r.ONE_MINUS_DST_ALPHA,[OM]:r.CONSTANT_COLOR,[PM]:r.ONE_MINUS_CONSTANT_COLOR,[zM]:r.CONSTANT_ALPHA,[IM]:r.ONE_MINUS_CONSTANT_ALPHA};function Tt(W,Ot,It,Kt,Bt,Ct,ne,de,Oe,Ce){if(W===Qa){A===!0&&(Xt(r.BLEND),A=!1);return}if(A===!1&&(Dt(r.BLEND),A=!0),W!==yM){if(W!==S||Ce!==R){if((x!==Ts||T!==Ts)&&(r.blendEquation(r.FUNC_ADD),x=Ts,T=Ts),Ce)switch(W){case Ir:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case E_:r.blendFunc(r.ONE,r.ONE);break;case b_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case T_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ir:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case E_:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case b_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case T_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}P=null,U=null,I=null,H=null,F.set(0,0,0),z=0,S=W,R=Ce}return}Bt=Bt||Ot,Ct=Ct||It,ne=ne||Kt,(Ot!==x||Bt!==T)&&(r.blendEquationSeparate(re[Ot],re[Bt]),x=Ot,T=Bt),(It!==P||Kt!==U||Ct!==I||ne!==H)&&(r.blendFuncSeparate(V[It],V[Kt],V[Ct],V[ne]),P=It,U=Kt,I=Ct,H=ne),(de.equals(F)===!1||Oe!==z)&&(r.blendColor(de.r,de.g,de.b,Oe),F.copy(de),z=Oe),S=W,R=!1}function vt(W,Ot){W.side===pa?Xt(r.CULL_FACE):Dt(r.CULL_FACE);let It=W.side===jn;Ot&&(It=!It),Nt(It),W.blending===Ir&&W.transparent===!1?Tt(Qa):Tt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),c.setMask(W.colorWrite);const Kt=W.stencilWrite;h.setTest(Kt),Kt&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Dt(r.SAMPLE_ALPHA_TO_COVERAGE):Xt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(W){C!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),C=W)}function gt(W){W!==vM?(Dt(r.CULL_FACE),W!==O&&(W===M_?r.cullFace(r.BACK):W===xM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Xt(r.CULL_FACE),O=W}function kt(W){W!==tt&&(B&&r.lineWidth(W),tt=W)}function Ut(W,Ot,It){W?(Dt(r.POLYGON_OFFSET_FILL),(ot!==Ot||dt!==It)&&(r.polygonOffset(Ot,It),ot=Ot,dt=It)):Xt(r.POLYGON_OFFSET_FILL)}function Y(W){W?Dt(r.SCISSOR_TEST):Xt(r.SCISSOR_TEST)}function Lt(W){W===void 0&&(W=r.TEXTURE0+ht-1),St!==W&&(r.activeTexture(W),St=W)}function $t(W,Ot,It){It===void 0&&(St===null?It=r.TEXTURE0+ht-1:It=St);let Kt=N[It];Kt===void 0&&(Kt={type:void 0,texture:void 0},N[It]=Kt),(Kt.type!==W||Kt.texture!==Ot)&&(St!==It&&(r.activeTexture(It),St=It),r.bindTexture(W,Ot||xt[W]),Kt.type=W,Kt.texture=Ot)}function L(){const W=N[St];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function mt(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(W){wt.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),wt.copy(W))}function At(W){Ht.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Ht.copy(W))}function Pt(W,Ot){let It=p.get(Ot);It===void 0&&(It=new WeakMap,p.set(Ot,It));let Kt=It.get(W);Kt===void 0&&(Kt=r.getUniformBlockIndex(Ot,W.name),It.set(W,Kt))}function zt(W,Ot){const Kt=p.get(Ot).get(W);m.get(Ot)!==Kt&&(r.uniformBlockBinding(Ot,Kt,W.__bindingPointIndex),m.set(Ot,Kt))}function Qt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},St=null,N={},_={},v=new WeakMap,y=[],E=null,A=!1,S=null,x=null,P=null,U=null,T=null,I=null,H=null,F=new Re(0,0,0),z=0,R=!1,C=null,O=null,tt=null,ot=null,dt=null,wt.set(0,0,r.canvas.width,r.canvas.height),Ht.set(0,0,r.canvas.width,r.canvas.height),c.reset(),u.reset(),h.reset()}return{buffers:{color:c,depth:u,stencil:h},enable:Dt,disable:Xt,bindFramebuffer:Zt,drawBuffers:ie,useProgram:Te,setBlending:Tt,setMaterial:vt,setFlipSided:Nt,setCullFace:gt,setLineWidth:kt,setPolygonOffset:Ut,setScissorTest:Y,activeTexture:Lt,bindTexture:$t,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:et,texImage2D:mt,texImage3D:rt,updateUBOMapping:Pt,uniformBlockBinding:zt,texStorage2D:Gt,texStorage3D:te,texSubImage2D:ft,texSubImage3D:Mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:qt,scissor:bt,viewport:At,reset:Qt}}function eR(r,t,n,a,o,c,u){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Vt,g=new WeakMap;let _;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,b){return y?new OffscreenCanvas(L,b):vu("canvas")}function A(L,b,et){let ft=1;const Mt=$t(L);if((Mt.width>et||Mt.height>et)&&(ft=et/Math.max(Mt.width,Mt.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pt=Math.floor(ft*Mt.width),qt=Math.floor(ft*Mt.height);_===void 0&&(_=E(pt,qt));const Gt=b?E(pt,qt):_;return Gt.width=pt,Gt.height=qt,Gt.getContext("2d").drawImage(L,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+qt+")."),Gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){r.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(L,b,et,ft,Mt=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pt=b;if(b===r.RED&&(et===r.FLOAT&&(pt=r.R32F),et===r.HALF_FLOAT&&(pt=r.R16F),et===r.UNSIGNED_BYTE&&(pt=r.R8)),b===r.RED_INTEGER&&(et===r.UNSIGNED_BYTE&&(pt=r.R8UI),et===r.UNSIGNED_SHORT&&(pt=r.R16UI),et===r.UNSIGNED_INT&&(pt=r.R32UI),et===r.BYTE&&(pt=r.R8I),et===r.SHORT&&(pt=r.R16I),et===r.INT&&(pt=r.R32I)),b===r.RG&&(et===r.FLOAT&&(pt=r.RG32F),et===r.HALF_FLOAT&&(pt=r.RG16F),et===r.UNSIGNED_BYTE&&(pt=r.RG8)),b===r.RG_INTEGER&&(et===r.UNSIGNED_BYTE&&(pt=r.RG8UI),et===r.UNSIGNED_SHORT&&(pt=r.RG16UI),et===r.UNSIGNED_INT&&(pt=r.RG32UI),et===r.BYTE&&(pt=r.RG8I),et===r.SHORT&&(pt=r.RG16I),et===r.INT&&(pt=r.RG32I)),b===r.RGB_INTEGER&&(et===r.UNSIGNED_BYTE&&(pt=r.RGB8UI),et===r.UNSIGNED_SHORT&&(pt=r.RGB16UI),et===r.UNSIGNED_INT&&(pt=r.RGB32UI),et===r.BYTE&&(pt=r.RGB8I),et===r.SHORT&&(pt=r.RGB16I),et===r.INT&&(pt=r.RGB32I)),b===r.RGBA_INTEGER&&(et===r.UNSIGNED_BYTE&&(pt=r.RGBA8UI),et===r.UNSIGNED_SHORT&&(pt=r.RGBA16UI),et===r.UNSIGNED_INT&&(pt=r.RGBA32UI),et===r.BYTE&&(pt=r.RGBA8I),et===r.SHORT&&(pt=r.RGBA16I),et===r.INT&&(pt=r.RGBA32I)),b===r.RGB&&et===r.UNSIGNED_INT_5_9_9_9_REV&&(pt=r.RGB9_E5),b===r.RGBA){const qt=Mt?gu:Le.getTransfer(ft);et===r.FLOAT&&(pt=r.RGBA32F),et===r.HALF_FLOAT&&(pt=r.RGBA16F),et===r.UNSIGNED_BYTE&&(pt=qt===Ge?r.SRGB8_ALPHA8:r.RGBA8),et===r.UNSIGNED_SHORT_4_4_4_4&&(pt=r.RGBA4),et===r.UNSIGNED_SHORT_5_5_5_1&&(pt=r.RGB5_A1)}return(pt===r.R16F||pt===r.R32F||pt===r.RG16F||pt===r.RG32F||pt===r.RGBA16F||pt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function T(L,b){let et;return L?b===null||b===Cs||b===cl?et=r.DEPTH24_STENCIL8:b===Bi?et=r.DEPTH32F_STENCIL8:b===ll&&(et=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cs||b===cl?et=r.DEPTH_COMPONENT24:b===Bi?et=r.DEPTH_COMPONENT32F:b===ll&&(et=r.DEPTH_COMPONENT16),et}function I(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==si&&L.minFilter!==Ii?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function H(L){const b=L.target;b.removeEventListener("dispose",H),z(b),b.isVideoTexture&&g.delete(b)}function F(L){const b=L.target;b.removeEventListener("dispose",F),C(b)}function z(L){const b=a.get(L);if(b.__webglInit===void 0)return;const et=L.source,ft=v.get(et);if(ft){const Mt=ft[b.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&R(L),Object.keys(ft).length===0&&v.delete(et)}a.remove(L)}function R(L){const b=a.get(L);r.deleteTexture(b.__webglTexture);const et=L.source,ft=v.get(et);delete ft[b.__cacheKey],u.memory.textures--}function C(L){const b=a.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),a.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(b.__webglFramebuffer[ft]))for(let Mt=0;Mt<b.__webglFramebuffer[ft].length;Mt++)r.deleteFramebuffer(b.__webglFramebuffer[ft][Mt]);else r.deleteFramebuffer(b.__webglFramebuffer[ft]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ft])}else{if(Array.isArray(b.__webglFramebuffer))for(let ft=0;ft<b.__webglFramebuffer.length;ft++)r.deleteFramebuffer(b.__webglFramebuffer[ft]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ft=0;ft<b.__webglColorRenderbuffer.length;ft++)b.__webglColorRenderbuffer[ft]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ft]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const et=L.textures;for(let ft=0,Mt=et.length;ft<Mt;ft++){const pt=a.get(et[ft]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),u.memory.textures--),a.remove(et[ft])}a.remove(L)}let O=0;function tt(){O=0}function ot(){const L=O;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),O+=1,L}function dt(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ht(L,b){const et=a.get(L);if(L.isVideoTexture&&Y(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&et.__version!==L.version){const ft=L.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(et,L,b);return}}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,et.__webglTexture,r.TEXTURE0+b)}function B(L,b){const et=a.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){xt(et,L,b);return}n.bindTexture(r.TEXTURE_2D_ARRAY,et.__webglTexture,r.TEXTURE0+b)}function k(L,b){const et=a.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){xt(et,L,b);return}n.bindTexture(r.TEXTURE_3D,et.__webglTexture,r.TEXTURE0+b)}function Z(L,b){const et=a.get(L);if(L.version>0&&et.__version!==L.version){Dt(et,L,b);return}n.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture,r.TEXTURE0+b)}const St={[Od]:r.REPEAT,[Rs]:r.CLAMP_TO_EDGE,[Pd]:r.MIRRORED_REPEAT},N={[si]:r.NEAREST,[qM]:r.NEAREST_MIPMAP_NEAREST,[wc]:r.NEAREST_MIPMAP_LINEAR,[Ii]:r.LINEAR,[Bh]:r.LINEAR_MIPMAP_NEAREST,[ws]:r.LINEAR_MIPMAP_LINEAR},Q={[KM]:r.NEVER,[n1]:r.ALWAYS,[QM]:r.LESS,[nx]:r.LEQUAL,[JM]:r.EQUAL,[e1]:r.GEQUAL,[$M]:r.GREATER,[t1]:r.NOTEQUAL};function _t(L,b){if(b.type===Bi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ii||b.magFilter===Bh||b.magFilter===wc||b.magFilter===ws||b.minFilter===Ii||b.minFilter===Bh||b.minFilter===wc||b.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,St[b.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,St[b.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,St[b.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,N[b.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,N[b.minFilter]),b.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===si||b.minFilter!==wc&&b.minFilter!==ws||b.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||a.get(b).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),a.get(b).__currentAnisotropy=b.anisotropy}}}function wt(L,b){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",H));const ft=b.source;let Mt=v.get(ft);Mt===void 0&&(Mt={},v.set(ft,Mt));const pt=dt(b);if(pt!==L.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,et=!0),Mt[pt].usedTimes++;const qt=Mt[L.__cacheKey];qt!==void 0&&(Mt[L.__cacheKey].usedTimes--,qt.usedTimes===0&&R(b)),L.__cacheKey=pt,L.__webglTexture=Mt[pt].texture}return et}function Ht(L,b,et){return Math.floor(Math.floor(L/et)/b)}function at(L,b,et,ft){const pt=L.updateRanges;if(pt.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,et,ft,b.data);else{pt.sort((rt,bt)=>rt.start-bt.start);let qt=0;for(let rt=1;rt<pt.length;rt++){const bt=pt[qt],At=pt[rt],Pt=bt.start+bt.count,zt=Ht(At.start,b.width,4),Qt=Ht(bt.start,b.width,4);At.start<=Pt+1&&zt===Qt&&Ht(At.start+At.count-1,b.width,4)===zt?bt.count=Math.max(bt.count,At.start+At.count-bt.start):(++qt,pt[qt]=At)}pt.length=qt+1;const Gt=r.getParameter(r.UNPACK_ROW_LENGTH),te=r.getParameter(r.UNPACK_SKIP_PIXELS),mt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let rt=0,bt=pt.length;rt<bt;rt++){const At=pt[rt],Pt=Math.floor(At.start/4),zt=Math.ceil(At.count/4),Qt=Pt%b.width,W=Math.floor(Pt/b.width),Ot=zt,It=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Qt),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),n.texSubImage2D(r.TEXTURE_2D,0,Qt,W,Ot,It,et,ft,b.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Gt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,te),r.pixelStorei(r.UNPACK_SKIP_ROWS,mt)}}function xt(L,b,et){let ft=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=r.TEXTURE_3D);const Mt=wt(L,b),pt=b.source;n.bindTexture(ft,L.__webglTexture,r.TEXTURE0+et);const qt=a.get(pt);if(pt.version!==qt.__version||Mt===!0){n.activeTexture(r.TEXTURE0+et);const Gt=Le.getPrimaries(Le.workingColorSpace),te=b.colorSpace===Ka?null:Le.getPrimaries(b.colorSpace),mt=b.colorSpace===Ka||Gt===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let rt=A(b.image,!1,o.maxTextureSize);rt=Lt(b,rt);const bt=c.convert(b.format,b.colorSpace),At=c.convert(b.type);let Pt=U(b.internalFormat,bt,At,b.colorSpace,b.isVideoTexture);_t(ft,b);let zt;const Qt=b.mipmaps,W=b.isVideoTexture!==!0,Ot=qt.__version===void 0||Mt===!0,It=pt.dataReady,Kt=I(b,rt);if(b.isDepthTexture)Pt=T(b.format===fl,b.type),Ot&&(W?n.texStorage2D(r.TEXTURE_2D,1,Pt,rt.width,rt.height):n.texImage2D(r.TEXTURE_2D,0,Pt,rt.width,rt.height,0,bt,At,null));else if(b.isDataTexture)if(Qt.length>0){W&&Ot&&n.texStorage2D(r.TEXTURE_2D,Kt,Pt,Qt[0].width,Qt[0].height);for(let Bt=0,Ct=Qt.length;Bt<Ct;Bt++)zt=Qt[Bt],W?It&&n.texSubImage2D(r.TEXTURE_2D,Bt,0,0,zt.width,zt.height,bt,At,zt.data):n.texImage2D(r.TEXTURE_2D,Bt,Pt,zt.width,zt.height,0,bt,At,zt.data);b.generateMipmaps=!1}else W?(Ot&&n.texStorage2D(r.TEXTURE_2D,Kt,Pt,rt.width,rt.height),It&&at(b,rt,bt,At)):n.texImage2D(r.TEXTURE_2D,0,Pt,rt.width,rt.height,0,bt,At,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){W&&Ot&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Kt,Pt,Qt[0].width,Qt[0].height,rt.depth);for(let Bt=0,Ct=Qt.length;Bt<Ct;Bt++)if(zt=Qt[Bt],b.format!==Ri)if(bt!==null)if(W){if(It)if(b.layerUpdates.size>0){const ne=uv(zt.width,zt.height,b.format,b.type);for(const de of b.layerUpdates){const Oe=zt.data.subarray(de*ne/zt.data.BYTES_PER_ELEMENT,(de+1)*ne/zt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Bt,0,0,de,zt.width,zt.height,1,bt,Oe)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Bt,0,0,0,zt.width,zt.height,rt.depth,bt,zt.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Bt,Pt,zt.width,zt.height,rt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?It&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,Bt,0,0,0,zt.width,zt.height,rt.depth,bt,At,zt.data):n.texImage3D(r.TEXTURE_2D_ARRAY,Bt,Pt,zt.width,zt.height,rt.depth,0,bt,At,zt.data)}else{W&&Ot&&n.texStorage2D(r.TEXTURE_2D,Kt,Pt,Qt[0].width,Qt[0].height);for(let Bt=0,Ct=Qt.length;Bt<Ct;Bt++)zt=Qt[Bt],b.format!==Ri?bt!==null?W?It&&n.compressedTexSubImage2D(r.TEXTURE_2D,Bt,0,0,zt.width,zt.height,bt,zt.data):n.compressedTexImage2D(r.TEXTURE_2D,Bt,Pt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?It&&n.texSubImage2D(r.TEXTURE_2D,Bt,0,0,zt.width,zt.height,bt,At,zt.data):n.texImage2D(r.TEXTURE_2D,Bt,Pt,zt.width,zt.height,0,bt,At,zt.data)}else if(b.isDataArrayTexture)if(W){if(Ot&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Kt,Pt,rt.width,rt.height,rt.depth),It)if(b.layerUpdates.size>0){const Bt=uv(rt.width,rt.height,b.format,b.type);for(const Ct of b.layerUpdates){const ne=rt.data.subarray(Ct*Bt/rt.data.BYTES_PER_ELEMENT,(Ct+1)*Bt/rt.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ct,rt.width,rt.height,1,bt,At,ne)}b.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,At,rt.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,rt.width,rt.height,rt.depth,0,bt,At,rt.data);else if(b.isData3DTexture)W?(Ot&&n.texStorage3D(r.TEXTURE_3D,Kt,Pt,rt.width,rt.height,rt.depth),It&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,At,rt.data)):n.texImage3D(r.TEXTURE_3D,0,Pt,rt.width,rt.height,rt.depth,0,bt,At,rt.data);else if(b.isFramebufferTexture){if(Ot)if(W)n.texStorage2D(r.TEXTURE_2D,Kt,Pt,rt.width,rt.height);else{let Bt=rt.width,Ct=rt.height;for(let ne=0;ne<Kt;ne++)n.texImage2D(r.TEXTURE_2D,ne,Pt,Bt,Ct,0,bt,At,null),Bt>>=1,Ct>>=1}}else if(Qt.length>0){if(W&&Ot){const Bt=$t(Qt[0]);n.texStorage2D(r.TEXTURE_2D,Kt,Pt,Bt.width,Bt.height)}for(let Bt=0,Ct=Qt.length;Bt<Ct;Bt++)zt=Qt[Bt],W?It&&n.texSubImage2D(r.TEXTURE_2D,Bt,0,0,bt,At,zt):n.texImage2D(r.TEXTURE_2D,Bt,Pt,bt,At,zt);b.generateMipmaps=!1}else if(W){if(Ot){const Bt=$t(rt);n.texStorage2D(r.TEXTURE_2D,Kt,Pt,Bt.width,Bt.height)}It&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,bt,At,rt)}else n.texImage2D(r.TEXTURE_2D,0,Pt,bt,At,rt);S(b)&&x(ft),qt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Dt(L,b,et){if(b.image.length!==6)return;const ft=wt(L,b),Mt=b.source;n.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+et);const pt=a.get(Mt);if(Mt.version!==pt.__version||ft===!0){n.activeTexture(r.TEXTURE0+et);const qt=Le.getPrimaries(Le.workingColorSpace),Gt=b.colorSpace===Ka?null:Le.getPrimaries(b.colorSpace),te=b.colorSpace===Ka||qt===Gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const mt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let Ct=0;Ct<6;Ct++)!mt&&!rt?bt[Ct]=A(b.image[Ct],!0,o.maxCubemapSize):bt[Ct]=rt?b.image[Ct].image:b.image[Ct],bt[Ct]=Lt(b,bt[Ct]);const At=bt[0],Pt=c.convert(b.format,b.colorSpace),zt=c.convert(b.type),Qt=U(b.internalFormat,Pt,zt,b.colorSpace),W=b.isVideoTexture!==!0,Ot=pt.__version===void 0||ft===!0,It=Mt.dataReady;let Kt=I(b,At);_t(r.TEXTURE_CUBE_MAP,b);let Bt;if(mt){W&&Ot&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Kt,Qt,At.width,At.height);for(let Ct=0;Ct<6;Ct++){Bt=bt[Ct].mipmaps;for(let ne=0;ne<Bt.length;ne++){const de=Bt[ne];b.format!==Ri?Pt!==null?W?It&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,de.width,de.height,Pt,de.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,Qt,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?It&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,de.width,de.height,Pt,zt,de.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,Qt,de.width,de.height,0,Pt,zt,de.data)}}}else{if(Bt=b.mipmaps,W&&Ot){Bt.length>0&&Kt++;const Ct=$t(bt[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Kt,Qt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(rt){W?It&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt[Ct].width,bt[Ct].height,Pt,zt,bt[Ct].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Qt,bt[Ct].width,bt[Ct].height,0,Pt,zt,bt[Ct].data);for(let ne=0;ne<Bt.length;ne++){const Oe=Bt[ne].image[Ct].image;W?It&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,Oe.width,Oe.height,Pt,zt,Oe.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,Qt,Oe.width,Oe.height,0,Pt,zt,Oe.data)}}else{W?It&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Pt,zt,bt[Ct]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Qt,Pt,zt,bt[Ct]);for(let ne=0;ne<Bt.length;ne++){const de=Bt[ne];W?It&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,Pt,zt,de.image[Ct]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,Qt,Pt,zt,de.image[Ct])}}}S(b)&&x(r.TEXTURE_CUBE_MAP),pt.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Xt(L,b,et,ft,Mt,pt){const qt=c.convert(et.format,et.colorSpace),Gt=c.convert(et.type),te=U(et.internalFormat,qt,Gt,et.colorSpace),mt=a.get(b),rt=a.get(et);if(rt.__renderTarget=b,!mt.__hasExternalTextures){const bt=Math.max(1,b.width>>pt),At=Math.max(1,b.height>>pt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?n.texImage3D(Mt,pt,te,bt,At,b.depth,0,qt,Gt,null):n.texImage2D(Mt,pt,te,bt,At,0,qt,Gt,null)}n.bindFramebuffer(r.FRAMEBUFFER,L),Ut(b)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,Mt,rt.__webglTexture,0,kt(b)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ft,Mt,rt.__webglTexture,pt),n.bindFramebuffer(r.FRAMEBUFFER,null)}function Zt(L,b,et){if(r.bindRenderbuffer(r.RENDERBUFFER,L),b.depthBuffer){const ft=b.depthTexture,Mt=ft&&ft.isDepthTexture?ft.type:null,pt=T(b.stencilBuffer,Mt),qt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Gt=kt(b);Ut(b)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Gt,pt,b.width,b.height):et?r.renderbufferStorageMultisample(r.RENDERBUFFER,Gt,pt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,pt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,qt,r.RENDERBUFFER,L)}else{const ft=b.textures;for(let Mt=0;Mt<ft.length;Mt++){const pt=ft[Mt],qt=c.convert(pt.format,pt.colorSpace),Gt=c.convert(pt.type),te=U(pt.internalFormat,qt,Gt,pt.colorSpace),mt=kt(b);et&&Ut(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,te,b.width,b.height):Ut(b)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,te,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,te,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ie(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=a.get(b.depthTexture);ft.__renderTarget=b,(!ft.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ht(b.depthTexture,0);const Mt=ft.__webglTexture,pt=kt(b);if(b.depthTexture.format===ul)Ut(b)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,pt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(b.depthTexture.format===fl)Ut(b)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,pt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Te(L){const b=a.get(L),et=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const ft=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){const Mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",Mt)};ft.addEventListener("dispose",Mt),b.__depthDisposeCallback=Mt}b.__boundDepthTexture=ft}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const ft=L.texture.mipmaps;ft&&ft.length>0?ie(b.__webglFramebuffer[0],L):ie(b.__webglFramebuffer,L)}else if(et){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(n.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=r.createRenderbuffer(),Zt(b.__webglDepthbuffer[ft],L,!1);else{const Mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[ft];r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,pt)}}else{const ft=L.texture.mipmaps;if(ft&&ft.length>0?n.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Zt(b.__webglDepthbuffer,L,!1);else{const Mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,pt)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function re(L,b,et){const ft=a.get(L);b!==void 0&&Xt(ft.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),et!==void 0&&Te(L)}function V(L){const b=L.texture,et=a.get(L),ft=a.get(b);L.addEventListener("dispose",F);const Mt=L.textures,pt=L.isWebGLCubeRenderTarget===!0,qt=Mt.length>1;if(qt||(ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture()),ft.__version=b.version,u.memory.textures++),pt){et.__webglFramebuffer=[];for(let Gt=0;Gt<6;Gt++)if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer[Gt]=[];for(let te=0;te<b.mipmaps.length;te++)et.__webglFramebuffer[Gt][te]=r.createFramebuffer()}else et.__webglFramebuffer[Gt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer=[];for(let Gt=0;Gt<b.mipmaps.length;Gt++)et.__webglFramebuffer[Gt]=r.createFramebuffer()}else et.__webglFramebuffer=r.createFramebuffer();if(qt)for(let Gt=0,te=Mt.length;Gt<te;Gt++){const mt=a.get(Mt[Gt]);mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture(),u.memory.textures++)}if(L.samples>0&&Ut(L)===!1){et.__webglMultisampledFramebuffer=r.createFramebuffer(),et.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Gt=0;Gt<Mt.length;Gt++){const te=Mt[Gt];et.__webglColorRenderbuffer[Gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,et.__webglColorRenderbuffer[Gt]);const mt=c.convert(te.format,te.colorSpace),rt=c.convert(te.type),bt=U(te.internalFormat,mt,rt,te.colorSpace,L.isXRRenderTarget===!0),At=kt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,At,bt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Gt,r.RENDERBUFFER,et.__webglColorRenderbuffer[Gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=r.createRenderbuffer(),Zt(et.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pt){n.bindTexture(r.TEXTURE_CUBE_MAP,ft.__webglTexture),_t(r.TEXTURE_CUBE_MAP,b);for(let Gt=0;Gt<6;Gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Xt(et.__webglFramebuffer[Gt][te],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,te);else Xt(et.__webglFramebuffer[Gt],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0);S(b)&&x(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(qt){for(let Gt=0,te=Mt.length;Gt<te;Gt++){const mt=Mt[Gt],rt=a.get(mt);let bt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(bt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(bt,rt.__webglTexture),_t(bt,mt),Xt(et.__webglFramebuffer,L,mt,r.COLOR_ATTACHMENT0+Gt,bt,0),S(mt)&&x(bt)}n.unbindTexture()}else{let Gt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Gt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Gt,ft.__webglTexture),_t(Gt,b),b.mipmaps&&b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Xt(et.__webglFramebuffer[te],L,b,r.COLOR_ATTACHMENT0,Gt,te);else Xt(et.__webglFramebuffer,L,b,r.COLOR_ATTACHMENT0,Gt,0);S(b)&&x(Gt),n.unbindTexture()}L.depthBuffer&&Te(L)}function Tt(L){const b=L.textures;for(let et=0,ft=b.length;et<ft;et++){const Mt=b[et];if(S(Mt)){const pt=P(L),qt=a.get(Mt).__webglTexture;n.bindTexture(pt,qt),x(pt),n.unbindTexture()}}}const vt=[],Nt=[];function gt(L){if(L.samples>0){if(Ut(L)===!1){const b=L.textures,et=L.width,ft=L.height;let Mt=r.COLOR_BUFFER_BIT;const pt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,qt=a.get(L),Gt=b.length>1;if(Gt)for(let mt=0;mt<b.length;mt++)n.bindFramebuffer(r.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,qt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const te=L.texture.mipmaps;te&&te.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,qt.__webglColorRenderbuffer[mt]);const rt=a.get(b[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,rt,0)}r.blitFramebuffer(0,0,et,ft,0,0,et,ft,Mt,r.NEAREST),m===!0&&(vt.length=0,Nt.length=0,vt.push(r.COLOR_ATTACHMENT0+mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(vt.push(pt),Nt.push(pt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,vt))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Gt)for(let mt=0;mt<b.length;mt++){n.bindFramebuffer(r.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,qt.__webglColorRenderbuffer[mt]);const rt=a.get(b[mt]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,qt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,rt,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const b=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function kt(L){return Math.min(o.maxSamples,L.samples)}function Ut(L){const b=a.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Y(L){const b=u.render.frame;g.get(L)!==b&&(g.set(L,b),L.update())}function Lt(L,b){const et=L.colorSpace,ft=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==kr&&et!==Ka&&(Le.getTransfer(et)===Ge?(ft!==Ri||Mt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),b}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=ot,this.resetTextureUnits=tt,this.setTexture2D=ht,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=Z,this.rebindTextures=re,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Ut}function nR(r,t){function n(a,o=Ka){let c;const u=Le.getTransfer(o);if(a===Hi)return r.UNSIGNED_BYTE;if(a===vp)return r.UNSIGNED_SHORT_4_4_4_4;if(a===xp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===Kv)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===jv)return r.BYTE;if(a===Zv)return r.SHORT;if(a===ll)return r.UNSIGNED_SHORT;if(a===_p)return r.INT;if(a===Cs)return r.UNSIGNED_INT;if(a===Bi)return r.FLOAT;if(a===ml)return r.HALF_FLOAT;if(a===Qv)return r.ALPHA;if(a===Jv)return r.RGB;if(a===Ri)return r.RGBA;if(a===ul)return r.DEPTH_COMPONENT;if(a===fl)return r.DEPTH_STENCIL;if(a===yp)return r.RED;if(a===Sp)return r.RED_INTEGER;if(a===$v)return r.RG;if(a===Mp)return r.RG_INTEGER;if(a===Ep)return r.RGBA_INTEGER;if(a===cu||a===uu||a===fu||a===hu)if(u===Ge)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===cu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===uu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===fu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===hu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===cu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===uu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===fu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===hu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===zd||a===Id||a===Bd||a===Fd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===zd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Id)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Bd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Fd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Hd||a===Gd||a===Vd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Hd||a===Gd)return u===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===Vd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===kd||a===Xd||a===Wd||a===qd||a===Yd||a===jd||a===Zd||a===Kd||a===Qd||a===Jd||a===$d||a===tp||a===ep||a===np)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===kd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Xd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Wd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===qd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Yd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===jd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Zd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Kd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Qd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Jd)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===$d)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===tp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===ep)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===np)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===du||a===ip||a===ap)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===du)return u===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===ip)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===ap)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===tx||a===sp||a===rp||a===op)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===du)return c.COMPRESSED_RED_RGTC1_EXT;if(a===sp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===rp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===op)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===cl?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:n}}class Cx extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const iR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class sR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new Cx(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new ts({vertexShader:iR,fragmentShader:aR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Cn(new gl(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rR extends Ns{constructor(t,n){super();const a=this;let o=null,c=1,u=null,h="local-floor",m=1,p=null,g=null,_=null,v=null,y=null,E=null;const A=new sR,S={},x=n.getContextAttributes();let P=null,U=null;const T=[],I=[],H=new Vt;let F=null;const z=new gi;z.viewport=new an;const R=new gi;R.viewport=new an;const C=[z,R],O=new TE;let tt=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let xt=T[at];return xt===void 0&&(xt=new rd,T[at]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(at){let xt=T[at];return xt===void 0&&(xt=new rd,T[at]=xt),xt.getGripSpace()},this.getHand=function(at){let xt=T[at];return xt===void 0&&(xt=new rd,T[at]=xt),xt.getHandSpace()};function dt(at){const xt=I.indexOf(at.inputSource);if(xt===-1)return;const Dt=T[xt];Dt!==void 0&&(Dt.update(at.inputSource,at.frame,p||u),Dt.dispatchEvent({type:at.type,data:at.inputSource}))}function ht(){o.removeEventListener("select",dt),o.removeEventListener("selectstart",dt),o.removeEventListener("selectend",dt),o.removeEventListener("squeeze",dt),o.removeEventListener("squeezestart",dt),o.removeEventListener("squeezeend",dt),o.removeEventListener("end",ht),o.removeEventListener("inputsourceschange",B);for(let at=0;at<T.length;at++){const xt=I[at];xt!==null&&(I[at]=null,T[at].disconnect(xt))}tt=null,ot=null,A.reset();for(const at in S)delete S[at];t.setRenderTarget(P),y=null,v=null,_=null,o=null,U=null,Ht.stop(),a.isPresenting=!1,t.setPixelRatio(F),t.setSize(H.width,H.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){c=at,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){h=at,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(at){p=at},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(at){if(o=at,o!==null){if(P=t.getRenderTarget(),o.addEventListener("select",dt),o.addEventListener("selectstart",dt),o.addEventListener("selectend",dt),o.addEventListener("squeeze",dt),o.addEventListener("squeezestart",dt),o.addEventListener("squeezeend",dt),o.addEventListener("end",ht),o.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await n.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(H),typeof XRWebGLBinding<"u"&&(_=new XRWebGLBinding(o,n)),_!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Xt=null,Zt=null;x.depth&&(Zt=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Dt=x.stencil?fl:ul,Xt=x.stencil?cl:Cs);const ie={colorFormat:n.RGBA8,depthFormat:Zt,scaleFactor:c};v=_.createProjectionLayer(ie),o.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),U=new Us(v.textureWidth,v.textureHeight,{format:Ri,type:Hi,depthTexture:new hx(v.textureWidth,v.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const Dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(o,n,Dt),o.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),U=new Us(y.framebufferWidth,y.framebufferHeight,{format:Ri,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(h),Ht.setContext(o),Ht.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function B(at){for(let xt=0;xt<at.removed.length;xt++){const Dt=at.removed[xt],Xt=I.indexOf(Dt);Xt>=0&&(I[Xt]=null,T[Xt].disconnect(Dt))}for(let xt=0;xt<at.added.length;xt++){const Dt=at.added[xt];let Xt=I.indexOf(Dt);if(Xt===-1){for(let ie=0;ie<T.length;ie++)if(ie>=I.length){I.push(Dt),Xt=ie;break}else if(I[ie]===null){I[ie]=Dt,Xt=ie;break}if(Xt===-1)break}const Zt=T[Xt];Zt&&Zt.connect(Dt)}}const k=new q,Z=new q;function St(at,xt,Dt){k.setFromMatrixPosition(xt.matrixWorld),Z.setFromMatrixPosition(Dt.matrixWorld);const Xt=k.distanceTo(Z),Zt=xt.projectionMatrix.elements,ie=Dt.projectionMatrix.elements,Te=Zt[14]/(Zt[10]-1),re=Zt[14]/(Zt[10]+1),V=(Zt[9]+1)/Zt[5],Tt=(Zt[9]-1)/Zt[5],vt=(Zt[8]-1)/Zt[0],Nt=(ie[8]+1)/ie[0],gt=Te*vt,kt=Te*Nt,Ut=Xt/(-vt+Nt),Y=Ut*-vt;if(xt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Y),at.translateZ(Ut),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Zt[10]===-1)at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const Lt=Te+Ut,$t=re+Ut,L=gt-Y,b=kt+(Xt-Y),et=V*re/$t*Lt,ft=Tt*re/$t*Lt;at.projectionMatrix.makePerspective(L,b,et,ft,Lt,$t),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function N(at,xt){xt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(xt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(o===null)return;let xt=at.near,Dt=at.far;A.texture!==null&&(A.depthNear>0&&(xt=A.depthNear),A.depthFar>0&&(Dt=A.depthFar)),O.near=R.near=z.near=xt,O.far=R.far=z.far=Dt,(tt!==O.near||ot!==O.far)&&(o.updateRenderState({depthNear:O.near,depthFar:O.far}),tt=O.near,ot=O.far),O.layers.mask=at.layers.mask|6,z.layers.mask=O.layers.mask&3,R.layers.mask=O.layers.mask&5;const Xt=at.parent,Zt=O.cameras;N(O,Xt);for(let ie=0;ie<Zt.length;ie++)N(Zt[ie],Xt);Zt.length===2?St(O,z,R):O.projectionMatrix.copy(z.projectionMatrix),Q(at,O,Xt)};function Q(at,xt,Dt){Dt===null?at.matrix.copy(xt.matrixWorld):(at.matrix.copy(Dt.matrixWorld),at.matrix.invert(),at.matrix.multiply(xt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=lp*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(v===null&&y===null))return m},this.setFoveation=function(at){m=at,v!==null&&(v.fixedFoveation=at),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=at)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(O)},this.getCameraTexture=function(at){return S[at]};let _t=null;function wt(at,xt){if(g=xt.getViewerPose(p||u),E=xt,g!==null){const Dt=g.views;y!==null&&(t.setRenderTargetFramebuffer(U,y.framebuffer),t.setRenderTarget(U));let Xt=!1;Dt.length!==O.cameras.length&&(O.cameras.length=0,Xt=!0);for(let re=0;re<Dt.length;re++){const V=Dt[re];let Tt=null;if(y!==null)Tt=y.getViewport(V);else{const Nt=_.getViewSubImage(v,V);Tt=Nt.viewport,re===0&&(t.setRenderTargetTextures(U,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(U))}let vt=C[re];vt===void 0&&(vt=new gi,vt.layers.enable(re),vt.viewport=new an,C[re]=vt),vt.matrix.fromArray(V.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(V.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),re===0&&(O.matrix.copy(vt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Xt===!0&&O.cameras.push(vt)}const Zt=o.enabledFeatures;if(Zt&&Zt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&_){const re=_.getDepthInformation(Dt[0]);re&&re.isValid&&re.texture&&A.init(re,o.renderState)}if(Zt&&Zt.includes("camera-access")&&(t.state.unbindTexture(),_))for(let re=0;re<Dt.length;re++){const V=Dt[re].camera;if(V){let Tt=S[V];Tt||(Tt=new Cx,S[V]=Tt);const vt=_.getCameraImage(V);Tt.sourceTexture=vt}}}for(let Dt=0;Dt<T.length;Dt++){const Xt=I[Dt],Zt=T[Dt];Xt!==null&&Zt!==void 0&&Zt.update(Xt,xt,p||u)}_t&&_t(at,xt),xt.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:xt}),E=null}const Ht=new bx;Ht.setAnimationLoop(wt),this.setAnimationLoop=function(at){_t=at},this.dispose=function(){}}}const Es=new Gi,oR=new qe;function lR(r,t){function n(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function a(S,x){x.color.getRGB(S.fogColor.value,lx(r)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function o(S,x,P,U,T){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(S,x):x.isMeshToonMaterial?(c(S,x),_(S,x)):x.isMeshPhongMaterial?(c(S,x),g(S,x)):x.isMeshStandardMaterial?(c(S,x),v(S,x),x.isMeshPhysicalMaterial&&y(S,x,T)):x.isMeshMatcapMaterial?(c(S,x),E(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),A(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(u(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?m(S,x,P,U):x.isSpriteMaterial?p(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,n(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,n(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===jn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,n(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===jn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,n(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,n(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const P=t.get(x),U=P.envMap,T=P.envMapRotation;U&&(S.envMap.value=U,Es.copy(T),Es.x*=-1,Es.y*=-1,Es.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),S.envMapRotation.value.setFromMatrix4(oR.makeRotationFromEuler(Es)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,S.aoMapTransform))}function u(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,n(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function m(S,x,P,U){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*P,S.scale.value=U*.5,x.map&&(S.map.value=x.map,n(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function p(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,n(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function _(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function v(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function y(S,x,P){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===jn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,x){x.matcap&&(S.matcap.value=x.matcap)}function A(S,x){const P=t.get(x).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function cR(r,t,n,a){let o={},c={},u=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(P,U){const T=U.program;a.uniformBlockBinding(P,T)}function p(P,U){let T=o[P.id];T===void 0&&(E(P),T=g(P),o[P.id]=T,P.addEventListener("dispose",S));const I=U.program;a.updateUBOMapping(P,I);const H=t.render.frame;c[P.id]!==H&&(v(P),c[P.id]=H)}function g(P){const U=_();P.__bindingPointIndex=U;const T=r.createBuffer(),I=P.__size,H=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,I,H),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,U,T),T}function _(){for(let P=0;P<h;P++)if(u.indexOf(P)===-1)return u.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(P){const U=o[P.id],T=P.uniforms,I=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let H=0,F=T.length;H<F;H++){const z=Array.isArray(T[H])?T[H]:[T[H]];for(let R=0,C=z.length;R<C;R++){const O=z[R];if(y(O,H,R,I)===!0){const tt=O.__offset,ot=Array.isArray(O.value)?O.value:[O.value];let dt=0;for(let ht=0;ht<ot.length;ht++){const B=ot[ht],k=A(B);typeof B=="number"||typeof B=="boolean"?(O.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,tt+dt,O.__data)):B.isMatrix3?(O.__data[0]=B.elements[0],O.__data[1]=B.elements[1],O.__data[2]=B.elements[2],O.__data[3]=0,O.__data[4]=B.elements[3],O.__data[5]=B.elements[4],O.__data[6]=B.elements[5],O.__data[7]=0,O.__data[8]=B.elements[6],O.__data[9]=B.elements[7],O.__data[10]=B.elements[8],O.__data[11]=0):(B.toArray(O.__data,dt),dt+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,tt,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(P,U,T,I){const H=P.value,F=U+"_"+T;if(I[F]===void 0)return typeof H=="number"||typeof H=="boolean"?I[F]=H:I[F]=H.clone(),!0;{const z=I[F];if(typeof H=="number"||typeof H=="boolean"){if(z!==H)return I[F]=H,!0}else if(z.equals(H)===!1)return z.copy(H),!0}return!1}function E(P){const U=P.uniforms;let T=0;const I=16;for(let F=0,z=U.length;F<z;F++){const R=Array.isArray(U[F])?U[F]:[U[F]];for(let C=0,O=R.length;C<O;C++){const tt=R[C],ot=Array.isArray(tt.value)?tt.value:[tt.value];for(let dt=0,ht=ot.length;dt<ht;dt++){const B=ot[dt],k=A(B),Z=T%I,St=Z%k.boundary,N=Z+St;T+=St,N!==0&&I-N<k.storage&&(T+=I-N),tt.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=T,T+=k.storage}}}const H=T%I;return H>0&&(T+=I-H),P.__size=T,P.__cache={},this}function A(P){const U={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(U.boundary=4,U.storage=4):P.isVector2?(U.boundary=8,U.storage=8):P.isVector3||P.isColor?(U.boundary=16,U.storage=12):P.isVector4?(U.boundary=16,U.storage=16):P.isMatrix3?(U.boundary=48,U.storage=48):P.isMatrix4?(U.boundary=64,U.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),U}function S(P){const U=P.target;U.removeEventListener("dispose",S);const T=u.indexOf(U.__bindingPointIndex);u.splice(T,1),r.deleteBuffer(o[U.id]),delete o[U.id],delete c[U.id]}function x(){for(const P in o)r.deleteBuffer(o[P]);u=[],o={},c={}}return{bind:m,update:p,dispose:x}}class uR{constructor(t={}){const{canvas:n=r1(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let y;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=a.getContextAttributes().alpha}else y=u;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,x=null;const P=[],U=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ja,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let I=!1;this._outputColorSpace=mi;let H=0,F=0,z=null,R=-1,C=null;const O=new an,tt=new an;let ot=null;const dt=new Re(0);let ht=0,B=n.width,k=n.height,Z=1,St=null,N=null;const Q=new an(0,0,B,k),_t=new an(0,0,B,k);let wt=!1;const Ht=new Ap;let at=!1,xt=!1;const Dt=new qe,Xt=new q,Zt=new an,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function re(){return z===null?Z:1}let V=a;function Tt(D,K){return n.getContext(D,K)}try{const D={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gp}`),n.addEventListener("webglcontextlost",It,!1),n.addEventListener("webglcontextrestored",Kt,!1),n.addEventListener("webglcontextcreationerror",Bt,!1),V===null){const K="webgl2";if(V=Tt(K,D),V===null)throw Tt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let vt,Nt,gt,kt,Ut,Y,Lt,$t,L,b,et,ft,Mt,pt,qt,Gt,te,mt,rt,bt,At,Pt,zt,Qt;function W(){vt=new yA(V),vt.init(),Pt=new nR(V,vt),Nt=new dA(V,vt,t,Pt),gt=new tR(V,vt),Nt.reversedDepthBuffer&&v&&gt.buffers.depth.setReversed(!0),kt=new EA(V),Ut=new G2,Y=new eR(V,vt,gt,Ut,Nt,Pt,kt),Lt=new mA(T),$t=new xA(T),L=new CE(V),zt=new fA(V,L),b=new SA(V,L,kt,zt),et=new TA(V,b,L,kt),rt=new bA(V,Nt,Y),Gt=new pA(Ut),ft=new H2(T,Lt,$t,vt,Nt,zt,Gt),Mt=new lR(T,Ut),pt=new k2,qt=new Z2(vt),mt=new uA(T,Lt,$t,gt,et,y,m),te=new J2(T,et,Nt),Qt=new cR(V,kt,Nt,gt),bt=new hA(V,vt,kt),At=new MA(V,vt,kt),kt.programs=ft.programs,T.capabilities=Nt,T.extensions=vt,T.properties=Ut,T.renderLists=pt,T.shadowMap=te,T.state=gt,T.info=kt}W();const Ot=new rR(T,V);this.xr=Ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const D=vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(B,k,!1))},this.getSize=function(D){return D.set(B,k)},this.setSize=function(D,K,ct=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=D,k=K,n.width=Math.floor(D*Z),n.height=Math.floor(K*Z),ct===!0&&(n.style.width=D+"px",n.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(B*Z,k*Z).floor()},this.setDrawingBufferSize=function(D,K,ct){B=D,k=K,Z=ct,n.width=Math.floor(D*ct),n.height=Math.floor(K*ct),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(O)},this.getViewport=function(D){return D.copy(Q)},this.setViewport=function(D,K,ct,ut){D.isVector4?Q.set(D.x,D.y,D.z,D.w):Q.set(D,K,ct,ut),gt.viewport(O.copy(Q).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(_t)},this.setScissor=function(D,K,ct,ut){D.isVector4?_t.set(D.x,D.y,D.z,D.w):_t.set(D,K,ct,ut),gt.scissor(tt.copy(_t).multiplyScalar(Z).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(D){gt.setScissorTest(wt=D)},this.setOpaqueSort=function(D){St=D},this.setTransparentSort=function(D){N=D},this.getClearColor=function(D){return D.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,ct=!0){let ut=0;if(D){let $=!1;if(z!==null){const Ft=z.texture.format;$=Ft===Ep||Ft===Mp||Ft===Sp}if($){const Ft=z.texture.type,Wt=Ft===Hi||Ft===Cs||Ft===ll||Ft===cl||Ft===vp||Ft===xp,Jt=mt.getClearColor(),Yt=mt.getClearAlpha(),le=Jt.r,ue=Jt.g,ae=Jt.b;Wt?(E[0]=le,E[1]=ue,E[2]=ae,E[3]=Yt,V.clearBufferuiv(V.COLOR,0,E)):(A[0]=le,A[1]=ue,A[2]=ae,A[3]=Yt,V.clearBufferiv(V.COLOR,0,A))}else ut|=V.COLOR_BUFFER_BIT}K&&(ut|=V.DEPTH_BUFFER_BIT),ct&&(ut|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",It,!1),n.removeEventListener("webglcontextrestored",Kt,!1),n.removeEventListener("webglcontextcreationerror",Bt,!1),mt.dispose(),pt.dispose(),qt.dispose(),Ut.dispose(),Lt.dispose(),$t.dispose(),et.dispose(),zt.dispose(),Qt.dispose(),ft.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",hn),Ot.removeEventListener("sessionend",dn),$e.stop()};function It(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const D=kt.autoReset,K=te.enabled,ct=te.autoUpdate,ut=te.needsUpdate,$=te.type;W(),kt.autoReset=D,te.enabled=K,te.autoUpdate=ct,te.needsUpdate=ut,te.type=$}function Bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ct(D){const K=D.target;K.removeEventListener("dispose",Ct),ne(K)}function ne(D){de(D),Ut.remove(D)}function de(D){const K=Ut.get(D).programs;K!==void 0&&(K.forEach(function(ct){ft.releaseProgram(ct)}),D.isShaderMaterial&&ft.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,ct,ut,$,Ft){K===null&&(K=ie);const Wt=$.isMesh&&$.matrixWorld.determinant()<0,Jt=ga(D,K,ct,ut,$);gt.setMaterial(ut,Wt);let Yt=ct.index,le=1;if(ut.wireframe===!0){if(Yt=b.getWireframeAttribute(ct),Yt===void 0)return;le=2}const ue=ct.drawRange,ae=ct.attributes.position;let ge=ue.start*le,De=(ue.start+ue.count)*le;Ft!==null&&(ge=Math.max(ge,Ft.start*le),De=Math.min(De,(Ft.start+Ft.count)*le)),Yt!==null?(ge=Math.max(ge,0),De=Math.min(De,Yt.count)):ae!=null&&(ge=Math.max(ge,0),De=Math.min(De,ae.count));const Ze=De-ge;if(Ze<0||Ze===1/0)return;zt.setup($,ut,Jt,ct,Yt);let Ie,_e=bt;if(Yt!==null&&(Ie=L.get(Yt),_e=At,_e.setIndex(Ie)),$.isMesh)ut.wireframe===!0?(gt.setLineWidth(ut.wireframeLinewidth*re()),_e.setMode(V.LINES)):_e.setMode(V.TRIANGLES);else if($.isLine){let oe=ut.linewidth;oe===void 0&&(oe=1),gt.setLineWidth(oe*re()),$.isLineSegments?_e.setMode(V.LINES):$.isLineLoop?_e.setMode(V.LINE_LOOP):_e.setMode(V.LINE_STRIP)}else $.isPoints?_e.setMode(V.POINTS):$.isSprite&&_e.setMode(V.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))_e.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const oe=$._multiDrawStarts,je=$._multiDrawCounts,Me=$._multiDrawCount,Dn=Yt?L.get(Yt).bytesPerElement:1,yi=Ut.get(ut).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)yi.setValue(V,"_gl_DrawID",zn),_e.render(oe[zn]/Dn,je[zn])}else if($.isInstancedMesh)_e.renderInstances(ge,Ze,$.count);else if(ct.isInstancedBufferGeometry){const oe=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,je=Math.min(ct.instanceCount,oe);_e.renderInstances(ge,Ze,je)}else _e.render(ge,Ze)};function Oe(D,K,ct){D.transparent===!0&&D.side===pa&&D.forceSinglePass===!1?(D.side=jn,D.needsUpdate=!0,Di(D,K,ct),D.side=$a,D.needsUpdate=!0,Di(D,K,ct),D.side=pa):Di(D,K,ct)}this.compile=function(D,K,ct=null){ct===null&&(ct=D),x=qt.get(ct),x.init(K),U.push(x),ct.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),D!==ct&&D.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights();const ut=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ft=$.material;if(Ft)if(Array.isArray(Ft))for(let Wt=0;Wt<Ft.length;Wt++){const Jt=Ft[Wt];Oe(Jt,ct,$),ut.add(Jt)}else Oe(Ft,ct,$),ut.add(Ft)}),x=U.pop(),ut},this.compileAsync=function(D,K,ct=null){const ut=this.compile(D,K,ct);return new Promise($=>{function Ft(){if(ut.forEach(function(Wt){Ut.get(Wt).currentProgram.isReady()&&ut.delete(Wt)}),ut.size===0){$(D);return}setTimeout(Ft,10)}vt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Ce=null;function xi(D){Ce&&Ce(D)}function hn(){$e.stop()}function dn(){$e.start()}const $e=new bx;$e.setAnimationLoop(xi),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(D){Ce=D,Ot.setAnimationLoop(D),D===null?$e.stop():$e.start()},Ot.addEventListener("sessionstart",hn),Ot.addEventListener("sessionend",dn),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(K),K=Ot.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,K,z),x=qt.get(D,U.length),x.init(K),U.push(x),Dt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ht.setFromProjectionMatrix(Dt,Fi,K.reversedDepth),xt=this.localClippingEnabled,at=Gt.init(this.clippingPlanes,xt),S=pt.get(D,P.length),S.init(),P.push(S),Ot.enabled===!0&&Ot.isPresenting===!0){const Ft=T.xr.getDepthSensingMesh();Ft!==null&&Ci(Ft,K,-1/0,T.sortObjects)}Ci(D,K,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(St,N),Te=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Te&&mt.addToRenderList(S,D),this.info.render.frame++,at===!0&&Gt.beginShadows();const ct=x.state.shadowsArray;te.render(ct,D,K),at===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=S.opaque,$=S.transmissive;if(x.setupLights(),K.isArrayCamera){const Ft=K.cameras;if($.length>0)for(let Wt=0,Jt=Ft.length;Wt<Jt;Wt++){const Yt=Ft[Wt];xl(ut,$,D,Yt)}Te&&mt.render(D);for(let Wt=0,Jt=Ft.length;Wt<Jt;Wt++){const Yt=Ft[Wt];Ps(S,D,Yt,Yt.viewport)}}else $.length>0&&xl(ut,$,D,K),Te&&mt.render(D),Ps(S,D,K);z!==null&&F===0&&(Y.updateMultisampleRenderTarget(z),Y.updateRenderTargetMipmap(z)),D.isScene===!0&&D.onAfterRender(T,D,K),zt.resetDefaultState(),R=-1,C=null,U.pop(),U.length>0?(x=U[U.length-1],at===!0&&Gt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function Ci(D,K,ct,ut){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ht.intersectsSprite(D)){ut&&Zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Dt);const Wt=et.update(D),Jt=D.material;Jt.visible&&S.push(D,Wt,Jt,ct,Zt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ht.intersectsObject(D))){const Wt=et.update(D),Jt=D.material;if(ut&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Zt.copy(D.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Zt.copy(Wt.boundingSphere.center)),Zt.applyMatrix4(D.matrixWorld).applyMatrix4(Dt)),Array.isArray(Jt)){const Yt=Wt.groups;for(let le=0,ue=Yt.length;le<ue;le++){const ae=Yt[le],ge=Jt[ae.materialIndex];ge&&ge.visible&&S.push(D,Wt,ge,ct,Zt.z,ae)}}else Jt.visible&&S.push(D,Wt,Jt,ct,Zt.z,null)}}const Ft=D.children;for(let Wt=0,Jt=Ft.length;Wt<Jt;Wt++)Ci(Ft[Wt],K,ct,ut)}function Ps(D,K,ct,ut){const $=D.opaque,Ft=D.transmissive,Wt=D.transparent;x.setupLightsView(ct),at===!0&&Gt.setGlobalState(T.clippingPlanes,ct),ut&&gt.viewport(O.copy(ut)),$.length>0&&zs($,K,ct),Ft.length>0&&zs(Ft,K,ct),Wt.length>0&&zs(Wt,K,ct),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function xl(D,K,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new Us(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?ml:Hi,minFilter:ws,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Ft=x.state.transmissionRenderTarget[ut.id],Wt=ut.viewport||O;Ft.setSize(Wt.z*T.transmissionResolutionScale,Wt.w*T.transmissionResolutionScale);const Jt=T.getRenderTarget(),Yt=T.getActiveCubeFace(),le=T.getActiveMipmapLevel();T.setRenderTarget(Ft),T.getClearColor(dt),ht=T.getClearAlpha(),ht<1&&T.setClearColor(16777215,.5),T.clear(),Te&&mt.render(ct);const ue=T.toneMapping;T.toneMapping=Ja;const ae=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),at===!0&&Gt.setGlobalState(T.clippingPlanes,ut),zs(D,ct,ut),Y.updateMultisampleRenderTarget(Ft),Y.updateRenderTargetMipmap(Ft),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let De=0,Ze=K.length;De<Ze;De++){const Ie=K[De],_e=Ie.object,oe=Ie.geometry,je=Ie.material,Me=Ie.group;if(je.side===pa&&_e.layers.test(ut.layers)){const Dn=je.side;je.side=jn,je.needsUpdate=!0,Kr(_e,ct,ut,oe,je,Me),je.side=Dn,je.needsUpdate=!0,ge=!0}}ge===!0&&(Y.updateMultisampleRenderTarget(Ft),Y.updateRenderTargetMipmap(Ft))}T.setRenderTarget(Jt,Yt,le),T.setClearColor(dt,ht),ae!==void 0&&(ut.viewport=ae),T.toneMapping=ue}function zs(D,K,ct){const ut=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Ft=D.length;$<Ft;$++){const Wt=D[$],Jt=Wt.object,Yt=Wt.geometry,le=Wt.group;let ue=Wt.material;ue.allowOverride===!0&&ut!==null&&(ue=ut),Jt.layers.test(ct.layers)&&Kr(Jt,K,ct,Yt,ue,le)}}function Kr(D,K,ct,ut,$,Ft){D.onBeforeRender(T,K,ct,ut,$,Ft),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(T,K,ct,ut,D,Ft),$.transparent===!0&&$.side===pa&&$.forceSinglePass===!1?($.side=jn,$.needsUpdate=!0,T.renderBufferDirect(ct,K,ut,$,D,Ft),$.side=$a,$.needsUpdate=!0,T.renderBufferDirect(ct,K,ut,$,D,Ft),$.side=pa):T.renderBufferDirect(ct,K,ut,$,D,Ft),D.onAfterRender(T,K,ct,ut,$,Ft)}function Di(D,K,ct){K.isScene!==!0&&(K=ie);const ut=Ut.get(D),$=x.state.lights,Ft=x.state.shadowsArray,Wt=$.state.version,Jt=ft.getParameters(D,$.state,Ft,K,ct),Yt=ft.getProgramCacheKey(Jt);let le=ut.programs;ut.environment=D.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(D.isMeshStandardMaterial?$t:Lt).get(D.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,le===void 0&&(D.addEventListener("dispose",Ct),le=new Map,ut.programs=le);let ue=le.get(Yt);if(ue!==void 0){if(ut.currentProgram===ue&&ut.lightsStateVersion===Wt)return ki(D,Jt),ue}else Jt.uniforms=ft.getUniforms(D),D.onBeforeCompile(Jt,T),ue=ft.acquireProgram(Jt,Yt),le.set(Yt,ue),ut.uniforms=Jt.uniforms;const ae=ut.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ae.clippingPlanes=Gt.uniform),ki(D,Jt),ut.needsLights=_a(D),ut.lightsStateVersion=Wt,ut.needsLights&&(ae.ambientLightColor.value=$.state.ambient,ae.lightProbe.value=$.state.probe,ae.directionalLights.value=$.state.directional,ae.directionalLightShadows.value=$.state.directionalShadow,ae.spotLights.value=$.state.spot,ae.spotLightShadows.value=$.state.spotShadow,ae.rectAreaLights.value=$.state.rectArea,ae.ltc_1.value=$.state.rectAreaLTC1,ae.ltc_2.value=$.state.rectAreaLTC2,ae.pointLights.value=$.state.point,ae.pointLightShadows.value=$.state.pointShadow,ae.hemisphereLights.value=$.state.hemi,ae.directionalShadowMap.value=$.state.directionalShadowMap,ae.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ae.spotShadowMap.value=$.state.spotShadowMap,ae.spotLightMatrix.value=$.state.spotLightMatrix,ae.spotLightMap.value=$.state.spotLightMap,ae.pointShadowMap.value=$.state.pointShadowMap,ae.pointShadowMatrix.value=$.state.pointShadowMatrix),ut.currentProgram=ue,ut.uniformsList=null,ue}function Is(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=pu.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function ki(D,K){const ct=Ut.get(D);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function ga(D,K,ct,ut,$){K.isScene!==!0&&(K=ie),Y.resetTextureUnits();const Ft=K.fog,Wt=ut.isMeshStandardMaterial?K.environment:null,Jt=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:kr,Yt=(ut.isMeshStandardMaterial?$t:Lt).get(ut.envMap||Wt),le=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ue=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ae=!!ct.morphAttributes.position,ge=!!ct.morphAttributes.normal,De=!!ct.morphAttributes.color;let Ze=Ja;ut.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ze=T.toneMapping);const Ie=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,_e=Ie!==void 0?Ie.length:0,oe=Ut.get(ut),je=x.state.lights;if(at===!0&&(xt===!0||D!==C)){const tn=D===C&&ut.id===R;Gt.setState(ut,D,tn)}let Me=!1;ut.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==je.state.version||oe.outputColorSpace!==Jt||$.isBatchedMesh&&oe.batching===!1||!$.isBatchedMesh&&oe.batching===!0||$.isBatchedMesh&&oe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&oe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&oe.instancing===!1||!$.isInstancedMesh&&oe.instancing===!0||$.isSkinnedMesh&&oe.skinning===!1||!$.isSkinnedMesh&&oe.skinning===!0||$.isInstancedMesh&&oe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&oe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&oe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&oe.instancingMorph===!1&&$.morphTexture!==null||oe.envMap!==Yt||ut.fog===!0&&oe.fog!==Ft||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Gt.numPlanes||oe.numIntersection!==Gt.numIntersection)||oe.vertexAlphas!==le||oe.vertexTangents!==ue||oe.morphTargets!==ae||oe.morphNormals!==ge||oe.morphColors!==De||oe.toneMapping!==Ze||oe.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,oe.__version=ut.version);let Dn=oe.currentProgram;Me===!0&&(Dn=Di(ut,K,$));let yi=!1,zn=!1,xn=!1;const Xe=Dn.getUniforms(),In=oe.uniforms;if(gt.useProgram(Dn.program)&&(yi=!0,zn=!0,xn=!0),ut.id!==R&&(R=ut.id,zn=!0),yi||C!==D){gt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Xe.setValue(V,"projectionMatrix",D.projectionMatrix),Xe.setValue(V,"viewMatrix",D.matrixWorldInverse);const Tn=Xe.map.cameraPosition;Tn!==void 0&&Tn.setValue(V,Xt.setFromMatrixPosition(D.matrixWorld)),Nt.logarithmicDepthBuffer&&Xe.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Xe.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,zn=!0,xn=!0)}if($.isSkinnedMesh){Xe.setOptional(V,$,"bindMatrix"),Xe.setOptional(V,$,"bindMatrixInverse");const tn=$.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Xe.setValue(V,"boneTexture",tn.boneTexture,Y))}$.isBatchedMesh&&(Xe.setOptional(V,$,"batchingTexture"),Xe.setValue(V,"batchingTexture",$._matricesTexture,Y),Xe.setOptional(V,$,"batchingIdTexture"),Xe.setValue(V,"batchingIdTexture",$._indirectTexture,Y),Xe.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Xe.setValue(V,"batchingColorTexture",$._colorsTexture,Y));const Un=ct.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&rt.update($,ct,Dn),(zn||oe.receiveShadow!==$.receiveShadow)&&(oe.receiveShadow=$.receiveShadow,Xe.setValue(V,"receiveShadow",$.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(In.envMap.value=Yt,In.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(In.envMapIntensity.value=K.environmentIntensity),zn&&(Xe.setValue(V,"toneMappingExposure",T.toneMappingExposure),oe.needsLights&&es(In,xn),Ft&&ut.fog===!0&&Mt.refreshFogUniforms(In,Ft),Mt.refreshMaterialUniforms(In,ut,Z,k,x.state.transmissionRenderTarget[D.id]),pu.upload(V,Is(oe),In,Y)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(pu.upload(V,Is(oe),In,Y),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Xe.setValue(V,"center",$.center),Xe.setValue(V,"modelViewMatrix",$.modelViewMatrix),Xe.setValue(V,"normalMatrix",$.normalMatrix),Xe.setValue(V,"modelMatrix",$.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const tn=ut.uniformsGroups;for(let Tn=0,Bs=tn.length;Tn<Bs;Tn++){const Gn=tn[Tn];Qt.update(Gn,Dn),Qt.bind(Gn,Dn)}}return Dn}function es(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function _a(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(D,K,ct){const ut=Ut.get(D);ut.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Ut.get(D.texture).__webglTexture=K,Ut.get(D.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ct,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const ct=Ut.get(D);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0};const ln=V.createFramebuffer();this.setRenderTarget=function(D,K=0,ct=0){z=D,H=K,F=ct;let ut=!0,$=null,Ft=!1,Wt=!1;if(D){const Yt=Ut.get(D);if(Yt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(V.FRAMEBUFFER,null),ut=!1;else if(Yt.__webglFramebuffer===void 0)Y.setupRenderTarget(D);else if(Yt.__hasExternalTextures)Y.rebindTextures(D,Ut.get(D.texture).__webglTexture,Ut.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ae=D.depthTexture;if(Yt.__boundDepthTexture!==ae){if(ae!==null&&Ut.has(ae)&&(D.width!==ae.image.width||D.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(D)}}const le=D.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Wt=!0);const ue=Ut.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ue[K])?$=ue[K][ct]:$=ue[K],Ft=!0):D.samples>0&&Y.useMultisampledRTT(D)===!1?$=Ut.get(D).__webglMultisampledFramebuffer:Array.isArray(ue)?$=ue[ct]:$=ue,O.copy(D.viewport),tt.copy(D.scissor),ot=D.scissorTest}else O.copy(Q).multiplyScalar(Z).floor(),tt.copy(_t).multiplyScalar(Z).floor(),ot=wt;if(ct!==0&&($=ln),gt.bindFramebuffer(V.FRAMEBUFFER,$)&&ut&&gt.drawBuffers(D,$),gt.viewport(O),gt.scissor(tt),gt.setScissorTest(ot),Ft){const Yt=Ut.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Yt.__webglTexture,ct)}else if(Wt){const Yt=K;for(let le=0;le<D.textures.length;le++){const ue=Ut.get(D.textures[le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+le,ue.__webglTexture,ct,Yt)}}else if(D!==null&&ct!==0){const Yt=Ut.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Yt.__webglTexture,ct)}R=-1},this.readRenderTargetPixels=function(D,K,ct,ut,$,Ft,Wt,Jt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Ut.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Yt=Yt[Wt]),Yt){gt.bindFramebuffer(V.FRAMEBUFFER,Yt);try{const le=D.textures[Jt],ue=le.format,ae=le.type;if(!Nt.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ut&&ct>=0&&ct<=D.height-$&&(D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Jt),V.readPixels(K,ct,ut,$,Pt.convert(ue),Pt.convert(ae),Ft))}finally{const le=z!==null?Ut.get(z).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(D,K,ct,ut,$,Ft,Wt,Jt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Ut.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Yt=Yt[Wt]),Yt)if(K>=0&&K<=D.width-ut&&ct>=0&&ct<=D.height-$){gt.bindFramebuffer(V.FRAMEBUFFER,Yt);const le=D.textures[Jt],ue=le.format,ae=le.type;if(!Nt.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ge),V.bufferData(V.PIXEL_PACK_BUFFER,Ft.byteLength,V.STREAM_READ),D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Jt),V.readPixels(K,ct,ut,$,Pt.convert(ue),Pt.convert(ae),0);const De=z!==null?Ut.get(z).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,De);const Ze=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await o1(V,Ze,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ge),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ft),V.deleteBuffer(ge),V.deleteSync(Ze),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,ct=0){const ut=Math.pow(2,-ct),$=Math.floor(D.image.width*ut),Ft=Math.floor(D.image.height*ut),Wt=K!==null?K.x:0,Jt=K!==null?K.y:0;Y.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,ct,0,0,Wt,Jt,$,Ft),gt.unbindTexture()};const yl=V.createFramebuffer(),Sl=V.createFramebuffer();this.copyTextureToTexture=function(D,K,ct=null,ut=null,$=0,Ft=null){Ft===null&&($!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ft=$,$=0):Ft=0);let Wt,Jt,Yt,le,ue,ae,ge,De,Ze;const Ie=D.isCompressedTexture?D.mipmaps[Ft]:D.image;if(ct!==null)Wt=ct.max.x-ct.min.x,Jt=ct.max.y-ct.min.y,Yt=ct.isBox3?ct.max.z-ct.min.z:1,le=ct.min.x,ue=ct.min.y,ae=ct.isBox3?ct.min.z:0;else{const Un=Math.pow(2,-$);Wt=Math.floor(Ie.width*Un),Jt=Math.floor(Ie.height*Un),D.isDataArrayTexture?Yt=Ie.depth:D.isData3DTexture?Yt=Math.floor(Ie.depth*Un):Yt=1,le=0,ue=0,ae=0}ut!==null?(ge=ut.x,De=ut.y,Ze=ut.z):(ge=0,De=0,Ze=0);const _e=Pt.convert(K.format),oe=Pt.convert(K.type);let je;K.isData3DTexture?(Y.setTexture3D(K,0),je=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Y.setTexture2DArray(K,0),je=V.TEXTURE_2D_ARRAY):(Y.setTexture2D(K,0),je=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const Me=V.getParameter(V.UNPACK_ROW_LENGTH),Dn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),yi=V.getParameter(V.UNPACK_SKIP_PIXELS),zn=V.getParameter(V.UNPACK_SKIP_ROWS),xn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ie.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,le),V.pixelStorei(V.UNPACK_SKIP_ROWS,ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ae);const Xe=D.isDataArrayTexture||D.isData3DTexture,In=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const Un=Ut.get(D),tn=Ut.get(K),Tn=Ut.get(Un.__renderTarget),Bs=Ut.get(tn.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Tn.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Bs.__webglFramebuffer);for(let Gn=0;Gn<Yt;Gn++)Xe&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,$,ae+Gn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(K).__webglTexture,Ft,Ze+Gn)),V.blitFramebuffer(le,ue,Wt,Jt,ge,De,Wt,Jt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||Ut.has(D)){const Un=Ut.get(D),tn=Ut.get(K);gt.bindFramebuffer(V.READ_FRAMEBUFFER,yl),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Sl);for(let Tn=0;Tn<Yt;Tn++)Xe?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Un.__webglTexture,$,ae+Tn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Un.__webglTexture,$),In?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tn.__webglTexture,Ft,Ze+Tn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tn.__webglTexture,Ft),$!==0?V.blitFramebuffer(le,ue,Wt,Jt,ge,De,Wt,Jt,V.COLOR_BUFFER_BIT,V.NEAREST):In?V.copyTexSubImage3D(je,Ft,ge,De,Ze+Tn,le,ue,Wt,Jt):V.copyTexSubImage2D(je,Ft,ge,De,le,ue,Wt,Jt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else In?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(je,Ft,ge,De,Ze,Wt,Jt,Yt,_e,oe,Ie.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(je,Ft,ge,De,Ze,Wt,Jt,Yt,_e,Ie.data):V.texSubImage3D(je,Ft,ge,De,Ze,Wt,Jt,Yt,_e,oe,Ie):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ft,ge,De,Wt,Jt,_e,oe,Ie.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ft,ge,De,Ie.width,Ie.height,_e,Ie.data):V.texSubImage2D(V.TEXTURE_2D,Ft,ge,De,Wt,Jt,_e,oe,Ie);V.pixelStorei(V.UNPACK_ROW_LENGTH,Me),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,yi),V.pixelStorei(V.UNPACK_SKIP_ROWS,zn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,xn),Ft===0&&K.generateMipmaps&&V.generateMipmap(je),gt.unbindTexture()},this.copyTextureToTexture3D=function(D,K,ct=null,ut=null,$=0){return Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,K,ct,ut,$)},this.initRenderTarget=function(D){Ut.get(D).__webglFramebuffer===void 0&&Y.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Y.setTextureCube(D,0):D.isData3DTexture?Y.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Y.setTexture2DArray(D,0):Y.setTexture2D(D,0),gt.unbindTexture()},this.resetState=function(){H=0,F=0,z=null,gt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),n.unpackColorSpace=Le._getUnpackColorSpace()}}const Pv={type:"change"},Pp={type:"start"},Dx={type:"end"},au=new bu,zv=new ha,fR=Math.cos(70*s1.DEG2RAD),gn=new q,Yn=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yd=1e-6;class hR extends RE{constructor(t,n=null){super(t,n),this.state=Ve.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zr.ROTATE,MIDDLE:zr.DOLLY,RIGHT:zr.PAN},this.touches={ONE:Lr.ROTATE,TWO:Lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Ds,this._lastTargetPosition=new q,this._quat=new Ds().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cv,this._sphericalDelta=new cv,this._scale=1,this._panOffset=new q,this._rotateStart=new Vt,this._rotateEnd=new Vt,this._rotateDelta=new Vt,this._panStart=new Vt,this._panEnd=new Vt,this._panDelta=new Vt,this._dollyStart=new Vt,this._dollyEnd=new Vt,this._dollyDelta=new Vt,this._dollyDirection=new q,this._mouse=new Vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pR.bind(this),this._onPointerDown=dR.bind(this),this._onPointerUp=mR.bind(this),this._onContextMenu=MR.bind(this),this._onMouseWheel=vR.bind(this),this._onKeyDown=xR.bind(this),this._onTouchStart=yR.bind(this),this._onTouchMove=SR.bind(this),this._onMouseDown=gR.bind(this),this._onMouseMove=_R.bind(this),this._interceptControlDown=ER.bind(this),this._interceptControlUp=bR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pv),this.update(),this.state=Ve.NONE}update(t=null){const n=this.object.position;gn.copy(n).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(a)&&isFinite(o)&&(a<-Math.PI?a+=Yn:a>Math.PI&&(a-=Yn),o<-Math.PI?o+=Yn:o>Math.PI&&(o-=Yn),a<=o?this._spherical.theta=Math.max(a,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+o)/2?Math.max(a,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=u!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),n.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const h=gn.length();u=this._clampDistance(h*this._scale);const m=h-u;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),c=!!m}else if(this.object.isOrthographicCamera){const h=new q(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=m!==this.object.zoom;const p=new q(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(h),this.object.updateMatrixWorld(),u=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(au.origin.copy(this.object.position),au.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(au.direction))<fR?this.object.lookAt(this.target):(zv.setFromNormalAndCoplanarPoint(this.object.up,this.target),au.intersectPlane(zv,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>yd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yd||this._lastTargetPosition.distanceToSquared(this.target)>yd?(this.dispatchEvent(Pv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){gn.setFromMatrixColumn(n,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,n){this.screenSpacePanning===!0?gn.setFromMatrixColumn(n,1):(gn.setFromMatrixColumn(n,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,n){const a=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;gn.copy(o).sub(this.target);let c=gn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/a.clientHeight,this.object.matrix),this._panUp(2*n*c/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),o=t-a.left,c=n-a.top,u=a.width,h=a.height;this._mouse.x=o/u*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateStart.set(a,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panStart.set(a,o)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,o=t.pageY-n.y,c=Math.sqrt(a*a+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),o=.5*(t.pageX+a.x),c=.5*(t.pageY+a.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panEnd.set(a,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,o=t.pageY-n.y,c=Math.sqrt(a*a+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(t.pageX+n.x)*.5,h=(t.pageY+n.y)*.5;this._updateZoomParameters(u,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Vt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,a={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function dR(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function pR(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function mR(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dx),this.state=Ve.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function gR(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=Ve.DOLLY;break;case zr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Ve.ROTATE}break;case zr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Pp)}function _R(r){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function vR(r){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(r.preventDefault(),this.dispatchEvent(Pp),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Dx))}function xR(r){this.enabled!==!1&&this._handleKeyDown(r)}function yR(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Lr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=Ve.TOUCH_ROTATE;break;case Lr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case Lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=Ve.TOUCH_DOLLY_PAN;break;case Lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Pp)}function SR(r){switch(this._trackPointer(r),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=Ve.NONE}}function MR(r){this.enabled!==!1&&r.preventDefault()}function ER(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bR(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const vi=20,da=vi*vi,ja=[{name:"Пустой участок",cost:0,color:"#92b078",short:"Земля"},{name:"Дорога",cost:80,color:"#6e7d7d",short:"Дороги"},{name:"Жилой квартал",cost:600,color:"#cb7757",short:"Жильё"},{name:"Коммерция",cost:950,color:"#488f96",short:"Бизнес"},{name:"Промышленность",cost:1300,color:"#a69a72",short:"Заводы"},{name:"Парк",cost:220,color:"#68a568",short:"Парки"},{name:"Электростанция",cost:2400,color:"#d3ad4b",short:"Энергия"}],ol=(r,t,n)=>Math.min(n,Math.max(t,r)),ua=(r,t)=>t*vi+r,_l=r=>[r%vi,Math.floor(r/vi)];function Mu(r){const[t,n]=_l(r);return[t>0?r-1:-1,t<vi-1?r+1:-1,n>0?r-vi:-1,n<vi-1?r+vi:-1].filter(a=>a>=0)}function Ux(){return{tiles:Array(da).fill(0),budget:48e3,pop:0,tax:8,hour:8,history:[]}}function pp(){const r=Ux(),t=r.tiles;for(let n=1;n<19;n++)for(let a=1;a<19;a++)([4,9,14].includes(a)||[4,9,14].includes(n))&&(t[ua(a,n)]=1);for(let n=1;n<19;n++)for(let a=1;a<19;a++){let o=ua(a,n);if(t[o]!==0||!Mu(o).some(u=>t[u]===1))continue;const c=(a*37+n*19+a*n*7)%13;c===0||c===3?t[o]=5:c===1||c===6?t[o]=0:a>=15&&n<10?t[o]=c%3?4:3:n>=10&&a>=9?t[o]=c%3?3:2:t[o]=c%4===0?3:2}return t[ua(3,4)]=1,t[ua(3,3)]=6,t[ua(15,4)]=1,t[ua(15,3)]=6,t[ua(9,15)]=1,t[ua(10,15)]=6,r.pop=486,r.budget=68500,r.hour=33,r.history=Array.from({length:12},(n,a)=>({hour:a,budget:64980+a*320,pop:410+a*7,happy:76+a%4})),r}const su=[0,0,4,7,12,0,0];function Lx(r){const t=r.tiles,n=new Int16Array(da).fill(-1),a=[];for(let z=0;z<da;z++)if(t[z]===1&&n[z]<0){const R=a.length,C=[z];n[z]=R;for(let O=0;O<C.length;O++)for(const tt of Mu(C[O]))t[tt]===1&&n[tt]<0&&(n[tt]=R,C.push(tt));a.push(C)}const o=Array(da).fill(!1),c=Array(da).fill(!1),u=Array.from({length:da},()=>[]),h=a.map(()=>0),m=Array(7).fill(0);let p=0,g=0,_=0,v=0,y=0,E=0,A=0,S=0,x=0,P=0;t.forEach((z,R)=>{if(m[z]++,z===0)return;if(z===1){o[R]=!0,P+=1;return}const C=[...new Set(Mu(R).filter(O=>t[O]===1).map(O=>n[O]))].sort((O,tt)=>O-tt);C.length?(o[R]=!0,u[R]=C):E++,z===6&&C.length&&(h[C[0]]+=260,_+=260,c[R]=!0),z===5&&o[R]&&S++,v+=su[z],P+=[0,0,3,5,8,2,20][z]});for(const z of[2,3,4])for(let R=0;R<da;R++)if(t[R]===z){const C=u[R].find(O=>h[O]>=su[z]);C!==void 0?(h[C]-=su[z],y+=su[z],c[R]=!0,z===2&&(p+=36),z===3&&(g+=34),z===4&&(g+=58,x++)):u[R].length&&A++}const U=ol(Math.round(86+S*1.8-x*2.9-m[6]*2),15,100),T=r.pop===0?1:ol(g/(r.pop*.52),0,1),I=ol(Math.round(66+(U-60)*.35+T*14+Math.min(S,10)*1.1-(r.tax-8)*2.5-E*1.8-A*2),5,100),H=Math.min(g,Math.floor(r.pop*.52)),F=Math.round(r.pop*r.tax/16+H*r.tax/11);return{road:o,powered:c,capacity:p,jobs:g,energy:_,demand:v,served:y,unroad:E,unpower:A,ecology:U,happiness:I,income:F,expense:P,counts:m,components:a.length}}function TR(r,t,n){if(!Number.isInteger(t)||t<0||t>=da||!Number.isInteger(n)||n<0||n>6)return{city:r,error:"Недопустимый участок"};const a=r.tiles[t];if(a===n)return{city:r,error:"Здесь уже есть этот объект"};if(a!==0&&n!==0)return{city:r,error:"Сначала освободите участок"};if(a===0&&n===0)return{city:r,error:"Участок уже свободен"};const o=n===0?40:ja[n].cost;if(r.budget<o)return{city:r,error:"Недостаточно средств"};const c=r.tiles.slice();return c[t]=n,{city:{...r,tiles:c,budget:r.budget-o},undo:{index:t,before:a,after:n,delta:o}}}function AR(r,t){if(r.tiles[t.index]!==t.after)return r;const n=r.tiles.slice();return n[t.index]=t.before,{...r,tiles:n,budget:ol(r.budget+t.delta,-1e9,1e9)}}function RR(r){if(r.hour>=1e9)return r;const t=Lx(r),n=Math.floor(t.capacity*(.25+.75*t.happiness/100));let a=Math.min(r.pop,t.capacity);a<n?a=Math.min(n,a+Math.max(1,Math.ceil((n-a)*.05))):a>n&&(a=Math.max(n,a-Math.max(1,Math.ceil((a-n)*.06))));const o=ol(r.budget+t.income-t.expense,-1e9,1e9),c=Math.min(1e9,r.hour+1);return{...r,pop:a,budget:o,hour:c,history:[...r.history,{hour:c,budget:o,pop:a,happy:t.happiness}].slice(-48)}}function Nx(r){return btoa(JSON.stringify({v:1,t:r.tiles.join(""),b:r.budget,p:r.pop,r:r.tax,h:r.hour,s:r.history.map(t=>[t.hour,t.budget,t.pop,t.happy])})).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function qa(r,t,n){return typeof r=="number"&&Number.isInteger(r)&&r>=t&&r<=n}function Ox(r){if(!r||r.length>16e3||!/^[A-Za-z0-9_-]+$/.test(r))throw Error("Некорректное сохранение");const t=JSON.parse(atob(r.replace(/-/g,"+").replace(/_/g,"/")));if(!t||t.v!==1||typeof t.t!="string"||!new RegExp("^[0-6]{"+da+"}$").test(t.t)||!qa(t.b,-1e9,1e9)||!qa(t.p,0,14400)||!qa(t.r,1,20)||!qa(t.h,0,1e9)||!Array.isArray(t.s)||t.s.length>48)throw Error("Некорректное сохранение");let n=-1;const a=t.s.map(o=>{if(!Array.isArray(o)||o.length!==4||!qa(o[0],0,t.h)||o[0]<n||!qa(o[1],-1e9,1e9)||!qa(o[2],0,14400)||!qa(o[3],0,100))throw Error("Некорректная история");return n=o[0],{hour:o[0],budget:o[1],pop:o[2],happy:o[3]}});return{tiles:t.t.split("").map(Number),budget:t.b,pop:t.p,tax:t.r,hour:t.h,history:a}}function wR(r,t){const n=new URL(t);return n.hash="city="+Nx(r),n.toString()}const Iv="atlas.city.v1";function Bv(){if(location.hash.startsWith("#city="))try{return{city:Ox(location.hash.slice(6))}}catch{return{city:pp(),error:"Повреждённая ссылка. Открыта демо-карта."}}return{city:pp()}}const Za=r=>(Math.sin(r*127.1+43.1)*43758.5453%1+1)%1,Ur=r=>{const[t,n]=_l(r);return[t-9.5,n-9.5]},mu=r=>new Re(r),zp={box:new ai(1,1,1),cyl:new Tu(1,1,1,10),tree:new Lp(1,1),cone:new Rp(1,1,5),roof:new ri},vl=new _x;vl.moveTo(-.5,0);vl.lineTo(.5,0);vl.lineTo(0,.6);vl.closePath();const Px=new Up(vl,{depth:1,bevelEnabled:!1});Px.translate(0,0,-.5);zp.roof=Px;class CR{constructor(){c_(this,"data",new Map)}add(t,n,a,o,c,u,h,m,p=0,g=-1,_=!1){const v=t+(_?":light":""),y=new on;y.position.set(n,a,o),y.scale.set(c,u,h),y.rotation.y=p,y.updateMatrix();const E=this.data.get(v)||[];E.push({m:y.matrix.clone(),c:mu(m),tile:g}),this.data.set(v,E)}box(t,n,a,o,c,u,h,m=0,p=-1,g=!1){this.add("box",t,n,a,o,c,u,h,m,p,g)}finish(){const t=new Nr;for(const[n,a]of this.data){const[o,c]=n.split(":"),u=new Np({color:"#ffffff",roughness:.86,metalness:0,emissive:c?"#f5bf62":"#000000",emissiveIntensity:0}),h=new fa(zp[o],u,a.length);a.forEach((m,p)=>{h.setMatrixAt(p,m.m),h.setColorAt(p,m.c)}),h.instanceMatrix.setUsage(i1),h.castShadow=!c,h.receiveShadow=!0,h.userData={items:a,light:!!c},h.computeBoundingSphere(),t.add(h)}return t}}function ru(r,t,n,a,o=.8,c=-1){const u=.35+Za(a)*.14;r.add("cyl",t,.12+u/2,n,.044*o,u,.044*o,"#8a6b47",0,c),r.add("tree",t,.12+u+.12*o,n,.17*o,.26*o,.17*o,["#497a58","#638d5d","#86a968"][a%3],0,c),r.add("tree",t+.055*o,.12+u+.26*o,n-.035*o,.12*o,.16*o,.12*o,"#7da16a",0,c)}const DR=["#a5bc82","#aabf86","#a3b87d","#adc18a","#9fb67c"];function Fv(r,t,n,a,o,c,u,h,m,p="#4c7278"){for(let g=0;g<u;g++)for(let _=-1;_<=1;_++){const v=.29+g*(a-.16)/u,y=o*.15,E=m&&(h+_+g*3)%4!==0;r.box(t+_*o*.27,v,n+c/2+.008,y,.087,.014,E?"#f2d89e":p,0,h,E),r.box(t+_*o*.27,v,n-c/2-.008,y,.087,.014,E?"#f2d89e":p,0,h,E),r.box(t+o/2+.008,v,n+_*c*.27,.014,.087,c*.15,E?"#f2d89e":p,0,h,E),r.box(t-o/2-.008,v,n+_*c*.27,.014,.087,c*.15,E?"#f2d89e":p,0,h,E)}}function UR(r,t,n,a,o){const[c,u]=Ur(n),h=Za(n),m=DR[n%5];if(r.box(c,.035,u,.996,.07,.996,m,0,n),t===0){h>.69&&(n%20===0||n%20===19||n<20||n>=380||h>.95)&&(ru(r,c+.18,u-.18,n,.85,n),h>.89&&ru(r,c-.24,u+.2,n+7,.65,n));return}if(t===1){r.box(c,.092,u,1,.055,1,"#d7d4b9",0,n),r.box(c,.124,u,.88,.02,.88,"#53656c",0,n);const[p,g]=_l(n),_=p>0&&a[n-1]===1||p<19&&a[n+1]===1,v=g>0&&a[n-20]===1||g<19&&a[n+20]===1;if(_&&(r.box(c,.124,u,1,.022,.88,"#53656c",0,n),!v))for(const y of[-.31,0,.31])r.box(c+y,.138,u,.14,.007,.018,"#e1d9bd",0,n);if(v&&(r.box(c,.124,u,.88,.022,1,"#53656c",0,n),!_))for(const y of[-.31,0,.31])r.box(c,.138,u+y,.018,.007,.14,"#e1d9bd",0,n);if(_&&v)for(const y of[-.3,-.15,0,.15,.3])r.box(c+y,.138,u+.39,.085,.008,.12,"#d5d8ce",0,n),r.box(c-.39,.138,u+y,.12,.008,.085,"#d5d8ce",0,n);n%7===0&&(r.add("cyl",c+.45,.31,u-.36,.018,.35,.018,"#475456",0,n),r.box(c+.45,.49,u-.36,.078,.04,.07,"#f1da9e",0,n,!0));return}if(r.box(c,.095,u,.91,.11,.91,"#d7cfb3",0,n),t===2){const p=.37+h*.4,g=.59,_=.58,v=["#f4e2c3","#e9d2a8","#f2edda","#d5e0cf","#e8c6a9"][n%5],y=["#bc6349","#cf8152","#557e81","#c9a36d"][n%4];r.box(c,.15+p/2,u,g,p,_,v,0,n),r.add("roof",c,.15+p,u,g+.1,.31,_+.13,y,n%2?Math.PI/2:0,n),r.box(c+.15,.15+p+.12,u-.18,.075,.25,.075,"#8d8171",0,n),Fv(r,c,u,p,g,_,p>.55?2:1,n,o),r.box(c,.25,u+_/2+.015,.12,.21,.025,"#76594c",0,n),r.box(c,.15,u+.39,.2,.022,.19,"#bba487",0,n),ru(r,c-.34,u-.32,n,.63,n)}else if(t===3){const p=.92+h*1.15,g=.68,_=.64,v=["#f3e8cd","#d1e2dc","#aac7c6","#e3d9c2"][n%4];r.box(c,.15+p/2,u,g,p,_,v,0,n),r.box(c,.15+p,u,g+.09,.075,_+.08,"#55777b",0,n),r.box(c-.14,.22+p,u-.13,.23,.11,.22,"#a3b6af",0,n),Fv(r,c,u,p,g,_,Math.floor(p/.18),n,o,"#376572"),r.box(c,.29,u+_/2+.034,.48,.24,.045,"#477781",0,n),r.box(c,.435,u+_/2+.07,.66,.055,.16,["#c06e4c","#dca656","#417e7d"][n%3],0,n),r.box(c,.49,u+_/2+.12,.36,.055,.016,"#e6d2a2",0,n,o)}else if(t===4){r.box(c,.41,u,.74,.52,.66,"#c9be9f",0,n);for(let p=0;p<3;p++)r.add("roof",c-.245+p*.245,.67,u,.245,.25,.72,"#8c9690",0,n);r.add("cyl",c+.28,.75,u-.24,.085,.91,.085,"#b66c52",0,n),r.add("cyl",c+.28,1.17,u-.24,.093,.07,.093,"#e8ddc4",0,n),r.box(c-.09,.3,u+.35,.32,.23,.035,"#788783",0,n),r.box(c+.24,.43,u+.35,.1,.09,.02,"#e7c78e",0,n,o)}else if(t===5){r.box(c,.149,u,.88,.016,.88,"#83ad76",0,n),r.box(c,.164,u,.12,.02,.82,"#e8d4ad",0,n),r.box(c,.165,u,.82,.022,.12,"#e8d4ad",0,n);for(const[p,[g,_]]of[[-.27,-.27],[.27,-.27],[-.27,.27],[.27,.27]].entries())ru(r,c+g,u+_,n+p,.8,n);r.add("cyl",c,.19,u,.16,.07,.16,"#ded7b9",0,n),r.add("cyl",c,.234,u,.123,.024,.123,"#79b9bf",0,n)}else if(t===6){r.box(c,.36,u,.67,.42,.62,"#dfd7b4",0,n),r.box(c,.59,u,.74,.07,.68,"#537b7e",0,n);for(let p=0;p<3;p++)r.box(c-.23+p*.23,.64,u,.21,.015,.47,"#527e92",0,n),r.box(c-.23+p*.23,.65,u,.012,.008,.47,"#c4d9d7",0,n);r.add("cyl",c+.32,.63,u-.29,.1,.91,.1,"#dbb568",0,n),r.add("cyl",c+.32,1.07,u-.29,.115,.05,.115,"#f0e4b8",0,n),r.box(c,.3,u+.322,.18,.2,.02,"#d1a65a",0,n,o)}}function Hv(r){r.traverse(t=>{t instanceof Cn&&(Array.isArray(t.material)?t.material.forEach(n=>n.dispose()):t.material.dispose(),t instanceof fa&&t.dispose())})}const Sd=r=>new Np({color:r,roughness:.95});function LR(r){const t=Ae.useRef(null),n=Ae.useRef(r);return n.current=r,Ae.useEffect(()=>{const a=t.current;let o;try{o=new uR({antialias:!0,powerPreference:"high-performance"})}catch{a.dataset.error="webgl";return}o.setPixelRatio(Math.min(devicePixelRatio,1.5)),o.shadowMap.enabled=!0,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.shadowMap.type=Xv,o.toneMapping=qv,o.toneMappingExposure=1.1,a.append(o.domElement),o.domElement.tabIndex=0,o.domElement.setAttribute("aria-label","3D-карта города. Стрелки и Enter для выбора клетки");const c=new L1;c.background=mu("#a1c9cb"),c.fog=new xu("#a1c9cb",.008);const u=new gi(40,1,.1,180),h=()=>a.clientWidth>850?new q(19.8,20.6,23.1):new q(24,25,28);u.position.copy(h());const m=new hR(u,o.domElement);m.target.set(0,0,0),m.enableDamping=!0,m.dampingFactor=.09,m.maxPolarAngle=Math.PI*.46,m.minPolarAngle=.25,m.minDistance=11,m.maxDistance=75,m.enablePan=!0,m.update();const p=new SE("#fcf5dc","#678f80",2);c.add(p);const g=new bE("#fff0d2",2.65);g.position.set(-13,24,12),g.castShadow=!0,g.shadow.mapSize.set(2048,2048),g.shadow.camera.left=-17,g.shadow.camera.right=17,g.shadow.camera.top=17,g.shadow.camera.bottom=-17,g.shadow.camera.near=.5,g.shadow.camera.far=65,g.shadow.normalBias=.035,g.shadow.bias=-15e-5,c.add(g);const _=new Cn(new gl(160,160),Sd("#77afbd"));_.rotation.x=-Math.PI/2,_.position.y=-.84,_.receiveShadow=!0,c.add(_);const v=new Cn(new ai(20.85,.66,20.85),Sd("#839477"));v.position.y=-.39,v.castShadow=!0,v.receiveShadow=!0,c.add(v);const y=new Cn(new ai(20.45,.12,20.45),Sd("#d5c398"));y.position.y=-.055,y.receiveShadow=!0,c.add(y);const E=new al({color:"#d1e6df",transparent:!0,opacity:.5}),A=new ai(1,.007,.024),S=new fa(A,E,54),x=new on;for(let mt=0;mt<54;mt++){const rt=Za(mt+200)*Math.PI*2,bt=15+Za(mt+600)*12;x.position.set(Math.cos(rt)*bt,-.827,Math.sin(rt)*bt),x.scale.set(.3+Za(mt+80)*1.5,1,1),x.updateMatrix(),S.setMatrixAt(mt,x.matrix)}S.computeBoundingSphere(),c.add(S);const P=new ha(new q(0,1,0),-.07),U=new AE,T=new q,I=new Vt,H=new Cn(new ai(.95,.023,.95),new al({color:"#fff0a0",transparent:!0,opacity:.65,depthTest:!1}));H.visible=!1,H.renderOrder=10,c.add(H);const F=new $_(new F1(new ai(.97,.025,.97)),new fx({color:"#fff3ae",depthTest:!1}));F.visible=!1,F.renderOrder=11,c.add(F);let z,R,C,O="",tt,ot=-2,dt=-1,ht=-2,B=0,k,Z=!0,St=[];const N=new ai(.17,.1,.29),Q=new Np({roughness:.5}),_t=new on;function wt(){o.shadowMap.needsUpdate=!0,Z=!0,z&&(c.remove(z),Hv(z));const mt=new CR,rt=n.current;for(let At=0;At<400;At++)UR(mt,rt.city.tiles[At],At,rt.city.tiles,rt.metrics.powered[At]);z=mt.finish(),c.add(z),k&&(c.remove(k),k.dispose()),St=[];const bt=rt.city.tiles;for(let At=0;At<bt.length;At++)if(bt[At]===1&&At%3===0){const Pt=Mu(At).filter(zt=>bt[zt]===1);Pt.length&&St.push({from:At,to:Pt[Math.floor(Za(At)*Pt.length)],phase:Za(At+77),speed:.16+Za(At+4)*.16})}St=St.slice(0,44),k=new fa(N,Q,St.length),St.forEach((At,Pt)=>k.setColorAt(Pt,mu(["#f0d083","#e6e0cf","#b96247","#74aab2","#ede7d3"][Pt%5]))),k.castShadow=!0,k.receiveShadow=!0,c.add(k),O="",tt=void 0}function Ht(){if(!R)return;c.remove(R);const mt=new Set,rt=new Set;R.traverse(bt=>{bt instanceof fa&&(mt.add(bt.geometry),rt.add(bt.material),bt.dispose())}),mt.forEach(bt=>bt.dispose()),rt.forEach(bt=>bt.dispose()),R=void 0}function at(){Ht(),R=new Nr;const mt=n.current;if(mt.mode!=="normal"){const rt=[[],[]];for(let bt=0;bt<400;bt++){const At=mt.city.tiles[bt];if(At<2)continue;const Pt=mt.mode==="power"?At===5||mt.metrics.powered[bt]:mt.metrics.road[bt];rt[Pt?0:1].push(bt)}rt.forEach((bt,At)=>{if(!bt.length)return;const Pt=new ai(.92,.032,.92),zt=new al({color:At===0?"#54d69c":"#df7957",opacity:At===0?.53:.62,transparent:!0,depthTest:!1}),Qt=new fa(Pt,zt,bt.length);bt.forEach((W,Ot)=>{const[It,Kt]=Ur(W);_t.position.set(It,.17,Kt),_t.rotation.set(0,0,0),_t.scale.set(1,1,1),_t.updateMatrix(),Qt.setMatrixAt(Ot,_t.matrix)}),Qt.renderOrder=8,Qt.computeBoundingSphere(),R.add(Qt)})}c.add(R)}function xt(mt){var Pt;const rt=o.domElement.getBoundingClientRect();if(I.set((mt.clientX-rt.left)/rt.width*2-1,-(mt.clientY-rt.top)/rt.height*2+1),U.setFromCamera(I,u),z)for(const zt of U.intersectObjects(z.children,!1)){if(zt.instanceId===void 0)continue;const Qt=zt.object.userData.items,W=(Pt=Qt==null?void 0:Qt[zt.instanceId])==null?void 0:Pt.tile;if(W!==void 0&&W>=0)return W}if(!U.ray.intersectPlane(P,T))return-1;const bt=Math.floor(T.x+10),At=Math.floor(T.z+10);return bt>=0&&bt<vi&&At>=0&&At<vi?At*vi+bt:-1}const Dt=new Set;let Xt=0,Zt=0,ie=!1,Te=210,re=0,V=-1;function Tt(mt){if(V!==mt){if(V=mt,H.visible=mt>=0,mt>=0){const[rt,bt]=Ur(mt);H.position.set(rt,.163,bt)}n.current.onHover(mt)}}const vt=mt=>{Dt.size===0?(ie=!1,Xt=mt.clientX,Zt=mt.clientY):ie=!0,Dt.add(mt.pointerId)},Nt=mt=>{Dt.size&&Math.hypot(mt.clientX-Xt,mt.clientY-Zt)>7&&(ie=!0),mt.pointerType!=="touch"&&!Dt.size&&performance.now()-re>60&&(re=performance.now(),Tt(xt(mt)))},gt=mt=>{if(Dt.has(mt.pointerId)&&Dt.size===1&&!ie&&mt.button===0){const rt=xt(mt);rt>=0&&(Te=rt,n.current.onPick(rt))}Dt.delete(mt.pointerId)},kt=mt=>{Dt.delete(mt.pointerId),ie=!0},Ut=()=>Tt(-1),Y=mt=>{const rt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(mt.key in rt){mt.preventDefault();const[bt,At]=_l(Te),[Pt,zt]=rt[mt.key];Te=Math.max(0,Math.min(19,At+zt))*20+Math.max(0,Math.min(19,bt+Pt)),Tt(Te)}else mt.key==="Enter"&&(mt.preventDefault(),n.current.onPick(Te))},Lt=o.domElement,$t=()=>{o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,Z=!0};Lt.addEventListener("webglcontextrestored",$t),Lt.addEventListener("pointerdown",vt),Lt.addEventListener("pointermove",Nt),Lt.addEventListener("pointerup",gt),Lt.addEventListener("pointercancel",kt),Lt.addEventListener("pointerleave",Ut),Lt.addEventListener("keydown",Y);const L=()=>{const mt=a.clientWidth,rt=a.clientHeight;mt&&rt&&(o.setSize(mt,rt,!1),u.aspect=mt/rt,u.fov=Math.max(40,Math.min(77,42/Math.max(.5,u.aspect))),u.updateProjectionMatrix())},b=new ResizeObserver(L);b.observe(a),L();let et=0,ft=0,Mt=performance.now(),pt=Mt,qt=0;const Gt=matchMedia("(prefers-reduced-motion: reduce)").matches,te=mt=>{const rt=n.current,bt=Math.min(.1,(mt-pt)/1e3);if(pt=mt,rt.city.tiles!==C&&(C=rt.city.tiles,wt()),rt.mode!==O&&(at(),O=rt.mode),rt.night!==tt){const At=rt.night;c.background=mu(At?"#193746":"#a1c9cb"),c.fog=new xu(At?"#193746":"#a1c9cb",.008),p.intensity=At?.78:2,g.intensity=At?.7:2.65,g.color.set(At?"#93b6e9":"#fff0d2"),_.material.color.set(At?"#30576c":"#77afbd"),z==null||z.traverse(Pt=>{Pt instanceof fa&&Pt.userData.light&&(Pt.material.emissiveIntensity=At?3.2:0)}),tt=At}if(rt.cameraAction.id!==dt){dt=rt.cameraAction.id;const At=rt.cameraAction.action;if(At==="reset")u.position.copy(h()),m.target.set(0,0,0);else if(At==="rotate"){const Pt=u.position.clone().sub(m.target);Pt.applyAxisAngle(new q(0,1,0),Math.PI/4),u.position.copy(m.target).add(Pt)}else{const Pt=u.position.clone().sub(m.target).multiplyScalar(At==="in"?.8:1.22);Pt.clampLength(11,75),u.position.copy(m.target).add(Pt)}}if(rt.selected!==ht){if(F.visible=rt.selected>=0,rt.selected>=0){const[At,Pt]=Ur(rt.selected);F.position.set(At,.177,Pt)}ht=rt.selected}if(rt.built!==ot&&(o.shadowMap.needsUpdate=!0,z&&ot>=0&&z.traverse(At=>{if(!(At instanceof fa))return;const Pt=At.userData.items;let zt=!1;for(let Qt=0;Qt<Pt.length;Qt++)Pt[Qt].tile===ot&&(At.setMatrixAt(Qt,Pt[Qt].m),zt=!0);zt&&(At.instanceMatrix.needsUpdate=!0)}),ot=rt.built,B=mt),z&&rt.built>=0&&!Gt&&mt-B<440){o.shadowMap.needsUpdate=!0;const At=Math.min(1,(mt-B)/340),Pt=1-Math.pow(1-At,3);z.traverse(zt=>{if(!(zt instanceof fa))return;let Qt=!1;const W=zt.userData.items;for(let Ot=0;Ot<W.length;Ot++)if(W[Ot].tile===rt.built){const It=W[Ot].m.clone();It.elements[13]*=.25+.75*Pt,It.elements[5]*=.25+.75*Pt,zt.setMatrixAt(Ot,It),Qt=!0}Qt&&(zt.instanceMatrix.needsUpdate=!0)})}if(!rt.paused&&!Gt&&(qt+=bt),k&&(Z||!rt.paused&&!Gt)){Z=!1,o.shadowMap.needsUpdate=!0;for(let At=0;At<St.length;At++){const Pt=St[At],zt=(Pt.phase+qt*Pt.speed)%1,[Qt,W]=Ur(Pt.from),[Ot,It]=Ur(Pt.to);_t.position.set(Qt+(Ot-Qt)*zt+(It-W)*.16,.2,W+(It-W)*zt-(Ot-Qt)*.16),_t.rotation.y=Math.atan2(Ot-Qt,It-W),_t.updateMatrix(),k.setMatrixAt(At,_t.matrix)}k.instanceMatrix.needsUpdate=!0}m.update(),o.render(c,u),ft++,mt-Mt>1e3&&(a.dataset.fps=String(Math.round(ft*1e3/(mt-Mt))),a.dataset.drawcalls=String(o.info.render.calls),ft=0,Mt=mt),et=requestAnimationFrame(te)};return et=requestAnimationFrame(te),()=>{cancelAnimationFrame(et),Lt.removeEventListener("webglcontextrestored",$t),b.disconnect(),m.dispose(),Ht(),z&&(c.remove(z),Hv(z)),k&&(c.remove(k),k.dispose()),c.remove(S),S.dispose(),A.dispose(),E.dispose(),N.dispose(),Q.dispose(),c.traverse(mt=>{(mt instanceof Cn||mt instanceof $_)&&(mt.geometry.dispose(),Array.isArray(mt.material)?mt.material.forEach(rt=>rt.dispose()):mt.material.dispose())}),g.shadow.dispose(),Object.values(zp).forEach(mt=>mt.dispose()),o.dispose(),o.domElement.remove()}},[]),X.jsx("div",{className:"scene","data-testid":"scene",ref:t})}const Ya=r=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(r),NR=[Md,fM,iM,ou,eM,Vv,lu],OR=[1,2,3,4,5,6],PR=[0,1,2,4];function zR({city:r,kind:t,happiness:n}){const a=t==="budget"?r.budget:t==="pop"?r.pop:n,o=r.history.filter(_=>_.hour<r.hour).map(_=>_[t]),c=o.length?[...o,a]:[a,a],u=Math.min(...c),h=Math.max(...c),m=Math.max(1,h-u),p=c.map((_,v)=>[v/(c.length-1)*238,59-(_-u)/m*45]),g=p.map(([_,v],y)=>(y?"L":"M")+_.toFixed(1)+" "+v.toFixed(1)).join(" ");return X.jsxs("svg",{className:"chart",viewBox:"0 0 238 72",role:"img","aria-label":"График: "+(t==="budget"?"бюджет":t==="pop"?"население":"удовлетворённость"),children:[X.jsx("defs",{children:X.jsxs("linearGradient",{id:"chart-fill",x1:"0",x2:"0",y1:"0",y2:"1",children:[X.jsx("stop",{offset:"0",stopColor:"#55968c",stopOpacity:".3"}),X.jsx("stop",{offset:"1",stopColor:"#55968c",stopOpacity:"0"})]})}),[14,37,60].map(_=>X.jsx("line",{x1:"0",x2:"238",y1:_,y2:_,stroke:"#dce4db",strokeDasharray:"3 4"},_)),X.jsx("path",{d:g+" L238 70 L0 70 Z",fill:"url(#chart-fill)"}),X.jsx("path",{d:g,fill:"none",stroke:"#397e73",strokeWidth:"2.3",strokeLinejoin:"round",strokeLinecap:"round"}),X.jsx("circle",{cx:p.at(-1)[0],cy:p.at(-1)[1],r:"3.5",fill:"#397e73"})]})}function IR(){const r=Ae.useMemo(Bv,[]),[t,n]=Ae.useState(r.city),[a,o]=Ae.useState("inspect"),[c,u]=Ae.useState([]),[h,m]=Ae.useState(0),[p,g]=Ae.useState(null),[_,v]=Ae.useState("normal"),[y,E]=Ae.useState(-1),[A,S]=Ae.useState(-1),[x,P]=Ae.useState(-1),[U,T]=Ae.useState(null),[I,H]=Ae.useState(r.error??""),[F,z]=Ae.useState(!!r.error),[R,C]=Ae.useState("pop"),[O,tt]=Ae.useState(null),[ot,dt]=Ae.useState("10,10"),[ht,B]=Ae.useState({id:0,action:"reset"}),k=Ae.useMemo(()=>Lx(t),[t]),Z=p??(t.hour%24<6||t.hour%24>=19),[St,N]=Ae.useState(null),Q=(Y,Lt=!1)=>{H(Y),z(Lt)};Ae.useEffect(()=>{N(null)},[U]),Ae.useEffect(()=>{t.hour>=1e9&&m(0)},[t.hour]),Ae.useEffect(()=>{if(!h)return;const Y=setInterval(()=>n(Lt=>RR(Lt)),1900/h);return()=>clearInterval(Y)},[h]),Ae.useEffect(()=>{if(!I)return;const Y=setTimeout(()=>H(""),4e3);return()=>clearTimeout(Y)},[I]),Ae.useEffect(()=>{if(x<0)return;const Y=setTimeout(()=>P(-1),450);return()=>clearTimeout(Y)},[x]),Ae.useEffect(()=>{const Y=()=>{if(!location.hash.startsWith("#city="))return;const $t=Bv();n($t.city),u([]),E(-1),m(0),g(null),T(null),o("inspect"),H($t.error??"Открыта независимая копия города"),z(!!$t.error)},Lt=$t=>{$t.key==="Escape"&&!document.querySelector("dialog[open]")&&(T(null),o("inspect"),tt(null))};return addEventListener("hashchange",Y),addEventListener("keydown",Lt),()=>{removeEventListener("hashchange",Y),removeEventListener("keydown",Lt)}},[]);const _t=Y=>{o(Y),tt(null)},wt=Y=>{n(Y),u([]),E(-1),P(-1),m(0),g(null),T(null),o("inspect"),history.replaceState(null,"",location.pathname+location.search),Q("Новый город открыт")},Ht=Y=>{if(E(Y),a==="inspect")return!0;const Lt=TR(t,Y,a);return Lt.error?(U?N({text:Lt.error,error:!0}):Q(Lt.error,!0),!1):(n(Lt.city),u($t=>[...$t.slice(-19),Lt.undo]),P(a===0?-1:Y),Q(a===0?"Участок освобождён":ja[a].name+" — построено"),!0)},at=()=>{try{localStorage.setItem(Iv,Nx(t)),Q("Город сохранён на этом устройстве")}catch{Q("Не удалось сохранить город",!0)}},xt=()=>{try{const Y=localStorage.getItem(Iv);if(!Y){Q("Нет сохранённого города",!0);return}wt(Ox(Y)),Q("Сохранение загружено")}catch{Q("Сохранение повреждено",!0)}},Dt=()=>{const Y=c.at(-1);Y&&(n(Lt=>AR(Lt,Y)),u(Lt=>Lt.slice(0,-1)),P(-1),Q("Строительное действие отменено"))},Xt=U==="share"?wR(t,location.href):"",Zt=Ae.useRef(null),ie=Ae.useRef(null);Ae.useEffect(()=>{const Y=ie.current;if(!U||!Y)return;const Lt=document.activeElement;return Y.open||Y.showModal(),()=>{Y.open&&Y.close(),Lt==null||Lt.focus()}},[U]);const Te=async()=>{var Lt;let Y=!1;try{await navigator.clipboard.writeText(Xt),Y=!0}catch{try{(Lt=Zt.current)==null||Lt.select(),Y=document.execCommand("copy")}catch{}}N({text:Y?"Ссылка скопирована":"Выделите и скопируйте ссылку вручную",error:!Y})},re=Y=>B(Lt=>({id:Lt.id+1,action:Y})),V=y>=0?t.tiles[y]:0,Tt=String(t.hour%24).padStart(2,"0")+":00",vt=k.income-k.expense,Nt=[k.unroad?{title:"Нет дороги",body:k.unroad+" объектов без подключения",bad:!0}:null,k.unpower?{title:"Дефицит энергии",body:k.unpower+" объектов без питания",bad:!0}:null,vt<0?{title:"Отрицательный баланс",body:"Доходы ниже расходов",bad:!0}:null].filter(Boolean),gt=!Nt.length,kt=[{icon:_M,label:"Казна",value:Ya(t.budget)+" ₽",sub:(vt>=0?"+":"")+Ya(vt)+" / час",color:vt>=0?"green":"red"},{icon:gM,label:"Население",value:Ya(t.pop),sub:"из "+Ya(k.capacity)+" мест",color:"green"},{icon:ou,label:"Рабочие места",value:Ya(k.jobs),sub:"активные предприятия",color:"none"},{icon:lu,label:"Энергия",value:k.served+" / "+k.energy,sub:"кВт · спрос "+k.demand,color:k.unpower?"red":"green"},{icon:Vv,label:"Счастье",value:k.happiness+"%",sub:"экология "+k.ecology+"%",color:"green"}],Ut=(Y,Lt,$t,L=!1)=>X.jsx("button",{className:"icon-button","aria-label":Lt,title:Lt,onClick:$t,disabled:L,children:X.jsx(Y,{size:17})});return X.jsxs("div",{className:"app"+(Z?" night":""),children:[X.jsxs("header",{className:"header",children:[X.jsxs("div",{className:"brand",children:[X.jsx("div",{className:"brand-icon",children:X.jsx(Md,{size:23,strokeWidth:2.5})}),X.jsxs("div",{children:[X.jsxs("b",{children:["АТЛАС",X.jsx("span",{children:"."})]}),X.jsx("small",{children:"MINI CITY SIMULATOR / 03"})]})]}),X.jsxs("div",{className:"header-center",children:[X.jsx("span",{className:"live-dot"}),X.jsx("span",{children:"Солнечная гавань"}),X.jsx("span",{className:"header-divider"}),X.jsxs("span",{children:["День ",Math.floor(t.hour/24)+1," · ",Tt]})]}),X.jsxs("div",{className:"header-actions",children:[Ut(Ih,"Новый город",()=>T("new")),Ut(hM,"Сохранить",at),Ut(nM,"Загрузить",xt),X.jsxs("button",{className:"share-button",onClick:()=>T("share"),"aria-label":"Поделиться",children:[X.jsx(S_,{size:16}),X.jsx("span",{children:"Поделиться"})]})]})]}),X.jsx("section",{className:"metrics","aria-label":"Показатели города",children:kt.map(({icon:Y,label:Lt,value:$t,sub:L,color:b})=>X.jsxs("div",{className:"metric","data-testid":"metric-"+Lt,children:[X.jsx("span",{className:"metric-icon",children:X.jsx(Y,{size:20})}),X.jsxs("div",{className:"metric-content",children:[X.jsx("span",{children:Lt}),X.jsx("strong",{children:$t}),X.jsx("small",{className:b,children:L})]})]},Lt))}),X.jsxs("main",{className:"workspace",children:[X.jsx(LR,{city:t,metrics:k,night:Z,mode:_,selected:y,built:x,paused:!h,onPick:Y=>{U||Ht(Y)},onHover:S,cameraAction:ht}),X.jsxs("div",{className:"map-title",children:[X.jsxs("span",{children:[X.jsx("span",{className:"map-dot"}),"ОБЛАСТЬ 01 / 20 × 20"]}),X.jsxs("h1",{children:["Солнечная",X.jsx("br",{}),"гавань",X.jsx("span",{children:"."})]}),X.jsx("small",{children:"Город начинается с одной улицы."})]}),X.jsxs("aside",{className:"panel build-panel"+(O==="build"?" mobile-open":""),"aria-label":"Строительство",children:[X.jsxs("div",{className:"panel-heading",children:[X.jsxs("div",{children:[X.jsx("span",{className:"section-number",children:"01 / КАТАЛОГ"}),X.jsx("h2",{children:"Строительство"})]}),X.jsx("button",{className:"close-mobile","aria-label":"Закрыть строительство",onClick:()=>tt(null),children:X.jsx(qo,{size:18})})]}),X.jsxs("button",{className:"inspect"+(a==="inspect"?" active":""),onClick:()=>_t("inspect"),"aria-label":"Осмотр территории",children:[X.jsx(oM,{size:16})," Осмотр территории ",X.jsx("span",{children:"ESC"})]}),X.jsx("div",{className:"tools",children:OR.map(Y=>{const Lt=NR[Y];return X.jsxs("button",{className:"tool"+(a===Y?" active":""),"data-testid":"tool-"+["empty","road","home","shop","factory","park","power"][Y],onClick:()=>_t(Y),"aria-pressed":a===Y,style:{"--tool-color":ja[Y].color},children:[X.jsx("span",{className:"tool-icon",children:X.jsx(Lt,{size:21,strokeWidth:1.8})}),X.jsxs("span",{className:"tool-text",children:[X.jsx("b",{children:ja[Y].short}),X.jsxs("small",{children:[Ya(ja[Y].cost)," ₽"]})]}),a===Y?X.jsx(Ph,{size:15,className:"tool-check"}):null]},Y)})}),X.jsxs("div",{className:"build-footer",children:[X.jsxs("button",{onClick:Dt,disabled:!c.length,"aria-label":"Отмена",children:[X.jsx(mM,{size:16})," Отмена"]}),X.jsxs("button",{className:a===0?"demolish active":"demolish",onClick:()=>_t(0),"aria-label":"Снос",children:[X.jsx(pM,{size:16})," Снос"]})]}),X.jsxs("div",{className:"build-hint",children:[X.jsx("span",{className:"hint-mark"}),a==="inspect"?"Выберите объект, чтобы узнать его состояние.":a===0?"Коснитесь здания, чтобы снести его за 40 ₽.":"Выберите свободную клетку на карте."]})]}),X.jsxs("aside",{className:"panel stats-panel"+(O==="stats"?" mobile-open":""),"aria-label":"Статистика",children:[X.jsxs("div",{className:"panel-heading",children:[X.jsxs("div",{children:[X.jsx("span",{className:"section-number",children:"02 / МОНИТОРИНГ"}),X.jsx("h2",{children:"Город в цифрах"})]}),X.jsx("button",{className:"close-mobile","aria-label":"Закрыть статистику",onClick:()=>tt(null),children:X.jsx(qo,{size:18})})]}),X.jsxs("div",{className:"status "+(gt?"ok":"warn"),children:[X.jsx("span",{className:"status-circle",children:gt?X.jsx(Ph,{size:15}):X.jsx(lu,{size:15})}),X.jsxs("div",{children:[X.jsx("strong",{children:gt?"Город процветает":"Нужно внимание"}),X.jsx("small",{children:gt?"Инфраструктура в норме":Nt.length+" предупреждения"})]})]}),X.jsx("div",{className:"stat-bars",children:[{name:"Удовлетворённость",v:k.happiness,c:"#55968c"},{name:"Экология",v:k.ecology,c:"#85aa6e"},{name:"Электроснабжение",v:k.demand?Math.round(k.served/k.demand*100):100,c:"#d3a55d"}].map(Y=>X.jsxs("div",{className:"bar-item",children:[X.jsxs("div",{children:[X.jsx("span",{children:Y.name}),X.jsxs("b",{children:[Y.v,"%"]})]}),X.jsx("div",{className:"bar",children:X.jsx("i",{style:{width:Y.v+"%",background:Y.c}})})]},Y.name))}),X.jsxs("div",{className:"stat-chart",children:[X.jsxs("div",{className:"small-head",children:[X.jsx("b",{children:"Динамика города"}),X.jsx(y_,{size:14})]}),X.jsx("div",{className:"graph-tabs",children:[{v:"pop",l:"Жители"},{v:"budget",l:"Бюджет"},{v:"happy",l:"Счастье"}].map(Y=>X.jsx("button",{className:R===Y.v?"active":"",onClick:()=>C(Y.v),children:Y.l},Y.v))}),X.jsx(zR,{city:t,kind:R,happiness:k.happiness}),X.jsxs("div",{className:"chart-labels",children:[X.jsx("span",{children:"Прошлое"}),X.jsx("span",{children:"Сейчас"})]})]}),X.jsxs("div",{className:"tax",children:[X.jsxs("div",{className:"small-head",children:[X.jsx("label",{htmlFor:"tax",children:"Налоговая ставка"}),X.jsxs("strong",{children:[t.tax,"%"]})]}),X.jsx("input",{id:"tax",type:"range",min:"1",max:"20",step:"1",value:t.tax,onChange:Y=>n(Lt=>({...Lt,tax:Number(Y.target.value)}))}),X.jsxs("div",{className:"chart-labels",children:[X.jsx("span",{children:"1%"}),X.jsx("span",{children:"20%"})]}),X.jsxs("div",{className:"cashflow",children:[X.jsx("span",{children:"Доходы"}),X.jsxs("b",{className:"green",children:["+",Ya(k.income)]}),X.jsx("span",{children:"Расходы"}),X.jsxs("b",{className:"red",children:["−",Ya(k.expense)]})]})]}),X.jsxs("div",{className:"notifications",children:[X.jsxs("div",{className:"small-head",children:[X.jsx("b",{children:"Уведомления"}),X.jsx("span",{className:"notification-count",children:Nt.length})]}),gt?X.jsx("p",{className:"no-alert",children:"Все системы функционируют."}):Nt.map(Y=>X.jsxs("div",{className:"warning",children:[X.jsx("span",{}),X.jsxs("div",{children:[X.jsx("b",{children:Y.title}),X.jsx("small",{children:Y.body})]})]},Y.title))]})]}),X.jsxs("div",{className:"map-tools","aria-label":"Камера",children:[Ut(Ih,"Приблизить",()=>re("in")),Ut(sM,"Отдалить",()=>re("out")),Ut(uM,"Повернуть карту",()=>re("rotate")),Ut(aM,"Сброс камеры",()=>re("reset"))]}),X.jsxs("div",{className:"map-layers",children:[X.jsx("span",{children:"СЛОЙ"}),[{v:"normal",l:"Карта"},{v:"power",l:"Энергия"},{v:"road",l:"Дороги"}].map(Y=>X.jsx("button",{className:_===Y.v?"active":"",onClick:()=>v(Y.v),children:Y.l},Y.v))]}),X.jsxs("div",{className:"coordinates",children:[X.jsx("span",{className:"crosshair",children:"⌖"})," ",A>=0?_l(A).map(Y=>String(Y+1).padStart(2,"0")).join(" / "):"— / —",X.jsx("span",{children:"·"}),"400 участков"]}),y>=0&&X.jsxs("div",{className:"inspect-card",children:[X.jsx("span",{className:"inspect-color",style:{background:ja[V].color}}),X.jsxs("div",{children:[X.jsx("strong",{children:ja[V].name}),X.jsx("small",{children:V===0?"Свободный участок":V===1?"Дорожная сеть":(k.road[y]?"Дорога ✓":"Нет дороги")+" · "+(V===5?"Парк":k.powered[y]?"Энергия ✓":"Нет энергии")})]}),X.jsx("button",{className:"close-inline","aria-label":"Закрыть осмотр",onClick:()=>E(-1),children:X.jsx(qo,{size:15})})]}),I&&X.jsxs("div",{className:"toast "+(F?"error":""),role:"status",children:[F?X.jsx(lu,{size:16}):X.jsx(Ph,{size:16}),X.jsx("span",{children:I}),X.jsx("button",{onClick:()=>H(""),"aria-label":"Закрыть уведомление",children:X.jsx(qo,{size:14})})]})]}),X.jsxs("footer",{className:"footer",children:[X.jsxs("div",{className:"footer-left",children:[X.jsxs("button",{onClick:()=>tt(O==="build"?null:"build"),"aria-label":"Строить",className:"mobile-button",children:[X.jsx(ou,{size:17})," ",a==="inspect"?"Строить":a===0?"Снос":ja[a].short]}),X.jsxs("button",{onClick:()=>tt(O==="stats"?null:"stats"),className:"mobile-button",children:[X.jsx(y_,{size:17})," Отчёт"]}),X.jsxs("button",{className:"desktop-help","aria-label":"Справка",onClick:()=>T("help"),children:[X.jsx(zh,{size:17})," Управление"]})]}),X.jsxs("div",{className:"clock",children:[X.jsx("div",{className:"time-controls",children:PR.map(Y=>X.jsx("button",{onClick:()=>m(Y),disabled:Y>0&&t.hour>=1e9,"aria-label":Y===0?"Пауза":"Скорость "+Y+"x",className:h===Y?"active":"",children:Y===0?X.jsx(lM,{size:15}):Y===1?X.jsx(cM,{size:15}):Y+"×"},Y))}),X.jsx("span",{className:"clock-state",children:h?"Время ×"+h:"Пауза"})]}),X.jsxs("div",{className:"footer-right",children:[X.jsxs("button",{className:"sun-toggle",onClick:()=>g(!Z),"aria-label":Z?"Дневной режим":"Ночной режим",children:[Z?X.jsx(rM,{size:17}):X.jsx(dM,{size:17}),X.jsx("span",{children:Z?"Ночь":"День"})]}),X.jsx("button",{className:"mobile-help","aria-label":"Справка",onClick:()=>T("help"),children:X.jsx(zh,{size:18})}),X.jsx("span",{className:"version",children:"АТЛАС / 1.0"})]})]}),U&&X.jsxs("dialog",{ref:ie,className:"modal native-dialog","aria-modal":"true","aria-label":U==="share"?"Поделиться городом":U==="new"?"Новый город":"Справка",onCancel:Y=>{Y.preventDefault(),T(null)},onKeyDown:Y=>{if(Y.key!=="Tab")return;const Lt=Array.from(Y.currentTarget.querySelectorAll('button:not(:disabled),input:not(:disabled),a[href],[tabindex="0"]'));if(!Lt.length)return;const $t=Lt[0],L=Lt[Lt.length-1],b=document.activeElement;Y.shiftKey&&(b===$t||!Lt.includes(b))?(Y.preventDefault(),L.focus()):!Y.shiftKey&&(b===L||!Lt.includes(b))&&(Y.preventDefault(),$t.focus())},onClick:Y=>{if(Y.target===Y.currentTarget){const Lt=Y.currentTarget.getBoundingClientRect();(Y.clientX<Lt.left||Y.clientX>Lt.right||Y.clientY<Lt.top||Y.clientY>Lt.bottom)&&T(null)}},children:[X.jsx("button",{className:"modal-close",onClick:()=>T(null),"aria-label":"Закрыть",children:X.jsx(qo,{size:19})}),U==="share"?X.jsxs(X.Fragment,{children:[X.jsx("div",{className:"modal-symbol",children:X.jsx(S_,{})}),X.jsx("h2",{children:"Поделитесь городом"}),X.jsx("p",{children:"Друг получит независимую копию карты, бюджета и истории. Изменения не затронут ваш город."}),X.jsx("label",{htmlFor:"share-url",children:"Ссылка на копию"}),X.jsxs("div",{className:"copy-line",children:[X.jsx("input",{ref:Zt,id:"share-url",value:Xt,readOnly:!0}),X.jsxs("button",{onClick:Te,children:[X.jsx(tM,{size:16})," Копировать"]})]})]}):U==="new"?X.jsxs(X.Fragment,{children:[X.jsx("div",{className:"modal-symbol",children:X.jsx(Md,{})}),X.jsx("h2",{children:"Начать заново"}),X.jsx("p",{children:"Текущий город будет заменён. Сохраните его заранее, если хотите вернуться."}),X.jsxs("button",{className:"modal-option",onClick:()=>wt(Ux()),children:[X.jsx(Ih,{}),X.jsxs("span",{children:[X.jsx("b",{children:"Чистый участок"}),X.jsx("small",{children:"400 свободных клеток · 48 000 ₽"})]})]}),X.jsxs("button",{className:"modal-option",onClick:()=>wt(pp()),children:[X.jsx(ou,{}),X.jsxs("span",{children:[X.jsx("b",{children:"Демонстрационный город"}),X.jsx("small",{children:"Готовые кварталы, дороги и энергия"})]})]})]}):X.jsxs(X.Fragment,{children:[X.jsx("div",{className:"modal-symbol",children:X.jsx(zh,{})}),X.jsx("h2",{children:"Управление"}),X.jsx("p",{children:"Перетаскивайте карту для вращения, колесо — масштаб, правую кнопку — перемещение. На телефоне вращайте одним пальцем, двумя — масштаб и перемещение. Нажмите на клетку для строительства."}),X.jsx("label",{htmlFor:"coords",children:"Координаты клетки (1–20)"}),X.jsxs("div",{className:"copy-line",children:[X.jsx("input",{id:"coords",value:ot,onChange:Y=>{dt(Y.target.value),N(null)}}),X.jsx("button",{onClick:()=>{const Y=ot.match(/^\s*(\d+)\s*[,; ]\s*(\d+)\s*$/);if(!Y||+Y[1]<1||+Y[1]>20||+Y[2]<1||+Y[2]>20){N({text:"Координаты должны быть от 1 до 20",error:!0});return}Ht(ua(+Y[1]-1,+Y[2]-1))&&T(null)},children:"Выбрать"})]}),X.jsx("p",{className:"keyboard-note",children:"Клавиатура: фокус на карте, стрелки и Enter. Esc — режим осмотра."})]}),St&&X.jsx("p",{className:"dialog-status"+(St.error?" error":""),role:St.error?"alert":"status",children:St.text})]})]})}KS.createRoot(document.getElementById("root")).render(X.jsx(IR,{}));
