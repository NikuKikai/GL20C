var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function ee(){}var w={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var E=/\/+/g;function D(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function O(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ee,ee):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function k(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,k(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+D(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(E,`$&/`)+`/`),k(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(E,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+D(a,u),c+=k(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+D(a,u++),c+=k(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return k(O(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function A(e,t,n){if(e==null)return e;var r=[],i=0;return k(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var j=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function M(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ee,j)}catch(e){j(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function oe(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else M(oe.bind(null,e))}var se={map:A,forEach:function(e,t,n){A(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return A(e,function(){t++}),t},toArray:function(e){return A(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=se,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=oe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!te.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)te.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=M,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&E(x,t.startTime-e)}}}var S=!1,C=-1,ee=5,w=-1;function te(){return g?!0:!(e.unstable_now()-w<ee)}function T(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&E(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=T,ne=function(){ie.postMessage(null)}}else ne=function(){_(T,0)};function E(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ee=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,E(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function ee(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function te(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),re=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),E=Symbol.for(`react.fragment`),D=Symbol.for(`react.strict_mode`),O=Symbol.for(`react.profiler`),k=Symbol.for(`react.consumer`),A=Symbol.for(`react.context`),ae=Symbol.for(`react.forward_ref`),j=Symbol.for(`react.suspense`),M=Symbol.for(`react.suspense_list`),oe=Symbol.for(`react.memo`),se=Symbol.for(`react.lazy`),ce=Symbol.for(`react.activity`),le=Symbol.for(`react.legacy_hidden`),ue=Symbol.for(`react.memo_cache_sentinel`),de=Symbol.for(`react.view_transition`),fe=Symbol.for(`react.recoverable`),pe=Symbol.iterator;function me(e){return typeof e!=`object`||!e?null:(e=pe&&e[pe]||e[`@@iterator`],typeof e==`function`?e:null)}var he=Symbol.for(`react.client.reference`);function ge(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===he?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case E:return`Fragment`;case O:return`Profiler`;case D:return`StrictMode`;case j:return`Suspense`;case M:return`SuspenseList`;case ce:return`Activity`;case de:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case A:return e.displayName||`Context`;case k:return(e._context.displayName||`Context`)+`.Consumer`;case ae:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case oe:return t=e.displayName||null,t===null?ge(e.type)||`Memo`:t;case se:t=e._payload,e=e._init;try{return ge(e(t))}catch{}}return null}var _e=Array.isArray,N=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve={pending:!1,data:null,method:null,action:null},ye=[],be=-1;function xe(e){return{current:e}}function Se(e){0>be||(e.current=ye[be],ye[be]=null,be--)}function F(e,t){be++,ye[be]=e.current,e.current=t}var Ce=xe(null),we=xe(null),Te=xe(null),Ee=xe(null);function De(e,t){switch(F(Te,t),F(we,e),F(Ce,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Se(Ce),F(Ce,e)}function Oe(){Se(Ce),Se(we),Se(Te)}function ke(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,F(Ee,e)),t=Ce.current;var n=dp(t,e.type);t!==n&&(F(we,e),F(Ce,n))}function Ae(e){we.current===e&&(Se(Ce),Se(we)),Ee.current===e&&(Se(Ee),sh._currentValue=ve)}var je,Me;function Ne(e){if(je===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);je=t&&t[1]||``,Me=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+je+e+Me}var Pe=!1;function Fe(e,t){if(!e||Pe)return``;Pe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Pe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ne(n):``}function Ie(e,t){switch(e.tag){case 26:case 27:case 5:return Ne(e.type);case 16:return Ne(`Lazy`);case 13:return e.child!==t&&t!==null?Ne(`Suspense Fallback`):Ne(`Suspense`);case 19:return Ne(`SuspenseList`);case 0:case 15:return Fe(e.type,!1);case 11:return Fe(e.type.render,!1);case 1:return Fe(e.type,!0);case 31:return Ne(`Activity`);case 30:return Ne(`ViewTransition`);default:return``}}function Le(e){try{var t=``,n=null;do t+=Ie(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var I=Object.prototype.hasOwnProperty,Re=t.unstable_scheduleCallback,ze=t.unstable_cancelCallback,Be=t.unstable_shouldYield,Ve=t.unstable_requestPaint,He=t.unstable_now,Ue=t.unstable_getCurrentPriorityLevel,We=t.unstable_ImmediatePriority,Ge=t.unstable_UserBlockingPriority,Ke=t.unstable_NormalPriority,qe=t.unstable_LowPriority,Je=t.unstable_IdlePriority,Ye=t.log,Xe=t.unstable_setDisableYieldValue,Ze=null,Qe=null;function $e(e){if(typeof Ye==`function`&&Xe(e),Qe&&typeof Qe.setStrictMode==`function`)try{Qe.setStrictMode(Ze,e)}catch{}}var et=Math.clz32?Math.clz32:rt,tt=Math.log,nt=Math.LN2;function rt(e){return e>>>=0,e===0?32:31-(tt(e)/nt|0)|0}var it=256,at=262144,ot=4194304;function st(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ct(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=st(n))):i=st(o):i=st(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=st(n))):i=st(o)):i=st(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function lt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ut(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-et(n),i=1<<r;t|=e[r],n&=~i}return t}function dt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ft(){var e=ot;return ot<<=1,!(ot&62914560)&&(ot=4194304),e}function pt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function mt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ht(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-et(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&gt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function gt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-et(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function _t(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-et(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function vt(e,t){var n=t&-t;return n=n&42?1:yt(n),(n&(e.suspendedLanes|t))===0?n:0}function yt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function bt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function xt(){var e=P.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function St(e,t){var n=P.p;try{return P.p=e,t()}finally{P.p=n}}var Ct=Math.random().toString(36).slice(2),wt=`__reactFiber$`+Ct,Tt=`__reactProps$`+Ct,Et=`__reactContainer$`+Ct,Dt=`__reactEvents$`+Ct,Ot=`__reactListeners$`+Ct,kt=`__reactHandles$`+Ct,At=`__reactResources$`+Ct,jt=`__reactMarker$`+Ct,Mt=`__reactLoad$`+Ct;function Nt(e){delete e[wt],delete e[Tt],delete e[Ot],delete e[kt]}function Pt(e){var t;if(t=e[wt])return t;for(var n=e.parentNode;n;){if(t=n[Et]||n[wt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[wt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ft(e){if(e=e[wt]||e[Et]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function It(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Lt(e){var t=e[At];return t||=e[At]={hoistableStyles:new Map,hoistableScripts:new Map}}function Rt(e){e[jt]=!0}function zt(e){e[Mt]=void 0}var Bt=new Set,Vt={};function Ht(e,t){Ut(e,t),Ut(e+`Capture`,t)}function Ut(e,t){for(Vt[e]=t,e=0;e<t.length;e++)Bt.add(t[e])}var Wt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Gt={},Kt={};function qt(e){return I.call(Kt,e)?!0:I.call(Gt,e)?!1:Wt.test(e)?Kt[e]=!0:(Gt[e]=!0,!1)}var L=!1;function R(){var e=L;return L=!1,e}function Jt(e,t,n){if(qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Yt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Xt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function $t(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function en(e){if(!e._valueTracker){var t=Qt(e)?`checked`:`value`;e._valueTracker=$t(e,t,``+e[t])}}function tn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var nn=/[\n"\\]/g;function rn(e){return e.replace(nn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function an(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Zt(t)):e.value!==``+Zt(t)&&(e.value=``+Zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):sn(e,Zt(n)):o===`number`&&e.value==t?sn(e,Zt(e.value)):sn(e,Zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Zt(s):e.removeAttribute(`name`)}function on(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){en(e);return}n=n==null?``:``+Zt(n),t=t==null?n:``+Zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),en(e)}function sn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function cn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ln(e,t,n){t!=null&&(t=``+Zt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Zt(n)}function un(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(_e(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),en(e)}function dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var fn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function pn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||fn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function mn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,L=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(pn(e,a,r),L=!0)}else for(var o in t)t.hasOwnProperty(o)&&pn(e,o,t[o])}function hn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var gn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),_n=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vn(e){return _n.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function yn(){}var bn=null;function xn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sn=null,Cn=null;function wn(e){var t=Ft(e);if(t&&(e=t.stateNode)){var n=e[Tt]||null;switch(e=t.stateNode,t.type){case`input`:if(an(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+rn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Tt]||null;if(!a)throw Error(i(90));an(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&tn(r)}break;case`textarea`:ln(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&cn(e,!!n.multiple,t,!1)}}}var Tn=!1;function En(e,t,n){if(Tn)return e(t,n);Tn=!0;try{return e(t)}finally{if(Tn=!1,(Sn!==null||Cn!==null)&&(zd(),Sn&&(t=Sn,e=Cn,Cn=Sn=null,wn(t),e)))for(t=0;t<e.length;t++)wn(e[t])}}function Dn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Tt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var On=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,kn=!1;if(On)try{var An={};Object.defineProperty(An,"passive",{get:function(){kn=!0}}),window.addEventListener(`test`,An,An),window.removeEventListener(`test`,An,An)}catch{kn=!1}var jn=null,Mn=null,Nn=null;function Pn(){if(Nn)return Nn;var e,t=Mn,n=t.length,r,i=`value`in jn?jn.value:jn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Nn=i.slice(e,1<r?1-r:void 0)}function Fn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function In(){return!0}function Ln(){return!1}function Rn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?In:Ln,this.isPropagationStopped=Ln,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=In)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=In)},persist:function(){},isPersistent:In}),t}var zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bn=Rn(zn),Vn=T({},zn,{view:0,detail:0}),Hn=Rn(Vn),Un,Wn,Gn,Kn=T({},Vn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Gn&&(Gn&&e.type===`mousemove`?(Un=e.screenX-Gn.screenX,Wn=e.screenY-Gn.screenY):Wn=Un=0,Gn=e),Un)},movementY:function(e){return`movementY`in e?e.movementY:Wn}}),qn=Rn(Kn),Jn=Rn(T({},Kn,{dataTransfer:0})),Yn=Rn(T({},Vn,{relatedTarget:0})),Xn=Rn(T({},zn,{animationName:0,elapsedTime:0,pseudoElement:0})),Zn=Rn(T({},zn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Qn=Rn(T({},zn,{data:0})),$n={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},er={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},tr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function nr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=tr[e])?!!t[e]:!1}function rr(){return nr}var ir=Rn(T({},Vn,{key:function(e){if(e.key){var t=$n[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Fn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?er[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rr,charCode:function(e){return e.type===`keypress`?Fn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Fn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ar=Rn(T({},Kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),or=Rn(T({},zn,{submitter:0})),sr=Rn(T({},Vn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rr})),cr=Rn(T({},zn,{propertyName:0,elapsedTime:0,pseudoElement:0})),lr=Rn(T({},Kn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ur=Rn(T({},zn,{newState:0,oldState:0,source:0})),dr=[9,13,27,32],fr=On&&`CompositionEvent`in window,pr=null;On&&`documentMode`in document&&(pr=document.documentMode);var mr=On&&`TextEvent`in window&&!pr,hr=On&&(!fr||pr&&8<pr&&11>=pr),gr=` `,_r=!1;function vr(e,t){switch(e){case`keyup`:return dr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var br=!1;function xr(e,t){switch(e){case`compositionend`:return yr(t);case`keypress`:return t.which===32?(_r=!0,gr):null;case`textInput`:return e=t.data,e===gr&&_r?null:e;default:return null}}function Sr(e,t){if(br)return e===`compositionend`||!fr&&vr(e,t)?(e=Pn(),Nn=Mn=jn=null,br=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return hr&&t.locale!==`ko`?null:t.data;default:return null}}var Cr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Cr[e.type]:t===`textarea`}function Tr(e,t,n,r){Sn?Cn?Cn.push(r):Cn=[r]:Sn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Bn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Er=null,Dr=null;function Or(e){Vf(e,0)}function kr(e){if(tn(It(e)))return e}function Ar(e,t){if(e===`change`)return t}var jr=!1;if(On){var Mr;if(On){var Nr=`oninput`in document;if(!Nr){var Pr=document.createElement(`div`);Pr.setAttribute(`oninput`,`return;`),Nr=typeof Pr.oninput==`function`}Mr=Nr}else Mr=!1;jr=Mr&&(!document.documentMode||9<document.documentMode)}function Fr(){Er&&(Er.detachEvent(`onpropertychange`,Ir),Dr=Er=null)}function Ir(e){if(e.propertyName===`value`&&kr(Dr)){var t=[];Tr(t,Dr,e,xn(e)),En(Or,t)}}function Lr(e,t,n){e===`focusin`?(Fr(),Er=t,Dr=n,Er.attachEvent(`onpropertychange`,Ir)):e===`focusout`&&Fr()}function Rr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return kr(Dr)}function zr(e,t){if(e===`click`)return kr(t)}function Br(e,t){if(e===`input`||e===`change`)return kr(t)}function Vr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Hr=typeof Object.is==`function`?Object.is:Vr;function Ur(e,t){if(Hr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!I.call(t,i)||!Hr(e[i],t[i]))return!1}return!0}function Wr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Gr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kr(e,t){var n=Gr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gr(n)}}function qr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?qr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Jr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wr(e.document)}return t}function Yr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Xr=On&&`documentMode`in document&&11>=document.documentMode,Zr=null,Qr=null,$r=null,ei=!1;function ti(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ei||Zr==null||Zr!==Wr(r)||(r=Zr,`selectionStart`in r&&Yr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),$r&&Ur($r,r)||($r=r,r=Jf(Qr,`onSelect`),0<r.length&&(t=new Bn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Zr)))}function ni(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ri={animationend:ni(`Animation`,`AnimationEnd`),animationiteration:ni(`Animation`,`AnimationIteration`),animationstart:ni(`Animation`,`AnimationStart`),transitionrun:ni(`Transition`,`TransitionRun`),transitionstart:ni(`Transition`,`TransitionStart`),transitioncancel:ni(`Transition`,`TransitionCancel`),transitionend:ni(`Transition`,`TransitionEnd`)},ii={},ai={};On&&(ai=document.createElement(`div`).style,`AnimationEvent`in window||(delete ri.animationend.animation,delete ri.animationiteration.animation,delete ri.animationstart.animation),`TransitionEvent`in window||delete ri.transitionend.transition);function oi(e){if(ii[e])return ii[e];if(!ri[e])return e;var t=ri[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ai)return ii[e]=t[n];return e}var si=oi(`animationend`),ci=oi(`animationiteration`),li=oi(`animationstart`),ui=oi(`transitionrun`),di=oi(`transitionstart`),fi=oi(`transitioncancel`),pi=oi(`transitionend`),mi=new Map,hi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);hi.push(`scrollEnd`);function gi(e,t){mi.set(e,t),Ht(t,[e])}var _i=0;function vi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=_i++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function yi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function bi(e,t){return e=yi(e),t=yi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var xi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Si=[],Ci=0,wi=0;function Ti(){for(var e=Ci,t=wi=Ci=0;t<e;){var n=Si[t];Si[t++]=null;var r=Si[t];Si[t++]=null;var i=Si[t];Si[t++]=null;var a=Si[t];if(Si[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ki(n,i,a)}}function Ei(e,t,n,r){Si[Ci++]=e,Si[Ci++]=t,Si[Ci++]=n,Si[Ci++]=r,wi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Di(e,t,n,r){return Ei(e,t,n,r),Ai(e)}function Oi(e,t){return Ei(e,null,null,t),Ai(e)}function ki(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-et(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ai(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ji={};function Mi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ni(e,t,n,r){return new Mi(e,t,n,r)}function Pi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Fi(e,t){var n=e.alternate;return n===null?(n=Ni(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ii(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Li(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Pi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ce.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ce:return e=Ni(31,n,t,a),e.elementType=ce,e.lanes=o,e;case E:return Ri(n.children,a,o,t);case D:s=8,a|=24;break;case O:return e=Ni(12,n,t,a|2),e.elementType=O,e.lanes=o,e;case j:return e=Ni(13,n,t,a),e.elementType=j,e.lanes=o,e;case M:return e=Ni(19,n,t,a),e.elementType=M,e.lanes=o,e;case le:case de:return e=a|32,e=Ni(30,n,t,e),e.elementType=de,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case A:s=10;break e;case k:s=9;break e;case ae:s=11;break e;case oe:s=14;break e;case se:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ni(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ri(e,t,n,r){return e=Ni(7,e,r,t),e.lanes=n,e}function zi(e,t,n){return e=Ni(6,e,null,t),e.lanes=n,e}function Bi(e){var t=Ni(18,null,null,0);return t.stateNode=e,t}function Vi(e,t,n){return t=Ni(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Hi=new WeakMap;function Ui(e,t){if(typeof e==`object`&&e){var n=Hi.get(e);return n===void 0?(t={value:e,source:t,stack:Le(t)},Hi.set(e,t),t):n}return{value:e,source:t,stack:Le(t)}}var Wi=[],Gi=0,Ki=null,qi=0,Ji=[],Yi=0,Xi=null,Zi=1,Qi=``;function $i(e,t){Wi[Gi++]=qi,Wi[Gi++]=Ki,Ki=e,qi=t}function ea(e,t,n){Ji[Yi++]=Zi,Ji[Yi++]=Qi,Ji[Yi++]=Xi,Xi=e;var r=Zi;e=Qi;var i=32-et(r)-1;r&=~(1<<i),n+=1;var a=32-et(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Zi=1<<32-et(t)+i|n<<i|r,Qi=a+e}else Zi=1<<a|n<<i|r,Qi=e}function ta(e){e.return!==null&&($i(e,1),ea(e,1,0))}function na(e){for(;e===Ki;)Ki=Wi[--Gi],Wi[Gi]=null,qi=Wi[--Gi],Wi[Gi]=null;for(;e===Xi;)Xi=Ji[--Yi],Ji[Yi]=null,Qi=Ji[--Yi],Ji[Yi]=null,Zi=Ji[--Yi],Ji[Yi]=null}function ra(e,t){Ji[Yi++]=Zi,Ji[Yi++]=Qi,Ji[Yi++]=Xi,Zi=t.id,Qi=t.overflow,Xi=e}var ia=null,z=null,B=!1,aa=null,oa=!1,sa=Error(i(519));function ca(e){throw ma(Ui(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),sa}function la(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[wt]=e,t[Tt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),on(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),un(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=yn),t=!0):t=!1,t||ca(e,!0)}function ua(e){for(ia=e.return;ia;)switch(ia.tag){case 5:case 31:case 13:oa=!1;return;case 27:case 3:oa=!0;return;default:ia=ia.return}}function da(e){if(e!==ia)return!1;if(!B)return ua(e),B=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&z&&ca(e),ua(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));z=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));z=dm(e)}else t===27?(t=z,Sp(e.type)?(e=um,um=null,z=e):z=t):z=ia?lm(e.stateNode.nextSibling):null;return!0}function fa(){z=ia=null,B=!1}function pa(){var e=aa;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),aa=null),e}function ma(e){aa===null?aa=[e]:aa.push(e)}var ha=xe(null),ga=null,_a=null;function va(e,t,n){F(ha,t._currentValue),t._currentValue=n}function ya(e){e._currentValue=ha.current,Se(ha)}function ba(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function xa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ba(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ba(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ba(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Sa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Hr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ee.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&xa(t,e,n,r),t.flags|=262144,e!==null}function Ca(e){for(e=e.firstContext;e!==null;){if(!Hr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function wa(e){ga=e,_a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ta(e){return Da(ga,e)}function Ea(e,t){return ga===null&&wa(e),Da(e,t)}function Da(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_a===null){if(e===null)throw Error(i(308));_a=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _a=_a.next=t;return n}var Oa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ka=t.unstable_scheduleCallback,Aa=t.unstable_NormalPriority,ja={$$typeof:A,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ma(){return{controller:new Oa,data:new Map,refCount:0}}function Na(e){e.refCount--,e.refCount===0&&ka(Aa,function(){e.controller.abort()})}function Pa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Fa=null;function Ia(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var La=null,Ra=0,za=0,Ba=null;function Va(e,t){if(La===null){var n=La=[];Ra=0,za=Pf(),Ba={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ra++,t.then(Ha,Ha),t}function Ha(){if(--Ra===0&&(Fa=null,La!==null)){Ba!==null&&(Ba.status=`fulfilled`);var e=La;La=null,za=0,Ba=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ua(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Wa=N.S;N.S=function(e,t){if(hd=He(),typeof t==`object`&&t&&typeof t.then==`function`&&Va(e,t),Fa!==null)for(var n=bf;n!==null;)Pa(n,Fa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Pa(r,n),r=r.next;if(za!==0){r=Fa,r===null&&(r=Fa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Wa!==null&&Wa(e,t)};var Ga=xe(null);function Ka(){var e=Ga.current;return e===null?q.pooledCache:e}function qa(e,t){t===null?F(Ga,Ga.current):F(Ga,t.pool)}function Ja(){var e=Ka();return e===null?null:{parent:ja._currentValue,pool:e}}var Ya=Error(i(460)),Xa=Error(i(474)),Za=Error(i(542)),Qa={then:function(){}};function $a(e){return e=e.status,e===`fulfilled`||e===`rejected`}function eo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(yn,yn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,io(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(yn,yn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,io(e),e}throw no=t,Ya}}function to(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(no=e,Ya):e}}var no=null;function ro(){if(no===null)throw Error(i(459));var e=no;return no=null,e}function io(e){if(e===Ya||e===Za)throw Error(i(483))}var ao=null,oo=0;function so(e){var t=oo;return oo+=1,ao===null&&(ao=[]),eo(ao,e,t)}function co(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function lo(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function uo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Fi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=zi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===E?(e=d(e,t,n.props.children,r,n.key),co(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===se&&to(i)===t.type)?(t=a(t,n.props),co(t,n),t.return=e,t):(t=Li(n.type,n.key,n.props,null,e.mode,r),co(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Vi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ri(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=zi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case re:return n=Li(t.type,t.key,t.props,null,e.mode,n),co(n,t),n.return=e,n;case ie:return t=Vi(t,e.mode,n),t.return=e,t;case se:return t=to(t),f(e,t,n)}if(_e(t)||me(t))return t=Ri(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,so(t),n);if(t.$$typeof===A)return f(e,Ea(e,t),n);lo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case re:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case se:return n=to(n),p(e,t,n,r)}if(_e(n)||me(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,so(n),r);if(n.$$typeof===A)return p(e,t,Ea(e,n),r);lo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case re:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case se:return r=to(r),m(e,t,n,r,i)}if(_e(r)||me(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,so(r),i);if(r.$$typeof===A)return m(e,t,n,Ea(t,r),i);lo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),B&&$i(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return B&&$i(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),B&&$i(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),B&&$i(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return B&&$i(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),B&&$i(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===E&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case re:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===E){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),co(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===se&&to(l)===r.type){n(e,r.sibling),c=a(r,o.props),co(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===E?(c=Ri(o.props.children,e.mode,c,o.key),co(c,o),c.return=e,e=c):(c=Li(o.type,o.key,o.props,null,e.mode,c),co(c,o),c.return=e,e=c)}return s(e);case ie:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Vi(o,e.mode,c),c.return=e,e=c}return s(e);case se:return o=to(o),_(e,r,o,c)}if(_e(o))return h(e,r,o,c);if(me(o)){if(l=me(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,so(o),c);if(o.$$typeof===A)return _(e,r,Ea(e,o),c);lo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=zi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{oo=0;var i=_(e,t,n,r);return ao=null,i}catch(t){if(t===Ya||t===Za)throw t;var a=Ni(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var fo=uo(!0),po=uo(!1),mo=!1;function ho(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function go(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _o(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ai(e),ki(e,null,n),t}return Ei(e,r,t,n),Ai(e)}function yo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,_t(e,n)}}function bo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xo=!1;function So(){if(xo){var e=Ba;if(e!==null)throw e}}function Co(e,t,n,r){xo=!1;var i=e.updateQueue;mo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===za&&(xo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=T({},d,f);break e;case 2:mo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function wo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function To(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)wo(n[e],t)}var Eo=xe(null),Do=xe(0);function Oo(e,t){e=id,F(Do,e),F(Eo,t),id=e|t.baseLanes}function ko(){F(Do,id),F(Eo,Eo.current)}function Ao(){id=Do.current,Se(Eo),Se(Do)}var jo=xe(null),Mo=null;function No(e){var t=e.alternate;F(Ro,Ro.current&1),F(jo,e),Mo===null&&(t===null||Eo.current!==null||t.memoizedState!==null)&&(Mo=e)}function Po(e){F(Ro,Ro.current),F(jo,e),Mo===null&&(Mo=e)}function Fo(e){e.tag===22?(F(Ro,Ro.current),F(jo,e),Mo===null&&(Mo=e)):Io()}function Io(){F(Ro,Ro.current),F(jo,jo.current)}function Lo(e){Se(jo),Mo===e&&(Mo=null),Se(Ro)}var Ro=xe(0);function zo(e,t){F(jo,jo.current),F(Ro,t)}function Bo(e){Se(Ro),Se(jo),Mo===e&&(Mo=null)}function Vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ho=0,V=null,H=null,Uo=null,Wo=!1,Go=!1,Ko=!1,qo=0,Jo=0,Yo=null,Xo=0;function Zo(){throw Error(i(321))}function Qo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Hr(e[n],t[n]))return!1;return!0}function $o(e,t,n,r,i,a){return Ho=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?gc:_c,Ko=!1,a=n(r,i),Ko=!1,Go&&(a=ts(t,n,r,i)),es(e),a}function es(e){N.H=hc;var t=H!==null&&H.next!==null;if(Ho=0,Uo=H=V=null,Wo=!1,Jo=0,Yo=null,t)throw Error(i(300));e===null||Pc||(e=e.dependencies,e!==null&&Ca(e)&&(Pc=!0))}function ts(e,t,n,r){V=e;var a=0;do{if(Go&&(Yo=null),Jo=0,Go=!1,25<=a)throw Error(i(301));if(a+=1,Uo=H=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}N.H=vc,o=t(n,r)}while(Go);return o}function ns(){var e=N.H,t=e.useState()[0];return t=typeof t.then==`function`?ls(t):t,e=e.useState()[0],(H===null?null:H.memoizedState)!==e&&(V.flags|=1024),t}function rs(){var e=qo!==0;return qo=0,e}function is(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function as(e){if(Wo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wo=!1}Ho=0,Uo=H=V=null,Go=!1,Jo=qo=0,Yo=null}function os(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Uo===null?V.memoizedState=Uo=e:Uo=Uo.next=e,Uo}function ss(){if(H===null){var e=V.alternate;e=e===null?null:e.memoizedState}else e=H.next;var t=Uo===null?V.memoizedState:Uo.next;if(t!==null)Uo=t,H=e;else{if(e===null)throw V.alternate===null?Error(i(467)):Error(i(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},Uo===null?V.memoizedState=Uo=e:Uo=Uo.next=e}return Uo}function cs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ls(e){var t=Jo;return Jo+=1,Yo===null&&(Yo=[]),e=eo(Yo,e,t),t=V,(Uo===null?t.memoizedState:Uo.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?gc:_c),e}function us(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ls(e);if(e.$$typeof===fe)return;if(e.$$typeof===A)return Ta(e)}throw Error(i(438,String(e)))}function ds(e){var t=null,n=V.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=V.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=cs(),V.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ue;return t.index++,n}function fs(e,t){return typeof t==`function`?t(e):t}function ps(e){return ms(ss(),H,e)}function ms(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ho&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===za&&(d=!0);else if((Ho&p)===p){u=u.next,p===za&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,V.lanes|=p,od|=p;f=u.action,Ko&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,V.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Hr(o,e.memoizedState)&&(Pc=!0,d&&(n=Ba,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function hs(e){var t=ss(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Hr(o,t.memoizedState)||(Pc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function gs(e,t,n){var r=V,a=ss(),o=B;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Hr((H||a).memoizedState,n);if(s&&(a.memoizedState=n,Pc=!0),a=a.queue,Vs(ys.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Uo!==null&&!!(Uo.memoizedState.tag&1),Is(e?9:8,{destroy:void 0},vs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||Ho&127||_s(r,t,n)}return n}function _s(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t=cs(),V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vs(e,t,n,r){t.value=n,t.getSnapshot=r,bs(t)&&xs(e)}function ys(e,t,n){return n(function(){bs(t)&&xs(e)})}function bs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Hr(e,n)}catch{return!0}}function xs(e){var t=Oi(e,2);t!==null&&Pd(t,e,2)}function Ss(e){var t=os();if(typeof e==`function`){var n=e;if(e=n(),Ko){$e(!0);try{n()}finally{$e(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:e},t}function Cs(e,t,n,r){return e.baseState=n,ms(e,H,typeof r==`function`?r:fs)}function ws(e,t,n,r,a){if(fc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};N.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ts(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ts(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=N.T,o={};o.types=a===null?null:a.types,N.T=o;try{var s=n(i,r),c=N.S;c!==null&&c(o,s),Es(e,t,s)}catch(n){Os(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),N.T=a}}else try{a=n(i,r),Es(e,t,a)}catch(n){Os(e,t,n)}}function Es(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ds(e,t,n)},function(n){return Os(e,t,n)}):Ds(e,t,n)}function Ds(e,t,n){t.status=`fulfilled`,t.value=n,ks(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ts(e,n)))}function Os(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ks(t),t=t.next;while(t!==r)}e.action=null}function ks(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function As(e,t){return t}function js(e,t){if(B){var n=q.formState;if(n!==null){e:{var r=V;if(B){if(z){t:{for(var i=z,a=oa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){z=lm(i.nextSibling),r=i.data===`F!`;break e}}ca(r)}r=!1}r&&(t=n[0])}}return n=os(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:As,lastRenderedState:t},n.queue=r,n=lc.bind(null,V,r),r.dispatch=n,r=Ss(!1),a=dc.bind(null,V,!1,r.queue),r=os(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ws.bind(null,V,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ms(e){return Ns(ss(),H,e)}function Ns(e,t,n){if(t=ms(e,t,As)[0],e=ps(fs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ls(t)}catch(e){throw e===Ya?Za:e}else r=t;t=ss();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(V.flags|=2048,Is(9,{destroy:void 0},Ps.bind(null,i,n),null)),[r,a,e]}function Ps(e,t){e.action=t}function Fs(e){var t=ss(),n=H;if(n!==null)return Ns(t,n,e);ss(),t=t.memoizedState,n=ss();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Is(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=V.updateQueue,t===null&&(t=cs(),V.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ls(){return ss().memoizedState}function Rs(e,t,n,r){var i=os();V.flags|=e,i.memoizedState=Is(1|t,{destroy:void 0},n,r===void 0?null:r)}function zs(e,t,n,r){var i=ss();r=r===void 0?null:r;var a=i.memoizedState.inst;H!==null&&r!==null&&Qo(r,H.memoizedState.deps)?i.memoizedState=Is(t,a,n,r):(V.flags|=e,i.memoizedState=Is(1|t,a,n,r))}function Bs(e,t){Rs(8390656,8,e,t)}function Vs(e,t){zs(2048,8,e,t)}function Hs(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=cs(),V.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Us(e){var t=ss().memoizedState;return Hs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ws(e,t){return zs(4,2,e,t)}function Gs(e,t){return zs(4,4,e,t)}function Ks(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qs(e,t,n){n=n==null?null:n.concat([e]),zs(4,4,Ks.bind(null,t,e),n)}function Js(){}function Ys(e,t){var n=ss();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Qo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Xs(e,t){var n=ss();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Qo(t,r[1]))return r[0];if(r=e(),Ko){$e(!0);try{e()}finally{$e(!1)}}return n.memoizedState=[r,t],r}function Zs(e,t,n){return n===void 0||Ho&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),V.lanes|=e,od|=e,n)}function Qs(e,t,n,r){return Hr(n,t)?n:Eo.current===null?!(Ho&106)||Ho&0x40000000&&!(Y&261930)?(Pc=!0,e.memoizedState=n):(e=Md(),V.lanes|=e,od|=e,t):(e=Zs(e,n,r),Hr(e,t)||(Pc=!0),e)}function $s(e,t,n,r,i){var a=P.p;P.p=a!==0&&8>a?a:8;var o=N.T,s={};s.types=o===null?null:o.types,N.T=s,dc(e,!1,t,n);try{var c=i(),l=N.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?uc(e,t,Ua(c,r),jd(e)):uc(e,t,r,jd(e))}catch(n){uc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{P.p=a,o!==null&&s.types!==null&&(o.types=s.types),N.T=o}}function ec(){}function tc(e,t,n,r){if(e.tag!==5)throw Error(i(476));$s(e,nc(e).queue,t,ve,n===null?ec:function(){return rc(e),n(r)})}function nc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ve,baseState:ve,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:ve},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function rc(e){var t=nc(e);t.next===null&&(t=e.alternate.memoizedState),uc(e,t.next.queue,{},jd())}function ic(){return Ta(sh)}function ac(){return ss().memoizedState}function oc(){return ss().memoizedState}function sc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=_o(n);var r=vo(t,e,n);r!==null&&(Pd(r,t,n),yo(r,t,n)),t={cache:Ma()},e.payload=t;return}t=t.return}}function cc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fc(e)?pc(t,n):(n=Di(e,t,n,r),n!==null&&(Pd(n,e,r),mc(n,t,r)))}function lc(e,t,n){uc(e,t,n,jd())}function uc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fc(e))pc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Hr(s,o))return Ei(e,t,i,0),q===null&&Ti(),!1}catch{}if(n=Di(e,t,i,r),n!==null)return Pd(n,e,r),mc(n,t,r),!0}return!1}function dc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fc(e)){if(t)throw Error(i(479))}else t=Di(e,n,r,2),t!==null&&Pd(t,e,2)}function fc(e){var t=e.alternate;return e===V||t!==null&&t===V}function pc(e,t){Go=Wo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function mc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,_t(e,n)}}var hc={readContext:Ta,use:us,useCallback:Zo,useContext:Zo,useEffect:Zo,useImperativeHandle:Zo,useLayoutEffect:Zo,useInsertionEffect:Zo,useMemo:Zo,useReducer:Zo,useRef:Zo,useState:Zo,useDebugValue:Zo,useDeferredValue:Zo,useTransition:Zo,useSyncExternalStore:Zo,useId:Zo,useHostTransitionStatus:Zo,useFormState:Zo,useActionState:Zo,useOptimistic:Zo,useMemoCache:Zo,useCacheRefresh:Zo,useEffectEvent:Zo},gc={readContext:Ta,use:us,useCallback:function(e,t){return os().memoizedState=[e,t===void 0?null:t],e},useContext:Ta,useEffect:Bs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Rs(4194308,4,Ks.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Rs(4194308,4,e,t)},useInsertionEffect:function(e,t){Rs(4,2,e,t)},useMemo:function(e,t){var n=os();t=t===void 0?null:t;var r=e();if(Ko){$e(!0);try{e()}finally{$e(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=os();if(n!==void 0){var i=n(t);if(Ko){$e(!0);try{n(t)}finally{$e(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=cc.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=os();return e={current:e},t.memoizedState=e},useState:function(e){e=Ss(e);var t=e.queue,n=lc.bind(null,V,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Js,useDeferredValue:function(e,t){return Zs(os(),e,t)},useTransition:function(){var e=Ss(!1);return e=$s.bind(null,V,e.queue,!0,!1),os().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=V,a=os();if(B){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||_s(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Bs(ys.bind(null,r,o,e),[e]),r.flags|=2048,Is(9,{destroy:void 0},vs.bind(null,r,o,n,t),null),n},useId:function(){var e=os(),t=q.identifierPrefix;if(B){var n=Qi,r=Zi;n=(r&~(1<<32-et(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Xo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ic,useFormState:js,useActionState:js,useOptimistic:function(e){var t=os();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=dc.bind(null,V,!0,n),n.dispatch=t,[e,t]},useMemoCache:ds,useCacheRefresh:function(){return os().memoizedState=sc.bind(null,V)},useEffectEvent:function(e){var t=os(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},_c={readContext:Ta,use:us,useCallback:Ys,useContext:Ta,useEffect:Vs,useImperativeHandle:qs,useInsertionEffect:Ws,useLayoutEffect:Gs,useMemo:Xs,useReducer:ps,useRef:Ls,useState:function(){return ps(fs)},useDebugValue:Js,useDeferredValue:function(e,t){return Qs(ss(),H.memoizedState,e,t)},useTransition:function(){var e=ps(fs)[0],t=ss().memoizedState;return[typeof e==`boolean`?e:ls(e),t]},useSyncExternalStore:gs,useId:ac,useHostTransitionStatus:ic,useFormState:Ms,useActionState:Ms,useOptimistic:function(e,t){return Cs(ss(),H,e,t)},useMemoCache:ds,useCacheRefresh:oc,useEffectEvent:Us},vc={readContext:Ta,use:us,useCallback:Ys,useContext:Ta,useEffect:Vs,useImperativeHandle:qs,useInsertionEffect:Ws,useLayoutEffect:Gs,useMemo:Xs,useReducer:hs,useRef:Ls,useState:function(){return hs(fs)},useDebugValue:Js,useDeferredValue:function(e,t){var n=ss();return H===null?Zs(n,e,t):Qs(n,H.memoizedState,e,t)},useTransition:function(){var e=hs(fs)[0],t=ss().memoizedState;return[typeof e==`boolean`?e:ls(e),t]},useSyncExternalStore:gs,useId:ac,useHostTransitionStatus:ic,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){var n=ss();return H===null?(n.baseState=e,[e,n.queue.dispatch]):Cs(n,H,e,t)},useMemoCache:ds,useCacheRefresh:oc,useEffectEvent:Us};function yc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=_o(r);i.payload=t,n!=null&&(i.callback=n),t=vo(e,i,r),t!==null&&(Pd(t,e,r),yo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=_o(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=vo(e,i,r),t!==null&&(Pd(t,e,r),yo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=_o(n);r.tag=2,t!=null&&(r.callback=t),t=vo(e,r,n),t!==null&&(Pd(t,e,n),yo(t,e,n))}};function xc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ur(n,r)||!Ur(i,a):!0}function Sc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&bc.enqueueReplaceState(t,t.state,null)}function Cc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function wc(e){xi(e)}function Tc(e){console.error(e)}function Ec(e){xi(e)}function Dc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Oc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){return n=_o(n),n.tag=3,n.payload={element:null},n.callback=function(){Dc(e,t)},n}function Ac(e){return e=_o(e),e.tag=3,e}function jc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Oc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Oc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Mc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Sa(t,n,a,!0),n=jo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Mo===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Qa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===Qa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(B)return t=jo.current,t===null?(r!==sa&&(t=Error(i(423),{cause:r}),ma(Ui(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ui(r,n),a=kc(e.stateNode,r,a),bo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==sa&&(e=Error(i(422),{cause:r}),ma(Ui(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ui(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Ui(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=kc(n.stateNode,r,e),bo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Ac(a),jc(a,e,n,r),bo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Nc=Error(i(461)),Pc=!1;function Fc(e,t,n,r){t.child=e===null?po(t,null,n,r):fo(t,e.child,n,r)}function Ic(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return wa(t),r=$o(e,t,n,o,a,i),s=rs(),e!==null&&!Pc?(is(e,t,i),ul(e,t,i)):(B&&s&&ta(t),t.flags|=1,Fc(e,t,r,i),t.child)}function Lc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Pi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Rc(e,t,a,r,i)):(e=Li(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!dl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ur:n,n(o,r)&&e.ref===t.ref)return ul(e,t,i)}return t.flags|=1,e=Fi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Rc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ur(a,r)&&e.ref===t.ref){if(Pc=!1,t.pendingProps=r=a,dl(e,i))e.flags&131072&&(Pc=!0);else return t.lanes=e.lanes,ul(e,t,i)}}return Kc(e,t,n,r,i)}function zc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Vc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&qa(t,a===null?null:a.cachePool),a===null?ko():Oo(t,a),Fo(t);else return r=t.lanes=536870912,Vc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&qa(t,null),ko(),Io()):(qa(t,a.cachePool),Oo(t,a),Io(),t.memoizedState=null);return Fc(e,t,i,n),t.child}function Bc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Vc(e,t,n,r,i){var a=Ka();return a=a===null?null:{parent:ja._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&qa(t,null),ko(),Fo(t),e!==null&&Sa(e,t,r,!0),t.childLanes=i,null}function Hc(e,t){return t=tl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Uc(e,t,n){return fo(t,e.child,null,n),e=Hc(t,t.pendingProps),e.flags|=2,Lo(t),t.memoizedState=null,e}function Wc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(B){if(r.mode===`hidden`)return e=Hc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Bc(null,e);if(Po(t),(e=z)?(e=am(e,oa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Xi===null?null:{id:Zi,overflow:Qi},retryLane:536870912,hydrationErrors:null},n=Bi(e),n.return=t,t.child=n,ia=t,z=null)):e=null,e===null)throw ca(t);return t.lanes=536870912,null}return Hc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Po(t),a){if(t.flags&256)t.flags&=-257,t=Uc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Pc||Sa(e,t,n,!1),a=(n&e.childLanes)!==0,Pc||a){if(Eo.current===null){if(r=q,r!==null&&(s=vt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Oi(e,s),Pd(r,e,s),Nc;Kd()}t=Uc(e,t,n)}else e=o.treeContext,z=lm(s.nextSibling),ia=t,B=!0,aa=null,oa=!1,e!==null&&ra(t,e),t=Hc(t,r),t.flags|=0x8001000;return t}return e=Fi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Gc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Kc(e,t,n,r,i){return wa(t),n=$o(e,t,n,r,void 0,i),r=rs(),e!==null&&!Pc?(is(e,t,i),ul(e,t,i)):(B&&r&&ta(t),t.flags|=1,Fc(e,t,n,i),t.child)}function qc(e,t,n,r,i,a){return wa(t),t.updateQueue=null,n=ts(t,r,n,i),es(e),r=rs(),e!==null&&!Pc?(is(e,t,a),ul(e,t,a)):(B&&r&&ta(t),t.flags|=1,Fc(e,t,n,a),t.child)}function Jc(e,t,n,r,i){if(wa(t),t.stateNode===null){var a=ji,o=n.contextType;typeof o==`object`&&o&&(a=Ta(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ho(t),o=n.contextType,a.context=typeof o==`object`&&o?Ta(o):ji,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(yc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&bc.enqueueReplaceState(a,a.state,null),Co(t,r,a,i),So(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Cc(n,s);a.props=c;var l=a.context,u=n.contextType;o=ji,typeof u==`object`&&u&&(o=Ta(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Sc(t,a,r,o),mo=!1;var f=t.memoizedState;a.state=f,Co(t,r,a,i),So(),l=t.memoizedState,s||f!==l||mo?(typeof d==`function`&&(yc(t,n,d,r),l=t.memoizedState),(c=mo||xc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,go(e,t),o=t.memoizedProps,u=Cc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ji,typeof l==`object`&&l&&(c=Ta(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Sc(t,a,r,c),mo=!1,f=t.memoizedState,a.state=f,Co(t,r,a,i),So();var p=t.memoizedState;o!==d||f!==p||mo||e!==null&&e.dependencies!==null&&Ca(e.dependencies)?(typeof s==`function`&&(yc(t,n,s,r),p=t.memoizedState),(u=mo||xc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ca(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Gc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=fo(t,e.child,null,i),t.child=fo(t,null,n,i)):Fc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ul(e,t,i),e}function Yc(e,t,n,r){return fa(),t.flags|=256,Fc(e,t,n,r),t.child}var Xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zc(e){return{baseLanes:e,cachePool:Ja()}}function Qc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function $c(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ro.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(B){if(i?No(t):Io(),(e=z)?(e=am(e,oa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Xi===null?null:{id:Zi,overflow:Qi},retryLane:536870912,hydrationErrors:null},n=Bi(e),n.return=t,t.child=n,ia=t,z=null)):e=null,e===null)throw ca(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Io(),i=t.mode,a=tl({mode:`hidden`,children:a},i),r=Ri(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Zc(n),r.childLanes=Qc(e,o,n),t.memoizedState=Xc,Bc(null,r)):(No(t),el(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return rl(e,t,a,o,r,c,s,n)}return i?(Io(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Fi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ri(i,a,n,null),i.flags|=2):i=Fi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Bc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Zc(n):(a=i.cachePool,a===null?a=Ja():(s=ja._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Qc(e,o,n),t.memoizedState=Xc,Bc(e.child,r)):(No(t),n=e.child,e=n.sibling,n=Fi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function el(e,t){return t=tl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function tl(e,t){return e=Ni(22,e,null,t),e.lanes=0,e}function nl(e,t,n){return fo(t,e.child,null,n),e=el(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function rl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(No(t),t.flags&=-257,nl(e,t,c)):t.memoizedState===null?(Io(),o=a.fallback,s=t.mode,a=tl({mode:`visible`,children:a.children},s),o=Ri(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,fo(t,e.child,null,c),a=t.child,a.memoizedState=Zc(c),a.childLanes=Qc(e,r,c),t.memoizedState=Xc,Bc(null,a)):(Io(),t.child=e.child,t.flags|=128,null);if(No(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ma({value:a,source:null,stack:null})),nl(e,t,c)}if(Pc||Sa(e,t,c,!1),r=(c&e.childLanes)!==0,Pc||r){if(Eo.current!==null)return nl(e,t,c);if(r=q,r!==null&&(a=vt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Oi(e,a),Pd(r,e,a),Nc;return om(o)||Kd(),nl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,z=lm(o.nextSibling),ia=t,B=!0,aa=null,oa=!1,e!==null&&ra(t,e),t=el(t,a.children),t.flags|=0x8001000,t)}function il(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ba(e.return,t,n)}function al(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Vo(n)===null&&(t=e),e=e.sibling}return t}function ol(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function sl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function cl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ro.current;if(t.flags&128)return zo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,zo(t,o),i===`backwards`&&e!==null?(sl(e),Fc(e,t,r,n),sl(e)):Fc(e,t,r,n),r=B?qi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&il(e,n,t);else if(e.tag===19)il(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=al(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,sl(t)),ol(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Vo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ol(t,!0,n,null,a,r);break;case`together`:ol(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=al(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ol(t,!1,i,n,a,r)}return t.child}function ll(e,t,n){var r=t.pendingProps;return va(t,t.type,r.value),Fc(e,t,r.children,n),t.child}function ul(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Sa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Fi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Fi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function dl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ca(e)))}function fl(e,t,n){switch(t.tag){case 3:De(t,t.stateNode.containerInfo),va(t,ja,e.memoizedState.cache),fa();break;case 27:case 5:ke(t);break;case 4:De(t,t.stateNode.containerInfo);break;case 10:va(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Po(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return No(t),t.flags|=128,null;r=Sa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?$c(e,t,n):(No(t),e=ul(e,t,n),e===null?null:e.sibling)}No(t);break;case 19:if(t.flags&128)return cl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Sa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return cl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),zo(t,Ro.current),r)break;return null;case 22:return t.lanes=0,zc(e,t,n,t.pendingProps);case 24:va(t,ja,e.memoizedState.cache)}return ul(e,t,n)}function pl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Pc=!0;else{if(!dl(e,n)&&!(t.flags&128))return Pc=!1,fl(e,t,n);Pc=!!(e.flags&131072)}}else Pc=!1,B&&t.flags&1048576&&ea(t,qi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=to(t.elementType),t.type=e,typeof e==`function`)Pi(e)?(r=Cc(e,r),t.tag=1,t=Jc(null,t,e,r,n)):(t.tag=0,t=Kc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ae){t.tag=11,t=Ic(null,t,e,r,n);break e}if(a===oe){t.tag=14,t=Lc(null,t,e,r,n);break e}if(a===A){t.tag=10,t.type=e,t=ll(null,t,n);break e}}throw t=ge(e)||e,Error(i(306,t,``))}}return t;case 0:return Kc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Cc(r,t.pendingProps),Jc(e,t,r,a,n);case 3:e:{if(De(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,go(e,t),Co(t,r,null,n);var s=t.memoizedState;if(r=s.cache,va(t,ja,r),r!==o.cache&&xa(t,[ja],n,!0),So(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Yc(e,t,r,n);break e}if(r!==a){a=Ui(Error(i(424)),t),ma(a),t=Yc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,z=lm(e.firstChild),ia=t,B=!0,aa=null,oa=!0,n=po(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(fa(),r===a){t=ul(e,t,n);break e}Fc(e,t,r,n)}t=t.child}return t;case 26:return Gc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:B||(t.stateNode=fp(t.type,t.pendingProps,Te.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ke(t),e===null&&B&&(r=t.stateNode=hm(t.type,t.pendingProps,Te.current),ia=t,oa=!0,a=z,Sp(t.type)?(um=a,z=lm(r.firstChild)):z=a),Fc(e,t,t.pendingProps.children,n),Gc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&B&&((a=r=z)&&(r=rm(r,t.type,t.pendingProps,oa),r===null?a=!1:(t.stateNode=r,ia=t,z=lm(r.firstChild),oa=!1,a=!0)),a||ca(t)),ke(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=$o(e,t,ns,null,null,n),sh._currentValue=a),Gc(e,t),Fc(e,t,r,n),t.child;case 6:return e===null&&B&&((e=n=z)&&(n=im(n,t.pendingProps,oa),n===null?e=!1:(t.stateNode=n,ia=t,z=null,e=!0)),e||ca(t)),null;case 13:return $c(e,t,n);case 4:return De(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=fo(t,null,r,n):Fc(e,t,r,n),t.child;case 11:return Ic(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Gc(e,t),Fc(e,t,r,n),t.child;case 8:case 12:return Fc(e,t,t.pendingProps.children,n),t.child;case 10:return ll(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,wa(t),a=Ta(a),r=r(a),t.flags|=1,Fc(e,t,r,n),t.child;case 14:return Lc(e,t,t.type,t.pendingProps,n);case 15:return Rc(e,t,t.type,t.pendingProps,n);case 19:return cl(e,t,n);case 31:return Wc(e,t,n);case 22:return zc(e,t,n,t.pendingProps);case 24:return wa(t),r=Ta(ja),e===null?(a=Ka(),a===null&&(a=q,o=Ma(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},ho(t),va(t,ja,a)):((e.lanes&n)!==0&&(go(e,t),Co(t,null,null,n),So()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,va(t,ja,r),r!==a.cache&&xa(t,[ja],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),va(t,ja,r))),Fc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:B&&ta(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Gc(e,t),Fc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ml(e){e.flags|=4}function hl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw no=Qa,Xa}}else e.flags&=-16777217}function gl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw no=Qa,Xa}}function _l(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ft(),e.lanes|=t,ud|=t)}function vl(e,t){if(!B)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function yl(e,t,n){var r=t.pendingProps;switch(na(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ya(ja),Oe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(da(t)?ml(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,pa())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ml(t),o===null?(U(t),hl(t,a,null,r,n)):(U(t),gl(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(ml(t),U(t),gl(t,o)):(e=e.memoizedProps,e!==r&&ml(t),U(t),hl(t,a,e,r,n)),null;case 27:if(Ae(t),n=Te.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),t.subtreeFlags&=-33554433,null}e=Ce.current,da(t)?la(t,e):(e=hm(a,r,n),t.stateNode=e,ml(t))}return U(t),t.subtreeFlags&=-33554433,null;case 5:if(Ae(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),t.subtreeFlags&=-33554433,null}if(o=Ce.current,da(t))la(t,o);else{var s=lp(Te.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[wt]=t,o[Tt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&ml(t)}}return U(t),t.subtreeFlags&=-33554433,hl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Te.current,da(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ia,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[wt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ca(t,!0)}else e=lp(e).createTextNode(r),e[wt]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=da(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[wt]=t}else fa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=pa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Lo(t),t):(Lo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=da(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[wt]=t}else fa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=pa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Lo(t),t):(Lo(t),null)}return Lo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),_l(t,t.updateQueue),U(t),null);case 4:return Oe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,U(t),null;case 10:return ya(t.type),U(t),null;case 19:if(Bo(t),r=t.memoizedState,r===null)return U(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)vl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Vo(e),o!==null){for(t.flags|=128,vl(r,!1),e=o.updateQueue,t.updateQueue=e,_l(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ii(n,e),n=n.sibling;return zo(t,Ro.current&1|2),B&&$i(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&He()>gd&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Vo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,_l(t,e),vl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!B)return U(t),null}else 2*He()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=He(),e.sibling=null,o=Ro.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||B?zo(t,o):(n=o,F(jo,t),F(Ro,n),Mo===null&&(Mo=t)),B&&$i(t,r.treeForkCount),e}return U(t),null;case 22:case 23:return Lo(t),Ao(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&_l(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Se(Ga),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ya(ja),U(t),null;case 25:return null;case 30:return t.flags|=33554432,U(t),null}throw Error(i(156,t.tag))}function bl(e,t){switch(na(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ya(ja),Oe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ae(t),null;case 31:if(t.memoizedState!==null){if(Lo(t),t.alternate===null)throw Error(i(340));fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Lo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Bo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Oe(),null;case 10:return ya(t.type),null;case 22:case 23:return Lo(t),Ao(),e!==null&&Se(Ga),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ya(ja),null;default:return null}}function xl(e,t){switch(na(t),t.tag){case 3:ya(ja),Oe();break;case 26:case 27:case 5:Ae(t);break;case 4:Oe();break;case 31:t.memoizedState!==null&&Lo(t);break;case 13:Lo(t);break;case 19:Bo(t);break;case 10:ya(t.type);break;case 22:case 23:Lo(t),Ao(),e!==null&&Se(Ga);break;case 24:ya(ja)}}function Sl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Cl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function wl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{To(t,n)}catch(t){Z(e,e.return,t)}}}function Tl(e,t,n){n.props=Cc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function El(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=vi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Dl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Ol(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function kl(e){for(var t=e.return;t!==null&&(Ml(t)&&em(e.stateNode,t.stateNode),!jl(t));)t=t.return}function Al(e){for(var t=e.return;t!==null&&(Ml(t)&&tm(e.stateNode,t.stateNode),!jl(t));)t=t.return}function jl(e){return e.tag===5||e.tag===3||e.tag===27}function Ml(e){return e&&e.tag===7&&e.stateNode!==null}function Nl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Pl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Tt]=t}catch(t){Z(e,e.return,t)}}function Fl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Il(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=yn)),Ol(e,r),L=!0;else if(i!==4&&(i===27&&(Ol(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Ol(e,r),L=!0;else if(i!==4&&(i===27&&(Ol(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[wt]=e,t[Tt]=n}catch(t){Z(e,e.return,t)}}var Bl=!1,Vl=null;function Hl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Bl=!0)}var Ul=null;function Wl(){var e=Ul;return Ul=null,e}var Gl=0;function Kl(e,t,n,r,i){return Gl=0,ql(e.child,t,n,r,i)}function ql(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Bl=!0,Tp(o,Gl===0?t:t+`_`+Gl,n),Gl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||ql(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Jl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Jl(e.child,t),e=e.sibling}function Yl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Yl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=bi(t.default,t.share),t!==`none`&&(Kl(e,n,t,null,!1)||Jl(e.child,!1))}e=e.sibling}}function Xl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=vi(r,n),a=bi(r.default,n.paired?r.share:r.enter);a===`none`?Yl(e):Kl(e,i,a,null,!1)?(Yl(e),n.paired||t||Nd(e,r.onEnter)):Jl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e,t),e=e.sibling;else Yl(e)}function Zl(e){if(Vl!==null&&Vl.size!==0){var t=Vl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=bi(n.default,n.share);if(a!==`none`&&(Kl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Jl(e.child,!1)),t.delete(r),t.size===0)break}}}Zl(e)}e=e.sibling}}}function Ql(e){if(e.tag===30){var t=e.memoizedProps,n=vi(t,e.stateNode),r=Vl===null?void 0:Vl.get(n),i=bi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Kl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Vl.delete(n),Nd(e,t.onShare)):Jl(e.child,!1)),Vl!==null&&Zl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e),e=e.sibling;else Vl!==null&&Zl(e)}function $l(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=vi(t,e.stateNode);t=bi(t.default,t.update),e.flags&=-5,t!==`none`&&Kl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&$l(e);e=e.sibling}}function eu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Jl(e.child,!1))}eu(e)}e=e.sibling}}function tu(e){if(e.tag===30)e.stateNode.paired=null,Jl(e.child,!1),eu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tu(e),e=e.sibling;else eu(e)}function nu(e){for(e=e.child;e!==null;)e.tag===30?Jl(e.child,!1):e.subtreeFlags&33554432&&nu(e),e=e.sibling}function ru(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Gl<a.length){var l=a[Gl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Gl===0?n:n+`_`+Gl,i),s&&e.flags&4||(Ul===null&&(Ul=[]),Ul.push(c,Gl===0?r:r+`_`+Gl,t.memoizedProps)),Gl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:ru(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function iu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=vi(n,r),a=bi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Gl=0,i=ru(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&iu(e,t);e=e.sibling}}var au=!1,W=!1,ou=!1,su=!1,cu=typeof WeakSet==`function`?WeakSet:Set,lu=null,uu=!1,du=!1,fu=!1,pu=!1;function mu(e,t,n){if(e=e.containerInfo,sp=gh,e=Jr(e),Yr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,lu=t,t=n?9270:1024;lu!==null;){if(e=lu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Ql(r[a]);if(e.alternate===null&&e.flags&2)n&&Hl(e),hu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Ql(r),hu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Hl(e),hu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,lu=r):(n&&$l(e),hu(n))}}Vl=null}function hu(e){for(;lu!==null;){var t=lu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Cc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=vi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=bi(a.default,a.update),a!==`none`&&Kl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,lu=r;break}lu=t.return}}function gu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&Sl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Cc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&wl(n),r&512&&El(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{To(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&zl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Nl(n),r&512&&El(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||au,!r){var a=t!==null&&t.memoizedState!==null||W;t=au,i=W,au=r,(W=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),au=t,W=i}break;case 30:Fu(e,n),r&512&&El(n,n.return);break;case 7:r&512&&El(n,n.return);default:Fu(e,n)}}function _u(e,t){for(e=e.child;e!==null;)vu(e,t),e=e.sibling}function vu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}yu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,L=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&_u(e,t);break;default:_u(e,t)}}function yu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:vu(n,r);break e;case 22:n.memoizedState===null&&yu(n,r);break e;default:yu(n,r)}}e=e.sibling}}function bu(e){var t=e.alternate;t!==null&&(e.alternate=null,bu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Nt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var G=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(Qe&&typeof Qe.onCommitFiberUnmount==`function`)try{Qe.onCommitFiberUnmount(Ze,n)}catch{}switch(n.tag){case 26:W||Dl(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!W&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:W||Dl(n,t),Al(n);var r=G,i=xu;Sp(n.type)&&(G=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),G=r,xu=i;break;case 5:W||Dl(n,t),Al(n);case 6:if(n.tag===6&&Al(n),r=G,i=xu,G=null,Su(e,t,n),G=r,xu=i,G!==null){if(xu)try{(G.nodeType===9?G.body:G.nodeName===`HTML`?G.ownerDocument.body:G).removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}else try{G.removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}}break;case 18:G!==null&&(xu?(e=G,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(G,n.stateNode));break;case 4:r=G,i=xu,G=n.stateNode.containerInfo,xu=!0,Su(e,t,n),G=r,xu=i;break;case 0:case 11:case 14:case 15:Cl(2,n,t),W||Cl(4,n,t),Su(e,t,n);break;case 1:W||(Dl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Tl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:W=(r=W)||n.memoizedState!==null,Su(e,t,n),W=r;break;case 30:Dl(n,t),Su(e,t,n);break;case 7:W||Dl(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new cu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new cu),t;default:throw Error(i(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){G=l.stateNode,xu=!1;break e}break;case 5:G=l.stateNode,xu=!1;break e;case 3:case 4:G=l.stateNode.containerInfo,xu=!0;break e}l=l.return}if(G===null)throw Error(i(160));Cu(s,c,o),G=null,xu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Ou(t,e,n),ju(e),a&4&&(Cl(3,e,e.return),Sl(3,e),Cl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),a&512&&(W||r===null||Dl(r,r.return)),a&64&&au&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ku,Ou(t,e,n),ju(e),a&512&&(W||r===null||Dl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(au)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[jt]||r[wt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[wt]=e,Rt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[wt]=e,Rt(r),t=r}e.stateNode=t}}else au||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Pl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||W||t.parentNode.removeChild(t)):a.count--,n===null?au||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),a&512&&(W||r===null||Dl(r,r.return)),r!==null&&a&4&&Pl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=ou,ou=!1,Ou(t,e,n),ou=o,ju(e),a&512&&(W||r===null||Dl(r,r.return)),e.flags&32){t=e.stateNode;try{dn(t,``),L=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Pl(e,t,r===null?t:r.memoizedProps)),a&1024&&(su=!0);break;case 6:if(Ou(t,e,n),ju(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,L=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(L=!1,Wm=null,o=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=o,ju(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}su&&(su=!1,Mu(e)),L=!1;break;case 4:a=ou,ou=au,r=R(),o=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=o,L&&du&&(fu=!0),L=r,ou=a;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=He()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=au,l=W,u=ou;au=c||o,ou=u||o,W=l||s,Ou(t,e,n),W=l,ou=u,au=c,ju(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||au||W||(t=s||W,n=au,r=W,au=o||au,W=t,Iu(e,2),au=n,W=r),!o&&ou||_u(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:a&512&&(W||r===null||Dl(r,r.return)),a=R(),o=du,s=(n&335544064)===n,c=e.memoizedProps,du=s&&bi(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),s&&r!==null&&L&&(e.flags|=4),du=o,L=a;break;case 21:break;case 7:a&512&&(W||r===null||Dl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Fl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Ml(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(jl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Rl(e,Il(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(dn(l,``),n.flags&=-33),Rl(e,Il(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ll(e,Il(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else iu(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Xl(e,!1);else switch(e.tag){case 3:if(pu=uu=!1,Wl(),Nu(t,e),!uu&&!fu){if(e=Ul,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),pu=!0}Ul=null;break;case 5:Nu(t,e);break;case 4:r=uu,uu=!1,Nu(t,e),uu&&(fu=!0),uu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Xl(e,!1));break;case 30:r=uu,i=Wl(),uu=!1,Nu(t,e),uu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=vi(a,o),o=vi(n.memoizedProps,o);var s=bi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Gl=0,t=ru(e,n,t,o,s,a,!0),Gl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Ul=i):i!==null&&(i.push.apply(i,Ul),Ul=i),uu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)gu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Cl(4,n,n.return),Iu(n,r);break;case 1:Dl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Tl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Dl(n,n.return),n.tag!==5&&n.tag!==27||Al(n),Iu(n,r);break;case 6:Al(n);break;case 26:Dl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||W||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:Dl(n,n.return),Iu(n,r);break;case 7:Dl(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),Sl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)wo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&wl(a),El(a,a.return);break;case 27:n&2&&zl(a);case 5:a.tag!==5&&a.tag!==27||kl(a),Lu(i,a,n),s&&r===null&&o&4&&Nl(a),El(a,a.return);break;case 6:kl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||au||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Nl(a),El(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),El(a,a.return);break;case 30:Lu(i,a,n),El(a,a.return);break;case 7:El(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Na(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Na(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&nu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&tu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&Sl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&pu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Na(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&tu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&tu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Jl(a.child,!0),Jl(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),Sl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Vl===null&&(Vl=new Map),Vl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];lu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Cl(9,e,e.return);break;case 3:case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];lu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Cl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;lu!==null;){var n=lu;switch(n.tag){case 0:case 11:case 15:Cl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Na(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,lu=r;else for(n=e;lu!==null;){r=lu;var i=r.sibling,a=r.return;if(bu(r),r===n){lu=null;break}if(i!==null){i.return=a,lu=i;break}lu=a}}}var Qu={getCacheForType:function(e){var t=Ta(ja),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ta(ja).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:N.T===null?xt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||B){var e=at;at<<=1,!(at&3932160)&&(at=262144),ld=e}else ld=536870912}return e=jo.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(vi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),mt(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||lt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break e}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-He(),10<a)){if(Rd(r,t,ld,!td),ct(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yn},Vl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-He():(a&4194048)===a?hd-He():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Hr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=ut(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-et(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&gt(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,_a=ga=null,as(e),ao=null,oo=0,e=J;for(;e!==null;)xl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Fi(e.current,null),Y=t,X=0,ed=null,td=!1,nd=lt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=ut(e,t),Ti(),n}function Hd(e,t){V=null,N.H=hc,t===Ya||t===Za?(t=ro(),X=3):t===Xa?(t=ro(),X=4):X=t===Nc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Dc(e,Ui(t,e.current)))}function Ud(){var e=jo.current;return e===null?!0:(Y&4194048)===Y?Mo===null:(Y&62914560)===Y||Y&536870912?e===Mo:!1}function Wd(){var e=N.H;return N.H=hc,e===null?hc:e}function Gd(){var e=N.A;return N.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&jo.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:jo.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,_a=ga=null,K=r,N.H=i,N.A=a,J===null&&(q=null,Y=0,Ti()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),a=Gd();q!==e||Y!==t?(_d=null,gd=He()+500,Vd(e,t)):nd=lt(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if($a(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:$a(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return _a=ga=null,N.H=r,N.A=a,K=n,J===null?(q=null,Y=0,Ti(),ad):0}function Xd(){for(;J!==null&&!Be();)Zd(J)}function Zd(e){var t=pl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=qc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=qc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:as(t);var r=t;r===ia&&(B?(ua(r),r.tag===5&&r.stateNode!=null&&(z=r.stateNode)):(ua(r),B=!0));default:xl(n,t),t=J=Ii(t,id),t=pl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){_a=ga=null,as(t),ao=null,oo=0;var i=t.return;try{if(Mc(e,i,t,n,Y)){ad=1,Dc(e,Ui(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Dc(e,Ui(n,e.current)),J=null;return}t.flags&32768?(B||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=jo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=yl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=bl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=wi,ht(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ia(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Ke,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Bl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=N.T,N.T=null,i=P.p,P.p=2,a=K,K|=4;try{mu(e,t,n)}finally{K=a,P.p=i,N.T=r}}yd=1,Bl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=N.T,N.T=null;var i=P.p;P.p=2;var a=K;K|=4;try{du=fu=!1,Au(t,e,n),n=cp;var o=Jr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&qr(s.ownerDocument.documentElement,s)){if(c!==null&&Yr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Kr(s,h),v=Kr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,P.p=i,N.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=N.T,N.T=null;var r=P.p;P.p=2;var i=K;K|=4;try{gu(e,t.alternate,t)}finally{K=i,P.p=r,N.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Ve();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),bt(r),n=n.stateNode,Qe&&typeof Qe.onCommitFiberRoot==`function`)try{Qe.onCommitFiberRoot(Ze,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=N.T,a=P.p,P.p=2,N.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{N.T=n,P.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Na(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=bt(Sd),r=N.T,a=P.p;try{P.p=32>n?32:n,N.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(i(331));var c=K;if(K|=4,Yu(o.current),Vu(o,o.current,s,n),K=c,Df(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot==`function`)try{Qe.onPostCommitFiberRoot(Ze,o)}catch{}return!0}finally{P.p=a,N.T=r,uf(e,t)}}function pf(e,t,n){t=Ui(n,t),t=kc(e.stateNode,t,2),e=vo(e,t,2),e!==null&&(mt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Ui(n,e),n=Ac(2),r=vo(t,n,2),r!==null&&(jc(n,r,t,e),mt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>He()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=ft()),e=Oi(e,t),e!==null&&(mt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Re(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-et(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=ct(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||lt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=He(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-et(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=dt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=ct(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ze(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||lt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&ze(r),bt(n)){case 2:case 8:n=Ge;break;case 32:n=Ke;break;case 268435456:n=Je;break;default:n=Ke}return r=jf.bind(null,e),n=Re(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ze(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=ct(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,He()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?Re(We,Of):kf()})}function Pf(){if(Tf===0){var e=za;e===0&&(e=it,it<<=1,!(it&261888)&&(it=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:vn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Tt]||null).action),o=r.submitter;o&&(t=(t=o[Tt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Bn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);tc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),tc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<hi.length;Lf++){var Rf=hi[Lf];gi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}gi(si,`onAnimationEnd`),gi(ci,`onAnimationIteration`),gi(li,`onAnimationStart`),gi(`dblclick`,`onDoubleClick`),gi(`focusin`,`onFocus`),gi(`focusout`,`onBlur`),gi(ui,`onTransitionRun`),gi(di,`onTransitionStart`),gi(fi,`onTransitionCancel`),gi(pi,`onTransitionEnd`),Ut(`onMouseEnter`,[`mouseout`,`mouseover`]),Ut(`onMouseLeave`,[`mouseout`,`mouseover`]),Ut(`onPointerEnter`,[`pointerout`,`pointerover`]),Ut(`onPointerLeave`,[`pointerout`,`pointerover`]),Ht(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ht(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ht(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ht(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){xi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){xi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Dt];n===void 0&&(n=t[Dt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Bt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!kn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Pt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}En(function(){var r=a,i=xn(n),s=[];e:{var c=mi.get(e);if(c!==void 0){var l=Bn,u=e;switch(e){case`keypress`:if(Fn(n)===0)break e;case`keydown`:case`keyup`:l=ir;break;case`focusin`:u=`focus`,l=Yn;break;case`focusout`:u=`blur`,l=Yn;break;case`beforeblur`:case`afterblur`:l=Yn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=qn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Jn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=sr;break;case si:case ci:case li:l=Xn;break;case pi:l=cr;break;case`scroll`:case`scrollend`:l=Hn;break;case`wheel`:l=lr;break;case`copy`:case`cut`:case`paste`:l=Zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ar;break;case`submit`:l=or;break;case`toggle`:case`beforetoggle`:l=ur}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Dn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==bn&&(u=n.relatedTarget||n.fromElement)&&(Pt(u)||u[Et]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Pt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=qn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ar,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:It(c),h=l==null?u:It(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Pt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?te(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?It(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Ar;else if(wr(c)){if(jr)_=Br;else{_=Rr;var v=Lr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&hn(r.elementType)&&(_=Ar):_=zr;if(_&&=_(e,r)){Tr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?It(r):window,e){case`focusin`:(wr(v)||v.contentEditable===`true`)&&(Zr=v,Qr=r,$r=null);break;case`focusout`:$r=Qr=Zr=null;break;case`mousedown`:ei=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ei=!1,ti(s,n,i);break;case`selectionchange`:if(Xr)break;case`keydown`:case`keyup`:ti(s,n,i)}var y;if(fr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else br?vr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(hr&&n.locale!==`ko`&&(br||b!==`onCompositionStart`?b===`onCompositionEnd`&&br&&(y=Pn()):(jn=i,Mn=`value`in jn?jn.value:jn.textContent,br=!0)),v=Jf(r,b),0<v.length&&(b=new Qn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=yr(n),y!==null&&(b.data=y)))),(y=mr?xr(e,n):Sr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Qn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Dn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Dn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Dn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Dn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&dn(e,``+r);else return;break;case`className`:Yt(e,`class`,r);break;case`tabIndex`:Yt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Yt(e,n,r);break;case`style`:mn(e,r,o);return;case`data`:if(t!==`object`){Yt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=yn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=vn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Jt(e,`popover`,r);break;case`xlinkActuate`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Jt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=gn.get(n)||n,Jt(e,n,r);else return}L=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:mn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)dn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=yn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Vt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Tt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}L=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Jt(e,n,r)}return}L=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}on(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&cn(e,!!r,n,!0):cn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}un(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(hn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(L=!0),o=m;break;case`name`:m!==f&&(L=!0),a=m;break;case`checked`:m!==f&&(L=!0),u=m;break;case`defaultChecked`:m!==f&&(L=!0),d=m;break;case`value`:m!==f&&(L=!0),s=m;break;case`defaultValue`:m!==f&&(L=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}an(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(L=!0),p=o;break;case`defaultValue`:o!==l&&(L=!0),c=o;break;case`multiple`:o!==l&&(L=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?cn(e,!!n,n?[]:``,!1):cn(e,!!n,t,!0)):cn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(L=!0),p=a;break;case`defaultValue`:a!==o&&(L=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}ln(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(L=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(hn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[wt]=r,n[Tt]=t,np(n,e,t),Rt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[jt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Pt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=te(n,a,w),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=te(r,a,w),t===null?t=!1:(h(t,!0,ee,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Nt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[jt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===yn&&(e.onclick=null),Nt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Nt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=P.d;P.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ft(e);t!==null&&t.tag===5&&t.type===`form`?rc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=rn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Rt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+rn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+rn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+rn(n.imageSizes)+`"]`)):i+=`[href="`+rn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Mt]=!0,o.onload=o.onerror=function(){zt(o)}),Rt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+rn(r)+`"][href="`+rn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Rt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Lt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Rt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Te.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Lt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Lt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Lt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+rn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Mt]){r.loading=1;return}}else t=e.createElement(`link`),t[Mt]=!0,t.onload=t.onerror=zt.bind(null,t),np(t,`link`,n),Rt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+rn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+rn(n.href)+`"]`);if(r)return t.instance=r,Rt(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Rt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Rt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Rt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Rt(a),a):(r=n,(a=vm.get(o))&&(r=T({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Rt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[jt]||a[wt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Rt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Rt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:A,Provider:null,Consumer:null,_currentValue:ve,_currentValue2:ve,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pt(0),this.hiddenUpdates=pt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ni(3,null,null,t),e.current=a,a.stateNode=e,t=Ma(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ho(a),e}function uh(e){return e?e=ji:ji}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=_o(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=vo(e,r,t),n!==null&&(Pd(n,e,t),yo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Oi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=yt(t);var n=Oi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=2,yh(e,t,n,r)}finally{P.p=a,N.T=i}}function vh(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=8,yh(e,t,n,r)}finally{P.p=a,N.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ft(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=st(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-et(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=He()+500,Df(0,!1))}}break;case 31:case 13:s=Oi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=xn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Pt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ue()){case We:return 2;case Ge:return 8;case Ke:case qe:return 32;case Je:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ft(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Pt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,St(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,St(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);bn=r,n.target.dispatchEvent(r),bn=null}else return t=Ft(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ft(n);a!==null&&(e.splice(t,3),t-=3,tc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Tt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Tt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Et]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=xt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));P.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:N,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{Ze=Jh.inject(qh),Qe=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=wc,s=Tc,c=Ec;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Et]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function v(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:_(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var y=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},b=e=>{let t=y(e);return t.charAt(0).toUpperCase()+t.slice(1)},x=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},S={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function C(e){return e!=null}function ee(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??S.width,a=e.size??e.height??S.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?x(...c):x(`lucide`,...s,...c),u=t.strokeWidth??S[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??S.width)/Number(t.size??t.width??S.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(S).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&C(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&C(t.width)&&{[r(`width`)]:t.width},...`height`in t&&C(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function w(e,t={}){return ee(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var te=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},T=c(u(),1),ne=(0,T.createContext)({}),re=()=>(0,T.useContext)(ne),ie=(0,T.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:v=``}=re()??{},y=te(d),[b,S,C=[]]=w(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:x(v,s),hasA11yProp:y,attributes:d});return(0,T.createElement)(b,{ref:f,...S},[...C.map(([e,t])=>(0,T.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function E(e,t=[],n=[]){let r=typeof e==`string`?v(e,t,n):e,i=(0,T.forwardRef)(({className:e,...t},n)=>(0,T.createElement)(ie,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=b(r.name)),i}var D={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};D.node;var O=E(D),k={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};k.node;var A=E(k),ae={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M8 13h.01`,key:`1sbv64`}],[`path`,{d:`M12 13h.01`,key:`y0uutt`}],[`path`,{d:`M16 13h.01`,key:`wip0gl`}],[`path`,{d:`M8 17h.01`,key:`p3bg7i`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M16 17h.01`,key:`ql8jdd`}]]};ae.node;var j=E(ae),M={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]};M.node;var oe=E(M),se={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};se.node;var ce=E(se),le={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};le.node;var ue=E(le),de={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};de.node;var fe=E(de),pe={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`M15 3v18`,key:`14nvp0`}]],aliases:[`panels-left-right`]};pe.node;var me=E(pe),he={name:`focus`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}],[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}]]};he.node;var ge=E(he),_e={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]};_e.node;var N=E(_e),P={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};P.node;var ve=E(P),ye={name:`mail`,size:24,node:[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]};ye.node;var be=E(ye),xe={name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]};xe.node;var Se=E(xe),F={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};F.node;var Ce=E(F),we={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};we.node;var Te=E(we),Ee={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Ee.node;var De=E(Ee),Oe=c(g(),1),ke=`# Works in the 1950s.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-001"
title = "さくら並木"
author = "高橋真琴"
start = "1957"
end = ""
date_basis = "book"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-001.png"
cover_source = "https://www.amazon.co.jp/dp/4778030230"
cover_image_url = "https://m.media-amazon.com/images/I/51Dt1aaYRnL._SY385_.jpg"
chapters = []
cover_edition = "完全復刻版「パリー東京」「さくら並木」・小学館クリエイティブ（2006）"

[[works.links]]
url = "http://supekuri.shop-pro.jp/?pid=152440321"
label = "すぺくり古本舎"
category = "shop"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4778030230"
label = "Amazon"
category = "shop"

[works.original]
title = "さくら並木"
author = "高橋真琴"
start = "1957"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
summary = "http://supekuri.shop-pro.jp/?pid=152440321, mdrk"
links = "[\\"http://supekuri.shop-pro.jp/?pid=152440321\\"]"

[works.debut]
status = "not_applicable"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "貸本単行本「痛快漫画文庫46」。雑誌連載ではないため初出雑誌号・発売日は該当なし。原表の1957年は暫定保持。2006年復刻版の発売日を初出日には使わない。"
sources = [ "https://ci.nii.ac.jp/ncid/BA80036920", "https://www.shogakukan.co.jp/books/77803023" ]

[works.sources]
debut_notes = [ "https://ci.nii.ac.jp/ncid/BA80036920", "https://www.shogakukan.co.jp/books/77803023" ]
`,Ae=`# Works in the 1960s.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-002"
title = "ふたりの花物語"
author = "竹本みつる"
start = "1963-05"
end = ""
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "1963年5月号 別冊付録"
issue_end = ""
volumes = ""
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = "X"
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = "O"
cover = "covers/work-002.png"
cover_source = "https://ameblo.jp/manga-bookshelf/image-12450874907-15095113243.html"
cover_image_url = "https://stat.ameba.jp/user_images/20220330/09/manga-bookshelf/a7/26/j/o0788108615095113243.jpg?caw=1125"
chapters = []
cover_edition = "ふたりの花物語・竹本みつる・ブログ掲載の書影（紫色装丁）"

[[works.links]]
url = "https://ameblo.jp/manga-bookshelf/entry-12450874907.html"
label = "manga-bookshelf"
category = "review"

[works.original]
title = "ふたりの花物語"
author = "竹本みつる"
start = "1963"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
summary = "https://ameblo.jp/manga-bookshelf/entry-12450874907.html"
links = "[\\"https://ameblo.jp/manga-bookshelf/entry-12450874907.html\\"]"

[works.debut]
status = "issue_confirmed"
issue_date = "1963-05"
release_date = ""
checked_at = "2026-12-13"
notes = "1963年5月号付録版を対象とする。同名の貸本単行本とは描き直しの別版。実際の発売月日は未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/gallery.html" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/gallery.html" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/gallery.html" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/gallery.html" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/gallery.html" ]

[[works]]
id = "work-003"
title = "ガラスの城"
author = "わたなべまさこ"
start = "1969-01"
end = "1970"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "1969年3号（1月26日号）"
issue_end = ""
volumes = "8"
chapter_count = ""
collection = ""
summary = "イギリスで貧しく暮らす姉妹。姉が貴族の娘であると知った妹は、その身分を奪おうとする。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-003.png"
cover_source = "https://mangal-db.com/manga/garasu-no-shiro"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1812/9784834271812.jpg?_ex=300x300"
links = []
chapters = []

[works.original]
title = "ガラスの城"
author = "わたなべまさこ"
start = "1969"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = ""
end = "1970"
issue_end = ""
chapter_count = ""
collection = ""
summary = "kindle ari, suruga:3100"

[works.debut]
status = "issue_confirmed"
issue_date = "1969-01-26"
release_date = ""
checked_at = "2026-12-13"
notes = "作家作品目録で開始3号の号標日1月26日を確認。発売日は未確認であり、1969年1月の実売とは断定しない。"
sources = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html", "https://kotobank.jp/word/がらすの城-3225724" ]

[works.sources]
debut_notes = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html", "https://kotobank.jp/word/がらすの城-3225724" ]
start = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
issue_start = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
magazine_label = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
summary = [ "https://mangal-db.com/manga/garasu-no-shiro" ]
`,je=`# Works in the 1970s.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-004"
title = "シークレット・ラブ"
author = "矢代まさこ"
start = "1970-11"
end = ""
date_basis = "issue"
magazine = "mag-02"
magazine_label = "デラックスマーガレット"
issue_start = "11月冬の号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "シークレット・ラブ"
summary = ""
notes = ""
publication_details = ""
romance = "O"
protagonist = "O"
adult = "X"
verified = "O"
scan = "O"
owned = "O"
read = "O"
cover = "covers/work-004.png"
cover_source = "https://www.amazon.co.jp/dp/B000J8PYR2"
cover_image_url = "https://m.media-amazon.com/images/I/51EUpsM6+FL._SY445_SX342_ML2_.jpg"
chapters = []
cover_edition = "シークレット・ラブ・サンコミックス／矢代まさこ名作シリーズ（1978）"

[[works.links]]
url = "https://tokami.hatenablog.com/entry/20100718/p1"
label = "tokami.hatenablog.com"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B000J8PYR2"
label = "Amazon"
category = "shop"

[works.original]
title = "シークレット・ラブ"
author = "矢代まさこ"
start = "1970-11"
date_basis = "issue"
magazine = "mag-02"
magazine_label = "デラックスマーガレット"
issue_start = "11月冬の号"

[works.debut]
status = "issue_confirmed"
issue_date = "1970-11"
release_date = ""
checked_at = "2026-12-13"
notes = "デラックスマーガレット昭和45年11月冬の号。1978年の単行本刊行と区別。実際の発売月日は未確認。"
sources = [ "https://tokami.hatenablog.com/entry/20100718/p1" ]

[works.sources]
debut_notes = [ "https://tokami.hatenablog.com/entry/20100718/p1" ]
start = [ "https://tokami.hatenablog.com/entry/20100718/p1" ]
issue_start = [ "https://tokami.hatenablog.com/entry/20100718/p1" ]
magazine_label = [ "https://tokami.hatenablog.com/entry/20100718/p1" ]

[[works]]
id = "work-005"
title = "マリア"
author = "上村一夫"
start = "1971-09"
end = "1972"
date_basis = "issue"
magazine = "mag-28"
magazine_label = "漫画アクション"
issue_start = "1971年9月2日号"
issue_end = ""
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = "?"
protagonist = "X"
adult = "X"
verified = "X"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-005.png"
cover_source = "https://www.amazon.co.jp/dp/B00AOJIEC8"
cover_image_url = "https://m.media-amazon.com/images/I/713jIWpzrDL._SY385_.jpg"
chapters = []
cover_edition = "マリア 上・マンガの金字塔／グループ・ゼロ・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B00AOJIEC8"
label = "Amazon"
category = "shop"

[works.original]
title = "マリア"
author = "上村一夫"
start = "1971"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1971-09-02"
release_date = ""
checked_at = "2026-12-13"
notes = "作者公式の作品情報で初出誌と開始号を確認。9月2日は号標日であり、発売日としては採用しない。"
sources = [ "https://kamimurakazuo.com/book/maria/" ]

[works.sources]
debut_notes = [ "https://kamimurakazuo.com/book/maria/" ]
start = [ "https://kamimurakazuo.com/book/maria/" ]
issue_start = [ "https://kamimurakazuo.com/book/maria/" ]
magazine_label = [ "https://kamimurakazuo.com/book/maria/" ]

[[works]]
id = "work-006"
title = "白い部屋のふたり"
author = "山岸凉子"
start = "1971-02"
end = ""
date_basis = "issue"
magazine = "mag-27"
magazine_label = "りぼんコミック"
issue_start = "1971年2月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "白い部屋のふたり"
summary = ""
notes = "blog blog\\n雑誌　「クレア」　の1992年9月号のＴＨＥ少女マンガ！！特集のインタビュー中で、作者　山岸　凉子氏　がちょっと触れています。\\nあれもね、実は、男同士のつもりで描いたんですよ。ネーム　(映画で言う絵コンテ)　の段階ではオトコだったが、編集部のＯＫが貰えず女同士にしてやっとＯＫが出たとかどこかで言っていたと思います。\\n昔からハッピーエンドが少ない作家さんですね。"
publication_details = ""
romance = "O"
protagonist = "O"
adult = "X"
verified = "O"
scan = "あり"
owned = "O"
read = "O"
cover = "covers/work-006.png"
cover_source = "https://goido.himegimi.jp/comics/HC-20.html"
cover_image_url = "https://goido.himegimi.jp/comics/images/HC_20_cover.jpg"
chapters = []
cover_edition = "白い部屋のふたり・花とゆめコミックス再刊版（1975）"

[[works.links]]
url = "https://frostmoon.sakura.ne.jp/diary/archives/5394"
label = "Frost Moon Project"
category = "review"

[works.original]
title = "白い部屋のふたり"
author = "山岸凉子"
start = "1971-02"
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "2"

[works.debut]
status = "issue_confirmed"
issue_date = "1971-02"
release_date = ""
checked_at = "2026-12-13"
notes = "原表の「りぼん」を「りぼんコミック」に修正。古書店の1971/02/01は号標日との区別がつかないため実売日には採用しない。"
sources = [ "https://mangaseek.net/work/61301.html", "https://frostmoon.sakura.ne.jp/diary/archives/5394", "https://www.suruga-ya.jp/product/detail/ZNAWO29690" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/61301.html", "https://frostmoon.sakura.ne.jp/diary/archives/5394", "https://www.suruga-ya.jp/product/detail/ZNAWO29690" ]
start = [ "https://mangaseek.net/work/61301.html" ]
issue_start = [ "https://mangaseek.net/work/61301.html" ]
magazine_label = [ "https://mangaseek.net/work/61301.html" ]
author = [ "https://goido.himegimi.jp/comics/HC-20.html" ]

[[works]]
id = "work-007"
title = "ふたりぽっち"
author = "池田理代子"
start = "1971"
end = ""
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "23"
issue_end = "27"
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = "blog"
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = "電子あり"
owned = "O"
read = "O"
cover = "covers/work-007.png"
cover_source = "https://www.amazon.co.jp/dp/B0719W9P22"
cover_image_url = "https://m.media-amazon.com/images/I/9139j9dMCiL._SY385_.jpg"
chapters = []
cover_edition = "ふたりぽっち・フェアベルコミックス・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B0719W9P22"
label = "Amazon"
category = "shop"

[works.original]
title = "ふたりぼっち"
author = "池田理代子"
start = "1971"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "23"

[works.debut]
status = "issue_confirmed"
issue_date = "1971"
release_date = ""
checked_at = "2026-12-13"
notes = "題名は「ふたりぽっち」。原表の濁点を半濁点に修正。週刊マーガレット1971年23〜27号。1971/10/20は単行本の日付であり初出には使わない。実際の発売月日は未確認。"
sources = [ "https://reigh23.blog24.fc2.com/blog-entry-77.html", "https://www.suruga-ya.com/ja/product/502012841" ]

[works.sources]
debut_notes = [ "https://reigh23.blog24.fc2.com/blog-entry-77.html", "https://www.suruga-ya.com/ja/product/502012841" ]
start = [ "https://reigh23.blog24.fc2.com/blog-entry-77.html" ]
issue_start = [ "https://reigh23.blog24.fc2.com/blog-entry-77.html" ]
magazine_label = [ "https://reigh23.blog24.fc2.com/blog-entry-77.html" ]
title = [ "https://www.suruga-ya.com/ja/product/502012841" ]

[[works]]
id = "work-008"
title = "摩耶の葬列"
author = "一条ゆかり"
start = "1972-07"
end = ""
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "1972年7月号 別冊付録"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "摩耶の葬列"
summary = "夏の別荘で一家に相次ぐ死と、謎めいた少女マヤ。レイナはマヤに惹かれながら、家族をめぐる秘密に近づいていく。"
notes = "blog\\n巻末の著者インタビューによると\\n当初横溝正史系のミステリーを構想し最後まで考えてみたところ描きたくないようなじめじめした話になったので“ちょっとレズビアンっぽい話”にしてみた"
publication_details = ""
romance = "?"
protagonist = "O"
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-008.png"
cover_source = "https://mangal-db.com/manga/maya-no-souretsu"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/0861/08618393.jpg?_ex=200x200"
links = []
chapters = []

[works.original]
title = "摩耶の葬列"
author = "一条ゆかり"
start = "1972-07"
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "7別冊ふろく"

[works.debut]
status = "issue_confirmed"
issue_date = "1972-07"
release_date = ""
checked_at = "2026-12-13"
notes = "付録の現物商品情報で掲載号を確認。商品欄の1972/07/01は実売日と断定しない。"
sources = [ "https://www.suruga-ya.jp/product/detail/WO11107" ]

[works.sources]
debut_notes = [ "https://www.suruga-ya.jp/product/detail/WO11107" ]
start = [ "https://www.suruga-ya.jp/product/detail/WO11107" ]
issue_start = [ "https://www.suruga-ya.jp/product/detail/WO11107" ]
magazine_label = [ "https://www.suruga-ya.jp/product/detail/WO11107" ]
summary = [ "https://mangal-db.com/manga/maya-no-souretsu" ]

[[works]]
id = "work-009"
title = "ベルサイユのばら"
author = "池田理代子"
start = "1972-04"
end = "1973"
date_basis = "release"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "1972年21号（5月21日号）"
issue_end = ""
volumes = "10"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = "？"
protagonist = "X"
adult = "X"
verified = "O"
scan = "あり"
owned = "O"
read = "O"
cover = "covers/work-009.png"
cover_source = "https://mangal-db.com/manga/onii-sama-e"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1062/9784088501062_1_2.jpg?_ex=300x300"
links = []
chapters = []

[works.original]
title = "ベルサイユのばら"
author = "池田理代子"
start = "1972"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = ""

[works.debut]
status = "release_confirmed"
issue_date = "1972-05-21"
release_date = "1972-04"
checked_at = "2026-12-13"
notes = "集英社公式の連載期間が1972年4月開始と明記。号標の5月21日と実売月を区別。日までは確認できていない。"
sources = [ "https://www.shueisha.co.jp/pickup/10362/", "https://mangaseek.net/work/562.html", "https://teapot.lib.ocha.ac.jp/record/40849/files/p.26-33.pdf" ]

[works.sources]
debut_notes = [ "https://www.shueisha.co.jp/pickup/10362/", "https://mangaseek.net/work/562.html", "https://teapot.lib.ocha.ac.jp/record/40849/files/p.26-33.pdf" ]
start = [ "https://www.shueisha.co.jp/pickup/10362/" ]
issue_start = [ "https://mangaseek.net/work/562.html", "https://teapot.lib.ocha.ac.jp/record/40849/files/p.26-33.pdf" ]
magazine_label = [ "https://mangaseek.net/work/562.html", "https://teapot.lib.ocha.ac.jp/record/40849/files/p.26-33.pdf" ]
release_date = [ "https://www.shueisha.co.jp/pickup/10362/" ]

[[works]]
id = "work-010"
title = "ゆれる早春"
author = "池田理代子"
start = "1973"
end = ""
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "21"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-010.png"
cover_source = "https://www.amazon.co.jp/dp/B00IHRNJJW"
cover_image_url = "https://m.media-amazon.com/images/I/71nAEvizhkL._SY385_.jpg"
chapters = []
cover_edition = "ゆれる早春・フェアベルコミックス・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B00IHRNJJW"
label = "Amazon"
category = "shop"

[works.original]
title = "ゆれる早春"
author = "池田理代子"
start = "1973"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "21"

[works.debut]
status = "partial"
issue_date = "1973"
release_date = ""
checked_at = "2026-12-13"
notes = "作品と1973年掲載は独立資料で確認。原表の開始21号については現物目次・発売日を引き続き確認する。"
sources = [ "https://mangaseek.net/work/66692.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/66692.html" ]

[[works]]
id = "work-011"
title = "アリエスの乙女たち"
author = "里中満智子"
start = "1973"
end = ""
date_basis = "issue"
magazine = "mag-11"
magazine_label = "週刊少女フレンド"
issue_start = "1973年33号"
issue_end = ""
volumes = "8"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-011.png"
cover_source = "https://www.amazon.co.jp/dp/B0H61QQ5Z6"
cover_image_url = "https://m.media-amazon.com/images/I/71KwAC7CxwL._SY385_.jpg"
chapters = []
cover_edition = "アリエスの乙女たち 第1巻・コルク・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B0H61QQ5Z6"
label = "Amazon"
category = "shop"

[works.original]
title = "アリエスの乙女たち"
author = "里中満智子"
start = "1973"
date_basis = "issue"
magazine = "mag-11"
magazine_label = "週刊少女フレンド"
issue_start = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1973"
release_date = ""
checked_at = "2026-12-13"
notes = "作家作品リストと小学館デジタル大辞泉プラスが開始33号で一致。実際の発売月日は未確認。"
sources = [ "https://blog-imgs-174.fc2.com/s/a/t/satonakamachiko/20240501121749d31.html", "https://kotobank.jp/word/ありえすの乙女たち-693227" ]

[works.sources]
debut_notes = [ "https://blog-imgs-174.fc2.com/s/a/t/satonakamachiko/20240501121749d31.html", "https://kotobank.jp/word/ありえすの乙女たち-693227" ]
start = [ "https://blog-imgs-174.fc2.com/s/a/t/satonakamachiko/20240501121749d31.html" ]
issue_start = [ "https://blog-imgs-174.fc2.com/s/a/t/satonakamachiko/20240501121749d31.html" ]
magazine_label = [ "https://blog-imgs-174.fc2.com/s/a/t/satonakamachiko/20240501121749d31.html" ]

[[works]]
id = "work-012"
title = "青い鳥飛ばそ!"
author = "福原ヒロ子"
start = "1973"
end = "1973"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "28"
issue_end = "43"
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-012.png"
cover_source = "https://www.amazon.co.jp/dp/B00007CFSI"
cover_image_url = "https://m.media-amazon.com/images/I/91TvZfcwmlL._SX445_.jpg"
chapters = []
cover_edition = "青い鳥飛ばそ! 第1巻「愛と憎しみの出会いの巻」・セブンティーンコミックス／集英社（2冊セット画像の左側）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B00007CFSI"
label = "Amazon"
category = "shop"

[works.original]
title = "青い鳥飛ばそ!"
author = "福原ヒロ子"
start = "1973"
end = "1973"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "28"
issue_end = "43"
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "作品と作者は書誌・作家紹介で確認。原表の1973年28号開始は独立した初出目次が見つからず暫定保持。"
sources = [ "https://bgm.tv/person/39080" ]

[works.sources]
debut_notes = [ "https://bgm.tv/person/39080" ]

[[works]]
id = "work-013"
title = "花のようなリリベット"
author = "わたなべまさこ"
start = "1973"
end = "1974"
date_basis = "issue"
magazine = "mag-11"
magazine_label = "週刊少女フレンド"
issue_start = "1973年50号"
issue_end = "2"
volumes = "短"
chapter_count = ""
collection = "花のようなリリベット"
summary = "寄宿学校の少女エンジェルは、美しい転入生リリベットに心を奪われる。その出会いの後、学園には不穏な出来事が起こり始める。"
notes = ""
publication_details = ""
romance = "O"
protagonist = "O"
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-013.png"
cover_source = "https://mangal-db.com/manga/hana-no-youna-lilibeth"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/rakutenkobo-ebooks/cabinet/5167/2000012265167.jpg?_ex=300x300"
chapters = []

[[works.links]]
url = "http://frostmoon.sakura.ne.jp/diary/archives/1780"
label = "Frost Moon Project"
category = "review"

[works.original]
title = "花のようなリリベット"
author = "わたなべまさこ"
start = "1973"
date_basis = "issue"
magazine = "mag-11"
magazine_label = "週刊少女フレンド"
issue_start = "50"
summary = "http://frostmoon.sakura.ne.jp/diary/archives/1780"
links = "[\\"http://frostmoon.sakura.ne.jp/diary/archives/1780\\"]"

[works.debut]
status = "issue_confirmed"
issue_date = "1973"
release_date = ""
checked_at = "2026-12-13"
notes = "明治大学米沢嘉博記念図書館の展示資料が1973年50号開始と明記。実際の発売月日は未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/archives/exh-kaikimanga/exh-kaikimanga_archive_0.html" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/archives/exh-kaikimanga/exh-kaikimanga_archive_0.html" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/archives/exh-kaikimanga/exh-kaikimanga_archive_0.html" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/archives/exh-kaikimanga/exh-kaikimanga_archive_0.html" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/archives/exh-kaikimanga/exh-kaikimanga_archive_0.html" ]
summary = [ "https://mangal-db.com/manga/hana-no-youna-lilibeth" ]

[[works]]
id = "work-014"
title = "従姉ヴァレリア"
author = "福原ヒロ子"
start = "1974"
end = "1974"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "7"
issue_end = "21"
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-014.png"
cover_source = "https://www.amazon.co.jp/dp/B01EQOZ3CK"
cover_image_url = "https://m.media-amazon.com/images/I/91CyvhXMrvL._SY425_.jpg"
chapters = []
cover_edition = "従姉ヴァレリア 第1巻・ホラーM／ぶんか社・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01EQOZ3CK"
label = "Amazon"
category = "shop"

[works.original]
title = "従姉ヴァレリア"
author = "福原ヒロ子"
start = "1974"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "7"

[works.debut]
status = "conflict"
issue_date = "1974"
release_date = ""
checked_at = "2026-12-13"
notes = "原表の7号とBangumiの1号が不一致。同名短編と後続編を含む単行本の混同が疑われるが、確定資料がないため原表の7号を暫定保持。発売月は推定しない。"
sources = [ "https://bgm.tv/subject/360111", "https://eshita.jp/comics/shueisha/stc001/index.html" ]

[works.sources]
debut_notes = [ "https://bgm.tv/subject/360111", "https://eshita.jp/comics/shueisha/stc001/index.html" ]

[[works]]
id = "work-015"
title = "おにいさまへ…"
author = "池田理代子"
start = "1974"
end = "1974"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "12"
issue_end = "39"
volumes = "3"
chapter_count = ""
collection = ""
summary = "女子校に入学した奈々子は、選ばれた生徒だけの組織「ソロリティ」に推薦される。周囲の反感や少女たちとの複雑な関係に向き合う学園ドラマ。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-015.png"
cover_source = "https://mangal-db.com/manga/onii-sama-e"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/rakutenkobo-ebooks/cabinet/2120/2000002272120.jpg?_ex=300x300"
links = []
chapters = []

[works.original]
title = "おにいさまへ…"
author = "池田理代子"
start = "1974"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット"
issue_start = "12"

[works.debut]
status = "issue_confirmed"
issue_date = "1974"
release_date = ""
checked_at = "2026-12-13"
notes = "1974年12号開始を確認。12号を12月とは解釈しない。実際の発売月日は未確認。"
sources = [ "https://www.yominoma.jp/details/544", "https://www.cdjapan.co.jp/product/PIBA-3140" ]

[works.sources]
debut_notes = [ "https://www.yominoma.jp/details/544", "https://www.cdjapan.co.jp/product/PIBA-3140" ]
start = [ "https://www.yominoma.jp/details/544" ]
issue_start = [ "https://www.yominoma.jp/details/544" ]
magazine_label = [ "https://www.yominoma.jp/details/544" ]
summary = [ "https://mangal-db.com/manga/onii-sama-e" ]

[[works]]
id = "work-016"
title = "裸足のメイ"
author = "福原ヒロ子"
start = "1974"
end = "1974"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "31"
issue_end = "43"
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-016.png"
cover_source = "https://www.amazon.co.jp/dp/B0105ZQSZ0"
cover_image_url = "https://m.media-amazon.com/images/I/A1ug3l13BcL._SY385_.jpg"
chapters = []
cover_edition = "裸足のメイ・ぶんか社コミックス・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B0105ZQSZ0"
label = "Amazon"
category = "shop"

[works.original]
title = "裸足のメイ"
author = "福原ヒロ子"
start = "1974"
end = "1974"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "31"
issue_end = "43"
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "週刊セブンティーン掲載を確認。現在の電子配信レーベル「ホラーM」は初出誌とは扱わない。1974年31号開始と発売日は未確認。"
sources = [ "https://www.yominoma.jp/details/5623", "https://mediaarts-db.artmuseums.go.jp/id/C280150" ]

[works.sources]
debut_notes = [ "https://www.yominoma.jp/details/5623", "https://mediaarts-db.artmuseums.go.jp/id/C280150" ]
magazine_label = [ "https://www.yominoma.jp/details/5623" ]

[[works]]
id = "work-017"
title = "天使の園"
author = "庄司陽子"
start = "1975-06"
end = ""
date_basis = "issue"
magazine = "mag-11"
magazine_label = "週刊少女フレンド"
issue_start = "6月25日号増刊"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "愛のあらし"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-017.png"
cover_source = "https://ebookstore.sony.jp/title/00548172/"
cover_image_url = "https://ebookstore.sony.jp/photo/BT00005481/BT000054817200100101_XLARGE.jpg"
chapters = []
cover_edition = "収録短編集「愛のあらし」・講談社電子版"

[[works.links]]
url = "https://ebookstore.sony.jp/title/00548172/"
label = "Reader Store"
category = "shop"

[works.original]
title = "天使の園"
author = "庄司陽子"
start = "1975-06"
end = ""
date_basis = "issue"
magazine = "mag-11"
magazine_label = "週刊少女フレンド"
issue_start = "6月25日号増刊"
issue_end = ""
chapter_count = ""
collection = "愛のあらし"
summary = "悪役として院長とルームメイトで「同性愛」登場"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "電子書店の版元紹介で「愛のあらし」に対象短編「天使の園」が収録されることを確認。同じ本の表題作の初出と対象短編の初出は別で、原表の1975年6月25日号増刊は未確認。"
sources = [ "https://ebookstore.sony.jp/title/00548172/" ]

[works.sources]
debut_notes = [ "https://ebookstore.sony.jp/title/00548172/" ]
collection = [ "https://ebookstore.sony.jp/title/00548172/" ]

[[works]]
id = "work-018"
title = "聖アリス帝国"
author = "美内すずえ"
start = "1976-07"
end = "1978"
date_basis = "release"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "1976年9月号（創刊号）"
issue_end = "7、8"
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = "O"
protagonist = "X"
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-018.png"
cover_source = "https://mangal-db.com/manga/saint-alice-teikoku"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3623/9784592883623.gif?_ex=200x200"
links = []
chapters = []
cover_edition = "美内すずえ傑作選2・白泉社文庫（1996）"

[works.original]
title = "聖アリス帝国"
author = "美内すずえ"
start = "1976-01"
date_basis = "issue"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "1"
summary = "コメディ。变化（へんげ）は主人公に恋。裸に赤面する場面ある。男装モチーフ。主人公は男装の变化すき（正体知らず）。"

[works.debut]
status = "release_confirmed"
issue_date = "1976-09"
release_date = "1976-07-28"
checked_at = "2026-12-13"
notes = "LaLa創刊1976年9月号に第一話「空飛ぶ黄色いリンゴ」を掲載。白泉社公式発表が創刊日1976年7月28日を確認。原表の1月号を修正。"
sources = [ "https://comich.vivian.jp/mg/lala/1976/lala197609.php", "https://mangaseek.net/work/6880.html", "https://ndlsearch.ndl.go.jp/books/R100000002-I000000029087", "https://prtimes.jp/main/html/rd/p/000001568.000046848.html" ]

[works.sources]
debut_notes = [ "https://comich.vivian.jp/mg/lala/1976/lala197609.php", "https://mangaseek.net/work/6880.html", "https://ndlsearch.ndl.go.jp/books/R100000002-I000000029087", "https://prtimes.jp/main/html/rd/p/000001568.000046848.html" ]
start = [ "https://prtimes.jp/main/html/rd/p/000001568.000046848.html" ]
issue_start = [ "https://comich.vivian.jp/mg/lala/1976/lala197609.php" ]
magazine_label = [ "https://comich.vivian.jp/mg/lala/1976/lala197609.php" ]
release_date = [ "https://prtimes.jp/main/html/rd/p/000001568.000046848.html" ]

[[works]]
id = "work-019"
title = "孔雀の微笑"
author = "イケスミチエコ"
start = "1976"
end = "1977"
date_basis = "issue"
magazine = "mag-01"
magazine_label = "月刊プリンセス"
issue_start = ""
issue_end = ""
volumes = "3"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-019.png"
cover_source = "https://www.amazon.co.jp/dp/B00HWMWPSE"
cover_image_url = "https://m.media-amazon.com/images/I/81PGZ+rW8ML._SY425_.jpg"
chapters = []
cover_edition = "孔雀の微笑 第1巻・オフィス漫・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B00HWMWPSE"
label = "Amazon"
category = "shop"

[works.original]
title = "孔雀の微笑"
author = "イケスミチエコ"
start = "1976"
date_basis = "issue"
magazine = "mag-01"
magazine_label = "月刊プリンセス"
issue_start = ""

[works.debut]
status = "partial"
issue_date = "1976"
release_date = ""
checked_at = "2026-12-13"
notes = "1976年プリンセス掲載は確認できるが、4月号の目次だけでは開始号と断定できない。開始号・発売日は未確認。"
sources = [ "https://www.yominoma.jp/details/8126", "https://jp.mercari.com/shops/product/2JQbPodSSiFSHTrJVf3axR" ]

[works.sources]
debut_notes = [ "https://www.yominoma.jp/details/8126", "https://jp.mercari.com/shops/product/2JQbPodSSiFSHTrJVf3axR" ]

[[works]]
id = "work-020"
title = "アーちゃんの思い人"
author = "篠有紀子"
start = "1978-05"
end = ""
date_basis = "release"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "1978年7月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "フレッシュグリーンの季節"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-020.png"
cover_source = "https://goido.himegimi.jp/comics/HC-177.html"
cover_image_url = "https://goido.himegimi.jp/comics/images/HC_177_cover.jpg"
links = []
chapters = []
cover_edition = "収録短編集「フレッシュグリーンの季節」・花とゆめコミックス"

[works.original]
title = "アーちゃんの思い人"
author = "篠有紀子"
start = "1978-07"
date_basis = "issue"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "7"
summary = "kindle"

[works.debut]
status = "release_confirmed"
issue_date = "1978-07"
release_date = "1978-05-24"
checked_at = "2026-12-13"
notes = "期次目次で作品と明示された発売日を確認。収録短編集は別作品の表題。"
sources = [ "https://comich.vivian.jp/mg/lala/1978/lala197807.php", "https://comich.vivian.jp/cr/sa/shino_yukiko.php", "https://manba.co.jp/themes/161662" ]

[works.sources]
debut_notes = [ "https://comich.vivian.jp/mg/lala/1978/lala197807.php", "https://comich.vivian.jp/cr/sa/shino_yukiko.php", "https://manba.co.jp/themes/161662" ]
start = [ "https://comich.vivian.jp/mg/lala/1978/lala197807.php" ]
issue_start = [ "https://comich.vivian.jp/mg/lala/1978/lala197807.php" ]
magazine_label = [ "https://comich.vivian.jp/mg/lala/1978/lala197807.php" ]
release_date = [ "https://comich.vivian.jp/mg/lala/1978/lala197807.php" ]
collection = [ "https://goido.himegimi.jp/comics/HC-177.html" ]

[[works]]
id = "work-021"
title = "真紅に燃ゆ"
author = "福原ヒロ子"
start = "1979"
end = "1979"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "19"
issue_end = "53"
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-021.png"
cover_source = "https://www.amazon.co.jp/dp/B01EQOZ3SO"
cover_image_url = "https://m.media-amazon.com/images/I/91Z0QVZH+LL._SY385_.jpg"
chapters = []
cover_edition = "真紅に燃ゆ 第1巻・ホラーM／ぶんか社・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01EQOZ3SO"
label = "Amazon"
category = "shop"

[works.original]
title = "真紅に燃ゆ"
author = "福原ヒロ子"
start = "1979"
end = "1979"
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "19"
issue_end = "53"
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "1979年7月24日号の現物出品に掲載を確認。ただし途中の掲載号であり、原表の開始19号の根拠にはしない。実売日は未確認。"
sources = [ "https://jp.mercari.com/item/m95784282484", "https://mediaarts-db.artmuseums.go.jp/id/C280156" ]

[works.sources]
debut_notes = [ "https://jp.mercari.com/item/m95784282484", "https://mediaarts-db.artmuseums.go.jp/id/C280156" ]
magazine_label = [ "https://jp.mercari.com/item/m95784282484" ]

[[works]]
id = "work-022"
title = "アルトの声の少女"
author = "篠有紀子"
start = "1979-09"
end = "1980-12"
date_basis = "release"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "1979年11月号"
issue_end = "12"
volumes = "3"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = "X"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-022.png"
cover_source = "https://goido.himegimi.jp/comics/HC-203.html"
cover_image_url = "https://goido.himegimi.jp/comics/images/HC_203_cover.jpg"
links = []
chapters = []
cover_edition = "アルトの声の少女 1・花とゆめコミックス"

[works.original]
title = "アルトの声の少女"
author = "篠有紀子"
start = "1979-04"
date_basis = "issue"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "4"

[works.debut]
status = "release_confirmed"
issue_date = "1979-11"
release_date = "1979-09-22"
checked_at = "2026-12-13"
notes = "原表の1979年4月号は「フレッシュグリーンの季節」の開始号。対象作「アルトの声の少女」第一話は同年11月号。期次目次の発売日を採用。"
sources = [ "https://comich.vivian.jp/mg/lala/1979/lala197911.php", "https://comich.vivian.jp/cr/sa/shino_yukiko.php" ]

[works.sources]
debut_notes = [ "https://comich.vivian.jp/mg/lala/1979/lala197911.php", "https://comich.vivian.jp/cr/sa/shino_yukiko.php" ]
start = [ "https://comich.vivian.jp/mg/lala/1979/lala197911.php" ]
issue_start = [ "https://comich.vivian.jp/mg/lala/1979/lala197911.php" ]
magazine_label = [ "https://comich.vivian.jp/mg/lala/1979/lala197911.php" ]
release_date = [ "https://comich.vivian.jp/mg/lala/1979/lala197911.php" ]

[[works]]
id = "work-023"
title = "ひぐらしの森"
author = "内田善美"
start = "1979-08"
end = ""
date_basis = "issue"
magazine = "mag-04"
magazine_label = "ぶ～け"
issue_start = "8"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-023.png"
cover_source = "https://www.amazon.co.jp/dp/4088600029"
cover_image_url = "https://m.media-amazon.com/images/I/41Apu1fOfgL.jpg"
chapters = []
cover_edition = "ひぐらしの森・ぶーけコミックス／集英社"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4088600029"
label = "Amazon"
category = "shop"

[works.original]
title = "ひぐらしの森"
author = "内田善美"
start = "1979-08"
date_basis = "issue"
magazine = "mag-04"
magazine_label = "ぶ～け"
issue_start = "8"

[works.debut]
status = "issue_confirmed"
issue_date = "1979-08"
release_date = ""
checked_at = "2026-12-13"
notes = "単行本初出表示の転記と作品リストで1979年8月号を確認。実際の発売月日は未確認。"
sources = [ "https://www.ne.jp/asahi/workshop/ginkichi/list1.html", "https://leonocusto.blog66.fc2.com/blog-entry-573.html" ]

[works.sources]
debut_notes = [ "https://www.ne.jp/asahi/workshop/ginkichi/list1.html", "https://leonocusto.blog66.fc2.com/blog-entry-573.html" ]
start = [ "https://www.ne.jp/asahi/workshop/ginkichi/list1.html" ]
issue_start = [ "https://www.ne.jp/asahi/workshop/ginkichi/list1.html" ]
magazine_label = [ "https://www.ne.jp/asahi/workshop/ginkichi/list1.html" ]

[[works]]
id = "work-024"
title = "スキャンダルムーンは夜の夢"
author = "森川久美"
start = "1979-06"
end = ""
date_basis = "release"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "1979年8月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "レヴァンテの黒太子"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-024.png"
cover_source = "https://www.yodobashi.com/product/100000009002596997/"
cover_image_url = "https://image.yodobashi.com/product/100/000/009/002/596/997/100000009002596997_10204.jpg"
chapters = []
cover_edition = "スキャンダルムーンは夜の夢・竹書房文庫 MC1（書影の外側白余白を除去）"

[[works.links]]
url = "https://www.yodobashi.com/product/100000009002596997/"
label = "ヨドバシ"
category = "shop"

[works.original]
title = "スキャンダルムーンは夜の夢"
author = "森川久美"
start = "1979-08"
date_basis = "issue"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "8"
summary = "http://www1.linkclub.or.jp/~mya/books/bunko.htm"
links = "[\\"http://www1.linkclub.or.jp/~mya/books/bunko.htm\\"]"

[works.debut]
status = "release_confirmed"
issue_date = "1979-08"
release_date = "1979-06-23"
checked_at = "2026-12-13"
notes = "期次目次の発売日を採用。初出表記は「スキャンダル・ムーンは夜の夢」、ヴァレンチーノシリーズ第1作。"
sources = [ "https://comich.vivian.jp/mg/lala/1979/lala197908.php", "https://comich.vivian.jp/cr/ma/morikawa_kumi.php" ]

[works.sources]
debut_notes = [ "https://comich.vivian.jp/mg/lala/1979/lala197908.php", "https://comich.vivian.jp/cr/ma/morikawa_kumi.php" ]
start = [ "https://comich.vivian.jp/mg/lala/1979/lala197908.php" ]
issue_start = [ "https://comich.vivian.jp/mg/lala/1979/lala197908.php" ]
magazine_label = [ "https://comich.vivian.jp/mg/lala/1979/lala197908.php" ]
release_date = [ "https://comich.vivian.jp/mg/lala/1979/lala197908.php" ]
collection = [ "https://comich.vivian.jp/cr/ma/morikawa_kumi.php" ]
`,Me=`# Works in the 1980s.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-025"
title = "メデュウサ"
author = "山岸涼子"
start = "1980-01"
end = ""
date_basis = "issue"
magazine = "mag-18"
magazine_label = "SFマンガ大全集"
issue_start = "1980年1月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "メデュウサ"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-025.png"
cover_source = "https://www.amazon.co.jp/dp/4257916974"
cover_image_url = "https://m.media-amazon.com/images/I/517PNK3-b+L.jpg"
chapters = []
cover_edition = "メデュウサ・サンコミックス／朝日ソノラマ（1982）"

[[works.links]]
url = "https://frostmoon.sakura.ne.jp/diary/archives/1743"
label = "Frost Moon Project"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4257916974"
label = "Amazon"
category = "shop"

[works.original]
title = "メデュウサ"
author = "山岸涼子"
start = "1980"
end = ""
date_basis = "issue"
magazine = "mag-18"
magazine_label = "SFマンガ大全集"
issue_start = "1"
issue_end = ""
chapter_count = ""
collection = "メデュウサ"
summary = "恋愛っぽくなく象徴的なベッドシーン"

[works.debut]
status = "issue_confirmed"
issue_date = "1980-01"
release_date = ""
checked_at = "2026-12-13"
notes = "サンコミックス収録版の初出表示の転記がSFマンガ大全集1980年1月号と記録。号標年月を記録し、発売日は未確認。"
sources = [ "https://frostmoon.sakura.ne.jp/diary/archives/1743" ]

[works.sources]
debut_notes = [ "https://frostmoon.sakura.ne.jp/diary/archives/1743" ]
start = [ "https://frostmoon.sakura.ne.jp/diary/archives/1743" ]
issue_start = [ "https://frostmoon.sakura.ne.jp/diary/archives/1743" ]
magazine_label = [ "https://frostmoon.sakura.ne.jp/diary/archives/1743" ]

[[works]]
id = "work-026"
title = "海辺のカイン"
author = "樹村みのり"
start = "1980-06"
end = "1981-03"
date_basis = "issue"
magazine = "mag-13"
magazine_label = "月刊mimi"
issue_start = "1980年6月号"
issue_end = "3"
volumes = "1"
chapter_count = "5"
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-026.png"
cover_source = "https://www.amazon.co.jp/dp/4938844087"
cover_image_url = "https://m.media-amazon.com/images/I/51Vdbu+nXwL._SY385_.jpg"
cover_edition = "海辺のカイン・樹村みのり作品集 少女編／ヘルスワーク協会（1998）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4938844087"
label = "Amazon"
category = "shop"

[[works.chapters]]
date = "1980-06"
title = "第1話"
sources = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]

[[works.chapters]]
date = "1980-08"
title = "第2話"
sources = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]

[[works.chapters]]
date = "1980-11"
title = "第3話"
sources = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]

[[works.chapters]]
date = "1981-01"
title = "第4話"
sources = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]

[[works.chapters]]
date = "1981-03"
title = "第5話"
sources = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]

[works.original]
title = "海辺のカイン"
author = "樹村みのり"
start = "1980-06"
end = "1981-03"
date_basis = "issue"
magazine = "mag-13"
magazine_label = "月刊mimi"
issue_start = "6"
issue_end = "3"
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1980-06"
release_date = ""
checked_at = "2026-12-13"
notes = "作家作品目録がmimi1980年6・8・11月号、1981年1・3月号の全5回を記録。各月は号標年月であり、発売日は未確認。"
sources = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html", "https://kotobank.jp/word/海辺のかいん-696459" ]

[works.sources]
debut_notes = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html", "https://kotobank.jp/word/海辺のかいん-696459" ]
end = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]
chapter_count = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]
start = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]
issue_start = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]
magazine_label = [ "https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html" ]

[[works]]
id = "work-027"
title = "蜜の味"
author = "わたなべまさこ"
start = "1980-06"
end = "1980"
date_basis = "issue"
magazine = "mag-19"
magazine_label = "週刊明星"
issue_start = "1980年26号（6月29日号）"
issue_end = "31"
volumes = "短"
chapter_count = "6"
collection = "悪女シリーズ 蜜の味"
summary = ""
notes = "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html"
publication_details = ""
romance = "O"
protagonist = "O"
adult = "?"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-027.png"
cover_source = "https://www.amazon.co.jp/dp/B01ANS529C"
cover_image_url = "https://m.media-amazon.com/images/I/71ip4N1zvfL._SY342_.jpg"
chapters = []
cover_edition = "わたなべまさこ名作集 悪女シリーズ2「蜜の味」・マーガレットコミックスDIGITAL・Kindle版"

[[works.links]]
url = "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html"
label = "図書の家・作品リスト"
category = "reference"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01ANS529C"
label = "Amazon"
category = "shop"

[works.original]
title = "蜜の味"
author = "わたなべまさこ"
start = "1980"
end = "1980"
date_basis = "issue"
magazine = "mag-19"
magazine_label = "週間明星"
issue_start = "26"
issue_end = "31"
chapter_count = "6"
collection = "悪女シリーズ 蜜の味"
summary = "「亜矢　レズを特別視してはだめ（中略）人間には…ね　いろいろ愛のパターンがあるのよ」そう言う先生は実は女を手に入れるために手段選ばない人。←Lがネガティブに書かれた"
links = "[\\"https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html\\"]"

[works.debut]
status = "issue_confirmed"
issue_date = "1980-06-29"
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録が週刊明星1980年26号（6月29日号）〜31号、全6回を記録。原表の誌名「週間」を「週刊」に修正。号標日を実売日には採用しない。"
sources = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]

[works.sources]
debut_notes = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
chapter_count = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
collection = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
start = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
issue_start = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]
magazine_label = [ "https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html" ]

[[works]]
id = "work-028"
title = "彼女たち"
author = "樫みちよ"
start = "1981"
end = ""
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "14"
issue_end = "36"
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-028.png"
cover_source = "https://www.amazon.co.jp/dp/B0753CZ5H2"
cover_image_url = "https://m.media-amazon.com/images/I/71+pVujEM+L._SY385_.jpg"
chapters = []
cover_edition = "彼女たち・ビーグリー・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B0753CZ5H2"
label = "Amazon"
category = "shop"

[works.original]
title = "彼女たち"
author = "樫みちよ"
start = "1981"
end = ""
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "14"
issue_end = "36"
chapter_count = ""
collection = ""

[works.debut]
status = "conflict"
issue_date = "1981"
release_date = ""
checked_at = "2026-12-13"
notes = "原表は1981年14号開始、まんがseekは15〜35号と記録。独立した現物目次が未確認のため原表14号を保持し、15号を候補として記録。"
sources = [ "https://mangaseek.net/work/108910.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/108910.html" ]
magazine_label = [ "https://mangaseek.net/work/108910.html" ]

[[works]]
id = "work-029"
title = "アプローズ―喝采"
author = "有吉京子"
start = "1981"
end = "1999-02"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット/Eleganceイブ"
issue_start = "1981年33号（第1部）"
issue_end = "2月号"
volumes = "4"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-029.png"
cover_source = "https://books.rakuten.co.jp/rb/1519217/"
cover_image_url = "https://tshop.r10s.jp/book/cabinet/2531/25317831.jpg?downsize=600:*"
chapters = []
cover_edition = "アプローズ－喝采－1・秋田文庫（2003）"

[[works.links]]
url = "https://books.rakuten.co.jp/rb/1519217/"
label = "楽天ブックス"
category = "shop"

[works.original]
title = "アプローズ―喝采"
author = "有吉京子"
start = "1981"
end = "1999-02"
date_basis = "issue"
magazine = "mag-09"
magazine_label = "週刊マーガレット/Eleganceイブ"
issue_start = "33"
issue_end = "2月号"
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1981"
release_date = ""
checked_at = "2026-12-13"
notes = "第1部は週刊マーガレット1981年33号開始。講談社収録作品の初出欄にも同じ番号があるが「秘話」名義のため、作品単体の目録とも照合。後続誌を開始誌と混同しない。実売日未確認。"
sources = [ "https://mangaseek.net/work/381.html", "https://www.kodansha.co.jp/comic/products/0000031587" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/381.html", "https://www.kodansha.co.jp/comic/products/0000031587" ]
start = [ "https://mangaseek.net/work/381.html" ]
issue_start = [ "https://mangaseek.net/work/381.html" ]

[[works]]
id = "work-030"
title = "終止符(ピリオド)の響き"
author = "万里村奈加"
start = "1981-04"
end = "1981-05"
date_basis = "issue"
magazine = "mag-13"
magazine_label = "月刊mimi"
issue_start = "1981年4月号（前編）"
issue_end = "1981年5月号（後編）"
volumes = "短"
chapter_count = "2"
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-030.png"
cover_source = "https://www.amazon.co.jp/dp/B0FRRK4N16"
cover_image_url = "https://m.media-amazon.com/images/I/81il--vs00L._SY385_.jpg"
cover_edition = "終止符（ピリオド）の響き・Kissコミックス／講談社・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B0FRRK4N16"
label = "Amazon"
category = "shop"

[[works.chapters]]
date = "1981-04"
title = "前編"
sources = [ "https://mangaseek.net/work/6859.html" ]

[[works.chapters]]
date = "1981-05"
title = "後編"
sources = [ "https://mangaseek.net/work/6859.html" ]

[works.original]
title = "終止符(ピリオド)の響き"
author = "万里村奈加"
start = "1981-05"
end = ""
date_basis = "issue"
magazine = "mag-13"
magazine_label = "月刊mimi"
issue_start = "5"
issue_end = "6"
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1981-04"
release_date = ""
checked_at = "2026-12-13"
notes = "mimi1981年4・5月号の前後編。原表の5月開始・6月終了を修正。データベースの別欄の2〜3月を発売日とは断定しない。実売日未確認。"
sources = [ "https://mangaseek.net/work/6859.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/6859.html" ]
end = [ "https://mangaseek.net/work/6859.html" ]
chapter_count = [ "https://mangaseek.net/work/6859.html" ]
start = [ "https://mangaseek.net/work/6859.html" ]
issue_start = [ "https://mangaseek.net/work/6859.html" ]
magazine_label = [ "https://mangaseek.net/work/6859.html" ]

[[works]]
id = "work-031"
title = "緑のエリオット"
author = "木原敏江"
start = "1981-09"
end = "1981-09"
date_basis = "issue"
magazine = "mag-06"
magazine_label = "月刊セブンティーン"
issue_start = "1981年9月号"
issue_end = "9"
volumes = "短"
chapter_count = ""
collection = "ダイヤモンド・ゴジラーン"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-031.png"
cover_source = "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html"
cover_image_url = "https://www.horie-nobuo.com/dozi/ttb/book/akita/gozi.jpg"
links = []
chapters = []
cover_edition = "収録短編集「ダイヤモンド・ゴジラーン」・秋田文庫（2001）"

[works.original]
title = "緑のエリオット"
author = "木原敏江"
start = "1981-09"
end = "1981-09"
date_basis = "issue"
magazine = "mag-06"
magazine_label = "月刊セブンティーン"
issue_start = "9"
issue_end = "9"
chapter_count = ""
collection = "ダイヤモンド・ゴジラーン"

[works.debut]
status = "issue_confirmed"
issue_date = "1981-09"
release_date = ""
checked_at = "2026-12-13"
notes = "収録作品目録が初出「月刊セブンティーン1981年9月号」と明記。2001年の文庫版刊行と区別。実売日未確認。"
sources = [ "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html" ]

[works.sources]
debut_notes = [ "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html" ]
collection = [ "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html" ]
start = [ "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html" ]
issue_start = [ "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html" ]
magazine_label = [ "https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html" ]

[[works]]
id = "work-032"
title = "イブたちの部屋"
author = "長浜幸子"
start = "1983-09"
end = "1984"
date_basis = "issue"
magazine = "mag-33"
magazine_label = "月刊ギャルコミ"
issue_start = "1983年9月号（前編）"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = "O"
protagonist = "O"
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-032.png"
cover_source = "https://www.suruga-ya.jp/product/detail/502019958"
cover_image_url = "https://cdn.suruga-ya.jp/database/pics_webp/game/502019958.jpg.webp"
cover_edition = "イブたちの部屋・GLコミックス／主婦の友社"

[[works.links]]
url = "https://www.suruga-ya.jp/product/detail/502019958"
label = "駿河屋"
category = "shop"

[[works.chapters]]
date = "1983-09"
title = "前編"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]

[[works.chapters]]
date = "1983-11"
title = "後編"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]

[works.original]
title = "イブたちの部屋"
author = "長浜幸子"
start = "1983"
end = "1984"
date_basis = "issue"
magazine = "mag-24"
magazine_label = "主婦の友社"
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1983-09"
release_date = ""
checked_at = "2026-12-13"
notes = "当年の雑誌別リスト原頁（印刷頁170、PDF49頁）を目視確認。9月号「前」、11月号「後」。原表の主婦の友社は出版社名なので初出誌を月刊ギャルコミに修正。1984年は単行本年で、原表終了年は別エピソードの有無を未確認のため保持。実売日未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1983_1.pdf#page=49" ]

[[works]]
id = "work-033"
title = "北側校舎の桃色階段"
author = "坂井久仁江"
start = "1983"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "できそこないの赤毛のアン"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-033.png"
cover_source = "https://www.amazon.co.jp/dp/4088542533"
cover_image_url = "https://m.media-amazon.com/images/I/517bL2rEnOL._SY385_.jpg"
chapters = []
cover_edition = "収録集「できそこないの赤毛のアン」・セブンティーン・コミックス／集英社"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4088542533"
label = "Amazon"
category = "shop"

[works.original]
title = "北側校舎の桃色階段"
author = "坂井久仁江"
start = "1983"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "できそこないの赤毛のアン"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "「できそこないの赤毛のアン」の著者と書誌は確認。対象短編の題名表記、1983年の初出誌・期次は未確認。類似題名から推測して修正しない。"
sources = [ "https://mangaseek.net/work/3205.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/3205.html" ]

[[works]]
id = "work-034"
title = "白薔薇ロマン"
author = "美村 あきの"
start = "1984-01"
end = ""
date_basis = "issue"
magazine = "mag-03"
magazine_label = "別冊少女フレンド"
issue_start = "1"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "白薔薇ロマン"
summary = "高校三年生の千明と親友の由奈。由奈は千明の片思いを知って怒り、二人の友情と恋心が揺れ動く。"
notes = ""
publication_details = ""
romance = "O"
protagonist = ""
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-034.png"
cover_source = "https://mangal-db.com/manga/shirobara-roman"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/rakutenkobo-ebooks/cabinet/3565/2000011033565.jpg?_ex=300x300"
links = []
chapters = []
cover_edition = "白薔薇ろまん・電子書籍版"

[works.original]
title = "白薔薇ロマン"
author = "美村 あきの"
start = "1984-01"
end = ""
date_basis = "issue"
magazine = "mag-03"
magazine_label = "別冊少女フレンド"
issue_start = "1"
issue_end = ""
chapter_count = ""
collection = "白薔薇ロマン"
summary = "片方は性的愛情じゃないと自認。片方は男と思ってたから好きでしたが、女でも変わらないと。「レズ」"

[works.debut]
status = "partial"
issue_date = "1984-01"
release_date = ""
checked_at = "2026-12-13"
notes = "作品・著者と1984年刊単行本を確認。原表の1984年1月号は独立した初出資料で未確認のため暫定保持。単行本発売日を初出日には使わない。"
sources = [ "https://mangaseek.net/work/7031.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/7031.html" ]
summary = [ "https://mangal-db.com/manga/shirobara-roman" ]

[[works]]
id = "work-035"
title = "フォロー・ミー"
author = "ちばひさと"
start = "1984-07"
end = ""
date_basis = "issue"
magazine = "mag-05"
magazine_label = "プチフラワー"
issue_start = "7"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "秋の蝶―ミステリー・ロマン傑作集"
summary = ""
notes = ""
publication_details = ""
romance = "△"
protagonist = "O"
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-035.png"
cover_source = "https://www.amazon.co.jp/dp/409172101X"
cover_image_url = "https://m.media-amazon.com/images/I/51yfLS9HZJL._SY385_.jpg"
chapters = []
cover_edition = "収録集「秋の蝶」・プチフラワーコミックス／小学館"

[[works.links]]
url = "https://www.amazon.co.jp/dp/409172101X"
label = "Amazon"
category = "shop"

[works.original]
title = "フォロー・ミー"
author = "ちばひさと"
start = "1984-07"
end = ""
date_basis = "issue"
magazine = "mag-05"
magazine_label = "プチフラワー"
issue_start = "7"
issue_end = ""
chapter_count = ""
collection = "秋の蝶―ミステリー・ロマン傑作集"
summary = "運命の繋がり"

[works.debut]
status = "partial"
issue_date = "1984-07"
release_date = ""
checked_at = "2026-12-13"
notes = "「秋の蝶」収録とプチフラワー掲載の書評を確認。1984年7月号の独立確認と実売日は未了。原表を暫定保持。"
sources = [ "https://note.com/sakatarai30/n/ncb7d298e225a" ]

[works.sources]
debut_notes = [ "https://note.com/sakatarai30/n/ncb7d298e225a" ]
collection = [ "https://note.com/sakatarai30/n/ncb7d298e225a" ]
magazine_label = [ "https://note.com/sakatarai30/n/ncb7d298e225a" ]

[[works]]
id = "work-036"
title = "だまし絵の街"
author = "佐伯かよの"
start = "1984-09"
end = ""
date_basis = "issue"
magazine = "mag-14"
magazine_label = "エレガンスイブ"
issue_start = "9"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "熱帯椿(カトレア)"
summary = ""
notes = ""
publication_details = ""
romance = "△"
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-036.png"
cover_source = "https://www.amazon.co.jp/dp/B01IEGDVB6"
cover_image_url = "https://m.media-amazon.com/images/I/710DA5NC5iL._SY385_.jpg"
chapters = []
cover_edition = "収録集「熱帯椿」・ビーグリー・Kindle版"

[[works.links]]
url = "https://blog.livedoor.jp/yuri_amagasa/archives/50892471.html"
label = "百合な日々"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01IEGDVB6"
label = "Amazon"
category = "shop"

[works.original]
title = "だまし絵の街"
author = "佐伯かよの"
start = "1984-09"
end = ""
date_basis = "issue"
magazine = "mag-14"
magazine_label = "エレガンスイブ"
issue_start = "9"
issue_end = ""
chapter_count = ""
collection = "熱帯椿(カトレア)"
summary = "性的愛情じゃないが、好きな男よりも重要と。モデルとマネージャーで光と影と形容されている"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "対象短編の書評はあるが初出期次の独立確認は未了。原表のエレガンスイブ1984年9月号を暫定保持。"
sources = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50892471.html" ]

[works.sources]
debut_notes = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50892471.html" ]

[[works]]
id = "work-037"
title = "ひとりぼっちのパンドラ"
author = "島津郷子"
start = "1982"
end = ""
date_basis = "issue"
magazine = "mag-10"
magazine_label = "週刊セブンティーン"
issue_start = "1982年47号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = "△"
protagonist = "O"
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-037.png"
cover_source = "https://manga.line.me/product/periodic?id=S141033"
cover_image_url = "https://cdn-manga-static-file-origin.ldf-static.net/0hGSuqkGreGHxICAoRMDFnK31VHhMxZA91Ij5JSDNPEg97b1kpJGoDTThNRkxgPl96IDo/xxlarge"
chapters = []
cover_edition = "ひとりぼっちのパンドラ2・ビーグリー電子配信版"

[[works.links]]
url = "https://manga.line.me/product/periodic?id=S141033"
label = "LINEマンガ"
category = "shop"

[works.original]
title = "ひとりぼっちのパンドラ"
author = "島津郷子"
start = "1984"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "母の愛に飢えて義姉を独り占めしようとして仕掛けで姉の人間関係を破壊していく。"

[works.debut]
status = "issue_confirmed"
issue_date = "1982"
release_date = ""
checked_at = "2026-12-13"
notes = "1982年度の雑誌別リスト原頁（印刷頁107、PDF20頁）に週刊セブンティーン47号開始と明記。1984年は単行本年。週刊の47号を月に換算しない。実売日未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1982.pdf#page=20", "https://manga.hamaken.site/en/work/39745" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1982.pdf#page=20", "https://manga.hamaken.site/en/work/39745" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1982.pdf#page=20" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1982.pdf#page=20" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1982.pdf#page=20" ]

[[works]]
id = "work-038"
title = "イブたちのバレンタイン"
author = "長浜幸子"
start = "1985-03"
end = ""
date_basis = "issue"
magazine = "mag-33"
magazine_label = "月刊ギャルコミ"
issue_start = "1985年3月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-038.png"
cover_source = "https://www.suruga-ya.jp/product/detail/502034607?tenpo_cd="
cover_image_url = "https://cdn.suruga-ya.jp/database/pics_webp/game/502034607.jpg.webp"
cover_edition = "イブたちのバレンタイン・GLコミックス／主婦の友社"

[[works.links]]
url = "https://www.suruga-ya.jp/product/detail/502034607?tenpo_cd="
label = "駿河屋"
category = "shop"

[[works.chapters]]
date = "1985-03"
title = "イブたちのバレンタイン"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]

[[works.chapters]]
date = "1985-05"
title = "続・イブたちのバレンタイン"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]

[works.original]
title = "イブたちのバレンタイン"
author = "長浜幸子"
start = "1985"
end = ""
date_basis = "issue"
magazine = "mag-25"
magazine_label = "主婦の友社?"
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1985-03"
release_date = ""
checked_at = "2026-12-13"
notes = "1985年度作家別リスト原頁（印刷頁131、PDF12頁）を目視確認。3月号に本編、5月号に続編。原表の主婦の友社は出版社名で、初出誌はギャルコミ。実売日未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]

[[works]]
id = "work-039"
title = "櫻の園"
author = "吉田秋生"
start = "1985-03"
end = "1986"
date_basis = "release"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = "1985年5月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = "女子高の演劇部が、創立記念日に向けてチェーホフの「桜の園」を準備する。部員それぞれの日常と心情を描く連作。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-039.png"
cover_source = "https://mangal-db.com/manga/sakura-no-sono"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/rakutenkobo-ebooks/cabinet/8602/2000000108602.jpg?_ex=300x300"
links = []
chapters = []

[works.original]
title = "櫻の園"
author = "吉田秋生"
start = "1985"
date_basis = "issue"
magazine = "mag-07"
magazine_label = "LaLa"
issue_start = ""

[works.debut]
status = "release_confirmed"
issue_date = "1985-05"
release_date = "1985-03-23"
checked_at = "2026-12-13"
notes = "第一話「花冷え」の掲載号と期次目次の発売日を確認。"
sources = [ "https://comich.vivian.jp/mg/lala/1985/lala198505.php", "https://comich.vivian.jp/cr/ya/yoshida_akimi.php" ]

[works.sources]
debut_notes = [ "https://comich.vivian.jp/mg/lala/1985/lala198505.php", "https://comich.vivian.jp/cr/ya/yoshida_akimi.php" ]
start = [ "https://comich.vivian.jp/mg/lala/1985/lala198505.php" ]
issue_start = [ "https://comich.vivian.jp/mg/lala/1985/lala198505.php" ]
magazine_label = [ "https://comich.vivian.jp/mg/lala/1985/lala198505.php" ]
release_date = [ "https://comich.vivian.jp/mg/lala/1985/lala198505.php" ]
summary = [ "https://mangal-db.com/manga/sakura-no-sono" ]

[[works]]
id = "work-040"
title = "純愛はジゴロの愉しみ"
author = "名香智子"
start = "1985-08"
end = ""
date_basis = "issue"
magazine = "mag-05"
magazine_label = "プチフラワー"
issue_start = "8"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "純愛はジゴロの愉しみ"
summary = ""
notes = "http://www.naka-tomoko.com/siryoukan/magazine_list.html"
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-040.png"
cover_source = "https://e-comi.shogakukan.co.jp/books/091786010000d0000000?rcmd=a3"
cover_image_url = "https://sbc.e-comi.shogakukan.co.jp/contents/091786010000d0000000/thumbnail/thumbnail.webp"
chapters = []
cover_edition = "純愛はジゴロの愉しみ・小学館電子版"

[[works.links]]
url = "http://www.naka-tomoko.com/siryoukan/magazine_list.html"
label = "名香智子・掲載誌リスト"
category = "reference"

[[works.links]]
url = "https://e-comi.shogakukan.co.jp/books/091786010000d0000000?rcmd=a3"
label = "小学館eコミックストア"
category = "shop"

[works.original]
title = "純愛はジゴロの愉しみ"
author = "名香智子"
start = "1985-08"
end = ""
date_basis = "issue"
magazine = "mag-05"
magazine_label = "プチフラワー"
issue_start = "8"
issue_end = ""
chapter_count = ""
collection = "純愛はジゴロの愉しみ"
links = "[\\"http://www.naka-tomoko.com/siryoukan/magazine_list.html\\"]"

[works.debut]
status = "issue_confirmed"
issue_date = "1985-08"
release_date = ""
checked_at = "2026-12-13"
notes = "1985年度作家別リスト原頁（印刷頁131、PDF12頁）にプチフラワー8月号と明記。原表の1985年8月を確認。単行本1986年とは区別し、実売日は未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12", "https://e-comi.shogakukan.co.jp/books/091786010000d0000000?rcmd=a3" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12", "https://e-comi.shogakukan.co.jp/books/091786010000d0000000?rcmd=a3" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1985_1.pdf#page=12" ]

[[works]]
id = "work-041"
title = "明の明星学院の初夏"
author = "坂井久仁江"
start = "1986"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "バッドコネクション"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-041.png"
cover_source = "https://www.amazon.co.jp/dp/4088640209"
cover_image_url = "https://m.media-amazon.com/images/I/51x7eGB6njL._SY385_.jpg"
chapters = []
cover_edition = "収録集「バッドコネクション」・YOUNG YOUコミックス／集英社"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4088640209"
label = "Amazon"
category = "shop"

[works.original]
title = "明の明星学院の初夏"
author = "坂井久仁江"
start = "1986"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "バッドコネクション"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "収録集「バッドコネクション」の著者は確認。対象短編の正確な題名と初出期次は独立資料を得られず、原表を保持。"
sources = [ "https://mangaseek.net/work/3206.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/3206.html" ]

[[works]]
id = "work-042"
title = "パロスの剣"
author = "いがらしゆみこ"
start = "1986-03"
end = "1987"
date_basis = "issue"
magazine = "mag-34"
magazine_label = "月刊ASUKA"
issue_start = "1986年3月号"
issue_end = ""
volumes = "3"
chapter_count = ""
collection = ""
summary = "王位継承者のエルミニア姫には、成人とともに結婚する定めがある。自らの生き方を求める姫は、一人の娘と出会う。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-042.png"
cover_source = "https://mangal-db.com/manga/paros-no-ken"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/rakutenkobo-ebooks/cabinet/2313/2000002272313.jpg?_ex=300x300"
links = []
chapters = []
cover_edition = "パロスの剣1・電子書籍版"

[works.original]
title = "パロスの剣"
author = "いがらしゆみこ"
start = "1986"
end = "1987"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1986-03"
release_date = ""
checked_at = "2026-12-13"
notes = "連載誌・開始号を二次資料で確認。原作は栗本薫、作画はいがらしゆみこ。原表の作者欄は作画名として保持。実売日と現物目次は引き続き確認。"
sources = [ "https://en.wikipedia.org/wiki/The_Sword_of_Paros", "https://manga.hamaken.site/ja/work/63436" ]

[works.sources]
debut_notes = [ "https://en.wikipedia.org/wiki/The_Sword_of_Paros", "https://manga.hamaken.site/ja/work/63436" ]
start = [ "https://en.wikipedia.org/wiki/The_Sword_of_Paros" ]
issue_start = [ "https://en.wikipedia.org/wiki/The_Sword_of_Paros" ]
magazine_label = [ "https://en.wikipedia.org/wiki/The_Sword_of_Paros" ]
summary = [ "https://mangal-db.com/manga/paros-no-ken" ]

[[works]]
id = "work-043"
title = "麒麟館グラフィティー"
author = "吉村明美"
start = "1986-04"
end = "1992"
date_basis = "issue"
magazine = "mag-35"
magazine_label = "プチコミック"
issue_start = "1986年4月号"
issue_end = ""
volumes = "14"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-043.png"
cover_source = "https://www.amazon.co.jp/dp/B009SHWVXU"
cover_image_url = "https://m.media-amazon.com/images/I/714jVewFzLL._SY425_.jpg"
chapters = []
cover_edition = "麒麟館グラフィティー 第1巻・フラワーコミックス／小学館・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B009SHWVXU"
label = "Amazon"
category = "shop"

[works.original]
title = "麒麟館グラフィティー"
author = "吉村明美"
start = "1986"
end = "1992"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1986-04"
release_date = ""
checked_at = "2026-12-13"
notes = "デジタル大辞泉プラスがプチコミック1986年4月号開始と記録。原表の14巻は版の数え方を未確認のため保持。実売日未確認。"
sources = [ "https://kotobank.jp/word/麒麟館ぐらふいていー-705049", "https://ritsumei.repo.nii.ac.jp/record/8767/files/arck_2_komatsubara.pdf" ]

[works.sources]
debut_notes = [ "https://kotobank.jp/word/麒麟館ぐらふいていー-705049", "https://ritsumei.repo.nii.ac.jp/record/8767/files/arck_2_komatsubara.pdf" ]
start = [ "https://kotobank.jp/word/麒麟館ぐらふいていー-705049" ]
issue_start = [ "https://kotobank.jp/word/麒麟館ぐらふいていー-705049" ]
magazine_label = [ "https://kotobank.jp/word/麒麟館ぐらふいていー-705049" ]

[[works]]
id = "work-044"
title = "アポローンは嫉妬する"
author = "名香智子"
start = "1986-11"
end = ""
date_basis = "issue"
magazine = "mag-05"
magazine_label = "プチフラワー"
issue_start = "11"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "アポローンは嫉妬する"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-044.png"
cover_source = "https://shogakukan-comic.jp/book?jdcn=091787710000d0000000"
cover_image_url = "https://shogakukan-comic.jp/book-images/w400/books/4091787711.jpg"
links = []
chapters = []
cover_edition = "アポローンは嫉妬する・PFビッグコミックス"

[works.original]
title = "アポローンは嫉妬する"
author = "名香智子"
start = "1986-11"
end = ""
date_basis = "issue"
magazine = "mag-05"
magazine_label = "プチフラワー"
issue_start = "11"
issue_end = ""
chapter_count = ""
collection = "アポローンは嫉妬する"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "小学館公式で作品と著者、続編関係を確認。電子書籍日付を初出には使わず、原表のプチフラワー1986年11月号を暫定保持。"
sources = [ "https://shogakukan-comic.jp/book?jdcn=091787710000d0000000" ]

[works.sources]
debut_notes = [ "https://shogakukan-comic.jp/book?jdcn=091787710000d0000000" ]

[[works]]
id = "work-045"
title = "ゆめのかよいじ"
author = "大野安之"
start = "1987-01"
end = ""
date_basis = "issue"
magazine = "mag-36"
magazine_label = "ヤングキング"
issue_start = "1987年1月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-045.png"
cover_source = "https://www.amazon.co.jp/dp/B09KH3BKMW"
cover_image_url = "https://m.media-amazon.com/images/I/81dQK4yWOJL._SY385_.jpg"
chapters = []
cover_edition = "ゆめのかよいじ【雑誌掲載版】・Jコミックテラス×ナンバーナイン・Kindle版（2021）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B09KH3BKMW"
label = "Amazon"
category = "shop"

[works.original]
title = "ゆめのかよいじ"
author = "大野安之"
start = "1987"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1987-01"
release_date = ""
checked_at = "2026-12-13"
notes = "1987年1〜4月号と1988年1〜4月号掲載の初出版を対象とする。2001年の大幅改稿版は初出には使わない。実売日未確認。"
sources = [ "https://www.yominoma.jp/details/3390" ]

[works.sources]
debut_notes = [ "https://www.yominoma.jp/details/3390" ]
start = [ "https://www.yominoma.jp/details/3390" ]
issue_start = [ "https://www.yominoma.jp/details/3390" ]
magazine_label = [ "https://www.yominoma.jp/details/3390" ]

[[works]]
id = "work-046"
title = "天使たちの午後II"
author = "SABE"
start = "1988"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-046.png"
cover_source = "https://oryo-books.shop-pro.jp/?pid=40011200"
cover_image_url = "https://img08.shop-pro.jp/PA01038/015/product/40011200.jpg?cmsp_timestamp=20251005193420"
chapters = []
cover_edition = "天使たちの午後II・SABE／白夜書房（古書店記載1988年初版）"

[[works.links]]
url = "https://oryo-books.shop-pro.jp/?pid=40011200"
label = "澱夜書房"
category = "shop"

[works.original]
title = "天使たちの午後II"
author = "SABE"
start = "1988"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "12月20日公開　ゲーム改, amz1800"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "SABEのゲーム原作漫画で、1988年12月刊の同名本が存在。ゲーム自体の発売年と混同しない。雑誌初出の有無・期次と実売日は未確認。"
sources = [ "https://mangaseek.net/work/17227.html", "https://ndlsearch.ndl.go.jp/search?cs=bib&from=0&q-author=%22S.+ABE%22&size=20" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/17227.html", "https://ndlsearch.ndl.go.jp/search?cs=bib&from=0&q-author=%22S.+ABE%22&size=20" ]

[[works]]
id = "work-047"
title = "唇"
author = "花村えい子"
start = "1988"
end = ""
date_basis = "issue"
magazine = "mag-23"
magazine_label = "ミステリーJour"
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-047.png"
cover_source = "https://x.com/FlorsEnversa/status/1617654442043768832/photo/1"
cover_image_url = "local:FnMQC0FXEAAni_V.jpg"
links = []
chapters = []
cover_edition = "「唇」・花村えい子・雑誌掲載のカラー扉見開き（カードは左半分、詳細は全体／ユーザー提供画像）"
detail_image = "covers/work-047-full.webp"

[works.original]
title = "唇"
author = "花村えい子"
start = "1988"
end = ""
date_basis = "issue"
magazine = "mag-23"
magazine_label = "ミステリーJour"
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "http://www.eiko-hanamura.com/works/802/"
links = "[\\"http://www.eiko-hanamura.com/works/802/\\"]"

[works.debut]
status = "partial"
issue_date = "1988"
release_date = ""
checked_at = "2026-12-13"
notes = "京都精華大学の原画資料目録が「唇」1988年・ミステリーJourと記録。年と掲載誌は確認、開始号と実売日は未確認。"
sources = [ "https://imrc.jp/report/research_report01.pdf#page=78" ]

[works.sources]
debut_notes = [ "https://imrc.jp/report/research_report01.pdf#page=78" ]
start = [ "https://imrc.jp/report/research_report01.pdf#page=78" ]
magazine_label = [ "https://imrc.jp/report/research_report01.pdf#page=78" ]

[[works]]
id = "work-048"
title = "Moonlight Flowers 月下美人"
author = "津雲むつみ"
start = "1989-11"
end = "1990-01"
date_basis = "issue"
magazine = "mag-15"
magazine_label = "OFFICE YOU"
issue_start = "1989年11月号"
issue_end = "1"
volumes = "1"
chapter_count = ""
collection = ""
summary = "夫のもとを離れた女性が、学生時代の友人を訪ねる。再会を通して二人の想いを描く。"
notes = ""
publication_details = "89/11\\n'89/12\\n'90/1"
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-048.png"
cover_source = "https://mangal-db.com/manga/moonlight-flowers"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/2196/9784087852196.jpg?_ex=200x200"
links = []
cover_edition = "津雲むつみ傑作選5 Moonlight Flowers・YOU漫画文庫（2001）"

[[works.chapters]]
date = "1989-11"
title = "第 1 话"

[[works.chapters]]
date = "1989-12"
title = "第 2 话"

[[works.chapters]]
date = "1990-01"
title = "第 3 话"

[works.original]
title = "Moonlight Flowers 月下美人"
author = "津雲むつみ"
start = "1989-11"
end = "1990-01"
date_basis = "issue"
magazine = "mag-15"
magazine_label = "OFFICE YOU"
issue_start = "11"
issue_end = "1"
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1989-11"
release_date = ""
checked_at = "2026-12-13"
notes = "Office YOU1989年11月号〜1990年1月号を作品目録で確認。原表の期間を維持。毎話の実売日は未確認。"
sources = [ "https://mangaseek.net/work/4677.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/4677.html" ]
start = [ "https://mangaseek.net/work/4677.html" ]
issue_start = [ "https://mangaseek.net/work/4677.html" ]
magazine_label = [ "https://mangaseek.net/work/4677.html" ]
end = [ "https://mangaseek.net/work/4677.html" ]
summary = [ "https://mangal-db.com/manga/moonlight-flowers" ]

[[works]]
id = "work-049"
title = "好 SUKI"
author = "奥浩哉"
start = "1989"
end = "1991"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "奥浩哉短編集 赤"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-049.png"
cover_source = "https://www.suruga-ya.jp/product/detail/503025570"
cover_image_url = "https://cdn.suruga-ya.jp/database/pics_webp/game/503025570.jpg.webp"
chapters = []
cover_edition = "収録集「奥浩哉短編集 赤 完全版」・ヤングジャンプコミックス／集英社"

[[works.links]]
url = "https://www.suruga-ya.jp/product/detail/503025570"
label = "駿河屋"
category = "shop"

[works.original]
title = "好 SUKI"
author = "奥浩哉"
start = "1989"
end = "1991"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "集英社公式目次で「好」全7編の収録を確認。「HEN」との関連も公式に明記。1989年の雑誌初出期次・実売日は未確認で、1999年の短編集発売日とは区別。"
sources = [ "https://www.shueisha.co.jp/books/items/contents.html?jdcn=08X10000000028218400" ]

[works.sources]
debut_notes = [ "https://www.shueisha.co.jp/books/items/contents.html?jdcn=08X10000000028218400" ]
collection = [ "https://www.shueisha.co.jp/books/items/contents.html?jdcn=08X10000000028218400" ]
author = [ "https://www.shueisha.co.jp/books/items/contents.html?jdcn=08X10000000028218400" ]
`,Ne=`# Works in the 1990s.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-050"
title = "夢の降る夜"
author = "福原ヒロ子"
start = "1991"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "花がたり"
summary = ""
notes = ""
publication_details = ""
romance = "O"
protagonist = "O"
adult = "X"
verified = "X"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-050.png"
cover_source = "https://www.amazon.co.jp/dp/B01BVM1798"
cover_image_url = "https://m.media-amazon.com/images/I/91WdTsmT3-L._SY385_.jpg"
chapters = []
cover_edition = "収録集「花がたり」・ぶんか社・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01BVM1798"
label = "Amazon"
category = "shop"

[works.original]
title = "夢の降る夜"
author = "福原ヒロ子"
start = "1991"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "花がたり"
summary = "ベッドシーンが詳しい。レズバー描写あり。社会との衝突じゃなく、好きになった女が男のとこに戻るという現実的で私的な苦しみが描かれた。男に戻った主人公は性的喜びを目覚めされたのは君じゃなく女だと、L連帯の意味も読み取れるかも。無理心中エンド。"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "「花がたり」の単行本・電子書誌は存在するが、対象短編の1991年の初出期次は独立確認できていない。"
sources = [ "https://www.cmoa.jp/search/author/4482/" ]

[works.sources]
debut_notes = [ "https://www.cmoa.jp/search/author/4482/" ]

[[works]]
id = "work-051"
title = "10回目の十戒"
author = "秋里和国"
start = "1991"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "おだまり！ 秋里和国傑作集2"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-051.png"
cover_source = "https://e-comi.shogakukan.co.jp/books/091321120000d0000000?rcmd=a3"
cover_image_url = "https://sbc.e-comi.shogakukan.co.jp/contents/091321120000d0000000/thumbnail/thumbnail.webp"
chapters = []
cover_edition = "収録短編集「おだまり！」・小学館電子版"

[[works.links]]
url = "https://e-comi.shogakukan.co.jp/books/091321120000d0000000?rcmd=a3"
label = "小学館eコミックストア"
category = "shop"

[works.original]
title = "10回目の十戒"
author = "秋里和国"
start = "1991"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録と収録本書誌で「おだまり！」収録を確認。1993年は同本の刊行年で、原表の初出1991年の裏付けには使わない。開始号・実売日は未確認。"
sources = [ "https://mangaseek.net/work/56515.html", "https://bgm.tv/subject/162902" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/56515.html", "https://bgm.tv/subject/162902" ]
collection = [ "https://mangaseek.net/work/56515.html" ]

[[works]]
id = "work-052"
title = "危険な二人"
author = "岡崎京子"
start = "1991-05"
end = ""
date_basis = "issue"
magazine = "mag-16"
magazine_label = "月刊「ヤングロゼ」"
issue_start = "1991年5月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-052.png"
cover_source = "https://manga.line.me/product/periodic?id=S126391"
cover_image_url = "https://cdn-manga-static-file-origin.ldf-static.net/0hdQAt1E47O358DS_fR3tEKUlQPREFYSx3FjtqSgdKMQ1PbXsrEGgkEAlIZU9QPil7EGs/xxlarge"
chapters = []
cover_edition = "危険な二人・KADOKAWA電子配信版"

[[works.links]]
url = "https://manga.line.me/product/periodic?id=S126391"
label = "LINEマンガ"
category = "shop"

[works.original]
title = "危険な二人"
author = "岡崎京子"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1991-05"
release_date = ""
checked_at = "2026-12-13"
notes = "作家書誌はヤングロゼ1991年5月号〜1992年5月号初出と記録。1992年は単行本年。現物と実売日は今後再確認。"
sources = [ "https://ja.wikipedia.org/wiki/岡崎京子", "https://photomedliban.com/1991.html" ]

[works.sources]
debut_notes = [ "https://ja.wikipedia.org/wiki/岡崎京子", "https://photomedliban.com/1991.html" ]
start = [ "https://ja.wikipedia.org/wiki/岡崎京子" ]
magazine_label = [ "https://ja.wikipedia.org/wiki/岡崎京子" ]
issue_start = [ "https://ja.wikipedia.org/wiki/岡崎京子" ]

[[works]]
id = "work-053"
title = "美少女戦士セーラームーン"
author = "武内直子"
start = "1991-12"
end = "1997"
date_basis = "release"
magazine = "mag-29"
magazine_label = "なかよし"
issue_start = "1992年2月号"
issue_end = ""
volumes = "18"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-053.png"
cover_source = "https://www.kodansha.co.jp/comic/products/0000041607"
cover_image_url = "https://dvs-cover.kodansha.co.jp/0000041607/zKbwYN27gBPMWlmNd7DuzWBoOoHOQh3jgFWmICod.jpg"
links = []
chapters = []
cover_edition = "美少女戦士セーラームーン 完全版1（2013）"

[works.original]
title = "美少女戦士セーラームーン"
author = "武内直子"
start = "1992"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""

[works.debut]
status = "release_confirmed"
issue_date = "1992-02"
release_date = "1991-12-28"
checked_at = "2026-12-13"
notes = "講談社公式が初出1992年2月号を確認。大学の査読付き作品解説が実際の開始日1991-12-28を記載。原表の1992年から実売年へ修正。"
sources = [ "https://www.kodansha.co.jp/comic/products/0000041607", "https://omc.obta.al.uw.edu.pl/myth-survey/item-export/1404" ]

[works.sources]
debut_notes = [ "https://www.kodansha.co.jp/comic/products/0000041607", "https://omc.obta.al.uw.edu.pl/myth-survey/item-export/1404" ]
start = [ "https://omc.obta.al.uw.edu.pl/myth-survey/item-export/1404" ]
issue_start = [ "https://www.kodansha.co.jp/comic/products/0000041607" ]
magazine_label = [ "https://www.kodansha.co.jp/comic/products/0000041607" ]
release_date = [ "https://omc.obta.al.uw.edu.pl/myth-survey/item-export/1404" ]

[[works]]
id = "work-054"
title = "オータムラブ"
author = "矢野礼子"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-41"
magazine_label = "アップル花組"
issue_start = "No.1"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "花のあるくらし"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-054.png"
cover_source = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1053011673"
cover_image_url = "https://img.mandarake.co.jp/webshopimg/01/01/835/0101085835/01010858351.jpg"
chapters = []
cover_edition = "収録集「花のあるくらし」・JUPITER COMICS／大洋図書"

[[works.links]]
url = "https://tokami.hatenablog.com/entry/20160126/p1"
label = "tokami.hatenablog.com"
category = "review"

[[works.links]]
url = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1053011673"
label = "まんだらけ"
category = "shop"

[works.original]
title = "オータムラブ"
author = "矢野礼子"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "単行本初出表示の転記はアップル花組No.1、年は1992?と疑問符付き。巻号・収録集を記録し、原表の1992年は暫定保持。実売日未確認。"
sources = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]

[works.sources]
debut_notes = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
magazine_label = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
issue_start = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
collection = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]

[[works]]
id = "work-055"
title = "イヴたちの午後"
author = "みさと美之"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "綺麗"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-055.png"
cover_source = "http://blog.livedoor.jp/yuri_amagasa/archives/50350499.html"
cover_image_url = "https://livedoor.blogimg.jp/yuri_amagasa/imgs/6/6/664482a6.jpg?blog_id=123901"
chapters = []
cover_edition = "収録集「綺麗」・みさと美之・書評掲載の書影（105×149、拡大なし）"

[[works.links]]
url = "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html"
label = "百合な日々"
category = "review"

[[works.links]]
url = "http://blog.livedoor.jp/yuri_amagasa/archives/50350499.html"
label = "百合な日々"
category = "review"

[works.original]
title = "イヴたちの午後"
author = "みさと美之"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "綺麗"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "書評で「綺麗」収録のGIRLS（前編）とイヴたちの午後（後編）の関係を確認。対象短編の雑誌初出年・号は未確認で原表1992年を保持。"
sources = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html" ]

[works.sources]
debut_notes = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html" ]
collection = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html" ]

[[works]]
id = "work-056"
title = "GIRLS"
author = "みさと美之"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "綺麗"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-056.png"
cover_source = "http://blog.livedoor.jp/yuri_amagasa/archives/50350499.html"
cover_image_url = "https://livedoor.blogimg.jp/yuri_amagasa/imgs/6/6/664482a6.jpg?blog_id=123901"
chapters = []
cover_edition = "収録集「綺麗」・みさと美之・書評掲載の書影（105×149、拡大なし）"

[[works.links]]
url = "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html"
label = "百合な日々"
category = "review"

[[works.links]]
url = "http://blog.livedoor.jp/yuri_amagasa/archives/50350499.html"
label = "百合な日々"
category = "review"

[works.original]
title = "GIRLS"
author = "みさと美之"
start = "1992"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "綺麗"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "書評で「綺麗」収録のGIRLS（前編）とイヴたちの午後（後編）の関係を確認。対象短編の雑誌初出年・号は未確認で原表1992年を保持。"
sources = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html" ]

[works.sources]
debut_notes = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html" ]
collection = [ "https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html" ]

[[works]]
id = "work-057"
title = "へ長のメロディ"
author = "矢野礼子"
start = "1993"
end = ""
date_basis = "issue"
magazine = "mag-41"
magazine_label = "アップル花組"
issue_start = "1993年 No.4"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "花のあるくらし"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-057.png"
cover_source = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1053011673"
cover_image_url = "https://img.mandarake.co.jp/webshopimg/01/01/835/0101085835/01010858351.jpg"
chapters = []
cover_edition = "収録集「花のあるくらし」・JUPITER COMICS／大洋図書"

[[works.links]]
url = "https://tokami.hatenablog.com/entry/20160126/p1"
label = "tokami.hatenablog.com"
category = "review"

[[works.links]]
url = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1053011673"
label = "まんだらけ"
category = "shop"

[works.original]
title = "へ長のメロディ"
author = "矢野礼子"
start = "1993"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1993"
release_date = ""
checked_at = "2026-12-13"
notes = "単行本初出表示の転記がアップル花組1993年No.4と記録。No.4を4月とは扱わない。実売日未確認。"
sources = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]

[works.sources]
debut_notes = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
start = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
magazine_label = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
issue_start = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
collection = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]

[[works]]
id = "work-058"
title = "ありみっくす"
author = "西村有未"
start = "1993"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-058.png"
cover_source = "https://www.amazon.co.jp/dp/4894210193"
cover_image_url = "https://m.media-amazon.com/images/I/71qlhfTqs0L._SY385_.jpg"
chapters = []
cover_edition = "ありみっくす・富士美コミックス／ISBN 9784894210196"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4894210193"
label = "Amazon"
category = "shop"

[works.original]
title = "ありみっくす"
author = "西村有未"
start = "1993"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "短編集、BGもあり"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "1993年3月刊の富士美コミックス単行本を確認。ただし雑誌初出号・発売日は未確認なので書籍日付で原表を上書きしない。"
sources = [ "https://bookmeter.com/authors/338442" ]

[works.sources]
debut_notes = [ "https://bookmeter.com/authors/338442" ]

[[works]]
id = "work-059"
title = "だから僕はため息をつく"
author = "一条ゆかり"
start = "1993"
end = ""
date_basis = "issue"
magazine = "mag-49"
magazine_label = "コーラス"
issue_start = "1993年第2号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "うそつきな唇"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-059.png"
cover_source = "https://www.amazon.co.jp/dp/B07H5D2P8V"
cover_image_url = "https://m.media-amazon.com/images/I/71lQWyQQXsL._SY342_.jpg"
chapters = []
cover_edition = "収録集「うそつきな唇」・マーガレットコミックスDIGITAL・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B07H5D2P8V"
label = "Amazon"
category = "shop"

[works.original]
title = "だから僕はため息をつく"
author = "一条ゆかり"
start = "1993"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "うそつきな唇"
summary = "一条ゆかり1991年～2000年作品リスト"

[works.debut]
status = "issue_confirmed"
issue_date = "1993"
release_date = ""
checked_at = "2026-12-13"
notes = "1993年度の作家別リストに一条ゆかり「だからぼくはため息をつく」、コーラス2号、55頁と記録。番号を2月とは解釈しない。実売日未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1993.pdf#page=4" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1993.pdf#page=4" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1993.pdf#page=4" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1993.pdf#page=4" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_1993.pdf#page=4" ]

[[works]]
id = "work-060"
title = "花井ちゃんのレッスン"
author = "矢野礼子"
start = "1993"
end = "1995"
date_basis = "issue"
magazine = "mag-41"
magazine_label = "アップル花組"
issue_start = "No.8"
issue_end = ""
volumes = "1"
chapter_count = "8"
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-060.png"
cover_source = "https://booklive.jp/product/index/title_id/20014949/vol_no/001"
cover_image_url = "https://res.booklive.jp/20014949/001/thumbnail/2L.jpg"
chapters = []
cover_edition = "花井ちゃんのレッスン・ビーグリー電子版（2017）"

[[works.links]]
url = "https://tokami.hatenablog.com/entry/20160126/p1"
label = "tokami.hatenablog.com"
category = "review"

[[works.links]]
url = "https://booklive.jp/product/index/title_id/20014949/vol_no/001"
label = "ブックライブ"
category = "shop"

[works.original]
title = "花井ちゃんのレッスン"
author = "矢野礼子"
start = "1993"
end = "1995"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "kindle"

[works.debut]
status = "issue_confirmed"
issue_date = "1993"
release_date = ""
checked_at = "2026-12-13"
notes = "初出転記はアップル花組No.8、10〜13、15〜17、1993〜95年の8回。No.8を8月とは扱わない。1996年は単行本年。実売日未確認。"
sources = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]

[works.sources]
debut_notes = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
start = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
magazine_label = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
issue_start = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]
chapter_count = [ "https://tokami.hatenablog.com/entry/20160126/p1" ]

[[works]]
id = "work-061"
title = "あなたとスキャンダル"
author = "椎名あゆみ"
start = "1993-05"
end = "1995"
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "1993年5月号"
issue_end = ""
volumes = "5"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-061.png"
cover_source = "https://mangaseek.net/work/12831.html"
cover_image_url = "https://images-na.ssl-images-amazon.com/images/P/4088537106.09.LZZZZZZZ.jpg"
links = []
chapters = []
cover_edition = "あなたとスキャンダル1・りぼんマスコットコミックス"

[works.original]
title = "あなたとスキャンダル"
author = "椎名あゆみ"
start = "1993"
end = "1995"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1993-05"
release_date = ""
checked_at = "2026-12-13"
notes = "MADB目次由来の一覧で1993年5月号巻頭の第1回を確認。5月1日という号標を実際の発売日として使わない。終載期次は4月号・6月号説があるため未変更。"
sources = [ "https://morizaru.net/indexindex/work_graph.php?page=18&work_id=17007&year_from=1993&year_to=1995", "https://mangaseek.net/work/12831.html" ]

[works.sources]
debut_notes = [ "https://morizaru.net/indexindex/work_graph.php?page=18&work_id=17007&year_from=1993&year_to=1995", "https://mangaseek.net/work/12831.html" ]
start = [ "https://morizaru.net/indexindex/work_graph.php?page=18&work_id=17007&year_from=1993&year_to=1995" ]
magazine_label = [ "https://morizaru.net/indexindex/work_graph.php?page=18&work_id=17007&year_from=1993&year_to=1995" ]
issue_start = [ "https://morizaru.net/indexindex/work_graph.php?page=18&work_id=17007&year_from=1993&year_to=1995" ]

[[works]]
id = "work-062"
title = "プリティ・タフ"
author = "佐野タカシ"
start = "1993"
end = "1994"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-062.png"
cover_source = "https://www.ishiyuri.com/entry/20001129/975508200"
cover_image_url = "http://ecx.images-amazon.com/images/I/61EDKX50D7L._SL160_.jpg"
chapters = []
cover_edition = "プリティ・タフ・Hard comics／大都社（2000）"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20001129/975508200"
label = "石壁に百合の花咲く"
category = "review"

[works.original]
title = "プリティ・タフ"
author = "佐野タカシ"
start = "1993"
end = "1994"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "国立美術館メディア芸術データベースの単行本書誌で作者・作品を確認。原表の1993〜94年が雑誌初出期間かは未確認。"
sources = [ "https://mediaarts-db.artmuseums.go.jp/id/C261560" ]

[works.sources]
debut_notes = [ "https://mediaarts-db.artmuseums.go.jp/id/C261560" ]

[[works]]
id = "work-063"
title = "STAINLESS NIGHT―2010 LINEAR"
author = "亜麻木硅"
start = "1994"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-063.png"
cover_source = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1164828560"
cover_image_url = "https://img.mandarake.co.jp/webshopimg/01/01/428/0101202428/01012024280.jpg"
chapters = []
cover_edition = "STAINLESS NIGHT 2010 LINEAR・プラザコミックス／蒼竜社"

[[works.links]]
url = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1164828560"
label = "まんだらけ"
category = "shop"

[works.original]
title = "STAINLESS NIGHT―2010 LINEAR"
author = "小野塚カホリ"
start = "1994"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "2010 LINEARの書籍資料が漫画を亜麻木硅と明記。原表の小野塚カホリを修正。1996年4月25日の本は再版の可能性があり、1994年の雑誌初出の証拠にはしない。"
sources = [ "https://www.suruga-ya.jp/product/detail/XA299" ]

[works.sources]
debut_notes = [ "https://www.suruga-ya.jp/product/detail/XA299" ]
author = [ "https://www.suruga-ya.jp/product/detail/XA299" ]

[[works]]
id = "work-064"
title = "わがままジュリエット"
author = "飯塚修子"
start = "1994-01"
end = "1994-09"
date_basis = "issue"
magazine = "mag-16"
magazine_label = "月刊「ヤングロゼ」"
issue_start = "1"
issue_end = "9"
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = "94/1 STAGE・１誰にもいえない！\\n'94/2 STAGE・２キライ、キライ、好き\\n'94/3 STAGE・３あやまちの罠\\n'94/4 STAGE・４すがおのままで\\n'94/6 STAGE・５ふたりの出発\\n'94/7 STAGE・６嫉妬\\n'94/8 STAGE・７傷つかずにはいられない\\n'94/9 FINAL STAGE この恋の果て"
romance = ""
protagonist = ""
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-064.png"
cover_source = "https://www.amazon.co.jp/dp/4049280590"
cover_image_url = "https://m.media-amazon.com/images/I/4163+H8hI6L._SY385_.jpg"
cover_edition = "わがままジュリエット 前編・KADOKAWA（1994）"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20080318/1205819436"
label = "石壁に百合の花咲く"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4049280590"
label = "Amazon"
category = "shop"

[[works.chapters]]
date = "1994-01"
title = "STAGE・１誰にもいえない！"

[[works.chapters]]
date = "1994-02"
title = "STAGE・２キライ、キライ、好き"

[[works.chapters]]
date = "1994-03"
title = "STAGE・３あやまちの罠"

[[works.chapters]]
date = "1994-04"
title = "STAGE・４すがおのままで"

[[works.chapters]]
date = "1994-06"
title = "STAGE・５ふたりの出発"

[[works.chapters]]
date = "1994-07"
title = "STAGE・６嫉妬"

[[works.chapters]]
date = "1994-08"
title = "STAGE・７傷つかずにはいられない"

[[works.chapters]]
date = "1994-09"
title = "FINAL STAGE この恋の果て"

[works.original]
title = "わがままジュリエット"
author = "飯塚修子"
start = "1994-01"
end = "1994-09"
date_basis = "issue"
magazine = "mag-16"
magazine_label = "月刊「ヤングロゼ」"
issue_start = "1"
issue_end = "9"
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "国会図書館の書誌と書評で前後編2巻・1994年刊を確認。原表のヤングロゼ1994年1月号開始は独立した現物目次で未確認。既存各話年月は原表由来のまま保持。"
sources = [ "https://ndlsearch.ndl.go.jp/books/R100000002-I000002360055", "https://www.ishiyuri.com/entry/20080318/1205819436" ]

[works.sources]
debut_notes = [ "https://ndlsearch.ndl.go.jp/books/R100000002-I000002360055", "https://www.ishiyuri.com/entry/20080318/1205819436" ]

[[works]]
id = "work-065"
title = "モグモグちゅうりっぷ"
author = "そうめぐみ"
start = "1994"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-065.png"
cover_source = "https://www.suruga-ya.jp/product/detail/503048967"
cover_image_url = "https://cdn.suruga-ya.jp/database/pics_webp/game/503048967.jpg.webp"
chapters = []
cover_edition = "モグモグちゅうりっぷ 第1巻・バーガーSC／スコラ（1994）"

[[works.links]]
url = "https://www.suruga-ya.jp/product/detail/503048967"
label = "駿河屋"
category = "shop"

[works.original]
title = "モグモグちゅうりっぷ"
author = "そうめぐみ"
start = "1994"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "1994年4月の第1巻と10月の第2巻を確認。バーガーSCは書籍レーベルなので初出誌と断定しない。原表1994年の雑誌初出は未確認。"
sources = [ "https://www.suruga-ya.jp/product/detail/503048967", "https://www.honyaclub.com/shop/g/g11007248/" ]

[works.sources]
debut_notes = [ "https://www.suruga-ya.jp/product/detail/503048967", "https://www.honyaclub.com/shop/g/g11007248/" ]

[[works]]
id = "work-066"
title = "街角花だより（明石版）"
author = "こうの史代"
start = "1995"
end = "1996"
date_basis = "issue"
magazine = "mag-20"
magazine_label = "漫画アクションファミリー増刊「クレヨンしんちゃん特集号」"
issue_start = "10"
issue_end = "6"
volumes = "短"
chapter_count = "10"
collection = "街角花だより"
summary = ""
notes = ""
publication_details = ""
romance = "O"
protagonist = "O"
adult = "X"
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-066.png"
cover_source = "https://www.amazon.co.jp/dp/486720370X"
cover_image_url = "https://m.media-amazon.com/images/I/71grtcR6x5L._SY385_.jpg"
chapters = []
cover_edition = "街角花だより 新装版・ゼノンコミックスDX／コアミックス（2022）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/486720370X"
label = "Amazon"
category = "shop"

[works.original]
title = "街角花だより（明石版）"
author = "こうの史代"
start = "1995"
end = "1996"
date_basis = "issue"
magazine = "mag-20"
magazine_label = "漫画アクションファミリー増刊「クレヨンしんちゃん特集号」"
issue_start = "10"
issue_end = "6"
chapter_count = "10"
collection = "街角花だより"

[works.debut]
status = "partial"
issue_date = "1995"
release_date = ""
checked_at = "2026-12-13"
notes = "文化庁の作家紹介が1995〜1996年を確認。明石版と後年の日和版を混同しない。原表の開始10号の独立確認・実売日は未了。"
sources = [ "https://www.bunka.go.jp/j-mediaarts/archive/2016/assets/images/15/pdf/press_release_jp.pdf#page=5", "https://chss.nuk.edu.tw/var/file/41/1041/img/981/903169688.pdf#page=5" ]

[works.sources]
debut_notes = [ "https://www.bunka.go.jp/j-mediaarts/archive/2016/assets/images/15/pdf/press_release_jp.pdf#page=5", "https://chss.nuk.edu.tw/var/file/41/1041/img/981/903169688.pdf#page=5" ]
start = [ "https://www.bunka.go.jp/j-mediaarts/archive/2016/assets/images/15/pdf/press_release_jp.pdf#page=5" ]

[[works]]
id = "work-067"
title = "ラヴァーズ・キス"
author = "吉田秋生"
start = "1995-04"
end = "1996"
date_basis = "issue"
magazine = "mag-37"
magazine_label = "別冊少女コミック"
issue_start = "1995年4月号"
issue_end = ""
volumes = "1"
chapter_count = "6"
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-067.png"
cover_source = "https://shogakukan-comic.jp/book?isbn=9784091911834"
cover_image_url = "https://shogakukan-comic.jp/book-images/w400/books/4091911838.jpg"
links = []
chapters = []
cover_edition = "ラヴァーズ・キス・小学館文庫（1999、全1巻）"

[works.original]
title = "ラヴァーズ・キス"
author = "吉田秋生"
start = "1995"
end = "1996"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1995-04"
release_date = ""
checked_at = "2026-12-13"
notes = "別冊少女コミック1995年4月号〜1996年2月号。作品年譜に6回を記録。巻数は初版2巻と文庫1巻があるため原表の1巻を保持。実売日未確認。"
sources = [ "https://kotobank.jp/word/らヴあーずきす-746298", "https://www.ne.jp/asahi/okumura/callenreese/yoshida/works.html" ]

[works.sources]
debut_notes = [ "https://kotobank.jp/word/らヴあーずきす-746298", "https://www.ne.jp/asahi/okumura/callenreese/yoshida/works.html" ]
chapter_count = [ "https://www.ne.jp/asahi/okumura/callenreese/yoshida/works.html" ]
start = [ "https://kotobank.jp/word/らヴあーずきす-746298" ]
issue_start = [ "https://kotobank.jp/word/らヴあーずきす-746298" ]
magazine_label = [ "https://kotobank.jp/word/らヴあーずきす-746298" ]

[[works]]
id = "work-068"
title = "ハトシェプスト"
author = "山岸涼子"
start = "1995-10"
end = ""
date_basis = "issue"
magazine = "mag-40"
magazine_label = "セリエミステリー"
issue_start = "1995年10月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-068.png"
cover_source = "https://books.bunshun.jp/ud/book/num/9784168110481"
cover_image_url = "https://b-bunshun.ismcdn.jp/mwimgs/3/9/480/img_397884d6edcb821c6de228f8477c116835465.jpg"
links = []
chapters = []
cover_edition = "ハトシェプスト・文春文庫ビジュアル版（1998）"

[works.original]
title = "ハトシェプスト"
author = "山岸涼子"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "解説「女が女と交わることによって、少女は男性性を植え付けられる」"

[works.debut]
status = "issue_confirmed"
issue_date = "1995-10"
release_date = ""
checked_at = "2026-12-13"
notes = "デジタル大辞泉プラスはセリエミステリー1995年10月号〜1996年4月号と記録。実売日未確認。"
sources = [ "https://kotobank.jp/word/はとしぇぷすと-3163467" ]

[works.sources]
debut_notes = [ "https://kotobank.jp/word/はとしぇぷすと-3163467" ]
start = [ "https://kotobank.jp/word/はとしぇぷすと-3163467" ]
magazine_label = [ "https://kotobank.jp/word/はとしぇぷすと-3163467" ]
issue_start = [ "https://kotobank.jp/word/はとしぇぷすと-3163467" ]

[[works]]
id = "work-069"
title = "STAINLESS NIGHT―2021 SAYAKA"
author = "亜麻木硅"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-069.png"
cover_source = "https://books.rakuten.co.jp/rb/10054125/"
cover_image_url = "https://tshop.r10s.jp/book/cabinet/8838/88386192.jpg?downsize=600:*"
chapters = []
cover_edition = "STAINLESS NIGHT 2021 SAYAKA・2003年版／ISBN 9784883861927"

[[works.links]]
url = "https://books.rakuten.co.jp/rb/10054125/"
label = "楽天ブックス"
category = "shop"

[works.original]
title = "STAINLESS NIGHT―2021 SAYAKA"
author = "亜麻木硅"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "2021 SAYAKAの著者と2003年再版を確認。1995年の初版本・雑誌初出号は未確認。再版年月を初出へ流用しない。"
sources = [ "https://books.rakuten.co.jp/rb/10054125/" ]

[works.sources]
debut_notes = [ "https://books.rakuten.co.jp/rb/10054125/" ]
author = [ "https://books.rakuten.co.jp/rb/10054125/" ]

[[works]]
id = "work-070"
title = "ラブタンバリン"
author = "後藤羽矢子"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "2"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-070.png"
cover_source = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1187651191"
cover_image_url = "https://img.mandarake.co.jp/webshopimg/01/01/097/0101104097/01011040970.jpg"
chapters = []
cover_edition = "ラブタンバリン・フランス書院コミック文庫"

[[works.links]]
url = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1187651191"
label = "まんだらけ"
category = "shop"

[works.original]
title = "ラブタンバリン"
author = "後藤羽矢子"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "1999年文庫版と2003年復刻版を確認。これらを原表1995年の雑誌初出の根拠には使わない。初出誌・号は未確認。"
sources = [ "https://www.books.or.jp/book-details/9784829673881", "https://www5f.biglobe.ne.jp/~Narisama/hayako.HTM" ]

[works.sources]
debut_notes = [ "https://www.books.or.jp/book-details/9784829673881", "https://www5f.biglobe.ne.jp/~Narisama/hayako.HTM" ]

[[works]]
id = "work-071"
title = "リカって感じ！？"
author = "高嶋りか"
start = "1995-06"
end = "1996"
date_basis = "issue"
magazine = "mag-21"
magazine_label = "フリーネ → anise"
issue_start = "フリーネ 第1号（1995年6月15日号）"
issue_end = ""
volumes = ""
chapter_count = ""
collection = ""
summary = "東京の女子短大に進学したリカは、新宿二丁目で美大生のミホと出会う。二人の交際と学生生活を描く。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = "O"
cover = "covers/work-071.png"
cover_source = "https://www.suruga-ya.jp/kaitori/kaitori_detail/XA23274"
cover_image_url = "https://cdn.suruga-ya.jp/pics_webp/boxart_m/xa23274m.jpg.webp"
chapters = []
cover_edition = "リカって感じ!?・anise別冊／テラ出版（2003）"

[[works.links]]
url = "https://www.suruga-ya.jp/kaitori/kaitori_detail/XA23274"
label = "駿河屋"
category = "shop"

[works.original]
title = "リカって感じ！？"
author = "高嶋りか"
start = "1995"
end = "1996"
date_basis = "issue"
magazine = "mag-21"
magazine_label = "フリーネ → anise"
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "https://en.wikipedia.org/wiki/Rica_%27tte_Kanji!%3F"
links = "[\\"https://en.wikipedia.org/wiki/Rica_%27tte_Kanji!%3F\\"]"

[works.debut]
status = "issue_confirmed"
issue_date = "1995-06-15"
release_date = ""
checked_at = "2026-12-13"
notes = "創刊号目次転記で掲載を確認。1995年6月15日は号標・発行表示の可能性があるため実際の発売日には採用しない。1996年以降のanise移籍と区別。"
sources = [ "https://lily.matrix.jp/yuri/index.cgi?page=フリーネ" ]

[works.sources]
debut_notes = [ "https://lily.matrix.jp/yuri/index.cgi?page=フリーネ" ]
start = [ "https://lily.matrix.jp/yuri/index.cgi?page=フリーネ" ]
issue_start = [ "https://lily.matrix.jp/yuri/index.cgi?page=フリーネ" ]
summary = [ "https://en.wikipedia.org/wiki/Rica_'tte_Kanji!%3F" ]

[[works]]
id = "work-072"
title = "続けるためのいくつかの方法"
author = "山村路"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "最後の初恋"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-072.png"
cover_source = "https://www.amazon.co.jp/dp/4906011136"
cover_image_url = "https://m.media-amazon.com/images/I/41X7jS7CURL.jpg"
chapters = []
cover_edition = "収録集「最後の初恋」・ジュネコミックス／マガジン・マガジン"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4906011136"
label = "Amazon"
category = "shop"

[works.original]
title = "続けるためのいくつかの方法"
author = "山村路"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "既存の二次資料が「最後の初恋」収録を明記。初出1995年との記載はあるが、雑誌・巻号・実売日は未確認。原表の年を暫定保持。"
sources = [ "https://lily.matrix.jp/yuri/index.cgi?page=20世紀の百合漫画" ]

[works.sources]
debut_notes = [ "https://lily.matrix.jp/yuri/index.cgi?page=20世紀の百合漫画" ]
collection = [ "https://lily.matrix.jp/yuri/index.cgi?page=20%E4%B8%96%E7%B4%80%E3%81%AE%E7%99%BE%E5%90%88%E6%BC%AB%E7%94%BB" ]

[[works]]
id = "work-073"
title = "小さな願い"
author = "南Q太"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "デイト"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-073.png"
cover_source = "https://www.amazon.co.jp/dp/439638033X"
cover_image_url = "https://m.media-amazon.com/images/I/610Tz+gSp2L._SY385_.jpg"
chapters = []
cover_edition = "収録集「デイト」・祥伝社コミック文庫／南Q太傑作選2（2006）"

[[works.links]]
url = "https://tricolour22.hatenablog.com/entry/2015/12/25/000800"
label = "tricolour22"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/439638033X"
label = "Amazon"
category = "shop"

[works.original]
title = "小さな願い"
author = "南Q太"
start = "1995"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "読者の収録作品紹介で「デイト」収録を確認。後年の傑作選再録と区別し、原表1995年の雑誌初出号・実売日は未確認。"
sources = [ "https://tricolour22.hatenablog.com/entry/2015/12/25/000800", "https://mangaseek.net/work/19478.html" ]

[works.sources]
debut_notes = [ "https://tricolour22.hatenablog.com/entry/2015/12/25/000800", "https://mangaseek.net/work/19478.html" ]
collection = [ "https://tricolour22.hatenablog.com/entry/2015/12/25/000800" ]

[[works]]
id = "work-074"
title = "Blue"
author = "魚喃キリコ"
start = "1996-01"
end = ""
date_basis = "issue"
magazine = "mag-38"
magazine_label = "COMICアレ！"
issue_start = "1996年1月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-074.png"
cover_source = "https://www.kodansha.co.jp/book/products/0000341938"
cover_image_url = "https://dvs-cover.kodansha.co.jp/0000341938/PDmIF7DZDFddLXex4R28YLMQ3RsI6qgl4nA3WCcq.jpg"
links = []
chapters = []
cover_edition = "blue・講談社復刊版（2020）"

[works.original]
title = "Blue"
author = "魚喃キリコ"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1996-01"
release_date = ""
checked_at = "2026-12-13"
notes = "COMICアレ！1996年1〜10月号。学術資料でも1996年同誌連載を確認。1995年12月2日という実売日候補は原資料未確認のため未採用。1997年単行本・2020年復刊の日付とは区別。"
sources = [ "https://bgm.tv/subject/30309", "https://kansai-u.repo.nii.ac.jp/record/18291/files/KU-1100-20020325-02.pdf" ]

[works.sources]
debut_notes = [ "https://bgm.tv/subject/30309", "https://kansai-u.repo.nii.ac.jp/record/18291/files/KU-1100-20020325-02.pdf" ]
start = [ "https://bgm.tv/subject/30309" ]
issue_start = [ "https://bgm.tv/subject/30309" ]
magazine_label = [ "https://bgm.tv/subject/30309" ]

[[works]]
id = "work-075"
title = "ラブ・ヴァイブス"
author = "桜沢エリカ"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-075.png"
cover_source = "https://www.amazon.co.jp/dp/B014J1FA14"
cover_image_url = "https://m.media-amazon.com/images/I/51U-s7kWasL._SY445_SX342_QL70_ML2_.jpg"
chapters = []
cover_edition = "シーツの隙間／ラブ・ヴァイブス 合本・祥伝社コミック文庫・Kindle版"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B014J1FA14"
label = "Amazon"
category = "shop"

[works.original]
title = "ラブ・ヴァイブス"
author = "桜沢エリカ"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "集英社刊Love Vibesと後年の合本を確認。合本のFEEL YOUNG表記だけから本作初出誌を推定しない。原表1996年の初出号は未確認。"
sources = [ "https://ebookjapan.yahoo.co.jp/books/117336/A000043094/" ]

[works.sources]
debut_notes = [ "https://ebookjapan.yahoo.co.jp/books/117336/A000043094/" ]

[[works]]
id = "work-076"
title = "シーツの隙間"
author = "桜沢エリカ"
start = "1995-08"
end = ""
date_basis = "issue"
magazine = "mag-17"
magazine_label = "フィールヤング"
issue_start = "1995年8月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = "親密に過ごすサキとミナコ。ミナコがサキに抱く激しい想いが、二人の関係を変えていく。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-076.png"
cover_source = "https://mangal-db.com/manga/sheets-no-sukima"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1561/9784396761561.gif?_ex=200x200"
links = []
chapters = []
cover_edition = "シーツの隙間・FEEL COMICS GOLD（1996）"

[works.original]
title = "シーツの隙間"
author = "桜沢エリカ"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1995-08"
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録はFEEL YOUNG1995年8月号開始。原表1996年は単行本刊行年。実売日未確認で8月1日を発売日とは断定しない。"
sources = [ "https://mangaseek.net/work/25939.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/25939.html" ]
start = [ "https://mangaseek.net/work/25939.html" ]
magazine_label = [ "https://mangaseek.net/work/25939.html" ]
issue_start = [ "https://mangaseek.net/work/25939.html" ]
summary = [ "https://mangal-db.com/manga/sheets-no-sukima" ]

[[works]]
id = "work-077"
title = "君にムラムラ"
author = "南Q太"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-42"
magazine_label = "まんがジャパンダ"
issue_start = "1996年 No.4"
issue_end = ""
volumes = "短"
chapter_count = "1"
collection = "かみさまお願い"
summary = ""
notes = ""
publication_details = ""
romance = "X"
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-077.png"
cover_source = "https://www.amazon.co.jp/dp/4396380291"
cover_image_url = "https://m.media-amazon.com/images/I/816s34EZM0L._SY342_.jpg"
chapters = []
cover_edition = "収録集「かみさまお願い」・祥伝社コミック文庫／南Q太傑作選1（2005）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4396380291"
label = "Amazon"
category = "shop"

[works.original]
title = "君にムラムラ"
author = "南Q太"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = "1"
collection = "かみさまお願い"
summary = "付き合ってた男は実は成りたい自分、男になって女友達とセックスする夢見た"

[works.debut]
status = "issue_confirmed"
issue_date = "1996"
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録はまんがジャパンダ1996年No.4と記録。No.4を4月とは扱わない。収録集は原表の「かみさまお願い」を確認。実売日未確認。"
sources = [ "https://mangaseek.net/work/19490.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/19490.html" ]
start = [ "https://mangaseek.net/work/19490.html" ]
magazine_label = [ "https://mangaseek.net/work/19490.html" ]
issue_start = [ "https://mangaseek.net/work/19490.html" ]
collection = [ "https://mangaseek.net/work/19490.html" ]

[[works]]
id = "work-078"
title = "楽しい放課後"
author = "南Q太"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "愚図な女ばかりじゃないぜ"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-078.png"
cover_source = "https://www.amazon.co.jp/dp/482119631X"
cover_image_url = "https://m.media-amazon.com/images/I/51whuCj2oCL._SY385_.jpg"
chapters = []
cover_edition = "収録集「愚図な女ばかりじゃないぜ」・BUNKA COMICS／ぶんか社（1997）"

[[works.links]]
url = "https://tricolour22.hatenablog.com/entry/2015/12/25/000800"
label = "tricolour22"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/482119631X"
label = "Amazon"
category = "shop"

[works.original]
title = "楽しい放課後"
author = "南Q太"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "収録作品紹介で「楽しい放課後」2編の収録を確認。1997年の単行本書誌は原表1996年の初出を証明しない。雑誌開始号・実売日は未確認。"
sources = [ "https://tricolour22.hatenablog.com/entry/2015/12/25/000800", "https://mangal-db.com/manga/guzu-na-onna-bakari-janaize" ]

[works.sources]
debut_notes = [ "https://tricolour22.hatenablog.com/entry/2015/12/25/000800", "https://mangal-db.com/manga/guzu-na-onna-bakari-janaize" ]
collection = [ "https://tricolour22.hatenablog.com/entry/2015/12/25/000800" ]

[[works]]
id = "work-079"
title = "少女革命ウテナ"
author = "さいとうちほ"
start = "1996-09"
end = "1999"
date_basis = "issue"
magazine = "mag-30"
magazine_label = "ちゃお"
issue_start = "1996年9月号（本編）"
issue_end = ""
volumes = "6"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-079.png"
cover_source = "https://mangaseek.net/work/21428.html"
cover_image_url = "https://images-na.ssl-images-amazon.com/images/P/409136084X.09.LZZZZZZZ.jpg"
links = []
chapters = []
cover_edition = "少女革命ウテナ 1・ちゃおフラワーコミックス"

[works.original]
title = "少女革命ウテナ"
author = "さいとうちほ"
start = "1996"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1996-09"
release_date = ""
checked_at = "2026-12-13"
notes = "本編第一話は1996年9月号。6月号は「バラの刻印 少女革命ウテナ序章」で、本編との混同を避けて別記。実際の発売月日は未確認。"
sources = [ "https://mangaseek.net/work/21428.html", "https://mangaseek.net/work/21429.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/21428.html", "https://mangaseek.net/work/21429.html" ]
start = [ "https://mangaseek.net/work/21428.html" ]
issue_start = [ "https://mangaseek.net/work/21428.html" ]
magazine_label = [ "https://mangaseek.net/work/21428.html" ]

[[works]]
id = "work-080"
title = "にくらしいあなたへ"
author = "森永みるく"
start = "1996"
end = "1997"
date_basis = "issue"
magazine = "mag-22"
magazine_label = "コミック快楽天"
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = "7"
collection = "にくらしいあなたへ"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-080.png"
cover_source = "https://www.amazon.co.jp/dp/4898294146"
cover_image_url = "https://m.media-amazon.com/images/I/51hqj8-6OzL._SY342_.jpg"
chapters = []
cover_edition = "にくらしいあなたへ・ワニマガジンコミックス／ISBN 9784898294147"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20081108/1226120367"
label = "石壁に百合の花咲く"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4898294146"
label = "Amazon"
category = "shop"

[works.original]
title = "にくらしいあなたへ"
author = "森永みるく"
start = "1996"
end = "1997"
date_basis = "issue"
magazine = "mag-22"
magazine_label = "コミック快楽天"
issue_start = ""
issue_end = ""
chapter_count = "7"
collection = "にくらしいあなたへ"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "同名収録集の書評・書籍の存在を確認。2000年の単行本刊行を1996年の雑誌初出と混同しない。原表1996〜97年の開始号・実売日は未確認。"
sources = [ "https://www.ishiyuri.com/entry/20081108/1226120367" ]

[works.sources]
debut_notes = [ "https://www.ishiyuri.com/entry/20081108/1226120367" ]

[[works]]
id = "work-081"
title = "エンジェル・ブレス"
author = "桜沢エリカ"
start = "1993-08"
end = ""
date_basis = "issue"
magazine = "mag-17"
magazine_label = "フィールヤング"
issue_start = "1993年8月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-081.png"
cover_source = "https://mangal-db.com/manga/angel-bless"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1592/9784396761592.gif?_ex=200x200"
links = []
chapters = []
cover_edition = "エンジェル・ブレス・FEEL COMICS（1997）"

[works.original]
title = "エンジェル・ブレス"
author = "桜沢エリカ"
start = "1997"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1993-08"
release_date = ""
checked_at = "2026-12-13"
notes = "デジタル大辞泉プラスと作品目録がFEEL YOUNG1993年8月号で一致。原表1997年は単行本刊行年。実売日未確認。"
sources = [ "https://kotobank.jp/word/えんじぇるぶれす-698258", "https://mangaseek.net/work/25956.html" ]

[works.sources]
debut_notes = [ "https://kotobank.jp/word/えんじぇるぶれす-698258", "https://mangaseek.net/work/25956.html" ]
start = [ "https://kotobank.jp/word/えんじぇるぶれす-698258" ]
magazine_label = [ "https://kotobank.jp/word/えんじぇるぶれす-698258" ]
issue_start = [ "https://kotobank.jp/word/えんじぇるぶれす-698258" ]

[[works]]
id = "work-082"
title = "ひみつの階段"
author = "紺野キタ"
start = "1995-05"
end = "2000"
date_basis = "issue"
magazine = "mag-39"
magazine_label = "コミックFantasy"
issue_start = "12号（1995年5月刊）"
issue_end = ""
volumes = "2"
chapter_count = ""
collection = ""
summary = "祥華女学院の寄宿舎を舞台に、少女たちの日常と不思議な出会いを描く連作。過去と現在が交わり、異なる世代の物語がつながっていく。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-082.png"
cover_source = "https://www.poplar.co.jp/book/search/result/archive/8681001.html"
cover_image_url = "https://www.poplar.co.jp/img/cms/book/original/978-4-591-07206-6.jpg"
links = []
chapters = []
cover_edition = "ひみつの階段1・POPLARコミックス Azone（2002）"

[works.original]
title = "ひみつの階段"
author = "紺野キタ"
start = "1997"
end = "2000"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1995-05"
release_date = ""
checked_at = "2026-12-13"
notes = "本編はコミックFantasy12号〜26号（1995〜1998年）。第12号の書誌年月は1995年5月。原表の1997年は単行本年。原表の終了2000年は追加編を含む可能性があり保持。月内の発売日は未確認。"
sources = [ "https://ja.wikipedia.org/wiki/ひみつの階段", "https://ja.wikipedia.org/wiki/コミックFantasy" ]

[works.sources]
debut_notes = [ "https://ja.wikipedia.org/wiki/ひみつの階段", "https://ja.wikipedia.org/wiki/コミックFantasy" ]
start = [ "https://ja.wikipedia.org/wiki/ひみつの階段", "https://ja.wikipedia.org/wiki/コミックFantasy" ]
issue_start = [ "https://ja.wikipedia.org/wiki/ひみつの階段", "https://ja.wikipedia.org/wiki/コミックFantasy" ]
magazine_label = [ "https://ja.wikipedia.org/wiki/ひみつの階段" ]
summary = [ "https://ja.wikipedia.org/wiki/ひみつの階段" ]

[[works]]
id = "work-083"
title = "First Kiss"
author = "松原香織"
start = "1997"
end = "1998"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-083.png"
cover_source = "https://www.amazon.co.jp/dp/4812604389"
cover_image_url = "https://m.media-amazon.com/images/I/51hhGXy4T1L._SY445_SX342_ML2_.jpg"
chapters = []
cover_edition = "First Kiss・DOコミックス／東京三世社"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20071022/1193064590"
label = "石壁に百合の花咲く"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4812604389"
label = "Amazon"
category = "shop"

[works.original]
title = "First Kiss"
author = "松原香織"
start = "1997"
end = "1998"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "単行本First kissの作者と出版社は確認。1997〜98年の雑誌初出期間・期号と実売日は未確認。"
sources = [ "https://www.ishiyuri.com/entry/20071022/1193064590" ]

[works.sources]
debut_notes = [ "https://www.ishiyuri.com/entry/20071022/1193064590" ]

[[works]]
id = "work-084"
title = "麗人な女性"
author = "小林拓己"
start = "1997"
end = "1999"
date_basis = "issue"
magazine = "mag-46"
magazine_label = "美粋"
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-084.png"
cover_source = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1087317425"
cover_image_url = "https://img.mandarake.co.jp/webshopimg/01/01/386/0101081386/01010813861.jpg"
chapters = []
cover_edition = "麗人な女性・エメラルドコミックス／宙出版・主婦と生活社"

[[works.links]]
url = "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html"
label = "百合な日々"
category = "review"

[[works.links]]
url = "https://order.mandarake.co.jp/order/detailPage/item?itemCode=1087317425"
label = "まんだらけ"
category = "shop"

[works.original]
title = "麗人な女性"
author = "小林拓己"
start = "1997"
end = "1999"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "当時の読者記録が美粋掲載と明記。1999年単行本年とは区別。原表1997年開始の具体的な号は未確認。"
sources = [ "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html" ]

[works.sources]
debut_notes = [ "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html" ]
magazine_label = [ "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html" ]

[[works]]
id = "work-085"
title = "GIRL FRIEND"
author = "森永みるく"
start = "1997"
end = ""
date_basis = "issue"
magazine = "mag-44"
magazine_label = "COMICアリスくらぶ"
issue_start = "Vol.1"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "STUDY AFTER SCHOOL"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-085.png"
cover_source = "https://www.suruga-ya.jp/kaitori/kaitori_detail/XD946"
cover_image_url = "https://cdn.suruga-ya.jp/pics_webp/boxart_m/xd946m.jpg.webp"
chapters = []
cover_edition = "収録集「STUDY AFTER SCHOOL」新装版・コアマガジン（2001）／ISBN 9784877344382"

[[works.links]]
url = "https://www.suruga-ya.jp/kaitori/kaitori_detail/XD946"
label = "駿河屋"
category = "shop"

[works.original]
title = "GIRL FRIEND"
author = "森永みるく"
start = "1997"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "単行本初出表示の転記でCOMICアリスくらぶVol.1と確認。1997年12月は収録集刊行で、雑誌初出年は未確認。原表1997年を暫定保持し、後年のGIRL FRIENDSとは区別。"
sources = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]

[works.sources]
debut_notes = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
magazine_label = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
issue_start = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
collection = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]

[[works]]
id = "work-086"
title = "リベルラ"
author = "松原香織"
start = "1997"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-086.png"
cover_source = "https://www.amazon.co.jp/dp/4807831119"
cover_image_url = "https://m.media-amazon.com/images/I/51HBaey1hkL._SY445_SX342_ML2_.jpg"
chapters = []
cover_edition = "リベルラ・TOEN COMICS／桃園書房"
cover_blur = true

[[works.links]]
url = "https://www.amazon.co.jp/dp/4807831119"
label = "Amazon"
category = "shop"

[works.original]
title = "リベルラ"
author = "松原香織"
start = "1997"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "2000年当時の書評で、のえるとモナミの物語がエスケープへ続くことを確認。1997年の雑誌初出期次は未確認。"
sources = [ "https://hkimoto.sakura.ne.jp/archive/neko_r/nkr_db02.htm" ]

[works.sources]
debut_notes = [ "https://hkimoto.sakura.ne.jp/archive/neko_r/nkr_db02.htm" ]

[[works]]
id = "work-087"
title = "あたしの女に手を出すな"
author = "南Q太"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-087.png"
cover_source = "https://www.amazon.co.jp/dp/4870313812"
cover_image_url = "https://m.media-amazon.com/images/I/51SV6ETM8ML._SY342_.jpg"
chapters = []
cover_edition = "あたしの女に手を出すな・飛鳥新社（1999）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4870313812"
label = "Amazon"
category = "shop"

[works.original]
title = "あたしの女に手を出すな"
author = "南Q太"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "単行本書誌と著者は確認。1999年の単行本日付を1998年の対象短編の初出に使わない。雑誌初出・実売日は未確認。"
sources = [ "https://www.netoff.co.jp/detail/0000940335/" ]

[works.sources]
debut_notes = [ "https://www.netoff.co.jp/detail/0000940335/" ]

[[works]]
id = "work-088"
title = "メア"
author = "森永みるく"
start = "1998"
end = "2003"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-088.png"
cover_source = "https://fuyuri.seesaa.net/article/MilkMorinaga-Mare.html"
cover_image_url = "https://fuyuri.up.seesaa.net/image/MilkMorinaga_mare-1.jpg"
chapters = []
cover_edition = "メア・ワニマガジンコミックス／書評掲載の現物カバー写真（下部注記を除去）"

[[works.links]]
url = "https://fuyuri.seesaa.net/article/MilkMorinaga-Mare.html"
label = "fuyuri.seesaa.net"
category = "review"

[works.original]
title = "メア"
author = "森永みるく"
start = "1998"
end = "2003"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "2003年刊単行本と作品を確認。原表1998年の連載開始号は未確認であり、単行本2003年を初出へ上書きしない。"
sources = [ "https://fuyuri.seesaa.net/article/MilkMorinaga-Mare.html" ]

[works.sources]
debut_notes = [ "https://fuyuri.seesaa.net/article/MilkMorinaga-Mare.html" ]

[[works]]
id = "work-089"
title = "電波ブギ 1,2"
author = "森永みるく"
start = "1998-03"
end = ""
date_basis = "issue"
magazine = "mag-45"
magazine_label = "漫画ホットミルク"
issue_start = "1998年3月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "MILK SHELL"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-089.png"
cover_source = "https://www.amazon.co.jp/dp/487734568X"
cover_image_url = "https://m.media-amazon.com/images/I/514Wp0tpoeL._SY342_.jpg"
cover_edition = "収録集「MILK SHELL（ミルクシェル）」・ホットミルクコミックス148／コアマガジン（2002）"
cover_blur = true

[[works.links]]
url = "https://www.amazon.co.jp/dp/487734568X"
label = "Amazon"
category = "shop"

[[works.chapters]]
date = "1998-03"
title = "電波ブギ"
sources = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313", "https://www.suruga-ya.jp/kaitori/kaitori_detail/ZMEU9803" ]

[[works.chapters]]
date = "2002-04"
title = "電波ブギ2"
sources = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]

[works.original]
title = "電波ブギ 1,2"
author = "森永みるく"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1998-03"
release_date = ""
checked_at = "2026-12-13"
notes = "初出転記と現物目次で第1作は漫画ホットミルク1998年3月号。第2作はコミックメガキューブ2002年4月号で、2作とも1998年ではない。初出が2000年以前の第1作を残し続編は各話記録へ。実売日未確認。"
sources = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313", "https://www.suruga-ya.jp/kaitori/kaitori_detail/ZMEU9803" ]

[works.sources]
debut_notes = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313", "https://www.suruga-ya.jp/kaitori/kaitori_detail/ZMEU9803" ]
start = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
magazine_label = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
issue_start = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
collection = [ "https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313" ]
adult = [ "https://www.amazon.co.jp/dp/487734568X" ]

[[works]]
id = "work-090"
title = "綺蹟御殿"
author = "WAKO / パピヨン如月"
start = "1998"
end = "1999"
date_basis = "issue"
magazine = "mag-46"
magazine_label = "美粋"
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-090.png"
cover_source = "https://www.amazon.co.jp/dp/4872872851"
cover_image_url = "https://m.media-amazon.com/images/I/51ebrnNGdIL._SY342_.jpg"
chapters = []
cover_edition = "綺蹟御殿・WAKO・エメラルドコミックス／宙出版"

[[works.links]]
url = "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html"
label = "百合な日々"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4872872851"
label = "Amazon"
category = "shop"

[works.original]
title = "綺蹟御殿"
author = "WAKO / パピヨン如月"
start = "1998"
end = "1999"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "当時の読者記録が美粋掲載と明記。1999年2月は単行本書誌。原表1998年の開始号・実売日は未確認。"
sources = [ "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html", "https://www.kinokuniya.co.jp/f/dsg-01-9784872872859" ]

[works.sources]
debut_notes = [ "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html", "https://www.kinokuniya.co.jp/f/dsg-01-9784872872859" ]
magazine_label = [ "https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html" ]

[[works]]
id = "work-091"
title = "Dystopia"
author = "桂木すずし"
start = "1998"
end = "2001"
date_basis = "issue"
magazine = "mag-47"
magazine_label = "コミックガム"
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-091.png"
cover_source = "https://www.suruga-ya.jp/product/detail/504005218"
cover_image_url = "https://cdn.suruga-ya.jp/database/pics_webp/game/504005218.jpg.webp"
chapters = []
cover_edition = "Dystopia・ガムコミックス／ワニブックス（2001）"

[[works.links]]
url = "https://www.suruga-ya.jp/product/detail/504005218"
label = "駿河屋"
category = "shop"

[works.original]
title = "Dystopia"
author = "桂木すずし"
start = "1998"
end = "2001"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録と当時の雑誌感想でコミックガム掲載を確認。1998年の第1話掲載号は未確認で、2001年単行本年とは区別。"
sources = [ "https://mangaseek.net/work/27823.html", "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=11" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/27823.html", "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=11" ]
magazine_label = [ "https://mangaseek.net/work/27823.html" ]

[[works]]
id = "work-092"
title = "上級生"
author = "咲香里"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = "4"
collection = "Sweet & Bitter"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = "O"
read = ""
cover = "covers/work-092.png"
cover_source = "https://www.amazon.co.jp/dp/4773005521"
cover_image_url = "https://m.media-amazon.com/images/I/51KqUx2h4wL._SY385_.jpg"
chapters = []
cover_edition = "収録集「Sweet & Bitter」・カルトコミックス／笠倉出版社"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20081016/1224126889"
label = "石壁に百合の花咲く"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4773005521"
label = "Amazon"
category = "shop"

[works.original]
title = "上級生"
author = "咲香里"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "『Sweet&Bitter』(1998) 収録"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "書評でSweet & Bitter収録の全4話と確認。1998年1月は収録集書誌で、対象4話の雑誌初出期次・実売日は未確認。"
sources = [ "https://www.ishiyuri.com/entry/20081016/1224126889" ]

[works.sources]
debut_notes = [ "https://www.ishiyuri.com/entry/20081016/1224126889" ]
collection = [ "https://www.ishiyuri.com/entry/20081016/1224126889" ]
chapter_count = [ "https://www.ishiyuri.com/entry/20081016/1224126889" ]

[[works]]
id = "work-093"
title = "禁断のくちづけ"
author = "ももち麗子"
start = "1997"
end = ""
date_basis = "issue"
magazine = "mag-50"
magazine_label = "ザ・フレンド"
issue_start = "1997年春号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "いたみ"
summary = "男性との関係で傷つく母や友人を見て育ったリリカは、転校生のカンナと親しくなる。友情を超える想いを抱く一方、カンナの家庭の事情を知ることになる。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-093.png"
cover_source = "https://www.kodansha.co.jp/comic/products/0000036484"
cover_image_url = "https://dvs-cover.kodansha.co.jp/0000036484/k9rcZCzsptX4dmRLoIjvxW36vebc7aB0XA0RUVyU.jpg"
links = []
chapters = []
cover_edition = "収録短編集「いたみ」・講談社コミックスデザート（1998）"

[works.original]
title = "禁断の口づけ"
author = "ももち麗子"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = "いたみ"
summary = "http://occult-atoaji.sakura.ne.jp/?p=6910"
links = "[\\"http://occult-atoaji.sakura.ne.jp/?p=6910\\"]"

[works.debut]
status = "issue_confirmed"
issue_date = "1997"
release_date = ""
checked_at = "2026-12-13"
notes = "講談社公式「いたみ」の作品別初出欄が1997年春号と明記。題名は「口づけ」ではなく「くちづけ」。1998年7月9日は収録単行本発売日であり雑誌初出ではない。春号を特定月には変換しない。実売日未確認。"
sources = [ "https://www.kodansha.co.jp/comic/products/0000036484", "https://comic-days.com/episode/10834108156639518713" ]

[works.sources]
debut_notes = [ "https://www.kodansha.co.jp/comic/products/0000036484", "https://comic-days.com/episode/10834108156639518713" ]
title = [ "https://www.kodansha.co.jp/comic/products/0000036484" ]
start = [ "https://www.kodansha.co.jp/comic/products/0000036484" ]
magazine_label = [ "https://www.kodansha.co.jp/comic/products/0000036484" ]
issue_start = [ "https://www.kodansha.co.jp/comic/products/0000036484" ]
collection = [ "https://www.kodansha.co.jp/comic/products/0000036484" ]
summary = [ "http://occult-atoaji.sakura.ne.jp/?p=6910" ]

[[works]]
id = "work-094"
title = "トレモロ"
author = "中井芽菜"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "DIVE"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-094.png"
cover_source = "https://www.fukkan.com/fk/VoteDetail?no=20653"
cover_image_url = "https://images-na.ssl-images-amazon.com/images/P/4088487788.09.LZZZZZZZ.jpg"
links = []
chapters = []
cover_edition = "収録集「DIVE」・ぶ〜けマーガレットコミックス／集英社（1998）／ISBN 9784088487786"

[works.original]
title = "トレモロ"
author = "中井芽菜"
start = "1998"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録と復刊情報で中井芽菜「DIVE」収録を確認。初出誌・号と実売日は未確認。"
sources = [ "https://mangaseek.net/work/17196.html", "https://www.fukkan.com/fk/VoteDetail?no=20653" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/17196.html", "https://www.fukkan.com/fk/VoteDetail?no=20653" ]
collection = [ "https://mangaseek.net/work/17196.html" ]

[[works]]
id = "work-095"
title = "天井の下 4話"
author = "南Q太"
start = "1999-03"
end = ""
date_basis = "issue"
magazine = "mag-17"
magazine_label = "フィールヤング"
issue_start = "1999年3月号（第4話）"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-095.png"
cover_source = "https://www.amazon.co.jp/dp/439676202X"
cover_image_url = "https://m.media-amazon.com/images/I/81X4ASJlApL._SY385_.jpg"
chapters = []
cover_edition = "天井の下・フィールコミックスゴールド／祥伝社（1999、第4話収録）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/439676202X"
label = "Amazon"
category = "shop"

[works.original]
title = "天井の下 4話"
author = "南Q太"
start = "1999"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1999-03"
release_date = ""
checked_at = "2026-12-13"
notes = "祥伝社公式初出欄はシリーズ第1〜4話を1997年12月、1998年8月、1999年1月・3月と列挙。原表の対象は「4話」なので第4話の1999年3月号へ定位し、シリーズ開始1997年へは変更しない。実売日未確認。"
sources = [ "https://www.shodensha.co.jp/s-book/feel_comics/qta01.htm" ]

[works.sources]
debut_notes = [ "https://www.shodensha.co.jp/s-book/feel_comics/qta01.htm" ]
start = [ "https://www.shodensha.co.jp/s-book/feel_comics/qta01.htm" ]
magazine_label = [ "https://www.shodensha.co.jp/s-book/feel_comics/qta01.htm" ]
issue_start = [ "https://www.shodensha.co.jp/s-book/feel_comics/qta01.htm" ]

[[works]]
id = "work-096"
title = "恋愛物語"
author = "南Q太"
start = "1999-07"
end = ""
date_basis = "issue"
magazine = "mag-17"
magazine_label = "フィールヤング"
issue_start = "1999年7月号（読切版）"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "地下鉄の風に吹かれて"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-096.png"
cover_source = "https://www.amazon.co.jp/dp/4396763441"
cover_image_url = "https://m.media-amazon.com/images/I/415TMfYAt2L._SY342_.jpg"
chapters = []
cover_edition = "収録集「地下鉄の風に吹かれて」・フィールコミックス344／祥伝社（2004）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4396763441"
label = "Amazon"
category = "shop"

[works.original]
title = "恋愛物語"
author = "南Q太"
start = "1999"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1999-07"
release_date = ""
checked_at = "2026-12-13"
notes = "同題の読切版はFEEL YOUNG1999年7月号。後の連載版は同年9月号からであり、原表の短編作品として読切版を対象とする。実売日未確認。"
sources = [ "https://mangaseek.net/work/37927.html", "https://mangaseek.net/work/15481.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/37927.html", "https://mangaseek.net/work/15481.html" ]
start = [ "https://mangaseek.net/work/37927.html" ]
magazine_label = [ "https://mangaseek.net/work/37927.html" ]
issue_start = [ "https://mangaseek.net/work/37927.html" ]
collection = [ "https://lily.matrix.jp/yuri/index.cgi?page=20%E4%B8%96%E7%B4%80%E3%81%AE%E7%99%BE%E5%90%88%E6%BC%AB%E7%94%BB", "https://www.amazon.co.jp/dp/4396763441" ]

[[works]]
id = "work-097"
title = "デッサン"
author = "小野塚カホリ"
start = "1999"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = "少女同士の関係を描く短編。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-097.png"
cover_source = "https://www.amazon.co.jp/dp/4764818892"
cover_image_url = "https://m.media-amazon.com/images/I/51vCIuwTa4L._SY385_.jpg"
chapters = []
cover_edition = "デッサン・近代映画社（1999）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4764818892"
label = "Amazon"
category = "shop"

[works.original]
title = "デッサン"
author = "小野塚カホリ"
start = "1999"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "ノンケを好きになった主人公が男になりたく男っぽい自画像をかくが、諦めついて女っぽく描くようになった"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "小野塚カホリの単行本dessinは1999年刊。表題短編の雑誌初出は未確認なので単行本年の一致だけで確認済みにはしない。"
sources = [ "https://mediaarts-db.artmuseums.go.jp/id/C262148", "https://mangal-db.com/manga/dessin" ]

[works.sources]
debut_notes = [ "https://mediaarts-db.artmuseums.go.jp/id/C262148", "https://mangal-db.com/manga/dessin" ]
summary = [ "https://mangal-db.com/manga/dessin" ]

[[works]]
id = "work-098"
title = "秘密の花園"
author = "藤井みほな"
start = "1998-03"
end = ""
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "1998年3月号"
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-098.png"
cover_source = "https://www.amazon.co.jp/dp/B07SWRHM96"
cover_image_url = "https://m.media-amazon.com/images/I/71oB6aYt+zL._SY342_.jpg"
chapters = []
cover_edition = "秘密の花園・りぼんマスコットコミックスDIGITAL・Kindle版"

[[works.links]]
url = "https://ameblo.jp/mahojin8/entry-12597533901.html"
label = "manga-bookshelf"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B07SWRHM96"
label = "Amazon"
category = "shop"

[works.original]
title = "秘密の花園"
author = "藤井みほな"
start = "1999"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1998-03"
release_date = ""
checked_at = "2026-12-13"
notes = "MADB由来目次と実物商品目次・作家年譜で藤井みほなの作品と確認。同名の和泉かねよし作品とは別。原表1999年は単行本年。実売日未確認。"
sources = [ "https://indexindex.net/creator.php?creator_id=4925", "https://jp.mercari.com/item/m85797313554", "https://ameblo.jp/mahojin8/entry-12597533901.html" ]

[works.sources]
debut_notes = [ "https://indexindex.net/creator.php?creator_id=4925", "https://jp.mercari.com/item/m85797313554", "https://ameblo.jp/mahojin8/entry-12597533901.html" ]
start = [ "https://indexindex.net/creator.php?creator_id=4925" ]
magazine_label = [ "https://indexindex.net/creator.php?creator_id=4925" ]
issue_start = [ "https://indexindex.net/creator.php?creator_id=4925" ]

[[works]]
id = "work-099"
title = "あずまんが大王"
author = "あずまきよひこ"
start = "1998-12"
end = "2001"
date_basis = "release"
magazine = "mag-31"
magazine_label = "月刊コミック電撃大王"
issue_start = "1999年2月号"
issue_end = ""
volumes = "4"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-099.png"
cover_source = "https://shogakukan-comic.jp/book?isbn=9784091216953"
cover_image_url = "https://shogakukan-comic.jp/book-images/w400/books/9784091216953.jpg"
links = []
chapters = []
cover_edition = "あずまんが大王 1年生・新装版（2009）"

[works.original]
title = "あずまんが大王"
author = "あずまきよひこ"
start = "1999"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""

[works.debut]
status = "release_confirmed"
issue_date = "1999-02"
release_date = "1998-12-18"
checked_at = "2026-12-13"
notes = "日本語Wikipediaが号標年月と実際の発売日を区別して記載。初出号現物・出版社の当時予告での再確認は今後の課題。"
sources = [ "https://ja.wikipedia.org/wiki/あずまんが大王", "https://shogakukan-comic.jp/book?isbn=9784091216953" ]

[works.sources]
debut_notes = [ "https://ja.wikipedia.org/wiki/あずまんが大王", "https://shogakukan-comic.jp/book?isbn=9784091216953" ]
start = [ "https://ja.wikipedia.org/wiki/あずまんが大王" ]
issue_start = [ "https://ja.wikipedia.org/wiki/あずまんが大王" ]
magazine_label = [ "https://ja.wikipedia.org/wiki/あずまんが大王" ]
release_date = [ "https://ja.wikipedia.org/wiki/あずまんが大王" ]

[[works]]
id = "work-101"
title = "ピエタ"
author = "榛野なな恵"
start = "1998-04"
end = ""
date_basis = "issue"
magazine = "mag-32"
magazine_label = "YOUNG YOU"
issue_start = "1998年4月号"
issue_end = ""
volumes = "2"
chapter_count = ""
collection = ""
summary = "クラスメイトのサホコとリオ。家庭で孤立するリオにとってサホコは支えとなるが、サホコにも過去がある。二人が心を通わせる過程を描く。"
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "X"
verified = ""
scan = ""
owned = "O"
read = "O"
cover = "covers/work-101.png"
cover_source = "https://mangal-db.com/manga/piet"
cover_image_url = "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/4875/9784088644875.jpg?_ex=200x200"
links = []
chapters = []

[works.original]
title = "ピエタ"
author = "榛野なな恵"
start = "2000"
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
summary = "愛されなくて心を病んだん主人公が救われる話。精神科医の考察がよく挟んでくるのでかなり現実味あるが、運命的な出会いなどのロマンティックな感じもある"

[works.debut]
status = "issue_confirmed"
issue_date = "1998-04"
release_date = ""
checked_at = "2026-12-13"
notes = "作家作品年譜は前編を1998年4月号と記録。原表の2000年は単行本刊行年。実際の発売月日は未確認。"
sources = [ "https://www.aiwil.com/~ttl/haruno-alljobs.html", "https://mangal-db.com/manga/piet" ]

[works.sources]
debut_notes = [ "https://www.aiwil.com/~ttl/haruno-alljobs.html", "https://mangal-db.com/manga/piet" ]
start = [ "https://www.aiwil.com/~ttl/haruno-alljobs.html" ]
issue_start = [ "https://www.aiwil.com/~ttl/haruno-alljobs.html" ]
magazine_label = [ "https://www.aiwil.com/~ttl/haruno-alljobs.html" ]
summary = [ "https://mangal-db.com/manga/piet" ]

[[works]]
id = "work-110"
title = "サユリさんの悩み"
author = "南Q太"
start = "1996"
end = ""
date_basis = "issue"
magazine = "mag-43"
magazine_label = "受付のマリちゃん"
issue_start = "1996年 Vol.03"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "かみさまお願い"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-110.png"
cover_source = "https://www.amazon.co.jp/dp/4396380291"
cover_image_url = "https://m.media-amazon.com/images/I/816s34EZM0L._SY342_.jpg"
chapters = []
cover_edition = "収録集「かみさまお願い」・祥伝社コミック文庫／南Q太傑作選1（2005）"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4396380291"
label = "Amazon"
category = "shop"

[works.original]
title = "サユリさんの悩み"
author = "南Q太"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "1996"
release_date = ""
checked_at = "2026-12-13"
notes = "作品目録は受付のマリちゃん1996年Vol.03と記録。まんがガウディ1996年11月号は再録であり初出と区別。Vol.03を3月とは扱わない。実売日未確認。"
sources = [ "https://mangaseek.net/work/19493.html" ]

[works.sources]
debut_notes = [ "https://mangaseek.net/work/19493.html" ]
start = [ "https://mangaseek.net/work/19493.html" ]
magazine_label = [ "https://mangaseek.net/work/19493.html" ]
issue_start = [ "https://mangaseek.net/work/19493.html" ]
collection = [ "https://lily.matrix.jp/yuri/index.cgi?page=20%E4%B8%96%E7%B4%80%E3%81%AE%E7%99%BE%E5%90%88%E6%BC%AB%E7%94%BB", "https://blog.livedoor.jp/yuri_amagasa/archives/31139085.html" ]
`,Pe=`# Works in the 2000s.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-100"
title = "エスケープ"
author = "松原香織"
start = "2000"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-100.png"
cover_source = "https://www.amazon.co.jp/dp/4883321940"
cover_image_url = "https://m.media-amazon.com/images/I/51Y3nK6yXfL._SY385_.jpg"
chapters = []
cover_edition = "エスケープ・シュベールコミックス／シュベール出版"
cover_blur = true

[[works.links]]
url = "https://www.amazon.co.jp/dp/4883321940"
label = "Amazon"
category = "shop"

[works.original]
title = "エスケープ"
author = "松原香織"
start = "2000"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "2000年当時の書評で、リベルラの後続作品としてエスケープの単行本を確認。対象の雑誌開始号と実売日は未確認。"
sources = [ "https://hkimoto.sakura.ne.jp/archive/neko_r/nkr_db02.htm" ]

[works.sources]
debut_notes = [ "https://hkimoto.sakura.ne.jp/archive/neko_r/nkr_db02.htm" ]

[[works]]
id = "work-102"
title = "温室舞踏会"
author = "藤田貴美"
start = "2000-06"
end = ""
date_basis = "issue"
magazine = "mag-48"
magazine_label = "きみとぼく"
issue_start = "2000年6月号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "ご主人様に甘いりんごのお菓子 1"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-102.png"
cover_source = "https://www.amazon.co.jp/dp/B01G8KG03Q"
cover_image_url = "https://m.media-amazon.com/images/I/519hwVDwROL._SY445_SX342_QL70_ML2_.jpg"
chapters = []
cover_edition = "収録集「ご主人様に甘いりんごのお菓子」第1巻・バーズコミックス デラックス／幻冬舎コミックス・Kindle版"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20071105/1194253658"
label = "石壁に百合の花咲く"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01G8KG03Q"
label = "Amazon"
category = "shop"

[works.original]
title = "温室舞踏会"
author = "藤田貴美"
start = "2000"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "issue_confirmed"
issue_date = "2000-06"
release_date = ""
checked_at = "2026-12-13"
notes = "2000年度漫画家作品リストは「温室舞踏会」きみぼく6月号と記録。著者名OCRに誤りがあるため収録集の書評と著者名を照合。実売日未確認。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=33", "https://www.ishiyuri.com/entry/20071105/1194253658" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=33", "https://www.ishiyuri.com/entry/20071105/1194253658" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=33" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=33" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=33" ]

[[works]]
id = "work-103"
title = "散らない花"
author = "高尾滋"
start = "2000-03"
end = ""
date_basis = "issue"
magazine = "mag-12"
magazine_label = "ザ・花とゆめ"
issue_start = "2000年3月1日号"
issue_end = ""
volumes = "短"
chapter_count = ""
collection = "ディアマイン 1"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-103.png"
cover_source = "https://www.suruga-ya.jp/product/detail/502028526"
cover_image_url = "https://cdn.suruga-ya.jp/database/pics_webp/game/502028526.jpg.webp"
chapters = []
cover_edition = "収録集「ディアマイン」第1巻・花とゆめコミックス／白泉社（2000）"

[[works.links]]
url = "https://www.suruga-ya.jp/product/detail/502028526"
label = "駿河屋"
category = "shop"

[works.original]
title = "散らない花"
author = "高尾滋"
start = "2000"
end = ""
date_basis = "issue"
magazine = "mag-12"
magazine_label = "ザ・花とゆめ3/1号"
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""
summary = "『不思議図書館 ～高尾滋作品集～ 1巻』収録。主人公はノンケ。ルームメイトが以前同性愛で心中した亡霊。"

[works.debut]
status = "issue_confirmed"
issue_date = "2000-03-01"
release_date = ""
checked_at = "2026-12-13"
notes = "当年作品目録と収録単行本情報でザ・花とゆめ3月1日号掲載を照合。3月1日は号標日で発売日としては未採用。ディアマイン本編とは別の収録短編。"
sources = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22", "https://manga.hamaken.site/en/work/5359" ]

[works.sources]
debut_notes = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22", "https://manga.hamaken.site/en/work/5359" ]
start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22" ]
magazine_label = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22" ]
issue_start = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22" ]
collection = [ "https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22" ]

[[works]]
id = "work-104"
title = "ガールズ・ガーデン"
author = "へっぽこくん"
start = "2000"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-104.png"
cover_source = "https://ecs.toranoana.jp/tora/ec/item/200001249418/"
cover_image_url = "https://ecdnimg.toranoana.jp/ec/img/20/0001/24/94/200001249418-1p.jpg"
chapters = []
cover_edition = "ガールズ・ガーデン・ワールドコミックススペシャル／久保書店（とらのあな掲載書影）"

[[works.links]]
url = "https://ecs.toranoana.jp/tora/ec/item/200001249418/"
label = "とらのあな"
category = "shop"

[works.original]
title = "ガールズ・ガーデン"
author = "へっぽこくん"
start = "2000"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "2000年刊と2002年刊の書籍情報が混在。初出誌・掲載号が未確認なので、後年の日付で範囲外にせず原表2000年を暫定保持。"
sources = [ "https://d.hatena.ne.jp/keyword/へっぽこくん", "https://www.maruzenjunkudo.co.jp/products/9784765906791" ]

[works.sources]
debut_notes = [ "https://d.hatena.ne.jp/keyword/へっぽこくん", "https://www.maruzenjunkudo.co.jp/products/9784765906791" ]

[[works]]
id = "work-105"
title = "Honey-honey pie"
author = "坂井久仁江"
start = "2001"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-105.png"
cover_source = ""
cover_image_url = ""
links = []
chapters = []

[works.original]
[[works]]
id = "work-106"
title = "スウィートスキル"
author = "松原香織"
start = "2002"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-106.png"
cover_source = ""
cover_image_url = ""
links = []
chapters = []

[works.original]
[[works]]
id = "work-107"
title = "お花畑ルララ"
author = "藤田貴美"
start = "2002"
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-107.png"
cover_source = ""
cover_image_url = ""
links = []
chapters = []

[works.original]
[[works]]
id = "work-108"
title = "スロウ"
author = "南Q太"
start = "2007-09"
end = "2007-12"
date_basis = "issue"
magazine = "mag-17"
magazine_label = "フィールヤング"
issue_start = "9"
issue_end = "12"
volumes = "1"
chapter_count = "4"
collection = ""
summary = ""
notes = ""
publication_details = "9\\\\10\\\\11\\\\12"
romance = ""
protagonist = ""
adult = ""
verified = "O"
scan = ""
owned = "O"
read = "O"
cover = "covers/work-108.png"
cover_source = ""
cover_image_url = ""
links = []

[[works.chapters]]
date = "2007-09"
title = "第 1 话"

[[works.chapters]]
date = "2007-10"
title = "第 2 话"

[[works.chapters]]
date = "2007-11"
title = "第 3 话"

[[works.chapters]]
date = "2007-12"
title = "第 4 话"

[works.original]
`,Fe=`# Works with an unknown timeline year.
# Verified release dates take precedence over provisional issue dates.

[[works]]
id = "work-109"
title = "時が許す夢の罪"
author = "森永みるく"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "短"
chapter_count = "1"
collection = "にくらしいあなたへ"
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-109.png"
cover_source = "https://www.amazon.co.jp/dp/4898294146"
cover_image_url = "https://m.media-amazon.com/images/I/51hqj8-6OzL._SY342_.jpg"
chapters = []
cover_edition = "収録集「にくらしいあなたへ」・ワニマガジンコミックス／ISBN 9784898294147"

[[works.links]]
url = "https://www.ishiyuri.com/entry/20081108/1226120367"
label = "石壁に百合の花咲く"
category = "review"

[[works.links]]
url = "https://www.amazon.co.jp/dp/4898294146"
label = "Amazon"
category = "shop"

[works.original]
title = "時が許す夢の罪"
author = "森永みるく"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = "1"
collection = "にくらしいあなたへ"

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "書評で同名短編が「にくらしいあなたへ」に収録されていることを確認。収録集2000年を短編初出年とは扱わず、原表の年代不明を保持。"
sources = [ "https://www.ishiyuri.com/entry/20081108/1226120367" ]

[works.sources]
debut_notes = [ "https://www.ishiyuri.com/entry/20081108/1226120367" ]
collection = [ "https://www.ishiyuri.com/entry/20081108/1226120367" ]

[[works]]
id = "work-111"
title = "シークレットガーデン"
author = "江川広実"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-111.png"
cover_source = "https://www.cmoa.jp/title/11967/"
cover_image_url = "https://cmoa.akamaized.net/data/image/title/title_0000011967/VOLUME/100000119670001.jpg"
links = []
chapters = []
cover_edition = "シークレットガーデン・江川広実／天児鳥子・ぶんか社・電子版"

[works.original]
title = "シークレットガーデン"
author = "江川広美"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "公式配信・著者作品一覧で筆名「江川広実」を確認し、原表の「広美」を修正。1995年の同名単行本はあるが、雑誌初出か書き下ろしか未確認のため年代不明を維持。"
sources = [ "https://www.cmoa.jp/title/11967/", "https://mangaseek.net/work/1272.html" ]

[works.sources]
debut_notes = [ "https://www.cmoa.jp/title/11967/", "https://mangaseek.net/work/1272.html" ]
author = [ "https://www.cmoa.jp/title/11967/" ]

[[works]]
id = "work-112"
title = "初恋　～ういらぶ～"
author = "江川広実"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-112.png"
cover_source = "https://www.amazon.co.jp/dp/B01ERBQ5PG"
cover_image_url = "https://m.media-amazon.com/images/I/41vCrEOCvPL._SY445_SX342_ML2_.jpg"
chapters = []
cover_edition = "初恋ういらぶ・Jコミックテラス紙版（2016）／初出年とは別"

[[works.links]]
url = "https://www.amazon.co.jp/dp/B01ERBQ5PG"
label = "Amazon"
category = "shop"

[works.original]
title = "初恋　～ういらぶ～"
author = "江川広美"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "著者公認の作品一覧で筆名「江川広実」と作品を確認し、原表の「広美」を修正。電子公開2016年は初出とは扱わず、原表の年代不明を保持。"
sources = [ "https://r18.mangaz.com/authors/detail/333" ]

[works.sources]
debut_notes = [ "https://r18.mangaz.com/authors/detail/333" ]
author = [ "https://r18.mangaz.com/authors/detail/333" ]

[[works]]
id = "work-113"
title = "バージンショック"
author = "江川広実"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
volumes = "1"
chapter_count = ""
collection = ""
summary = ""
notes = ""
publication_details = ""
romance = ""
protagonist = ""
adult = "O"
verified = ""
scan = ""
owned = ""
read = ""
cover = "covers/work-113.png"
cover_source = "https://r18.mangaz.com/series/detail/67671"
cover_image_url = "https://mangaz-books.j-comi.jp/Books/67/67671/cover1716818108.webp"
chapters = []
cover_edition = "バージンショック・マンガ図書館Z／作者公認電子配信版"

[[works.links]]
url = "https://r18.mangaz.com/series/detail/67671"
label = "マンガ図書館Z"
category = "shop"

[works.original]
title = "バージンショック"
author = "江川広美"
start = ""
end = ""
date_basis = "issue"
magazine = "mag-26"
magazine_label = ""
issue_start = ""
issue_end = ""
chapter_count = ""
collection = ""

[works.debut]
status = "partial"
issue_date = ""
release_date = ""
checked_at = "2026-12-13"
notes = "著者公認の作品一覧で筆名「江川広実」と作品を確認し、原表の「広美」を修正。電子公開2016年は初出とは扱わず、原表の年代不明を保持。"
sources = [ "https://r18.mangaz.com/authors/detail/333" ]

[works.sources]
debut_notes = [ "https://r18.mangaz.com/authors/detail/333" ]
author = [ "https://r18.mangaz.com/authors/detail/333" ]
`;function Ie(e,t){let n=e.slice(0,t).split(/\r?\n/);return[n.length,n.pop().length+1]}function Le(e,t,n){let r=e.split(/\r?\n/),i=``,a=(Math.log10(t+1)|0)+1;for(let e=t-1;e<=t+1;e++){let o=r[e-1];o&&(i+=e.toString().padEnd(a,` `),i+=`:  `,i+=o,i+=`
`,e===t&&(i+=` `.repeat(a+n+2),i+=`^
`))}return i}var I=class e extends Error{line;column;codeblock;constructor(e,t){let[n,r]=Ie(t.toml,t.ptr),i=Le(t.toml,n,r);super(`Invalid TOML document: ${e}\n\n${i}`,t),this.line=n,this.column=r,this.codeblock=i}static x(t,n,r){throw new e(t,{toml:n.s,ptr:r??n.p})}};function Re(e){let t=e.p,n=e.s.charCodeAt(e.p++),r=n,i=n===39,a=n===e.s.charCodeAt(e.p)&&n===e.s.charCodeAt(e.p+1);a&&((n=e.s.charCodeAt(e.p+=2))===10?e.p++:n===13&&e.s.charCodeAt(e.p+1)===10&&(e.p+=2));let o=``,s=e.p,c=0;for(;e.p<e.s.length;e.p++)if(n=e.s.charCodeAt(e.p),a&&(n===10||n===13&&e.s.charCodeAt(e.p+1)===10))c&&=3;else if(n<32&&n!==9||n===127)I.x(`control characters are not allowed in strings`,e);else if((!c||c===3)&&n===r&&(!a||e.s.charCodeAt(e.p+1)===r&&e.s.charCodeAt(e.p+2)===r)){if(a&&(e.s.charCodeAt(e.p+3)===r&&e.p++,e.s.charCodeAt(e.p+3)===r&&e.p++),!c){let t=e.s.slice(s,e.p);o=o?o+t:t}return e.p+=a?3:1,o}else if(!c)!i&&n===92&&(o+=e.s.slice(s,s=e.p),c=1);else if(c===1){if(n===120||n===117||n===85){let t=e.p++-1,r=0,i=n===120?2:n===117?4:8;for(let t=0;t<i;t++,e.p++){let t=e.s.charCodeAt(e.p),n=t>=48&&t<=57?t-48:t>=65&&t<=70?t-65+10:t>=97&&t<=102?t-97+10:-1;n<0&&I.x(`invalid non-hex character in unicode escape`,e),r=r<<4|n}(r<0||r>1114111||r>=55296&&r<=57343)&&I.x(`invalid unicode escape`,e,t),o+=String.fromCodePoint(r),s=e.p--,c=0}else a&&(n===32||n===9)?c=2:(n===98?o+=`\b`:n===116?o+=`	`:n===110?o+=`
`:n===102?o+=`\f`:n===114?o+=`\r`:n===101?o+=`\x1B`:n===34?o+=`"`:n===92?o+=`\\`:I.x(`unrecognised escape sequence`,e),s=e.p+1,c=0)}else n!==32&&n!==9&&(c===2&&I.x(`invalid escape: only line-ending whitespace may be escaped`,e,s),c=+(!i&&n===92),s=e.p);I.x(`unfinished string`,e,t)}var ze=/^(\d{4}-\d{2}-\d{2})?[Tt ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|z|[-+]\d{2}:\d{2})?$/i,Be=class e extends Date{#e=!1;#t=!1;#n=null;constructor(e,t,n){let r=!0,i=!0,a=`Z`,o;if(typeof e==`string`){if(t)e:{if(t<3){if(+e.slice(11,13)>23){e=``;break e}t===2?(a=null,e+=`Z`):(o=e.charCodeAt(e.length-1))!==90&&o!==122&&(a=e.slice(e.length-6)),n&&(e=e.slice(0,10)+`T`+e.slice(11))}else t===4&&(e=+e.slice(0,2)>23?``:`0000-01-01T${e}Z`);r=t!==4,i=t!==3}else{let t=e.match(ze);t?(t[1]||(r=!1,e=`0000-01-01T${e}`),i=!!t[2],i&&e[10]===` `&&(e=e.replace(` `,`T`)),t[2]&&+t[2]>23?e=``:(a=t[3]||null,!a&&i&&(e+=`Z`))):e=``}}super(e),isNaN(this.getTime())||(this.#e=r,this.#t=i,this.#n=a)}isDateTime(){return this.#e&&this.#t}isLocal(){return!this.#e||!this.#t||!this.#n}isDate(){return this.#e&&!this.#t}isTime(){return this.#t&&!this.#e}isValid(){return this.#e||this.#t}toISOString(){let e=super.toISOString();if(this.isDate())return e.slice(0,10);if(this.isTime())return e.slice(11,23);if(this.#n===null)return e.slice(0,-1);if(this.#n===`Z`||this.#n===`z`)return e;let t=this.#n.slice(1,3)*60+ +this.#n.slice(4,6);return t=this.#n[0]===`-`?t:-t,new Date(this.getTime()-t*6e4).toISOString().slice(0,-1)+this.#n}static wrapAsOffsetDateTime(t,n=`Z`){let r=new e(t);return r.#n=n,r}static wrapAsLocalDateTime(t){let n=new e(t);return n.#n=null,n}static wrapAsLocalDate(t){let n=new e(t);return n.#t=!1,n.#n=null,n}static wrapAsLocalTime(t){let n=new e(t);return n.#e=!1,n.#n=null,n}};function Ve(e,t=10){return t===16?e>47&&e<58||e>64&&e<71||e>96&&e<103:e>47&&e<48+t}function He(e,t){return e===32||e===9||e===10||e===13||t&&(e===t||e===44)||e===35}function Ue(e,t){let n=e.p,r=e.s.charCodeAt(e.p);if(r===91||r===123){e.d--||I.x(`document contains excessively nested structures. aborting.`,e);let t=r===91?et(e):$e(e);return e.d++,t}return r===34||r===39?Re(e):r===116?((e.s.charCodeAt(++e.p)!==114||e.s.charCodeAt(++e.p)!==117||e.s.charCodeAt(++e.p)!==101)&&I.x(`invalid value`,e,n),e.p++,!0):r===102?((e.s.charCodeAt(++e.p)!==97||e.s.charCodeAt(++e.p)!==108||e.s.charCodeAt(++e.p)!==115||e.s.charCodeAt(++e.p)!==101)&&I.x(`invalid value`,e,n),e.p++,!1):r===43||r===45?We(e,e.p,e.s.charCodeAt(++e.p),44-r,t):e.s.charCodeAt(e.p+4)===45&&e.s.charCodeAt(e.p+7)===45?qe(e,r,t):e.s.charCodeAt(e.p+2)===58?Je(e,r,t):We(e,e.p,r,0,t)}function We(e,t,n,r,i){let a=n,o=0,s=!1;if(a===105)return(e.s.charCodeAt(++e.p)!==110||e.s.charCodeAt(++e.p)!==102)&&I.x(`invalid value`,e,t),e.p++,(r||1)/0;if(a===110)return(e.s.charCodeAt(++e.p)!==97||e.s.charCodeAt(++e.p)!==110)&&I.x(`invalid value`,e,t),e.p++,NaN;if(a===48){if(++e.p>=e.s.length||He(a=e.s.charCodeAt(e.p),i))return e.bi===!0?0n:0;if(!r){if(a===120)return Ge(e,t,16,i);if(a===98)return Ge(e,t,2,i);if(a===111)return Ge(e,t,8,i)}a===46?o=2:a===101||a===69?o=4:I.x(`illegal leading zero`,e,t)}else Ve(a)||I.x(`invalid value`,e,t);for(;++e.p<e.s.length&&(a=e.s.charCodeAt(e.p),!He(a,i));)o||=1,a===95?(o&1||I.x(`illegal underscore`,e),o+=11,s=!0):o===1&&a===46?o=2:(o===1||o===3)&&(a===101||a===69)?o=4:o===4&&(a===43||a===45)?o=6:Ve(a)?o>9?o-=11:o&1||o++:I.x(`illegal character in numeric literal`,e);if(!o){let t=(n-48)*(r||1);return e.bi===!0?BigInt(t):t}o&1||I.x(`unfinished numeric value`,e,t);let c=e.s.slice(t,e.p);return s&&(c=c.replaceAll(`_`,``)),o>1?parseFloat(c):Ke(e,c,10,t)}function Ge(e,t,n,r){let i,a=1;for(;++e.p<e.s.length&&(i=e.s.charCodeAt(e.p),!He(i,r));)i===95?(a&1&&I.x(`illegal underscore`,e),a=3):Ve(i,n)?a&1&&a--:I.x(`illegal character in numeric literal`,e);a&1&&I.x(`unfinished numeric value`,e);let o=e.s.slice(t+2,e.p);return a&&(o=o.replaceAll(`_`,``)),Ke(e,o,n,t)}function Ke(e,t,n,r){if(e.bi!==!0)e:{let i=parseInt(t,n);if(!Number.isSafeInteger(i)){if(e.bi)break e;I.x(`integer value cannot be represented losslessly`,e,r)}return i}return BigInt(n===10?t:(n===2?`0b`:n===8?`0o`:`0x`)+t)}function qe(e,t,n){let r=e.p++,i;if(!Ve(t)||!Ve(e.s.charCodeAt(e.p++))||!Ve(e.s.charCodeAt(e.p++))||!Ve(e.s.charCodeAt(e.p++)))return We(e,e.p=r,t,0,n);if(e.p+=5,Ve(e.s.charCodeAt(e.p++))||I.x(`invalid date-time: date part is malformed`,e,r),e.p>=e.s.length||((t=e.s.charCodeAt(e.p))!==32||(i=!0,!Ve(e.s.charCodeAt(e.p+1))))&&t!==84&&t!==116)return Ye(e,e.s.slice(r,e.p),3,!1,r);if(e.s.charCodeAt(e.p+=3)!==58&&I.x(`invalid date-time: time part is malformed`,e,r),e.s.charCodeAt(e.p+=3)===58&&(e.p+=3),e.s.charCodeAt(e.p)===46)for(;Ve(e.s.charCodeAt(++e.p)););if(t=e.s.charCodeAt(e.p)){if(t===90||t===122)return Ye(e,e.s.slice(r,++e.p),1,i,r,`[+00:00]`);if(t===43||t===45)return Ye(e,e.s.slice(r,e.p+=6),1,i,r,!e.ld&&`[`+e.s.slice(e.p-6,e.p)+`]`)}return Ye(e,e.s.slice(r,e.p),2,i,r)}function Je(e,t,n){let r=e.p;if(!Ve(t)||!Ve(e.s.charCodeAt(++e.p)))return We(e,--e.p,t,0,n);if(e.s.charCodeAt(e.p+=4)===58&&(e.p+=3),e.s.charCodeAt(e.p)===46)for(;Ve(e.s.charCodeAt(++e.p)););return Ye(e,e.s.slice(r,e.p),4,!1,r)}function Ye(e,t,n,r,i,a){if(e.ld){let a=new Be(t,n,r);return a.isValid()||I.x(`invalid date`,e,i),a}try{switch(a&&(t+=a),n){case 1:return Temporal.ZonedDateTime.from(t);case 2:return Temporal.PlainDateTime.from(t);case 3:return Temporal.PlainDate.from(t);case 4:return Temporal.PlainTime.from(t)}}catch(t){I.x(t instanceof Error?t.message:``+t,e,i)}}function Xe(e){for(;e.p<e.s.length;e.p++){let t=e.s.charCodeAt(e.p);if(t===10)break;if(t===13&&e.s.charCodeAt(e.p+1)===10){e.p++;break}(t<32&&t!==9||t===127)&&I.x(`control characters are not allowed in comments`,e)}}function Ze(e,t,n){let r;for(;e.p<e.s.length;){for(;e.p<e.s.length&&((r=e.s.charCodeAt(e.p))===32||r===9||!t&&(r===10||r===13&&e.s.charCodeAt(e.p+1)===10));)e.p++;if(n||r!==35)break;Xe(e)}}function Qe(e,t=61){let n,r=0,i=[],a,o=e.s.charCodeAt(n=e.p);do if(o===t)return r||I.x(`unexpected end of key`,e),r===1&&i.push(e.s.slice(a,e.p)),e.p++,i;else o===46?(r||I.x(`illegal empty bare key`,e),r===1&&i.push(e.s.slice(a,e.p)),r=0):!r&&(o===34||o===39)?(o===e.s.charCodeAt(e.p+1)&&o===e.s.charCodeAt(e.p+2)&&I.x(`illegal quoted key: multiline strings are not allowed`,e),i.push(Re(e)),r=2,e.p--):o===32||o===9?r===1&&(i.push(e.s.slice(a,e.p)),r=2):r===2||o<48&&o!==45||o>57&&o<65||o>90&&o<97&&o!==95||o>122?I.x(`illegal character in key`,e):r||(r=1,a=e.p);while(o=e.s.charCodeAt(++e.p));I.x(`incomplete key-value: cannot find end of key`,e,n)}function $e(e){let t=e.p++,n=Object.create(null),r=new Set,i;for(;e.p<e.s.length;){if(Ze(e),(i=e.s.charCodeAt(e.p))===125)return e.p++,n;let t,a=n,o=!1,s=e.p,c=Qe(e);for(let n=0;n<c.length;n++){n&&(a=o?a[t]:a[t]=Object.create(null)),t=c[n],(o=Object.hasOwn(a,t))&&(typeof a[t]!=`object`||r.has(a[t]))&&I.x(`trying to redefine an already defined value`,e,s);let i=t===`__proto__`;if(e.uk&&(i||t===`constructor`)){a=e.uk!==1&&I.x(`document contains an unsafe property`,e,s);break}!o&&i&&Object.defineProperty(a,t,{enumerable:!0,configurable:!0,writable:!0})}o&&I.x(`trying to redefine an already defined value`,e,s),Ze(e,!0,!0);let l=Ue(e,125);if(a&&typeof(a[t]=l)==`object`&&r.add(l),Ze(e),(i=e.s.charCodeAt(e.p++))===125)return n;i!==44&&I.x(`expected comma or end of structure`,e,e.p-1)}I.x(`unfinished table`,e,t)}function et(e){let t=e.p++,n=[],r;for(;e.p<e.s.length;){if(Ze(e),(r=e.s.charCodeAt(e.p))===93)return e.p++,n;if(n.push(Ue(e,93)),Ze(e),(r=e.s.charCodeAt(e.p++))===93)return n;r!==44&&I.x(`expected comma or end of structure`,e,e.p-1)}I.x(`unfinished array`,e,t)}function tt(e,t,n,r,i){let a=n,o=r,s,c=!1,l;for(let n=0;n<t.length;n++){if(n){if(a=c?a[s]:a[s]=Object.create(null),o=(l=o[s]).c,i===0&&(l.t===1||l.t===2))return null;if(l.t===2){let e=a.length-1;a=a[e],o=o[e].c}}if(s=t[n],(c=Object.hasOwn(a,s))&&o[s]?.t===0&&o[s]?.d)return null;if(!c){let r=s===`__proto__`;if(e.uk&&(r||s===`constructor`))return!1;r&&(Object.defineProperty(a,s,{enumerable:!0,configurable:!0,writable:!0}),Object.defineProperty(o,s,{enumerable:!0,configurable:!0,writable:!0})),o[s]={t:n<t.length-1&&i===2?3:i,d:!1,i:0,c:Object.create(null)}}}if(l=o[s],l.t!==i&&(i!==1||l.t!==3)||(i===2&&(l.d||(l.d=!0,a[s]=[]),a[s].push(a=Object.create(null)),l.c[l.i++]=l={t:1,d:!1,i:0,c:Object.create(null)}),l.d))return null;if(l.d=!0,i===1)a=c?a[s]:a[s]=Object.create(null);else if(i===0&&c)return null;return[s,a,l.c]}function nt(e,t,n){(t===null||e.uk===2)&&I.x(t===null?`trying to redefine an already defined table or value`:`document contains an unsafe property`,e,n)}function rt(e,t={}){let n={s:e,p:0,d:t.maxDepth??1e3,bi:t.integersAsBigInt??!1,ld:t.useLegacyDate??!0,uk:t.unsafeKeyBehaviour===`throw`?2:+(t.unsafeKeyBehaviour===`drop`)},r=Object.create(null),i=Object.create(null),a,o=!1,s=r,c=i;for(e.charCodeAt(0)===65279&&n.p++,Ze(n);n.p<e.length;){if(e.charCodeAt(n.p)===91){let t=e.charCodeAt(++n.p)===91;a=n.p+=+t,o=!1;let l=Qe(n,93);t&&(e.charCodeAt(n.p)!==93&&I.x(`expected end of table array declaration`,n),n.p++);let u=tt(n,l,r,i,t?2:1);u?(c=u[2],s=u[1]):(nt(n,u,a),o=!0)}else{a=n.p;let e=tt(n,Qe(n),s,c,0);!e&&!o&&nt(n,e,a),Ze(n,!0,!0);let t=Ue(n,void 0);e&&!o&&(e[1][e[0]]=t)}Ze(n,!0),n.p<e.length&&(a=e.charCodeAt(n.p))!==10&&(a!==13||e.charCodeAt(n.p+1)!==10)&&I.x(`each key-value declaration must be followed by an end-of-line`,n),Ze(n)}return r}``.isWellFormed;var it=`# Shared schema, groups and magazines.
# Work entries are maintained in works/<decade>s.toml and works/unknown.toml.

schema_version = 1

[[groups]]
id = "shojo"
label = "少女漫画"
color = "#b54472"

[[groups]]
id = "josei"
label = "女性漫画"
color = "#277b6e"

[[groups]]
id = "other"
label = "其他"
color = "#b57724"

[[groups]]
id = "unknown"
label = "待确认"
color = "#687db0"

[[magazines]]
id = "mag-01"
label = "月刊プリンセス"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-02"
label = "デラックスマーガレット"
group = "shojo"
frequency = "unknown"

[[magazines]]
id = "mag-03"
label = "別冊少女フレンド"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-04"
label = "ぶ～け"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-05"
label = "プチフラワー"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-06"
label = "月刊セブンティーン"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-07"
label = "LaLa"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-08"
label = "りぼん"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-09"
label = "週刊マーガレット"
group = "shojo"
frequency = "weekly"

[[magazines]]
id = "mag-10"
label = "週刊セブンティーン"
group = "shojo"
frequency = "weekly"

[[magazines]]
id = "mag-11"
label = "週刊少女フレンド"
group = "shojo"
frequency = "weekly"

[[magazines]]
id = "mag-12"
label = "ザ・花とゆめ"
group = "shojo"
frequency = "unknown"

[[magazines]]
id = "mag-13"
label = "月刊mimi"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-14"
label = "エレガンスイブ"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-15"
label = "OFFICE YOU"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-16"
label = "月刊「ヤングロゼ」"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-17"
label = "フィールヤング"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-18"
label = "SFマンガ大全集"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-19"
label = "週刊明星"
group = "other"
frequency = "weekly"

[[magazines]]
id = "mag-20"
label = "漫画アクションファミリー増刊「クレヨンしんちゃん特集号」"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-21"
label = "フリーネ → anise"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-22"
label = "コミック快楽天"
group = "other"
frequency = "monthly"

[[magazines]]
id = "mag-23"
label = "ミステリーJour"
group = "unknown"
frequency = "unknown"

[[magazines]]
id = "mag-24"
label = "主婦の友社"
group = "unknown"
frequency = "unknown"

[[magazines]]
id = "mag-25"
label = "主婦の友社?"
group = "unknown"
frequency = "unknown"

[[magazines]]
id = "mag-26"
label = "掲載誌不明"
group = "unknown"
frequency = "unknown"

[[magazines]]
id = "mag-27"
label = "りぼんコミック"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-28"
label = "漫画アクション"
group = "other"
frequency = "weekly"

[[magazines]]
id = "mag-29"
label = "なかよし"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-30"
label = "ちゃお"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-31"
label = "月刊コミック電撃大王"
group = "other"
frequency = "monthly"

[[magazines]]
id = "mag-32"
label = "YOUNG YOU"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-34"
label = "月刊ASUKA"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-35"
label = "プチコミック"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-36"
label = "ヤングキング"
group = "other"
frequency = "monthly"

[[magazines]]
id = "mag-37"
label = "別冊少女コミック"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-38"
label = "COMICアレ！"
group = "other"
frequency = "monthly"

[[magazines]]
id = "mag-39"
label = "コミックFantasy"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-33"
label = "月刊ギャルコミ"
group = "josei"
frequency = "monthly"

[[magazines]]
id = "mag-40"
label = "セリエミステリー"
group = "josei"
frequency = "unknown"

[[magazines]]
id = "mag-41"
label = "アップル花組"
group = "shojo"
frequency = "bimonthly"

[[magazines]]
id = "mag-42"
label = "まんがジャパンダ"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-43"
label = "受付のマリちゃん"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-44"
label = "COMICアリスくらぶ"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-45"
label = "漫画ホットミルク"
group = "other"
frequency = "monthly"

[[magazines]]
id = "mag-46"
label = "美粋"
group = "josei"
frequency = "unknown"

[[magazines]]
id = "mag-47"
label = "コミックガム"
group = "other"
frequency = "unknown"

[[magazines]]
id = "mag-48"
label = "きみとぼく"
group = "shojo"
frequency = "monthly"

[[magazines]]
id = "mag-49"
label = "コーラス"
group = "josei"
frequency = "unknown"

[[magazines]]
id = "mag-50"
label = "ザ・フレンド"
group = "shojo"
frequency = "unknown"
`,at=Object.values(Object.assign({"../data/works/1950s.toml":ke,"../data/works/1960s.toml":Ae,"../data/works/1970s.toml":je,"../data/works/1980s.toml":Me,"../data/works/1990s.toml":Ne,"../data/works/2000s.toml":Pe,"../data/works/unknown.toml":Fe})).flatMap(e=>rt(e).works||[]).sort((e,t)=>e.id.localeCompare(t.id)),ot={...rt(it),works:at};function st(e){return{...e,works:e.works.map(e=>({...e,start:e.debut?.release_date.slice(0,7)||e.start,date_basis:e.debut?.release_date?`release`:e.date_basis})).filter(e=>!e.start||Number(e.start.slice(0,4))<=2e3)}}var ct=st(ot),lt=ct.works.map(e=>e.start.slice(0,4)).filter(Boolean).sort();lt[0],lt.at(-1);function ut(e){let t=new Set,n=new Set(e.magazines.map(e=>e.id)),r=new Set(e.groups.map(e=>e.id));for(let t of e.magazines)if(!r.has(t.group))throw Error(`Unknown group: ${t.group}`);for(let r of e.works){if(t.has(r.id))throw Error(`Duplicate work ID: ${r.id}`);if(t.add(r.id),!n.has(r.magazine))throw Error(`Unknown magazine: ${r.magazine}`);for(let e of r.links){if(![`shop`,`review`,`reference`].includes(e.category)||!e.label?.trim())throw Error(`Invalid related link in ${r.id}`);try{if(![`http:`,`https:`].includes(new URL(e.url).protocol))throw Error()}catch{throw Error(`Invalid related URL in ${r.id}`)}}for(let e of[r.start,r.end,...r.chapters.map(e=>e.date)])if(e&&!/^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/.test(e))throw Error(`Invalid date in ${r.id}: ${e}`);for(let e of[r.debut?.release_date,r.debut?.issue_date,...r.chapters.map(e=>e.release_date)]){if(e&&!/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(e))throw Error(`Invalid publication date in ${r.id}: ${e}`);if(e?.length===10&&new Date(`${e}T00:00:00Z`).toISOString().slice(0,10)!==e)throw Error(`Invalid calendar date in ${r.id}: ${e}`)}if(r.debut?.status===`release_confirmed`&&(!r.debut.release_date||!r.debut.sources.length))throw Error(`Release evidence missing in ${r.id}`)}}ut(ot);var dt=e=>`./${e.replace(/^\//,``)}`,ft=e=>e.trim().replace(`？`,`?`).toUpperCase(),pt=[{id:`main`,label:`恋爱 · 主角`,color:`#b54472`},{id:`support`,label:`恋爱 · 非主角`,color:`#b57724`},{id:`romance`,label:`恋爱 · 主役待确认`,color:`#8b60a8`},{id:`ambiguous`,label:`恋爱 △`,color:`#277b6e`},{id:`no`,label:`恋爱 ×`,color:`#427ba3`},{id:`unknown`,label:`待确认`,color:`#687db0`}];function mt(e){let t=ft(e.romance),n=ft(e.protagonist);return t===`O`?n===`O`?`main`:n===`X`?`support`:`romance`:t===`△`?`ambiguous`:t===`X`?`no`:`unknown`}function ht(e){let t=e.chapters.map(t=>t.release_date?.slice(0,7)||(e.date_basis===`release`?``:t.date));return[...new Set([e.start,...t].filter(Boolean))]}var gt=[{id:`magazine`,label:`杂志`,icon:`columns`,axisBefore:`mag-09`,groups:e=>e.groups,columns:e=>e.magazines,columnFor:e=>e.magazine},{id:`relationship`,label:`关系分类`,icon:`layers`,axisBefore:`ambiguous`,groups:()=>pt,columns:()=>pt.map(e=>({...e,group:e.id})),columnFor:mt}];function _t(e){let t=gt.find(t=>t.id===e);if(!t)throw Error(`Unknown dimension: ${e}`);return t}var vt=1957,yt=2e3,bt=18,xt=12,St=1.1;function Ct(e){return St+1.8/Math.max(1,e)}function wt(e){let t=e.works.flatMap(e=>[e.start,e.end,...e.chapters.map(e=>e.date)]).filter(Boolean).map(e=>Number(e.slice(0,4))),n=Math.floor(Math.min(1950,...t)/10)*10,r=Math.floor(Math.max(2e3,...t)/10)*10;return Array.from({length:(r-n)/10+1},(e,t)=>n+t*10)}var Tt=wt(ct);function Et(e,t,n){if(!e.length)return 0;if(n<=e[0])return t[0];let r=e.length-1;if(n>=e[r])return t[r];let i=0,a=r-1;for(;i<a;){let t=i+a+1>>1;e[t]<=n?i=t:a=t-1}let o=e[i+1]-e[i],s=o>0?(n-e[i])/o:0;return t[i]+(t[i+1]-t[i])*s}function Dt(e,t,n=232){let r=t.length-1;if(r<=0)return[0,0];let i=e-xt,a=e+n+xt,o=0,s=r;for(;o<s;){let e=o+s+1>>1;t[e]<=i+1e-4?o=e:s=e-1}let c=o;for(o=c,s=r;o<s;){let e=o+s>>1;t[e]>=a-1e-4?s=e:o=e+1}return[c,s]}function Ot(e,t,n){let r=[0,e];for(let i of t.values())r.push(Math.max(0,Math.min(e,i-xt))),r.push(Math.max(0,Math.min(e,i+n+xt)));r.sort((e,t)=>e-t);let i=[r[0]];for(let e=1;e<r.length;e++)r[e]-i[i.length-1]>.5&&i.push(r[e]);return i[i.length-1]<e&&i.push(e),i}function kt(e,t,n,r,i){let a=e.length,o=Array.from({length:t+1},()=>Array(a).fill(-1/0)),s=Array.from({length:t+1},()=>Array(a).fill(1/0));for(let e=0;e<a;e++){for(let n=1;n<=t;n++)o[n][e]=Math.max(o[n-1][e]+16,i[n-1][e]);for(let n=t-1;n>=0;n--)s[n][e]=Math.min(s[n+1][e]-16,r[n][e])}let c=e=>{for(let n=0;n<t;n++)if(Number.isFinite(r[n][e]))return r[n][e]-n*16;return-n*16},l=c(Math.min(1,a-1)),u=c(Math.max(0,a-2)),d=Array(t+1);for(let n=0;n<=t;n++){let t=Array(a),r=Array(a);for(let e=0;e<a;e++){let i=Math.max(o[n][e],n>0?d[n-1][e]+16:-1/0),a=s[n][e];if(i>a){let n=(i+a)/2;t[e]=n,r[e]=n}else t[e]=i,r[e]=a}let c=Math.min(1,a-1),f=Math.max(0,a-2),p=n>0?Math.max(d[n-1][0]+16,i[n-1][c]):l,m=n>0?Math.max(d[n-1][a-1]+16,i[n-1][f]):u;d[n]=At(e,t,r,p,m)}for(let n=t;n>=0;n--){let r=Array(a),i=Array(a);for(let e=0;e<a;e++){let a=o[n][e],c=Math.min(s[n][e],n<t?d[n+1][e]-16:1/0);if(a>c){let t=(a+c)/2;r[e]=t,i[e]=t}else r[e]=a,i[e]=c}let c=d[n][0],l=d[n][a-1];d[n]=At(e,r,i,c,l)}return d}function At(e,t,n,r,i){let a=e.length;if(a<=1)return a===1?[Math.max(t[0],Math.min(n[0],r))]:[];let o=(t,n)=>(n.x-t.x)/(e[n.k]-e[t.k]),s=(e,r)=>Math.max(t[r],Math.min(n[r],e)),c=[{k:0,x:s(r,0)}],l=[c[0]],u=[c[0]],d={k:a-1,x:s(i,a-1)};for(let e=1;e<a;e++){let r=e===a-1?d:{k:e,x:t[e]},i=e===a-1?d:{k:e,x:n[e]};if(Number.isFinite(r.x)){for(;l.length>=2&&o(l[l.length-2],l[l.length-1])<=o(l[l.length-1],r);)l.pop();if(u.length>=2&&o(u[0],u[1])<=o(u[0],r)){let t=u[1];c.push(t),l=[t],u=[t],e=t.k;continue}l.push(r)}if(Number.isFinite(i.x)){for(;u.length>=2&&o(u[u.length-2],u[u.length-1])>=o(u[u.length-1],i);)u.pop();if(l.length>=2&&o(l[0],l[1])>=o(l[0],i)){let t=l[1];c.push(t),l=[t],u=[t],e=t.k;continue}u.push(i)}}c[c.length-1].k!==a-1&&c.push(d);let f=Array(a);for(let t=0;t<c.length-1;t++){let n=c[t],r=c[t+1],i=e[r.k]-e[n.k];for(let t=n.k;t<=r.k;t++)f[t]=i>0?n.x+(r.x-n.x)*((e[t]-e[n.k])/i):n.x}return f}function jt(e,t=Tt,n=264,r=yt){let i=0;return t.map(t=>{let a=Math.max(t,vt),o=Math.min(t+9,Math.max(r,t)),s=Math.max(1,o-a+1),c=e.has(t)?700:n*s,l={decade:t,startYear:a,years:s,y:i,height:c,collapsed:e.has(t)};return i+=c,l})}function Mt(e,t,n=264){if(!e)return t.reduce((e,t)=>e+t.height,0)+90;let r=Number(e.slice(0,4)),i=t.find(e=>r>=e.decade&&r<e.decade+10);if(!i)throw Error(`Date outside timeline: ${e}`);if(i.collapsed)return i.y+82;let a=e.length>4?(Number(e.slice(5,7))-1)/12:0;return i.y+(Math.max(r,i.startYear)-i.startYear+a)*n+74}function Nt(e,t,n,r,i,a,o){let s=e.length,c=[...new Set(e.map(e=>e.magazine))].sort(),l=new Map(c.map((e,t)=>[e,t])),u=Math.floor(c.length/2),d=Math.max(10,Math.round(i/168*bt)),f=Array(s),p=Array(s),m=Array(s),h=Array(s),g=Array(s),_=Array(s),v=Array(s),y=new Map;for(let n=0;n<s;n++){let i=e[n],s=Mt(i.start,t,o),c=l.get(i.magazine)??0;f[n]=s,h[n]=c,m[n]=(c-u)*34;let d=i.start?Number(i.start.slice(0,4)):-1,b=t.find(e=>d>=e.decade&&d<e.decade+10);if(b?.collapsed){v[n]=!0;let e=`${i.magazine}:${b.decade}`,t=y.get(e)??0;y.set(e,t+1),g[n]=b.y+4,_[n]=Math.max(g[n],b.y+b.height-a-4),p[n]=Math.max(g[n],Math.min(_[n],b.y+24+t%3*Math.max(40,a-44)))}else{v[n]=!1;let e=Math.max(60,Math.round(o/264*140));g[n]=Math.max(16,s-e),_[n]=Math.min(r-a-16,s+e),p[n]=Math.max(g[n],Math.min(_[n],s))}}let b=new Map;for(let e=0;e<s;e++){let t=b.get(h[e])??[];t.push(e),b.set(h[e],t)}let x=Array(s),S=Array(s);for(let e=0;e<45;e++){x.fill(0),S.fill(0);for(let e=0;e<s;e++)x[e]+=.03*-m[e],v[e]||(S[e]+=.22*(f[e]-p[e]));for(let e of b.values())if(!(e.length<2)){e.sort((e,t)=>p[e]-p[t]||e-t);for(let t=0;t<e.length;t++){let n=e[t];if(t>0&&t<e.length-1){let r=e[t-1],i=e[t+1],a=p[i]-p[r],o=a>1?(p[n]-p[r])/a:.5,s=m[r]+(m[i]-m[r])*o;x[n]+=.22*(s-m[n])}if(t+1<e.length){let r=e[t+1],i=m[r]-m[n];x[n]+=.06*i,x[r]-=.06*i}}}for(let e=0;e<s;e++)for(let t=e+1;t<s;t++){let n=p[t]-p[e];if(Math.abs(n)>=a+28)continue;let r=h[e]<=h[t]?e:t,o=r===e?t:e,s=h[o]-h[r],c=s===0?i+12:i+d*2+(s-1)*16,l=s===0?a+16:a+24,u=m[o]-m[r],f=p[o]-p[r];if(s>0&&u<=0){let e=(c-u)*.45;x[r]-=e,x[o]+=e;let t=Math.abs(f)>1?Math.sign(f):r<o?1:-1;v[r]||(S[r]-=t*10),v[o]||(S[o]+=t*10);continue}let g=s===0?Math.abs(u)/c:u/c,_=Math.abs(f)/l,y=Math.hypot(g,_);if(y>=1)continue;let b=1-y,C=y>1e-4?g/y:s>0?1:.7,ee=y>1e-4?_/y:.7,w=s>0?1:Math.abs(u)>1?Math.sign(u):r<o?1:-1,te=Math.abs(f)>1?Math.sign(f):r<o?1:-1,T=C*b*c*.35*w,ne=ee*b*l*.25*te;x[r]-=T,x[o]+=T,v[r]||(S[r]-=ne),v[o]||(S[o]+=ne)}for(let e=0;e<s;e++)m[e]+=Math.max(-60,Math.min(60,x[e])),v[e]||(p[e]=Math.max(g[e],Math.min(_[e],p[e]+Math.max(-35,Math.min(35,S[e])))))}let C=new Map;for(let t=0;t<s;t++)C.set(e[t].id,p[t]);return C}function Pt(e,t,n,r,i){let a=i?.cardScale??1,o=i?.yScale??1,s=168*a,c=232*a,l=264*o,u=Math.max(10,Math.round(bt*a)),d=s-12*a,f=s-36*a,p=jt(r,wt(e),l,Math.max(yt,...e.works.map(e=>e.start?Number(e.start.slice(0,4)):yt))),m=p.reduce((e,t)=>e+t.height,0)+Math.max(550,Math.round(550*o)),h=[...e.works].sort((e,t)=>e.start.localeCompare(t.start)||e.id.localeCompare(t.id)),g=new Map(h.map((e,t)=>[e.id,t])),_=Nt(h,p,r,m,s,c,l),v=Ot(m,_,c),y=v.length,b=_t(t),x=b.groups(e),S=b.columns(e),C=b.columnFor,ee=new Map,w=new Map(S.map(e=>[e.id,h.filter(t=>C(t)===e.id)])),te=e=>{let t=[];for(let n of[...e].sort((e,t)=>_.get(e.id)-_.get(t.id)||e.id.localeCompare(t.id))){let e=_.get(n.id),r=t.findIndex(t=>t<=e);r<0&&(r=t.length),t[r]=e+c-32*a,ee.set(n.id,r)}return Math.max(1,t.length)},T=[];for(let e of x){let t=S.filter(t=>t.group===e.id).map(t=>({...t,color:e.color}));if(n.has(e.id)){let n=h.filter(e=>t.some(t=>t.id===C(e))),r=te(n);T.push({key:`group:${e.id}`,group:e.id,collapsed:!0,members:t,slots:r,works:n.map(e=>{let t=_.get(e.id),[n,r]=Dt(t,v,c);return{work:e,index:g.get(e.id),y:t,slot:ee.get(e.id),k0:n,k1:r}}),leftXs:Array(y).fill(0),rightXs:Array(y).fill(0)})}else for(let n of t){let t=w.get(n.id),r=te(t);T.push({key:n.id,group:e.id,collapsed:!1,members:[n],slots:r,works:t.map(e=>{let t=_.get(e.id),[n,r]=Dt(t,v,c);return{work:e,index:g.get(e.id),y:t,slot:ee.get(e.id),k0:n,k1:r}}),leftXs:Array(y).fill(0),rightXs:Array(y).fill(0)})}}let ne=T.length,re=Math.max(0,T.findIndex(e=>e.members.some(e=>e.id===b.axisBefore))),ie=T[re],E=!!(ie&&ie.collapsed&&ie.slots>1),D=[],O=Array.from({length:ne},()=>[]);for(let e=0;e<ne;e++){let t=T[e],n=t.collapsed?f:d,r=[...t.works].sort((e,t)=>e.y-t.y||e.slot-t.slot||e.work.id.localeCompare(t.work.id));for(let i of r){let r=e===re&&E?(i.slot-(t.slots-1)/2)*n-s/2:-s/2,a=(e-re)*16+i.slot*n-s/2,o={work:i.work,col:e,y:i.y,k0:i.k0,k1:i.k1,slot:i.slot,step:n,x:a,targetX:r};D.push(o),O[e].push(o)}}let k=c-30*a,A=(e,t)=>{let n=Math.max(0,e.y-(t.y+c+24),t.y-(e.y+c+24)),r=t.col-e.col;return s+u*2+(r-1)*16-Ct(r)*n},ae=()=>{let e=0;for(let t=0;t<D.length;t++){let n=D[t];for(let r=t+1;r<D.length;r++){let t=D[r];if(n.col===t.col){if(Math.abs(n.y-t.y)>=k)continue;let r=n.slot<t.slot||n.slot===t.slot&&n.work.id<t.work.id?n:t,i=r===n?t:n,a=r.step-(i.x-r.x);a>0&&(a>e&&(e=a),r.x-=a/2,i.x+=a/2)}else{let r=n.col<t.col?n:t,i=r===n?t:n,a=A(r,i)-(i.x-r.x);a>0&&(a>e&&(e=a),r.x-=a/2,i.x+=a/2)}}}return e},j=Array(D.length);for(let e=0;e<55;e++){j.fill(0);let t=e<35?1:1-(e-35)/25;for(let e=0;e<D.length;e++)j[e]+=.14*(D[e].targetX-D[e].x);for(let e=0;e<ne;e++){let t=O[e];if(!(t.length<2))for(let e=0;e<t.length;e++){let n=t[e],r=D.indexOf(n);if(e>0&&e<t.length-1){let i=t[e-1],a=t[e+1],o=a.y-i.y,s=o>1?(n.y-i.y)/o:.5,c=i.x+(a.x-i.x)*s;j[r]+=.22*(c-n.x)}if(e+1<t.length){let i=t[e+1],a=D.indexOf(i),o=i.x-n.x;j[r]+=.03*o,j[a]-=.03*o}}}for(let e=0;e<D.length;e++){let t=D[e];for(let n=e+1;n<D.length;n++){let r=D[n];if(t.col===r.col)continue;let i=t.col<r.col?e:n,a=i===e?n:e,o=D[i],s=D[a],c=A(o,s),l=s.x-o.x;if(l<c){let e=(c-l)*.35;j[i]-=e,j[a]+=e}}}for(let e=0;e<D.length;e++)D[e].x+=Math.max(-50,Math.min(50,j[e]))*t;ae()}for(let e=0;e<40&&!(ae()<1e-4);e++);let M=[...D].sort((e,t)=>e.col-t.col||e.slot-t.slot||e.work.id.localeCompare(t.work.id));for(let e=0;e<M.length;e++){let t=M[e];for(let n=e+1;n<M.length;n++){let e=M[n];if(t.col===e.col)Math.abs(t.y-e.y)<k&&e.x<t.x+t.step&&(e.x=t.x+t.step);else{let n=A(t,e);e.x<t.x+n&&(e.x=t.x+n)}}}if(D.length>0){let e=0;if(E){let t=O[re];t.length>0&&(e=-(Math.min(...t.map(e=>e.x))+Math.max(...t.map(e=>e.x+s)))/2)}else{let t=D.filter(e=>e.col<re),n=D.filter(e=>e.col>=re);e=-((t.length?t.reduce((e,t)=>e+t.x+s,0)/t.length:0)+(n.length?n.reduce((e,t)=>e+t.x,0)/n.length:0))/2}for(let t of D)t.x+=e}let oe=new Map(D.map(e=>[e.work.id,e.x]));if(ne>0){let e=Array.from({length:ne},()=>Array(y).fill(1/0)),t=Array.from({length:ne},()=>Array(y).fill(-1/0));for(let n of D)for(let r=n.k0;r<=n.k1;r++)n.x-u<e[n.col][r]&&(e[n.col][r]=n.x-u),n.x+s+u>t[n.col][r]&&(t[n.col][r]=n.x+s+u);let n=kt(v,ne,re,e,t);for(let e=0;e<ne;e++)T[e].leftXs=n[e],T[e].rightXs=n[e+1]}let se=[];for(let e of T){let t=Math.min(...e.leftXs),n=Math.max(...e.rightXs);for(let r of e.members)se.push({...r,x:t,width:n-t,leftXs:e.leftXs,rightXs:e.rightXs,count:w.get(r.id).length,slots:e.slots})}let ce=x.map(e=>{let t=se.filter(t=>t.group===e.id),r=t[0],i=t.at(-1),a=r?r.leftXs:Array(y).fill(0),o=i?i.rightXs:Array(y).fill(0),s=Math.min(...a),c=Math.max(...o);return{...e,x:s,width:c-s,leftXs:a,rightXs:o,collapsed:n.has(e.id),count:t.reduce((e,t)=>e+t.count,0)}}),le=new Map(se.map(e=>[e.id,e]));return{sections:p,ys:v,lanes:se,bands:ce,works:h.map(e=>{let t=le.get(C(e));return{work:e,x:oe.get(e.id),y:_.get(e.id),anchorY:Mt(e.start,p,l),lane:t.id,color:t.color}}),height:m,minX:se.length?Math.min(...se.map(e=>e.x)):-400,maxX:se.length?Math.max(...se.map(e=>e.x+e.width)):400,cardWidth:s,cardHeight:c,yearHeight:l,cardScale:a,yScale:o}}function Ft(e,t,n){let r=n*.1200000000000001/2,i=[...e.map(e=>e.minX),...t.map(e=>e.x-r)],a=[...e.map(e=>e.maxX),...t.map(e=>e.x+n+r)];for(let t of e)for(let e of[...t.lanes||[],...t.bands||[]]){let t=[...e.leftXs,...e.rightXs];t.length&&(i.push(Math.min(...t)),a.push(Math.max(...t)))}return{minX:(i.length?Math.min(...i):0)-24,maxX:(a.length?Math.max(...a):0)+24}}function It(e,t,n){let r=Ft(e,e.flatMap(e=>e.works),t),i=2*(n+t/2);return{minX:r.minX-i,maxX:r.maxX+i}}function Lt(e,t,{minX:n,maxX:r}){return r-n<=t?(t-n-r)/2:Math.min(-n,Math.max(t-r,e))}var Rt=.35,zt=1.65;function Bt(){let e=(0,T.useRef)(null),[t,n]=(0,T.useState)({width:1200,height:700}),[r,i]=(0,T.useState)({x:600,y:-3700,zoom:.9}),a=(0,T.useRef)(r),[o,s]=(0,T.useState)(!1),c=(0,T.useRef)(!1),l=(0,T.useRef)(new Map),u=(0,T.useRef)(new Map),d=(0,T.useRef)(!1),f=(0,T.useRef)({layout:null,size:t});f.current.size=t;let p=e=>{f.current.layout=e},m=(0,T.useCallback)((e,t)=>{let{layout:n,size:r}=f.current,o=t??n,s=Math.max(Rt,Math.min(zt,e.zoom)),c=e.x,l=e.y;if(o){c=Lt(e.x,r.width,o);let t=Math.min(74,r.height-o.height);l=Math.min(74,Math.max(t,e.y))}let u={zoom:s,x:c,y:l};a.current=u,i(u)},[]);(0,T.useEffect)(()=>{let t=e.current,n=e=>{(e.target instanceof Element?e.target:e.target instanceof Node?e.target.parentElement:null)?.closest(`.detail-back`)||e.preventDefault()};return t.addEventListener(`dragstart`,n,!0),()=>{t.removeEventListener(`dragstart`,n,!0)}},[]),(0,T.useEffect)(()=>{let t=e.current,r=new ResizeObserver(([e])=>{let{width:t,height:r}=e.contentRect;if(n({width:t,height:r}),d.current)m({...a.current,x:a.current.x+(t-f.current.size.width)/2});else{d.current=!0;let e=t<640?.72:.9,n=f.current.layout;n&&m({x:t/2,y:112-Mt(`1971`,n.sections,n.yearHeight),zoom:e})}});return r.observe(t),()=>r.disconnect()},[m]),(0,T.useEffect)(()=>{let t=e.current,n=e=>{if(!e.target.closest(`[data-ui]`)){if(e.preventDefault(),e.ctrlKey||e.metaKey){let t=Math.max(Rt,Math.min(zt,a.current.zoom*Math.exp(-e.deltaY*.006)));m({...a.current,zoom:t})}else{let t=e.deltaMode===1?20:e.deltaMode===2?f.current.size.height:1;m({...a.current,x:a.current.x-(e.shiftKey?e.deltaY:e.deltaX)*t,y:a.current.y-(e.shiftKey?0:e.deltaY)*t})}}};return t.addEventListener(`wheel`,n,{passive:!1}),()=>t.removeEventListener(`wheel`,n)},[m]);let h=t=>{let n=e.current.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}},g=e=>{e.button!==0||e.target.closest(`[data-ui]`)||(e.preventDefault(),window.getSelection()?.removeAllRanges(),l.current.size||(c.current=!1),l.current.set(e.pointerId,h(e)),u.current.set(e.pointerId,h(e)))},_=t=>{let n=l.current.get(t.pointerId);if(!n)return;let r=u.current.get(t.pointerId),i=h(t);if(!c.current&&l.current.size===1&&Math.hypot(i.x-r.x,i.y-r.y)<5)return;c.current=!0,s(!0),e.current.hasPointerCapture(t.pointerId)||e.current.setPointerCapture(t.pointerId);let o=[...l.current.values()];l.current.set(t.pointerId,i);let d=[...l.current.values()];if(o.length===2){let e=e=>({x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2}),t=e=>Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),n=e(o),r=e(d),i=Math.max(Rt,Math.min(zt,a.current.zoom*t(d)/Math.max(1,t(o))));m({zoom:i,x:a.current.x+r.x-n.x,y:a.current.y+r.y-n.y})}else m({...a.current,x:a.current.x+i.x-n.x,y:a.current.y+i.y-n.y})},v=t=>{l.current.delete(t.pointerId),u.current.delete(t.pointerId),e.current?.hasPointerCapture(t.pointerId)&&e.current.releasePointerCapture(t.pointerId),l.current.size||(s(!1),window.setTimeout(()=>{c.current=!1},100))};return{ref:e,camera:r,size:t,move:m,zoomTo:e=>m({...a.current,zoom:e}),goToDate:e=>{let t=f.current.layout;t&&m({...a.current,y:150-Mt(e,t.sections,t.yearHeight)})},reset:e=>{let n=t.width<640?.72:.9,r=e??f.current.layout;r&&m({x:t.width/2,y:112-Mt(`1971`,r.sections,r.yearHeight),zoom:n},r)},syncLayout:p,dragging:o,suppressClick:c,handlers:{onPointerDown:g,onPointerMove:_,onPointerUp:v,onPointerCancel:v}}}var Vt=Math.PI/2;function Ht(e,t,n){let r=Math.max(0,Math.min(1,n/Vt));return{...e,x:e.x+(t.x-e.x)*r,y:e.y+(t.y-e.y)*r,depth:0}}function Ut(e,t,n){let r=new Map(t.works.map(e=>[e.work.id,e]));return e.works.map((e,t)=>({...Ht(e,r.get(e.work.id),n),zIndex:t+5}))}function Wt(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Gt(e,t){let n=e<=760?14:30,r=Math.min(e-n*2,1e3);return{x:(e-r)/2,y:n,width:r,height:t-n*2}}function Kt(e,t,n){let r=(e,t)=>e+(t-e)*n;return{x:r(e.x,t.x),y:r(e.y,t.y),width:r(e.width,t.width),height:r(e.height,t.height),angle:n*Math.PI}}function qt(e){let t={from:gt[0].id,to:gt[1]?.id??gt[0].id,angle:0,running:!1},[n,r]=(0,T.useState)(t),i=(0,T.useRef)(t),a=(0,T.useRef)(gt[0].id),o=(0,T.useRef)(0);return(0,T.useLayoutEffect)(()=>{cancelAnimationFrame(o.current);let t=i.current;e!==t.from&&e!==t.to&&(t={from:a.current,to:e,angle:0,running:!1});let n=e===t.from?0:Vt,s=t.angle,c=600*Math.abs(n-s)/Vt,l=performance.now(),u=d=>{let f=c?Math.min(1,(d-l)/c):1,p={...t,angle:s+(n-s)*Wt(f),running:f<1};i.current=p,r(p),f<1?o.current=requestAnimationFrame(u):a.current=e};return u(l),()=>cancelAnimationFrame(o.current)},[e]),n}var L=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),R=o(((e,t)=>{t.exports=L()}))(),Jt={zh:{source:`查证来源`,aboutProject:`关于本项目`,closeInfo:`关闭信息面板`,profileLinks:`个人链接`,homepage:`主页`,constructionNotice:`本项目仍在建设中，资料可能存在遗漏或错误，请以所附来源为准。欢迎通过邮件或 Twitter 提供更正与补充。`,releaseDate:`首载杂志发行日`,dateResearch:`初出核对`,notApplicable:`不适用`,title:`20世纪 GL 漫画年表`,reset:`回到初始位置`,dimensions:`横轴维度`,magazine:`杂志`,relationship:`关系分类`,works:`部作品`,search:`搜索作品`,columns:`栏目导航`,language:`语言`,searchPlaceholder:`作品 / 作者 / 杂志`,clearSearch:`清除搜索`,noResults:`没有匹配作品`,canvas:`漫画时间轴画布`,firstAppearance:`初出`,decades:`年代`,yScale:`纵向尺度`,unknownDate:`年代不明`,unknownDecade:`未定`,zoomIn:`放大`,zoomOut:`缩小`,resetZoom:`重置缩放`,viewControls:`视图控制`,collapse:`收起`,expand:`展开`,closeDetails:`关闭详情`,issueDate:`号年月`,end:`终刊`,issueStart:`初出期号`,volumes:`卷数`,chapters:`话数`,shortStory:`短篇`,volumeUnit:`卷`,summary:`概要`,collection:`收录短篇集`,chapterDebuts:`各话初出`,publicationRecord:`初出记录`,notes:`备注`,links:`相关链接`,shopLinks:`商店`,reviewLinks:`评论`,referenceLinks:`资料`,cover:`书影`,missingCover:`封面待补`,romance:`恋爱`,protagonist:`主角`,unknown:`待确认`,unknownMagazine:`刊物不明`,shojo:`少女漫画`,josei:`女性漫画`,other:`其他`,main:`恋爱 · 主角`,support:`恋爱 · 非主角`,romanceGroup:`恋爱 · 主角待确认`,ambiguous:`恋爱 △`,no:`恋爱 ×`,yearSuffix:`年代`,chapterWord:`话`},en:{source:`Verify source`,aboutProject:`About this project`,closeInfo:`Close information panel`,profileLinks:`Profile links`,homepage:`Homepage`,constructionNotice:`This project is under construction. Information may be incomplete or incorrect; please check the cited sources. Corrections and additions are welcome by email or Twitter.`,releaseDate:`First issue on sale`,dateResearch:`Publication research`,notApplicable:`Not applicable`,title:`20th-century GL manga`,reset:`Reset view`,dimensions:`Horizontal dimension`,magazine:`Magazine`,relationship:`Relationship categories`,works:`works`,search:`Search works`,columns:`Browse columns`,language:`Language`,searchPlaceholder:`Title / author / magazine`,clearSearch:`Clear search`,noResults:`No matching works`,canvas:`Manga timeline canvas`,firstAppearance:`Debut`,decades:`Decades`,yScale:`Y scale`,unknownDate:`Date unknown`,unknownDecade:`Undated`,zoomIn:`Zoom in`,zoomOut:`Zoom out`,resetZoom:`Reset zoom`,viewControls:`View controls`,collapse:`Collapse`,expand:`Expand`,closeDetails:`Close details`,issueDate:`issue date`,end:`Last appearance`,issueStart:`First issue`,volumes:`Volumes`,chapters:`Chapters`,shortStory:`Short story`,volumeUnit:`vol.`,summary:`Summary`,collection:`Collected in`,chapterDebuts:`Chapter debuts`,publicationRecord:`Publication record`,notes:`Notes`,links:`Related links`,shopLinks:`Shops`,reviewLinks:`Reviews`,referenceLinks:`References`,cover:`Book cover`,missingCover:`Cover pending`,romance:`Romance`,protagonist:`Protagonist`,unknown:`Unverified`,unknownMagazine:`Magazine unknown`,shojo:`Shōjo manga`,josei:`Josei manga`,other:`Other`,main:`Romance · lead`,support:`Romance · supporting`,romanceGroup:`Romance · role unknown`,ambiguous:`Romance △`,no:`Romance ×`,yearSuffix:`s`,chapterWord:`Chapter`},ja:{source:`出典を確認`,aboutProject:`このプロジェクトについて`,closeInfo:`情報パネルを閉じる`,profileLinks:`プロフィールのリンク`,homepage:`ホームページ`,constructionNotice:`本プロジェクトは現在整備中です。情報に不足や誤りがある可能性がありますので、記載の出典をご確認ください。訂正・補足はメールまたは Twitter でお知らせください。`,releaseDate:`初出誌の発売日`,dateResearch:`初出調査`,notApplicable:`該当なし`,title:`20世紀GL漫画年表`,reset:`初期位置に戻る`,dimensions:`横軸の切り替え`,magazine:`掲載誌`,relationship:`関係性の分類`,works:`作品`,search:`作品を検索`,columns:`掲載誌を探す`,language:`言語`,searchPlaceholder:`作品 / 作者 / 掲載誌`,clearSearch:`検索をクリア`,noResults:`該当する作品はありません`,canvas:`漫画年表キャンバス`,firstAppearance:`初出`,decades:`年代`,yScale:`縦スケール`,unknownDate:`年代不明`,unknownDecade:`未詳`,zoomIn:`拡大`,zoomOut:`縮小`,resetZoom:`倍率をリセット`,viewControls:`表示操作`,collapse:`折りたたむ`,expand:`展開`,closeDetails:`詳細を閉じる`,issueDate:`雑誌の年月`,end:`最終掲載`,issueStart:`初出号`,volumes:`巻数`,chapters:`話数`,shortStory:`短編`,volumeUnit:`巻`,summary:`概要`,collection:`収録短編集`,chapterDebuts:`各話の初出`,publicationRecord:`掲載記録`,notes:`備考`,links:`関連リンク`,shopLinks:`書店・配信`,reviewLinks:`感想・レビュー`,referenceLinks:`資料`,cover:`書影`,missingCover:`書影未登録`,romance:`恋愛`,protagonist:`主役`,unknown:`未確認`,unknownMagazine:`掲載誌不明`,shojo:`少女漫画`,josei:`女性漫画`,other:`その他`,main:`恋愛 · 主役`,support:`恋愛 · 脇役`,romanceGroup:`恋愛 · 主役未確認`,ambiguous:`恋愛 △`,no:`恋愛 ×`,yearSuffix:`年代`,chapterWord:`話`}},Yt={shojo:`shojo`,josei:`josei`,other:`other`,unknown:`unknown`,main:`main`,support:`support`,romance:`romanceGroup`,ambiguous:`ambiguous`,no:`no`},Xt=(0,T.createContext)(null);function Zt({children:e}){let[t,n]=(0,T.useState)(()=>{try{let e=localStorage.getItem(`gl20c.language`);if(e===`zh`||e===`en`||e===`ja`)return e}catch{}if(typeof navigator<`u`)for(let e of navigator.languages?.length?navigator.languages:[navigator.language]){let t=e.toLowerCase().split(/[-_]/)[0];if(t===`zh`||t===`en`||t===`ja`)return t}return`en`});return(0,T.useEffect)(()=>{document.documentElement.lang=t===`zh`?`zh-CN`:t,document.title=Jt[t].title},[t]),(0,R.jsx)(Xt.Provider,{value:{locale:t,setLocale:e=>{n(e);try{localStorage.setItem(`gl20c.language`,e)}catch{}}},children:e})}function Qt(){let e=(0,T.useContext)(Xt);if(!e)throw Error(`LocaleProvider is missing`);let{locale:t}=e,n=e=>Jt[t][e];return{...e,t:n,date:e=>e?e.replaceAll(`-`,`.`):n(`unknownDate`),group:(e,t)=>Yt[e]?n(Yt[e]):t,lane:(e,t,r)=>r===`relationship`&&Yt[e]?n(Yt[e]):t===`掲載誌不明`?n(`unknownMagazine`):t,decade:e=>`${e}${n(`yearSuffix`)}`,action:(e,t)=>`${n(e?`expand`:`collapse`)} ${t}`,chapter:e=>e.replace(/^第 (\d+) 话$/,(e,n)=>t===`en`?`Chapter ${n}`:t===`ja`?`第${n}話`:`第 ${n} 话`)}}var $t=m();function en(e,t,n,r,i){let a=(0,T.useRef)(null),o=(0,T.useRef)(0),s=(0,T.useRef)(0),c=(0,T.useRef)({onClosed:r,onProgress:i});return c.current={onClosed:r,onProgress:i},(0,T.useLayoutEffect)(()=>{let r=e.current;if(!t||!r||!a.current)return;let i=r.querySelector(`.card-flipper`),l=e=>{let t=Kt(a.current,Gt(window.innerWidth,window.innerHeight),e);Object.assign(r.style,{left:`${t.x}px`,top:`${t.y}px`,width:`${t.width}px`,height:`${t.height}px`}),i.style.transform=`rotateY(${t.angle}rad)`,r.dataset.detailProgress=String(e),o.current=e,c.current.onProgress(e)};r.matches(`:popover-open`)||(l(0),r.showPopover(),r.focus({preventScroll:!0}));let u=o.current,d=+!n,f=480*Math.abs(d-u),p=performance.now(),m=e=>{let t=f?Math.min(1,(e-p)/f):1;l(u+(d-u)*Wt(t)),t<1?s.current=requestAnimationFrame(m):n?(r.hidePopover(),delete r.dataset.detailProgress,(0,$t.flushSync)(()=>c.current.onClosed()),r.focus({preventScroll:!0})):r.querySelector(`.detail-close`)?.focus({preventScroll:!0})};return s.current=requestAnimationFrame(m),()=>cancelAnimationFrame(s.current)},[t,n,e]),()=>{let t=e.current.querySelector(`.card-surface`).getBoundingClientRect();a.current={x:t.x,y:t.y,width:t.width,height:t.height}}}function tn(e=[]){return[...new Set(e)].filter(e=>{try{return[`http:`,`https:`].includes(new URL(e).protocol)}catch{return!1}})}function nn({urls:e,groups:t,note:n,label:r}){let{t:i}=Qt(),a=(0,T.useRef)(null),o=t?t.map(e=>({label:e.label,urls:tn(e.urls)})).filter(e=>e.urls.length>0):(()=>{let t=tn(e);return t.length?[{label:r,urls:t}]:[]})(),s=n?.trim()||``;if((0,T.useEffect)(()=>{let e=a.current;if(!e)return;let t=t=>{e.open&&!e.contains(t.target)&&(e.open=!1)},n=t=>{t.key===`Escape`&&e.open&&(t.stopPropagation(),e.open=!1)};return document.addEventListener(`pointerdown`,t),document.addEventListener(`keydown`,n),()=>{document.removeEventListener(`pointerdown`,t),document.removeEventListener(`keydown`,n)}},[]),!o.length&&!s)return null;let c=`${i(`source`)}: ${r}`;return(0,R.jsxs)(`details`,{className:`source-popover-wrap`,ref:a,onClick:e=>e.stopPropagation(),children:[(0,R.jsx)(`summary`,{className:`source-link`,"aria-label":c,title:c,children:(0,R.jsx)(fe,{size:14,"aria-hidden":`true`})}),(0,R.jsxs)(`div`,{className:`source-popover`,role:`region`,"aria-label":c,children:[(0,R.jsx)(`div`,{className:`source-popover-title`,children:r}),s&&(0,R.jsx)(`p`,{className:`source-popover-note preserve-lines`,lang:`ja`,children:s}),o.map(e=>(0,R.jsxs)(`div`,{className:`source-popover-group`,children:[o.length>1&&(0,R.jsx)(`span`,{className:`source-popover-label`,children:e.label}),(0,R.jsx)(`ul`,{children:e.urls.map(e=>(0,R.jsx)(`li`,{children:(0,R.jsxs)(`a`,{href:e,target:`_blank`,rel:`noreferrer`,children:[new URL(e).hostname.replace(/^www\./,``),(0,R.jsx)(O,{size:13,"aria-hidden":`true`})]})},e))})]},e.label))]})]})}function rn({work:e,showSources:t=!1}){return ft(e.adult)===`O`?(0,R.jsxs)(`span`,{className:`adult-label`,children:[(0,R.jsx)(`span`,{className:`adult-badge`,children:`R18`}),t&&(0,R.jsx)(nn,{urls:e.sources?.adult,label:`R18`})]}):null}function an(e){let t=e.trim();return!t||/^『[\s\S]*』$/.test(t)?t:`『${t}』`}function on(e){let t=new Set,n=[];for(let r of[`shop`,`review`,`reference`]){let i=e.filter(e=>{if(e.category!==r)return!1;try{let n=new URL(e.url);return![`http:`,`https:`].includes(n.protocol)||t.has(n.href)?!1:(t.add(n.href),!0)}catch{return!1}});i.length&&n.push({category:r,links:i})}return n}function sn(e,t,n,r){let i=t.trim();if(!i)return n(e);if(/\d{4}/.test(i))return i;let a=e.slice(0,4),o=/^\d+(?:[、,／/・\-]\d+)*$/.test(i)?r===`en`?`No. ${i}`:`${i}号`:i;return a?r===`en`?`${a} ${o}`:`${a}年${o}`:o}function cn(e,t,n){let[r,i,a]=e.split(`-`),o=i?Number(i):0,s=a?Number(a):0,c=t.match(/\d{4}/),l=c?c[0]===r:!1;if(n===`en`)return o&&s?l?`(on sale ${o}/${s})`:`(on sale ${r}-${i}-${a})`:o?l?`(on sale ${i})`:`(on sale ${r}-${i})`:`(on sale ${r})`;let u=n===`ja`?`発売`:`发行`,d=l?``:`${r}年`;return o&&s?`(${d}${o}月${s}日${u})`:o?`(${d}${o}月${u})`:`(${r}年${u})`}function ln({work:e,onClose:t}){let{locale:n,t:r,date:i,chapter:a}=Qt(),o=(t,n)=>(0,R.jsx)(nn,{urls:t===`cover`?[...e.sources?.cover||[],...e.cover_source?[e.cover_source]:[]]:e.sources?.[t],label:n}),s=e.summary.trim(),c=e.volumes===`短`?r(`shortStory`):e.volumes?`${e.volumes} ${r(`volumeUnit`)}`:r(`unknown`),l=sn(e.debut?.issue_date||e.start,e.issue_start,i,n),u=e.debut?.release_date?cn(e.debut.release_date,l,n):``,d=e.end?sn(e.end,e.issue_end,i,n):r(`unknown`),f=[{label:r(`magazine`),urls:e.sources?.magazine_label},{label:r(`issueStart`),urls:e.sources?.issue_start},{label:r(`firstAppearance`),urls:e.sources?.start},{label:r(`releaseDate`),urls:e.sources?.release_date},{label:r(`dateResearch`),urls:[...e.sources?.debut_notes||[],...e.debut?.sources||[]]}],p=on(e.links),m={shop:r(`shopLinks`),review:r(`reviewLinks`),reference:r(`referenceLinks`)};return(0,R.jsxs)(`article`,{className:`detail-back`,children:[(0,R.jsx)(`img`,{className:`detail-ghost${e.cover_blur?` cover-blurred`:``}`,src:dt(e.cover),alt:``}),(0,R.jsx)(`button`,{className:`icon-button detail-close`,onClick:t,"aria-label":r(`closeDetails`),children:(0,R.jsx)(De,{size:21})}),(0,R.jsxs)(`div`,{className:`detail-content`,children:[(0,R.jsxs)(`header`,{className:`detail-heading`,children:[(0,R.jsxs)(`span`,{className:`eyebrow`,children:[e.id.replace(`work-`,`NO. `),` / `,i(e.start)]}),(0,R.jsxs)(`h1`,{id:`detail-title`,lang:`ja`,children:[e.title,o(`title`,e.title),(0,R.jsx)(rn,{work:e,showSources:!0})]}),(0,R.jsxs)(`p`,{lang:`ja`,children:[e.author,o(`author`,e.author)]})]}),(0,R.jsxs)(`div`,{className:`detail-grid`,children:[(0,R.jsxs)(`div`,{className:`detail-book${e.detail_image?` detail-book-full`:``}`,children:[(0,R.jsx)(`img`,{className:e.cover_blur?`cover-blurred`:void 0,src:dt(e.detail_image||e.cover),alt:`${e.title} ${r(`cover`)}`}),(0,R.jsxs)(`span`,{children:[e.cover_source?e.cover_edition||r(`cover`):r(`missingCover`),e.cover_source&&o(`cover`,r(`cover`))]})]}),(0,R.jsxs)(`div`,{className:`detail-main`,children:[(0,R.jsxs)(`dl`,{className:`metadata`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`dt`,{children:[r(`firstAppearance`),(0,R.jsx)(nn,{groups:f,note:e.debut?.notes,label:r(`firstAppearance`)})]}),(0,R.jsxs)(`dd`,{children:[e.magazine_label&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`span`,{lang:`ja`,children:[`『`,e.magazine_label,`』`]}),(0,R.jsx)(`br`,{})]}),(0,R.jsx)(`span`,{lang:`ja`,children:l}),u&&(0,R.jsxs)(R.Fragment,{children:[` `,u]})]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`dt`,{children:[r(`end`),o(`end`,r(`end`))]}),(0,R.jsx)(`dd`,{children:(0,R.jsx)(`span`,{lang:`ja`,children:d})})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`dt`,{children:[r(`volumes`),o(`volumes`,r(`volumes`))]}),(0,R.jsx)(`dd`,{children:c})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`dt`,{children:[r(`chapters`),o(`chapter_count`,r(`chapters`))]}),(0,R.jsx)(`dd`,{children:e.chapter_count||r(`unknown`)})]})]}),(0,R.jsx)(`div`,{className:`flag-list`,children:[`romance`,`protagonist`].map(t=>(0,R.jsxs)(`span`,{children:[r(t),(0,R.jsx)(`b`,{children:ft(e[t])||`—`}),o(t,r(t))]},t))}),s&&(0,R.jsxs)(`section`,{children:[(0,R.jsx)(`h2`,{children:r(`summary`)}),(0,R.jsxs)(`div`,{className:`detail-summary preserve-lines`,lang:`ja`,children:[(0,R.jsx)(`span`,{children:s}),o(`summary`,r(`summary`))]})]}),e.collection&&(0,R.jsxs)(`section`,{children:[(0,R.jsxs)(`h2`,{children:[(0,R.jsx)(A,{size:17}),r(`collection`),o(`collection`,r(`collection`))]}),(0,R.jsx)(`p`,{lang:`ja`,children:an(e.collection)})]}),e.chapters.length>0&&(0,R.jsxs)(`section`,{children:[(0,R.jsxs)(`h2`,{children:[(0,R.jsx)(j,{size:17}),r(`chapterDebuts`)]}),(0,R.jsx)(`ol`,{className:`chapter-list`,children:e.chapters.map((e,t)=>(0,R.jsxs)(`li`,{children:[(0,R.jsxs)(`time`,{children:[i(e.release_date||e.date),!e.release_date&&` (${r(`issueDate`)})`]}),(0,R.jsxs)(`span`,{children:[a(e.title),(0,R.jsx)(nn,{urls:e.sources,label:`${r(`chapterDebuts`)} ${i(e.release_date||e.date)}`})]})]},`${e.date}-${t}`))})]}),e.publication_details&&!e.chapters.length&&(0,R.jsxs)(`section`,{children:[(0,R.jsxs)(`h2`,{children:[r(`publicationRecord`),o(`publication_details`,r(`publicationRecord`))]}),(0,R.jsx)(`p`,{className:`preserve-lines`,children:e.publication_details})]}),p.length>0&&(0,R.jsxs)(`section`,{children:[(0,R.jsx)(`h2`,{children:r(`links`)}),p.map(e=>(0,R.jsxs)(`div`,{className:`detail-link-group`,children:[(0,R.jsx)(`h3`,{children:m[e.category]}),(0,R.jsx)(`div`,{className:`detail-links`,children:e.links.map(e=>(0,R.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:[e.label||new URL(e.url).hostname.replace(/^www\./,``),(0,R.jsx)(O,{size:16})]},e.url))})]},e.category))]})]})]})]})]})}function un({position:e,cardWidth:t,cardHeight:n,cardScale:r,active:i,faded:a,expanded:o,closing:s,rotating:c,zIndex:l,onHover:u,onOpen:d,onClose:f,onClosed:p,onProgress:m}){let{work:h,x:g,y:_,color:v}=e,{date:y}=Qt(),b=(0,T.useRef)(null),x=en(b,o,s,p,m),S=()=>{!o&&!c&&(x(),d(h))};return(0,R.jsx)(`div`,{ref:b,role:o?`dialog`:`button`,tabIndex:0,draggable:o?void 0:!1,popover:o?`manual`:void 0,"data-ui":o?!0:void 0,"data-work-id":h.id,"aria-modal":o?!0:void 0,"aria-labelledby":o?`detail-title`:void 0,className:`work-card ${i?`active`:``} ${a&&!o?`faded`:``} ${o?`expanded`:``} ${h.cover_source?`has-cover`:`placeholder`}`,style:{"--group-color":v,"--card-scale":r,left:o?void 0:g,top:o?void 0:_,width:o?void 0:t,height:o?void 0:n,zIndex:i&&!c?500:l},"aria-label":o?void 0:`${h.title}，${h.author}，${y(h.start)}`,onPointerEnter:e=>{!o&&e.pointerType!==`touch`&&u(h.id)},onPointerLeave:e=>{!o&&e.pointerType!==`touch`&&u(null)},onFocus:()=>{o||u(h.id)},onBlur:()=>{o||u(null)},onClick:S,onKeyDown:e=>{if(o&&e.stopPropagation(),o||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),S()),o&&e.key===`Escape`&&(e.preventDefault(),f()),o&&e.key===`Tab`){let t=[...b.current.querySelectorAll(`button,a[href],input,[tabindex="0"]`)],n=t[0],r=t.at(-1);e.shiftKey&&(document.activeElement===n||document.activeElement===b.current)?(e.preventDefault(),r?.focus({preventScroll:!0})):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n?.focus({preventScroll:!0}))}},children:(0,R.jsxs)(`div`,{className:`card-flipper`,style:{transform:o?void 0:`rotateY(0rad)`},children:[(0,R.jsx)(`div`,{className:`card-front`,"aria-hidden":o?!0:void 0,children:(0,R.jsxs)(`div`,{className:`card-surface`,children:[(0,R.jsx)(`img`,{className:h.cover_blur?`cover-blurred`:void 0,src:dt(h.cover),alt:``,draggable:!1,onError:e=>{e.currentTarget.style.visibility=`hidden`}}),(0,R.jsx)(rn,{work:h}),!h.cover_source&&(0,R.jsx)(`span`,{className:`placeholder-mark`,"aria-hidden":`true`,children:`✳`}),(0,R.jsxs)(`div`,{className:`card-caption`,lang:`ja`,children:[(0,R.jsx)(`h2`,{children:h.title}),(0,R.jsx)(`p`,{children:h.author})]}),(0,R.jsx)(`span`,{className:`card-open`,"aria-hidden":`true`,children:(0,R.jsx)(O,{size:17})})]})}),o&&(0,R.jsx)(ln,{work:h,onClose:f})]})})}var dn=.5,fn=18;function pn(e,t,n,r=168){let i=e+r/2,a=30/n+r/2,o=Math.abs(i-t),s=Math.max(0,a-dn*o);return i<t?e-s:e+s}function mn(e,t,n,r){let{ys:i,cardWidth:a,cardHeight:o}=e,s=Math.max(10,Math.round(a/168*fn)),c=i.length,l=[],u=new Map;for(let n of e.lanes){let e=t.has(n.group)?`group:${n.group}`:n.id,r=l.findIndex(t=>t.key===e);r<0&&(r=l.length,l.push({key:e,leftXs:n.leftXs,rightXs:n.rightXs,works:[]})),u.set(n.id,r)}for(let t of e.works){let e=u.get(t.lane);e!==void 0&&l[e].works.push(t)}let d=l.length,f=Array.from({length:d},()=>Array(c).fill(0)),p=Array.from({length:d},()=>Array(c).fill(0)),m=l.map(e=>[...e.leftXs]),h=l.map(e=>[...e.rightXs]),g=new Map,_=!1;for(let e=d-1;e>=0;e--){let t=l[e];for(let n=0;n<c;n++){let r=e<d-1?Math.max(0,t.rightXs[n]-m[e+1][n]):0;f[e][n]=r,m[e][n]=t.leftXs[n]-r}for(let c of t.works)if(c.x+a/2<n){let[t,l]=Dt(c.y,i,o),u=0;for(let n=t;n<=l;n++)f[e][n]>u&&(u=f[e][n]);let d=Math.min(c.x-u,pn(c.x,n,r,a));Math.abs(d-c.x)>1e-4&&(_=!0),g.set(c.work.id,d);for(let n=t;n<=l;n++)d-s<m[e][n]&&(m[e][n]=d-s)}}for(let e=0;e<d;e++){let t=l[e];for(let n=0;n<c;n++){let r=e>0?Math.max(0,h[e-1][n]-t.leftXs[n]):0;p[e][n]=r,h[e][n]=t.rightXs[n]+r}for(let c of t.works)if(c.x+a/2>=n){let[t,l]=Dt(c.y,i,o),u=0;for(let n=t;n<=l;n++)p[e][n]>u&&(u=p[e][n]);let d=Math.max(c.x+u,pn(c.x,n,r,a));Math.abs(d-c.x)>1e-4&&(_=!0),g.set(c.work.id,d);for(let n=t;n<=l;n++)d+a+s>h[e][n]&&(h[e][n]=d+a+s)}}if(!_||d===0)return e;let v=l.flatMap((e,t)=>e.works.map(e=>({id:e.work.id,col:t,y:e.y,leftSide:e.x+a/2<n,x:g.get(e.work.id)??e.x}))),y=(e,t)=>{let n=Math.max(0,e.y-(t.y+o+24),t.y-(e.y+o+24)),r=t.col-e.col;return a+s*2+(r-1)*16-Ct(r)*n},b=[...v].sort((e,t)=>t.col-e.col||e.y-t.y);for(let e=0;e<b.length;e++){let t=b[e];for(let n=e+1;n<b.length;n++){let e=b[n];if(!e.leftSide||e.col>=t.col)continue;let r=y(e,t);e.x>t.x-r&&(e.x=t.x-r)}}let x=[...v].sort((e,t)=>e.col-t.col||e.y-t.y);for(let e=0;e<x.length;e++){let t=x[e];for(let n=e+1;n<x.length;n++){let e=x[n];if(e.leftSide||t.col>=e.col)continue;let r=y(t,e);e.x<t.x+r&&(e.x=t.x+r)}}for(let e of v)g.set(e.id,e.x);let S=Array.from({length:d},()=>Array(c).fill(1/0)),C=Array.from({length:d},()=>Array(c).fill(-1/0));for(let e=0;e<d;e++)for(let t of l[e].works){let n=g.get(t.work.id)??t.x,[r,c]=Dt(t.y,i,o);for(let t=r;t<=c;t++)n-s<S[e][t]&&(S[e][t]=n-s),n+a+s>C[e][t]&&(C[e][t]=n+a+s)}let ee=kt(i,d,Math.floor(d/2),S,C),w=l.map((e,t)=>{let n=ee[t],r=ee[t+1];return{leftXs:n,rightXs:r,minLeft:Math.min(...n),maxRight:Math.max(...r)}}),te=e.lanes.map(e=>{let t=w[u.get(e.id)];return{...e,x:t.minLeft,width:t.maxRight-t.minLeft,leftXs:t.leftXs,rightXs:t.rightXs}}),T=e.bands.map(e=>{let t=te.filter(t=>t.group===e.id);if(!t.length)return e;let n=t[0],r=t.at(-1),i=Math.min(...n.leftXs),a=Math.max(...r.rightXs);return{...e,x:i,width:a-i,leftXs:n.leftXs,rightXs:r.rightXs}}),ne=e.works.map(e=>({...e,x:g.get(e.work.id)??e.x})),re=te.length?Math.min(...te.map(e=>e.x)):e.minX,ie=te.length?Math.max(...te.map(e=>e.x+e.width)):e.maxX;return{...e,lanes:te,bands:T,works:ne,minX:re,maxX:ie}}var hn=280;function gn(e,t,n,r,i){let a=(0,T.useRef)(new Map),o=(0,T.useRef)(r),s=(0,T.useRef)({works:new Map,lanes:new Map}),c=(0,T.useRef)(null),[,l]=(0,T.useState)(0),u=e.cardWidth,d=performance.now();if(!i||o.current!==r)c.current=null,o.current=r,a.current=new Map(t.map(e=>[e.work.id,e.x+u/2<n?-1:1]));else{let r=!1;for(let e of t){let t=e.x+u/2<n?-1:1,i=a.current.get(e.work.id);i!==void 0&&i!==t&&(r=!0),a.current.set(e.work.id,t)}if(r){let t=new Map,n=new Map;for(let n of e.works){let e=s.current.works.get(n.work.id);e!==void 0&&Math.abs(e-n.x)>1&&t.set(n.work.id,e-n.x)}for(let t of e.lanes){let e=s.current.lanes.get(t.id);if(e&&e.leftXs.length===t.leftXs.length){let r=!1,i=t.leftXs.map((t,n)=>{let i=e.leftXs[n]-t;return Math.abs(i)>1&&(r=!0),i}),a=t.rightXs.map((t,n)=>{let i=e.rightXs[n]-t;return Math.abs(i)>1&&(r=!0),i});r&&n.set(t.id,{leftXs:i,rightXs:a})}}(t.size||n.size)&&(c.current={start:d,workOffsets:t,laneOffsets:n})}}let f=0;if(c.current){let e=Math.min(1,Math.max(0,(d-c.current.start)/hn));f=(1-e)**3,e>=1&&(c.current=null)}let p=f>0?c.current:null,m=e;if(p){let t=e.works.map(e=>{let t=p.workOffsets.get(e.work.id);return t?{...e,x:e.x+t*f}:e}),n=e.lanes.map(e=>{let t=p.laneOffsets.get(e.id);if(!t||t.leftXs.length!==e.leftXs.length)return e;let n=1/0,r=-1/0,i=e.leftXs.map((e,r)=>{let i=e+t.leftXs[r]*f;return i<n&&(n=i),i}),a=e.rightXs.map((e,n)=>{let i=e+t.rightXs[n]*f;return i>r&&(r=i),i});return{...e,x:n,width:r-n,leftXs:i,rightXs:a}}),r=e.bands.map(e=>{let t=n.filter(t=>t.group===e.id);if(!t.length)return e;let r=t[0],i=t.at(-1),a=Math.min(...r.leftXs),o=Math.max(...i.rightXs);return{...e,x:a,width:o-a,leftXs:r.leftXs,rightXs:i.rightXs}}),i=n.length?Math.min(...n.map(e=>e.x))-80:e.minX,a=n.length?Math.max(...n.map(e=>e.x+e.width))+80:e.maxX;m={...e,works:t,lanes:n,bands:r,minX:i,maxX:a}}return s.current={works:new Map(m.works.map(e=>[e.work.id,e.x])),lanes:new Map(m.lanes.map(e=>[e.id,{leftXs:e.leftXs,rightXs:e.rightXs}]))},(0,T.useEffect)(()=>{if(!c.current)return;let e=window.requestAnimationFrame(()=>l(e=>e+1));return()=>window.cancelAnimationFrame(e)}),m}var _n=rt(`nickname = "肉機械"
nickname_en = "NikuKikai"
avatar = "profile/avatar.webp"
email = "nikukikai@gmail.com"
homepage = "https://nikukikai.art/"
twitter = "https://x.com/NikuKikai"
`);function vn(){let{locale:e,t}=Qt(),n=e===`en`&&_n.nickname_en||_n.nickname,[r,i]=(0,T.useState)(!1);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`button`,{className:`icon-button${r?` selected`:``}`,popoverTarget:`site-info`,"aria-label":t(`aboutProject`),"aria-expanded":r,"aria-controls":`site-info`,children:(0,R.jsx)(ve,{size:18})}),(0,R.jsxs)(`div`,{id:`site-info`,className:`site-info`,popover:`auto`,role:`dialog`,"aria-labelledby":`site-info-title`,onToggle:e=>i(e.currentTarget.matches(`:popover-open`)),children:[(0,R.jsxs)(`div`,{className:`site-info-heading`,children:[(0,R.jsx)(`h2`,{id:`site-info-title`,children:t(`aboutProject`)}),(0,R.jsx)(`button`,{className:`icon-button`,popoverTarget:`site-info`,popoverTargetAction:`hide`,"aria-label":t(`closeInfo`),children:(0,R.jsx)(De,{size:18})})]}),(0,R.jsxs)(`div`,{className:`site-info-profile`,children:[(0,R.jsx)(`img`,{src:dt(_n.avatar),alt:n,width:64,height:64,draggable:!1}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`strong`,{children:n}),_n.email&&(0,R.jsxs)(`a`,{className:`site-info-email`,href:`mailto:${_n.email}`,children:[(0,R.jsx)(be,{size:14,"aria-hidden":`true`}),_n.email]})]})]}),(0,R.jsxs)(`nav`,{className:`site-info-links`,"aria-label":t(`profileLinks`),children:[(0,R.jsxs)(`a`,{href:_n.homepage,target:`_blank`,rel:`noreferrer`,children:[(0,R.jsx)(N,{size:15,"aria-hidden":`true`}),t(`homepage`),(0,R.jsx)(O,{size:14,"aria-hidden":`true`})]}),(0,R.jsxs)(`a`,{href:_n.twitter,target:`_blank`,rel:`noreferrer`,children:[`Twitter`,(0,R.jsx)(O,{size:14,"aria-hidden":`true`})]})]}),(0,R.jsx)(`p`,{className:`site-info-notice`,children:t(`constructionNotice`)})]})]})}var yn=[{id:`zh`,label:`中文`},{id:`en`,label:`English`},{id:`ja`,label:`日本語`}];function bn(){let{locale:e,setLocale:t,t:n}=Qt(),[r,i]=(0,T.useState)(!1),a=(0,T.useRef)(null),o=(0,T.useRef)(null),s=(0,T.useRef)(null);(0,T.useEffect)(()=>{let e=e=>{a.current?.contains(e.target)||i(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[]),(0,T.useEffect)(()=>{r&&s.current?.querySelector(`[aria-checked="true"]`)?.focus()},[r]);let c=()=>{i(!1),o.current?.focus()};return(0,R.jsxs)(`div`,{className:`language-switch columns-control`,ref:a,onKeyDown:e=>{e.key===`Escape`&&r&&(e.stopPropagation(),c())},children:[(0,R.jsxs)(`button`,{ref:o,className:`language-toggle${r?` selected`:``}`,"aria-label":n(`language`),"aria-haspopup":`menu`,"aria-expanded":r,"aria-controls":r?`language-menu`:void 0,onClick:()=>i(!r),onKeyDown:e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),i(!0))},children:[yn.find(t=>t.id===e).label,(0,R.jsx)(ue,{size:14,"aria-hidden":`true`})]}),r&&(0,R.jsx)(`div`,{ref:s,id:`language-menu`,className:`columns-popover language-popover`,role:`menu`,"aria-label":n(`language`),onKeyDown:e=>{let t=[...s.current.querySelectorAll(`[role="menuitemradio"]`)],n=t.indexOf(document.activeElement),r=e.key===`ArrowDown`?(n+1)%t.length:e.key===`ArrowUp`?(n-1+t.length)%t.length:e.key===`Home`?0:e.key===`End`?t.length-1:-1;r>=0&&(e.preventDefault(),t[r].focus()),e.key===`Tab`&&i(!1)},children:yn.map(n=>(0,R.jsxs)(`button`,{className:`column-link${e===n.id?` current-language`:``}`,role:`menuitemradio`,"aria-checked":e===n.id,lang:n.id===`zh`?`zh-CN`:n.id,onClick:()=>{t(n.id),c()},children:[(0,R.jsx)(`span`,{children:n.label}),(0,R.jsx)(ce,{size:14,"aria-hidden":`true`,style:{visibility:e===n.id?`visible`:`hidden`}})]},n.id))})]})}var xn=e=>({"--group-color":e}),Sn=(e,t)=>{let n=new Set(e);return n.has(t)?n.delete(t):n.add(t),n};function Cn(e,t){let n=[];for(let r=0;r<e.length;r++){if(n.length>=2){let[i,a]=n[n.length-2],[o,s]=n[n.length-1],c=t[r],l=e[r];if(Math.abs((o-i)*(l-s)-(c-o)*(s-a))<.01){n[n.length-1]=[c,l];continue}}n.push([t[r],e[r]])}return n}function wn(e,t,n){let r=Cn(e,t),i=Cn(e,n),a=`M ${r[0][0]} ${r[0][1]}`;for(let e=1;e<r.length;e++)a+=` L ${r[e][0]} ${r[e][1]}`;for(let e=i.length-1;e>=0;e--)a+=` L ${i[e][0]} ${i[e][1]}`;return`${a} Z`}function Tn(e,t){let n=Cn(e,t),r=`M ${n[0][0]} ${n[0][1]}`;for(let e=1;e<n.length;e++)r+=` L ${n[e][0]} ${n[e][1]}`;return r}function En(){let e=Qt(),{t}=e,[n,r]=(0,T.useState)(`magazine`),[i,a]=(0,T.useState)(()=>Object.fromEntries(gt.map(e=>[e.id,new Set]))),[o,s]=(0,T.useState)(new Set),[c,l]=(0,T.useState)(1),[u,d]=(0,T.useState)(null),[f,p]=(0,T.useState)(null),[m,h]=(0,T.useState)(!1),g=(0,T.useRef)(null),[_,v]=(0,T.useState)(``),[y,b]=(0,T.useState)(!1),[x,S]=(0,T.useState)(!1),[C,ee]=(0,T.useState)(!1),[w,te]=(0,T.useState)(!1),ne=(0,T.useRef)(void 0),re=(0,T.useRef)(null),ie=(0,T.useRef)(null),E=(0,T.useRef)(null),D=i[n],O=Bt(),{camera:k,size:A}=O,ae=(0,T.useMemo)(()=>Object.fromEntries(gt.map(e=>[e.id,Pt(ct,e.id,i[e.id],o,{cardScale:k.zoom,yScale:c})])),[i,o,k.zoom,c]),j=qt(n),M=ae[n],se={...M,minX:Math.min(ae[j.from].minX,ae[j.to].minX),maxX:Math.max(ae[j.from].maxX,ae[j.to].maxX)},le=A.width/2-k.x,ue=(0,T.useMemo)(()=>mn(ae[j.from],i[j.from],le,1),[ae,i,j.from,le]),de=(0,T.useMemo)(()=>j.to===j.from?ue:mn(ae[j.to],i[j.to],le,1),[ae,i,j.from,j.to,ue,le]),fe=j.angle<Vt/2,pe=fe?j.from:j.to,he=gn(fe?ue:de,ae[pe].works,le,pe,!j.running),_e=j.running||!fe?ue:he,N=j.running||fe?de:he,P=(0,T.useMemo)(()=>Ut(_e,N,j.angle),[_e,N,j.angle]),ve=j.running?P.map(e=>({...e,x:pn(e.x,le,1,M.cardWidth)})):P,ye=(0,T.useMemo)(()=>It(j.running?[ae[j.from],ae[j.to]]:[ae[pe]],M.cardWidth,30),[ae,j.running,j.from,j.to,pe,M.cardWidth]);O.syncLayout({...se,...ye});let be=Lt(k.x,A.width,ye);(0,T.useLayoutEffect)(()=>{Math.abs(be-k.x)>.5&&O.move({...k,x:be})},[be,k,O.move]);let xe=Math.min(se.minX,_e.minX,N.minX,-k.x),F=Math.max(se.maxX,_e.maxX,N.maxX,A.width-k.x),we=!O.dragging&&!j.running?ve.find(e=>e.work.id===u):void 0,Ee=we?ht(we.work):[],Oe=new Set(Ee.map(e=>Number(e.slice(0,4)))),ke=j.angle<Vt/2?j.from:j.to,Ae=j.angle<Vt/2?_e:N,je=ae[ke],Me=i[ke],Ne=Math.abs(Math.cos(j.angle*2)),Pe=we?_t(ke).columnFor(we.work):null,Fe=Ae.lanes.find(e=>e.id===Pe)?.group,Ie=_t(n).groups(ct),Le=_.trim().toLocaleLowerCase(),I=(0,T.useMemo)(()=>new Set(ct.works.filter(e=>`${e.title} ${e.author} ${e.magazine_label} ${e.collection}`.toLocaleLowerCase().includes(Le)).map(e=>e.id)),[Le]),Re=Le?M.works.filter(e=>I.has(e.work.id)):[],ze=-k.y,Be=A.height-k.y,Ve=ze+74,He=(ze+Be)/2,Ue=M.sections.reduce((e,t)=>e+t.height,0),We=M.height-Ue,Ge=M.sections.find(e=>ze+180>=e.y&&ze+180<e.y+e.height)?.decade??(ze>Ue?-1:1950);(0,T.useEffect)(()=>()=>window.clearTimeout(ne.current),[]),(0,T.useEffect)(()=>{y&&re.current?.focus()},[y]),(0,T.useEffect)(()=>{let e=e=>{ie.current&&!ie.current.contains(e.target)&&S(!1),E.current&&!E.current.contains(e.target)&&ee(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[]);let Ke=()=>{te(!0),window.clearTimeout(ne.current),ne.current=window.setTimeout(()=>te(!1),950)},qe=e=>{e!==n&&(r(e),d(null))},Je=e=>{if(j.running)return;Ke();let t=Sn(D,e),r=Pt(ct,n,t,o,{cardScale:k.zoom,yScale:c});a(e=>({...e,[n]:t})),O.move(k,r)},Ye=e=>{if(j.running)return;Ke();let t=Sn(o,e),r=Pt(ct,n,D,t,{cardScale:k.zoom,yScale:c}),i=Mt(String(e),M.sections,M.yearHeight),a=Mt(String(e),r.sections,r.yearHeight);s(t);let l=r.sections.find(t=>t.decade===e);O.move({...k,y:t.has(e)?100-l.y:k.y+(i-a)},r)},Xe=e=>{let t=Math.max(.2,Math.min(1,Math.round(e*20)/20)),r=Pt(ct,n,D,o,{cardScale:k.zoom,yScale:t}),i=A.height/2-k.y,a=M.sections.find(e=>i>=e.y&&i<e.y+e.height),s=k.y;if(a){let e=r.sections.find(e=>e.decade===a.decade),t=a.height>0?(i-a.y)/a.height:0;s=A.height/2-(e.y+t*e.height)}else if(i>=Ue){let e=r.sections.reduce((e,t)=>e+t.height,0);s=A.height/2-(e+(i-Ue)*(t/c))}l(t),O.move({...k,y:s},r)},Ze=()=>{let e=A.width<640?.72:.9,t=Pt(ct,n,D,o,{cardScale:e,yScale:1});l(1),O.reset(t)},Qe=e=>{let t=M.sections.find(t=>t.decade===e);O.goToDate(e===-1?``:String(t?.startYear??e)),d(null)},$e=e=>{O.move({...k,x:A.width/2-(e.x+M.cardWidth/2),y:A.height/2-(e.y+M.cardHeight/2)}),d(e.work.id),b(!1)},et=e=>{O.suppressClick.current||(h(!1),p(e),d(e.id))},tt=()=>h(!0),nt=()=>{p(null),h(!1),g.current?.style.setProperty(`opacity`,`0`)},rt=e=>g.current?.style.setProperty(`opacity`,String(e)),it=e=>{let t=M.bands.find(t=>t.id===e),n=Et(M.ys,t.leftXs,He),r=Et(M.ys,t.rightXs,He);O.move({...k,x:A.width/2-(n+Math.min(r-n,650)/2)})};return(0,R.jsxs)(`main`,{className:`app-shell`,children:[(0,R.jsxs)(`header`,{className:`masthead`,children:[(0,R.jsxs)(`div`,{className:`brand-group`,children:[(0,R.jsx)(`a`,{className:`brand`,draggable:!1,href:`./`,onClick:e=>{e.preventDefault(),Ze()},"aria-label":`${t(`title`)} — ${t(`reset`)}`,children:(0,R.jsx)(`strong`,{children:t(`title`)})}),(0,R.jsxs)(`span`,{className:`archive-count`,children:[(0,R.jsx)(`b`,{children:Le?I.size:ct.works.length}),` `,t(`works`)]})]}),(0,R.jsxs)(`div`,{className:`axis-controls`,children:[(0,R.jsxs)(`div`,{className:`columns-control`,ref:E,children:[(0,R.jsx)(`button`,{className:`icon-button ${C?`selected`:``}`,"aria-label":t(`decades`),"aria-expanded":C,onClick:()=>{ee(!C),S(!1),b(!1)},children:(0,R.jsx)(oe,{size:17})}),C&&(0,R.jsxs)(`div`,{className:`columns-popover decades-popover`,children:[(0,R.jsxs)(`div`,{className:`yscale-control`,children:[(0,R.jsxs)(`div`,{className:`yscale-heading`,children:[(0,R.jsx)(`span`,{children:t(`yScale`)}),(0,R.jsxs)(`button`,{className:`yscale-reset`,onClick:()=>Xe(1),children:[Math.round(c*100),`%`]})]}),(0,R.jsx)(`input`,{type:`range`,"aria-label":t(`yScale`),min:.2,max:1,step:.05,value:c,onChange:e=>Xe(Number(e.target.value))})]}),M.sections.map(({decade:t})=>(0,R.jsxs)(`div`,{className:`decade-menu-item ${Ge===t?`current`:``}`,children:[(0,R.jsx)(`button`,{className:`column-link`,"aria-current":Ge===t?`date`:void 0,onClick:()=>{Qe(t),ee(!1)},children:(0,R.jsxs)(`span`,{children:[t,`s`]})}),(0,R.jsx)(`button`,{className:`icon-button small`,"aria-label":e.action(o.has(t),e.decade(t)),"aria-expanded":!o.has(t),onClick:()=>Ye(t),children:o.has(t)?(0,R.jsx)(Ce,{size:15}):(0,R.jsx)(Se,{size:15})})]},t)),(0,R.jsx)(`div`,{className:`decade-menu-item unknown-menu-item ${Ge===-1?`current`:``}`,children:(0,R.jsx)(`button`,{className:`column-link`,onClick:()=>{Qe(-1),ee(!1)},children:(0,R.jsx)(`span`,{children:t(`unknownDate`)})})})]})]}),(0,R.jsx)(`div`,{className:`dimension-switch`,role:`group`,"aria-label":t(`dimensions`),children:gt.filter(e=>e.id!==`relationship`).map(e=>(0,R.jsx)(`button`,{disabled:j.running&&e.id!==j.from&&e.id!==j.to,className:n===e.id?`selected`:``,"aria-pressed":n===e.id,onClick:()=>qe(e.id),children:e.id===`magazine`?t(`magazine`):e.id===`relationship`?t(`relationship`):e.label},e.id))}),(0,R.jsxs)(`div`,{className:`columns-control`,ref:ie,children:[(0,R.jsx)(`button`,{className:`icon-button ${x?`selected`:``}`,"aria-label":t(`columns`),"aria-expanded":x,onClick:()=>{S(!x),b(!1),ee(!1)},children:(0,R.jsx)(me,{size:17})}),x&&(0,R.jsx)(`div`,{className:`columns-popover`,children:Ie.map(t=>(0,R.jsxs)(`section`,{children:[(0,R.jsxs)(`div`,{className:`column-group-heading`,children:[(0,R.jsxs)(`button`,{onClick:()=>{it(t.id),S(!1)},children:[(0,R.jsx)(`i`,{style:{background:t.color}}),e.group(t.id,t.label)]}),(0,R.jsx)(`button`,{className:`icon-button small`,"aria-label":e.action(D.has(t.id),e.group(t.id,t.label)),"aria-expanded":!D.has(t.id),onClick:()=>Je(t.id),children:D.has(t.id)?(0,R.jsx)(Ce,{size:16}):(0,R.jsx)(Se,{size:16})})]}),!D.has(t.id)&&M.lanes.filter(e=>e.group===t.id).map(t=>(0,R.jsxs)(`button`,{className:`column-link`,onClick:()=>{let e=Et(M.ys,t.leftXs,He),n=Et(M.ys,t.rightXs,He);O.move({...k,x:A.width/2-(e+n)/2}),S(!1)},children:[(0,R.jsx)(`span`,{children:e.lane(t.id,t.label,n)}),(0,R.jsx)(`small`,{children:t.count})]},t.id))]},t.id))})]})]}),(0,R.jsxs)(`div`,{className:`header-actions`,children:[(0,R.jsx)(`button`,{className:`icon-button ${y?`selected`:``}`,"aria-label":t(`search`),"aria-expanded":y,onClick:()=>{b(!y),S(!1),ee(!1)},children:(0,R.jsx)(Te,{size:17})}),(0,R.jsxs)(`button`,{className:`zoom-value`,"aria-label":t(`resetZoom`),onClick:()=>O.zoomTo(1),children:[Math.round(k.zoom*100),(0,R.jsx)(`small`,{children:`%`})]}),(0,R.jsx)(`button`,{className:`icon-button`,"aria-label":t(`reset`),onClick:Ze,children:(0,R.jsx)(ge,{size:17})}),(0,R.jsx)(bn,{}),(0,R.jsx)(vn,{})]})]}),y&&(0,R.jsxs)(`div`,{className:`search-panel`,children:[(0,R.jsxs)(`div`,{className:`search-field`,children:[(0,R.jsx)(Te,{size:18}),(0,R.jsx)(`input`,{ref:re,"aria-label":t(`search`),placeholder:t(`searchPlaceholder`),value:_,onChange:e=>v(e.target.value),onKeyDown:e=>{e.key===`Escape`&&b(!1),e.key===`Enter`&&Re[0]&&$e(Re[0])}}),(0,R.jsx)(`button`,{className:`icon-button small`,"aria-label":t(`clearSearch`),onClick:()=>{v(``),re.current?.focus()},children:(0,R.jsx)(De,{size:17})})]}),Le&&(0,R.jsx)(`div`,{className:`search-results`,children:Re.length?Re.map(t=>(0,R.jsxs)(`button`,{onClick:()=>$e(t),children:[(0,R.jsxs)(`span`,{lang:`ja`,children:[t.work.title,(0,R.jsx)(`small`,{children:t.work.author})]}),(0,R.jsx)(`time`,{children:e.date(t.work.start)})]},t.work.id)):(0,R.jsx)(`p`,{children:t(`noResults`)})})]}),(0,R.jsxs)(`div`,{className:`timeline-viewport ${O.dragging?`dragging`:``} ${w?`rearranging`:``} ${j.running?`axis-rotating`:``}`,"data-rotation-angle":j.angle,"data-projection":`linear`,"data-pan-min":ye.minX,"data-pan-max":ye.maxX,ref:O.ref,...O.handlers,onKeyDown:e=>{if(e.target.closest(`[data-ui],button,input,select`)&&e.target!==e.currentTarget)return;let t={ArrowUp:[0,100],ArrowDown:[0,-100],ArrowLeft:[100,0],ArrowRight:[-100,0]}[e.key];t&&(e.preventDefault(),O.move({...k,x:k.x+t[0],y:k.y+t[1]})),e.key===`Home`&&Ze()},tabIndex:0,"aria-label":t(`canvas`),children:[(0,R.jsxs)(`div`,{className:`column-headers`,"data-ui":!0,children:[Ae.bands.map((t,n)=>{let r=Et(Ae.ys,t.leftXs,Ve),i=Et(Ae.ys,t.rightXs,Ve),a=k.x+r,o=i-r,s=Math.max(12,a),c=Math.min(A.width-12,a+o);return(0,R.jsx)(`div`,{className:`group-header ${Fe===t.id?`active`:``}`,style:{left:a,width:o,opacity:Ne,...xn(t.color)},children:c-s>70&&(0,R.jsxs)(`button`,{className:`group-header-label`,style:{left:s-a+12},onClick:()=>Je(t.id),"aria-expanded":!t.collapsed,children:[(0,R.jsx)(`span`,{className:`group-dot`}),e.group(t.id,t.label),(0,R.jsx)(`span`,{className:`group-count`,children:t.count}),t.collapsed?(0,R.jsx)(Ce,{size:14}):(0,R.jsx)(Se,{size:14})]})},`${t.id}-${n}`)}),Ae.lanes.filter((e,t,n)=>!Me.has(e.group)||n.findIndex(t=>t.group===e.group)===t).map(t=>{let n=je.lanes.find(e=>e.id===t.id)??t,r=Et(Ae.ys,t.leftXs,Ve),i=Et(Ae.ys,t.rightXs,Ve)-r,a=Pe===t.id||Me.has(t.group)&&Fe===t.group,o=Me.has(t.group)?e.group(t.group,t.label):e.lane(t.id,t.label,ke);return(0,R.jsxs)(`button`,{className:`lane-header ${a?`active`:``} ${i<48?`tiny`:i<72?`compact`:``}`,title:o,"data-column-id":t.id,style:{left:k.x+r,width:i,opacity:Ne,...xn(t.color)},onClick:()=>{let e=Et(je.ys,n.leftXs,Ve),t=Et(je.ys,n.rightXs,Ve);O.move({...k,x:A.width/2-(e+t)/2})},children:[(0,R.jsx)(`span`,{children:o}),!Me.has(t.group)&&(i>=56||a)&&(0,R.jsx)(`small`,{children:t.count})]},t.id)})]}),(0,R.jsxs)(`div`,{className:`world`,style:{transform:`translate(${k.x}px, ${k.y}px)`},children:[[{scene:_e,weight:1-j.angle/Vt,id:j.from,plane:`from`},{scene:N,weight:j.angle/Vt,id:j.to,plane:`to`}].map(({scene:e,weight:t,id:n,plane:r})=>{if(t<.001)return null;let a=i[n],o=we?_t(n).columnFor(we.work):null,s=e.lanes.filter((e,t,n)=>!a.has(e.group)||n.findIndex(t=>t.group===e.group)===t),c=s.find(t=>o===t.id||a.has(t.group)&&e.lanes.find(e=>e.id===o)?.group===t.group);return(0,R.jsxs)(`svg`,{className:`column-plane-svg`,width:`1`,height:`1`,"aria-hidden":`true`,style:{opacity:t},children:[e.bands.map((t,n)=>(0,R.jsx)(`path`,{className:`column-band-poly`,d:wn(e.ys,t.leftXs,t.rightXs),style:xn(t.color)},`band-${t.id}-${n}`)),s.map((t,n)=>(0,R.jsx)(`path`,{className:`lane-field-poly ${n%2?`alternate`:``} ${t===c?`active`:``}`,d:wn(e.ys,t.leftXs,t.rightXs),style:xn(t.color)},t.id)),s.map(t=>(0,R.jsx)(`path`,{className:`lane-divider`,d:Tn(e.ys,t.leftXs),style:xn(t.color)},`div-${t.id}`)),s.length>0&&(0,R.jsx)(`path`,{className:`lane-divider`,d:Tn(e.ys,s.at(-1).rightXs),style:xn(s.at(-1).color)}),c&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`path`,{className:`lane-divider-active`,d:Tn(e.ys,c.leftXs),style:xn(c.color)}),(0,R.jsx)(`path`,{className:`lane-divider-active`,d:Tn(e.ys,c.rightXs),style:xn(c.color)})]})]},r)}),M.sections.map((e,t)=>(0,R.jsx)(`div`,{className:`decade-band ${t%2?`alternate`:``} ${e.collapsed?`collapsed`:``}`,style:{left:xe,top:e.y,width:F-xe,height:e.height},children:(0,R.jsxs)(`span`,{className:`decade-watermark`,style:{left:-xe+44},children:[e.decade,(0,R.jsx)(`small`,{children:`s`})]})},e.decade)),(0,R.jsx)(`div`,{className:`unknown-band`,style:{left:xe,top:Ue,width:F-xe,height:We}}),(0,R.jsx)(`svg`,{className:`connections`,width:`1`,height:`1`,"aria-hidden":`true`,children:ve.filter(e=>e.y>ze-350&&e.y<Be+350||e.work.id===we?.work.id).map(e=>{let t=e.work.id===we?.work.id,n=e.x+M.cardWidth/2<le?e.x+M.cardWidth:e.x;return(0,R.jsxs)(`g`,{className:`connection ${t?`active`:``} ${Le&&!I.has(e.work.id)?`faded`:``}`,style:xn(e.color),children:[(0,R.jsx)(`path`,{d:`M ${le} ${e.anchorY} C ${le+(n-le)*.4} ${e.anchorY}, ${le+(n-le)*.6} ${e.y}, ${n} ${e.y}`}),(0,R.jsx)(`circle`,{cx:le,cy:e.anchorY,r:t?5:3,className:e.work.start.length===4?`approximate-point`:``}),(0,R.jsx)(`circle`,{cx:n,cy:e.y,r:`2`})]},e.work.id)})}),(0,R.jsx)(`div`,{className:`cards`,children:ve.map(e=>(0,R.jsx)(un,{position:e,cardWidth:M.cardWidth,cardHeight:M.cardHeight,cardScale:M.cardScale,zIndex:e.zIndex,active:e.work.id===we?.work.id,faded:!!Le&&!I.has(e.work.id),expanded:f?.id===e.work.id,closing:f?.id===e.work.id&&m,rotating:j.running,onHover:d,onOpen:et,onClose:tt,onClosed:nt,onProgress:rt},e.work.id))})]}),(0,R.jsxs)(`div`,{className:`world fixed-time-axis`,style:{transform:`translate(${A.width/2}px, ${k.y}px)`},children:[(0,R.jsxs)(`svg`,{className:`connections`,width:`1`,height:`1`,"aria-hidden":`true`,children:[(0,R.jsx)(`line`,{className:`time-spine-halo`,x1:`0`,x2:`0`,y1:`0`,y2:M.height}),M.sections.flatMap(e=>e.collapsed?[]:Array.from({length:e.years*12},(t,n)=>{let r=e.y+74+n/12*M.yearHeight;return(0,R.jsx)(`line`,{className:n%12==0?`year-tick-halo`:`month-tick-halo`,x1:n%12==0?-12:-4,x2:n%12==0?12:4,y1:r,y2:r},`halo-${e.decade}-${n}`)})),(0,R.jsx)(`line`,{className:`time-spine`,x1:`0`,x2:`0`,y1:`0`,y2:M.height}),M.sections.flatMap(e=>e.collapsed?[]:Array.from({length:e.years*12},(t,n)=>{let r=e.y+74+n/12*M.yearHeight;return(0,R.jsx)(`line`,{className:n%12==0?`year-tick`:`month-tick`,x1:n%12==0?-12:-4,x2:n%12==0?12:4,y1:r,y2:r},`${e.decade}-${n}`)})),Ee.map(e=>(0,R.jsxs)(`g`,{className:`chapter-marker`,transform:`translate(0 ${Mt(e,M.sections,M.yearHeight)})`,children:[(0,R.jsx)(`circle`,{className:`chapter-halo`,r:`11`}),(0,R.jsx)(`circle`,{r:`4`})]},e))]}),(0,R.jsxs)(`div`,{className:`year-labels`,children:[M.sections.flatMap(t=>t.collapsed?[(0,R.jsxs)(`button`,{"data-ui":!0,className:`year-label collapsed-year ${[...Oe].some(e=>e>=t.decade&&e<t.decade+10)?`active`:``}`,style:{top:t.y+82},onClick:()=>Ye(t.decade),"aria-label":e.action(!0,e.decade(t.decade)),children:[t.decade,`s`,(0,R.jsx)(Ce,{size:12})]},t.decade)]:Array.from({length:t.years},(e,n)=>(0,R.jsx)(`span`,{"data-year":t.startYear+n,className:`year-label ${(t.startYear+n)%10==0||n===0?`decade-year`:``} ${Oe.has(t.startYear+n)?`active`:``}`,style:{top:t.y+74+n*M.yearHeight},children:t.startYear+n},t.startYear+n))),(0,R.jsx)(`span`,{className:`year-label unknown-label ${we&&!we.work.start?`active`:``}`,style:{top:Ue+90},children:t(`unknownDate`)})]})]}),Le&&(0,R.jsxs)(`button`,{className:`search-filter`,"data-ui":!0,"aria-label":t(`clearSearch`),onClick:()=>{v(``),b(!1)},children:[(0,R.jsx)(ce,{size:14}),I.size,` / `,ct.works.length,(0,R.jsx)(De,{size:14})]})]}),f&&(0,R.jsx)(`div`,{className:`detail-scrim`,ref:g,onClick:tt,"aria-hidden":`true`})]})}Oe.createRoot(document.getElementById(`root`)).render((0,R.jsx)(T.StrictMode,{children:(0,R.jsx)(Zt,{children:(0,R.jsx)(En,{})})}));