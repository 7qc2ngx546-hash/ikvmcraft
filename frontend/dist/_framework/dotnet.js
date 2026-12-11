//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const i=r;return i[n]=t,{promise:i,promise_control:t}}function i(e){return e[n]}function s(e){e&&function(e){return void 0!==e[n]}(e)||Ve(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,m,f;function g(e){f=e}function p(e){if(Ue.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function h(e,...o){console.info(c+e,...o)}function b(e,...o){console.info(e,...o)}function w(e,...o){console.warn(c+e,...o)}function y(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}let v,_,A="",T=(new Date).valueOf();function x(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}if("string"==typeof r){if(Pe&&-1!==r.indexOf("keeping the worker alive for asynchronous operation"))return;if(0===r.indexOf("MONO_WASM: ")||0===r.indexOf("[MONO]")){const e=new Date;T!==e.valueOf()&&(A=e.toISOString().substring(11,23),T=e.valueOf()),r=`[${f} ${A}] ${r}`}}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){m.error(`proxyConsole failed: ${e}`)}}}function E(e,o,t){u=o,f=e,m={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",S),d.addEventListener("close",M),function(){for(const e of l)u[e]=x(`console.${e}`,j,!0)}()}function R(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&b(e),function(){for(const e of l)u[e]=x(`console.${e}`,m.log,!1)}(),d.removeEventListener("error",S),d.removeEventListener("close",M),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&m&&m.log(e)};t()}function j(e){d&&d.readyState===WebSocket.OPEN?d.send(e):m.log(e)}function S(e){m.error(`[${f}] proxy console websocket error: ${e}`,e)}function M(e){m.debug(`[${f}] proxy console websocket closed: ${e}`,e)}function D(){Ue.preferredIcuAsset=P(Ue.config);let e="invariant"==Ue.config.globalizationMode;if(!e)if(Ue.preferredIcuAsset)Ue.diagnosticTracing&&p("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Ue.config.globalizationMode||"all"===Ue.config.globalizationMode||"sharded"===Ue.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw y(`ERROR: ${e}`),new Error(e)}Ue.diagnosticTracing&&p("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Ue.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=Ue.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){h("failed to detect timezone, will fallback to UTC")}}function P(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Oe?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}const O=class{constructor(e){this.url=e}toString(){return this.url}};async function C(e){if(Ce&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,i=0;i<t.length;i++){const s=e.indexOf(t.charAt(i));-1!==s&&(r=o%4?64*r+s:s,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Se){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(Ue.modulesUniqueQuery=o.substring(t)),Ue.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),Ue.scriptDirectory=(n=Ue.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Ue.locateFile=e=>"URL"in globalThis&&globalThis.URL!==O?new URL(e,Ue.scriptDirectory).toString():N(e)?e:Ue.scriptDirectory+e,Ue.fetch_like=I,Ue.out=console.log,Ue.err=console.error,Ue.onDownloadResourceProgress=e.onDownloadResourceProgress,Oe&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?Ue.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(Ue.isChromium=e.userAgent.includes("Chrome"),Ue.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=O)}async function I(e,o){try{const t="function"==typeof globalThis.fetch;if(Se){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});v||(_=await import(/*! webpackIgnore: true */"url"),v=await import(/*! webpackIgnore: true */"fs")),n&&(e=_.fileURLToPath(e));const r=await v.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const k=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,U=/[a-zA-Z]:[\\/]/;function N(e){return Se||Ce?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||U.test(e):k.test(e)}let L,$=0;const z=[],W=[],F=new Map,B={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},V={...B,"js-module-library-initializer":!0},J={...B,dotnetwasm:!0,heap:!0,manifest:!0},q={...V,manifest:!0},H={...V,dotnetwasm:!0},Q={dotnetwasm:!0,symbols:!0},Z={...V,dotnetwasm:!0,symbols:!0},G={symbols:!0};function K(e){return!("icu"==e.behavior&&e.name!=Ue.preferredIcuAsset)}function X(e,o,t){null!=o||(o=[]),Ve(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,Y(n),e.push(n),n}function Y(e){J[e.behavior]&&F.set(e.behavior,e)}function ee(e){Ve(J[e],`Unknown single asset behavior ${e}`);const o=F.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=Ue.locateFile(o.name),B[o.behavior]){const e=pe(o);e?("string"!=typeof e&&Ve(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=de(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function oe(e){const o=ee(e);return Ve(o,`Single asset for ${e} not found`),o}let te=!1;async function ne(){var e;if(!te){te=!0,Ue.diagnosticTracing&&p("mono_download_assets");try{const o=[],t=[],n=!Pe&&"0"!==(null===(e=Ue.config.environmentVariables)||void 0===e?void 0:e.MONO_WASM_WEBCIL_RANGE)&&[...z,...W].some(e=>"assembly"===e.behavior&&e.name.endsWith(".wasm")),r=[],i=(e,o)=>{!Z[e.behavior]&&K(e)&&Ue.expected_instantiated_assets_count++,!H[e.behavior]&&K(e)&&(Ue.expected_downloaded_assets_count++,o.push(ae(e)))};for(const e of z)i(e,o);for(const e of W)i(e,t);Ue.allDownloadsQueued.promise_control.resolve(),Promise.all([...o,...t]).then(()=>{Ue.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e}),await Ue.runtimeModuleLoaded.promise;const s=async e=>{const o=await e;if(Q[o.behavior])return"symbols"===o.behavior&&(await ke.instantiate_symbols_asset(o),he(o)),void++Ue.actual_downloaded_assets_count;if(o.buffer){if(!Z[o.behavior]){o.buffer&&"object"==typeof o.buffer||Ve(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&Ve(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,r=new Uint8Array(t);he(o);let i=null;n&&"assembly"===o.behavior&&r.length>8&&0===r[0]&&97===r[1]&&115===r[2]&&109===r[3]&&(i=WebAssembly.compile(r).then(e=>WebAssembly.Module.exports(e).some(e=>"getWebcilRange"===e.name)?e:null,()=>null)),await ke.beforeOnRuntimeInitialized.promise,await ke.afterInstantiateWasm.promise;const s=i?await i:null;s&&await ke.instantiate_webcil_range_asset(o,e,s)||ke.instantiate_asset(o,e,r)}}else o.isOptional||Ve(!1,"Expected asset to have the downloaded buffer"),!H[o.behavior]&&K(o)&&Ue.expected_downloaded_assets_count--,!Z[o.behavior]&&K(o)&&Ue.expected_instantiated_assets_count--},a=[],l=[],c=e=>{const o=s(e);return r.push(e.then(e=>"assembly"===e.behavior?o:void 0,()=>{})),o};for(const e of o)a.push(c(e));for(const e of t)l.push(c(e));n?Promise.all(r).catch(()=>{}).then(()=>ke.afterWebcilRange.promise_control.resolve()):ke.afterWebcilRange.promise_control.resolve(),Promise.all(a).then(()=>{Pe||ke.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e}),Promise.all(l).then(async()=>{Pe||(await ke.coreAssetsInMemory.promise,ke.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e})}catch(e){throw Ue.err("Error in mono_download_assets: "+e),e}}}let re=!1;function ie(){if(re)return;re=!0;const e=Ue.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&Ve(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&Ve(!1,"asset behavior must be known string"),"string"!=typeof o.name&&Ve(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&Ve(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&Ve(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&Ve(!1,"asset pendingDownload could be object"),o.isCore?z.push(o):W.push(o),Y(o);else if(e.resources){const t=e.resources;t.wasmNative||Ve(!1,"resources.wasmNative must be defined"),t.jsModuleNative||Ve(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||Ve(!1,"resources.jsModuleRuntime must be defined"),X(W,t.wasmNative,"dotnetwasm"),X(o,t.jsModuleNative,"js-module-native"),X(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&X(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,z.push(n)):W.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&Ue.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=P(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=be(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||W.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...z,...W,...o]}async function se(e){const o=await ae(e);return await o.pendingDownloadInternal.response,o.buffer}async function ae(e){try{return await le(e)}catch(o){if(!Ue.enableDownloadRetry)throw o;if(Ce||Se)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;if(o&&404==o.status)throw o;e.pendingDownloadInternal=void 0,await Ue.allDownloadsQueued.promise;try{return Ue.diagnosticTracing&&p(`Retrying download '${e.name}'`),await le(e)}catch(o){return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),Ue.diagnosticTracing&&p(`Retrying download (2) '${e.name}' after delay`),await le(e)}}}async function le(e){for(;L;)await L.promise;try{++$,$==Ue.maxParallelDownloads&&(Ue.diagnosticTracing&&p("Throttling further parallel downloads"),L=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&Ue.config.remoteSources?Ue.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ce(e,n);e.name===o?Ue.diagnosticTracing&&p(`Attempting to download '${o}'`):Ue.diagnosticTracing&&p(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=fe(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Ue.config.ignorePdbLoadErrors;if(t||Ve(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}h(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);return o?(Q[e.behavior]||(e.buffer=await o.arrayBuffer(),++Ue.actual_downloaded_assets_count),e):e}finally{if(--$,L&&$==Ue.maxParallelDownloads-1){Ue.diagnosticTracing&&p("Resuming more parallel downloads");const e=L;L=void 0,e.promise_control.resolve()}}}function ce(e,o){let t;return null==o&&Ve(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=de(Ue.locateFile(t),e.behavior)),t&&"string"==typeof t||Ve(!1,"attemptUrl need to be path or url string"),t}function de(e,o){return Ue.modulesUniqueQuery&&q[o]&&(e+=Ue.modulesUniqueQuery),e}let ue=0;const me=new Set;function fe(e){try{e.resolvedUrl||Ve(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(Ue.loadBootResource){const t=pe(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:Ue.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!Ue.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),Ue.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return me.add(e.name),t.response.then(()=>{"assembly"==e.behavior&&Ue.loadedAssemblies.push(e.name),ue++,Ue.onDownloadResourceProgress&&Ue.onDownloadResourceProgress(ue,me.size)}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const ge={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function pe(e){var o;if(Ue.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=ge[e.behavior];if(r){const o=Ue.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&Ve(!1,"url must be a string"),!N(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function he(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function be(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function we(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=de(Ue.locateFile(o),"js-module-library-initializer");Ue.diagnosticTracing&&p(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}Ue.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){w(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function ye(e,o){if(!Ue.libraryInitializers)return;const t=[];for(let n=0;n<Ue.libraryInitializers.length;n++){const r=Ue.libraryInitializers[n];r.exports[e]&&t.push(ve(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function ve(e,o,t){try{await t()}catch(t){throw w(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),eo(1,t),t}}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=Te(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function Ae(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=_e(e.config,t.config)),Object.assign(e,t)}function Te(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function xe(){const e=Ue.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Ue.diagnosticTracing&&p("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}Te(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ie),e.applicationEnvironment||(e.applicationEnvironment="Production"),Number.isInteger(e.pthreadPoolInitialSize)||(e.pthreadPoolInitialSize=7),Number.isInteger(e.pthreadPoolUnusedSize)||(e.pthreadPoolUnusedSize=1),null==e.jsThreadBlockingMode&&(e.jsThreadBlockingMode="PreventSynchronousJSExport"),void 0===e.environmentVariables.MONO_SLEEP_ABORT_LIMIT&&(e.environmentVariables.MONO_SLEEP_ABORT_LIMIT="5000"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),ke.diagnosticTracing=Ue.diagnosticTracing=!!e.diagnosticTracing,ke.waitForDebugger=e.waitForDebugger,Ue.maxParallelDownloads=e.maxParallelDownloads||Ue.maxParallelDownloads,Ue.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Ue.enableDownloadRetry}let Ee=!1;async function Re(e){var o;if(Ee)await Ue.afterConfigLoaded.promise;else try{if(Ee=!0,xe(),await we(null===(o=Ue.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await ye("onRuntimeConfigLoaded",[Ue.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Ue.config,Le),xe()}catch(e){throw y("onConfigLoaded() failed",e),e}xe(),Ue.afterConfigLoaded.promise_control.resolve(Ue.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw Ue.config=e.config=Object.assign(Ue.config,{message:t,error:o,isError:!0}),eo(1,new Error(t)),o}}function je(){return!!globalThis.navigator&&(Ue.isChromium||Ue.isFirefox)}const Se="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,Me="function"==typeof importScripts,De=Me&&"undefined"!=typeof dotnetSidecar,Pe=Me&&!De,Oe="object"==typeof window||Me&&!Se,Ce=!Oe&&!Se,Ie="/";let ke={},Ue={},Ne={},Le={},$e={},ze=!1;const We={},Fe={config:We},Be={mono:{},binding:{},internal:$e,module:Fe,loaderHelpers:Ue,runtimeHelpers:ke,diagnosticHelpers:Ne,api:Le};function Ve(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);y(t,n),ke.nativeAbort(n)}function Je(){return void 0!==Ue.exitCode}function qe(){return ke.runtimeReady&&!Je()}function He(){Je()&&Ve(!1,`.NET runtime already exited with ${Ue.exitCode} ${Ue.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe?ke.runtimeReady||Ve(!1,"The WebWorker is not attached to the runtime. See https://github.com/dotnet/runtime/blob/main/src/mono/wasm/threads.md#JS-interop-on-dedicated-threads"):ke.runtimeReady||Ve(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function Qe(){Oe&&(globalThis.addEventListener("unhandledrejection",to),globalThis.addEventListener("error",no))}let Ze,Ge;function Ke(){Ze=Fe.onAbort,Ge=Fe.onExit,Fe.onAbort=Ye,Fe.onExit=Xe}function Xe(e){Ge&&Ge(e),eo(e,Ue.exitReason)}function Ye(e){var o;if(Ze&&Ze(e||Ue.exitReason),(null===(o=Ue.config)||void 0===o?void 0:o.dumpThreadsOnNonZeroExit)&&ke.mono_wasm_print_thread_dump&&void 0===Ue.exitCode)try{ke.mono_wasm_print_thread_dump()}catch(e){}eo(1,e||Ue.exitReason)}function eo(e,o){var t,n;const r=o&&"object"==typeof o;e=r&&"number"==typeof o.status?o.status:void 0===e?-1:e;const i=r&&"string"==typeof o.message?o.message:""+o;(o=r?o:ke.ExitStatus?function(e,o){const t=new ke.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,i):new Error("Exit with code "+e+" "+i)).status=e,o.message||(o.message=i);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const a=!!o.silent;if(o.silent=!0,Je())Ue.diagnosticTracing&&p("mono_exit called after exit");else{try{Fe.onAbort==Ye&&(Fe.onAbort=Ze),Fe.onExit==Xe&&(Fe.onExit=Ge),Oe&&(globalThis.removeEventListener("unhandledrejection",to),globalThis.removeEventListener("error",no)),ke.runtimeReady?(ke.jiterpreter_dump_stats&&ke.jiterpreter_dump_stats(!1),0===e&&(null===(t=Ue.config)||void 0===t?void 0:t.interopCleanupOnExit)&&ke.forceDisposeProxies(!0,!0),0!==e&&(null===(n=Ue.config)||void 0===n?void 0:n.dumpThreadsOnNonZeroExit)&&ke.dumpThreads()):(Ue.diagnosticTracing&&p(`abort_startup, reason: ${o}`),function(e){Ue.allDownloadsQueued.promise_control.reject(e),Ue.allDownloadsFinished.promise_control.reject(e),Ue.afterConfigLoaded.promise_control.reject(e),Ue.wasmCompilePromise.promise_control.reject(e),Ue.runtimeModuleLoaded.promise_control.reject(e),ke.dotnetReady&&(ke.dotnetReady.promise_control.reject(e),ke.afterInstantiateWasm.promise_control.reject(e),ke.afterPreRun.promise_control.reject(e),ke.beforeOnRuntimeInitialized.promise_control.reject(e),ke.afterOnRuntimeInitialized.promise_control.reject(e),ke.afterPostRun.promise_control.reject(e))}(o))}catch(e){w("mono_exit A failed",e)}try{a||(function(e,o){if(0!==e&&o){const e=ke.ExitStatus&&o instanceof ke.ExitStatus?p:y;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(ke.stringify_as_error_with_stack?ke.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Pe&&Ue.config&&(Ue.config.logExitCode?Ue.config.forwardConsole?R("WASM EXIT "+e):b("WASM EXIT "+e):Ue.config.forwardConsole&&R())}(e,o),function(e){if(Oe&&!Pe&&Ue.config&&Ue.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){w("mono_exit B failed",e)}Ue.exitCode=e,Ue.exitReason||(Ue.exitReason=o),!Pe&&ke.runtimeReady&&Fe.runtimeKeepalivePop()}if(Ue.config&&Ue.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Se)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const i=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),i]),clearTimeout(r)}catch(e){y(`flushing std* streams failed: ${e}`)}}()}finally{oo(e,o)}})(),o;oo(e,o)}function oo(e,o){if(Pe&&ke.runtimeReady&&ke.nativeAbort)throw ke.nativeAbort(o),o;if(ke.runtimeReady&&ke.nativeExit)try{ke.nativeExit(e)}catch(e){!ke.ExitStatus||e instanceof ke.ExitStatus||w("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Oe)throw Se?process.exit(e):ke.quit&&ke.quit(e,o),o}function to(e){ro(e,e.reason,"rejection")}function no(e){ro(e,e.error,"error")}function ro(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(y("Unhandled error:",o),eo(1,o))}catch(e){}}!function(n){if(ze)throw new Error("Loader module already loaded");ze=!0,ke=n.runtimeHelpers,Ue=n.loaderHelpers,Ne=n.diagnosticHelpers,Le=n.api,$e=n.internal,Object.assign(Le,{INTERNAL:$e,invokeLibraryInitializers:ye}),Object.assign(n.module,{config:_e(We,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"d3ef958a3712691b1af805be4724e41f9264ac34",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Je,is_runtime_running:qe,assert_runtime_running:He,mono_exit:eo,createPromiseController:r,getPromiseController:i,assertIsControllablePromise:s,mono_download_assets:ne,resolve_single_asset_path:oe,setup_proxy_console:E,set_thread_prefix:g,installUnhandledErrorHandler:Qe,retrieve_asset_download:se,invokeLibraryInitializers:ye,isDebuggingSupported:je,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(ke,a),Object.assign(Ue,l)}(Be);let io,so,ao,lo=!1,co=!1;async function uo(e){if(!co){if(co=!0,Oe&&Ue.config.forwardConsole&&void 0!==globalThis.WebSocket&&E("main",globalThis.console,globalThis.location.origin),Fe||Ve(!1,"Null moduleConfig"),Ue.config||Ve(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Be.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(Fe,o),Ae(Fe,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");Ae(Fe,e)}await C(Fe)}}async function mo(e){return await uo(e),Ue.config.exitOnUnhandledError&&Qe(),Ke(),async function(){var e;await Re(Fe),ie();const o=fo();(async function(){try{const e=oe("dotnetwasm");await ae(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||Ve(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Oe&&"application/wasm"!==t&&w('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();Ue.diagnosticTracing&&p("instantiate_wasm_module buffered"),n=Ce?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Ue.wasmCompilePromise.promise_control.resolve(n)}catch(e){Ue.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),function(){const e=[];for(let o=0;o<Ue.config.pthreadPoolInitialSize;o++){const o=Ue.workerNextNumber++,t=new Worker(Ue.scriptUrl,{name:"dotnet-worker-"+o.toString().padStart(3,"0"),type:"module"});t.info={workerNumber:o,pthreadId:0,reuseCount:0,updateCount:0,threadPrefix:"          -    ",threadName:"emscripten-pool"},t.queue=[],t.handler=e=>t.queue.push(e),t.addEventListener("message",t.handler),e.push(t)}Ue.loadingWorkers.promise_control.resolve(e)}(),await ne()}catch(e){eo(1,e)}},0);const t=await Promise.all(o);return await go(t),await ke.dotnetReady.promise,await we(null===(e=Ue.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await ye("onRuntimeReady",[Be.api]),Le}()}function fo(){const e=oe("js-module-runtime"),o=oe("js-module-native");if(io&&so)return[io,so,ao];"object"==typeof e.moduleExports?io=e.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),io=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?so=o.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),so=import(/*! webpackIgnore: true */o.resolvedUrl));const t=ee("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?ao=t.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),ao=import(/*! webpackIgnore: true */t.resolvedUrl))),[io,so,ao]}async function go(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:i,setRuntimeGlobals:s,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];s(Be),o(Be),c&&c.setRuntimeGlobals(Be),await n(Fe),Ue.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(Fe,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:i,passEmscriptenInternals:a}}),Fe)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Pe&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{e.data.webcilModules&&(globalThis.__monoWebcilModules=e.data.webcilModules),function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);Fe.config=o,Fe.wasmModule=e.wasmModule,Fe.wasmMemory=e.wasmMemory,Fe.handlers=e.handlers,lo?Ue.diagnosticTracing&&p("mono config already received"):(_e(Ue.config,o),ke.monoThreadInfo=t,xe(),Ue.diagnosticTracing&&p("mono config received"),lo=!0,Ue.afterConfigLoaded.promise_control.resolve(Ue.config),Oe&&o.forwardConsole&&void 0!==globalThis.WebSocket&&Ue.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await Ue.afterConfigLoaded.promise,function(){const e=Ue.config;e.assets||Ve(!1,"config.assets must be defined");for(const o of e.assets)Y(o),G[o.behavior]&&W.push(o)}(),await C(Fe);const e=fo(),o=await Promise.all(e);return globalThis.name="em-pthread",await go(o),Ue.config.exitOnUnhandledError&&Qe(),Ke(),Oe&&Ue.config.forwardConsole&&void 0!==globalThis.WebSocket&&E("main",globalThis.console,globalThis.location.origin),await ne(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:Fe.handlers,wasmMemory:Fe.wasmMemory,wasmModule:Fe.wasmModule}})),Fe}().catch(e=>eo(1,e));const po=new class{withModuleConfig(e){try{return Ae(Fe,e),this}catch(e){throw eo(1,e),e}}withInterpreterPgo(e,o){try{return _e(We,{interpreterPgo:e,interpreterPgoSaveDelay:o}),We.runtimeOptions?We.runtimeOptions.push("--interp-pgo-recording"):We.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw eo(1,e),e}}withConfig(e){try{return _e(We,e),this}catch(e){throw eo(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||Ve(!1,"must be directory path"),_e(We,{virtualWorkingDirectory:e}),this}catch(e){throw eo(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,_e(We,{environmentVariables:t}),this}catch(e){throw eo(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||Ve(!1,"must be dictionary object"),_e(We,{environmentVariables:e}),this}catch(e){throw eo(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&Ve(!1,"must be boolean"),_e(We,{diagnosticTracing:e}),this}catch(e){throw eo(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||Ve(!1,"must be number"),_e(We,{debugLevel:e}),this}catch(e){throw eo(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||Ve(!1,"must be array of strings"),_e(We,{applicationArguments:e}),this}catch(e){throw eo(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||Ve(!1,"must be array of strings"),We.runtimeOptions?We.runtimeOptions.push(...e):We.runtimeOptions=e,this}catch(e){throw eo(1,e),e}}withMainAssembly(e){try{return _e(We,{mainAssemblyName:e}),this}catch(e){throw eo(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw eo(1,e),e}}withApplicationEnvironment(e){try{return _e(We,{applicationEnvironment:e}),this}catch(e){throw eo(1,e),e}}withApplicationCulture(e){try{return _e(We,{applicationCulture:e}),this}catch(e){throw eo(1,e),e}}withResourceLoader(e){try{return Ue.loadBootResource=e,this}catch(e){throw eo(1,e),e}}async download(){try{await async function(){uo(Fe),await Re(Fe),ie(),D(),ne(),await Ue.allDownloadsFinished.promise}()}catch(e){throw eo(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await mo(Fe),Be.api}()),this.instance}catch(e){throw eo(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return Fe.config||Ve(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw eo(1,e),e}}async runMain(){try{return Fe.config||Ve(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw eo(1,e),e}}},ho=eo,bo=mo;Ce||"function"==typeof globalThis.URL||Ve(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&Ve(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||Ve(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Ce||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||Ve(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Ce||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||Ve(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Se&&"function"!=typeof process.exit&&Ve(!1,"This engine doesn't support process.exit. Please use a modern version."),(Ce||Se)&&Ve(!1,"This build of dotnet is multi-threaded, it doesn't support shell environments like V8 or NodeJS."),void 0===globalThis.SharedArrayBuffer&&Ve(!1,"SharedArrayBuffer is not enabled on this page. Please use a modern browser and set Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy http headers."),"function"!=typeof globalThis.EventTarget&&Ve(!1,"This browser/engine doesn't support EventTarget API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),po.withConfig(/*json-start*/{
  "mainAssemblyName": "IkvmWasm",
  "resources": {
    "hash": "sha256-00isjQOnX/XibGvFFBYbbYaIaetjF9d+kdWTKSmpyfs=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.rbq3h577ik.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.uqu9j4iyhz.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.s3alpgchwj.wasm",
        "hash": "sha256-aB9tIpTyZ2ZGmF0bxEOaPWCb8VKat2WLSL0qIoQm0a0=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.5lgyv9xn0b.dat",
        "hash": "sha256-eZuX0pntrUwNrAmFCMwpxJjFA3/Myi/rW2x9mEZ+Mbg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.xyuimhy3ww.dat",
        "hash": "sha256-SQcxb+bdx2UXUCU9tFdOWCr4Ctk64xghCnr0JGLWWKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.h0en30vv0c.dat",
        "hash": "sha256-T8YllylpxyWp9Aq4AiF+BMAxKXqYyzWB9RA5RqY19vs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.3i2bzmr4sg.wasm",
        "hash": "sha256-lVNRAwBIbsWGUyZRCxzGgj6wIdEwdPj3HqODj6f0Okk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.1qkfr3j0kb.wasm",
        "hash": "sha256-V9Li/r57CyHYDL0KdUMHVVrcdQhAJS4itXRU2w7cEsA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.meg9bcg4r6.wasm",
        "hash": "sha256-sqnCx/csAdmPPSSRPWuLcBuJjyBDffTN0AHh3D5EHfU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.7y7nhfzzju.wasm",
        "hash": "sha256-ATtvEmefCHTQQTnNf11dLETMU5wDSAuGDf9zBlZJdwk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.44zuzkqmpd.wasm",
        "hash": "sha256-vP8VxmzlHnD4IUJJTC5VjOp/XmiSY7ery0txVkV1ejY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.jp6swv5m1t.wasm",
        "hash": "sha256-99wrXzEKlggoRUo+dZ4vZ3CRBwmL1j53z4T4I48vH7I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.uwvfgpygdd.wasm",
        "hash": "sha256-snw7Hcs0Hrn+IUlT3X/YjxkbHKeqIdlgCW81X0lOI3w=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "virtualPath": "IKVM.ByteCode.wasm",
        "name": "IKVM.ByteCode.ibq7xmijtn.wasm",
        "hash": "sha256-/jn0xSVxiwxyZiy0/5l1RL89MT05j5UdbaJQfTGlqQc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "IKVM.CoreLib.wasm",
        "name": "IKVM.CoreLib.ojgvhleu51.wasm",
        "hash": "sha256-fBVvoVb+h5axixubmSHSsG1V07QoZlnhP2Y65hO6BRQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "IKVM.Java.wasm",
        "name": "IKVM.Java.g337xqmu90.wasm",
        "hash": "sha256-lKu4DIzgtReWdqGl/UCGacVwQnrJg4kw3jQlbGg+txg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "IKVM.Runtime.wasm",
        "name": "IKVM.Runtime.et2tn9c0n3.wasm",
        "hash": "sha256-flGGqFjxG6G/7BV786U/Dy/yltTIU+OjVc8rYjQ0HUs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "IkvmWasm.wasm",
        "name": "IkvmWasm.bmhj7eae8b.wasm",
        "hash": "sha256-8144nKLuy4tVyfDel6nYjvJxMF2mBX9ogGVh9OlmYL8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.ibptel1eqp.wasm",
        "hash": "sha256-bvcve/h0DIEYKZsYORH/adNc2ac7+mlX4whihmXGNXo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "name": "Microsoft.Extensions.Caching.Abstractions.ijchx64gm1.wasm",
        "hash": "sha256-Qs270JlQIQvta6/egzQQwWf+IttHhGz8UY/xMJKSPho=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.anmuupicqv.wasm",
        "hash": "sha256-JtAQa1ZPgukriLYi4wXA2jcR+I3mYuhBzbCRnYkzYN0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.t1gafd3b0w.wasm",
        "hash": "sha256-wSJMlcJmfL1OqXhjMrHmv5DVDq5MkPJr0RtV7hZN3D0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.wcf5h1y6vj.wasm",
        "hash": "sha256-AC5Ne7u7MivS+XCRtjzI8ehVwV6sglgtONwF/dXyTvI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.1w52wwzsjf.wasm",
        "hash": "sha256-r6V4d7pL8/rjL/vLiGEAa8/iIu2uPms2sjwXIPrn/9A=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.ym59igufnp.wasm",
        "hash": "sha256-yrYiUvLHu3xO43CnrgjoGSvYHFqh0GSZ/E6gvjMHHIE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.0jzpufblut.wasm",
        "hash": "sha256-5BXKcrhkak2d3CbzGGShH0ecQ2pXXcn/4Mzt8zDRyxU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.pv77hjrrsk.wasm",
        "hash": "sha256-pXDmXTqyNqUO+AhewtzcYAUPPeRYe4aHyEdUwPBkiyQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.h1qetaxidt.wasm",
        "hash": "sha256-VbCue5gSPYxp/S/3vlW8he1ONwIUeTM8s8Ty9ODVkAs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.cpauv5t7fm.wasm",
        "hash": "sha256-UCvrYvFFDm2u1i0YQtjZ7WjCOoXVydRlkJbdF+nRb5g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.VisualBasic.wasm",
        "name": "Microsoft.VisualBasic.gh155b5pu2.wasm",
        "hash": "sha256-PKgxuKxwI1jCeoQaqRkLViVInsej460vjMIUAiXHllc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.taxbrs2pes.wasm",
        "hash": "sha256-qzcZbhzbOUr01ENMPGzAIqEWpO02Q/WTm9B1ancYv5M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.u7u71a4xk3.wasm",
        "hash": "sha256-RuLTn3Gp1VbOk8Bz87z3CT7lg861PJgeSQo94lGSuWw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.AppContext.wasm",
        "name": "System.AppContext.jcyl99zmdo.wasm",
        "hash": "sha256-I77ruM7MSqA/2OcTdRGcLDcO62MutiCxvPjHdDKiP0w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Buffers.wasm",
        "name": "System.Buffers.tpbzmpxtm9.wasm",
        "hash": "sha256-768wuZLUd37D3vSY4y2OdJV0bGT0h89MIZrnppqMlI8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.7etzy70333.wasm",
        "hash": "sha256-ceJKDBCZxUb2rAypp3OFq+G4WFfnvaxMEdWsDH7Rgbc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.vw80osjyd0.wasm",
        "hash": "sha256-H+XgEnVLF4xfsJplIxCW1cL0J1p0vXwUcaPL2mWt9XE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.pn8uhyd3hg.wasm",
        "hash": "sha256-VZAC6r23bVcq9C67O6WkVGhamcSjYXXrKSjI/Dx8atQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.5t1wfckx8t.wasm",
        "hash": "sha256-KXA2xZcRAs92T7jJU/tLmv/fLBJoEKvYGNlWjE2Rzlg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.8acc0jjzc8.wasm",
        "hash": "sha256-MOXfleawig1T64RNHsrCCnCeu8xursZKUJyPosMWKCI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.DataAnnotations.wasm",
        "name": "System.ComponentModel.DataAnnotations.pcacgvfthp.wasm",
        "hash": "sha256-advgE6iC7l4ZgU+OIPCxdlIdXx1KVp+1cjN5gIrlplw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.lh33lwqs0b.wasm",
        "hash": "sha256-l3ZstrEJgaWHnxBKkTfXsZpU14Eq3ysnigEVaNaBIu8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.4zd9i54228.wasm",
        "hash": "sha256-AAsMqhRQLkHx809Zj+gnXW3JGO3f7zh9phgMt3ZPGik=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.hu25orlbjt.wasm",
        "hash": "sha256-V+6VH3obcIDUq785MV107OQ5Ybf0NFYjD/Eum4YxqBI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Configuration.wasm",
        "name": "System.Configuration.bekbfc1jq2.wasm",
        "hash": "sha256-/dTn7AN3B+DWuTf9UKj2JcMJ/QoVrxF67oyBTKCB4a0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.w1wsfo1wes.wasm",
        "hash": "sha256-vI/W0L5C3xiK4ONRDLH/0oTD/fovxlyfdyOSGBDsUw8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.ilmz5qvnsq.wasm",
        "hash": "sha256-2iUDKA9lV+uK4s116fY5xaNiwB8AEg89hAwQwZQ+3zE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.aca3kbxmub.wasm",
        "hash": "sha256-5nhTxo75MFz1V+jNSFXtDk4jvEg40Kyikqoztw2zQFs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.DataSetExtensions.wasm",
        "name": "System.Data.DataSetExtensions.bp4r6ux9l0.wasm",
        "hash": "sha256-cWHN240EY0LtaG83FBGyIr9zhwCOMuUxF1Trd6Z1/Eo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.wasm",
        "name": "System.Data.rd1ti46ynw.wasm",
        "hash": "sha256-wZGdLzpPvzWeUV/nIt814Gy0QSrv3Eaf5VzRawqvsD4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Contracts.wasm",
        "name": "System.Diagnostics.Contracts.6y3o3jg49x.wasm",
        "hash": "sha256-/jjPcuZ8iukDzFFQU3fxI2ETr7O7KxZ/D1bqB56cC4c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.6fvj33kuho.wasm",
        "hash": "sha256-0rSk3X92PTVOmAIdmoIfLdK5EshkDdIXe/3L5fzRIgQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.fw1g5mpbfb.wasm",
        "hash": "sha256-n/rFjJbGD6gNwTn5zICoei4hn3RrziLlPGQQMifwbMw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.6o7l28h47i.wasm",
        "hash": "sha256-FowfmkHCueJa1OBgGJhOK9cQ+cULn6ZQcn+0rwnnV+E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.lpdcbw92b2.wasm",
        "hash": "sha256-l7TxidOldHn+0yG5Dpgo2cFco2MHF4Wl68yeLevLAyY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.1dj3f5a76c.wasm",
        "hash": "sha256-O3hXToUFhNWOgfVb+eiWY6iiknJJCnbN0usPnDIK6Fo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.pc0manbazv.wasm",
        "hash": "sha256-tx5IPfpUDRSUheac+rrd71qfzla3s28pOPoSN0nApsQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.dco11jt7qm.wasm",
        "hash": "sha256-fY4/BEiG6DsuJBF4ESsYFrzE7CyQs4tzJay/Nl0vHDM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.lckysd8akw.wasm",
        "hash": "sha256-e3QEOsW1GHy5w0S+udwmBs/ivNWRH5IsJ0MSEL5E9KA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.7kzxf2dyjd.wasm",
        "hash": "sha256-RzmNYVyxov0ox9l6PI2BB+V+tDu598Nf51vo1nwjcxU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.6cny4xgln9.wasm",
        "hash": "sha256-Wm261OMBNfbLtxaEj/V6wm/s3pn8RDPqmYVdzOZQTFA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.lq2ttfkfs4.wasm",
        "hash": "sha256-HYw6goDSQWlHRwdvbCo0iiKqBccmIjibWZ+QKDL+g5Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Dynamic.Runtime.wasm",
        "name": "System.Dynamic.Runtime.b594br83bd.wasm",
        "hash": "sha256-sYHxH1X2sk+rDtTgrhgrWEcvG8SQIJpycoPOFtnpDYM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.cfl5unj1fb.wasm",
        "hash": "sha256-uAVRIQ3pCds8e8k8ptAD5Nuv9iOmsaVh86vl0gPJ5d8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.ptrowu8jko.wasm",
        "hash": "sha256-3TpAAoAkcL5yPjHtbV+mRQFG69IzBsY6G1SETiMxL0M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Globalization.wasm",
        "name": "System.Globalization.69t4zvthhh.wasm",
        "hash": "sha256-5qN1eean4aPoTP2k7xGJWx9VSoa/DZig4TldFKYHf+Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Globalization.Calendars.wasm",
        "name": "System.Globalization.Calendars.4plcqfrojt.wasm",
        "hash": "sha256-KGEpa+km8dqkju8KCnWVxcY9jWfPrfNayCsFyoaN+a0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Globalization.Extensions.wasm",
        "name": "System.Globalization.Extensions.vymkezqgbf.wasm",
        "hash": "sha256-R4v8XxW7tIR2VghJFxmym84m7nFLh9Oi889RT+tYEdY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.iwl38py31i.wasm",
        "hash": "sha256-on09oTV33z4qhNb9j7xSbOz5VtVLdS4rarZ3ygV3fqk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.FileSystem.wasm",
        "name": "System.IO.Compression.FileSystem.7brhfr0fu7.wasm",
        "hash": "sha256-feDTChqrsijRK54NBY+6N+0XYGCOES+E+paSq+0amBU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.514ct7myv5.wasm",
        "hash": "sha256-aTiN1ORqxg5kD7B5hKo25CVMD60WFpKETEaWwsmtiyE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.woa0op8d0t.wasm",
        "hash": "sha256-4O04QtyNOLCS/aLU6w/pTT+iotzXToP/B8zsMH4KkzU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.xwalf90sk1.wasm",
        "hash": "sha256-gV323SJlJSUFjrQF76eNK45juq1LO6gaYmjOZ7ffAlc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.5ssuynz98p.wasm",
        "hash": "sha256-NXtdxpF1vwUlvFt9PwOhIKKoQbLED5Hv3XTR5uQ7qx4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.Primitives.wasm",
        "name": "System.IO.FileSystem.Primitives.lgbsve85bq.wasm",
        "hash": "sha256-BWB2c63lMjMMog+3dEMkEe3qAhAsCDT4PYOeDfMfpio=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.6etdomz2jf.wasm",
        "hash": "sha256-8kmaCiGZpcGFWNStu4QH1tNFXPDBGAcnkgiSrY31EMY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.lf4iup87ox.wasm",
        "hash": "sha256-8Qhg7wEIYVkTUUt4SW4KMAGF7qj6jN+JK8KKc2nXRJ4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Hashing.wasm",
        "name": "System.IO.Hashing.2c21hl2qx4.wasm",
        "hash": "sha256-7njqNRE0deSDt1xkocJL+l6S0uczp5ipHqT2Q3GsMzg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.i68vlc7f9q.wasm",
        "hash": "sha256-1q/vD0Tz/iSSHsh+3yA165fQvme2U18rZQ6fG7/ZgCc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.ac68dvcvfh.wasm",
        "hash": "sha256-GlsO/r6gG3Mz8drXyzrGHkiqi1PxNoYtsLaoWQzIhjI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.qoako66ckd.wasm",
        "hash": "sha256-5jz9ArS3vsWQdFg8lSiaJ6bXdlliZCzBA1yrS7/Hbtc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.x87m8kzasu.wasm",
        "hash": "sha256-z6kczbRg27egdOpeX0Z/zkoMrRHjvAPpccQxo1hlyrk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.ullyfowqhf.wasm",
        "hash": "sha256-Hg8Gp2hACam7HtZKSx/Ks9uiYWGZPvFqHzcas773VSc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.UnmanagedMemoryStream.wasm",
        "name": "System.IO.UnmanagedMemoryStream.d3xvvlq2yy.wasm",
        "hash": "sha256-Scy+sKeO2k8DgpXIp96czyFW2tPfck2mSYiYkJ+UcZk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.bu19bkkux4.wasm",
        "hash": "sha256-k+wuCPXh2IQcjGTmlF7prcVvAds8rU3A5tNuGYL0gM0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.0zj6ts0jl8.wasm",
        "hash": "sha256-nJfJjOqHZBYczP7IobS8NtG0X9WJakyqHxdrH9QctVo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.8ukhh2q9ym.wasm",
        "hash": "sha256-wFzXxfmAdOVg2t+rkOpH66941NHa1rqjQmHIjnMT3cI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.ktt4y5uw2k.wasm",
        "hash": "sha256-+OVd4Zn/qz0xH0MIm4AGzBRR8IJuAY9sUp/Y6JvDHFI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.6ss0dscf6j.wasm",
        "hash": "sha256-ti6EeOm1aep1JJOjsAWfJ30NOboP9dUi7y1wBjWsnyg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.fvdb3whhuj.wasm",
        "hash": "sha256-+80lYBwhvONL+ZgzXgNNO/PwwKfWOUPCSqeH2/ZVBhQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.7hvlgccboz.wasm",
        "hash": "sha256-ZS2xVqgarS7k5i0bF1n9ePrASY8WLK+b7ZoIxOwLkXM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.2e72579cho.wasm",
        "hash": "sha256-6sKPgwsc1YBjUp+3FsTIddQBkBNgsRuUZE/qynXp72o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.z0g48qkgjx.wasm",
        "hash": "sha256-IxodY91lqYhoWQG7hIVcxubMxojX+Ih/toEWn6ZllwU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.bxe1rexgi5.wasm",
        "hash": "sha256-MfuqkW22LtTpZkPvN3HmxjkGIK90iv5OJ4Y5qoOrgaY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.ow4yzibx38.wasm",
        "hash": "sha256-WMhndalOWFsFczkP1XyGIMjRefdw4m7EatVV/KhB2HQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.5e1dnm0zua.wasm",
        "hash": "sha256-s2gWrsNsSbbkvDF9OkaUUfclnRKH4uaOex2nywYgalA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.hfl14hnbyc.wasm",
        "hash": "sha256-vbrlfALkP+t7y5dzf+eRDBu2o8NOqUrssIXm8tEdjR0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.224j1ds6k8.wasm",
        "hash": "sha256-StAwUJuof9YC1+P45yvAcwkWW4fm5id+Vs9kB2w2588=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.ssvaqzl7af.wasm",
        "hash": "sha256-fJUMk9PD2IIR4YcF1r6yB0L0MRz4TQiVVcYZNPvdJNA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.uzzk0dlv3u.wasm",
        "hash": "sha256-xqjlMwq826m8DZeClovFW0fmxrysHAIt5oJCutyyeRE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.kqop6kzyld.wasm",
        "hash": "sha256-hHByxe8MlgzJLiYA/3B1ecGT1zB+BvmlAycRuRRZINQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.mmwqzwpvpx.wasm",
        "hash": "sha256-rvpn/xGirT4jvMhj+nnLKf+PtCdoNKsZJcLCWh1w6Jc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.94iqbubiri.wasm",
        "hash": "sha256-x856cBS4Xwj8ggtXQ4dTY6LSQIQOkummV1jfG/XkoXo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.ServicePoint.wasm",
        "name": "System.Net.ServicePoint.vdbnnk4ywg.wasm",
        "hash": "sha256-nV+8VJ20VruQX4XjuscspOpEQlHYvWpLxnGgMoAKzFU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.co6e1ba5zv.wasm",
        "hash": "sha256-TKaletxAttMYIzeZBsZ0cQ/uAU9HD44tiLwDDcO4y2w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.4gjbfeyw2w.wasm",
        "hash": "sha256-zEHY724tY3+qhF4ISIDXaSD+NP3WqLA/j34EHvV0wcM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.rjfsu5001o.wasm",
        "hash": "sha256-t0/7I+bEiKIYhl8EX0CQ9mLhWKGOIxf0o+bBWa0ZZRg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.l424umqx08.wasm",
        "hash": "sha256-xbl7i+cCCLVlmFhQ/sPyE3JAhfrVZAbmnQjzE4uvveU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.0kayz5e502.wasm",
        "hash": "sha256-8MCAT8iozJJczc03TJTGGN0ZHDzoxuv4/ZE5RiPa7UA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.ty3kvyt9n8.wasm",
        "hash": "sha256-FahuTp7zzzMxwP6C99pHegk7wAeYUur7FB/5v465950=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.xrxyb9xgl9.wasm",
        "hash": "sha256-g2EPG+PKx0mJPStGBLX0TDAHr58+RLhp/KJilJs0pKw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.w9sfcgsyp4.wasm",
        "hash": "sha256-5EhsBdI75gp85qrpVWS3GuKYY/i0LNUagAR0CWEGCR4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.wasm",
        "name": "System.Numerics.pub3891vx5.wasm",
        "hash": "sha256-wfqMVXNHsdtTHnhsS2n2A7vLbtS0CiqQI0xb23bBX+Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.cfae6lq4z3.wasm",
        "hash": "sha256-SAaDqE+vF408PfXv/E8rjHhAA3IMTSPKUOgyARiz+JY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.ocham02mvj.wasm",
        "hash": "sha256-WOyNo8iBJ/p3i3vCYTQsd/DX0cZAaSXLwvocqqtCZUQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.0c824cndx1.wasm",
        "hash": "sha256-sHqQnw9hXKAWGcBshsbQ1naV6ti8NfIcoX5wJSfX2eU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.7eixbiss3m.wasm",
        "hash": "sha256-Xw4heGyIGOEdtGgnmjq+so0b00iWVoiqM6+eh5jscCA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.np42ilws1k.wasm",
        "hash": "sha256-pbVP6F9Hq+aDQJK8b5+Y/7HQM2keE04LHlPgvFO0QTA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.q368kdop2i.wasm",
        "hash": "sha256-GofX6akqMQ28DPSVuvZ9XuP2RVpDQYhBJYGlSOvhMF8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.4hosxok0yy.wasm",
        "hash": "sha256-6Ms4M06zDUwN4pwzbAJJK2DD9PEXctO1vHZowO8Pjao=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.4jszj9qcqw.wasm",
        "hash": "sha256-0C0jIuJ63zW5EfJqMq8Kn9WSEAzSSibz3Ghso6VN2LI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.t2xr8f8cjg.wasm",
        "hash": "sha256-NQSniNuNDaJe/hCSwZskQXtw/r/uY/WbLEqD2QAd/FA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.637m5gu438.wasm",
        "hash": "sha256-YhIqSgd4YX15O2Y/BY5STdXyVt9smmaqd7INbQy5pBg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.d7idiuulzv.wasm",
        "hash": "sha256-aUeUJ0/SVvB5uBeNVWG6t6iu6vRLY5aJ8jyKZmRst7c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.zlvb26k7j8.wasm",
        "hash": "sha256-x45/KZR2VU9ZVYVJrC4YXgcuhO9FT+8mNjZmTBkq8Ls=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.j3jix3iypt.wasm",
        "hash": "sha256-0YHER9sJVwHwIbLKCtC53f7K2BBM9pKU1LbBrPMnGVQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.vth2ikq1ot.wasm",
        "hash": "sha256-PTcaiA86jiPqPDRcbJUumv/ivB5t5ZZIx0U+bPDPbhk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.Reader.wasm",
        "name": "System.Resources.Reader.nwwnv3im85.wasm",
        "hash": "sha256-VxEgKoEgUrAILJE6AC7+8OkSa+ickaFsMojc1ti8XIA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.fhq1iwyhft.wasm",
        "hash": "sha256-rZEHldTR977ljLoXANFLMSmil12A7hRWsEUIVbxFN4I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.tpsykywr4v.wasm",
        "hash": "sha256-Hx46ea4o7Way3XyBwRJggWYZPJa+bAxxWZMIgfUUrtQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.20dqfqr10a.wasm",
        "hash": "sha256-rjT7zDjqzSGq8BAoKy3/Ubwm5/gu0zzywXkQJw5aX8U=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.gm29fo7wjx.wasm",
        "hash": "sha256-eEtRgjcV+WORgiA5UAOs9F+7rkHLjEekHfbcA6mCZLI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.VisualC.wasm",
        "name": "System.Runtime.CompilerServices.VisualC.fnsmnzxv48.wasm",
        "hash": "sha256-dRLvjkKLL2G07P4Qh+U1foUNxlwBageTVnfJcTWsxas=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.7yqj1cslmr.wasm",
        "hash": "sha256-0Z9FBm6t+dXkjJs9ZDeGafm0iDgv7TxETUVvUYGzhNI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Handles.wasm",
        "name": "System.Runtime.Handles.ok3qt9am9b.wasm",
        "hash": "sha256-mLVOErrDWPMdG5htoYDKYML2sFdrf+4bdz1ONTaP538=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.2p2h3z5769.wasm",
        "hash": "sha256-5oZWMeTqLXE1KocW7sTFpdfczWzl63T/lVEu5meKwjE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.tfxaudrbvn.wasm",
        "hash": "sha256-N5YeKDCgIS7xEJiDsmp5/LwKmCrkSUGzB930nITTdRw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.uiiqawky02.wasm",
        "hash": "sha256-upXeplueeojf8sco/f8C5JYaRBKpldMXTizVxCnkpRk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.brkvpsei0u.wasm",
        "hash": "sha256-14NMNikuKeZrwMWjRejelgXzX1phAyuYR0o+Dv5XSyI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.mot8i3mqlv.wasm",
        "hash": "sha256-RmYC1uANYrZ3od1Mo/Vo0QQxZgj1xA2OttqtpagVkaY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.1aclbuxy0d.wasm",
        "hash": "sha256-aeTxLLu0DIUs3i+SecXsGWqK9j605PHo1IHDgISV2Io=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.576a79y1c5.wasm",
        "hash": "sha256-4ciID3+LS/lXywz5OK0U21hID93AREjdjnZE+fOLRR0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.55m28rtzkw.wasm",
        "hash": "sha256-Zz8G99im/uuh5Ufx2VH27cJCJVWpKnDCN35bSBMHBlQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.4lerrzmye1.wasm",
        "hash": "sha256-aDbydFDdGMy8zDG5c2hquofZkAFoP3atae2b87QRAZo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.wasm",
        "name": "System.Runtime.Serialization.v8j8znveff.wasm",
        "hash": "sha256-kb3eqqoKZBOL2soUwc/+5KTlR1l8KkKoPdqslrNMuzI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.wasm",
        "name": "System.Security.8qnf5ssfxs.wasm",
        "hash": "sha256-4LrBOxmcDRF9ldtTuD8Rl4cep7J62yNfCjn+/kQainw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.wh479kgxya.wasm",
        "hash": "sha256-fDRe38fuXULj1Q6Z32EtbG1k6MBMAOuf5krSJp5c+DI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.l2lep8mhfv.wasm",
        "hash": "sha256-0yTHyaA3tx7wZFo0Qh3zG+BYvXHnDAgLoZk95pDTCeY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.g4b3dfmcx3.wasm",
        "hash": "sha256-8Hut4kil23yAmPP7TyebL7diWjFIh+VwxSCxQm0l2uE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Cng.wasm",
        "name": "System.Security.Cryptography.Cng.8a3ljb8o8j.wasm",
        "hash": "sha256-4IJdJF/yR80Z/l2RukBjjhcLGDGQQ+ydeyRFp5++Q/0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.h3k6uzwzcj.wasm",
        "hash": "sha256-PbUmTHRJ1KEIvDet8DA+5pgfCJ/lEdEEWoH/EyG2eDM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Encoding.wasm",
        "name": "System.Security.Cryptography.Encoding.oeyo2okdl1.wasm",
        "hash": "sha256-MOazfDr+6rUwyipQLYdxx/WMDIKUuOGWvWwr3E4J920=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.OpenSsl.wasm",
        "name": "System.Security.Cryptography.OpenSsl.itr7zybxqc.wasm",
        "hash": "sha256-ary5Y9tpGxjgJ0FRFtaKVrvTwvEO7YXw1zd4V0Xk37A=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.phn6wpnnu7.wasm",
        "hash": "sha256-bRDPv6YIsDYT0aeTmAKlwiqlKXDU82w2T283gdTD1F8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.X509Certificates.wasm",
        "name": "System.Security.Cryptography.X509Certificates.za9coby35q.wasm",
        "hash": "sha256-5UFDnTZbfw3nepmNO1FZsHFDKhtvTz4VWOppY1H6NM0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.ntt4096crx.wasm",
        "hash": "sha256-BWwoOqvEExfV68HwVhpnitEMdJ+YF4MifnBnwPzcXhs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.udqw5bvyq1.wasm",
        "hash": "sha256-ku5RZ+ujDlp56WOMsn7OSY98e2UxpOIzhDpOXksQxwQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.kjdmjwnayo.wasm",
        "hash": "sha256-EFH2pYDpJuJRiSe66ZByRBZYy+9jwj0YwnjlnxyquMM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.SecureString.wasm",
        "name": "System.Security.SecureString.n3fgtaccu7.wasm",
        "hash": "sha256-jepoQku6lcjyG2zJtuS1pdVIl30BLUL+XXojKSGjQy0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ServiceModel.Web.wasm",
        "name": "System.ServiceModel.Web.s135utrg2s.wasm",
        "hash": "sha256-UD9qh67KvIrPiD8swXNyMg3CeRbzTCZmsZ8wJmM7B2I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ServiceProcess.wasm",
        "name": "System.ServiceProcess.bap10j0yor.wasm",
        "hash": "sha256-vR0MmOHPOvOT90tUTlHEVU5a73Hdq7oyvalvbpUuwzc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.27cwfz0nxz.wasm",
        "hash": "sha256-vqAA857iD7Vojg/HhkAv9Ozf1F74snfuwmz9W/i8YBc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.3qonpqxqnz.wasm",
        "hash": "sha256-FTJDZSn2U62PSksRGwv4QaaYOgG1VpHcXrSl1t3RuJ8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.no5ior1t5m.wasm",
        "hash": "sha256-uV5DGVIq/06Yv7Dzntfeb0gqkCGgwS0G8ReqqIGnAfo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.m8lh90ncaq.wasm",
        "hash": "sha256-OmHl9XMAmTn2B0RVh4VUrkWR4+/+HxlavDNOYTv/Orw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.jeo6qbiv9q.wasm",
        "hash": "sha256-Cwc+lHpxNQN/NvmJEMi/UzhkqKZqO25QpVIo3AD5vuc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.17ncdexfzc.wasm",
        "hash": "sha256-bfU0zgQc4Hl3I8ySX/8jJp2popsOb2fK2xHkK9JVcKw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.q8r0p4rf2a.wasm",
        "hash": "sha256-6kJi5ZNxdVEPVjBK2Y1Y9uPgV908LDD6QaeU/YK17HM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.53mruhp1a2.wasm",
        "hash": "sha256-b8XN+F5L7/e8JCiVm1HJP0E29KuG+RdgZa0vYDM0IIE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.pr0j4aakz2.wasm",
        "hash": "sha256-W+kSC2XdgqHwVSQXfC5Kw4ndLjxqK2VuULfPu5UgFSU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Extensions.wasm",
        "name": "System.Threading.Tasks.Extensions.hs1aq9jbta.wasm",
        "hash": "sha256-kTUx2MzNBUZv8SvnuC78+r5AlsgF4deMi6FMuwJZWv0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.3woa9ym7hs.wasm",
        "hash": "sha256-fdLXCzcN2r6M7H9i3IEDvj6wOilAGzjXPA7aq5eE6sw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.wasm",
        "name": "System.Threading.Tasks.hhfl0xhm19.wasm",
        "hash": "sha256-WwpDD1XaSCaxWauldDmBOw9K4kcpR73YQS/7Q1aYD6g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.yn8642irx7.wasm",
        "hash": "sha256-ouJC4trG932S594dtGGJDpJbHN64jjZT73p7Y9/4jQc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Timer.wasm",
        "name": "System.Threading.Timer.2isznpp9jm.wasm",
        "hash": "sha256-CsY0Gqipk5BLlMKgY5N2n9PO7LtqmfavElJIhKxvfkk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.3uhp3iyc12.wasm",
        "hash": "sha256-i7Fi+iZNXVtO6v+DTPTQ6aKHyAG/MpJzUIebGQe7aM0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.gt7pocrc4r.wasm",
        "hash": "sha256-1Gu6nvqi1Lkd4SBCixLoYAaFghbUtammzwJuO0Li9gk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ValueTuple.wasm",
        "name": "System.ValueTuple.ebqvjpup2e.wasm",
        "hash": "sha256-+q1JEctKUeUzliG7u/KPmGnZ3hkgfC16E5aw74Escu0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Web.wasm",
        "name": "System.Web.3mr29l75zb.wasm",
        "hash": "sha256-tToYnHWWiRndOO/xTPPKH648q2OGCvRdAM6cPA0lZsk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.74mt660gyl.wasm",
        "hash": "sha256-yUx3QYUHBEmQpvTvEsr/1vMi6SXL9KhLlYWJoDLUGHg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Windows.wasm",
        "name": "System.Windows.2aph2428b0.wasm",
        "hash": "sha256-OoyFH3toIz4YnwzyYW9RmXSh6yJY5PNYsqV2sxO5ou4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.wasm",
        "name": "System.Xml.5n6yxsqnqn.wasm",
        "hash": "sha256-35i6f37fKG/yAN4psWYdv1B3uvy5feTniO9WjvNWlbc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.tse1067e1v.wasm",
        "hash": "sha256-0zaxZKOqqB2yQpa6RDpkZQ57mJvuOLNHBDQfJwAG7II=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.huzuxnj99h.wasm",
        "hash": "sha256-+f0DbWgu6OsxdDIdMdoLUIpO4SttBlKDIXiNdCNyl+M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.Serialization.wasm",
        "name": "System.Xml.Serialization.yeufr3dxx0.wasm",
        "hash": "sha256-uj6qgWIVdr86aMmj23x99cl4FdAHst/nhIilLLEtkFw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.hsa55hhgst.wasm",
        "hash": "sha256-4d4sQALPcu9wHVKIFZ/jPuNHrGUmRB1B7j/h4XTtwhU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.10pvzo7n04.wasm",
        "hash": "sha256-USNoL//SlJhS1i4+Qw3wdzymdAGUz6XjGDg3vZ7kkIw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.i56ie7xzib.wasm",
        "hash": "sha256-WvZfY6PzPDq9XwBQpZBe7sLfvfvhT8ij7gfBTaJSv4w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XmlDocument.wasm",
        "name": "System.Xml.XmlDocument.e4fill4gaz.wasm",
        "hash": "sha256-8vkSgAF8oIXqRwgm6bXI8QhBBW4WG+knu2Fk8XhAA0c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.llrww0lw8u.wasm",
        "hash": "sha256-RzygTMEZi8mcEhnz+pStXn490MaBD8WacJi1aR7ukXw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.wasm",
        "name": "System.ydjv39leb2.wasm",
        "hash": "sha256-5uq5CLocdt08aUqEDOL89YhL6aYHvKrJNJ6FXuI0fPo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.gucylfac7y.wasm",
        "hash": "sha256-iOby8fOjhagR/3gwZ0TxbxyeyX9FPk1nOCVKMGg4Ftg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_asm-9.9.wasm",
        "name": "ikvmc_asm-9.9.gif5zmlfgz.wasm",
        "hash": "sha256-yAg9ywGL9b9mzZUm2XrGIlZQQnBsmbVrCf1NL0IJNvE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_fastutil-8.2.1.wasm",
        "name": "ikvmc_fastutil-8.2.1.hurdg2k2iw.wasm",
        "hash": "sha256-xxnLtJ+F5jWM7mznv0BunGANAtmYevtHEgqfv/0PbTI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_gson-2.8.0.wasm",
        "name": "ikvmc_gson-2.8.0.arjuafzlnt.wasm",
        "hash": "sha256-eurk1mrADgTsYumaLPg8MBXNeW7YNeCNF4Us9lF8PzQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_guava-21.0.wasm",
        "name": "ikvmc_guava-21.0.fsdnqsnz8i.wasm",
        "hash": "sha256-jx/SeDkMYJF3n9x9CNkpwsl3VpjE2h3eIlpw4WYrQsI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_log4j-2.17.1.wasm",
        "name": "ikvmc_log4j-2.17.1.rzlcw26iba.wasm",
        "hash": "sha256-qb2f/OCK0iqRm0vukmdqx5ACE9Hl4q0sKGQhLgOiAWs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_lwjgl3.wasm",
        "name": "ikvmc_lwjgl3.n7n0vzx30g.wasm",
        "hash": "sha256-gzCLFWa6b1VM1r9AFSN6pWXezNr/orPCYJ9oJTSKNj4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ikvmc_netty-4.1.25.wasm",
        "name": "ikvmc_netty-4.1.25.jfetxkiui4.wasm",
        "hash": "sha256-Tx/kpTLn55Bd1PZ1WJ455duI9t5cNmCMYTpLFNnvWZc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.d2w8s417zk.wasm",
        "hash": "sha256-VVB0zpUQ8msaDfR2OPFmgqKUnEztZfia7vuybZlSbdM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.wkzarj9sqt.wasm",
        "hash": "sha256-YHYVCstfsiObg9EYCisMk8WR8NhXTSCWZzCNOUrlBfw=",
        "cache": "force-cache"
      }
    ]
  },
  "debugLevel": 0,
  "globalizationMode": "sharded",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": true,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false
      }
    }
  }
}/*json-end*/);export{bo as default,po as dotnet,ho as exit};
