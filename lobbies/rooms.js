(()=>{var rI=Object.defineProperty;var sI=(r,e,t)=>e in r?rI(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var M=(r,e,t)=>sI(r,typeof e!="symbol"?e+"":e,t);var Fe={projectId:"magic-servers-1ca0c",apiKey:"AIzaSyC_Pf_pwVsBKhX0hxJimSqOj_HYCM-fi0w",appId:"1:1049266140212:web:dde51f78995df28e8a4661",authDomain:"magic-servers-1ca0c.firebaseapp.com"};var ih="[Duel] ",oh="[Last Stand] ",Vm="[Conqueror] ";var ao=["Recruit","Standard","Veteran","Imperial","Conqueror"],Nn=r=>r.name.startsWith(oh),Jr=r=>r.name.startsWith(ih),Bc=r=>r.replace(/^(?:\[(?:Duel|Last Stand|Conqueror)\] +)+/,""),Mm=(r,e,t=!1)=>(t?oh:r?ih:"")+(e===4?Vm:""),ah=(r,e,t=!1)=>40-Mm(r,e,t).length,oI=(r,e,t,n=!1)=>Mm(e,t,n)+(Bc(r)||"The Institute").slice(0,ah(e,t,n));function Um(r,e,t,n=!1){if(!Number.isInteger(t)||t<0||t>=ao.length)throw Error("Choose a difficulty.");return{name:oI(r,e,t,n),difficulty:t===4?3:t}}function co(r){let e=Nn(r)?r.name.slice(oh.length):Jr(r)?r.name.slice(ih.length):r.name;return r.difficulty===3&&e.startsWith(Vm)?4:r.difficulty}function ch(r,e,t=!1){if(t)return"Share 15 defenders against endless waves of Champion troops.";let n=r?35:15;return(e==="coop"?"Share "+n+" troops.":"Each player commands "+n+" troops.")+(r?e==="coop"?" The AI commands 40.":"":" Each AI House commands 20.")+" All enemy troops have Champion skill."}var uh=r=>Nn(r)?"Last Stand":Jr(r)?"1v1 Duel":"Campaign";/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gm=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jm=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},aI=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],o=r[t++],c=r[t++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let i=r[t++],o=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Km={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],o=s+1<r.length,c=o?r[s+1]:0,u=s+2<r.length,l=u?r[s+2]:0,B=i>>2,d=(i&3)<<4|c>>4,m=(c&15)<<2|l>>6,_=l&63;u||(_=64,o||(m=64)),n.push(t[B],t[d],t[m],t[_])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(jm(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):aI(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],c=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||c==null||l==null||d==null)throw new Bh;let m=i<<2|c>>4;if(n.push(m),l!==64){let _=c<<4&240|l>>2;if(n.push(_),d!==64){let g=l<<6&192|d;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},Bh=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},cI=function(r){let e=jm(r);return Km.encodeByteArray(e,!0)},uo=function(r){return cI(r).replace(/\./g,"")},fc=function(r){try{return Km.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jm(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uI=()=>Jm().__FIREBASE_DEFAULTS__,lI=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},hI=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,BI=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Hm=new Set;function lh(r){Hm.has(r)||(Hm.add(r),console.warn(`[@firebase/util] ${r}`))}function fI(r){if(typeof r!="string")return!1;let e=BI.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function dI(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(lh("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!hI.test(t))lh(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];fI(s)||(lh(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var pI=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&fc(r[1]);return e?dI(JSON.parse(e)):void 0},dc=()=>{try{return Gm()||uI()||lI()||pI()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},zm=r=>dc()?.emulatorHosts?.[r],Wm=r=>{let e=zm(r);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},dh=()=>dc()?.config,Qm=r=>dc()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $m(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[uo(JSON.stringify(t)),uo(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ym(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(gt())}function gI(){let r=dc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Xm(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Zm(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function eC(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function tC(){let r=gt();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function nC(){return!gI()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ph(){try{return typeof indexedDB=="object"}catch{return!1}}function rC(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mI="FirebaseError",St=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=mI,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,On.prototype.create)}},On=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?CI(i,n):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new St(s,c,n)}};function CI(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let o=r.substring(s+2,i),c=e[o];n+=r.substring(t,s)+(c!=null?String(c):`<${o}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],o=e[s];if(qm(i)&&qm(o)){if(!xn(i,o))return!1}else if(i!==o)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function qm(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pc(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Hs(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function qs(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sC(r,e){let t=new fh(r,e);return t.subscribe.bind(t)}var fh=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");EI(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=hh),s.error===void 0&&(s.error=hh),s.complete===void 0&&(s.complete=hh);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function EI(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function hh(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dS=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ge(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function js(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function gh(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kt=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mh=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Gs;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(yI(e))try{this.getOrInitializeService({instanceIdentifier:zr})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=zr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=zr){return this.instances.has(e)}getOptions(e=zr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);n===c&&o.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:_I(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=zr){return this.component?this.component.multipleInstances?e:zr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function _I(r){return r===zr?void 0:r}function yI(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new mh(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iC;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(iC||(iC={}));var oC;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(oC||(oC={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wI=[],fe;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(fe||(fe={}));var DI={debug:fe.DEBUG,verbose:fe.VERBOSE,info:fe.INFO,warn:fe.WARN,error:fe.ERROR,silent:fe.SILENT},II=fe.INFO,TI={[fe.DEBUG]:"log",[fe.VERBOSE]:"log",[fe.INFO]:"info",[fe.WARN]:"warn",[fe.ERROR]:"error"},bI=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=TI[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Br=class{constructor(e){this.name=e,this._logLevel=II,this._logHandler=bI,this._userLogHandler=null,wI.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in fe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?DI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,fe.DEBUG,...e),this._logHandler(this,fe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,fe.VERBOSE,...e),this._logHandler(this,fe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,fe.INFO,...e),this._logHandler(this,fe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,fe.WARN,...e),this._logHandler(this,fe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,fe.ERROR,...e),this._logHandler(this,fe.ERROR,...e)}};var AI=(r,e)=>e.some(t=>r instanceof t),aC,cC;function vI(){return aC||(aC=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function SI(){return cC||(cC=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var uC=new WeakMap,Eh=new WeakMap,lC=new WeakMap,Ch=new WeakMap,yh=new WeakMap;function RI(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",o)},i=()=>{t(gn(r.result)),s()},o=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&uC.set(t,r)}).catch(()=>{}),yh.set(e,r),e}function PI(r){if(Eh.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",o),r.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",o),r.addEventListener("abort",o)});Eh.set(r,e)}var _h={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Eh.get(r);if(e==="objectStoreNames")return r.objectStoreNames||lC.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return gn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function hC(r){_h=r(_h)}function NI(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(mc(this),e,...t);return lC.set(n,e.sort?e.sort():[e]),gn(n)}:SI().includes(r)?function(...e){return r.apply(mc(this),e),gn(uC.get(this))}:function(...e){return gn(r.apply(mc(this),e))}}function OI(r){return typeof r=="function"?NI(r):(r instanceof IDBTransaction&&PI(r),AI(r,vI())?new Proxy(r,_h):r)}function gn(r){if(r instanceof IDBRequest)return RI(r);if(Ch.has(r))return Ch.get(r);let e=OI(r);return e!==r&&(Ch.set(r,e),yh.set(e,r)),e}var mc=r=>yh.get(r);function fC(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let o=indexedDB.open(r,e),c=gn(o);return n&&o.addEventListener("upgradeneeded",u=>{n(gn(o.result),u.oldVersion,u.newVersion,gn(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var xI=["get","getKey","getAll","getAllKeys","count"],FI=["put","add","delete","clear"],wh=new Map;function BC(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(wh.get(e))return wh.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=FI.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||xI.includes(t)))return;let i=async function(o,...c){let u=this.transaction(o,s?"readwrite":"readonly"),l=u.store;return n&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return wh.set(e,i),i}hC(r=>({...r,get:(e,t,n)=>BC(e,t)||r.get(e,t,n),has:(e,t)=>!!BC(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ih=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(LI(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function LI(r){return r.getComponent()?.type==="VERSION"}var Th="@firebase/app",dC="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mn=new Br("@firebase/app"),kI="@firebase/app-compat",VI="@firebase/analytics-compat",MI="@firebase/analytics",UI="@firebase/app-check-compat",GI="@firebase/app-check",HI="@firebase/auth",qI="@firebase/auth-compat",jI="@firebase/crashlytics",KI="@firebase/database",JI="@firebase/data-connect",zI="@firebase/database-compat",WI="@firebase/functions",QI="@firebase/functions-compat",$I="@firebase/installations",YI="@firebase/installations-compat",XI="@firebase/messaging",ZI="@firebase/messaging-compat",eT="@firebase/performance",tT="@firebase/performance-compat",nT="@firebase/remote-config",rT="@firebase/remote-config-compat",sT="@firebase/storage",iT="@firebase/storage-compat",oT="@firebase/firestore",aT="@firebase/ai",cT="@firebase/firestore-compat",uT="firebase",lT="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bh="[DEFAULT]",hT={[Th]:"fire-core",[kI]:"fire-core-compat",[MI]:"fire-analytics",[VI]:"fire-analytics-compat",[GI]:"fire-app-check",[UI]:"fire-app-check-compat",[HI]:"fire-auth",[qI]:"fire-auth-compat",[jI]:"fire-cls",[KI]:"fire-rtdb",[JI]:"fire-data-connect",[zI]:"fire-rtdb-compat",[WI]:"fire-fn",[QI]:"fire-fn-compat",[$I]:"fire-iid",[YI]:"fire-iid-compat",[XI]:"fire-fcm",[ZI]:"fire-fcm-compat",[eT]:"fire-perf",[tT]:"fire-perf-compat",[nT]:"fire-rc",[rT]:"fire-rc-compat",[sT]:"fire-gcs",[iT]:"fire-gcs-compat",[oT]:"fire-fst",[cT]:"fire-fst-compat",[aT]:"fire-vertex","fire-js":"fire-js",[uT]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ec=new Map,BT=new Map,Ah=new Map;function pC(r,e){try{r.container.addComponent(e)}catch(t){mn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function fr(r){let e=r.name;if(Ah.has(e))return mn.debug(`There were multiple attempts to register component ${e}.`),!1;Ah.set(e,r);for(let t of Ec.values())pC(t,r);for(let t of BT.values())pC(t,r);return!0}function _c(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Jt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Fn=new On("app","Firebase",fT);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vh=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Kt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Fn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ks=lT;function Nh(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:bh,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Fn.create("bad-app-name",{appName:String(s)});if(t||(t=dh()),!t)throw Fn.create("no-options");let i=Ec.get(s);if(i)if(xn(t,i.options)){if(xn(n,i.config))return i;throw Fn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Fn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let o=new gc(s);for(let u of Ah.values())o.addComponent(u);let c=new vh(t,n,o);return Ec.set(s,c),c}function Oh(r=bh){let e=Ec.get(r);if(!e&&r===bh&&dh())return Nh();if(!e)throw Fn.create("no-app",{appName:r});return e}function on(r,e,t){let n=hT[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let o=[`Unable to register library "${n}" with version "${e}":`];s&&o.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),mn.warn(o.join(" "));return}fr(new Kt(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dT="firebase-heartbeat-database",pT=1,lo="firebase-heartbeat-store",Dh=null;function EC(){return Dh||(Dh=fC(dT,pT,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(lo)}catch(t){console.warn(t)}}}}).catch(r=>{throw Fn.create("idb-open",{originalErrorMessage:r.message})})),Dh}async function gT(r){try{let t=(await EC()).transaction(lo),n=await t.objectStore(lo).get(_C(r));return await t.done,n}catch(e){if(e instanceof St)mn.warn(e.message);else{let t=Fn.create("idb-get",{originalErrorMessage:e?.message});mn.warn(t.message)}}}async function gC(r,e){try{let n=(await EC()).transaction(lo,"readwrite");await n.objectStore(lo).put(e,_C(r)),await n.done}catch(t){if(t instanceof St)mn.warn(t.message);else{let n=Fn.create("idb-set",{originalErrorMessage:t?.message});mn.warn(n.message)}}}function _C(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mT=1024,CT=30,Sh=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Rh(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=mC();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>CT){let s=_T(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){mn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=mC(),{heartbeatsToSend:t,unsentEntries:n}=ET(this._heartbeatsCache.heartbeats),s=uo(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return mn.warn(e),""}}};function mC(){return new Date().toISOString().substring(0,10)}function ET(r,e=mT){let t=[],n=r.slice();for(let s of r){let i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),CC(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),CC(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var Rh=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ph()?rC().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await gT(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return gC(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return gC(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function CC(r){return uo(JSON.stringify({version:2,heartbeats:r})).length}function _T(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yT(r){fr(new Kt("platform-logger",e=>new Ih(e),"PRIVATE")),fr(new Kt("heartbeat",e=>new Sh(e),"PRIVATE")),on(Th,dC,r),on(Th,dC,"esm2020"),on("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ph="firebase-js-sdk-policy",wT=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Cc,yC=!1;function wC(r){if(!wT.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function DT(){if(Cc===void 0){Cc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Cc=r.createPolicy(Ph,{createScriptURL:wC})}catch{yC=!0}}return Cc}function DC(r,e){wC(e);let t=DT();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw yC&&mn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Ph}" Trusted Types policy. To fix this, add "${Ph}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */yT("");var IT="firebase",TT="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */on(IT,TT,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var GC=UC,HC=new On("auth","Firebase",UC());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ic=new Br("@firebase/auth");function fo(r,...e){Ic.logLevel<=fe.WARN&&Ic.warn(`Auth (${Ks}): ${r}`,...e)}function wc(r,...e){Ic.logLevel<=fe.ERROR&&Ic.error(`Auth (${Ks}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pr(r,...e){throw sB(r,...e)}function Qr(r,...e){return sB(r,...e)}function Tc(r,e,t){let n={...GC(),[e]:t};return new On("auth","Firebase",n).create(e,{appName:r.name})}function $r(r){return Tc(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function sB(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return HC.create(r,...e)}function re(r,e,...t){if(!r)throw sB(e,...t)}function Cn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw wc(e),new Error(e)}function _o(r,e){r||Cn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bT(){return IC()==="http:"||IC()==="https:"}function IC(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AT(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(bT()||Zm()||"connection"in navigator)?navigator.onLine:!0}function vT(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,_o(t>e,"Short delay should be less than long delay!"),this.isMobile=Ym()||eC()}get(){return AT()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ST(r,e){_o(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Cn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Cn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Cn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RT={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PT=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],NT=new Yr(3e4,6e4),qC=new WeakMap;function OT(r){return r instanceof St?qC.get(r):void 0}function Ze(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function Dt(r,e,t,n,s={}){return jC(r,s,async()=>{let i={},o={};n&&(e==="GET"?o=n:i={body:JSON.stringify(n)});let c=pc({...o,key:r.config.apiKey}).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:u,...i};return Xm()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&js(r.emulatorConfig.host)&&(l.credentials="include"),bc.fetch()(await KC(r,r.config.apiHost,t,c),l)})}async function jC(r,e,t){r._canInitEmulator=!1;let n={...RT,...e};try{let s=new Uh(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw Bo(r,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let c=i.ok?o.errorMessage:o.error.message,[u,l]=c.split(" : "),B;if(u==="FEDERATED_USER_ID_ALREADY_LINKED")B=Bo(r,"credential-already-in-use",o);else if(u==="EMAIL_EXISTS")B=Bo(r,"email-already-in-use",o);else if(u==="USER_DISABLED")B=Bo(r,"user-disabled",o);else{let d=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");B=l?Tc(r,d,l):Qr(r,d)}throw i.ok||qC.set(B,i.status),B}}catch(s){if(s instanceof St)throw s;pr(r,"network-request-failed",{message:String(s)})}}async function gr(r,e,t,n,s={}){let i=await Dt(r,e,t,n,s);return"mfaPendingCredential"in i&&pr(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function KC(r,e,t,n){let s=`${e}${t}?${n}`,i=r,o=i.config.emulator?ST(r.config,s):`${r.config.apiScheme}://${s}`;return PT.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function xT(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Uh=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Qr(this.auth,"network-request-failed")),NT.get())})}};function Bo(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=Qr(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TC(r){return r!==void 0&&r.enterprise!==void 0}var Ac=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return xT(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JC(r,e){return Dt(r,"GET","/v2/recaptchaConfig",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FT(r,e){return Dt(r,"POST","/v1/accounts:delete",e)}async function vc(r,e){return Dt(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function po(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zC(r,e=!1){let t=Ge(r),n=await t.getIdToken(e),s=iB(n);re(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:n,authTime:po(xh(s.auth_time)),issuedAtTime:po(xh(s.iat)),expirationTime:po(xh(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function xh(r){return Number(r)*1e3}function iB(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return wc("JWT malformed, contained fewer than 3 sections"),null;try{let s=fc(t);return s?JSON.parse(s):(wc("Failed to decode base64 JWT payload"),null)}catch(s){return wc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function bC(r){let e=iB(r);return re(e,"internal-error"),re(typeof e.exp<"u","internal-error"),re(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yo(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw oB(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function oB(r){return r instanceof St?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gh=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(oB(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=OT(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=po(this.lastLoginAt),this.creationTime=po(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sc(r){let e=r.auth,t=await r.getIdToken(),n=await yo(r,vc(e,{idToken:t}));re(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?QC(s.providerUserInfo):[],o=LT(r.providerData,i),c=r.isAnonymous,u=!(r.email&&s.passwordHash)&&!o?.length,l=c?u:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new wo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,B)}async function WC(r){let e=Ge(r);await Sc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function LT(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function QC(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kT(r,e){let t=await jC(r,{},async()=>{let n=pc({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,o=await KC(r,s,"/v1/token",`key=${i}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:n};return r.emulatorConfig&&js(r.emulatorConfig.host)&&(u.credentials="include"),bc.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function VT(r,e){return Dt(r,"POST","/v2/accounts:revokeToken",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var go=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){re(e.idToken,"internal-error"),re(typeof e.idToken<"u","internal-error"),re(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):bC(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){re(e.length!==0,"internal-error");let t=bC(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(re(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await kT(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,o=new r;return n&&(re(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),s&&(re(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(re(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return Cn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dr(r,e){re(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Ln=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Gh(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new wo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await yo(this,this.stsTokenManager.getToken(this.auth,e));if(re(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){fo(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return zC(this,e)}reload(){return WC(this)}_assign(e){this!==e&&(re(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){re(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Sc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Jt(this.auth.app))return Promise.reject($r(this.auth));let e=await this.getIdToken();return await yo(this,FT(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:d,emailVerified:m,isAnonymous:_,providerData:g,stsTokenManager:N}=t;re(d&&N,e,"internal-error");let O=go.fromJSON(this.name,N);re(typeof d=="string",e,"internal-error"),dr(n,e.name),dr(s,e.name),re(typeof m=="boolean",e,"internal-error"),re(typeof _=="boolean",e,"internal-error"),dr(i,e.name),dr(o,e.name),dr(c,e.name),dr(u,e.name),dr(l,e.name),dr(B,e.name);let j=new r({uid:d,auth:e,email:s,emailVerified:m,displayName:n,isAnonymous:_,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:O,createdAt:l,lastLoginAt:B});return g&&Array.isArray(g)&&(j.providerData=g.map(Z=>({...Z}))),u&&(j._redirectEventId=u),j}static async _fromIdTokenResponse(e,t,n=!1){let s=new go;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Sc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];re(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?QC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new go;c.updateFromIdToken(n);let u=new r({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new wo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var AC=new Map;function Wr(r){_o(r instanceof Function,"Expected a class definition");let e=AC.get(r);return e?(_o(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,AC.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Rc.type="NONE";var Hh=Rc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fh(r,e,t){return`firebase:${r}:${e}:${t}`}var mo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:o}=this.auth;this.fullUserKey=Fh(this.userKey,i.apiKey,o),this.fullPersistenceKey=Fh("persistence",i.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Ln._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await vc(this.auth,{idToken:e}).catch(()=>{});return t?Ln._fromGetAccountInfoResponse(this.auth,t,e):null}return Ln._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Wr(Hh),e,n);let s=Fh(n,e.config.apiKey,e.name),i=null,o=null,c=new Set;for(let g of t){let N=null;try{N=await g._get(s)}catch{c.add(g);continue}if(N)try{let O;if(typeof N=="string"){let j=await vc(e,{idToken:N}).catch(()=>{});if(!j)break;O=await Ln._fromGetAccountInfoResponse(e,j,N)}else O=Ln._fromJSON(e,N);i=O,o=g;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:N,timedOut:O}=await g._probeAvailability();if(N)return g;O&&(c.add(g),u.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),B=l[0]||Wr(Hh),d=null;o&&i&&(o!==B&&(d=i),B=o);let m=u.has(B)?i:null,_=l.filter(g=>g._shouldAllowMigration);return!B._shouldAllowMigration||!_.length&&!u.has(B)?new r(B,e,n,m):(u.has(B)||(B=_[0],d&&await B._set(s,d.toJSON())),await Promise.all(t.map(async g=>{if(g!==B&&!c.has(g))try{await g._remove(s)}catch{}})),new r(B,e,n,m))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vC(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if($C(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(MT(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(XC(e))return"Blackberry";if(ZC(e))return"Webos";if(UT(e))return"Safari";if((e.includes("chrome/")||GT(e))&&!e.includes("edge/"))return"Chrome";if(YC(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function MT(r=gt()){return/firefox\//i.test(r)}function UT(r=gt()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function GT(r=gt()){return/crios\//i.test(r)}function $C(r=gt()){return/iemobile/i.test(r)}function YC(r=gt()){return/android/i.test(r)}function XC(r=gt()){return/blackberry/i.test(r)}function ZC(r=gt()){return/webos/i.test(r)}function HT(r=gt()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function qT(){return tC()&&document.documentMode===10}function jT(r=gt()){return HT(r)||YC(r)||ZC(r)||XC(r)||/windows phone/i.test(r)||$C(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eE(r,e=[]){let t;switch(r){case"Browser":t=vC(gt());break;case"Worker":t=`${vC(gt())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ks}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qh=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((o,c)=>{try{let u=e(i);o(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function KT(r,e={}){return Dt(r,"GET","/v2/passwordPolicy",Ze(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JT=6,jh=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??JT,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kh=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Pc(this),this.idTokenSubscription=new Pc(this),this.beforeStateQueue=new qh(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=HC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Wr(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await mo.create(this,e)}catch(n){fo(`Failed to initialize persistence: ${n}`),this.persistenceManager=await mo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){fo(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&re(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await vc(this,{idToken:e}),n=await Ln._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Jt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return re(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Sc(e)}catch(i){if(oB(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=vT()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Jt(this.app))return Promise.reject($r(this));let t=e?Ge(e):null;return t&&re(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&re(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Jt(this.app)?Promise.reject($r(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Jt(this.app)?Promise.reject($r(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Wr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await KT(this),t=new jh(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new On("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await VT(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Wr(e)||this._popupRedirectResolver;re(t,this,"argument-error"),this.redirectPersistenceManager=await mo.create(this,[Wr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=Tc(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&re(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(re(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}).catch(u=>{if(!o)if(typeof t!="function"&&t.error)t.error(u);else if(n)n(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,n,s);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let o=i?.message||String(i),c=Tc(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw c.customData={originalError:i},c}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return re(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=eE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Jt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&fo(`Error while retrieving App Check token: ${e.error}`),e?.token}};function No(r){return Ge(r)}var Pc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=sC(t=>this.observer=t)}get next(){return re(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aB={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function zT(r){aB=r}function WT(r){return aB.loadJS(r)}function QT(){return aB.recaptchaEnterpriseScript}function $T(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jh=class{constructor(){this.enterprise=new zh}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},zh=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YT="recaptcha-enterprise",Co="NO_RECAPTCHA",SC="onFirebaseAuthREInstanceReady",Do=class r{constructor(e){this.type=YT,this.auth=No(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{JC(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new Ac(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,o,c){let u=window.grecaptcha;TC(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(Co)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Jh().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{n(this.auth).then(async c=>{if(!t&&TC(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=QT();u.length!==0&&(u+=c+`&onload=${SC}`),r.scriptInjectionDeferred=new Gs,window[SC]=()=>{r.scriptInjectionDeferred?.resolve()},WT(u).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(c,i,o)}).catch(l=>{o(l)})}}).catch(c=>{o(c)})})}};Do.scriptInjectionDeferred=null;async function ho(r,e,t,n=!1,s=!1){let i=new Do(r),o;if(s)o=Co;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Eo(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await ho(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await ho(r,e,t,t==="getOobCode");return n(r,o)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await ho(r,e,t);return n(r,i).catch(async o=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await ho(r,e,t,!1,!0);return n(r,c)}return Promise.reject(o)})}else{let i=await ho(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function XT(r){let e=No(r),t=await JC(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Ac(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Do(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cB(r,e){let t=_c(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(xn(i,e??{}))return s;pr(s,"already-initialized")}return t.initialize({options:e})}function ZT(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Wr);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Cn("not implemented")}_getIdTokenResponse(e){return Cn("not implemented")}_linkToIdToken(e,t){return Cn("not implemented")}_getReauthenticationResolver(e){return Cn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function e0(r,e){return Dt(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function t0(r,e){return gr(r,"POST","/v1/accounts:signInWithPassword",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function n0(r,e){return gr(r,"POST","/v1/accounts:signInWithEmailLink",Ze(r,e))}async function r0(r,e){return gr(r,"POST","/v1/accounts:signInWithEmailLink",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Io=class r extends Xr{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Eo(e,t,"signInWithPassword",t0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return n0(e,{email:this._email,oobCode:this._password});default:pr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Eo(e,n,"signUpPassword",e0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return r0(e,{idToken:t,email:this._email,oobCode:this._password});default:pr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Js(r,e){return gr(r,"POST","/v1/accounts:signInWithIdp",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var s0="http://localhost",Zr=class r extends Xr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):pr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let o=new r(n,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Js(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Js(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Js(e,t)}buildRequest(){let e={requestUri:s0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=pc(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RC(r,e){return Dt(r,"POST","/v1/accounts:sendVerificationCode",Ze(r,e))}async function i0(r,e){return gr(r,"POST","/v1/accounts:signInWithPhoneNumber",Ze(r,e))}async function o0(r,e){let t=await gr(r,"POST","/v1/accounts:signInWithPhoneNumber",Ze(r,e));if(t.temporaryProof)throw Bo(r,"account-exists-with-different-credential",t);return t}var a0={USER_NOT_FOUND:"user-not-found"};async function c0(r,e){let t={...e,operation:"REAUTH"};return gr(r,"POST","/v1/accounts:signInWithPhoneNumber",Ze(r,t),a0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var To=class r extends Xr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return i0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return o0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return c0(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function u0(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function l0(r){let e=Hs(qs(r)).link,t=e?Hs(qs(e)).deep_link_id:null,n=Hs(qs(r)).deep_link_id;return(n?Hs(qs(n)).link:null)||n||t||e||r}var Nc=class r{constructor(e){let t=Hs(qs(e)),n=t.apiKey??null,s=t.oobCode??null,i=u0(t.mode??null);re(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=l0(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ws=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Io._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=Nc.parseLink(t);return re(n,"argument-error"),Io._fromEmailAndCode(e,n.code,n.tenantId)}};Ws.PROVIDER_ID="password";Ws.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ws.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wh=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qs=class extends Wh{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class r extends Qs{constructor(){super("facebook.com")}static credential(e){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};bo.FACEBOOK_SIGN_IN_METHOD="facebook.com";bo.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class r extends Qs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Ao.GOOGLE_SIGN_IN_METHOD="google.com";Ao.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vo=class r extends Qs{constructor(){super("github.com")}static credential(e){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};vo.GITHUB_SIGN_IN_METHOD="github.com";vo.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var So=class r extends Qs{constructor(){super("twitter.com")}static credential(e,t){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};So.TWITTER_SIGN_IN_METHOD="twitter.com";So.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function h0(r,e){return gr(r,"POST","/v1/accounts:signUp",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await Ln._fromIdTokenResponse(e,n,s),o=PC(n);return new r({user:i,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=PC(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function PC(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uB(r){if(Jt(r.app))return Promise.reject($r(r));let e=No(r);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new es({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await h0(e,{returnSecureToken:!0}),n=await es._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(n.user),n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qh=class r extends St{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function tE(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Qh._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function B0(r,e,t=!1){let n=await yo(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return es._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function f0(r,e,t=!1){let{auth:n}=r;if(Jt(n.app))return Promise.reject($r(n));let s="reauthenticate";try{let i=await yo(r,tE(n,s,e,r),t);re(i.idToken,n,"internal-error");let o=iB(i.idToken);re(o,n,"internal-error");let{sub:c}=o;return re(r.uid===c,n,"user-mismatch"),es._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&pr(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function d0(r,e,t=!1){if(Jt(r.app))return Promise.reject($r(r));let n="signIn",s=await tE(r,n,e),i=await es._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NC(r,e){return Dt(r,"POST","/v2/accounts/mfaEnrollment:start",Ze(r,e))}function p0(r,e){return Dt(r,"POST","/v2/accounts/mfaEnrollment:finalize",Ze(r,e))}function g0(r,e){return Dt(r,"POST","/v2/accounts/mfaEnrollment:start",Ze(r,e))}function m0(r,e){return Dt(r,"POST","/v2/accounts/mfaEnrollment:finalize",Ze(r,e))}var Oc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Oc,"1"),this.storage.removeItem(Oc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var C0=1e3,E0=10,$h=class extends xc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=jT(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},i=this.storage.getItem(n);qT()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,E0):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},C0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};$h.type="LOCAL";/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _0=1e3;function Lh(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function kh(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Yh=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=kh(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Lh(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=kh(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=kh(e);if(window.cookieStore){let c=(l=>{let B=l.changed.find(m=>m.name===n);B&&t(B.value),l.deleted.find(m=>m.name===n)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=Lh(n),i=setInterval(()=>{let c=Lh(n);c!==s&&(t(c),s=c)},_0),o=()=>clearInterval(i);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Yh.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fc=class extends xc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Fc.type="SESSION";var lB=Fc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function y0(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lc=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let c=Array.from(o).map(async l=>l(t.origin,i)),u=await y0(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Lc.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nE(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xh=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,u)=>{let l=nE("",20);s.port1.start();let B=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:s,onMessage(d){let m=d;if(m.data.eventId===l)switch(m.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(B),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OC(){return window}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rE(){return typeof OC().WorkerGlobalScope<"u"&&typeof OC().importScripts=="function"}async function w0(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function D0(){return navigator?.serviceWorker?.controller||null}function I0(){return rE()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sE="firebaseLocalStorageDb",T0=1,$s="firebaseLocalStorage",kc="fbase_key",xC="firebase:auth:idb",b0=800,A0=3,FC=800,Oo=2500,zs="DB_TIMEOUT",ts=class{constructor(e){this.request=e}toPromise(e=Oo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(zs))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function qc(r,e){return r.transaction([$s],e?"readwrite":"readonly").objectStore($s)}function v0(){let r=indexedDB.deleteDatabase(sE);return new ts(r).toPromise()}function iE(){let r=indexedDB.open(sE,T0);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(zs)))},Oo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore($s,{keyPath:kc})}catch(o){n||(n=!0,clearTimeout(s),t(o))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains($s))n=!0,e(i);else{i.close();try{await v0();let o=await iE();n=!0,e(o)}catch(o){n||(n=!0,t(o))}}})})}async function S0(r,e,t,n=Oo){let s=qc(r,!0).put({[kc]:e,value:t});return new ts(s).toPromise(n)}async function R0(r,e){let t=qc(r,!1).get(e),n=await new ts(t).toPromise();return n===void 0?null:n.value}function P0(r,e,t=Oo){let n=qc(r,!0).delete(e);return new ts(n).toPromise(t)}function N0(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function LC(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Vh(r,e,t,n=Oo){let s=r.transaction([$s],"readwrite"),i=s.objectStore($s);return new Promise((o,c)=>{let u=!1,l=!1,B={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(zs))}},n),m=g=>{u||(u=!0,clearTimeout(d),o(g))},_=g=>{u||(u=!0,clearTimeout(d),c(g))};try{s.addEventListener("complete",()=>{l&&m(B)}),s.addEventListener("error",()=>_(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>_(N0(s)));let g=i.get(e);g.addEventListener("error",()=>_(g.error)),g.addEventListener("success",()=>{if(!u)try{let N=g.result,O=N?.value??null,{request:j,changed:Z}=t(i,N);if(!j){B={changed:!1,skipped:!0,existingValue:O},l=!0;return}B={changed:Z,skipped:!1,existingValue:O},j.addEventListener("error",()=>_(j.error)),j.addEventListener("success",()=>{l=!0})}catch(N){try{s.abort()}catch{}_(N)}})}catch(g){_(g)}})}var Zh=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=iE();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let o=this._openDb();return i=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(o instanceof Error&&o.message===zs||!t()||n++>A0)throw o}}}async initializeServiceWorkerMessaging(){return rE()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Lc._getInstance(I0()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await w0(),!this.activeServiceWorker)return;this.sender=new Xh(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||D0()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await S0(e,Oc,"1",FC),await P0(e,Oc,FC)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===zs}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Vh(i,e,(o,c)=>({changed:LC(c,t),request:o.put({[kc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(o=>Vh(o,e,(c,u)=>{let l=u?.value??null;return n(l)?{changed:LC(u,t),request:c.put({[kc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>R0(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===zs&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>Vh(s,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let o=qc(i,!1).getAll();return new ts(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:o}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&fo(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(xC);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(xC);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},b0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};Zh.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kC(r,e){return Dt(r,"POST","/v2/accounts/mfaSignIn:start",Ze(r,e))}function O0(r,e){return Dt(r,"POST","/v2/accounts/mfaSignIn:finalize",Ze(r,e))}function x0(r,e){return Dt(r,"POST","/v2/accounts/mfaSignIn:finalize",Ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WS=$T("rcb"),QS=new Yr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dc="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function F0(r,e,t){if(!r._getRecaptchaConfig())try{await XT(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){re(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Eo(r,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===Co){re(t?.type===Dc,l,"argument-error");let d=await Mh(l,B,t);return NC(l,d)}return NC(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{re(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;re(i,r,"missing-multi-factor-info");let o={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Eo(r,o,"mfaSmsSignIn",async(B,d)=>{if(d.phoneSignInInfo.captchaResponse===Co){re(t?.type===Dc,B,"argument-error");let m=await Mh(B,d,t);return kC(B,m)}return kC(B,d)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Eo(r,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Co){re(t?.type===Dc,u,"argument-error");let B=await Mh(u,l,t);return RC(u,B)}return RC(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Mh(r,e,t){re(t.type===Dc,r,"argument-error");let n=await t.verify();re(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:o,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:o,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ro=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=No(e)}verifyPhoneNumber(e,t){return F0(this.auth,e,Ge(t))}static credential(e,t){return To._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?To._fromTokenResponse(t,n):null}};Ro.PROVIDER_ID="phone";Ro.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Po=class extends Xr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Js(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Js(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Js(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function L0(r){return d0(r.auth,new Po(r),r.bypassAuthState)}function k0(r){let{auth:e,user:t}=r;return re(t,e,"internal-error"),f0(t,new Po(r),r.bypassAuthState)}async function V0(r){let{auth:e,user:t}=r;return re(t,e,"internal-error"),B0(t,new Po(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eB=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(c)(u)}catch(B){this.reject(B);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return L0;case"linkViaPopup":case"linkViaRedirect":return V0;case"reauthViaPopup":case"reauthViaRedirect":return k0;default:pr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M0=new Yr(2e3,1e4);var tB=class r extends eB{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return re(e,this.auth,"internal-error"),e}async onExecution(){_o(this.filter.length===1,"Popup operations only handle one event");let e=nE();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Qr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Qr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Qr(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,M0.get())}};e()}};tB.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $S=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YS=new Yr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XS=new Yr(5e3,15e3);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ZS=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vc=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Cn("unexpected MultiFactorSessionType")}}},nB=class r extends Vc{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return p0(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return O0(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Mc=class{constructor(){}static assertion(e){return nB._fromCredential(e)}};Mc.FACTOR_ID="phone";var Uc=class{static assertionForEnrollment(e,t){return Gc._fromSecret(e,t)}static assertionForSignIn(e,t){return Gc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;re(typeof t.user?.auth<"u","internal-error");let n=await g0(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Hc._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};Uc.FACTOR_ID="totp";var Gc=class r extends Vc{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return re(typeof this.secret<"u",e,"argument-error"),m0(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){re(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return x0(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Hc=class r{constructor(e,t,n,s,i,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(yc(e)||yc(t))&&(n=!0),n&&(yc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),yc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function yc(r){return typeof r>"u"||r?.length===0}var VC="@firebase/auth",MC="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rB=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){re(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function G0(r){fr(new Kt("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=n.options;re(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:o,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:eE(r)},l=new Kh(n,s,i,u);return ZT(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),fr(new Kt("auth-internal",e=>{let t=No(e.getProvider("auth").getImmediate());return(n=>new rB(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),on(VC,MC,U0(r)),on(VC,MC,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H0(){return document.getElementsByTagName("head")?.[0]??document}function q0(r){return new Promise((e,t)=>{let n=document.createElement("script");try{DC(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=Qr("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",H0().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j0=300,eR=Qm("authIdTokenMaxAge")||j0;zT({loadJS:q0,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});G0("Browser");var oE=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},aE={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var kn,hB;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,y){function D(){}D.prototype=y.prototype,b.F=y.prototype,b.prototype=new D,b.prototype.constructor=b,b.D=function(v,T,R){for(var w=Array(arguments.length-2),vt=2;vt<arguments.length;vt++)w[vt-2]=arguments[vt];return y.prototype[T].apply(v,w)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,y,D){D||(D=0);let v=Array(16);if(typeof y=="string")for(var T=0;T<16;++T)v[T]=y.charCodeAt(D++)|y.charCodeAt(D++)<<8|y.charCodeAt(D++)<<16|y.charCodeAt(D++)<<24;else for(T=0;T<16;++T)v[T]=y[D++]|y[D++]<<8|y[D++]<<16|y[D++]<<24;y=b.g[0],D=b.g[1],T=b.g[2];let R=b.g[3],w;w=y+(R^D&(T^R))+v[0]+3614090360&4294967295,y=D+(w<<7&4294967295|w>>>25),w=R+(T^y&(D^T))+v[1]+3905402710&4294967295,R=y+(w<<12&4294967295|w>>>20),w=T+(D^R&(y^D))+v[2]+606105819&4294967295,T=R+(w<<17&4294967295|w>>>15),w=D+(y^T&(R^y))+v[3]+3250441966&4294967295,D=T+(w<<22&4294967295|w>>>10),w=y+(R^D&(T^R))+v[4]+4118548399&4294967295,y=D+(w<<7&4294967295|w>>>25),w=R+(T^y&(D^T))+v[5]+1200080426&4294967295,R=y+(w<<12&4294967295|w>>>20),w=T+(D^R&(y^D))+v[6]+2821735955&4294967295,T=R+(w<<17&4294967295|w>>>15),w=D+(y^T&(R^y))+v[7]+4249261313&4294967295,D=T+(w<<22&4294967295|w>>>10),w=y+(R^D&(T^R))+v[8]+1770035416&4294967295,y=D+(w<<7&4294967295|w>>>25),w=R+(T^y&(D^T))+v[9]+2336552879&4294967295,R=y+(w<<12&4294967295|w>>>20),w=T+(D^R&(y^D))+v[10]+4294925233&4294967295,T=R+(w<<17&4294967295|w>>>15),w=D+(y^T&(R^y))+v[11]+2304563134&4294967295,D=T+(w<<22&4294967295|w>>>10),w=y+(R^D&(T^R))+v[12]+1804603682&4294967295,y=D+(w<<7&4294967295|w>>>25),w=R+(T^y&(D^T))+v[13]+4254626195&4294967295,R=y+(w<<12&4294967295|w>>>20),w=T+(D^R&(y^D))+v[14]+2792965006&4294967295,T=R+(w<<17&4294967295|w>>>15),w=D+(y^T&(R^y))+v[15]+1236535329&4294967295,D=T+(w<<22&4294967295|w>>>10),w=y+(T^R&(D^T))+v[1]+4129170786&4294967295,y=D+(w<<5&4294967295|w>>>27),w=R+(D^T&(y^D))+v[6]+3225465664&4294967295,R=y+(w<<9&4294967295|w>>>23),w=T+(y^D&(R^y))+v[11]+643717713&4294967295,T=R+(w<<14&4294967295|w>>>18),w=D+(R^y&(T^R))+v[0]+3921069994&4294967295,D=T+(w<<20&4294967295|w>>>12),w=y+(T^R&(D^T))+v[5]+3593408605&4294967295,y=D+(w<<5&4294967295|w>>>27),w=R+(D^T&(y^D))+v[10]+38016083&4294967295,R=y+(w<<9&4294967295|w>>>23),w=T+(y^D&(R^y))+v[15]+3634488961&4294967295,T=R+(w<<14&4294967295|w>>>18),w=D+(R^y&(T^R))+v[4]+3889429448&4294967295,D=T+(w<<20&4294967295|w>>>12),w=y+(T^R&(D^T))+v[9]+568446438&4294967295,y=D+(w<<5&4294967295|w>>>27),w=R+(D^T&(y^D))+v[14]+3275163606&4294967295,R=y+(w<<9&4294967295|w>>>23),w=T+(y^D&(R^y))+v[3]+4107603335&4294967295,T=R+(w<<14&4294967295|w>>>18),w=D+(R^y&(T^R))+v[8]+1163531501&4294967295,D=T+(w<<20&4294967295|w>>>12),w=y+(T^R&(D^T))+v[13]+2850285829&4294967295,y=D+(w<<5&4294967295|w>>>27),w=R+(D^T&(y^D))+v[2]+4243563512&4294967295,R=y+(w<<9&4294967295|w>>>23),w=T+(y^D&(R^y))+v[7]+1735328473&4294967295,T=R+(w<<14&4294967295|w>>>18),w=D+(R^y&(T^R))+v[12]+2368359562&4294967295,D=T+(w<<20&4294967295|w>>>12),w=y+(D^T^R)+v[5]+4294588738&4294967295,y=D+(w<<4&4294967295|w>>>28),w=R+(y^D^T)+v[8]+2272392833&4294967295,R=y+(w<<11&4294967295|w>>>21),w=T+(R^y^D)+v[11]+1839030562&4294967295,T=R+(w<<16&4294967295|w>>>16),w=D+(T^R^y)+v[14]+4259657740&4294967295,D=T+(w<<23&4294967295|w>>>9),w=y+(D^T^R)+v[1]+2763975236&4294967295,y=D+(w<<4&4294967295|w>>>28),w=R+(y^D^T)+v[4]+1272893353&4294967295,R=y+(w<<11&4294967295|w>>>21),w=T+(R^y^D)+v[7]+4139469664&4294967295,T=R+(w<<16&4294967295|w>>>16),w=D+(T^R^y)+v[10]+3200236656&4294967295,D=T+(w<<23&4294967295|w>>>9),w=y+(D^T^R)+v[13]+681279174&4294967295,y=D+(w<<4&4294967295|w>>>28),w=R+(y^D^T)+v[0]+3936430074&4294967295,R=y+(w<<11&4294967295|w>>>21),w=T+(R^y^D)+v[3]+3572445317&4294967295,T=R+(w<<16&4294967295|w>>>16),w=D+(T^R^y)+v[6]+76029189&4294967295,D=T+(w<<23&4294967295|w>>>9),w=y+(D^T^R)+v[9]+3654602809&4294967295,y=D+(w<<4&4294967295|w>>>28),w=R+(y^D^T)+v[12]+3873151461&4294967295,R=y+(w<<11&4294967295|w>>>21),w=T+(R^y^D)+v[15]+530742520&4294967295,T=R+(w<<16&4294967295|w>>>16),w=D+(T^R^y)+v[2]+3299628645&4294967295,D=T+(w<<23&4294967295|w>>>9),w=y+(T^(D|~R))+v[0]+4096336452&4294967295,y=D+(w<<6&4294967295|w>>>26),w=R+(D^(y|~T))+v[7]+1126891415&4294967295,R=y+(w<<10&4294967295|w>>>22),w=T+(y^(R|~D))+v[14]+2878612391&4294967295,T=R+(w<<15&4294967295|w>>>17),w=D+(R^(T|~y))+v[5]+4237533241&4294967295,D=T+(w<<21&4294967295|w>>>11),w=y+(T^(D|~R))+v[12]+1700485571&4294967295,y=D+(w<<6&4294967295|w>>>26),w=R+(D^(y|~T))+v[3]+2399980690&4294967295,R=y+(w<<10&4294967295|w>>>22),w=T+(y^(R|~D))+v[10]+4293915773&4294967295,T=R+(w<<15&4294967295|w>>>17),w=D+(R^(T|~y))+v[1]+2240044497&4294967295,D=T+(w<<21&4294967295|w>>>11),w=y+(T^(D|~R))+v[8]+1873313359&4294967295,y=D+(w<<6&4294967295|w>>>26),w=R+(D^(y|~T))+v[15]+4264355552&4294967295,R=y+(w<<10&4294967295|w>>>22),w=T+(y^(R|~D))+v[6]+2734768916&4294967295,T=R+(w<<15&4294967295|w>>>17),w=D+(R^(T|~y))+v[13]+1309151649&4294967295,D=T+(w<<21&4294967295|w>>>11),w=y+(T^(D|~R))+v[4]+4149444226&4294967295,y=D+(w<<6&4294967295|w>>>26),w=R+(D^(y|~T))+v[11]+3174756917&4294967295,R=y+(w<<10&4294967295|w>>>22),w=T+(y^(R|~D))+v[2]+718787259&4294967295,T=R+(w<<15&4294967295|w>>>17),w=D+(R^(T|~y))+v[9]+3951481745&4294967295,b.g[0]=b.g[0]+y&4294967295,b.g[1]=b.g[1]+(T+(w<<21&4294967295|w>>>11))&4294967295,b.g[2]=b.g[2]+T&4294967295,b.g[3]=b.g[3]+R&4294967295}n.prototype.v=function(b,y){y===void 0&&(y=b.length);let D=y-this.blockSize,v=this.C,T=this.h,R=0;for(;R<y;){if(T==0)for(;R<=D;)s(this,b,R),R+=this.blockSize;if(typeof b=="string"){for(;R<y;)if(v[T++]=b.charCodeAt(R++),T==this.blockSize){s(this,v),T=0;break}}else for(;R<y;)if(v[T++]=b[R++],T==this.blockSize){s(this,v),T=0;break}}this.h=T,this.o+=y},n.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var y=1;y<b.length-8;++y)b[y]=0;y=this.o*8;for(var D=b.length-8;D<b.length;++D)b[D]=y&255,y/=256;for(this.v(b),b=Array(16),y=0,D=0;D<4;++D)for(let v=0;v<32;v+=8)b[y++]=this.g[D]>>>v&255;return b};function i(b,y){var D=c;return Object.prototype.hasOwnProperty.call(D,b)?D[b]:D[b]=y(b)}function o(b,y){this.h=y;let D=[],v=!0;for(let T=b.length-1;T>=0;T--){let R=b[T]|0;v&&R==y||(D[T]=R,v=!1)}this.g=D}var c={};function u(b){return-128<=b&&b<128?i(b,function(y){return new o([y|0],y<0?-1:0)}):new o([b|0],b<0?-1:0)}function l(b){if(isNaN(b)||!isFinite(b))return d;if(b<0)return O(l(-b));let y=[],D=1;for(let v=0;b>=D;v++)y[v]=b/D|0,D*=4294967296;return new o(y,0)}function B(b,y){if(b.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(b.charAt(0)=="-")return O(B(b.substring(1),y));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(y,8)),v=d;for(let R=0;R<b.length;R+=8){var T=Math.min(8,b.length-R);let w=parseInt(b.substring(R,R+T),y);T<8?(T=l(Math.pow(y,T)),v=v.j(T).add(l(w))):(v=v.j(D),v=v.add(l(w)))}return v}var d=u(0),m=u(1),_=u(16777216);r=o.prototype,r.m=function(){if(N(this))return-O(this).m();let b=0,y=1;for(let D=0;D<this.g.length;D++){let v=this.i(D);b+=(v>=0?v:4294967296+v)*y,y*=4294967296}return b},r.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(g(this))return"0";if(N(this))return"-"+O(this).toString(b);let y=l(Math.pow(b,6));var D=this;let v="";for(;;){let T=ue(D,y).g;D=j(D,T.j(y));let R=((D.g.length>0?D.g[0]:D.h)>>>0).toString(b);if(D=T,g(D))return R+v;for(;R.length<6;)R="0"+R;v=R+v}},r.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function g(b){if(b.h!=0)return!1;for(let y=0;y<b.g.length;y++)if(b.g[y]!=0)return!1;return!0}function N(b){return b.h==-1}r.l=function(b){return b=j(this,b),N(b)?-1:g(b)?0:1};function O(b){let y=b.g.length,D=[];for(let v=0;v<y;v++)D[v]=~b.g[v];return new o(D,~b.h).add(m)}r.abs=function(){return N(this)?O(this):this},r.add=function(b){let y=Math.max(this.g.length,b.g.length),D=[],v=0;for(let T=0;T<=y;T++){let R=v+(this.i(T)&65535)+(b.i(T)&65535),w=(R>>>16)+(this.i(T)>>>16)+(b.i(T)>>>16);v=w>>>16,R&=65535,w&=65535,D[T]=w<<16|R}return new o(D,D[D.length-1]&-2147483648?-1:0)};function j(b,y){return b.add(O(y))}r.j=function(b){if(g(this)||g(b))return d;if(N(this))return N(b)?O(this).j(O(b)):O(O(this).j(b));if(N(b))return O(this.j(O(b)));if(this.l(_)<0&&b.l(_)<0)return l(this.m()*b.m());let y=this.g.length+b.g.length,D=[];for(var v=0;v<2*y;v++)D[v]=0;for(v=0;v<this.g.length;v++)for(let T=0;T<b.g.length;T++){let R=this.i(v)>>>16,w=this.i(v)&65535,vt=b.i(T)>>>16,Ur=b.i(T)&65535;D[2*v+2*T]+=w*Ur,Z(D,2*v+2*T),D[2*v+2*T+1]+=R*Ur,Z(D,2*v+2*T+1),D[2*v+2*T+1]+=w*vt,Z(D,2*v+2*T+1),D[2*v+2*T+2]+=R*vt,Z(D,2*v+2*T+2)}for(b=0;b<y;b++)D[b]=D[2*b+1]<<16|D[2*b];for(b=y;b<2*y;b++)D[b]=0;return new o(D,0)};function Z(b,y){for(;(b[y]&65535)!=b[y];)b[y+1]+=b[y]>>>16,b[y]&=65535,y++}function X(b,y){this.g=b,this.h=y}function ue(b,y){if(g(y))throw Error("division by zero");if(g(b))return new X(d,d);if(N(b))return y=ue(O(b),y),new X(O(y.g),O(y.h));if(N(y))return y=ue(b,O(y)),new X(O(y.g),y.h);if(b.g.length>30){if(N(b)||N(y))throw Error("slowDivide_ only works with positive integers.");for(var D=m,v=y;v.l(b)<=0;)D=Me(D),v=Me(v);var T=Ie(D,1),R=Ie(v,1);for(v=Ie(v,2),D=Ie(D,2);!g(v);){var w=R.add(v);w.l(b)<=0&&(T=T.add(D),R=w),v=Ie(v,1),D=Ie(D,1)}return y=j(b,T.j(y)),new X(T,y)}for(T=d;b.l(y)>=0;){for(D=Math.max(1,Math.floor(b.m()/y.m())),v=Math.ceil(Math.log(D)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),R=l(D),w=R.j(y);N(w)||w.l(b)>0;)D-=v,R=l(D),w=R.j(y);g(R)&&(R=m),T=T.add(R),b=j(b,w)}return new X(T,b)}r.B=function(b){return ue(this,b).h},r.and=function(b){let y=Math.max(this.g.length,b.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)&b.i(v);return new o(D,this.h&b.h)},r.or=function(b){let y=Math.max(this.g.length,b.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)|b.i(v);return new o(D,this.h|b.h)},r.xor=function(b){let y=Math.max(this.g.length,b.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)^b.i(v);return new o(D,this.h^b.h)};function Me(b){let y=b.g.length+1,D=[];for(let v=0;v<y;v++)D[v]=b.i(v)<<1|b.i(v-1)>>>31;return new o(D,b.h)}function Ie(b,y){let D=y>>5;y%=32;let v=b.g.length-D,T=[];for(let R=0;R<v;R++)T[R]=y>0?b.i(R+D)>>>y|b.i(R+D+1)<<32-y:b.i(R+D);return new o(T,b.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,hB=aE.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=B,kn=aE.Integer=o}).apply(typeof oE<"u"?oE:typeof self<"u"?self:typeof window<"u"?window:{});function rt(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var jc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Vn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var BB,K0,Ys,fB,xo,Kc,dB,pB,gB;(function(){var r,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof jc=="object"&&jc];for(var h=0;h<a.length;++h){var f=a[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(a,h){if(h)e:{var f=n;a=a.split(".");for(var p=0;p<a.length-1;p++){var S=a[p];if(!(S in f))break e;f=f[S]}a=a[a.length-1],p=f[a],h=h(p),h!=p&&h!=null&&e(f,a,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(h){var f=[],p;for(p in h)Object.prototype.hasOwnProperty.call(h,p)&&f.push([p,h[p]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function u(a,h,f){return a.call.apply(a.bind,arguments)}function l(a,h,f){return l=u,l.apply(null,arguments)}function B(a,h){var f=Array.prototype.slice.call(arguments,1);return function(){var p=f.slice();return p.push.apply(p,arguments),a.apply(this,p)}}function d(a,h){function f(){}f.prototype=h.prototype,a.Z=h.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(p,S,x){for(var z=Array(arguments.length-2),he=2;he<arguments.length;he++)z[he-2]=arguments[he];return h.prototype[S].apply(p,z)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function _(a){let h=a.length;if(h>0){let f=Array(h);for(let p=0;p<h;p++)f[p]=a[p];return f}return[]}function g(a,h){for(let p=1;p<arguments.length;p++){let S=arguments[p];var f=typeof S;if(f=f!="object"?f:S?Array.isArray(S)?"array":f:"null",f=="array"||f=="object"&&typeof S.length=="number"){f=a.length||0;let x=S.length||0;a.length=f+x;for(let z=0;z<x;z++)a[f+z]=S[z]}else a.push(S)}}class N{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function O(a){o.setTimeout(()=>{throw a},0)}function j(){var a=b;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class Z{constructor(){this.h=this.g=null}add(h,f){let p=X.get();p.set(h,f),this.h?this.h.next=p:this.g=p,this.h=p}}var X=new N(()=>new ue,a=>a.reset());class ue{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Me,Ie=!1,b=new Z,y=()=>{let a=Promise.resolve(void 0);Me=()=>{a.then(D)}};function D(){for(var a;a=j();){try{a.h.call(a.g)}catch(f){O(f)}var h=X;h.j(a),h.h<100&&(h.h++,a.next=h.g,h.g=a)}Ie=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function T(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}T.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let f=()=>{};o.addEventListener("test",f,h),o.removeEventListener("test",f,h)}catch{}return a})();function w(a){return/^[\s\xa0]*$/.test(a)}function vt(a,h){T.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,h)}d(vt,T),vt.prototype.init=function(a,h){let f=this.type=a.type,p=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget,h||(f=="mouseover"?h=a.fromElement:f=="mouseout"&&(h=a.toElement)),this.relatedTarget=h,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&vt.Z.h.call(this)},vt.prototype.h=function(){vt.Z.h.call(this);let a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Ur="closure_listenable_"+(Math.random()*1e6|0),TD=0;function bD(a,h,f,p,S){this.listener=a,this.proxy=null,this.src=h,this.type=f,this.capture=!!p,this.ha=S,this.key=++TD,this.da=this.fa=!1}function $a(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ya(a,h,f){for(let p in a)h.call(f,a[p],p,a)}function AD(a,h){for(let f in a)h.call(void 0,a[f],f,a)}function kg(a){let h={};for(let f in a)h[f]=a[f];return h}let Vg="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Mg(a,h){let f,p;for(let S=1;S<arguments.length;S++){p=arguments[S];for(f in p)a[f]=p[f];for(let x=0;x<Vg.length;x++)f=Vg[x],Object.prototype.hasOwnProperty.call(p,f)&&(a[f]=p[f])}}function Xa(a){this.src=a,this.g={},this.h=0}Xa.prototype.add=function(a,h,f,p,S){let x=a.toString();a=this.g[x],a||(a=this.g[x]=[],this.h++);let z=kl(a,h,p,S);return z>-1?(h=a[z],f||(h.fa=!1)):(h=new bD(h,this.src,x,!!p,S),h.fa=f,a.push(h)),h};function Ll(a,h){let f=h.type;if(f in a.g){var p=a.g[f],S=Array.prototype.indexOf.call(p,h,void 0),x;(x=S>=0)&&Array.prototype.splice.call(p,S,1),x&&($a(h),a.g[f].length==0&&(delete a.g[f],a.h--))}}function kl(a,h,f,p){for(let S=0;S<a.length;++S){let x=a[S];if(!x.da&&x.listener==h&&x.capture==!!f&&x.ha==p)return S}return-1}var Vl="closure_lm_"+(Math.random()*1e6|0),Ml={};function Ug(a,h,f,p,S){if(Array.isArray(h)){for(let x=0;x<h.length;x++)Ug(a,h[x],f,p,S);return null}return f=qg(f),a&&a[Ur]?a.J(h,f,c(p)?!!p.capture:!1,S):vD(a,h,f,!1,p,S)}function vD(a,h,f,p,S,x){if(!h)throw Error("Invalid event type");let z=c(S)?!!S.capture:!!S,he=Gl(a);if(he||(a[Vl]=he=new Xa(a)),f=he.add(h,f,p,z,x),f.proxy)return f;if(p=SD(),f.proxy=p,p.src=a,p.listener=f,a.addEventListener)R||(S=z),S===void 0&&(S=!1),a.addEventListener(h.toString(),p,S);else if(a.attachEvent)a.attachEvent(Hg(h.toString()),p);else if(a.addListener&&a.removeListener)a.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return f}function SD(){function a(f){return h.call(a.src,a.listener,f)}let h=RD;return a}function Gg(a,h,f,p,S){if(Array.isArray(h))for(var x=0;x<h.length;x++)Gg(a,h[x],f,p,S);else p=c(p)?!!p.capture:!!p,f=qg(f),a&&a[Ur]?(a=a.i,x=String(h).toString(),x in a.g&&(h=a.g[x],f=kl(h,f,p,S),f>-1&&($a(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete a.g[x],a.h--)))):a&&(a=Gl(a))&&(h=a.g[h.toString()],a=-1,h&&(a=kl(h,f,p,S)),(f=a>-1?h[a]:null)&&Ul(f))}function Ul(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[Ur])Ll(h.i,a);else{var f=a.type,p=a.proxy;h.removeEventListener?h.removeEventListener(f,p,a.capture):h.detachEvent?h.detachEvent(Hg(f),p):h.addListener&&h.removeListener&&h.removeListener(p),(f=Gl(h))?(Ll(f,a),f.h==0&&(f.src=null,h[Vl]=null)):$a(a)}}}function Hg(a){return a in Ml?Ml[a]:Ml[a]="on"+a}function RD(a,h){if(a.da)a=!0;else{h=new vt(h,this);let f=a.listener,p=a.ha||a.src;a.fa&&Ul(a),a=f.call(p,h)}return a}function Gl(a){return a=a[Vl],a instanceof Xa?a:null}var Hl="__closure_events_fn_"+(Math.random()*1e9>>>0);function qg(a){return typeof a=="function"?a:(a[Hl]||(a[Hl]=function(h){return a.handleEvent(h)}),a[Hl])}function pt(){v.call(this),this.i=new Xa(this),this.M=this,this.G=null}d(pt,v),pt.prototype[Ur]=!0,pt.prototype.removeEventListener=function(a,h,f,p){Gg(this,a,h,f,p)};function yt(a,h){var f,p=a.G;if(p)for(f=[];p;p=p.G)f.push(p);if(a=a.M,p=h.type||h,typeof h=="string")h=new T(h,a);else if(h instanceof T)h.target=h.target||a;else{var S=h;h=new T(p,a),Mg(h,S)}S=!0;let x,z;if(f)for(z=f.length-1;z>=0;z--)x=h.g=f[z],S=Za(x,p,!0,h)&&S;if(x=h.g=a,S=Za(x,p,!0,h)&&S,S=Za(x,p,!1,h)&&S,f)for(z=0;z<f.length;z++)x=h.g=f[z],S=Za(x,p,!1,h)&&S}pt.prototype.N=function(){if(pt.Z.N.call(this),this.i){var a=this.i;for(let h in a.g){let f=a.g[h];for(let p=0;p<f.length;p++)$a(f[p]);delete a.g[h],a.h--}}this.G=null},pt.prototype.J=function(a,h,f,p){return this.i.add(String(a),h,!1,f,p)},pt.prototype.K=function(a,h,f,p){return this.i.add(String(a),h,!0,f,p)};function Za(a,h,f,p){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();let S=!0;for(let x=0;x<h.length;++x){let z=h[x];if(z&&!z.da&&z.capture==f){let he=z.listener,Xe=z.ha||z.src;z.fa&&Ll(a.i,z),S=he.call(Xe,p)!==!1&&S}}return S&&!p.defaultPrevented}function PD(a,h){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=l(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:o.setTimeout(a,h||0)}function jg(a){a.g=PD(()=>{a.g=null,a.i&&(a.i=!1,jg(a))},a.l);let h=a.h;a.h=null,a.m.apply(null,h)}class ND extends v{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:jg(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ki(a){v.call(this),this.h=a,this.g={}}d(Ki,v);var Kg=[];function Jg(a){Ya(a.g,function(h,f){this.g.hasOwnProperty(f)&&Ul(h)},a),a.g={}}Ki.prototype.N=function(){Ki.Z.N.call(this),Jg(this)},Ki.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ql=o.JSON.stringify,OD=o.JSON.parse,xD=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function zg(){}function Wg(){}var Ji={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function jl(){T.call(this,"d")}d(jl,T);function Kl(){T.call(this,"c")}d(Kl,T);var Gr={},Qg=null;function ec(){return Qg=Qg||new pt}Gr.Ia="serverreachability";function $g(a){T.call(this,Gr.Ia,a)}d($g,T);function zi(a){let h=ec();yt(h,new $g(h))}Gr.STAT_EVENT="statevent";function Yg(a,h){T.call(this,Gr.STAT_EVENT,a),this.stat=h}d(Yg,T);function wt(a){let h=ec();yt(h,new Yg(h,a))}Gr.Ja="timingevent";function Xg(a,h){T.call(this,Gr.Ja,a),this.size=h}d(Xg,T);function Wi(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},h)}function Qi(){this.g=!0}Qi.prototype.ua=function(){this.g=!1};function FD(a,h,f,p,S,x){a.info(function(){if(a.g)if(x){var z="",he=x.split("&");for(let ve=0;ve<he.length;ve++){var Xe=he[ve].split("=");if(Xe.length>1){let nt=Xe[0];Xe=Xe[1];let pn=nt.split("_");z=pn.length>=2&&pn[1]=="type"?z+(nt+"="+Xe+"&"):z+(nt+"=redacted&")}}}else z=null;else z=x;return"XMLHTTP REQ ("+p+") [attempt "+S+"]: "+h+`
`+f+`
`+z})}function LD(a,h,f,p,S,x,z){a.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+S+"]: "+h+`
`+f+`
`+x+" "+z})}function Vs(a,h,f,p){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+VD(a,f)+(p?" "+p:"")})}function kD(a,h){a.info(function(){return"TIMEOUT: "+h})}Qi.prototype.info=function(){};function VD(a,h){if(!a.g)return h;if(!h)return null;try{let x=JSON.parse(h);if(x){for(a=0;a<x.length;a++)if(Array.isArray(x[a])){var f=x[a];if(!(f.length<2)){var p=f[1];if(Array.isArray(p)&&!(p.length<1)){var S=p[0];if(S!="noop"&&S!="stop"&&S!="close")for(let z=1;z<p.length;z++)p[z]=""}}}}return ql(x)}catch{return h}}var tc={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Zg={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},em;function Jl(){}d(Jl,zg),Jl.prototype.g=function(){return new XMLHttpRequest},em=new Jl;function $i(a){return encodeURIComponent(String(a))}function MD(a){var h=1;a=a.split(":");let f=[];for(;h>0&&a.length;)f.push(a.shift()),h--;return a.length&&f.push(a.join(":")),f}function or(a,h,f,p){this.j=a,this.i=h,this.l=f,this.S=p||1,this.V=new Ki(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new tm}function tm(){this.i=null,this.g="",this.h=!1}var nm={},zl={};function Wl(a,h,f){a.M=1,a.A=rc(dn(h)),a.u=f,a.R=!0,rm(a,null)}function rm(a,h){a.F=Date.now(),nc(a),a.B=dn(a.A);var f=a.B,p=a.S;Array.isArray(p)||(p=[String(p)]),gm(f.i,"t",p),a.C=0,f=a.j.L,a.h=new tm,a.g=xm(a.j,f?h:null,!a.u),a.P>0&&(a.O=new ND(l(a.Y,a,a.g),a.P)),h=a.V,f=a.g,p=a.ba;var S="readystatechange";Array.isArray(S)||(S&&(Kg[0]=S.toString()),S=Kg);for(let x=0;x<S.length;x++){let z=Ug(f,S[x],p||h.handleEvent,!1,h.h||h);if(!z)break;h.g[z.key]=z}h=a.J?kg(a.J):{},a.u?(a.v||(a.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,h)):(a.v="GET",a.g.ea(a.B,a.v,null,h)),zi(),FD(a.i,a.v,a.B,a.l,a.S,a.u)}or.prototype.ba=function(a){a=a.target;let h=this.O;h&&ur(a)==3?h.j():this.Y(a)},or.prototype.Y=function(a){try{if(a==this.g)e:{let he=ur(this.g),Xe=this.g.ya(),ve=this.g.ca();if(!(he<3)&&(he!=3||this.g&&(this.h.h||this.g.la()||Dm(this.g)))){this.K||he!=4||Xe==7||(Xe==8||ve<=0?zi(3):zi(2)),Ql(this);var h=this.g.ca();this.X=h;var f=UD(this);if(this.o=h==200,LD(this.i,this.v,this.B,this.l,this.S,he,h),this.o){if(this.U&&!this.L){t:{if(this.g){var p,S=this.g;if((p=S.g?S.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!w(p)){var x=p;break t}}x=null}if(a=x)Vs(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,$l(this,a);else{this.o=!1,this.m=3,wt(12),Hr(this),Yi(this);break e}}if(this.R){a=!0;let nt;for(;!this.K&&this.C<f.length;)if(nt=GD(this,f),nt==zl){he==4&&(this.m=4,wt(14),a=!1),Vs(this.i,this.l,null,"[Incomplete Response]");break}else if(nt==nm){this.m=4,wt(15),Vs(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else Vs(this.i,this.l,nt,null),$l(this,nt);if(sm(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),he!=4||f.length!=0||this.h.h||(this.m=1,wt(16),a=!1),this.o=this.o&&a,!a)Vs(this.i,this.l,f,"[Invalid Chunked Response]"),Hr(this),Yi(this);else if(f.length>0&&!this.W){this.W=!0;var z=this.j;z.g==this&&z.aa&&!z.P&&(z.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),rh(z),z.P=!0,wt(11))}}else Vs(this.i,this.l,f,null),$l(this,f);he==4&&Hr(this),this.o&&!this.K&&(he==4?Rm(this.j,this):(this.o=!1,nc(this)))}else tI(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,wt(12)):(this.m=0,wt(13)),Hr(this),Yi(this)}}}catch{}};function UD(a){if(!sm(a))return a.g.la();let h=Dm(a.g);if(h==="")return"";let f="",p=h.length,S=ur(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return Hr(a),Yi(a),"";a.h.i=new o.TextDecoder}for(let x=0;x<p;x++)a.h.h=!0,f+=a.h.i.decode(h[x],{stream:!(S&&x==p-1)});return h.length=0,a.h.g+=f,a.C=0,a.h.g}function sm(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function GD(a,h){var f=a.C,p=h.indexOf(`
`,f);return p==-1?zl:(f=Number(h.substring(f,p)),isNaN(f)?nm:(p+=1,p+f>h.length?zl:(h=h.slice(p,p+f),a.C=p+f,h)))}or.prototype.cancel=function(){this.K=!0,Hr(this)};function nc(a){a.T=Date.now()+a.H,im(a,a.H)}function im(a,h){if(a.D!=null)throw Error("WatchDog timer not null");a.D=Wi(l(a.aa,a),h)}function Ql(a){a.D&&(o.clearTimeout(a.D),a.D=null)}or.prototype.aa=function(){this.D=null;let a=Date.now();a-this.T>=0?(kD(this.i,this.B),this.M!=2&&(zi(),wt(17)),Hr(this),this.m=2,Yi(this)):im(this,this.T-a)};function Yi(a){a.j.I==0||a.K||Rm(a.j,a)}function Hr(a){Ql(a);var h=a.O;h&&typeof h.dispose=="function"&&h.dispose(),a.O=null,Jg(a.V),a.g&&(h=a.g,a.g=null,h.abort(),h.dispose())}function $l(a,h){try{var f=a.j;if(f.I!=0&&(f.g==a||Yl(f.h,a))){if(!a.L&&Yl(f.h,a)&&f.I==3){try{var p=f.Ba.g.parse(h)}catch{p=null}if(Array.isArray(p)&&p.length==3){var S=p;if(S[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)uc(f),ac(f);else break e;nh(f),wt(18)}}else f.xa=S[1],0<f.xa-f.K&&S[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Wi(l(f.Va,f),6e3));cm(f.h)<=1&&f.ta&&(f.ta=void 0)}else jr(f,11)}else if((a.L||f.g==a)&&uc(f),!w(h))for(S=f.Ba.g.parse(h),h=0;h<S.length;h++){let ve=S[h],nt=ve[0];if(!(nt<=f.K))if(f.K=nt,ve=ve[1],f.I==2)if(ve[0]=="c"){f.M=ve[1],f.ba=ve[2];let pn=ve[3];pn!=null&&(f.ka=pn,f.j.info("VER="+f.ka));let Kr=ve[4];Kr!=null&&(f.za=Kr,f.j.info("SVER="+f.za));let lr=ve[5];lr!=null&&typeof lr=="number"&&lr>0&&(p=1.5*lr,f.O=p,f.j.info("backChannelRequestTimeoutMs_="+p)),p=f;let hr=a.g;if(hr){let hc=hr.g?hr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(hc){var x=p.h;x.g||hc.indexOf("spdy")==-1&&hc.indexOf("quic")==-1&&hc.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(Xl(x,x.h),x.h=null))}if(p.G){let sh=hr.g?hr.g.getResponseHeader("X-HTTP-Session-Id"):null;sh&&(p.wa=sh,Oe(p.J,p.G,sh))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),p=f;var z=a;if(p.na=Om(p,p.L?p.ba:null,p.W),z.L){um(p.h,z);var he=z,Xe=p.O;Xe&&(he.H=Xe),he.D&&(Ql(he),nc(he)),p.g=z}else vm(p);f.i.length>0&&cc(f)}else ve[0]!="stop"&&ve[0]!="close"||jr(f,7);else f.I==3&&(ve[0]=="stop"||ve[0]=="close"?ve[0]=="stop"?jr(f,7):th(f):ve[0]!="noop"&&f.l&&f.l.qa(ve),f.A=0)}}zi(4)}catch{}}var HD=class{constructor(a,h){this.g=a,this.map=h}};function om(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function am(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function cm(a){return a.h?1:a.g?a.g.size:0}function Yl(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function Xl(a,h){a.g?a.g.add(h):a.h=h}function um(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}om.prototype.cancel=function(){if(this.i=lm(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function lm(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let h=a.i;for(let f of a.g.values())h=h.concat(f.G);return h}return _(a.i)}var hm=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function qD(a,h){if(a){a=a.split("&");for(let f=0;f<a.length;f++){let p=a[f].indexOf("="),S,x=null;p>=0?(S=a[f].substring(0,p),x=a[f].substring(p+1)):S=a[f],h(S,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function ar(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;a instanceof ar?(this.l=a.l,Xi(this,a.j),this.o=a.o,this.g=a.g,Zi(this,a.u),this.h=a.h,Zl(this,mm(a.i)),this.m=a.m):a&&(h=String(a).match(hm))?(this.l=!1,Xi(this,h[1]||"",!0),this.o=eo(h[2]||""),this.g=eo(h[3]||"",!0),Zi(this,h[4]),this.h=eo(h[5]||"",!0),Zl(this,h[6]||"",!0),this.m=eo(h[7]||"")):(this.l=!1,this.i=new no(null,this.l))}ar.prototype.toString=function(){let a=[];var h=this.j;h&&a.push(to(h,Bm,!0),":");var f=this.g;return(f||h=="file")&&(a.push("//"),(h=this.o)&&a.push(to(h,Bm,!0),"@"),a.push($i(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(to(f,f.charAt(0)=="/"?JD:KD,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",to(f,WD)),a.join("")},ar.prototype.resolve=function(a){let h=dn(this),f=!!a.j;f?Xi(h,a.j):f=!!a.o,f?h.o=a.o:f=!!a.g,f?h.g=a.g:f=a.u!=null;var p=a.h;if(f)Zi(h,a.u);else if(f=!!a.h){if(p.charAt(0)!="/")if(this.g&&!this.h)p="/"+p;else{var S=h.h.lastIndexOf("/");S!=-1&&(p=h.h.slice(0,S+1)+p)}if(S=p,S==".."||S==".")p="";else if(S.indexOf("./")!=-1||S.indexOf("/.")!=-1){p=S.lastIndexOf("/",0)==0,S=S.split("/");let x=[];for(let z=0;z<S.length;){let he=S[z++];he=="."?p&&z==S.length&&x.push(""):he==".."?((x.length>1||x.length==1&&x[0]!="")&&x.pop(),p&&z==S.length&&x.push("")):(x.push(he),p=!0)}p=x.join("/")}else p=S}return f?h.h=p:f=a.i.toString()!=="",f?Zl(h,mm(a.i)):f=!!a.m,f&&(h.m=a.m),h};function dn(a){return new ar(a)}function Xi(a,h,f){a.j=f?eo(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Zi(a,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);a.u=h}else a.u=null}function Zl(a,h,f){h instanceof no?(a.i=h,QD(a.i,a.l)):(f||(h=to(h,zD)),a.i=new no(h,a.l))}function Oe(a,h,f){a.i.set(h,f)}function rc(a){return Oe(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function eo(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function to(a,h,f){return typeof a=="string"?(a=encodeURI(a).replace(h,jD),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function jD(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Bm=/[#\/\?@]/g,KD=/[#\?:]/g,JD=/[#\?]/g,zD=/[#\?@]/g,WD=/#/g;function no(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function qr(a){a.g||(a.g=new Map,a.h=0,a.i&&qD(a.i,function(h,f){a.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}r=no.prototype,r.add=function(a,h){qr(this),this.i=null,a=Ms(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(h),this.h+=1,this};function fm(a,h){qr(a),h=Ms(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function dm(a,h){return qr(a),h=Ms(a,h),a.g.has(h)}r.forEach=function(a,h){qr(this),this.g.forEach(function(f,p){f.forEach(function(S){a.call(h,S,p,this)},this)},this)};function pm(a,h){qr(a);let f=[];if(typeof h=="string")dm(a,h)&&(f=f.concat(a.g.get(Ms(a,h))));else for(a=Array.from(a.g.values()),h=0;h<a.length;h++)f=f.concat(a[h]);return f}r.set=function(a,h){return qr(this),this.i=null,a=Ms(this,a),dm(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},r.get=function(a,h){return a?(a=pm(this,a),a.length>0?String(a[0]):h):h};function gm(a,h,f){fm(a,h),f.length>0&&(a.i=null,a.g.set(Ms(a,h),_(f)),a.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],h=Array.from(this.g.keys());for(let p=0;p<h.length;p++){var f=h[p];let S=$i(f);f=pm(this,f);for(let x=0;x<f.length;x++){let z=S;f[x]!==""&&(z+="="+$i(f[x])),a.push(z)}}return this.i=a.join("&")};function mm(a){let h=new no;return h.i=a.i,a.g&&(h.g=new Map(a.g),h.h=a.h),h}function Ms(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function QD(a,h){h&&!a.j&&(qr(a),a.i=null,a.g.forEach(function(f,p){let S=p.toLowerCase();p!=S&&(fm(this,p),gm(this,S,f))},a)),a.j=h}function $D(a,h){let f=new Qi;if(o.Image){let p=new Image;p.onload=B(cr,f,"TestLoadImage: loaded",!0,h,p),p.onerror=B(cr,f,"TestLoadImage: error",!1,h,p),p.onabort=B(cr,f,"TestLoadImage: abort",!1,h,p),p.ontimeout=B(cr,f,"TestLoadImage: timeout",!1,h,p),o.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=a}else h(!1)}function YD(a,h){let f=new Qi,p=new AbortController,S=setTimeout(()=>{p.abort(),cr(f,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:p.signal}).then(x=>{clearTimeout(S),x.ok?cr(f,"TestPingServer: ok",!0,h):cr(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(S),cr(f,"TestPingServer: error",!1,h)})}function cr(a,h,f,p,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),p(f)}catch{}}function XD(){this.g=new xD}function sc(a){this.i=a.Sb||null,this.h=a.ab||!1}d(sc,zg),sc.prototype.g=function(){return new ic(this.i,this.h)};function ic(a,h){pt.call(this),this.H=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(ic,pt),r=ic.prototype,r.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=h,this.readyState=1,so(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(h.body=a),(this.H||o).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ro(this)),this.readyState=0},r.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,so(this)),this.g&&(this.readyState=3,so(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Cm(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function Cm(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}r.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?ro(this):so(this),this.readyState==3&&Cm(this)}},r.Oa=function(a){this.g&&(this.response=this.responseText=a,ro(this))},r.Na=function(a){this.g&&(this.response=a,ro(this))},r.ga=function(){this.g&&ro(this)};function ro(a){a.readyState=4,a.l=null,a.j=null,a.B=null,so(a)}r.setRequestHeader=function(a,h){this.A.append(a,h)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=h.next();return a.join(`\r
`)};function so(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ic.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Em(a){let h="";return Ya(a,function(f,p){h+=p,h+=":",h+=f,h+=`\r
`}),h}function eh(a,h,f){e:{for(p in f){var p=!1;break e}p=!0}p||(f=Em(f),typeof a=="string"?f!=null&&$i(f):Oe(a,h,f))}function Ue(a){pt.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Ue,pt);var ZD=/^https?$/i,eI=["POST","PUT"];r=Ue.prototype,r.Fa=function(a){this.H=a},r.ea=function(a,h,f,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():em.g(),this.g.onreadystatechange=m(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(x){_m(this,x);return}if(a=f||"",f=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var S in p)f.set(S,p[S]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let x of p.keys())f.set(x,p.get(x));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(f.keys()).find(x=>x.toLowerCase()=="content-type"),S=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(eI,h,void 0)>=0)||p||S||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,z]of f)this.g.setRequestHeader(x,z);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(x){_m(this,x)}};function _m(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.o=5,ym(a),oc(a)}function ym(a){a.A||(a.A=!0,yt(a,"complete"),yt(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,yt(this,"complete"),yt(this,"abort"),oc(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),oc(this,!0)),Ue.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?wm(this):this.Xa())},r.Xa=function(){wm(this)};function wm(a){if(a.h&&typeof i<"u"){if(a.v&&ur(a)==4)setTimeout(a.Ca.bind(a),0);else if(yt(a,"readystatechange"),ur(a)==4){a.h=!1;try{let x=a.ca();e:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var p;if(p=x===0){let z=String(a.D).match(hm)[1]||null;!z&&o.self&&o.self.location&&(z=o.self.location.protocol.slice(0,-1)),p=!ZD.test(z?z.toLowerCase():"")}f=p}if(f)yt(a,"complete"),yt(a,"success");else{a.o=6;try{var S=ur(a)>2?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.ca()+"]",ym(a)}}finally{oc(a)}}}}function oc(a,h){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);let f=a.g;a.g=null,h||yt(a,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function ur(a){return a.g?a.g.readyState:0}r.ca=function(){try{return ur(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),OD(h)}};function Dm(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function tI(a){let h={};a=(a.g&&ur(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<a.length;p++){if(w(a[p]))continue;var f=MD(a[p]);let S=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let x=h[S]||[];h[S]=x,x.push(f)}AD(h,function(p){return p.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function io(a,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||h}function Im(a){this.za=0,this.i=[],this.j=new Qi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=io("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=io("baseRetryDelayMs",5e3,a),this.Za=io("retryDelaySeedMs",1e4,a),this.Ta=io("forwardChannelMaxRetries",2,a),this.va=io("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new om(a&&a.concurrentRequestLimit),this.Ba=new XD,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=Im.prototype,r.ka=8,r.I=1,r.connect=function(a,h,f,p){wt(0),this.W=a,this.H=h||{},f&&p!==void 0&&(this.H.OSID=f,this.H.OAID=p),this.F=this.X,this.J=Om(this,null,this.W),cc(this)};function th(a){if(Tm(a),a.I==3){var h=a.V++,f=dn(a.J);if(Oe(f,"SID",a.M),Oe(f,"RID",h),Oe(f,"TYPE","terminate"),oo(a,f),h=new or(a,a.j,h),h.M=2,h.A=rc(dn(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=h.A,f=!0),f||(h.g=xm(h.j,null),h.g.ea(h.A)),h.F=Date.now(),nc(h)}Nm(a)}function ac(a){a.g&&(rh(a),a.g.cancel(),a.g=null)}function Tm(a){ac(a),a.v&&(o.clearTimeout(a.v),a.v=null),uc(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function cc(a){if(!am(a.h)&&!a.m){a.m=!0;var h=a.Ea;Me||y(),Ie||(Me(),Ie=!0),b.add(h,a),a.D=0}}function nI(a,h){return cm(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=h.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=Wi(l(a.Ea,a,h),Pm(a,a.D)),a.D++,!0)}r.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;let S=new or(this,this.j,a),x=this.o;if(this.U&&(x?(x=kg(x),Mg(x,this.U)):x=this.U),this.u!==null||this.R||(S.J=x,x=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var p=this.i[f];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(h+=p,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=Am(this,S,h),f=dn(this.J),Oe(f,"RID",a),Oe(f,"CVER",22),this.G&&Oe(f,"X-HTTP-Session-Id",this.G),oo(this,f),x&&(this.R?h="headers="+$i(Em(x))+"&"+h:this.u&&eh(f,this.u,x)),Xl(this.h,S),this.Ra&&Oe(f,"TYPE","init"),this.S?(Oe(f,"$req",h),Oe(f,"SID","null"),S.U=!0,Wl(S,f,null)):Wl(S,f,h),this.I=2}}else this.I==3&&(a?bm(this,a):this.i.length==0||am(this.h)||bm(this))};function bm(a,h){var f;h?f=h.l:f=a.V++;let p=dn(a.J);Oe(p,"SID",a.M),Oe(p,"RID",f),Oe(p,"AID",a.K),oo(a,p),a.u&&a.o&&eh(p,a.u,a.o),f=new or(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),h&&(a.i=h.G.concat(a.i)),h=Am(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),Xl(a.h,f),Wl(f,p,h)}function oo(a,h){a.H&&Ya(a.H,function(f,p){Oe(h,p,f)}),a.l&&Ya({},function(f,p){Oe(h,p,f)})}function Am(a,h,f){f=Math.min(a.i.length,f);let p=a.l?l(a.l.Ka,a.l,a):null;e:{var S=a.i;let he=-1;for(;;){let Xe=["count="+f];he==-1?f>0?(he=S[0].g,Xe.push("ofs="+he)):he=0:Xe.push("ofs="+he);let ve=!0;for(let nt=0;nt<f;nt++){var x=S[nt].g;let pn=S[nt].map;if(x-=he,x<0)he=Math.max(0,S[nt].g-100),ve=!1;else try{x="req"+x+"_"||"";try{var z=pn instanceof Map?pn:Object.entries(pn);for(let[Kr,lr]of z){let hr=lr;c(lr)&&(hr=ql(lr)),Xe.push(x+Kr+"="+encodeURIComponent(hr))}}catch(Kr){throw Xe.push(x+"type="+encodeURIComponent("_badmap")),Kr}}catch{p&&p(pn)}}if(ve){z=Xe.join("&");break e}}z=void 0}return a=a.i.splice(0,f),h.G=a,z}function vm(a){if(!a.g&&!a.v){a.Y=1;var h=a.Da;Me||y(),Ie||(Me(),Ie=!0),b.add(h,a),a.A=0}}function nh(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=Wi(l(a.Da,a),Pm(a,a.A)),a.A++,!0)}r.Da=function(){if(this.v=null,Sm(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=Wi(l(this.Wa,this),a)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,wt(10),ac(this),Sm(this))};function rh(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function Sm(a){a.g=new or(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var h=dn(a.na);Oe(h,"RID","rpc"),Oe(h,"SID",a.M),Oe(h,"AID",a.K),Oe(h,"CI",a.F?"0":"1"),!a.F&&a.ia&&Oe(h,"TO",a.ia),Oe(h,"TYPE","xmlhttp"),oo(a,h),a.u&&a.o&&eh(h,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=rc(dn(h)),f.u=null,f.R=!0,rm(f,a)}r.Va=function(){this.C!=null&&(this.C=null,ac(this),nh(this),wt(19))};function uc(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function Rm(a,h){var f=null;if(a.g==h){uc(a),rh(a),a.g=null;var p=2}else if(Yl(a.h,h))f=h.G,um(a.h,h),p=1;else return;if(a.I!=0){if(h.o)if(p==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var S=a.D;p=ec(),yt(p,new Xg(p,f)),cc(a)}else vm(a);else if(S=h.m,S==3||S==0&&h.X>0||!(p==1&&nI(a,h)||p==2&&nh(a)))switch(f&&f.length>0&&(h=a.h,h.i=h.i.concat(f)),S){case 1:jr(a,5);break;case 4:jr(a,10);break;case 3:jr(a,6);break;default:jr(a,2)}}}function Pm(a,h){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*h}function jr(a,h){if(a.j.info("Error code "+h),h==2){var f=l(a.bb,a),p=a.Ua;let S=!p;p=new ar(p||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Xi(p,"https"),rc(p),S?$D(p.toString(),f):YD(p.toString(),f)}else wt(2);a.I=0,a.l&&a.l.pa(h),Nm(a),Tm(a)}r.bb=function(a){a?(this.j.info("Successfully pinged google.com"),wt(2)):(this.j.info("Failed to ping google.com"),wt(1))};function Nm(a){if(a.I=0,a.ja=[],a.l){let h=lm(a.h);(h.length!=0||a.i.length!=0)&&(g(a.ja,h),g(a.ja,a.i),a.h.i.length=0,_(a.i),a.i.length=0),a.l.oa()}}function Om(a,h,f){var p=f instanceof ar?dn(f):new ar(f);if(p.g!="")h&&(p.g=h+"."+p.g),Zi(p,p.u);else{var S=o.location;p=S.protocol,h=h?h+"."+S.hostname:S.hostname,S=+S.port;let x=new ar(null);p&&Xi(x,p),h&&(x.g=h),S&&Zi(x,S),f&&(x.h=f),p=x}return f=a.G,h=a.wa,f&&h&&Oe(p,f,h),Oe(p,"VER",a.ka),oo(a,p),p}function xm(a,h,f){if(h&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Aa&&!a.ma?new Ue(new sc({ab:f})):new Ue(a.ma),h.Fa(a.L),h}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Fm(){}r=Fm.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function lc(){}lc.prototype.g=function(a,h){return new Vt(a,h)};function Vt(a,h){pt.call(this),this.g=new Im(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(a?a["X-WebChannel-Client-Profile"]=h.sa:a={"X-WebChannel-Client-Profile":h.sa}),this.g.U=a,(a=h&&h.Qb)&&!w(a)&&(this.g.u=a),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!w(h)&&(this.g.G=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Us(this)}d(Vt,pt),Vt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Vt.prototype.close=function(){th(this.g)},Vt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=ql(a),a=f);h.i.push(new HD(h.Ya++,a)),h.I==3&&cc(h)},Vt.prototype.N=function(){this.g.l=null,delete this.j,th(this.g),delete this.g,Vt.Z.N.call(this)};function Lm(a){jl.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(let f in h){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}d(Lm,jl);function km(){Kl.call(this),this.status=1}d(km,Kl);function Us(a){this.g=a}d(Us,Fm),Us.prototype.ra=function(){yt(this.g,"a")},Us.prototype.qa=function(a){yt(this.g,new Lm(a))},Us.prototype.pa=function(a){yt(this.g,new km)},Us.prototype.oa=function(){yt(this.g,"b")},lc.prototype.createWebChannel=lc.prototype.g,Vt.prototype.send=Vt.prototype.o,Vt.prototype.open=Vt.prototype.m,Vt.prototype.close=Vt.prototype.close,gB=Vn.createWebChannelTransport=function(){return new lc},pB=Vn.getStatEventTarget=function(){return ec()},dB=Vn.Event=Gr,Kc=Vn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},tc.NO_ERROR=0,tc.TIMEOUT=8,tc.HTTP_ERROR=6,xo=Vn.ErrorCode=tc,Zg.COMPLETE="complete",fB=Vn.EventType=Zg,Wg.EventType=Ji,Ji.OPEN="a",Ji.CLOSE="b",Ji.ERROR="c",Ji.MESSAGE="d",pt.prototype.listen=pt.prototype.J,Ys=Vn.WebChannel=Wg,K0=Vn.FetchXmlHttpFactory=sc,Ue.prototype.listenOnce=Ue.prototype.K,Ue.prototype.getLastError=Ue.prototype.Ha,Ue.prototype.getLastErrorCode=Ue.prototype.ya,Ue.prototype.getStatus=Ue.prototype.ca,Ue.prototype.getResponseJson=Ue.prototype.La,Ue.prototype.getResponseText=Ue.prototype.la,Ue.prototype.send=Ue.prototype.ea,Ue.prototype.setWithCredentials=Ue.prototype.Fa,BB=Vn.XhrIo=Ue}).apply(typeof jc<"u"?jc:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var be,k=(be=class{},M(be,"FOLD_CASE",1),M(be,"LITERAL",2),M(be,"CLASS_NL",4),M(be,"DOT_NL",8),M(be,"ONE_LINE",16),M(be,"NON_GREEDY",32),M(be,"PERL_X",64),M(be,"UNICODE_GROUPS",128),M(be,"WAS_DOLLAR",256),M(be,"LOOKBEHIND",512),M(be,"MATCH_NL",be.CLASS_NL|be.DOT_NL),M(be,"PERL",be.CLASS_NL|be.ONE_LINE|be.PERL_X|be.UNICODE_GROUPS),M(be,"POSIX",0),M(be,"UNANCHORED",0),M(be,"ANCHOR_START",1),M(be,"ANCHOR_BOTH",2),M(be,"ANCHOR_POS",3),be),ct={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ko=128,DB=new Int32Array(ko),IB=new Int32Array(ko),Jc=65535;for(let r=0;r<ko;r++)r>=97&&r<=122?DB[r]=r-32:DB[r]=r,r>=65&&r<=90?IB[r]=r+32:IB[r]=r;var wB,V=(wB=class{static toUpperCase(r){if(r<ko)return DB[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>Jc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>Jc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<ko)return IB[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>Jc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>Jc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},M(wB,"CODES",Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125})),wB),C=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},J0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",ME=new Uint8Array(256);for(let r=0;r<64;r++)ME[J0.charCodeAt(r)]=r;var UE=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=ME[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},E=(r,e)=>{let t=UE(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,o=0;for(let c=0;c<n;c++)i+=t[o++],s[c*3]=i,i+=t[o++],s[c*3+1]=i,s[c*3+2]=e?1:t[o++];return s},z0=r=>{let e=UE(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],o=i>>>1^-(i&1);t.set(n,n+o)}return t},zc=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Cr,It=(Cr=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=z0("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new C(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}},M(Cr,"_CASE_ORBIT",null),M(Cr,"_Print",null),M(Cr,"CATEGORIES",new zc({C:()=>new C(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new C(E("AfgDgB",!0)),Cf:()=>new C(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new C(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new C(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new C(E("gg2B--B",!0)),L:()=>new C(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new C(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new C(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new C(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new C(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new C(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new C(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new C(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new C(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new C(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new C(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new C(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new C(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new C(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new C(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new C(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new C(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new C(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new C(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new C(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new C(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new C(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new C(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new C(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new C(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new C(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new C(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new C(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new C(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new C(E("ohIA",!0)),Zp:()=>new C(E("phIA",!0)),Zs:()=>new C(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new C(E("wBJIFbF",!0)),Alphabetic:()=>new C(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new C(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new C(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new C(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new C(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new C(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new C(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new C(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new C(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new C(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new C(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new C(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new C(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new C(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new C(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),M(Cr,"SCRIPTS",new zc({Adlam:()=>new C(E("go6DrCFJFB",!0)),Ahom:()=>new C(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new C(E("ggxCmS",!0)),Arabic:()=>new C(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new C(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new C(E("g4iC1BEG",!0)),Balinese:()=>new C(E("g4GsCCxB",!0)),Bamum:()=>new C(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new C(E("w26CdDF",!0)),Batak:()=>new C(E("g+GzBJD",!0)),Bengali:()=>new C(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new C(E("g17CYDY",!0)),Bhaiksuki:()=>new C(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new C(E("qXB6wLqBxDf",!0)),Brahmi:()=>new C(E("ggkCtCFjBKA",!0)),Braille:()=>new C(E("ggK-H",!0)),Buginese:()=>new C(E("gwGbDB",!0)),Buhid:()=>new C(E("g6FT",!0)),Canadian_Aboriginal:()=>new C(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new C(E("g1gCwB",!0)),Caucasian_Albanian:()=>new C(E("wphCzBMA",!0)),Chakma:()=>new C(E("gokC0BCR",!0)),Cham:()=>new C(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new C(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new C(E("w9jCb",!0)),Common:()=>new C(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new C(E("ifNxkKzDGG",!0)),Cuneiform:()=>new C(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new C(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new C(E("w8rCiD",!0)),Cyrillic:()=>new C(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new C(E("gghCvC",!0)),Devanagari:()=>new C(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new C(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new C(E("ggmC7B",!0)),Duployan:()=>new C(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new C(E("ggsC1iBL68D",!0)),Elbasan:()=>new C(E("gohCnB",!0)),Elymaic:()=>new C(E("g-jCW",!0)),Ethiopic:()=>new C(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new C(E("gqjClBEcJB",!0)),Georgian:()=>new C(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new C(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new C(E("w5gCa",!0)),Grantha:()=>new C(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new C(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new C(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new C(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new C(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new C(E("go4C5B",!0)),Han:()=>new C(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new C(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new C(E("gojCnBJJ",!0)),Hanunoo:()=>new C(E("g5FU",!0)),Hatran:()=>new C(E("gniCSCBGE",!0)),Hebrew:()=>new C(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new C(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new C(E("giiCVCI",!0)),Inherited:()=>new C(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new C(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new C(E("g6iCVDH",!0)),Javanese:()=>new C(E("gsqBtCDJFB",!0)),Kaithi:()=>new C(E("gkkCiCLA",!0)),Kannada:()=>new C(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new C(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new C(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new C(E("goqBtBCA",!0)),Kharoshthi:()=>new C(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new C(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new C(E("g8F9CDJHJnPf",!0)),Khojki:()=>new C(E("gwkCRCuB",!0)),Khudawadi:()=>new C(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new C(E("gq7C5B",!0)),Lao:()=>new C(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new C(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new C(E("ggH3BEOEC",!0)),Limbu:()=>new C(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new C(E("gwhC2JKVLH",!0)),Linear_B:()=>new C(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new C(E("wmpBvBx1eA",!0)),Lycian:()=>new C(E("g0gCc",!0)),Lydian:()=>new C(E("gpiCZGA",!0)),Mahajani:()=>new C(E("wqkCmB",!0)),Makasar:()=>new C(E("g3nCY",!0)),Malayalam:()=>new C(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new C(E("giCbDA",!0)),Manichaean:()=>new C(E("g2iCmBFL",!0)),Marchen:()=>new C(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new C(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new C(E("gy7C6C",!0)),Meetei_Mayek:()=>new C(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new C(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new C(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new C(E("gsiCf",!0)),Miao:()=>new C(E("g47CqCF4BIQ",!0)),Modi:()=>new C(E("gwlCkCMJ",!0)),Mongolian:()=>new C(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new C(E("gy6CeCJFB",!0)),Multani:()=>new C(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new C(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new C(E("gkiCeJI",!0)),Nag_Mundari:()=>new C(E("wm5DpB",!0)),Nandinagari:()=>new C(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new C(E("gsGrBFZHKEB",!0)),Newa:()=>new C(E("gglC7CCE",!0)),Nko:()=>new C(E("g+B6BDC",!0)),Nushu:()=>new C(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new C(E("go4DsBENDJFB",!0)),Ogham:()=>new C(E("g0Fc",!0)),Ol_Chiki:()=>new C(E("wiHvB",!0)),Ol_Onal:()=>new C(E("wu5DqBFA",!0)),Old_Hungarian:()=>new C(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new C(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new C(E("g0iCf",!0)),Old_Permic:()=>new C(E("w6gCqB",!0)),Old_Persian:()=>new C(E("g9gCjBFN",!0)),Old_Sogdian:()=>new C(E("g4jCnB",!0)),Old_South_Arabian:()=>new C(E("gziCf",!0)),Old_Turkic:()=>new C(E("ggjCoC",!0)),Old_Uyghur:()=>new C(E("w7jCZ",!0)),Oriya:()=>new C(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new C(E("wlhCjBFjB",!0)),Osmanya:()=>new C(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new C(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new C(E("gjiCf",!0)),Pau_Cin_Hau:()=>new C(E("g2mC4B",!0)),Phags_Pa:()=>new C(E("giqB3B",!0)),Phoenician:()=>new C(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new C(E("g8iCRIDNG",!0)),Rejang:()=>new C(E("wpqBjBMA",!0)),Runic:()=>new C(E("g1FqCEK",!0)),Samaritan:()=>new C(E("ggCtBDO",!0)),Saurashtra:()=>new C(E("gkqBlCJL",!0)),Sharada:()=>new C(E("gskC-ChsCH",!0)),Shavian:()=>new C(E("wihCvB",!0)),Siddham:()=>new C(E("gslC1BDlB",!0)),Sidetic:()=>new C(E("gqiCZ",!0)),SignWriting:()=>new C(E("gg2DrUQECO",!0)),Sinhala:()=>new C(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new C(E("w5jCpB",!0)),Sora_Sompeng:()=>new C(E("wmkCYIJ",!0)),Soyombo:()=>new C(E("wymCyC",!0)),Sundanese:()=>new C(E("g8G-BhIH",!0)),Sunuwar:()=>new C(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new C(E("ggqBsB",!0)),Syriac:()=>new C(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new C(E("g4FVKA",!0)),Tagbanwa:()=>new C(E("g7FMCCCB",!0)),Tai_Le:()=>new C(E("wqGdDE",!0)),Tai_Tham:()=>new C(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new C(E("g0qBiCZE",!0)),Tai_Yo:()=>new C(E("g25DeCVJB",!0)),Takri:()=>new C(E("g0lC5BHJ",!0)),Tamil:()=>new C(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new C(E("wz6CuCCJ",!0)),Tangut:()=>new C(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new C(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new C(E("g8BxB",!0)),Thai:()=>new C(E("hwD5BGb",!0)),Tibetan:()=>new C(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new C(E("wpL3BIBPA",!0)),Tirhuta:()=>new C(E("gklCnCJJ",!0)),Todhri:()=>new C(E("guhCzB",!0)),Tolong_Siki:()=>new C(E("wtnCrBFJ",!0)),Toto:()=>new C(E("w04De",!0)),Tulu_Tigalari:()=>new C(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new C(E("g8gCdCA",!0)),Unknown:()=>new C(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new C(E("gopBrJ",!0)),Vithkuqi:()=>new C(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new C(E("g24D5BGA",!0)),Warang_Citi:()=>new C(E("glmCyCNA",!0)),Yezidi:()=>new C(E("g0jCpBCCDB",!0)),Yi:()=>new C(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new C(E("gwmCnC",!0))})),M(Cr,"FOLD_CATEGORIES",new zc({L:()=>new C(E("laA",!0)),LC:()=>new C(E("laA",!0)),Ll:()=>new C(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new C(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new C(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new C(E("5cgBgBlgHAB",!1)),Mn:()=>new C(E("5cgBgBlgHAB",!1)),Emoji:()=>new C(E("8mJA",!0)),Extended_Pictographic:()=>new C(E("8mJA",!0)),Lowercase:()=>new C(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new C(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new C(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),M(Cr,"FOLD_SCRIPT",new zc({Common:()=>new C(E("8cgBgB",!1)),Greek:()=>new C(E("1FwUwU",!1)),Inherited:()=>new C(E("5cgBgBlgHAB",!1))})),Cr),mB=null,Ce,W=(Ce=class{static isUnsearchable(e){return e===Ce.RUNE_ERROR||e>=Ce.MIN_HIGH_SURROGATE&&e<=Ce.MAX_LOW_SURROGATE}static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),o=e.getLo(i),c=e.getHi(i);if(o<=t&&t<=c){let u=e.getStride(i);return(t-o)%u===0}t<o?s=i:n=i+1}return!1}static is(e,t){if(t<=Ce.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Ce.is32(e,t)}static isPrint(e){return e<=Ce.MAX_LATIN1?e>=32&&e<Ce.MAX_ASCII||e>=161&&e!==173:Ce.is(It.Print,e)}static simpleFold(e){if(It.CASE_ORBIT.has(e))return It.CASE_ORBIT.get(e);if(e<=Ce.MAX_ASCII){let t=V.toLowerCase(e);return t!==e?t:V.toUpperCase(e)}return e}static foldOrbits(){if(mB===null){let e=Array.from(It.CASE_ORBIT.keys());for(let i=0;i<=Ce.MAX_ASCII;i++)It.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>Ce.simpleFold(i)!==i).sort((i,o)=>i-o),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let o=Ce.simpleFold(t[i]);o!==t[i];o=Ce.simpleFold(o))s.push(o)}n[t.length]=s.length,mB={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return mB}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Ce.MAX_ASCII&&t<=Ce.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Ce.simpleFold(e);n!==e;n=Ce.simpleFold(n))if(n===t)return!0;return!1}},M(Ce,"MAX_RUNE",1114111),M(Ce,"RUNE_ERROR",65533),M(Ce,"MAX_ASCII",127),M(Ce,"MAX_LATIN1",255),M(Ce,"MAX_BMP",65535),M(Ce,"MIN_FOLD",65),M(Ce,"MAX_FOLD",125251),M(Ce,"MIN_HIGH_SURROGATE",55296),M(Ce,"MAX_HIGH_SURROGATE",56319),M(Ce,"MIN_LOW_SURROGATE",56320),M(Ce,"MAX_LOW_SURROGATE",57343),M(Ce,"MIN_SUPPLEMENTARY_CODE_POINT",65536),Ce),Vo=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},we=class extends Vo{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Lo=class extends Vo{constructor(r){super(r),this.name="RE2JSCompileException"}},Rt=class extends Vo{constructor(r){super(r),this.name="RE2JSGroupException"}},GE=class extends Vo{constructor(r){super(r),this.name="RE2JSFlagsException"}},Zc=class extends Vo{constructor(r){super(r),this.name="RE2JSInternalException"}},bB=256,HE=new Uint8Array(bB);for(let r=0;r<bB;r++)HE[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var CB=null,EB=null,ce,U=(ce=class{static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:ce.typeName(e)}static checkPattern(e){if(!ce.isString(e))throw new TypeError(`The pattern must be a string, not ${ce.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(ce.checkInput(e),!ce.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!ce.isString(e)&&!ce.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${ce.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;ce.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:ce.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${ce.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static checkLength(e){if(e>ce.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${ce.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!ce.isString(e))throw new TypeError(`${t} must be a string, not ${ce.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!ce.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${ce.typeName(e)}`)}static checkFlags(e){let t=ct.MULTILINE|ct.DOTALL|ct.CASE_INSENSITIVE|ct.DISABLE_UNICODE_GROUPS|ct.LONGEST_MATCH|ct.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new GE("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return V.CODES[0]<=e&&e<=V.CODES[9]||V.CODES.a<=e&&e<=V.CODES.z||V.CODES.A<=e&&e<=V.CODES.Z}static unhex(e){return V.CODES[0]<=e&&e<=V.CODES[9]?e-V.CODES[0]:V.CODES.a<=e&&e<=V.CODES.f?e-V.CODES.a+10:V.CODES.A<=e&&e<=V.CODES.F?e-V.CODES.A+10:-1}static escapeRune(e){let t="";if(W.isPrint(e))ce.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case V.CODES['"']:t+='\\"';break;case V.CODES["\\"]:t+="\\\\";break;case V.CODES["	"]:t+="\\t";break;case V.CODES[`
`]:t+="\\n";break;case V.CODES["\r"]:t+="\\r";break;case V.CODES["\b"]:t+="\\b";break;case V.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>W.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<bB?HE[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=ce.EMPTY_BEGIN_TEXT|ce.EMPTY_BEGIN_LINE),e===10&&(n|=ce.EMPTY_BEGIN_LINE),t<0&&(n|=ce.EMPTY_END_TEXT|ce.EMPTY_END_LINE),t===10&&(n|=ce.EMPTY_END_LINE),ce.isWordRune(e)!==ce.isWordRune(t)?n|=ce.EMPTY_WORD_BOUNDARY:n|=ce.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return ce.checkString(e,"The text to quote"),ce.toText(e).split("").map(t=>ce.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>W.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return CB||(CB=new TextEncoder),CB.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===W.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===W.MIN_LOW_SURROGATE?(i=W.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){EB||(EB=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return EB.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],c=e[n++],u=e[n++],l=((i&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-W.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(W.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(W.MIN_LOW_SURROGATE+(l&1023))}else{let o=e[n++],c=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|c&63)}}return t.join("")}}},M(ce,"METACHARACTERS","\\.+*?()|[]{}^$"),M(ce,"EMPTY_BEGIN_LINE",1),M(ce,"EMPTY_END_LINE",2),M(ce,"EMPTY_BEGIN_TEXT",4),M(ce,"EMPTY_END_TEXT",8),M(ce,"EMPTY_WORD_BOUNDARY",16),M(ce,"EMPTY_NO_WORD_BOUNDARY",32),M(ce,"EMPTY_ALL",-1),M(ce,"MAX_INPUT_LENGTH",2147483647),ce),qE=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},Er,os=(Er=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Er.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Er.Encoding.UTF_16}},M(Er,"Encoding",qE(["UTF_16","UTF_8"])),Er),cE=class extends os{constructor(r=null){super(),this.given=r,this.bytes=U.toBytes(r),this.bytes!==null&&U.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return os.Encoding.UTF_8}asCharSequence(){return U.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},W0=class extends os{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return os.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return U.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},rs=class{static utf16(r){return U.checkStringInput(r),new W0(U.toText(r))}static utf8(r){return U.checkInput(r),U.isByteArray(r)?new cE(r):new cE(U.stringToUtf8ByteArray(U.toText(r)))}},Tt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},an,Q0=(an=class extends Tt{constructor(e,t=0,n=e.length,s=n){super(),U.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return Tt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,o=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(o=143);else return an.RUNE_ERROR_STEP;if(e+n>this.end)return an.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>o)return an.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return an.RUNE_ERROR_STEP;if(s=s<<6|u&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return an.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let o=this.step(s-this.start);t=s+(o&7)===e?o>>3:W.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:W.RUNE_ERROR}return U.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],o=this.end-s,c=typeof e.indexOf=="function",u=n;for(;u<=o;){if(c){if(u=e.indexOf(i,u),u===-1||u>o)return-1}else{for(;u<=o&&e[u]!==i;)u++;if(u>o)return-1}let l=!0;for(let B=1;B<s;B++)if(e[u+B]!==t[B]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},M(an,"RUNE_ERROR_STEP",W.RUNE_ERROR<<3|1),an),$0=class extends Tt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return Tt.EOF();let e=this.charSequence.charCodeAt(r);if(e<W.MIN_HIGH_SURROGATE||e>W.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=W.MIN_LOW_SURROGATE&&t<=W.MAX_LOW_SURROGATE?(e-W.MIN_HIGH_SURROGATE)*1024+(t-W.MIN_LOW_SURROGATE)+W.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return U.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Te=class{static fromUTF8(r,e=0,t=r.length,n=t){return new Q0(U.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return U.checkStringInput(r),r=U.toText(r),t=t??r.length,new $0(r,e,t,n??t)}},ss,uE=(ss=class{static quoteReplacement(e,t=!1){return U.checkString(e,"The text to quote"),e=U.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===V.CODES["\\"]||s===V.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===V.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof os?this.resetMatcherInput(t):U.isByteArray(t)?this.resetMatcherInput(rs.utf8(t)):this.resetMatcherInput(rs.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=k.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof os||(U.isByteArray(e)?e=rs.utf8(e):e=rs.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(U.isString(e)){e=U.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Rt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(U.isString(e)){e=U.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Rt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(U.isString(e)){e=U.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Rt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Rt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Rt(`Group index out of bounds: ${U.describe(e)}`);if(!this.hasMatch)throw new Rt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Rt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,k.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,k.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Rt(`start index out of bounds: ${U.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Te.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Te.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,k.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?U.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(U.checkString(e,"The replacement"),e=U.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let o=e.codePointAt(i);if(o===V.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Rt("character to be escaped is missing");n=i,i++;continue}if(o===V.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Rt("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(V.CODES[0]<=c&&c<=V.CODES[9]){let u=c-V.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<V.CODES[0]||d>V.CODES[9]||u*10+d-V.CODES[0]>this.patternGroupCount)break;u=u*10+d-V.CODES[0]}if(u>this.patternGroupCount)throw new Rt(`n > number of groups: ${u}`);let B=this.group(u);B!==null&&(t+=B),i=l,n=i}else if(c===V.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==V.CODES["}"];)u++;if(u>=s)throw new Rt("named capture group is missing trailing '}'");let l=e.substring(i+2,u),B=this.group(l);B!==null&&(t+=B),i=u+1,n=i}else throw new Rt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=c=>c>=48&&c<=57,n=this.patternGroupCount,s="",i=0,o=!1;for(;i<e.length;){let c=e.indexOf("$",i);if(c<0)break;s+=e.substring(i,c),i=c;let u=e.charCodeAt(i+1);if(u===V.CODES.$)s+="$",i+=2;else if(u===V.CODES["&"])s+=this.group(0),i+=2;else if(u===V.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(u===V.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(u)){let l=1,B=u-48,d=e.charCodeAt(i+2);if(t(d)&&B*10+d-48<=n&&(l=2,B=B*10+d-48),B>=1&&B<=n){let m=this.group(B);m!==null&&(s+=m)}else s+=e.substring(i,i+1+l);i+=1+l}else if(u===V.CODES["<"]&&this.hasNamedGroups){let l=o?-1:e.indexOf(">",i+2);if(l<0)o=!0,s+="$<",i+=2;else{let B=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,B)){let d=this.group(B);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){U.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",o=i?"":U.toText(e),c=null;if(i){if(this.groupCount()>=ss.MAX_REPLACER_ARGS)throw new Rt("Too many capture groups to safely invoke replacer function");c=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,c):this.appendReplacement(o,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let o=this.matchArray();return o.push(s,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),n+=String(e(...o)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},M(ss,"MAX_REPLACER_ARGS",65535),ss),ge,P=(ge=class{static isRuneOp(e){return ge.RUNE<=e&&e<=ge.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=U.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&k.FOLD_CASE)!==0?W.equalsIgnoreCase(o,e):e===o}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let o=s>>1;n+=this.runes[n+o<<1]<=e?o:0,s-=o}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&k.FOLD_CASE)!==0?W.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let n=0,s=t>>1;for(;s>1;){let o=s>>1;n+=this.runes[n+o<<1]<=e?o:0,s-=o}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case ge.ALT:return`alt -> ${this.out}, ${this.arg}`;case ge.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case ge.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case ge.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case ge.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case ge.FAIL:return"fail";case ge.NOP:return`nop -> ${this.out}`;case ge.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case ge.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case ge.RUNE:return this.runes===null?"rune <null>":["rune ",ge.escapeRunes(this.runes),(this.arg&k.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case ge.RUNE1:return`rune1 ${ge.escapeRunes(this.runes)} -> ${this.out}`;case ge.RUNE_ANY:return`any -> ${this.out}`;case ge.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},M(ge,"ALT",1),M(ge,"ALT_MATCH",2),M(ge,"CAPTURE",3),M(ge,"EMPTY_WIDTH",4),M(ge,"FAIL",5),M(ge,"MATCH",6),M(ge,"NOP",7),M(ge,"RUNE",8),M(ge,"RUNE1",9),M(ge,"RUNE_ANY",10),M(ge,"RUNE_ANY_NOT_NL",11),M(ge,"LB_WRITE",12),M(ge,"LB_CHECK",13),ge),is,lE=(is=class{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}init(e){this.ncap=e;let t=Math.min(this.densePcs.length,is.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},M(is,"INITIAL_THREADS",32),is),Y0=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},_r,jE=(_r=class{static fromRE2(e){let t=new _r;return t.prog=e.prog,t.re2=e,t.q0=new lE(t.prog.numInst()),t.q1=new lE(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?U.emptyInts():U.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===U.EMPTY_ALL||(n===k.ANCHOR_START||n===k.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let o=this.prog.numLb>0,c=t,u=t,l=!1;o&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let B=o&&s!==null,d=this.q0,m=this.q1,_=e.step(u),g=_>>3,N=_&7,O=-1,j=0;_!==Tt.EOF()&&(_=e.step(u+N),O=_>>3,j=_&7);let Z=e.context(u);for(o&&(l?this.restoreLookbehinds(s,d,Z):this.spawnLookbehinds(d,u,Z));;){if(d.mainThreads===0){if((i&U.EMPTY_BEGIN_TEXT)!==0&&u!==0||n!==k.UNANCHORED&&u>c||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&O!==this.re2.prefixRune&&e.canCheckPrefix()){let Me=e.index(this.re2,u);if(Me<0)break;u+=Me,_=e.step(u),g=_>>3,N=_&7,_=e.step(u+N),O=_>>3,j=_&7,Z=e.context(u)}}u>=c&&(B&&(this.saveLookbehinds(s,d,u),B=!1),!this.matched&&(u===c||n===k.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(d,this.prog.start,u,this.matchcap,0,Z)));let X=u+N;if(Z=e.context(X),this.step(d,m,u,X,g,Z,n,u===e.endPos()),N===0||this.ncap===0&&this.matched)break;u+=N,g=O,N=j,g!==-1&&(_=e.step(u+N),O=_>>3,j=_&7);let ue=d;d=m,m=ue}return d.clear(),m.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===U.EMPTY_ALL)return[];if((n===k.ANCHOR_START||n===k.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,c=this.q0,u=this.q1,l=e.step(i),B=l>>3,d=l&7,m=-1,_=0;l!==Tt.EOF()&&(l=e.step(i+d),m=l>>3,_=l&7);let g=i===0?U.emptyOpContext(-1,B):e.context(i),N=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,g);!(c.mainThreads===0&&((s&U.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===k.ANCHOR_START||n===k.ANCHOR_BOTH)&&i!==0));){(i===0||n===k.UNANCHORED)&&i>=o&&this.add(c,this.prog.start,i,this.matchcap,0,g);let O=i+d;g=e.context(O);for(let Z=0;Z<c.size;Z++){let X=c.densePcs[Z],ue=this.prog.inst[X];if(ue.op!==P.MATCH&&!P.isRuneOp(ue.op))continue;let Me=c.threadOf[Z]*this.ncap,Ie=!1;switch(ue.op){case P.MATCH:if(n===k.ANCHOR_BOTH&&i!==e.endPos())break;N.add(ue.arg);break;case P.RUNE:Ie=ue.matchRune(B);break;case P.RUNE1:Ie=B===ue.runes[0];break;case P.RUNE_ANY:Ie=!0;break;case P.RUNE_ANY_NOT_NL:Ie=B!==10;break;default:continue}Ie&&this.add(u,ue.out,O,c.denseCaps,Me,g)}if(c.clear(),d===0)break;i+=d,B=m,d=_,B!==-1&&(l=e.step(i+d),m=l>>3,_=l&7);let j=c;c=u,u=j}return u.clear(),Array.from(N).sort((O,j)=>O-j)}step(e,t,n,s,i,o,c,u){let l=this.re2.longest;for(let B=0;B<e.size;B++){let d=e.densePcs[B],m=this.prog.inst[d];if(m.op!==P.MATCH&&!P.isRuneOp(m.op))continue;let _=e.threadOf[B]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[_])continue;let g=!1;switch(m.op){case P.MATCH:if(c===k.ANCHOR_BOTH&&!u)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[_+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,_)),l||(e.size=0),this.matched=!0;break;case P.RUNE:g=m.matchRune(i);break;case P.RUNE1:g=i===m.runes[0];break;case P.RUNE_ANY:g=!0;break;case P.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,m.out,s,e.denseCaps,_,o)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let o=t.densePcs[i];this.prog.lbInst[o]===1&&P.isRuneOp(this.prog.inst[o].op)&&(e.pcs[s++]=o)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>_r.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let o=0;o<i;o++)e[t+o]=n[s+o]}add(e,t,n,s,i,o){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),d=this.prog.inst[t];switch(d.op){case P.FAIL:t=0;break;case P.ALT:case P.ALT_MATCH:c[u++]=d.arg,c[u++]=0,t=d.out;break;case P.EMPTY_WIDTH:t=(d.arg&~o)===0?d.out:0;break;case P.NOP:t=d.out;break;case P.CAPTURE:d.arg<this.ncap&&(c[u++]=-d.arg-1,c[u++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case P.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case P.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case P.MATCH:case P.RUNE:case P.RUNE1:case P.RUNE_ANY:case P.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let m=e.threads*this.ncap;e.threadOf[B]=e.threads++,m+this.ncap>e.denseCaps.length&&e.growCaps(m+this.ncap),this.copyCaps(e.denseCaps,m,s,i)}t=0;break;default:throw new Zc("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},M(_r,"MAX_LOOP_COPY",32),_r),X0=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},hE=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},BE=(r,e,t,n)=>r.flag===t&&hE(r.nfaStates,e)&&hE(r.matchIDs,n),_B=[],Fo=-1,Wc=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&AB.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},De,AB=(De=class{constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===P.LB_WRITE||s===P.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case P.RUNE:case P.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&k.FOLD_CASE)!==0)for(let o=W.simpleFold(i.runes[0]);o!==i.runes[0];o=W.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case P.RUNE_ANY_NOT_NL:t(10,10);break;case P.EMPTY_WIDTH:(i.arg&(U.EMPTY_BEGIN_LINE|U.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(U.EMPTY_WORD_BOUNDARY|U.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(W.MAX_LATIN1+1);for(let s=0;s<=W.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=W.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let o=s.pop();if(o===0||n.has(o))continue;n.add(o);let c=this.prog.getInst(o);switch(c.op){case P.ALT:case P.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case P.NOP:case P.CAPTURE:s.push(c.out);break;case P.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(n).sort((o,c)=>o-c),needflags:i}}getState(e,t,n){let s=X0(e,t,n),i=this.stateCache.get(s);if(i instanceof Wc){if(BE(i,e,t,n))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(BE(i[u],e,t,n))return i[u]}let o=De.stateCost(e,n);if(this.memBudget<o)return null;this.memBudget-=o;let c=new Wc(e,t,n);return i===void 0?this.stateCache.set(s,c):i instanceof Wc?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let n=t.length===0?0:De.ARRAY_OVERHEAD+De.ELEMENT_SIZE*t.length;return De.STATE_OVERHEAD+De.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof Wc?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&De.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=De.FLAG_MATCH),i|=s.needflags<<De.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=De.TABLE_OVERHEAD+De.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===k.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===k.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let Z=i[t];if(Z!==null)return Z}else if(i=this.allocTable(e,s),i===null)return null;let o=e.flag>>>De.FLAG_NEED_SHIFT,c=e.flag&De.FLAG_EMPTY_MASK,u=c,l=0;n===10&&(u|=U.EMPTY_END_LINE,l|=U.EMPTY_BEGIN_LINE),n===Fo&&(u|=U.EMPTY_END_LINE|U.EMPTY_END_TEXT);let B=(e.flag&De.FLAG_LAST_WORD)!==0,d=n!==Fo&&U.isWordRune(n);u|=d===B?U.EMPTY_NO_WORD_BOUNDARY:U.EMPTY_WORD_BOUNDARY;let m=e.nfaStates;(u&~c&o)!==0&&(m=this.closure(m,u).pcs);let _=[],g=!1,N=_B;for(let Z=0;Z<m.length;Z++){let X=this.prog.getInst(m[Z]);X.op===P.MATCH?(g||(g=!0,N=[]),N.push(X.arg)):n!==Fo&&P.isRuneOp(X.op)&&X.matchRune(n)&&_.push(X.out)}N.length>1&&N.sort((Z,X)=>Z-X),s===k.UNANCHORED&&n!==Fo&&_.push(this.prog.start);let O=l;g&&(O|=De.FLAG_MATCH),d&&(O|=De.FLAG_LAST_WORD);let j=this.makeState(_,O,N);return j===null?null:(i[t]=j,j)}start(e,t){let n=e.context(t),s;if((n&U.EMPTY_BEGIN_TEXT)!==0)s=U.EMPTY_BEGIN_TEXT|U.EMPTY_BEGIN_LINE;else if((n&U.EMPTY_BEGIN_LINE)!==0)s=U.EMPTY_BEGIN_LINE;else{let o=e.step(t),c=o>=0&&U.isWordRune(o>>3);s=(n&U.EMPTY_WORD_BOUNDARY)!==0!==c?De.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,_B),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,_B),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,o){let c=this.step(e,t,n,s);if(c!==null)return c;if(o.resetPos>=0&&i-o.resetPos<De.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,n,s),c)}run(e,t,n,s,i){let o=e.endPos(),c=this.latin1Class,u=n===k.UNANCHORED,l={resetPos:-1},B=t;for(;B<o;){let d=e.step(B),m=d>>3,_=d&7;if(_===0)break;let g=m<=W.MAX_LATIN1?c[m]:this.runeClass(m),N=u&&s.next!==null?s.next[g]:null;if(N===null&&(N=this.stepOrReset(s,g,m,n,B,l),N===null))return null;if(s=N,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;B+=_}return s=this.stepOrReset(s,this.numClasses,Fo,n,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===k.ANCHOR_START||n===k.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,o)=>n!==k.ANCHOR_BOTH||o)}matchSet(e,t,n){if(this.failed)return null;if((n===k.ANCHOR_START||n===k.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,o=(c,u)=>{if(n!==k.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,n,s,o)===null?null:Array.from(i).sort((c,u)=>c-u)}},M(De,"FLAG_EMPTY_MASK",255),M(De,"FLAG_MATCH",256),M(De,"FLAG_LAST_WORD",512),M(De,"FLAG_NEED_SHIFT",16),M(De,"STATE_OVERHEAD",150),M(De,"ARRAY_OVERHEAD",40),M(De,"ELEMENT_SIZE",8),M(De,"TABLE_OVERHEAD",48),M(De,"PROGRESS_PER_STATE",10),De),Z0=32,eb=500,yB=256,tb=262144,nb=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(yB),this.jobArg=new Uint8Array(yB),this.jobPos=new Int32Array(yB),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Z0-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==P.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(o,u));){l=!1;let B=r.prog.getInst(o);switch(B.op){case P.FAIL:break;case P.ALT:if(c){c=!1,o=B.arg;continue}else{this.push(r,o,u,!0),o=B.out;continue}case P.ALT_MATCH:{let d=r.prog.getInst(B.out);if(P.isRuneOp(d.op)){this.push(r,B.arg,u,!1),o=B.arg,u=this.end;continue}this.push(r,B.out,this.end,!1),o=B.out;continue}case P.RUNE:{let d=e.step(u);if(d===Tt.EOF()||!B.matchRune(d>>3))break;u+=d&7,o=B.out;continue}case P.RUNE1:{let d=e.step(u);if(d===Tt.EOF()||d>>3!==B.runes[0])break;u+=d&7,o=B.out;continue}case P.RUNE_ANY_NOT_NL:{let d=e.step(u);if(d===Tt.EOF()||d>>3===10)break;u+=d&7,o=B.out;continue}case P.RUNE_ANY:{let d=e.step(u);if(d===Tt.EOF())break;u+=d&7,o=B.out;continue}case P.CAPTURE:if(c){this.cap[B.arg]=u;break}else{B.arg<this.ncap&&(this.push(r,o,this.cap[B.arg],!0),this.cap[B.arg]=u),o=B.out;continue}case P.EMPTY_WIDTH:{let d=e.context(u);if((B.arg&~d)!==0)break;o=B.out;continue}case P.NOP:o=B.out;continue;case P.MATCH:{if(s===k.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let d=this.matchcap[1];if((d===-1||i&&u>0&&u>d)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case P.LB_WRITE:case P.LB_CHECK:throw new Zc("Backtracker cannot evaluate Lookbehind instructions");default:throw new Zc("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Qc=[],$c=class KE{static shouldBacktrack(e){return e.numInst()<=eb}static maxBitStateLen(e){return KE.shouldBacktrack(e)?Math.floor(tb/e.numInst()):0}static execute(e,t,n,s,i){let o=e.cond;if(o===U.EMPTY_ALL||(s===k.ANCHOR_START||s===k.ANCHOR_BOTH)&&n!==0||(o&U.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let c=Qc.length>0?Qc.pop():new nb,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((o&U.EMPTY_BEGIN_TEXT)!==0||s!==k.UNANCHORED)c.ncap>0&&(c.cap[0]=n),c.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=u&&d!==0;n+=d){if(e.prefix.length>0){let _=t.index(e,n);if(_<0)break;n+=_}if(c.ncap>0&&(c.cap[0]=n),c.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let m=t.step(n);d=m===Tt.EOF()?0:m&7}}if(!l)return Qc.push(c),null;let B=i===0?[]:U.toArray(c.matchcap.subarray(0,i));return Qc.push(c),B}},fE=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},rb=(r,e,t,n)=>{let s=r.length,i=e.length,o=0,c=0,u=[],l=[],B=!0,d=-1,m=_=>{let g=_?r:e,N=_?o:c,O=_?t:n;return d>0&&g[N]<=u[d]?!1:(u.push(g[N],g[N+1]),_?o+=2:c+=2,d+=2,l.push(O),!0)};for(;o<s||c<i;)if(c>=i?B=m(!0):o>=s||e[c]<r[o]?B=m(!1):B=m(!0),!B)return null;return{merged:u,next:l}},sb=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new P(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},ib=r=>{let e=new sb(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==P.ALT&&n.op!==P.ALT_MATCH)continue;let s="out",i="arg",o=e.inst[n[i]];if(o.op!==P.ALT&&o.op!==P.ALT_MATCH&&(s="arg",i="out",o=e.inst[n[i]],o.op!==P.ALT&&o.op!==P.ALT_MATCH))continue;let c=e.inst[n[s]];if(c.op===P.ALT||c.op===P.ALT_MATCH)continue;let u="out",l="arg",B=!1;o.out===t?B=!0:o.arg===t&&(B=!0,u="arg",l="out"),B&&(o[u]=n[s]),n[s]===o[u]&&(n[i]=o[l])}return e},ob=r=>{let e=new fE(r.inst.length),t=new fE(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,o=l=>(i+=4*(l+(l>>1)+1),i<=TB.MAX_TABLE_BYTES),c=l=>{let B=r.inst[l];switch(B.op){case P.ALT:case P.ALT_MATCH:{let d=s[B.out],m=s[B.arg];if(d&&m)return!1;if(m){let O=B.out;B.out=B.arg,B.arg=O;let j=d;d=m,m=j}d&&(s[l]=!0,B.op=P.ALT_MATCH);let _=n[B.out]||[],g=n[B.arg]||[];if(!o(_.length+g.length))return!1;let N=rb(_,g,B.out,B.arg);if(!N)return!1;n[l]=new Int32Array(N.merged),B.next=new Uint32Array(N.next);break}case P.CAPTURE:case P.EMPTY_WIDTH:case P.NOP:if(s[l]=s[B.out],!o(n[B.out]?n[B.out].length:0))return!1;n[l]=n[B.out]?new Int32Array(n[B.out]):new Int32Array(0),B.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(B.out);break;case P.MATCH:case P.FAIL:s[l]=B.op===P.MATCH;break;case P.RUNE:{if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!B.runes||B.runes.length===0){if(!o(0))return!1;n[l]=new Int32Array(0),B.next=new Uint32Array([B.out]);break}let d=[];if(B.runes.length===1&&(B.arg&k.FOLD_CASE)!==0){let m=B.runes[0];d.push(m,m);for(let _=W.simpleFold(m);_!==m;_=W.simpleFold(_))d.push(_,_);if(d.sort((_,g)=>_-g),!o(d.length))return!1}else{if(!o(B.runes.length))return!1;for(let m=0;m<B.runes.length;m++)d.push(B.runes[m])}n[l]=new Int32Array(d),B.next=new Uint32Array(Math.floor(d.length/2)+1).fill(B.out),B.op=P.RUNE;break}case P.RUNE1:{if(s[l]=!1,B.next&&B.next.length>0)break;e.insert(B.out);let d=[];if((B.arg&k.FOLD_CASE)!==0){let m=B.runes[0];d.push(m,m);for(let _=W.simpleFold(m);_!==m;_=W.simpleFold(_))d.push(_,_);d.sort((_,g)=>_-g)}else d.push(B.runes[0],B.runes[0]);if(!o(d.length))return!1;n[l]=new Int32Array(d),B.next=new Uint32Array(Math.floor(d.length/2)+1).fill(B.out),B.op=P.RUNE;break}case P.RUNE_ANY:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!o(2))return!1;n[l]=new Int32Array([0,W.MAX_RUNE]),B.next=new Uint32Array([B.out]);break;case P.RUNE_ANY_NOT_NL:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!o(4))return!1;n[l]=new Int32Array([0,9,11,W.MAX_RUNE]),B.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(B.out)}return!0},u=l=>{let B=[l],d=[0];for(;B.length>0;){let m=B.length-1,_=B[m],g=r.inst[_];if(d[m]===0){if(t.contains(_)){B.pop(),d.pop();continue}t.insert(_)}let N=0;switch(g.op){case P.ALT:case P.ALT_MATCH:N=2;break;case P.CAPTURE:case P.EMPTY_WIDTH:case P.NOP:N=1}if(d[m]<N){B.push(d[m]===0?g.out:g.arg),d[m]++,d.push(0);continue}if(B.pop(),d.pop(),!c(_))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!u(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},ab=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case P.ALT:case P.ALT_MATCH:case P.RUNE:break;case P.CAPTURE:case P.EMPTY_WIDTH:case P.NOP:case P.MATCH:case P.FAIL:r.inst[t].next=null;break;case P.RUNE1:case P.RUNE_ANY:case P.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},Un,TB=(Un=class{static compile(e){if(e.start===0||e.inst.length>=Un.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==P.EMPTY_WIDTH||(t.arg&U.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===P.ALT||e.inst[i].op===P.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let o=e.inst[i],c=e.inst[o.out].op;switch(o.op){case P.ALT:case P.ALT_MATCH:if(c===P.MATCH||e.inst[o.arg].op===P.MATCH)return null;break;case P.EMPTY_WIDTH:if(c===P.MATCH){if((o.arg&U.EMPTY_END_TEXT)===U.EMPTY_END_TEXT)continue;return null}break;default:if(c===P.MATCH&&n)return null}}let s=ib(e);return s=ob(s),s!==null&&ab(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===P.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let o=e.onepass;if(!o)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(n),B=l>>3,d=l&7,m=Tt.EOF(),_=-1,g=0;l!==Tt.EOF()&&(m=t.step(n+d),m!==Tt.EOF()&&(_=m>>3,g=m&7));let N=t.context(n),O=o.start,j;for(;;){switch(j=o.inst[O],O=j.out,j.op){case P.MATCH:return s===k.ANCHOR_BOTH&&n!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=n),i===0?[]:U.toArray(c));case P.RUNE:if(!j.matchRune(B))return null;break;case P.RUNE1:if(B!==j.runes[0])return null;break;case P.RUNE_ANY:break;case P.RUNE_ANY_NOT_NL:if(B===10)return null;break;case P.ALT:case P.ALT_MATCH:O=Un.next(j,B);continue;case P.FAIL:return null;case P.NOP:continue;case P.EMPTY_WIDTH:if((j.arg&~N)!==0)return null;continue;case P.CAPTURE:j.arg<c.length&&(c[j.arg]=n);continue;default:throw new Zc("bad inst")}if(d===0)break;n+=d,N=_===-1?t.context(n):U.emptyOpContext(B,_),B=_,d=g,B!==-1&&(m=t.step(n+d),m!==Tt.EOF()?(_=m>>3,g=m&7):(_=-1,g=0))}return u?i===0?[]:U.toArray(c):null}},M(Un,"MAX_INST",1e3),M(Un,"MAX_TABLE_BYTES",8<<20),Un),Y,I=(Y=class{static isPseudoOp(e){return e>=Y.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===V.CODES["-"]?"\\":""}static fromRegexp(e){let t=new Y(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=Y.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=Y.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case Y.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case Y.Op.EMPTY_MATCH:e+="(?:)";break;case Y.Op.STAR:case Y.Op.PLUS:case Y.Op.QUEST:case Y.Op.REPEAT:{let t=this.subs[0];switch(t.op>Y.Op.CAPTURE||t.op===Y.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case Y.Op.STAR:e+="*";break;case Y.Op.PLUS:e+="+";break;case Y.Op.QUEST:e+="?";break;case Y.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&k.NON_GREEDY)!==0&&(e+="?");break}case Y.Op.CONCAT:for(let t of this.subs)t.op===Y.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case Y.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case Y.Op.LITERAL:(this.flags&k.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=U.escapeRune(t);(this.flags&k.FOLD_CASE)!==0&&(e+=")");break;case Y.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case Y.Op.ANY_CHAR:e+="(?s:.)";break;case Y.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case Y.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case Y.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==Y.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case Y.Op.BEGIN_TEXT:e+="\\A";break;case Y.Op.END_TEXT:(this.flags&k.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case Y.Op.BEGIN_LINE:e+="^";break;case Y.Op.END_LINE:e+="$";break;case Y.Op.WORD_BOUNDARY:e+="\\b";break;case Y.Op.NO_WORD_BOUNDARY:e+="\\B";break;case Y.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===W.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=Y.quoteIfHyphen(n),e+=U.escapeRune(n),n!==s&&(e+="-",e+=Y.quoteIfHyphen(s),e+=U.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=Y.quoteIfHyphen(n),e+=U.escapeRune(n),n!==s&&(e+="-",e+=Y.quoteIfHyphen(s),e+=U.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===Y.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,o=t[i],c=n[i];if(s[i]<0){if(!Y.sameNode(o,c))return!1;s[i]=0}let u=s[i];if(u<Y.comparedSubs(o)){s[i]=u+1,t.push(o.subs[u]),n.push(c.subs[u]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case Y.Op.ALTERNATE:case Y.Op.CONCAT:return e.subs.length;case Y.Op.STAR:case Y.Op.PLUS:case Y.Op.QUEST:case Y.Op.REPEAT:case Y.Op.CAPTURE:case Y.Op.PLB:case Y.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof Y)||e.op!==t.op)return!1;switch(e.op){case Y.Op.END_TEXT:if((e.flags&k.WAS_DOLLAR)!==(t.flags&k.WAS_DOLLAR))return!1;break;case Y.Op.LITERAL:case Y.Op.CHAR_CLASS:if((e.flags&k.FOLD_CASE)!==(t.flags&k.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case Y.Op.ALTERNATE:case Y.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case Y.Op.STAR:case Y.Op.PLUS:case Y.Op.QUEST:if((e.flags&k.NON_GREEDY)!==(t.flags&k.NON_GREEDY))return!1;break;case Y.Op.REPEAT:if((e.flags&k.NON_GREEDY)!==(t.flags&k.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case Y.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case Y.Op.PLB:case Y.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},M(Y,"Op",qE(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),Y),vB=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},dE=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],o=[0];for(let g of r){let N=0;for(let O=0;O<g.length;O++){let j=N*e+g[O],Z=t.get(j);Z===void 0&&(Z=n.length,t.set(j,Z),n.push(N),s.push(g[O]),i.push(i[N]+1),o.push(0)),N=Z}o[N]=1}let c=n.length,u=new Int32Array(c-1);for(let g=1;g<c;g++)u[g-1]=g;u.sort((g,N)=>n[g]-n[N]||s[g]-s[N]);let l=new Int32Array(c+1);for(let g=1;g<c;g++)l[n[g]+1]++;for(let g=0;g<c;g++)l[g+1]+=l[g];let B=new Int32Array(c-1);for(let g=0;g<u.length;g++)B[g]=s[u[g]];this.childStart=l,this.childUnit=B,this.childNode=u;let d=new Int32Array(c);for(let g=0;g<c;g++)d[g]=g;d.sort((g,N)=>i[g]-i[N]);let m=new Int32Array(c),_=Uint8Array.from(o);for(let g=1;g<c;g++){let N=d[g],O=n[N];if(O!==0){let j=m[O],Z=this.next(j,s[N]);for(;Z<0&&j!==0;)j=m[j],Z=this.next(j,s[N]);m[N]=Z>=0?Z:0}_[N]|=_[m[N]]}this.fail=m,this.match=_,this.maxLength=i.reduce((g,N)=>Math.max(g,N),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,o=s[i];if(o===e)return this.childNode[i];o<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},cb=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},Mt,le=(Mt=class{constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Mt.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new dE(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new dE(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case Mt.Type.NONE:return!0;case Mt.Type.EXACT:return this.occursFrom(e,t,n);case Mt.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case Mt.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let o=n.at[this.slot];if(o<0||t<=o)return o>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},M(Mt,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),M(Mt,"MAX_SCANS",32),M(Mt,"MAX_AC_UNITS",1<<18),Mt),cn,ub=(cn=class{static build(e){if(!e)return new le(le.Type.NONE);let t=vB.walk(e,cn.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===le.Type.EXACT||i.allExact)i.slot=n++;else for(let o of i.subs)s.push(o)}return t.slots=n,t}static leaf(e){if(e.op!==I.Op.LITERAL)return new le(le.Type.NONE);if(e.runes.length===0||(e.flags&k.FOLD_CASE)!==0)return new le(le.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(W.isUnsearchable(e.runes[s]))return new le(le.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new le(le.Type.EXACT);return n.str=t,n.bytes=U.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case I.Op.CAPTURE:case I.Op.PLUS:return{result:void 0,subs:null,sub:null};case I.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new le(le.Type.NONE)};case I.Op.CONCAT:return{result:void 0,pf:new le(le.Type.AND),subs:[]};case I.Op.ALTERNATE:return{result:void 0,pf:new le(le.Type.OR),subs:[]};default:return{result:new le(le.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===le.Type.AND){if(n.type===le.Type.NONE)return;if(n.type===le.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===le.Type.NONE){t.result=new le(le.Type.NONE);return}if(n.type===le.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===le.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===le.Type.AND){let l=[],B=0;for(let d of i)B+d.cost>le.MAX_SCANS||(l.push(d),B+=d.cost);return l.length===0?new le(le.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=B,n)}if(i.length===0)return new le(le.Type.NONE);if(i.length===1)return i[0];n.subs=i;let o=!0,c=0,u=0;for(let l of i)l.type!==le.Type.EXACT?o=!1:u+=l.bytes.length,c+=l.cost;return o?u>le.MAX_AC_UNITS?new le(le.Type.NONE):(n.allExact=!0,n.cost=1,n):c>le.MAX_SCANS?new le(le.Type.NONE):(n.cost=c,n)}},M(cn,"WALKER",{leaf:e=>cn.leaf(e),enter:e=>cn.enter(e),child:(e,t,n)=>cn.child(e,t,n),leave:(e,t)=>cn.leave(e,t)}),cn),zt=class{constructor(r=0,e=0){this.head=r,this.tail=e}},lb=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new P(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case P.ALT:case P.ALT_MATCH:e.push(n.out,n.arg);break;case P.MATCH:case P.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===P.NOP||e.op===P.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!P.isRuneOp(e.op)||e.runes.length!==1)return[e.op===P.MATCH,r];for(;P.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&k.FOLD_CASE)===0&&!W.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===P.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case P.EMPTY_WIDTH:r|=t.arg;break;case P.FAIL:return-1;case P.CAPTURE:case P.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new zt(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},me=class{constructor(r,e){this.sign=r,this.cls=e}},pE=[48,57],gE=[9,10,12,13,32,32],mE=[48,57,65,90,95,95,97,122],CE=new Map([["\\d",new me(1,pE)],["\\D",new me(-1,pE)],["\\s",new me(1,gE)],["\\S",new me(-1,gE)],["\\w",new me(1,mE)],["\\W",new me(-1,mE)]]),EE=[48,57,65,90,97,122],_E=[65,90,97,122],yE=[0,127],wE=[9,9,32,32],DE=[0,31,127,127],IE=[48,57],TE=[33,126],bE=[97,122],AE=[32,126],vE=[33,47,58,64,91,96,123,126],SE=[9,13,32,32],RE=[65,90],PE=[48,57,65,90,95,95,97,122],NE=[48,57,65,70,97,102],OE=new Map([["[:alnum:]",new me(1,EE)],["[:^alnum:]",new me(-1,EE)],["[:alpha:]",new me(1,_E)],["[:^alpha:]",new me(-1,_E)],["[:ascii:]",new me(1,yE)],["[:^ascii:]",new me(-1,yE)],["[:blank:]",new me(1,wE)],["[:^blank:]",new me(-1,wE)],["[:cntrl:]",new me(1,DE)],["[:^cntrl:]",new me(-1,DE)],["[:digit:]",new me(1,IE)],["[:^digit:]",new me(-1,IE)],["[:graph:]",new me(1,TE)],["[:^graph:]",new me(-1,TE)],["[:lower:]",new me(1,bE)],["[:^lower:]",new me(-1,bE)],["[:print:]",new me(1,AE)],["[:^print:]",new me(-1,AE)],["[:punct:]",new me(1,vE)],["[:^punct:]",new me(-1,vE)],["[:space:]",new me(1,SE)],["[:^space:]",new me(-1,SE)],["[:upper:]",new me(1,RE)],["[:^upper:]",new me(-1,RE)],["[:word:]",new me(1,PE)],["[:^word:]",new me(-1,PE)],["[:xdigit:]",new me(1,NE)],["[:^xdigit:]",new me(-1,NE)]]),xE=new WeakMap,Wt,mr=(Wt=class{static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],o=e[s+1];i===o?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${o.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let o=0;o<n;o++)s[o]=o;s.sort((o,c)=>e[2*o]-e[2*c]||e[2*c+1]-e[2*o+1]);let i=e.slice(0,t);for(let o=0;o<n;o++)e[2*o]=i[2*s[o]],e[2*o+1]=i[2*s[o]+1]}constructor(e=U.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=xE.get(e)??Math.max(Wt.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),xE.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Wt.isClean(this.r,this.len))return this;Wt.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&k.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Wt.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=W.MIN_FOLD&&t>=W.MAX_FOLD)return this.appendRange(e,t);if(t<W.MIN_FOLD||e>W.MAX_FOLD)return this.appendRange(e,t);e<W.MIN_FOLD&&(this.appendRange(e,W.MIN_FOLD-1),e=W.MIN_FOLD),t>W.MAX_FOLD&&(this.appendRange(W.MAX_FOLD+1,t),t=W.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=W.foldOrbits(),o=0,c=n.length;for(;o<c;){let u=o+c>>>1;n[u]<e?o=u+1:c=u}for(;o<n.length&&n[o]<=t;o++)for(let u=s[o];u<s[o+1];u++){let l=i[u];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=W.MAX_RUNE&&this.appendRange(t,W.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let o=n;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),o=e.getStride(n);if(o===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=o)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=W.MAX_RUNE&&this.appendRange(t,W.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=W.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=W.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Wt().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Wt.charClassToString(this.r,this.len)}},M(Wt,"MIN_CLEAN_LENGTH",4096),Wt),hb=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=U.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},q,eu=(q=class{static unicodeTable(e){return e==="Any"?{tab:q.ANY_TABLE,fold:q.ANY_TABLE,sign:1}:e==="Ascii"?{tab:q.ASCII_TABLE,fold:q.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:It.CATEGORIES.get("Cn"),fold:It.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:It.CATEGORIES.get("LC"),fold:It.FOLD_CATEGORIES.get("LC"),sign:1}:It.CATEGORIES.has(e)?{tab:It.CATEGORIES.get(e),fold:It.FOLD_CATEGORIES.get(e),sign:1}:It.SCRIPTS.has(e)?{tab:It.SCRIPTS.get(e),fold:It.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<W.MIN_FOLD||e>W.MAX_FOLD)return e;let t=e,n=e;for(e=W.simpleFold(e);e!==n;e=W.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===I.Op.EMPTY_MATCH)return null;if(e.op===I.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===I.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new I(I.Op.LITERAL);return n.flags=t,n.runes=U.stringToRunes(e),n}static parse(e,t){return new q(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=q.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=q.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new we(q.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&W.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==V.CODES._&&!U.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=V.CODES[0]&&e.peek()<=V.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===V.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===I.Op.LITERAL&&e.runes.length===1||e.op===I.Op.CHAR_CLASS||e.op===I.Op.ANY_CHAR_NOT_NL||e.op===I.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case I.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case I.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case I.Op.ANY_CHAR_NOT_NL:return t!==V.CODES[`
`];case I.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case I.Op.ANY_CHAR:break;case I.Op.ANY_CHAR_NOT_NL:q.matchRune(t,V.CODES[`
`])&&(e.op=I.Op.ANY_CHAR);break;case I.Op.CHAR_CLASS:{let n=new mr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===I.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case I.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=I.Op.CHAR_CLASS,e.runes=new mr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new we(q.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case V.CODES[1]:case V.CODES[2]:case V.CODES[3]:case V.CODES[4]:case V.CODES[5]:case V.CODES[6]:case V.CODES[7]:if(!e.more()||e.peek()<V.CODES[0]||e.peek()>V.CODES[7])break;case V.CODES[0]:{let s=n-V.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<V.CODES[0]||e.peek()>V.CODES[7]);i++)s=s*8+e.peek()-V.CODES[0],e.skip(1);return s}case V.CODES.x:{if(!e.more())break;if(n=e.pop(),n===V.CODES["{"]){let o=0,c=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===V.CODES["}"])break;let u=U.unhex(n);if(u<0||(c=c*16+u,c>W.MAX_RUNE))break e;o++}if(o===0)break e;return c}let s=U.unhex(n);if(!e.more())break;n=e.pop();let i=U.unhex(n);if(s<0||i<0)break;return s*16+i}case V.CODES.a:return V.CODES["\x07"];case V.CODES.f:return V.CODES["\f"];case V.CODES.n:return V.CODES[`
`];case V.CODES.r:return V.CODES["\r"];case V.CODES.t:return V.CODES["	"];case V.CODES.v:return V.CODES["\v"];default:if(n<=W.MAX_ASCII&&!U.isalnum(n))return n}throw new we(q.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new we(q.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?q.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===I.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new I(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>q.MAX_RUNES)throw new we(q.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>q.MAX_SIZE)throw new we(q.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===I.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(q.MAX_SIZE/this.repeats)?this.repeats=q.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(q.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,o=!1;for(let c=0;c<i.length;c++)t.has(i[c])||(n.push(i[c]),o=!0);o||(n.pop(),t.set(s,q.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case I.Op.LITERAL:n=e.runes.length;break;case I.Op.PLB:case I.Op.NLB:n=4+t.get(e.subs[0]);break;case I.Op.CAPTURE:case I.Op.STAR:n=2+t.get(e.subs[0]);break;case I.Op.PLUS:case I.Op.QUEST:n=1+t.get(e.subs[0]);break;case I.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case I.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case I.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>q.MAX_HEIGHT)throw new we(q.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<q.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,o=1,c=!1;for(let u=0;u<i.length;u++){let l=t.get(i[u]);l===void 0?(n.push(i[u]),c=!0):o<1+l&&(o=1+l)}c||(n.pop(),t.set(s,o))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!I.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~k.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~k.FOLD_CASE}else if(e.op===I.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&W.simpleFold(e.runes[0])===e.runes[2]&&W.simpleFold(e.runes[2])===e.runes[0]||e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&W.simpleFold(e.runes[0])===e.runes[1]&&W.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|k.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|k.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==I.Op.LITERAL||i.op!==I.Op.LITERAL||(s.flags&k.FOLD_CASE)!==(i.flags&k.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(I.Op.LITERAL);return n.flags=t,(t&k.FOLD_CASE)!==0&&(e=q.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=q.MAX_GROUP_DEPTH)throw new we(q.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(I.Op.LEFT_PAREN)}repeat(e,t,n,s,i,o){let c=this.flags;if((c&k.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=k.NON_GREEDY),o!==-1))throw new we(q.ERR_INVALID_REPEAT_OP,i.from(o));let u=this.stack.length;if(u===0)throw new we(q.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(I.isPseudoOp(l.op))throw new we(q.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=n,B.flags=c,B.subs=[l],this.stack[u-1]=B,this.checkLimits(B),e===I.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(B,1e3))throw new we(q.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),o=s.pop();if(i.op===I.Op.REPEAT){let c=i.max;if(c===0)continue;if(c<0&&(c=i.min),c>o)return!1;c>0&&(o=Math.trunc(o/c))}for(let c=0;c<i.subs.length;c++)n.push(i.subs[c]),s.push(o)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(I.Op.EMPTY_MATCH)):this.repush(this.collapse(e,I.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(I.Op.NO_MATCH)):this.repush(this.collapse(e,I.Op.ALTERNATE))}cleanAlt(e){e.op===I.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!mr.isClean(e.runes,e.runes.length))&&(e.runes=new mr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===W.MAX_RUNE?(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES[`
`]-1&&e.runes[2]===V.CODES[`
`]+1&&e.runes[3]===W.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===I.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===I.Op.CONCAT&&this.size!==null,s=t===I.Op.CONCAT&&this.height!==null,i=0,o=0,c=0;for(let d of e)c+=d.op===t?d.subs.length:1;let u=new Array(c).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(o=Math.max(o,this.calcHeight(d)-1)));for(let m=0;m<d.subs.length;m++)u[l++]=d.subs[m];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(o=Math.max(o,this.calcHeight(d))),u[l++]=d;let B=this.newRegexp(t);return B.subs=u,n&&this.size.set(B,Math.max(1,i)),s&&this.height.set(B,1+o),B}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=q.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=q.MAX_HEIGHT)throw new we(q.ERR_NESTING_DEPTH);let l=this.hoist(s,I.Op.ALTERNATE);n=q.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=q.factorRound4(n.array,i);let o=n.array.slice(0,i);if(t.length===0)return o;let c=this.alternation(n.alt,o);n=t.pop();let u=this.newRegexp(I.Op.CONCAT);u.subs=[n.prefix,c],n.prefix=null,n.array[n.lenout++]=u}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,o=0;if(n<e.lensub){let u=t[n];if(u.op===I.Op.CONCAT&&u.subs.length>0&&(u=u.subs[0]),u.op===I.Op.LITERAL&&(s=u.runes,i=u.runes.length,o=u.flags&k.FOLD_CASE),o===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let c=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let u=this.newRegexp(I.Op.LITERAL);u.flags=e.strflags,u.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=u,c=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=o,c!==null)return e.i++,c}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=q.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(q.isCharClass(e.first)||e.first.op===I.Op.REPEAT&&e.first.min===e.first.max&&q.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let o=e.start;o<n;o++){let c=o!==e.start;t[o]=this.removeLeadingRegexp(t[o],c),this.forgetLimits(t[o])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&q.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let o=n;for(let u=n+1;u<i;u++){let l=e[o],B=e[u];(l.op<B.op||l.op===B.op&&(l.runes!==null?l.runes.length:0)<(B.runes!==null?B.runes.length:0))&&(o=u)}let c=e[n];e[n]=e[o],e[o]=c;for(let u=n+1;u<i;u++)q.mergeCharClass(e[n],e[u]),this.reuse(e[u]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===I.Op.EMPTY_MATCH&&e[s+1].op===I.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===I.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===I.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=I.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(I.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&k.LITERAL)!==0)return q.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new hb(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case V.CODES["("]:if((this.flags&k.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&k.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case V.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case V.CODES[")"]:this.parseRightParen(),s.skip(1);break;case V.CODES["^"]:(this.flags&k.ONE_LINE)!==0?this.op(I.Op.BEGIN_TEXT):this.op(I.Op.BEGIN_LINE),s.skip(1);break;case V.CODES.$:(this.flags&k.ONE_LINE)!==0?this.op(I.Op.END_TEXT).flags|=k.WAS_DOLLAR:this.op(I.Op.END_LINE),s.skip(1);break;case V.CODES["."]:(this.flags&k.DOT_NL)!==0?this.op(I.Op.ANY_CHAR):this.op(I.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case V.CODES["["]:this.parseClass(s);break;case V.CODES["*"]:case V.CODES["+"]:case V.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case V.CODES["*"]:o=I.Op.STAR;break;case V.CODES["+"]:o=I.Op.PLUS;break;case V.CODES["?"]:o=I.Op.QUEST}this.repeat(o,t,n,i,s,e);break}case V.CODES["{"]:{let o=s.pos(),c=q.parseRepeat(s);if(c<0){s.rewindTo(o),this.literal(s.pop());break}i=o,t=c>>16,n=(c&W.MAX_BMP)<<16>>16,this.repeat(I.Op.REPEAT,t,n,i,s,e);break}case V.CODES["\\"]:{let o=s.pos();if(s.skip(1),(this.flags&k.PERL_X)!==0&&s.more())switch(s.pop()){case V.CODES.A:this.op(I.Op.BEGIN_TEXT);break e;case V.CODES.b:this.op(I.Op.WORD_BOUNDARY);break e;case V.CODES.B:this.op(I.Op.NO_WORD_BOUNDARY);break e;case V.CODES.C:throw new we(q.ERR_INVALID_ESCAPE,"\\C");case V.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let m=l.codePointAt(d);this.literal(m),d+=U.charCount(m)}break e}case V.CODES.z:this.op(I.Op.END_TEXT);break e;default:s.rewindTo(o)}else s.rewindTo(o);let c=this.newRegexp(I.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new mr;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new mr;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(o),this.reuse(c),this.literal(q.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new we(q.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let c=n.charAt(2)==="P"?4:3,u=n.indexOf(">");if(u<0)throw new we(q.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(c,u);if(e.skipString(l),e.skip(c+1),!q.isValidCaptureName(l))throw new we(q.ERR_INVALID_NAMED_CAPTURE,n.substring(0,u+1));let B=this.leftParen();if(B.cap=++this.numCap,this.namedGroups[l])throw new we(q.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,o=!1;e:for(;e.more();){let c=e.pop();switch(c){case V.CODES.i:s|=k.FOLD_CASE,o=!0;break;case V.CODES.m:s&=~k.ONE_LINE,o=!0;break;case V.CODES.s:s|=k.DOT_NL,o=!0;break;case V.CODES.U:s|=k.NON_GREEDY,o=!0;break;case V.CODES["-"]:if(i<0)break e;i=-1,s=~s,o=!1;break;case V.CODES[":"]:case V.CODES[")"]:if(i<0){if(!o)break e;s=~s}c===V.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new we(q.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(I.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===I.Op.VERTICAL_BAR&&q.isCharClass(this.stack[e-1])&&q.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return q.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===I.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new we(q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==I.Op.LEFT_PAREN)throw new we(q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(q.hasCapture(e))throw new we(q.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=I.Op.PLB:t.op=I.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=I.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&k.PERL_X)===0||!e.more()||e.pop()!==V.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=CE.has(s)?CE.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&k.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let o=OE.has(i)?OE.get(i):null;if(o===null)throw new we(q.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&k.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&k.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===V.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new we(q.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==V.CODES["{"])o=U.runeToString(i);else{let B=e.rest(),d=B.indexOf("}");if(d<0)throw e.rewindTo(n),new we(q.ERR_INVALID_CHAR_RANGE,e.rest());o=B.substring(0,d),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===V.CODES["^"]&&(s=0-s,o=o.substring(1));let c=q.unicodeTable(o);if(c===null)throw new we(q.ERR_INVALID_CHAR_RANGE,e.from(n));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&k.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let B=new mr().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(I.Op.CHAR_CLASS);n.flags=this.flags;let s=new mr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&k.CLASS_NL)===0&&s.appendRange(V.CODES[`
`],V.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==V.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&k.PERL_X)===0&&!o){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new we(q.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=q.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=q.parseClassChar(e,t),l<u)throw new we(q.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&k.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},M(q,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),M(q,"ERR_INVALID_CHAR_RANGE","invalid character class range"),M(q,"ERR_INVALID_ESCAPE","invalid escape sequence"),M(q,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),M(q,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),M(q,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),M(q,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),M(q,"ERR_MISSING_BRACKET","missing closing ]"),M(q,"ERR_MISSING_PAREN","missing closing )"),M(q,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),M(q,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),M(q,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),M(q,"ERR_UNEXPECTED_PAREN","unexpected )"),M(q,"ERR_NESTING_DEPTH","expression nests too deeply"),M(q,"ERR_LARGE","expression too large"),M(q,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),M(q,"MAX_HEIGHT",1e3),M(q,"MAX_GROUP_DEPTH",250),M(q,"MAX_SIZE",1398101),M(q,"MAX_RUNES",33554432),M(q,"ANY_TABLE",new C(new Uint32Array([0,W.MAX_RUNE,1]))),M(q,"ASCII_TABLE",new C(new Uint32Array([0,127,1]))),M(q,"ASCII_FOLD_TABLE",new C(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),q),Bb=new Int32Array([0,V.CODES[`
`]-1,V.CODES[`
`]+1,W.MAX_RUNE]),FE=new Int32Array([0,W.MAX_RUNE]),Yc=class{constructor(r=0,e=new zt,t=!1){this.i=r,this.out=e,this.nullable=t}},En,JE=(En=class{static compileRegexp(e){let t=new En,n=t.compile(e);return t.prog.patch(n.out,t.newInst(P.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new En;if(e.length===0)return t.prog.start=t.newInst(P.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let o=t.compile(e[i]),c=t.newInst(P.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(o.out,c.i),n.push(o.i)}let s=n[0];for(let i=1;i<n.length;i++){let o=t.newInst(P.ALT),c=t.prog.getInst(o.i);c.out=s,c.arg=n[i],s=o.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new lb,this.maxInst=eu.MAX_SIZE+En.FIXED_INSTS,this.newInst(P.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Lo(`${eu.ERR_LARGE}: the program needs more than ${this.maxInst-En.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Yc(this.prog.numInst()-1,new zt,!0)}nop(){let e=this.newInst(P.NOP);return e.out=new zt(e.i<<1,e.i<<1),e}fail(){return new Yc}cap(e){let t=this.newInst(P.CAPTURE);return t.out=new zt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Yc(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(P.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(P.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new zt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new zt(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(P.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new zt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new zt(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Yc(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(P.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new zt(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(P.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=k.FOLD_CASE,(e.length!==1||W.simpleFold(e[0])===e[0])&&(t&=~k.FOLD_CASE),s.arg=t,n.out=new zt(n.i<<1,n.i<<1),(t&k.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=P.RUNE1:e.length===2&&e[0]===0&&e[1]===W.MAX_RUNE?s.op=P.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===V.CODES[`
`]-1&&e[2]===V.CODES[`
`]+1&&e[3]===W.MAX_RUNE&&(s.op=P.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(P.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(FE,0),o=this.star(i,!0),c=this.cat(o,e);this.prog.patch(c.out,s.i);let u=this.newInst(P.LB_CHECK);return this.prog.getInst(u.i).arg=n,this.prog.lbStarts.push(c.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),u.out=new zt(u.i<<1,u.i<<1),u}compile(e){return vB.walk(e,this.walker)}leaf(e){switch(e.op){case I.Op.NO_MATCH:return this.fail();case I.Op.EMPTY_MATCH:return this.nop();case I.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case I.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case I.Op.ANY_CHAR_NOT_NL:return this.rune(Bb,0);case I.Op.ANY_CHAR:return this.rune(FE,0);case I.Op.BEGIN_LINE:return this.empty(U.EMPTY_BEGIN_LINE);case I.Op.END_LINE:return this.empty(U.EMPTY_END_LINE);case I.Op.BEGIN_TEXT:return this.empty(U.EMPTY_BEGIN_TEXT);case I.Op.END_TEXT:return this.empty(U.EMPTY_END_TEXT);case I.Op.WORD_BOUNDARY:return this.empty(U.EMPTY_WORD_BOUNDARY);case I.Op.NO_WORD_BOUNDARY:return this.empty(U.EMPTY_NO_WORD_BOUNDARY);case I.Op.CONCAT:case I.Op.ALTERNATE:return this.nop();default:throw new Lo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{result:void 0,sub:null};case I.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Lo("regexp: unhandled case in compile")}}child(e,t,n){e.op===I.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===I.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:return this.lookBehind(t.sub,e.lb);case I.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case I.Op.STAR:return this.star(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.PLUS:return this.plus(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.QUEST:return this.quest(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.CONCAT:case I.Op.ALTERNATE:return t.f;default:throw new Lo("regexp: unhandled case in compile")}}},M(En,"FIXED_INSTS",2),En),je,zE=(je=class{static simplify(e){return e===null?null:vB.walk(e,je.WALKER)}static leaf(e){if(e.op===I.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new I(I.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===W.MAX_RUNE)return new I(I.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES[`
`]-1&&e.runes[2]===V.CODES[`
`]+1&&e.runes[3]===W.MAX_RUNE)return new I(I.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{result:void 0,subs:null,sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case I.Op.REPEAT:return e.min===0&&e.max===0?{result:new I(I.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===I.Op.CONCAT){if(n.op===I.Op.NO_MATCH){t.result=new I(I.Op.NO_MATCH);return}if(n.op===I.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===I.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===I.Op.NO_MATCH){t.changed=!0;return}if(n.op===I.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case I.Op.CONCAT:case I.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new I(e.op===I.Op.CONCAT?I.Op.EMPTY_MATCH:I.Op.NO_MATCH);if(n.length===1)return n[0];let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return je.simplify1(e.op,e.flags,t.sub,e);case I.Op.REPEAT:return je.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return je.simplify1(I.Op.STAR,e.flags,t,null);if(e.min===1)return je.simplify1(I.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(je.simplify1(I.Op.PLUS,e.flags,t,null)),je.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=je.simplify1(I.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=je.simplify1(I.Op.QUEST,e.flags,je.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?je.concat(n):new I(I.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===I.Op.NO_MATCH)return new I(I.Op.NO_MATCH);if(i.op!==I.Op.EMPTY_MATCH){if(i.op===I.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new I(I.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new I(I.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===I.Op.EMPTY_MATCH)return n;if(n.op===I.Op.NO_MATCH)return e===I.Op.PLUS?n:new I(I.Op.EMPTY_MATCH);if(e===n.op&&(t&k.NON_GREEDY)===(n.flags&k.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&k.NON_GREEDY)===(t&k.NON_GREEDY)&&n===s.subs[0])return s;let i=new I(e);return i.flags=t,i.subs=[n],i}},M(je,"WALKER",{leaf:e=>je.leaf(e),enter:e=>je.enter(e),child:(e,t,n,s)=>je.child(e,t,n,s),leave:(e,t)=>je.leave(e,t)}),je),fb=class ns{static initTest(e){let t=ns.compile(e),n=new ns(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return ns.compileImpl(e,k.PERL,!1)}static compilePOSIX(e){return ns.compileImpl(e,k.POSIX,!0)}static compileImpl(e,t,n){let s=eu.parse(e,t),i=s.maxCap(),o=s.namedGroups,c=ub.build(s);s=zE.simplify(s);let u=JE.compileRegexp(s),l=new ns(e,u,i,n);l.prefilter=c.type===le.Type.NONE?null:c;let[B,d]=u.prefix();return l.prefixComplete=B,l.prefix=d,l.prefixUTF8=U.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=o,l}static match(e,t){return ns.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=TB.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new AB(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===k.ANCHOR_START||n===k.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1,c=e.prefixLength(this);if(n===k.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,o=i+c}else if(n===k.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,o=c}else if(n===k.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=c}else if(n===k.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,o=t+c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=o,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new Y0(this.prog):null}createPrefilterState(){return this.prefilter!==null?new cb(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,o=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===k.UNANCHORED&&(t===0||o!==null)&&!this.prefilter.eval(e,t,o))return null;if(this.onepass!==null)return TB.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=$c.maxBitStateLen(this.prog)?$c.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let c=this.dfa.match(e,t,n);if(c!==null)return c?[]:null;if(e.endPos()<=$c.maxBitStateLen(this.prog))return $c.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let o=this.get();o||(o=jE.fromRE2(this)),o.init(s);let c=o.match(e,t,n,i)?o.submatches():null;return this.put(o),c}match(e){return this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,o=null){return e instanceof os||(U.isByteArray(e)?e=rs.utf8(e):e=rs.utf16(e)),this.matchMachineInput(e,t,n,s,i,o)}submatches(e,t,n,s,i,o,c=null){let u=e.isUTF16Encoding()?Te.fromUTF16(e.asCharSequence(),0,n,s):Te.fromUTF8(e.asBytes(),0,n,s),l=i===k.ANCHOR_BOTH?i:k.ANCHOR_POS;return this.executeEngine(u,t,l,2*o,c)}matchMachineInput(e,t,n,s,i,o=null,c=null){if(t>n)return[!1,null];let u=e.isUTF16Encoding()?Te.fromUTF16(e.asCharSequence(),0,n):Te.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(u,t,s,2*i,o,c);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,o="",c=Te.fromUTF16(e),u=this.createLookbehindState(),l=this.createPrefilterState(),B=0;for(;i<=e.length;){let d=this.executeEngine(c,i,k.UNANCHORED,2,u,l);if(d===null||d.length===0)break;o+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(o+=t(e.substring(d[0],d[1])),B++),s=d[1];let m=c.step(i)&7;if(i+m>d[1]?i+=m:i+1>d[1]?i++:i=d[1],B>=n)break}return o+=e.substring(s),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let o=0,c=0,u=-1,l=this.createLookbehindState(),B=this.createPrefilterState();for(;c<t&&o<=i;){let d=this.executeEngine(e,o,k.UNANCHORED,this.prog.numCap,l,B);if(d===null||d.length===0)break;let m=!0;if(d[1]===o){d[0]===u&&(m=!1);let _=e.step(o);_<0?o=i+1:o+=_&7}else o=d[1];u=d[1],m&&(s.push(n(this.pad(d))),c++)}return s}findUTF8(e){let t=this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Te.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Te.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Te.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Te.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Te.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.slice(s[2*o],s[2*o+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Te.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Te.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.substring(s[2*o],s[2*o+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Te.fromUTF16(e),t);return n.length===0?null:n}},Pt,PP=(Pt=class{constructor(e=Pt.UNANCHORED,t=0,n=8388608){if(![Pt.UNANCHORED,Pt.ANCHOR_START,Pt.ANCHOR_BOTH].includes(e))throw new GE("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(U.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:U.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=k.PERL;(t&ct.DISABLE_UNICODE_GROUPS)!==0&&(s&=~k.UNICODE_GROUPS),(t&ct.LOOKBEHINDS)!==0&&(s|=k.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Lo("Cannot add patterns after compile");U.checkPattern(e),e=U.toText(e);let t=e;(this.jsFlags&ct.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&ct.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&ct.MULTILINE)!==0&&(t=`(?m)${t}`);let n=eu.parse(t,this.re2Flags);return this.regexps.push(zE.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=JE.compileSet(this.regexps),this.dfa=new AB(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=U.isByteArray(e)?Te.fromUTF8(e):Te.fromUTF16(e),n=k.UNANCHORED;this.anchor===Pt.ANCHOR_START?n=k.ANCHOR_START:this.anchor===Pt.ANCHOR_BOTH&&(n=k.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=jE.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},M(Pt,"UNANCHORED",k.UNANCHORED),M(Pt,"ANCHOR_START",k.ANCHOR_START),M(Pt,"ANCHOR_BOTH",k.ANCHOR_BOTH),Pt),WE=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],db=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=W.MAX_RUNE&&e.push([t,W.MAX_RUNE]),e},Xc=r=>`\\x{${r.toString(16).toUpperCase()}}`,QE=r=>r.map(([e,t])=>e===t?Xc(e):`${Xc(e)}-${Xc(t)}`).join(""),LE=QE(WE),pb=QE(db(WE)),gb="[^\\n\\r\\x{2028}\\x{2029}]",mb="unsupported named backreference",kE="unsupported class set syntax of the v flag",Cb=class Mn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Mn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let o=t;o<e.length;o++){let c=e[o];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!U.isString(e))return e;e=U.toText(e);let o="",c=!1,u=e.length;u===0&&(o="(?:)",c=!0);let l=!1,B=0,d=[],m=!1,_=null,g=0;for(;g<u;){let O=e[g];if(O==="\\"){if(g+1<u)switch(O=e[g+1],O){case"\\":o+="\\\\",g+=2;continue;case"c":if(g+2<u){let X=e[g+2].charCodeAt(0);if(X>=65&&X<=90||X>=97&&X<=122){let ue=X%32;o+="\\x",o+=(ue>>4).toString(16).toUpperCase(),o+=(ue&15).toString(16).toUpperCase(),g+=3,c=!0;continue}}o+="c",g+=2,c=!0;continue;case"u":if(g+2<u)if(e[g+2]==="{"){let X=g+3,ue=!1,Me=!1;for(;X<u;){let Ie=e[X];if(Ie==="}"){Me=!0;break}if(!Mn.isHexadecimal(Ie))break;ue=!0,X++}if(Me&&ue){o+="\\x",g+=2,c=!0;continue}}else{let X=Mn.unicodeEscapeAt(e,g);if(X>=0){let ue=X>=55296&&X<=56319?Mn.unicodeEscapeAt(e,g+6):-1;ue>=56320&&ue<=57343?(o+=Xc((X-55296<<10)+(ue-56320)+65536),g+=12):(o+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),c=!0;continue}}o+="u",g+=2,c=!0;continue;case"x":{let X=!1;if(g+2<u&&e[g+2]==="{"){let ue=g+3,Me=!1,Ie=!1;for(;ue<u;){let b=e[ue];if(b==="}"){Ie=!0;break}if(!Mn.isHexadecimal(b))break;Me=!0,ue++}Ie&&Me&&(X=!0)}else g+3<u&&Mn.isHexadecimal(e[g+2])&&Mn.isHexadecimal(e[g+3])&&(X=!0);X?(o+="\\x",g+=2):(o+="x",g+=2,c=!0);continue}case"s":case"S":{l?(o+=O==="s"?LE:pb,g+=2,e[g]==="-"&&!i&&(o+="\\-",g+=1)):(o+=(O==="s"?"[":"[^")+LE+"]",g+=2),c=!0;continue}case"k":if(!l&&_===null){let X=e[g+2]==="<"?e.indexOf(">",g+3):-1;_=X<0?"\\k":e.substring(g,X+1)}o+="k",g+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+O,g+=2;continue;default:{if(O==="q"&&l&&i)throw new we(kE,e.substring(B));let X=e.codePointAt(g+1);if(X>=48&&X<=57||X>=65&&X<=90||X>=97&&X<=122){let ue=U.charCount(X);o+=e.substring(g+1,g+1+ue),g+=ue+1,c=!0}else{o+="\\";let ue=U.charCount(X);o+=e.substring(g+1,g+1+ue),g+=ue+1}continue}}}else if(O==="/"){o+="\\/",g+=1,c=!0;continue}else if(O==="."&&!l&&n&&!s){o+=gb,g+=1,c=!0;continue}else{if(l&&i&&(O==="["||(O==="-"||O==="&")&&e[g+1]===O))throw new we(kE,e.substring(B));if(l&&O==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){o+="\\-",g+=1,c=!0;continue}else if(O==="["){if(!l&&e[g+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",g+=2,c=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){o+="[\\x00-\\x{10FFFF}]",g+=3,c=!0;continue}l||(B=g),l=!0}else if(O==="]")l=!1;else if(!l&&O==="("){if(d.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<u&&!"=!>)".includes(e[g+3])){m=!0,o+="(?P<",g+=3,c=!0;continue}s=Mn.dotAllInGroup(e,g+2,s)}}else!l&&O===")"&&d.length>0&&(s=d.pop())}let j=e.codePointAt(g),Z=U.charCount(j);o+=e.substring(g,g+Z),g+=Z}if(m&&_!==null)throw new we(mb,_);let N=c?o:e;return t.length>0?`(?${t})${N}`:N}},VE=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},We,tu=(We=class{static quote(e){return U.quoteMeta(e)}static quoteReplacement(e,t=!1){return uE.quoteReplacement(e,t)}static translateRegExp(e){return Cb.translate(e)}static compile(e,t=0){U.checkPattern(e),U.checkFlags(t),e=U.toText(e);let n=e;(t&We.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&We.DOTALL)!==0&&(n=`(?s)${n}`),(t&We.MULTILINE)!==0&&(n=`(?m)${n}`);let s=k.PERL;(t&We.DISABLE_UNICODE_GROUPS)!==0&&(s&=~k.UNICODE_GROUPS),(t&We.LOOKBEHINDS)!==0&&(s|=k.LOOKBEHIND);let i=new We(e,t);return i.re2Input=fb.compileImpl(n,s,(t&We.LONGEST_MATCH)!==0),i}static matches(e,t){return We.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new We(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return U.isByteArray(e)&&(e=rs.utf8(e)),new uE(this,e)}test(e){return U.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=U.isByteArray(e)?Te.fromUTF8(e):Te.fromUTF16(e);return this.re2Input.executeEngine(t,0,k.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?VE(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:U.typeName(t)}`);let n=this.matcher(e),s=[],i=0,o=0;for(;n.find();){if(o===0&&n.end()===0){o=n.end();continue}if(t>0&&s.length===t-1)break;if(o===n.start()){if(t===0){i+=1,o=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(o,n.start())),o=n.end()}if(t===0&&o!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(o,n.inputLength()))}return(t!==0||s.length===0&&!(o===n.inputLength()&&o>0))&&s.push(n.substring(o,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield VE(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}},M(We,"CASE_INSENSITIVE",ct.CASE_INSENSITIVE),M(We,"DOTALL",ct.DOTALL),M(We,"MULTILINE",ct.MULTILINE),M(We,"DISABLE_UNICODE_GROUPS",ct.DISABLE_UNICODE_GROUPS),M(We,"LONGEST_MATCH",ct.LONGEST_MATCH),M(We,"LOOKBEHINDS",ct.LOOKBEHINDS),We);/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fi="13.5.0";function F_(r){Fi=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fs=new Br("@firebase/firestore");function Xs(){return fs.logLevel}function Q(r,...e){if(fs.logLevel<=fe.DEBUG){let t=e.map(Rp);fs.debug(`Firestore (${Fi}): ${r}`,...t)}}function zn(r,...e){if(fs.logLevel<=fe.ERROR){let t=e.map(Rp);fs.error(`Firestore (${Fi}): ${r}`,...t)}}function Zt(r,...e){if(fs.logLevel<=fe.WARN){let t=e.map(Rp);fs.warn(`Firestore (${Fi}): ${r}`,...t)}}function Rp(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function te(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,L_(r,n,t)}function L_(r,e,t){let n=`FIRESTORE (${Fi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw zn(n),new Error(n)}function ee(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||L_(e,s,n)}function oe(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eb(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=Eb(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function Be(r,e){return r<e?-1:r>e?1:0}function Qo(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return SB(s)===SB(i)?Be(s,i):SB(s)?1:-1}return Be(r.length,e.length)}var _b=55296,yb=57343;function SB(r){let e=r.charCodeAt(0);return e>=_b&&e<=yb}function ci(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ve=class r{constructor(e,t){this.comparator=e,this.root=t||In.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,In.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,In.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ri(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ri(this.root,e,this.comparator,!1)}getReverseIterator(){return new ri(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ri(this.root,e,this.comparator,!0)}},ri=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},In=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw te(43730,{key:this.key,value:this.value});if(this.right.isRed())throw te(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw te(27949);return e+(this.isRed()?0:1)}};In.EMPTY=null,In.RED=!0,In.BLACK=!1;In.EMPTY=new class{constructor(){this.size=0}get key(){throw te(57766)}get value(){throw te(16141)}get color(){throw te(16727)}get left(){throw te(29726)}get right(){throw te(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new In(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tt=class r{constructor(e){this.comparator=e,this.data=new Ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new hu(this.data.getIterator())}getIteratorFrom(e){return new hu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},hu=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},H=class extends St{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _n="__name__",Bu=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&te(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&te(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Be(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):Qo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return kn.fromString(e.substring(4,e.length-2))}},_e=class r extends Bu{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new H(F.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},wb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ot=class Zs extends Bu{construct(e,t,n){return new Zs(e,t,n)}static isValidIdentifier(e){return wb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Zs.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===_n}static keyField(){return new Zs([_n])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new H(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},o=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new H(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new H(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(n+=c,s++):(i(),s++)}if(i(),o)throw new H(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Zs(t)}static emptyPath(){return new Zs([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yt=class r{constructor(e){this.fields=e,e.sort(Ot.comparator)}static empty(){return new r([])}unionWith(e){let t=new tt(Ot.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ci(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ds(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Lr(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function k_(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function V_(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ne=class r{constructor(e){this.path=e}static fromPath(e){return new r(_e.fromString(e))}static fromName(e){return new r(_e.fromString(e).popFirst(5))}static empty(){return new r(_e.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&_e.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return _e.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new _e(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(r,e,t){if(!t)throw new H(F.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function U_(r,e,t,n){if(e===!0&&n===!0)throw new H(F.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function $E(r){if(!ne.isDocumentKey(r))throw new H(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function YE(r){if(ne.isDocumentKey(r))throw new H(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Ta(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function ba(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":te(12329,{type:typeof r})}function At(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new H(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=ba(r);throw new H(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function G_(r,e){if(e<=0)throw new H(F.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(r,e){let t={typeString:r};return e&&(t.value=e),t}function Aa(r,e){if(!Ta(r))throw new H(F.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,o=e[n].optional;if(!(n in r)){if(o)continue;t=`JSON missing required field: '${n}'`;break}let c=r[n];if(s&&typeof c!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new H(F.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XE=-62135596800,ZE=1e6,xe=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*ZE);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new H(F.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new H(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new H(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<XE)throw new H(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new H(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/ZE}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new H(F.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Be(this.nanoseconds,e.nanoseconds):Be(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Aa(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-XE;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};xe._jsonSchemaVersion="firestore/timestamp/1.0",xe._jsonSchema={type:ze("string",xe._jsonSchemaVersion),seconds:ze("number"),nanoseconds:ze("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fu=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Le=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new fu("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Be(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Le.EMPTY_BYTE_STRING=new Le("");var Db=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Wn(r){if(ee(!!r,39018),typeof r=="string"){let e=0,t=Db.exec(r);if(ee(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Pe(r.seconds),nanos:Pe(r.nanos)}}function Pe(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function un(r){return typeof r=="string"?Le.fromBase64String(r):Le.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var H_="server_timestamp",q_="__type__",j_="__previous_value__",K_="__local_write_time__";function va(r){return(r?.mapValue?.fields||{})[q_]?.stringValue===H_}function Sa(r){let e=r.mapValue.fields[j_];return va(e)?Sa(e):e}function ui(r){let e=Wn(r.mapValue.fields[K_].timestampValue);return new xe(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LB=class{constructor(e,t,n,s,i,o,c,u,l,B,d,m,_){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=d,this._customHeaders=m,this.grpcFlowControlWindow=_}},du="(default)",$o=class r{constructor(e,t){this.projectId=e,this.database=t||du}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===du}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function J_(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new H(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new $o(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ke=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,o=new Array(r.C).fill(0);for(let c=0;c<r.C;c++)o[c]=e[c+n];i&&(s+=this.F(o)),e=o,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,o=!0;for(;e>0;)e>=s&&(o?(this.W(n[i],t),o=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(o&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let o=0;o<n.length;o++)n[o]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let o=i-1;o>=0;o--)for(let c=i-1;c>=0;c--){let u=e[o]*s[c];n[c+o+1]=n[c+o+1]+(u&r.te)&0xffffffffffffffffn,n[c+o]=n[c+o]+(u>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)n[o-1]=n[o-1]+(n[o]>>32n)&0xffffffffffffffffn,n[o]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=n+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let o=1;o<n;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&r.te|e[o+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var st,si,kB,ou,au,Go;Ke.C=59,Ke.p=646456993,Ke.m=-646457032,Ke.M=0xccccccccccccd00,Ke.oe=0x8000000000000000n,Ke.H=2147483648,Ke.te=0x00000000ffffffffn,Ke._e=0xffffffff00000000n,Ke.N=Math.log(10)/Math.log(2),Ke.B=1/Math.log(2),Ke.q=2147483647,Ke.S=0xffffffffn,Ke.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Ke.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ae=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Ke.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===rt(r,st,"f",si)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===rt(r,st,"f",si)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+rt(r,st,"m",kB).call(r,this.u)+rt(r,st,"m",kB).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let o=Ke.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new r(e<0,rt(r,st,"m",Go).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,o=!1;for(e[n]==="-"?(o=!0,n++):e[n]==="+"&&n++;rt(r,st,"m",ou).call(r,e,n);)t[s++]=rt(r,st,"m",au).call(r,e,n++);if(e[n]==="."){let u=++n;for(;rt(r,st,"m",ou).call(r,e,n);)t[s++]=rt(r,st,"m",au).call(r,e,n++);i=u-n}if(e[n]==="e"||e[n]==="E"){let u=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let B=n;for(;rt(r,st,"m",ou).call(r,e,n);)if(u=10*u+rt(r,st,"m",au).call(r,e,n++),n-B>9)throw new Error("Exponent too large "+e);if(n===B)throw new Error("Invalid number "+e);i+=u*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let c=Ke.A(t.slice(0,s),i);return new r(o,c.exponent,c.u,c.l)}};st=Ae,kB=function(e){return e.toString(16).padStart(16,"0")},ou=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},au=function(e,t){return e.codePointAt(t)-48},Go=function(e){return e+Ke.q},si={value:Number(Ke.S)},Ae.he=new Ae(!1,0,0n,0n),Ae.Te=new Ae(!0,0,0n,0n),Ae.NaN=new Ae(!1,rt(Ae,st,"f",si),1n<<63n,0n),Ae.le=new Ae(!0,rt(Ae,st,"f",si),0n,0n),Ae.Ee=new Ae(!1,rt(Ae,st,"f",si),0n,0n),new Ae(!0,rt(Ae,st,"m",Go).call(Ae,63),0n,0n),new Ae(!1,rt(Ae,st,"m",Go).call(Ae,0),0n,0n),new Ae(!0,rt(Ae,st,"m",Go).call(Ae,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pp=-1;function Ra(r){return r==null}function li(r){return r===0&&1/r==-1/0}function Ib(r){return typeof r=="number"&&Number.isInteger(r)&&!li(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function z_(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rl="__type__",sl="__vector__",ps="value",Tb="server_timestamp",Np="__min__",Pa="__max__",yn="__regex__",hi="pattern",Bi="options",gs="__oid__",kr="__int__",Qn="__decimal128__",Gn="__request_timestamp__",Yo="seconds",Xo="increment",fi="__binary__",di={nullValue:"NULL_VALUE"},nu={mapValue:{fields:{__type__:{stringValue:Pa}}}},_N={mapValue:{fields:{[rl]:{stringValue:sl},[ps]:{arrayValue:{}}}}},yN={mapValue:{fields:{[Np]:{nullValue:"NULL_VALUE"}}}},wN={mapValue:{fields:{[Pa]:{nullValue:"NULL_VALUE"}}}},DN={mapValue:{fields:{[gs]:{stringValue:""}}}},IN={mapValue:{fields:{[Gn]:{mapValue:{fields:{[Yo]:{integerValue:0},[Xo]:{integerValue:0}}}}}}},TN={mapValue:{fields:{[yn]:{mapValue:{fields:{[hi]:{stringValue:""},[Bi]:{stringValue:""}}}}}}},pe,Qt;(Qt=pe||(pe={})).Pe="regexValue",Qt.Ie="bsonObjectIdValue",Qt.Re="int32Value",Qt.Ae="decimal128Value",Qt.Ve="bsonTimestampValue",Qt.de="bsonBinaryValue",Qt.fe="minKeyValue",Qt.me="maxKeyValue",Qt.pe="maxValue",Qt.ge="vectorValue",Qt.ye="serverTimestampValue",Qt.we="regularMapValue";var e_={[sl]:pe.ge,[Pa]:pe.pe,[Tb]:pe.ye},W_={[yn]:pe.Pe,[gs]:pe.Ie,[kr]:pe.Re,[Qn]:pe.Ae,[Gn]:pe.Ve,[fi]:pe.de,[Np]:pe.fe,[Pa]:pe.me},bb=new Set(Object.values(W_)),xt={booleanValue:!0},ot={booleanValue:!1};function Ye(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return te(28295,{value:r});switch(Op(r)){case pe.ye:return 6;case pe.pe:return 9007199254740991;case pe.ge:return 14;case pe.Pe:return 12;case pe.Ie:return 10;case pe.Re:case pe.Ae:return 3;case pe.Ve:return 5;case pe.de:return 8;case pe.fe:return 1;case pe.me:return 16;default:return 15}}function en(r,e,t){if(r===e)return!0;let n=Ye(r);if(n!==Ye(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return ui(r).isEqual(ui(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let c=Wn(i.timestampValue),u=Wn(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,o){return X_(i,o)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,o){return Pe(i.geoPointValue.latitude)===Pe(o.geoPointValue.latitude)&&Pe(i.geoPointValue.longitude)===Pe(o.geoPointValue.longitude)})(r,e);case 3:return(function(i,o,c){if(tn(i)&&tn(o))return $_(i,o)===0;if("integerValue"in i&&"integerValue"in o||Tr(i)&&Tr(o))return ea(i)===ea(o);let u,l;if("doubleValue"in i&&"doubleValue"in o)u=Pe(i.doubleValue),l=Pe(o.doubleValue);else{if(!c?.be)return!1;u=Pe(i.integerValue??i.doubleValue),l=Pe(o.integerValue??o.doubleValue)}return u===l?!!c?.Se||li(u)===li(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(r,e,t);case 13:return ci(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>en(s,i,t));case 14:case 15:return(function(i,o,c){let u=i.mapValue.fields||{},l=o.mapValue.fields||{};if(ds(u)!==ds(l))return!1;for(let B in u)if(u.hasOwnProperty(B)&&(l[B]===void 0||!en(u[B],l[B],c)))return!1;return!0})(r,e,t);case 5:return Y_(r,e)===0;case 12:return Z_(r,e)===0;case 10:return ey(r,e)===0;default:return te(52216,{left:r})}}function Zo(r,e){return(r.values||[]).find(t=>en(t,e))!==void 0}function Ft(r,e){if(r===e)return 0;let t=Ye(r),n=Ye(e);if(t!==n)return Be(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Be(r.booleanValue,e.booleanValue);case 3:return ta(r,e);case 4:return n_(r.timestampValue,e.timestampValue);case 6:return n_(ui(r),ui(e));case 7:return Qo(r.stringValue,e.stringValue);case 8:return X_(r,e);case 9:return(function(i,o){let c=i.split("/"),u=o.split("/");for(let l=0;l<c.length&&l<u.length;l++){let B=Be(c[l],u[l]);if(B!==0)return B}return Be(c.length,u.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,o){let c=Be(Pe(i.latitude),Pe(o.latitude));return c!==0?c:Be(Pe(i.longitude),Pe(o.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return r_(r.arrayValue,e.arrayValue);case 14:return(function(i,o){let c=i.fields||{},u=o.fields||{},l=c[ps]?.arrayValue,B=u[ps]?.arrayValue,d=Be(l?.values?.length||0,B?.values?.length||0);return d!==0?d:r_(l,B)})(r.mapValue,e.mapValue);case 15:return(function(i,o){if(i===nu.mapValue&&o===nu.mapValue)return 0;if(i===nu.mapValue)return 1;if(o===nu.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=o.fields||{},B=Object.keys(l);u.sort(),B.sort();for(let d=0;d<u.length&&d<B.length;++d){let m=Qo(u[d],B[d]);if(m!==0)return m;let _=Ft(c[u[d]],l[B[d]]);if(_!==0)return _}return Be(u.length,B.length)})(r.mapValue,e.mapValue);case 5:return Y_(r,e);case 12:return Z_(r,e);case 10:return ey(r,e);default:throw te(23264,{ve:t})}}function ea(r){let e;return e=Tr(r)?r.mapValue.fields[kr].integerValue:r.integerValue||r.doubleValue,Pe(e)}function Q_(r){return r.mapValue.fields[Qn].stringValue}function ta(r,e){if(tn(r)||tn(e))return $_(r,e);let t=ea(r),n=ea(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:Be(t,n)}function $_(r,e){let t=t_(r),n=t_(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function t_(r){return tn(r)?Ae.fromString(Q_(r)):Ae.fromNumber(ea(r))}function n_(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Be(r,e);let t=Wn(r),n=Wn(e),s=Be(t.seconds,n.seconds);return s!==0?s:Be(t.nanos,n.nanos)}function r_(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Ft(t[s],n[s]);if(i!==void 0&&i!==0)return i}return Be(t.length,n.length)}function Y_(r,e){let t=r.mapValue.fields?.[Gn].mapValue?.fields?.[Yo],n=e.mapValue.fields?.[Gn].mapValue?.fields?.[Yo],s=r.mapValue.fields?.[Gn].mapValue?.fields?.[Xo],i=e.mapValue.fields?.[Gn].mapValue?.fields?.[Xo],o=ta(t,n);return o!==0?o:ta(s,i)}function s_(r){if("bytesValue"in r)return{subtype:0,bytes:un(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[fi],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=un(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],o=s.slice(1);return{subtype:i,bytes:Le.fromUint8Array(o)}}function X_(r,e){let t=s_(r),n=s_(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function Z_(r,e){let t=r.mapValue.fields,n=t?.[yn]?.mapValue?.fields?.[hi]?.stringValue??"",s=t?.[yn]?.mapValue?.fields?.[Bi]?.stringValue??"",i=e.mapValue.fields,o=i?.[yn]?.mapValue?.fields?.[hi]?.stringValue??"",c=i?.[yn]?.mapValue?.fields?.[Bi]?.stringValue??"",u=Qo(n,o);return u!==0?u:Be(s,c)}function ey(r,e){return Qo(r.mapValue.fields?.[gs]?.stringValue??"",e.mapValue.fields?.[gs]?.stringValue??"")}function pi(r){return VB(r)}function VB(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=Wn(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return un(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return ne.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=VB(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let o of n)i?i=!1:s+=",",s+=`${o}:${VB(t.fields[o])}`;return s+"}"})(r.mapValue):te(61005,{value:r})}function pu(r){switch(Ye(r)){case 0:case 2:return 4;case 3:return tn(r)?16:8;case 4:case 11:return 16;case 6:let e=Sa(r);return e?16+pu(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?un(r.bytesValue).approximateByteSize():i_(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+pu(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return i_(r.mapValue);default:throw te(13486,{value:r})}}function i_(r){let e=0;return Lr(r.fields,(t,n)=>{e+=t.length+pu(n)}),e}function Na(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function wn(r){return!!r&&"integerValue"in r}function Dn(r){return!!r&&"doubleValue"in r}function tn(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return ds(e)===1&&e[Qn]&&!!e[Qn].stringValue}function Tr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return ds(e)===1&&e[kr]?.integerValue!==void 0}function $n(r){return wn(r)||Dn(r)||!!r&&Tr(r)||!!r&&tn(r)}function gi(r){return!!r&&"arrayValue"in r}function Gt(r){return!!r&&"nullValue"in r}function at(r){return!(!Dn(r)||!isNaN(Number(r.doubleValue)))||!(!tn(r)||Q_(r)!=="NaN")}function ls(r){return!!r&&"mapValue"in r}function Op(r){if(!r.mapValue?.fields)return pe.we;let e=r.mapValue.fields,t=e[rl]?.stringValue;if(t&&e_[t])return e_[t];if(ds(e)===1){let n=Object.keys(e);return W_[n[0]]??pe.we}return pe.we}function MB(r){return(r?.mapValue?.fields||{})[rl]?.stringValue===sl}function UB(r){return(r?.mapValue?.fields||{})[ps]?.arrayValue}function Ho(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return Lr(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Ho(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ho(r.arrayValue.values[t]);return e}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ct=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!ls(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ho(t)}setAll(e){let t=Ot.emptyPath(),n={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,s),n={},s=[],t=c.popLast()}o?n[c.lastSegment()]=Ho(o):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());ls(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return en(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];ls(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){Lr(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(Ho(this.value))}};function ty(r){let e=[];return Lr(r.fields,(t,n)=>{let s=new Ot([t]);if(ls(n)&&!(function(o){return bb.has(Op(o))})(n)){let i=ty(n.mapValue).fields;if(i.length===0)e.push(s);else for(let o of i)e.push(s.child(o))}else e.push(s)}),new Yt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xp(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:li(e)?"-0":e}}function ii(r){return{integerValue:""+r}}function il(r,e,t){return Ib(e)?ii(e):xp(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi=class{constructor(){this._=void 0}};function Ab(r,e,t){return r instanceof ms?(function(s,i){let o={fields:{[q_]:{stringValue:H_},[K_]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&va(i)&&(i=Sa(i)),i&&(o.fields[j_]=i),{mapValue:o}})(t,e):r instanceof Cs?ry(r,e):r instanceof Es?sy(r,e):r instanceof _s?(function(s,i){let o=ny(s,i),c=o_(o)+o_(s.De);return tn(o)||tn(s.De)?{mapValue:{fields:{[Qn]:{stringValue:c.toString()}}}}:Tr(o)?Dn(s.De)?{doubleValue:c}:wn(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[kr]:ii(c)}}}:wn(o)&&(wn(s.De)||Tr(s.De))?ii(c):xp(s.serializer,c)})(r,e):r instanceof Ci?(function(s,i){return!$n(i)||at(s.De)?s.De:at(i)?i:ta(s.De,i)<0?s.De:i})(r,e):r instanceof Ei?(function(s,i){return!$n(i)||at(s.De)?s.De:at(i)?i:ta(s.De,i)>0?s.De:i})(r,e):void 0}function vb(r,e,t){return r instanceof Cs?ry(r,e):r instanceof Es?sy(r,e):t}function ny(r,e){return r instanceof _s?$n(e)?e:{integerValue:0}:null}var ms=class extends mi{},Cs=class extends mi{constructor(e){super(),this.elements=e}};function ry(r,e){let t=iy(e);for(let n of r.elements)t.some(s=>en(s,n))||t.push(n);return{arrayValue:{values:t}}}var Es=class extends mi{constructor(e){super(),this.elements=e}};function sy(r,e){let t=iy(e);for(let n of r.elements)t=t.filter(s=>!en(s,n));return{arrayValue:{values:t}}}var na=class extends mi{constructor(e,t){super(),this.serializer=e,this.De=t}},_s=class extends na{},Ci=class extends na{},Ei=class extends na{};function o_(r){return wn(r)?Pe(r.integerValue):Dn(r)?Pe(r.doubleValue):Tr(r)?Pe(r.mapValue.fields[kr].integerValue):tn(r)?parseFloat(r.mapValue.fields[Qn].stringValue):0}function iy(r){return gi(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GB=class{constructor(e,t){this.field=e,this.transform=t}};function Sb(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Cs&&s instanceof Cs||n instanceof Es&&s instanceof Es?ci(n.elements,s.elements,en):n instanceof _s&&s instanceof _s||n instanceof Ci&&s instanceof Ci||n instanceof Ei&&s instanceof Ei?en(n.De,s.De):n instanceof ms&&s instanceof ms})(r.transform,e.transform)}var HB=class{constructor(e,t){this.version=e,this.transformResults=t}},lt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function cu(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var _i=class{};function oy(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new ws(r.key,lt.none()):new ys(r.key,r.data,lt.none());{let t=r.data,n=Ct.empty(),s=new tt(Ot.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?n.delete(i):n.set(i,o),s=s.add(i)}return new bn(r.key,n,new Yt(s.toArray()),lt.none())}}function Rb(r,e,t){r instanceof ys?(function(s,i,o){let c=s.value.clone(),u=c_(s.fieldTransforms,i,o.transformResults);c.setAll(u),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(r,e,t):r instanceof bn?(function(s,i,o){if(!cu(s.precondition,i))return void i.convertToUnknownDocument(o.version);let c=c_(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(ay(s)),u.setAll(c),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(r,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function qo(r,e,t,n){return r instanceof ys?(function(i,o,c,u){if(!cu(i.precondition,o))return c;let l=i.value.clone(),B=u_(i.fieldTransforms,u,o);return l.setAll(B),o.convertToFoundDocument(o.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof bn?(function(i,o,c,u){if(!cu(i.precondition,o))return c;let l=u_(i.fieldTransforms,u,o),B=o.data;return B.setAll(ay(i)),B.setAll(l),o.convertToFoundDocument(o.version,B).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,o,c){return cu(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(r,e,t)}function Pb(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=ny(n.transform,s||null);i!=null&&(t===null&&(t=Ct.empty()),t.set(n.field,i))}return t||null}function a_(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ci(n,s,(i,o)=>Sb(i,o))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var ys=class extends _i{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},bn=class extends _i{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function ay(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function c_(r,e,t){let n=new Map;ee(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],o=i.transform,c=e.data.field(i.field);n.set(i.field,vb(o,c,t[s]))}return n}function u_(r,e,t){let n=new Map;for(let s of r){let i=s.transform,o=t.data.field(s.field);n.set(s.field,Ab(i,o,e))}return n}var ws=class extends _i{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},gu=class extends _i{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yn=class{constructor(e,t){this.position=e,this.inclusive=t}};function l_(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],o=r.position[s];if(i.field.isKeyField()?n=ne.comparator(ne.fromName(o.referenceValue),t.key):n=Ft(o,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function h_(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!en(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mu=class{},Je=class r extends mu{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new jB(e,t,n):t==="array-contains"?new zB(e,n):t==="in"?new WB(e,n):t==="not-in"?new QB(e,n):t==="array-contains-any"?new $B(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new KB(e,n):new JB(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ft(t,this.value)):t!==null&&Ye(this.value)===Ye(t)&&this.matchesComparison(Ft(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return te(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},nn=class r extends mu{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return cy(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function cy(r){return r.op==="and"}function uy(r){return Nb(r)&&cy(r)}function Nb(r){for(let e of r.filters)if(e instanceof nn)return!1;return!0}function qB(r){if(r instanceof Je)return r.field.canonicalString()+r.op.toString()+pi(r.value);if(uy(r))return r.filters.map(e=>qB(e)).join(",");{let e=r.filters.map(t=>qB(t)).join(",");return`${r.op}(${e})`}}function ly(r,e){return r instanceof Je?(function(n,s){return s instanceof Je&&n.op===s.op&&n.field.isEqual(s.field)&&en(n.value,s.value)})(r,e):r instanceof nn?(function(n,s){return s instanceof nn&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,o,c)=>i&&ly(o,s.filters[c]),!0):!1})(r,e):void te(19439)}function hy(r){return r instanceof Je?(function(t){return`${t.field.canonicalString()} ${t.op} ${pi(t.value)}`})(r):r instanceof nn?(function(t){return t.op.toString()+" {"+t.getFilters().map(hy).join(" ,")+"}"})(r):"Filter"}var jB=class extends Je{constructor(e,t,n){super(e,t,n),this.key=ne.fromName(n.referenceValue)}matches(e){let t=ne.comparator(e.key,this.key);return this.matchesComparison(t)}},KB=class extends Je{constructor(e,t){super(e,"in",t),this.keys=By("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},JB=class extends Je{constructor(e,t){super(e,"not-in",t),this.keys=By("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function By(r,e){return(e.arrayValue?.values||[]).map(t=>ne.fromName(t.referenceValue))}var zB=class extends Je{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return gi(t)&&Zo(t.arrayValue,this.value)}},WB=class extends Je{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Zo(this.value.arrayValue,t)}},QB=class extends Je{constructor(e,t){super(e,"not-in",t)}matches(e){if(Zo(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Zo(this.value.arrayValue,t)}},$B=class extends Je{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!gi(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Zo(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ds=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Ob(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ie=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new xe(0,0))}static max(){return new r(new xe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jt=class r{constructor(e,t,n,s,i,o,c){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new r(e,0,ie.min(),ie.min(),ie.min(),Ct.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,ie.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,ie.min(),ie.min(),Ct.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,ie.min(),ie.min(),Ct.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ie.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ct.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ct.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ie.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ra=-1,Cu=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};Cu.UNKNOWN_ID=-1;function xb(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ie.fromTimestamp(n===1e9?new xe(t+1,0):new xe(t,n));return new Is(s,ne.empty(),e)}function Fb(r){return new Is(r.readTime,r.key,ra)}var Is=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(ie.min(),ne.empty(),ra)}static max(){return new r(ie.max(),ne.empty(),ra)}};function Lb(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=ne.comparator(r.documentKey,e.documentKey),t!==0?t:Be(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YB=class{constructor(e,t=null,n=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Me=null}};function B_(r,e=null,t=[],n=[],s=null,i=null,o=null){return new YB(r,e,t,n,s,i,o)}function fy(r){let e=oe(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>qB(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),Ra(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>pi(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>pi(n)).join(",")),e.Me=t}return e.Me}function dy(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!Ob(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!ly(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!h_(r.startAt,e.startAt)&&h_(r.endAt,e.endAt)}function as(r){return!!r.isCorePipeline}function py(r){return!!r.path&&ne.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var br=class{constructor(e,t=null,n=[],s=[],i=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function kb(r,e,t,n,s,i,o,c){return new br(r,e,t,n,s,i,o,c)}function Oa(r){return new br(r)}function f_(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function Vb(r){return ne.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function ol(r){return r.collectionGroup!==null}function hs(r){let e=oe(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new tt(Ot.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Ds(i,n))}),t.has(Ot.keyField().canonicalString())||e.Ne.push(new Ds(Ot.keyField(),n))}return e.Ne}function Tn(r){let e=oe(r);return e.Be||(e.Be=Mb(e,hs(r))),e.Be}function Mb(r,e){if(r.limitType==="F")return B_(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Ds(s.field,i)});let t=r.endAt?new Yn(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Yn(r.startAt.position,r.startAt.inclusive):null;return B_(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function al(r,e){let t=r.filters.concat([e]);return new br(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function sa(r,e,t){return new br(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function gy(r,e){return new br(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),r.limit,r.limitType,e,r.endAt)}function Ub(r,e){return dy(Tn(r),Tn(e))&&r.limitType===e.limitType}function jo(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>hy(s)).join(", ")}]`),Ra(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>pi(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>pi(s)).join(",")),`Target(${n})`})(Tn(r))}; limitType=${r.limitType})`}function cl(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):ne.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of hs(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(o,c,u){let l=l_(o,c,u);return o.inclusive?l<=0:l<0})(n.startAt,hs(n),s)||n.endAt&&!(function(o,c,u){let l=l_(o,c,u);return o.inclusive?l>=0:l>0})(n.endAt,hs(n),s))})(r,e)}function Fp(r){return(e,t)=>{let n=!1;for(let s of hs(r)){let i=Gb(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function Gb(r,e,t){let n=r.field.isKeyField()?ne.comparator(e.key,t.key):(function(i,o,c){let u=o.data.field(i),l=c.data.field(i);return u!==null&&l!==null?Ft(u,l):te(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return te(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XB=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qe,Ee;function my(r){switch(r){case F.OK:return te(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return te(15467,{code:r})}}function Cy(r){if(r===void 0)return zn("GRPC error has no .code"),F.UNKNOWN;switch(r){case Qe.OK:return F.OK;case Qe.CANCELLED:return F.CANCELLED;case Qe.UNKNOWN:return F.UNKNOWN;case Qe.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case Qe.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case Qe.INTERNAL:return F.INTERNAL;case Qe.UNAVAILABLE:return F.UNAVAILABLE;case Qe.UNAUTHENTICATED:return F.UNAUTHENTICATED;case Qe.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case Qe.NOT_FOUND:return F.NOT_FOUND;case Qe.ALREADY_EXISTS:return F.ALREADY_EXISTS;case Qe.PERMISSION_DENIED:return F.PERMISSION_DENIED;case Qe.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case Qe.ABORTED:return F.ABORTED;case Qe.OUT_OF_RANGE:return F.OUT_OF_RANGE;case Qe.UNIMPLEMENTED:return F.UNIMPLEMENTED;case Qe.DATA_LOSS:return F.DATA_LOSS;default:return te(39323,{code:r})}}(Ee=Qe||(Qe={}))[Ee.OK=0]="OK",Ee[Ee.CANCELLED=1]="CANCELLED",Ee[Ee.UNKNOWN=2]="UNKNOWN",Ee[Ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ee[Ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ee[Ee.NOT_FOUND=5]="NOT_FOUND",Ee[Ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ee[Ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ee[Ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ee[Ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ee[Ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ee[Ee.ABORTED=10]="ABORTED",Ee[Ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ee[Ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ee[Ee.INTERNAL=13]="INTERNAL",Ee[Ee.UNAVAILABLE=14]="UNAVAILABLE",Ee[Ee.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Lr(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return V_(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hb=new Ve(ne.comparator);function Nt(){return Hb}var Ey=new Ve(ne.comparator);function ei(...r){let e=Ey;for(let t of r)e=e.insert(t.key,t);return e}function _y(r){let e=Ey;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function yr(){return Ko()}function yy(){return Ko()}function Ko(){return new Xn(r=>r.toString(),(r,e)=>r.isEqual(e))}var qb=new Ve(ne.comparator),jb=new tt(ne.comparator);function de(...r){let e=jb;for(let t of r)e=e.add(t);return e}var Kb=new tt(Be);function Jb(){return Kb}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zb=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wb(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qb=new kn([4294967295,4294967295],0);function d_(r){let e=Wb().encode(r),t=new hB;return t.update(e),new Uint8Array(t.digest())}function p_(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new kn([t,n],0),new kn([s,i],0)]}var ZB=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new cs(`Invalid padding: ${t}`);if(n<0)throw new cs(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new cs(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new cs(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=kn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(kn.fromNumber(n)));return s.compare(Qb)===1&&(s=new kn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=d_(e),[n,s]=p_(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(n,s,i);if(!this.Qe(o))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new r(i,s,t);return n.forEach(c=>o.insert(c)),o}insert(e){if(this.$e===0)return;let t=d_(e),[n,s]=p_(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(n,s,i);this.qe(o)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},cs=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ia=class r{constructor(e,t,n,s,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,oa.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(ie.min(),s,new Ve(Be),Nt(),Nt(),de())}},oa=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,de(),de(),de())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oi=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},Eu=class{constructor(e,t){this.targetId=e,this.Ge=t}},_u=class{constructor(e,t,n=Le.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},yu=class{constructor(e){this.targetId=e,this.je=0,this.ze=g_(),this.He=Le.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=de(),t=de(),n=de();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:te(38017,{changeType:i})}}),new oa(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=g_()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,ee(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},Mo="WatchChangeAggregator",ef=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=Nt(),this.Et=ru(),this.ht=Nt(),this.Tt=ru(),this.Pt=new Ve(Be)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:te(56790,{state:e.state})}else Q(Mo,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return as(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:py(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let o=new ne(as(i)?_e.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,jt.newNoDocument(o,ie.min()))}else ee(n===1,20013,"Single document existence filter with count: "+n);else{let o=this.bt(t);if(o!==n){let c=this.St(e),u=c?this.xt(c,e,o):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}zb?.o((function(B,d,m,_,g){let N={localCacheCount:B,existenceFilterCount:d.count,databaseId:m.database,projectId:m.projectId},O=d.unchangedNames;return O&&(N.bloomFilter={applied:g===0,hashCount:O?.hashCount??0,bitmapLength:O?.bits?.bitmap?.length??0,padding:O?.bits?.padding??0,mightContain:j=>_?.mightContain(j)??!1}),N})(o,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,o,c;try{o=un(n).toUint8Array()}catch(u){if(u instanceof fu)return Zt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new ZB(o,s,i)}catch(u){return Zt(u instanceof cs?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let o=this.ut.vt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,o)=>{let c=this.wt(o);if(c){if(i.current&&this.gt(c.target)){let u=as(c.target)?_e.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new ne(u);this.Ft(l).has(o)||this.Ot(o,l)||this.At(o,l,jt.newNoDocument(l,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let n=de();this.Tt.forEach((i,o)=>{let c=!0;o.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));let s=new ia(e,t,this.Pt,this.lt,this.ht,n);return this.lt=Nt(),this.Et=ru(),this.ht=Nt(),this.Tt=ru(),this.Pt=new Ve(Be),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void Q(Mo,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),as(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(as(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):Q(Mo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(Q(Mo,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new yu(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new tt(Be),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new tt(Be),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||Q(Mo,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new yu(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function ru(){return new Ve(ne.comparator)}function g_(){return new Ve(ne.comparator)}var $b={asc:"ASCENDING",desc:"DESCENDING"},Yb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Xb={and:"AND",or:"OR"},tf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function nf(r,e){return r.useProto3Json||Ra(e)?e:{value:e}}function Jo(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Lp(r){let e=Wn(r);return new xe(e.seconds,e.nanos)}function rf(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function uu(r,e){return Jo(r,e.toTimestamp())}function Ht(r){return ee(!!r,49232),ie.fromTimestamp(Lp(r))}function kp(r,e){return sf(r,e).canonicalString()}function sf(r,e){let t=(function(s){return new _e(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function wy(r){let e=_e.fromString(r);return ee(vy(e),10190,{key:e.toString()}),e}function aa(r,e){return kp(r.databaseId,e.path)}function zo(r,e){let t=wy(e);if(t.get(1)!==r.databaseId.projectId)throw new H(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new H(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new ne(Iy(t))}function Dy(r,e){return kp(r.databaseId,e)}function Zb(r){let e=wy(r);return e.length===4?_e.emptyPath():Iy(e)}function of(r){return new _e(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function Iy(r){return ee(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function m_(r,e,t){return{name:aa(r,e),fields:t.value.mapValue.fields}}function eA(r,e){return"found"in e?(function(n,s){ee(!!s.found,43571),s.found.name,s.found.updateTime;let i=zo(n,s.found.name),o=Ht(s.found.updateTime),c=s.found.createTime?Ht(s.found.createTime):ie.min(),u=new Ct({mapValue:{fields:s.found.fields}});return jt.newFoundDocument(i,o,c,u)})(r,e):"missing"in e?(function(n,s){ee(!!s.missing,3894),ee(!!s.readTime,22933);let i=zo(n,s.missing),o=Ht(s.readTime);return jt.newNoDocument(i,o)})(r,e):te(7234,{result:e})}function tA(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:te(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,B){return l.useProto3Json?(ee(B===void 0||typeof B=="string",58123),Le.fromBase64String(B||"")):(ee(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),Le.fromUint8Array(B||new Uint8Array))})(r,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(l){let B=l.code===void 0?F.UNKNOWN:Cy(l.code);return new H(B,l.message||"")})(o);t=new _u(n,s,i,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=zo(r,n.document.name),i=Ht(n.document.updateTime),o=n.document.createTime?Ht(n.document.createTime):ie.min(),c=new Ct({mapValue:{fields:n.document.fields}}),u=jt.newFoundDocument(s,i,o,c),l=n.targetIds||[],B=n.removedTargetIds||[];t=new oi(l,B,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=zo(r,n.document),i=n.readTime?Ht(n.readTime):ie.min(),o=jt.newNoDocument(s,i),c=n.removedTargetIds||[];t=new oi([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=zo(r,n.document),i=n.removedTargetIds||[];t=new oi([],i,s,null)}else{if(!("filter"in e))return te(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,o=new XB(s,i),c=n.targetId;t=new Eu(c,o)}}return t}function Ty(r,e){let t;if(e instanceof ys)t={update:m_(r,e.key,e.value)};else if(e instanceof ws)t={delete:aa(r,e.key)};else if(e instanceof bn)t={update:m_(r,e.key,e.data),updateMask:hA(e.fieldMask)};else{if(!(e instanceof gu))return te(16599,{Lt:e.type});t={verify:aa(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,o){let c=o.transform;if(c instanceof ms)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Cs)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Es)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof _s)return{fieldPath:o.field.canonicalString(),increment:c.De};if(c instanceof Ci)return{fieldPath:o.field.canonicalString(),minimum:c.De};if(c instanceof Ei)return{fieldPath:o.field.canonicalString(),maximum:c.De};throw te(20930,{transform:o.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:uu(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:te(27497)})(r,e.precondition)),t}function nA(r,e){return r&&r.length>0?(ee(e!==void 0,14353),r.map(t=>(function(s,i){let o=s.updateTime?Ht(s.updateTime):Ht(i);return o.isEqual(ie.min())&&(o=Ht(i)),new HB(o,s.transformResults||[])})(t,e))):[]}function rA(r,e){return{documents:[Dy(r,e.path)]}}function sA(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=Dy(r,s);let i=(function(l){if(l.length!==0)return Ay(nn.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let o=(function(l){if(l.length!==0)return l.map(B=>(function(m){return{field:ti(m.field),direction:cA(m.dir)}})(B))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=nf(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function iA(r){let e=Zb(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){ee(n===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(d){let m=by(d);return m instanceof nn&&uy(m)?m.getFilters():[m]})(t.where));let o=[];t.orderBy&&(o=(function(d){return d.map(m=>(function(g){return new Ds(ni(g.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(m))})(t.orderBy));let c=null;t.limit&&(c=(function(d){let m;return m=typeof d=="object"?d.value:d,Ra(m)?null:m})(t.limit));let u=null;t.startAt&&(u=(function(d){let m=!!d.before,_=d.values||[];return new Yn(_,m)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let m=!d.before,_=d.values||[];return new Yn(_,m)})(t.endAt)),kb(e,s,o,i,c,"F",u,l)}function oA(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return te(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function aA(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function by(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=ni(t.unaryFilter.field);return Je.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=ni(t.unaryFilter.field);return Je.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=ni(t.unaryFilter.field);return Je.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=ni(t.unaryFilter.field);return Je.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return te(61313);default:return te(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Je.create(ni(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return te(58110);default:return te(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return nn.create(t.compositeFilter.filters.map(n=>by(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return te(1026)}})(t.compositeFilter.op))})(r):te(30097,{filter:r})}function cA(r){return $b[r]}function uA(r){return Yb[r]}function lA(r){return Xb[r]}function ti(r){return{fieldPath:r.canonicalString()}}function ni(r){return Ot.fromServerFormat(r.fieldPath)}function Ay(r){return r instanceof Je?(function(t){if(t.op==="=="){if(at(t.value))return{unaryFilter:{field:ti(t.field),op:"IS_NAN"}};if(Gt(t.value))return{unaryFilter:{field:ti(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(at(t.value))return{unaryFilter:{field:ti(t.field),op:"IS_NOT_NAN"}};if(Gt(t.value))return{unaryFilter:{field:ti(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ti(t.field),op:uA(t.op),value:t.value}}})(r):r instanceof nn?(function(t){let n=t.getFilters().map(s=>Ay(s));return n.length===1?n[0]:{compositeFilter:{op:lA(t.op),filters:n}}})(r):te(54877,{filter:r})}function hA(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function vy(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function Sy(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function ca(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function wu(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ul(r){return new tf(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yi=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wi=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new H(F.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Le.fromBase64String(e),t)}catch(n){throw new H(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Le.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Aa(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};hn._jsonSchemaVersion="firestore/bytes/1.0",hn._jsonSchema={type:ze("string",hn._jsonSchemaVersion),bytes:ze("string"),subtype:{...ze("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Di=class{constructor(e){this.stringValue=e,this.value=Ae.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new H(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ot(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function Ry(){return new Zn(_n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ts=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qn=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new H(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new H(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Be(this._lat,e._lat)||Be(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(Aa(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};qn._jsonSchemaVersion="firestore/geoPoint/1.0",qn._jsonSchema={type:ze("string",qn._jsonSchemaVersion),latitude:ze("number"),longitude:ze("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bs=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};bs.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var As=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};As.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var it=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};it.UNAUTHENTICATED=new it(null),it.GOOGLE_CREDENTIALS=new it("google-credentials-uid"),it.FIRST_PARTY=new it("first-party-uid"),it.MOCK_USER=new it("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Du=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Iu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(it.UNAUTHENTICATED))}shutdown(){}},af=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Tu=class{constructor(e){this.Qt=e,this.currentUser=it.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.Kt===void 0,42304);let n=this.qt,s=u=>this.qt!==n?(n=this.qt,t(u)):Promise.resolve(),i=new Xt;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Xt,e.enqueueRetryable(()=>s(this.currentUser))};let o=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{Q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):(Q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Xt)}},0),o()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(Q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(ee(typeof n.accessToken=="string",31837,{Gt:n}),new Du(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{jt:e}),new it(e)}},cf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=it.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},uf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new cf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(it.FIRST_PARTY))}shutdown(){}invalidateToken(){}},bu=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Au=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Jt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){ee(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return Q("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let o=i.token!==this.en;return this.en=i.token,Q("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{Q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):Q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new bu(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new bu(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function Py(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lf=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var C_="ConnectivityMonitor",vu=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){Q(C_,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){Q(C_,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var su=null;function hf(){return su===null?su=(function(){return 268435456+Math.round(2147483648*Math.random())})():su++,"0x"+su.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RB="RestConnection",BA={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},Bf=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===du?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let o=hf(),c=this.An(e,t.toUriEncodedString());Q(RB,`Sending RPC '${e}' ${o}:`,c,n);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),B=js(l);return this.dn(e,c,u,n,B).then(d=>(Q(RB,`Received RPC '${e}' ${o}: `,d),d),d=>{throw Zt(RB,`RPC '${e}' ${o} failed with error: `,d,"url: ",c,"request:",n),d})}fn(e,t,n,s,i,o){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Fi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=BA[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ff=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mt="WebChannelConnection",Uo=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},Su=class r extends Bf{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=pB();Uo(e,dB.STAT_EVENT,t=>{t.stat===Kc.PROXY?Q(mt,"STAT_EVENT: detected buffering proxy"):t.stat===Kc.NOPROXY&&Q(mt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let o=hf();return new Promise((c,u)=>{let l=new BB;l.setWithCredentials(!0),l.listenOnce(fB.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case xo.NO_ERROR:let d=l.getResponseJson();Q(mt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(d)),c(d);break;case xo.TIMEOUT:Q(mt,`RPC '${e}' ${o} timed out`),u(new H(F.DEADLINE_EXCEEDED,"Request time out"));break;case xo.HTTP_ERROR:let m=l.getStatus();if(Q(mt,`RPC '${e}' ${o} failed with status:`,m,"response text:",l.getResponseText()),m>0){let _=l.getResponseJson();Array.isArray(_)&&(_=_[0]);let g=_?.error;if(g&&g.status&&g.message){let N=(function(j){let Z=j.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(Z)>=0?Z:F.UNKNOWN})(g.status);u(new H(N,g.message))}else u(new H(F.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new H(F.UNAVAILABLE,"Connection failed."));break;default:te(9055,{Ln:e,streamId:o,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{Q(mt,`RPC '${e}' ${o} completed.`)}});let B=JSON.stringify(s);Q(mt,`RPC '${e}' ${o} sending request:`,s),l.send(t,"POST",B,n,15)})}kn(e,t,n){let s=hf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,n),c.encodeInitMessageHeaders=!0;let l=i.join("");Q(mt,`Creating RPC '${e}' stream ${s}: ${l}`,c);let B=o.createWebChannel(l,c);this.Qn(B);let d=!1,m=!1,_=new ff({mn:g=>{m?Q(mt,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(d||(Q(mt,`Opening RPC '${e}' stream ${s} transport.`),B.open(),d=!0),Q(mt,`RPC '${e}' stream ${s} sending:`,g),B.send(g))},pn:()=>B.close()});return Uo(B,Ys.EventType.OPEN,()=>{m||(Q(mt,`RPC '${e}' stream ${s} transport opened.`),_.Dn())}),Uo(B,Ys.EventType.CLOSE,()=>{m||(m=!0,Q(mt,`RPC '${e}' stream ${s} transport closed`),_.Fn(),this.qn(B))}),Uo(B,Ys.EventType.ERROR,g=>{m||(m=!0,Zt(mt,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),_.Fn(new H(F.UNAVAILABLE,"The operation could not be completed")))}),Uo(B,Ys.EventType.MESSAGE,g=>{if(!m){let N=g.data[0];ee(!!N,16349);let O=N,j=O?.error||O[0]?.error;if(j){Q(mt,`RPC '${e}' stream ${s} received error:`,j);let Z=j.status,X=(function(Ie){let b=Qe[Ie];if(b!==void 0)return Cy(b)})(Z),ue=j.message;Z==="NOT_FOUND"&&ue.includes("database")&&ue.includes("does not exist")&&ue.includes(this.databaseId.database)&&Zt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),X===void 0&&(X=F.INTERNAL,ue="Unknown error status: "+Z+" with message "+j.message),m=!0,_.Fn(new H(X,ue)),B.close()}else Q(mt,`RPC '${e}' stream ${s} received:`,N),_.On(N)}}),r.Nn(),setTimeout(()=>{_.Cn()},0),_}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return gB()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fA(r){return new Su(r)}Su.Bn=!1;var ua=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&Q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var E_="PersistentStream",Ru=class{constructor(e,t,n,s,i,o,c,u){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new ua(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===F.RESOURCE_EXHAUSTED?(zn(t.toString()),zn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new H(F.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return Q(E_,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(Q(E_,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},df=class extends Ru{constructor(e,t,n,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=tA(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ie.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?ie.min():o.readTime?Ht(o.readTime):ie.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=of(this.serializer),t.addTarget=(function(i,o){let c,u=o.target;if(c=as(u)?{pipelineQuery:aA(i,u)}:py(u)?{documents:rA(i,u)}:{query:sA(i,u).$t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=rf(i,o.resumeToken);let l=nf(i,o.expectedCount);l!==null&&(c.expectedCount=l)}else if(o.snapshotVersion.compareTo(ie.min())>0){c.readTime=Jo(i,o.snapshotVersion.toTimestamp());let l=nf(i,o.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let n=oA(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=of(this.serializer),t.removeTarget=e,this.Pr(t)}},pf=class extends Ru{constructor(e,t,n,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=nA(e.writeResults,e.commitTime),n=Ht(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=of(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>Ty(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gf=class{},mf=class extends gf{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new H(F.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,sf(t,n),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new H(F.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.fn(e,sf(t,n),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new H(F.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function dA(r,e,t,n){return new mf(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pA="ComponentProvider",__=new Map;function gA(r,e,t,n,s){return new LB(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,Py(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var y_={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Ny=41943040,$t=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};$t.DEFAULT_COLLECTION_PERCENTILE=10,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,$t.DEFAULT=new $t(Ny,$t.DEFAULT_COLLECTION_PERCENTILE,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),$t.DISABLED=new $t(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ti=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Ti.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Cf=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Li(r){if(r.code!==F.FAILED_PRECONDITION||r.message!==mA)throw r;Q("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&te(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},u=>n(u))}),o=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,o=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(B=>{o[l]=B,++c,c===i&&n(o)},B=>s(B))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CA(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ki(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var w_="LruGarbageCollector",EA=1048576;function D_([r,e],[t,n]){let s=Be(r,t);return s===0?Be(e,n):s}var Ef=class{constructor(e){this.ui=e,this.buffer=new tt(D_),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();D_(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},_f=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){Q(w_,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ki(t)?Q(w_,"Ignoring IndexedDB error during garbage collection: ",t):await Li(t)}await this.Ti(3e5)})}},yf=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return G.resolve(Ti.Lr);let n=new Ef(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Q("LruGarbageCollector","Garbage collection skipped; disabled"),G.resolve(y_)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(Q("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),y_):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,o,c,u,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(Q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,c=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),Xs()<=fe.DEBUG&&Q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-B}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${d} documents in `+(l-u)+`ms
Total Duration: ${l-B}ms`),G.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function _A(r,e){return new yf(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oy="firestore.googleapis.com",I_=!0,Pu=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new H(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Oy,this.ssl=I_}else this.host=e.host,this.ssl=e.ssl??I_;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=Ny;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<EA)throw new H(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(U_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Py(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new H(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new H(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new H(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new H(F.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),o=Object.keys(s);if(i.length!==o.length)return!1;for(let c of i)if(n[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},ll=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Pu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new H(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new H(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Pu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Iu;switch(n.type){case"firstParty":return new uf(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new H(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=__.get(t);n&&(Q(pA,"Removing Datastore"),__.delete(t),n.terminate())})(this),Promise.resolve()}};function xy(r,e,t,n={}){r=At(r,ll);let s=js(e),i=r._getSettings(),o={...i,emulatorOptions:r._getEmulatorOptions()},c=`${e}:${t}`;s&&gh(`https://${c}`),i.host!==Oy&&i.host!==c&&Zt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:n};if(!xn(u,o)&&(r._setSettings(u),n.mockUserToken)){let l,B;if(typeof n.mockUserToken=="string")l=n.mockUserToken,B=it.MOCK_USER;else{l=$m(n.mockUserToken,r._app?.options.projectId);let d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new H(F.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new it(d)}r._authCredentials=new af(new Du(l,B))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var An=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},He=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new jn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Aa(t,r._jsonSchema))return new r(e,n||null,new ne(_e.fromString(t.referencePath)))}};He._jsonSchemaVersion="firestore/documentReference/1.0",He._jsonSchema={type:ze("string",He._jsonSchemaVersion),referencePath:ze("string")};var jn=class r extends An{constructor(e,t,n){super(e,t,Oa(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new He(this.firestore,null,new ne(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Vp(r,e,...t){if(r=Ge(r),M_("collection","path",e),r instanceof ll){let n=_e.fromString(e,...t);return YE(n),new jn(r,null,n)}{if(!(r instanceof He||r instanceof jn))throw new H(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(_e.fromString(e,...t));return YE(n),new jn(r.firestore,null,n)}}function xa(r,e,...t){if(r=Ge(r),arguments.length===1&&(e=ai.newId()),M_("doc","path",e),r instanceof ll){let n=_e.fromString(e,...t);return $E(n),new He(r,null,new ne(n))}{if(!(r instanceof He||r instanceof jn))throw new H(F.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(_e.fromString(e,...t));return $E(n),new He(r.firestore,r instanceof jn?r.converter:null,new ne(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bi=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qt=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Aa(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new H(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};qt._jsonSchemaVersion="firestore/vectorValue/1.0",qt._jsonSchema={type:ze("string",qt._jsonSchemaVersion),vectorValues:ze("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yA=/^__.*__$/,wf=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new bn(e,this.data,this.fieldMask,t,this.fieldTransforms):new ys(e,this.data,t,this.fieldTransforms)}},Nu=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new bn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Fy(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw te(40011,{dataSource:r})}}var Df=class r{constructor(e,t,n,s,i,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return xu(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(Fy(this.dataSource)&&yA.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},If=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||ul(e)}createContext(e,t,n,s=!1){return new Df({dataSource:e,methodName:t,targetDoc:n,path:Ot.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Ns(r){let e=r._freezeSettings(),t=ul(r._databaseId);return new If(r._databaseId,!!e.ignoreUndefinedProperties,t)}function hl(r,e,t,n,s,i={}){let o=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Up("Data must be an object, but it was:",o,n);let c=Ly(n,o),u,l;if(i.merge)u=new Yt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){let B=[];for(let d of i.mergeFields){let m=vr(e,d,t);if(!o.contains(m))throw new H(F.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);My(B,m)||B.push(m)}u=new Yt(B),l=o.fieldTransforms.filter(d=>u.covers(d.field))}else u=null,l=o.fieldTransforms;return new wf(new Ct(c),u,l)}var Ou=class r extends Ts{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};var Tf=class r extends Ts{_toFieldTransform(e){return new GB(e.path,new ms)}isEqual(e){return e instanceof r}};function Bl(r,e,t,n){let s=r.createContext(1,e,t);Up("Data must be an object, but it was:",s,n);let i=[],o=Ct.empty();Lr(n,(u,l)=>{let B=Gp(e,u,t);l=Ge(l);let d=s.childContextForFieldPath(B);if(l instanceof Ou)i.push(B);else{let m=Ar(l,d);m!=null&&(i.push(B),o.set(B,m))}});let c=new Yt(i);return new Nu(o,c,s.fieldTransforms)}function fl(r,e,t,n,s,i){let o=r.createContext(1,e,t),c=[vr(e,n,t)],u=[s];if(i.length%2!=0)throw new H(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(vr(e,i[m])),u.push(i[m+1]);let l=[],B=Ct.empty();for(let m=c.length-1;m>=0;--m)if(!My(l,c[m])){let _=c[m],g=u[m];g=Ge(g);let N=o.childContextForFieldPath(_);if(g instanceof Ou)l.push(_);else{let O=Ar(g,N);O!=null&&(l.push(_),B.set(_,O))}}let d=new Yt(l);return new Nu(B,d,o.fieldTransforms)}function Mp(r,e,t,n=!1){return Ar(t,r.createContext(n?4:3,e))}function Ar(r,e,t){if(Vy(r=Ge(r)))return Up("Unsupported field value:",e,r),Ly(r,e);if(r instanceof Ts)return(function(s,i){if(!Fy(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let o=[],c=0;for(let u of s){let l=Ar(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),c++}return{arrayValue:{values:o}}})(r,e)}return(function(s,i,o){if((s=Ge(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return il(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=xe.fromDate(s);return{timestampValue:Jo(i.serializer,c)}}if(s instanceof xe){let c=new xe(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Jo(i.serializer,c)}}if(ky(s)){let c=xe.fromInstant(s),u=new xe(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:Jo(i.serializer,u)}}if(s instanceof qn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof hn)return s.subtype===0?{bytesValue:rf(i.serializer,s._byteString)}:(function(u,l){let B=l.toUint8Array(),d=new Uint8Array(B.length+1);return d[0]=l.subtype,d.set(B,1),{mapValue:{fields:{[fi]:{bytesValue:rf(u,Le.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof He){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:kp(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof qt)return(function(u,l){let B=u instanceof qt?u.toArray():u;return{mapValue:{fields:{[rl]:{stringValue:sl},[ps]:{arrayValue:{values:B.map(m=>{if(typeof m!="number")throw l.createError("VectorValues must only contain numeric values.");return xp(l.serializer,m)})}}}}}})(s,i);if(s instanceof bi)return(function(u){return{mapValue:{fields:{[yn]:{mapValue:{fields:{[hi]:{stringValue:u.pattern},[Bi]:{stringValue:u.options}}}}}}}})(s);if(s instanceof yi)return(function(u){return{mapValue:{fields:{[gs]:{stringValue:u.value}}}}})(s);if(s instanceof Ii)return(function(u){return{mapValue:{fields:{[kr]:ii(u.value)}}}})(s);if(s instanceof Di)return(function(u){return{mapValue:{fields:{[Qn]:{stringValue:u.stringValue}}}}})(s);if(s instanceof wi)return(function(u){return{mapValue:{fields:{[Gn]:{mapValue:{fields:{[Yo]:ii(u.seconds),[Xo]:ii(u.increment)}}}}}}})(s);if(s instanceof As)return(function(){return{mapValue:{fields:{[Np]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof bs)return(function(){return{mapValue:{fields:{[Pa]:{nullValue:"NULL_VALUE"}}}}})();if(Sy(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${ba(s)}`)})(r,e)}function Ly(r,e){let t={};return V_(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Lr(r,(n,s)=>{let i=Ar(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function ky(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function Vy(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof xe||r instanceof qn||r instanceof hn||r instanceof He||r instanceof Ts||r instanceof qt||r instanceof As||r instanceof bs||r instanceof Ii||r instanceof Di||r instanceof bi||r instanceof yi||r instanceof wi||ky(r)||Sy(r))}function Up(r,e,t){if(!Vy(t)||!Ta(t)){let n=ba(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function vr(r,e,t){if((e=Ge(e))instanceof Zn)return e._internalPath;if(typeof e=="string")return Gp(r,e);throw xu("Field path arguments must be of type string or ",r,!1,void 0,t)}var wA=new RegExp("[~\\*/\\[\\]]");function Gp(r,e,t){if(e.search(wA)>=0)throw xu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Zn(...e.split("."))._internalPath}catch{throw xu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function xu(r,e,t,n,s){let i=n&&!n.isEmpty(),o=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${n}`),o&&(u+=` in document ${s}`),u+=")"),new H(F.INVALID_ARGUMENT,c+r+u)}function My(r,e){return r.some(t=>t.isEqual(e))}function Uy(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Et=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=Ct.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let o=e[s],c;i.nestedOptions&&Ta(o)?c={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,o)}}:o&&(c=Ar(o,t)??void 0),c&&n.set(Ot.fromServerFormat(i.serverName),c)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(k_(n,(o,c)=>[Ot.fromServerFormat(c),o!==void 0?Ar(o,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DA(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Ta(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function Hp(){return new Tf("serverTimestamp")}function Gy(r){return new qt(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K(r){let e;return r instanceof vn?r:(e=Ta(r)?TA(r):r instanceof Array?bA(r):Hy(r,void 0),e)}function PB(r){if(r instanceof vn)return r;if(r instanceof qt)return la(r);if(Array.isArray(r))return la(Gy(r));throw new Error("Unsupported value: "+typeof r)}function dl(r){return z_(r)?lu(r):K(r)}var vn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new L("add",[this,K(e)],"add")}asBoolean(){if(this instanceof Rr)return this;if(this instanceof Ai)return new Lu(this);if(this instanceof Sr)return new vf(this);if(this instanceof L)return new Fu(this);throw new H("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new L("subtract",[this,K(e)],"subtract")}multiply(e){return new L("multiply",[this,K(e)],"multiply")}divide(e){return new L("divide",[this,K(e)],"divide")}mod(e){return new L("mod",[this,K(e)],"mod")}equal(e){return new L("equal",[this,K(e)],"equal").asBoolean()}notEqual(e){return new L("not_equal",[this,K(e)],"notEqual").asBoolean()}lessThan(e){return new L("less_than",[this,K(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new L("less_than_or_equal",[this,K(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new L("greater_than",[this,K(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new L("greater_than_or_equal",[this,K(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>K(s));return new L("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new L("array_contains",[this,K(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new us(e.map(K),"arrayContainsAll"):e;return new L("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new us(e.map(K),"arrayContainsAny"):e;return new L("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new L("array_reverse",[this])}arrayLength(){return new L("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new us(e.map(K),"equalAny"):e;return new L("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new us(e.map(K),"notEqualAny"):e;return new L("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new L("exists",[this],"exists").asBoolean()}charLength(){return new L("char_length",[this],"charLength")}like(e){return new L("like",[this,K(e)],"like").asBoolean()}regexContains(e){return new L("regex_contains",[this,K(e)],"regexContains").asBoolean()}regexFind(e){return new L("regex_find",[this,K(e)],"regexFind")}regexFindAll(e){return new L("regex_find_all",[this,K(e)],"regexFindAll")}regexMatch(e){return new L("regex_match",[this,K(e)],"regexMatch").asBoolean()}stringContains(e){return new L("string_contains",[this,K(e)],"stringContains").asBoolean()}startsWith(e){return new L("starts_with",[this,K(e)],"startsWith").asBoolean()}endsWith(e){return new L("ends_with",[this,K(e)],"endsWith").asBoolean()}toLower(){return new L("to_lower",[this],"toLower")}toUpper(){return new L("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(K(e)),new L("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(K(e)),new L("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(K(e)),new L("rtrim",t,"rtrim")}type(){return new L("type",[this])}isType(e){return new L("is_type",[this,la(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(K);return new L("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new L("string_index_of",[this,K(e)],"stringIndexOf")}stringRepeat(e){return new L("string_repeat",[this,K(e)],"stringRepeat")}stringReplaceAll(e,t){return new L("string_replace_all",[this,K(e),K(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new L("string_replace_one",[this,K(e),K(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(K);return new L("concat",[this,...n],"concat")}reverse(){return new L("reverse",[this],"reverse")}arrayFilter(e,t){return new L("array_filter",[this,K(e),t],"arrayFilter")}arrayTransform(e,t){return new L("array_transform",[this,K(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new L("array_transform",[this,K(e),K(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,K(e)];return t!==void 0&&n.push(K(t)),new L("array_slice",n,"arraySlice")}arrayFirst(){return new L("array_first",[this],"arrayFirst")}arrayFirstN(e){return new L("array_first_n",[this,K(e)],"arrayFirstN")}arrayLast(){return new L("array_last",[this],"arrayLast")}arrayLastN(e){return new L("array_last_n",[this,K(e)],"arrayLastN")}arrayMaximum(){return new L("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new L("maximum_n",[this,K(e)],"arrayMaximumN")}arrayMinimum(){return new L("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new L("minimum_n",[this,K(e)],"arrayMinimumN")}arrayIndexOf(e){return new L("array_index_of",[this,K(e),K("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new L("array_index_of",[this,K(e),K("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new L("array_index_of_all",[this,K(e)],"arrayIndexOfAll")}byteLength(){return new L("byte_length",[this],"byteLength")}ceil(){return new L("ceil",[this])}floor(){return new L("floor",[this])}abs(){return new L("abs",[this])}exp(){return new L("exp",[this])}mapGet(e){return new L("map_get",[this,la(e)],"mapGet")}mapSet(e,t,...n){let s=[this,K(e),K(t),...n.map(K)];return new L("map_set",s,"mapSet")}mapKeys(){return new L("map_keys",[this],"mapKeys")}mapValues(){return new L("map_values",[this],"mapValues")}mapEntries(){return new L("map_entries",[this],"mapEntries")}getField(e){return new L("get_field",[this,K(e)],"get_field")}count(){return Ut._create("count",[this],"count")}sum(){return Ut._create("sum",[this],"sum")}average(){return Ut._create("average",[this],"average")}minimum(){return Ut._create("minimum",[this],"minimum")}maximum(){return Ut._create("maximum",[this],"maximum")}first(){return Ut._create("first",[this],"first")}last(){return Ut._create("last",[this],"last")}arrayAgg(){return Ut._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Ut._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Ut._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new L("maximum",[this,...n.map(K)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new L("minimum",[this,...n.map(K)],"minimum")}vectorLength(){return new L("vector_length",[this],"vectorLength")}cosineDistance(e){return new L("cosine_distance",[this,PB(e)],"cosineDistance")}dotProduct(e){return new L("dot_product",[this,PB(e)],"dotProduct")}euclideanDistance(e){return new L("euclidean_distance",[this,PB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new L("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new L("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new L("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new L("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new L("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new L("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new L("timestamp_add",[this,K(e),K(t)],"timestampAdd")}timestampSubtract(e,t){return new L("timestamp_subtract",[this,K(e),K(t)],"timestampSubtract")}timestampDiff(e,t){return new L("timestamp_diff",[this,dl(e),K(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new L("timestamp_extract",n,"timestampExtract")}documentId(){return new L("document_id",[this],"documentId")}parent(){return new L("parent",[this],"parent")}substring(e,t){let n=K(e);return new L("substring",t===void 0?[this,n]:[this,n,K(t)],"substring")}arrayGet(e){return new L("array_get",[this,K(e)],"arrayGet")}isError(){return new L("is_error",[this],"isError").asBoolean()}ifError(e){let t=new L("if_error",[this,K(e)],"ifError");return e instanceof Rr?t.asBoolean():t}isAbsent(){return new L("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new L("map_remove",[this,K(e)],"mapRemove")}mapMerge(e,...t){let n=K(e),s=t.map(K);return new L("map_merge",[this,n,...s],"mapMerge")}pow(e){return new L("pow",[this,K(e)])}trunc(e){return e===void 0?new L("trunc",[this]):new L("trunc",[this,K(e)],"trunc")}round(e){return e===void 0?new L("round",[this]):new L("round",[this,K(e)],"round")}collectionId(){return new L("collection_id",[this])}length(){return new L("length",[this])}ln(){return new L("ln",[this])}sqrt(){return new L("sqrt",[this])}stringReverse(){return new L("string_reverse",[this])}ifAbsent(e){return new L("if_absent",[this,K(e)],"ifAbsent")}ifNull(e){return new L("if_null",[this,K(e)],"ifNull")}coalesce(e,...t){return new L("coalesce",[this,K(e),...t.map(K)],"coalesce")}join(e){return new L("join",[this,K(e)],"join")}log10(){return new L("log10",[this])}arraySum(){return new L("sum",[this])}split(e){return new L("split",[this,K(e)])}timestampTruncate(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new L("timestamp_trunc",n)}ascending(){return AA(this)}descending(){return vA(this)}as(e){return new Af(this,e,"as")}},Ut=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new bf(this,e,"as")}over(e){return new Rf(this.name,this.params,new Sf(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},bf=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},Af=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},us=class extends vn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Sr=class extends vn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new L("geo_distance",[this,K(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function lu(r){return IA(r,"field")}function IA(r,e){return new Sr(typeof r=="string"?_n===r?Ry()._internalPath:vr("field",r):r._internalPath,e)}var Ai=class r extends vn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return ee(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,DA(this._protoValue)||(this._protoValue=Ar(this.value,e))}};function la(r,e){return Hy(r,"constant")}function Hy(r,e){let t=new Ai(r,e);return typeof r=="boolean"?new Lu(t):t}var L=class extends vn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Et({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Rr=class r extends vn{get _methodName(){return this._expr._methodName}countIf(){return Ut._create("count_if",[this],"countIf")}not(){return new L("not",[this],"not").asBoolean()}conditional(e,t){return new L("conditional",[this,e,t],"conditional")}ifError(e){let t=K(e),n=new L("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},Fu=class extends Rr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},Lu=class extends Rr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},vf=class extends Rr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function TA(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(la(n)),t.push(K(s))}return new L("map",t,"map")}function bA(r){return(function(t,n){return new L("array",t.map(s=>K(s)),n)})(r,"array")}function AA(r){return new ku(dl(r),"ascending","ascending")}function vA(r){return new ku(dl(r),"descending","descending")}var ku=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:wu(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function NB(r){return r instanceof vn}var Sf=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(dl),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(NB(t.preceding)&&t.preceding._readUserData(e),NB(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=wu(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return il(e,t);if(z_(t))return wu(t);if(NB(t))return t._toProto(e);throw new H("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},Rf=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new Pf(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},Pf=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Vu=class extends bt{get _name(){return"add_fields"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[ca(e,this.fields)]}}_readUserData(e){super._readUserData(e),Pr(this.fields,e)}};var Mu=class extends bt{get _name(){return"aggregate"}get _optionsUtil(){return new Et({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[ca(e,this.accumulators),ca(e,this.groups)]}}_readUserData(e){super._readUserData(e),Pr(this.groups,e),Pr(this.accumulators,e)}},Uu=class extends bt{get _name(){return"distinct"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[ca(e,this.groups)]}}_readUserData(e){super._readUserData(e),Pr(this.groups,e)}},vi=class extends bt{get _name(){return"collection"}get _optionsUtil(){return new Et({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=SA(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Si=class extends bt{get _name(){return"collection_group"}get _optionsUtil(){return new Et({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var ha=class extends bt{get _name(){return"database"}get _optionsUtil(){return new Et({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Ba=class extends bt{get _name(){return"documents"}get _optionsUtil(){return new Et({})}constructor(e,t){if(super(t),!e||e.length===0)throw new H(F.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new H(F.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Ri=class extends bt{get _name(){return"where"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Pr(this.condition,e)}};var er=class extends bt{get _name(){return"limit"}get _optionsUtil(){return new Et({})}constructor(e,t){ee(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[il(e,this.limit)]}}},Gu=class extends bt{get _name(){return"offset"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[il(e,this.offset)]}}},Nf=class extends bt{get _name(){return"select"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[ca(e,this.selections)]}}_readUserData(e){super._readUserData(e),Pr(this.selections,e)}},ln=class extends bt{get _name(){return"sort"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Pr(this.orderings,e)}};var Of=class r extends bt{get _name(){return"replace_with"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),wu(r.Si)]}}_readUserData(e){super._readUserData(e),Pr(this.map,e)}};Of.Si="full_replace";function SA(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function Pr(r,e){return Uy(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xf=class r{constructor(e,t,n,s){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=s}Fi(e,t){let n=this.userDataReader.createContext(3,e);return Uy(t)?t._readUserData(n):Array.isArray(t)?t.forEach(s=>s._readUserData(n)):t.forEach(s=>s._readUserData(n)),t}where(e){let t=this.stages.map(n=>n);return this.Fi("where",e),t.push(new Ri(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(n=>n);return t.push(new er(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let n=this.stages.map(s=>s);return"orderings"in e?n.push(new ln(this.Fi("sort",e.orderings),{})):n.push(new ln(this.Fi("sort",[e,...t]),{})),new r(this._db,this.userDataReader,this._userDataWriter,n)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var ut=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return pl(this)}getPipelineCollectionGroup(){return qp(this)}getPipelineCollectionId(){return RA(this)}getPipelineDocuments(){return Ff(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==Uu.name&&s._name!==Mu.name||(n="keyless"),s._name===Nf.name&&n==="exact"&&(n="augmented"),s._name===Vu.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return wr(this)}};function wr(r){let e=r.stages[0];return e instanceof vi||e instanceof Si||e instanceof ha||e instanceof Ba?e._name:"unknown"}function pl(r){if(wr(r)==="collection")return r.stages[0].gi}function qp(r){if(wr(r)==="collection_group")return r.stages[0].collectionId}function RA(r){switch(wr(r)){case"collection":return _e.fromString(pl(r)).lastSegment();case"collection_group":return qp(r);default:return}}function Ff(r){if(wr(r)==="documents")return r.stages[0].yi}var A=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",di)}static newValue(e){return Gt(e)?new r("NULL",di):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):wn(e)?new r("INT",e):Dn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):gi(e)?new r("ARRAY",e):MB(e)?new r("VECTOR",e):ls(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function Wo(r){if(!r.Li())return r.value}function qy(r){return r instanceof Rr?r._expr:r}function se(r){if((r=qy(r))instanceof Sr)return new Lf(r);if(r instanceof Ai)return new kf(r);if(r instanceof us)return new Vf(r);if(r instanceof L){if(r.name==="add")return new Mf(r);if(r.name==="subtract")return new Uf(r);if(r.name==="multiply")return new Gf(r);if(r.name==="divide")return new Hf(r);if(r.name==="mod")return new qf(r);if(r.name==="and")return new jf(r);if(r.name==="equal")return new rd(r);if(r.name==="not_equal")return new sd(r);if(r.name==="less_than")return new id(r);if(r.name==="less_than_or_equal")return new od(r);if(r.name==="greater_than")return new ad(r);if(r.name==="greater_than_or_equal")return new cd(r);if(r.name==="array_concat")return new ud(r);if(r.name==="array_reverse")return new ld(r);if(r.name==="array_contains")return new hd(r);if(r.name==="array_contains_all")return new Bd(r);if(r.name==="array_contains_any")return new fd(r);if(r.name==="array_length")return new dd(r);if(r.name==="array_element")return new pd(r);if(r.name==="equal_any")return new Hu(r);if(r.name==="not_equal_any")return new zf(r);if(r.name==="is_nan")return new Wf(r);if(r.name==="is_not_nan")return new Qf(r);if(r.name==="is_null")return new $f(r);if(r.name==="is_not_null")return new Yf(r);if(r.name==="is_error")return new Xf(r);if(r.name==="exists")return new Zf(r);if(r.name==="not")return new Pi(r);if(r.name==="or")return new Kf(r);if(r.name==="xor")return new Jf(r);if(r.name==="conditional")return new ed(r);if(r.name==="maximum")return new td(r);if(r.name==="minimum")return new nd(r);if(r.name==="reverse")return new gd(r);if(r.name==="replace_first")return new md(r);if(r.name==="replace_all")return new Cd(r);if(r.name==="char_length")return new Ed(r);if(r.name==="byte_length")return new _d(r);if(r.name==="like")return new yd(r);if(r.name==="regex_contains")return new wd(r);if(r.name==="regex_match")return new Dd(r);if(r.name==="string_contains")return new Id(r);if(r.name==="starts_with")return new Td(r);if(r.name==="ends_with")return new bd(r);if(r.name==="to_lower")return new Ad(r);if(r.name==="to_upper")return new vd(r);if(r.name==="trim")return new Sd(r);if(r.name==="string_concat")return new Rd(r);if(r.name==="map_get")return new Pd(r);if(r.name==="cosine_distance")return new Nd(r);if(r.name==="dot_product")return new Od(r);if(r.name==="euclidean_distance")return new xd(r);if(r.name==="vector_length")return new Fd(r);if(r.name==="unix_micros_to_timestamp")return new Ld(r);if(r.name==="timestamp_to_unix_micros")return new Md(r);if(r.name==="unix_millis_to_timestamp")return new kd(r);if(r.name==="timestamp_to_unix_millis")return new Ud(r);if(r.name==="unix_seconds_to_timestamp")return new Vd(r);if(r.name==="timestamp_to_unix_seconds")return new Gd(r);if(r.name==="timestamp_add")return new Hd(r);if(r.name==="timestamp_subtract")return new qd(r)}throw new Error(`Unknown Expr : ${r}`)}var Lf=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===_n)return A.newValue({referenceValue:aa(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return A.newValue({timestampValue:uu(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return A.newValue({timestampValue:uu(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?va(n)?A.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:uu(i.serializer,ie.fromTimestamp(ui(o)))};if(i.serverTimestampBehavior==="previous"){let c=Sa(o);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,n)):A.newValue(n):A.Ni()}},kf=class{constructor(e){this.expr=e}evaluate(e,t){return A.newValue(this.expr._getValue())}},Vf=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>se(s).evaluate(e,t));return n.some(s=>s.Li())?A.Mi():A.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function ht(r){return Dn(r)?Number(r.doubleValue):Number(r.integerValue)}function Sn(r){return BigInt(r.integerValue)}var PA=BigInt("0x7fffffffffffffff"),NA=-BigInt("0x8000000000000000"),vs=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length>=2,24778);let n=se(this.expr.params[0]).evaluate(e,t),s=se(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let o of this.expr.params.slice(2)){let c=se(o).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return A.Mi();if(e.$i()||t.$i())return A.Bi();let n=e.value,s=t.value;if(!Dn(n)&&!wn(n)||!Dn(s)&&!wn(s))return A.Mi();if(Dn(n)||Dn(s)){let i=this.ki(n,s);return i?A.newValue(i):A.Mi()}if(wn(n)&&wn(s)){let i=this.Qi(n,s);return i===void 0?A.Mi():typeof i=="number"?A.newValue({doubleValue:i}):i<NA||i>PA?A.Mi():A.newValue({integerValue:`${i}`})}return A.Mi()}};function tr(r,e){return Ye(r)!==Ye(e)?"TYPE_MISMATCH":at(r)||at(e)?"NOT_EQ":Gt(r)&&Gt(e)?"EQ":Gt(r)||Gt(e)?"NULL":gi(r)&&gi(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(n.values?.length??0);o++){let c=n.values[o],u=s.values[o];switch(tr(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:te(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):MB(r)&&MB(e)||ls(r)&&ls(e)?(function(n,s){let i=n.fields||{},o=s.fields||{};if(ds(i)!==ds(o))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(tr(i[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return en(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var Mf=class extends vs{Qi(e,t){return Sn(e)+Sn(t)}ki(e,t){return{doubleValue:ht(e)+ht(t)}}},Uf=class extends vs{constructor(e){super(e),this.expr=e}Qi(e,t){return Sn(e)-Sn(t)}ki(e,t){return{doubleValue:ht(e)-ht(t)}}},Gf=class extends vs{constructor(e){super(e),this.expr=e}Qi(e,t){return Sn(e)*Sn(t)}ki(e,t){return{doubleValue:ht(e)*ht(t)}}},Hf=class extends vs{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Sn(t);if(n!==BigInt(0))return Sn(e)/n}ki(e,t){let n=ht(t);return n===0?{doubleValue:li(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:ht(e)/n}}},qf=class extends vs{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Sn(t);if(n!==BigInt(0))return Sn(e)%n}ki(e,t){let n=ht(t);if(n!==0)return{doubleValue:ht(e)%n}}},jf=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return A.newValue(ot);break;case"NULL":s=!0;break;default:n=!0}}return n?A.Mi():s?A.Bi():A.newValue(xt)}},Pi=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,9634);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return A.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return A.Bi();default:return A.Mi()}}},Kf=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return A.newValue(xt);break;case"NULL":s=!0;break;default:n=!0}}return n?A.Mi():s?A.Bi():A.newValue(ot)}},Jf=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":n=r.xor(n,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return A.Mi()}}return s?A.Bi():A.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},Hu=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,55094);let n=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return A.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();for(let o of i.value?.arrayValue?.values??[])switch(Gt(s.value)&&Gt(o)?"EQ":tr(s.value,o)){case"EQ":return A.newValue(xt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:te(44608,{value:s.value,candidate:o})}return n?A.Bi():A.newValue(ot)}},zf=class{constructor(e){this.expr=e}evaluate(e,t){return new Pi(new L("not",[new L("equal_any",this.expr.params)])).evaluate(e,t)}},Wf=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,23322);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return A.newValue(ot);case"DOUBLE":return A.newValue({booleanValue:isNaN(ht(n.value))});case"NULL":return A.Bi();default:return A.Mi()}}},Qf=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,50406),new Pi(new L("not",[new L("is_nan",this.expr.params)])).evaluate(e,t)}},$f=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,23123),se(this.expr.params[0]).evaluate(e,t).type){case"NULL":return A.newValue(xt);case"UNSET":case"ERROR":return A.Mi();default:return A.newValue(ot)}}},Yf=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,23167),new Pi(new L("not",[new L("is_null",this.expr.params)])).evaluate(e,t)}},Xf=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,5228),se(this.expr.params[0]).evaluate(e,t).type==="ERROR"?A.newValue(xt):A.newValue(ot)}},Zf=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,6877),se(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return A.Mi();case"UNSET":return A.newValue(ot);default:return A.newValue(xt)}}},ed=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,11706);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?se(this.expr.params[1]).evaluate(e,t):se(this.expr.params[2]).evaluate(e,t);case"NULL":return se(this.expr.params[2]).evaluate(e,t);default:return A.Mi()}}},td=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>se(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ft(i.value,s.value)>0?i:s}return s===void 0?A.Bi():s}},nd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>se(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ft(i.value,s.value)<0?i:s}return s===void 0?A.Bi():s}},Nr=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return A.Mi()}let s=se(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return A.Mi()}return this.Wi(n,s)}},rd=class extends Nr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return A.newValue(xt);if(e.$i()||t.$i()||at(e.value)||at(t.value)||Ye(e.value)!==Ye(t.value))return A.newValue(ot);switch(tr(e.value,t.value)){case"EQ":return A.newValue(xt);case"NOT_EQ":return A.newValue(ot);case"NULL":return A.Bi();default:te(44615,{left:e,right:t})}}},sd=class extends Nr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(tr(e.value,t.value)){case"EQ":return A.newValue(ot);case"NOT_EQ":case"TYPE_MISMATCH":return A.newValue(xt);case"NULL":return A.Bi();default:te(44614,{left:e,right:t})}}},id=class extends Nr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ye(e.value)!==Ye(t.value)||at(e.value)||at(t.value)?A.newValue(ot):A.newValue({booleanValue:Ft(e.value,t.value)<0})}},od=class extends Nr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ye(e.value)!==Ye(t.value)||at(e.value)||at(t.value)?A.newValue(ot):tr(e.value,t.value)==="EQ"?A.newValue(xt):A.newValue({booleanValue:Ft(e.value,t.value)<0})}},ad=class extends Nr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ye(e.value)!==Ye(t.value)||at(e.value)||at(t.value)?A.newValue(ot):A.newValue({booleanValue:Ft(e.value,t.value)>0})}},cd=class extends Nr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ye(e.value)!==Ye(t.value)||at(e.value)||at(t.value)?A.newValue(ot):tr(e.value,t.value)==="EQ"?A.newValue(xt):A.newValue({booleanValue:Ft(e.value,t.value)>0})}},ud=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ld=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,216);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return A.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return A.newValue({arrayValue:{values:[...s].reverse()}})}default:return A.Mi()}}},hd=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===2,52884),new Hu(new L("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},Bd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,1392);let n=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of o){let l=!1;n=!1;for(let B of c){switch(Gt(u)&&Gt(B)?"EQ":tr(u,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:te(44613,{value:B,search:u})}if(l)break}if(!l)return A.newValue(ot)}return A.newValue(xt)}},fd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,2680);let n=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of o)switch(Gt(u)&&Gt(l)?"EQ":tr(u,l)){case"EQ":return A.newValue(xt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:te(60403,{value:u,search:l})}return n?A.Bi():A.newValue(ot)}},dd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,38605);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return A.Bi();case"ARRAY":return A.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return A.Mi()}}},pd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},gd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1508);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return A.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Le.fromBase64String(s).toUint8Array();return i.reverse(),A.newValue({bytesValue:Le.fromUint8Array(i).toBase64()})}return A.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,c=>c.segment).reverse();return A.newValue({stringValue:o.join("")})}default:return A.Mi()}}},md=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Cd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Ed=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,19400);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return A.Bi();case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=o.codePointAt(u+1);B!==void 0&&B>=56320&&B<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(n.value.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}default:return A.Mi()}}},_d=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,8486);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?A.newValue({integerValue:Le.fromBase64String(s).toUint8Array().length}):A.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=o.codePointAt(u+1);if(B===void 0||!(B>=56320&&B<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(n.value?.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}case"NULL":return A.Bi();default:return A.Mi()}}},Or=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return A.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return A.Mi()}return n?A.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},yd=class extends Or{Gi(e,t){try{let n=(function(o){let c="";for(let u=0;u<o.length;u++){let l=o.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=tu.compile(n);return A.newValue({booleanValue:s.matches(e)})}catch(n){return Zt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),A.Mi()}}},wd=class extends Or{Gi(e,t){try{let n=tu.compile(t);return A.newValue({booleanValue:n.test(e)})}catch{return Zt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),A.Mi()}}},Dd=class extends Or{Gi(e,t){try{return A.newValue({booleanValue:tu.compile(t).matches(e)})}catch{return Zt(`Invalid regex pattern found in regex_match: ${t}, returning error`),A.Mi()}}},Id=class extends Or{Gi(e,t){return A.newValue({booleanValue:e.includes(t)})}},Td=class extends Or{Gi(e,t){return A.newValue({booleanValue:e.startsWith(t)})}},bd=class extends Or{Gi(e,t){return A.newValue({booleanValue:e.endsWith(t)})}},Ad=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,29079);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return A.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return A.Bi();default:return A.Mi()}}},vd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,60487);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return A.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Sd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,28544);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return A.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return A.Bi();default:return A.Mi()}}},Rd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(o=>se(o).evaluate(e,t)),s="",i=!1;for(let o of n)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return A.Mi()}return i?A.Bi():A.newValue({stringValue:s})}},Pd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,4483);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return A.Ni();case"MAP":break;default:return A.Mi()}let s=se(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return A.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?A.Ni():A.newValue(i)}},fa=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return A.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let o=UB(s.value),c=UB(i.value);if(o===void 0||c===void 0||o.values?.length!==c.values?.length)return A.Mi();let u=this.ji(o,c);return u===void 0||isNaN(u)?A.Mi():A.newValue({doubleValue:u})}},Nd=class extends fa{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,o=0,c=0;for(let l=0;l<n.length;l++){if(!$n(n[l])||!$n(s[l]))return;let B=ht(n[l]),d=ht(s[l]);i+=B*d,o+=B*B,c+=d*d}let u=Math.sqrt(o)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},Od=class extends fa{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!$n(n[o])||!$n(s[o]))return;i+=ht(n[o])*ht(s[o])}return i}},xd=class extends fa{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!$n(n[o])||!$n(s[o]))return;let c=ht(n[o]),u=ht(s[o]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},Fd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,39044);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=UB(n.value);return A.newValue({integerValue:s?.values?.length??0})}case"NULL":return A.Bi();default:return A.Mi()}}},da=BigInt(-62135596800),pa=BigInt(253402300799),qu=BigInt(1e3),Dr=BigInt(1e6),OA=da*qu,xA=pa*qu+BigInt(999),FA=da*Dr,LA=pa*Dr+BigInt(999999);function jp(r){return r>=FA&&r<=LA}function jy(r){return r>=da&&r<=pa}function ga(r,e){let t=BigInt(r);return!(t<da||t>pa)&&!(e<0||e>=1e9)&&(t!==da||e===0)&&!(t===pa&&e>999999999)}function Ky(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Kp(r){return BigInt(r.seconds)*Dr+BigInt(Math.trunc(r.nanoseconds/1e3))}var ma=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return A.Bi();default:return A.Mi()}}},Ld=class extends ma{toTimestamp(e){if(!jp(e))return A.Mi();let t=Number(e/Dr),n=Number(e%Dr*BigInt(1e3)),s=Ky(t,n);return t=s.seconds,n=s.nanos,ga(t,n)?A.newValue({timestampValue:{seconds:t,nanos:n}}):A.Mi()}},kd=class extends ma{toTimestamp(e){if(!(function(o){return o>=OA&&o<=xA})(e))return A.Mi();let t=Number(e/qu),n=Number(e%qu*BigInt(1e6)),s=Ky(t,n);return t=s.seconds,n=s.nanos,ga(t,n)?A.newValue({timestampValue:{seconds:t,nanos:n}}):A.Mi()}},Vd=class extends ma{toTimestamp(e){if(!jy(e))return A.Mi();let t=Number(e);return A.newValue({timestampValue:{seconds:t,nanos:0}})}},Ca=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return A.Bi();default:return A.Mi()}let s=Lp(n.value.timestampValue);return ga(s.seconds,s.nanoseconds)?this.zi(s):A.Mi()}},Md=class extends Ca{zi(e){let t=Kp(e);return jp(t)?A.newValue({integerValue:`${t.toString()}`}):A.Mi()}},Ud=class extends Ca{zi(e){let t=Kp(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?A.newValue({integerValue:n.toString()}):A.newValue({integerValue:(n-BigInt(1)).toString()})}},Gd=class extends Ca{zi(e){let t=BigInt(e.seconds);return jy(t)?A.newValue({integerValue:t.toString()}):A.Mi()}},ju=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return A.Mi()}let i=se(this.expr.params[1]).evaluate(e,t),o;switch(i.type){case"STRING":if(o=(function(Z){switch(Z){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return A.Mi();break;case"NULL":n=!0;break;default:return A.Mi()}let c=se(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let u=BigInt(c.value.integerValue),l;try{switch(o){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return A.Mi()}if(o!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(o)))return A.Mi()}catch(j){return Zt(`Error during timestamp arithmetic: ${j}`),A.Mi()}let B=Lp(s.value.timestampValue);if(!ga(B.seconds,B.nanoseconds))return A.Mi();let d=Kp(B),m=this.Ji(d,l);if(!jp(m))return A.Mi();let _=Number(m/Dr),g=m%Dr,N=Number((g<0?g+Dr:g)*BigInt(1e3)),O=g<0?_-1:_;return ga(O,N)?A.newValue({timestampValue:{seconds:O,nanos:N}}):A.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Hd=class extends ju{Ji(e,t){return e+t}},qd=class extends ju{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ea(r){if((r=qy(r))instanceof Sr)return`fld(${r.fieldName})`;if(r instanceof Ai)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof He?`ref(${t.path})`:t instanceof qt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof L)return`fn(${r.name},[${r.params.map(Ea).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Ea).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function kA(r){if(r instanceof Vu)return`${r._name}(${iu(r.fields)})`;if(r instanceof Mu){let e=`${r._name}(${iu(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${iu(r.groups)})`),e}if(r instanceof Uu)return`${r._name}(${iu(r.groups)})`;if(r instanceof vi)return`${r._name}(${r.gi})`;if(r instanceof Si)return`${r._name}(${r.collectionId})`;if(r instanceof ha)return`${r._name}()`;if(r instanceof Ba)return`${r._name}(${r.yi.sort()})`;if(r instanceof Ri)return`${r._name}(${Ea(r.condition)})`;if(r instanceof er)return`${r._name}(${r.limit})`;if(r instanceof ln)return`${r._name}(${(function(t){return t.map(n=>`${Ea(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function iu(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Ea(t)}`).join(",")}`}function Kn(r){return r.stages.map(e=>kA(e)).join("|")}function Jy(r,e){return Kn(r)===Kn(e)}function et(r){return r instanceof ut}function T_(r){return et(r)?Kn(r):jo(r)}function zy(r){return et(r)?Kn(r):(function(t){return`${fy(Tn(t))}|lt:${t.limitType}`})(r)}function gl(r,e){return r instanceof ut&&e instanceof ut?Jy(r,e):!(r instanceof ut&&!(e instanceof ut)||!(r instanceof ut)&&e instanceof ut)&&Ub(r,e)}function Wy(r){return as(r)?Kn(r):fy(r)}function Qy(r,e){return r instanceof ut&&e instanceof ut?Jy(r,e):!(r instanceof ut&&!(e instanceof ut)||!(r instanceof ut)&&e instanceof ut)&&dy(r,e)}function VA(r,e){let t=(function(s){let i=!1,o=[];for(let c of s)if(c instanceof ln)if(i=!0,c.orderings.some(u=>u.expr instanceof Sr&&u.expr.fieldName===_n))o.push(c);else{let u=c.orderings.map(l=>l);u.push(lu(_n).ascending()),o.push(new ln(u,{}))}else c instanceof er&&(i||(o.push(new ln([lu(_n).ascending()],{})),i=!0)),o.push(c);return i||o.push(new ln([lu(_n).ascending()],{})),o})(r.stages);if(r.userDataReader){let n=r.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(n))}return new ut(r.userDataReader.serializer,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jd=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&Rb(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=qo(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=qo(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=yy();return this.mutations.forEach(s=>{let i=e.get(s.key),o=i.overlayedDocument,c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;let u=oy(o,c);u!==null&&n.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(ie.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),de())}isEqual(e){return this.batchId===e.batchId&&ci(this.mutations,e.mutations,(t,n)=>a_(t,n))&&ci(this.baseMutations,e.baseMutations,(t,n)=>a_(t,n))}},Kd=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){ee(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return qb})(),i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,n[o].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $y="";function MA(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=b_(e)),e=UA(r.get(t),e);return b_(e)}function UA(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case $y:t+="";break;default:t+=i}}return t}function b_(r){return r+$y+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GA="remoteDocuments",Yy="owner";var Xy="mutationQueues";var Zy="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ew="documentMutations",HA="remoteDocumentsV14";var tw="remoteDocumentGlobal";var nw="targets";var rw="targetDocuments";var sw="targetGlobal",iw="collectionParents";var ow="clientMetadata";var aw="bundles";var cw="namedQueries";var qA="indexConfiguration";var jA="indexState";var KA="indexEntries";var uw="documentOverlays";var JA="globals";var zA=[Xy,Zy,ew,GA,nw,Yy,sw,rw,ow,tw,iw,aw,cw],AN=[...zA,uw],WA=[Xy,Zy,ew,HA,nw,Yy,sw,rw,ow,tw,iw,aw,cw,uw],QA=WA,$A=[...QA,qA,jA,KA];var vN=[...$A,JA];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jd=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ni=class r{constructor(e,t,n,s,i=ie.min(),o=ie.min(),c=Le.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zd=class{constructor(e){this.es=e}};function YA(r){let e=iA({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?sa(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ku=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Pe(e.integerValue));else if("doubleValue"in e){let n=Pe(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(un(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=Op(e);if(n===pe.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===pe.ge)this.Ss(e.mapValue,t);else if(n===pe.me)this.As(t,999);else if(n===pe.fe)this.As(t,7);else if(n===pe.de){let s=e.mapValue?.fields,i=s?.[fi],o=i?.bytesValue,c=un(o).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(Le.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===pe.Pe)this.vs(e.mapValue,t);else if(n===pe.Ve)this.Ds(e.mapValue,t);else if(n===pe.Ie)this.Cs(e.mapValue,t);else if(n===pe.Re)this.Fs(e.mapValue,t);else if(n===pe.Ae){let s=parseFloat(e.mapValue.fields[Qn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):te(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),li(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Pe(e.fields[kr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Wn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=ps,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Pe(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);ne.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[Gn].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[gs]?.stringValue||"";t.ys(un(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[fi]?.bytesValue||"";t.ys(un(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[yn]?.mapValue?.fields||{};s&&(t.Ls(s[hi]?.stringValue||""),t.Ls(s[Bi]?.stringValue||"")),this.gs(t)}};Ku.$s=new Ku;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wd=class{constructor(){this.f_=new Qd}addToCollectionParentIndex(e,t){return this.f_.add(t),G.resolve()}getCollectionParents(e,t){return G.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return G.resolve()}deleteFieldIndex(e,t){return G.resolve()}deleteAllFieldIndexes(e){return G.resolve()}createTargetIndexes(e,t){return G.resolve()}getDocumentsMatchingTarget(e,t){return G.resolve(null)}getIndexType(e,t){return G.resolve(0)}getFieldIndexes(e,t){return G.resolve([])}getNextCollectionGroupToUpdate(e){return G.resolve(null)}getMinOffset(e,t){return G.resolve(Is.min())}getMinOffsetFromCollectionGroup(e,t){return G.resolve(Is.min())}updateCollectionGroup(e,t,n){return G.resolve()}updateIndexEntries(e,t){return G.resolve()}},Qd=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new tt(_e.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new tt(_e.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SN=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ss=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function lw(r,e){let t=e;for(let n of r.stages)t=ZA({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function ml(r,e){return lw(r,[e]).length>0}function XA(r,e){return et(r)?ml(r,e):cl(r,e)}function ZA(r,e,t){if(e instanceof vi)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Ri)return(function(s,i,o){return o.filter(c=>{let u=Wo(se(i.condition).evaluate(s,c));return u!==void 0&&en(u,xt)})})(r,e,t);if(e instanceof Si)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof ha)return(function(s,i,o){return o.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof Ba)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof er)return(function(s,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof ln)return(function(s,i,o){let c=i.orderings.map(u=>({no:se(u.expr),direction:u.direction}));return[...o].sort((u,l)=>{for(let{no:B,direction:d}of c){let m=Wo(B.evaluate(s,u)),_=Wo(B.evaluate(s,l)),g=Ft(m??di,_??di);if(g!==0)return d==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function $d(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof ln)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=Wo(se(s.expr).evaluate({serializer:r.serializer},t)),o=Wo(se(s.expr).evaluate({serializer:r.serializer},n)),c=Ft(i||di,o||di);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function OB(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof er)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yd=class{constructor(){this.changes=new Xn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,jt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?G.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xd=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zd=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&qo(n.mutation,s,Yt.empty(),xe.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,de()).next(()=>n))}getLocalViewOfDocuments(e,t,n=de()){let s=yr();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let o=ei();return i.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let n=yr();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,de()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,n,s){let i=Nt(),o=Ko(),c=(function(){return Ko()})();return t.forEach((u,l)=>{let B=n.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof bn)?i=i.insert(l.key,l):B!==void 0?(o.set(l.key,B.mutation.getFieldMask()),qo(B.mutation,l,B.mutation.getFieldMask(),xe.now())):o.set(l.key,Yt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,B)=>o.set(l,B)),t.forEach((l,B)=>c.set(l,new Xd(B,o.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let n=Ko(),s=new Ve((o,c)=>o-c),i=de();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let B=n.get(u)||Yt.empty();B=c.applyToLocalView(l,B),n.set(u,B);let d=(s.get(c.batchId)||de()).add(u);s=s.insert(c.batchId,d)})}).next(()=>{let o=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,B=u.value,d=yy();B.forEach(m=>{if(!i.has(m)){let _=oy(t.get(m),n.get(m));_!==null&&d.set(m,_),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,l,d))}return G.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return et(t)?this.getDocumentsMatchingPipeline(e,t,n,s):Vb(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):ol(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):G.resolve(yr()),c=ra,u=i;return o.next(l=>G.forEach(l,(B,d)=>(c<d.largestBatchId&&(c=d.largestBatchId),i.get(B)?G.resolve():this.remoteDocumentCache.getEntry(e,B).next(m=>{u=u.insert(B,m)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,de())).next(B=>({batchId:c,changes:_y(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ne(t)).next(n=>{let s=ei();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,o=ei();return this.indexManager.getCollectionParents(e,i).next(c=>G.forEach(c,u=>{let l=(function(d,m){return new br(m,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(B=>{B.forEach((d,m)=>{o=o.insert(d,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>cl(t,c)))}getDocumentsMatchingPipeline(e,t,n,s){if(wr(t)==="collection_group"){let i=qp(t),o=ei();return this.indexManager.getCollectionParents(e,i).next(c=>G.forEach(c,u=>{let l=(function(d,m){let _=d.stages.map(g=>g instanceof Si?new vi(m.canonicalString(),{}):g);return new ut(d.serializer,_)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(B=>{B.forEach((d,m)=>{o=o.insert(d,m)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(o=>{switch(i=o,wr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let c=de();for(let u of Ff(t))c=c.add(ne.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new H("invalid-argument",`Invalid pipeline source to execute offline: ${Kn(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>ml(t,c)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,o)=>{let c=o.getKey();t.get(c)===null&&(t=t.insert(c,jt.newInvalidDocument(c)))});let s=ei();return t.forEach((i,o)=>{let c=e.get(i);c!==void 0&&qo(c.mutation,o,Yt.empty(),xe.now()),n(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(e,t,n){switch(wr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,_e.fromString(pl(t)),n);case"collection_group":throw new H("invalid-argument",`Unexpected collection group pipeline: ${Kn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Ff(t).map(s=>ne.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new H("invalid-argument",`Failed to get overlays for pipeline: ${Kn(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ep=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return G.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Ht(s.createTime)}})(t)),G.resolve()}getNamedQuery(e,t){return G.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:YA(s.bundledQuery),readTime:Ht(s.readTime)}})(t)),G.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tp=class{constructor(){this.overlays=new Ve(ne.comparator),this.ho=new Map}getOverlay(e,t){return G.resolve(this.overlays.get(t))}getOverlays(e,t){let n=yr();return G.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=yr();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),G.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),G.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),G.resolve()}getOverlaysForCollection(e,t,n){let s=yr(),i=t.length+1,o=new ne(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>n&&s.set(u.getKey(),u)}return G.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new Ve((l,B)=>l-B),o=this.overlays.getIterator();for(;o.hasNext();){let l=o.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let B=i.get(l.largestBatchId);B===null&&(B=yr(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let c=yr(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,B)=>c.set(l,B)),!(c.size()>=s)););return G.resolve(c)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let o=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new Jd(t,n));let i=this.ho.get(t);i===void 0&&(i=de(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var np=class{constructor(){this.sessionToken=Le.EMPTY_BYTE_STRING}getSessionToken(e){return G.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,G.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _a=class{constructor(){this.To=new tt($e.Po),this.Io=new tt($e.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new $e(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new $e(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new ne(new _e([])),n=new $e(t,e),s=new $e(t,e+1),i=[];return this.Io.forEachInRange([n,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ne(new _e([])),n=new $e(t,e),s=new $e(t,e+1),i=de();return this.Io.forEachInRange([n,s],o=>{i=i.add(o.key)}),i}containsKey(e){let t=new $e(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},$e=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ne.comparator(e.key,t.key)||Be(e.wo,t.wo)}static Ro(e,t){return Be(e.wo,t.wo)||ne.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rp=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new tt($e.Po)}checkEmpty(e){return G.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new jd(i,t,n,s);this.mutationQueue.push(o);for(let c of s)this.bo=this.bo.add(new $e(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return G.resolve(o)}lookupMutationBatch(e,t){return G.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return G.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return G.resolve(this.mutationQueue.length===0?Pp:this.ss-1)}getAllMutationBatches(e){return G.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new $e(t,0),s=new $e(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],o=>{let c=this.So(o.wo);i.push(c)}),G.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new tt(Be);return t.forEach(s=>{let i=new $e(s,0),o=new $e(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],c=>{n=n.add(c.wo)})}),G.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;ne.isDocumentKey(i)||(i=i.child(""));let o=new $e(new ne(i),0),c=new tt(Be);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},o),G.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ee(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return G.forEach(t.mutations,s=>{let i=new $e(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new $e(t,0),s=this.bo.firstAfterOrEqual(n);return G.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,G.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sp=class{constructor(e){this.Co=e,this.docs=(function(){return new Ve(ne.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,o=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return G.resolve(n?n.document.mutableCopy():jt.newInvalidDocument(t))}getEntries(e,t){let n=Nt();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():jt.newInvalidDocument(s))}),G.resolve(n)}getAllEntries(e){let t=Nt();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),G.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,o;et(t)?(i=_e.fromString(pl(t)),o=B=>ml(t,B)):(i=t.path,o=B=>cl(t,B));let c=Nt(),u=new ne(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:B,value:{document:d}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||Lb(Fb(d),n)<=0||(s.has(d.key)||o(d))&&(c=c.insert(d.key,d.mutableCopy()))}return G.resolve(c)}getAllFromCollectionGroup(e,t,n,s){te(9500)}Fo(e,t){return G.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new ip(this)}getSize(e){return G.resolve(this.size)}},ip=class extends Yd{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),G.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var op=class{constructor(e){this.persistence=e,this.Oo=new Xn(t=>Wy(t),Qy),this.lastRemoteSnapshotVersion=ie.min(),this.highestTargetId=0,this.Mo=0,this.No=new _a,this.targetCount=0,this.Bo=Ss.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),G.resolve()}getLastRemoteSnapshotVersion(e){return G.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return G.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),G.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),G.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Ss(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,G.resolve()}updateTargetData(e,t){return this.J_(t),G.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,G.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((o,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),G.waitFor(i).next(()=>s)}getTargetCount(e){return G.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return G.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),G.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),G.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),G.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return G.resolve(n)}containsKey(e,t){return G.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ju=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Ti(0),this.Uo=!1,this.Uo=!0,this.ko=new np,this.referenceDelegate=e(this),this.Qo=new op(this),this.indexManager=new Wd,this.remoteDocumentCache=(function(s){return new sp(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new zd(t),this.Ko=new ep(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new tp,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new rp(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){Q("MemoryPersistence","Starting transaction:",e);let s=new ap(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return G.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},ap=class extends Cf{constructor(e){super(),this.currentSequenceNumber=e}},cp=class r{constructor(e){this.persistence=e,this.zo=new _a,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw te(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),G.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),G.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),G.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return G.forEach(this.Yo,n=>{let s=ne.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,ie.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return G.or([()=>G.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},zu=class r{constructor(e,t){this.persistence=e,this.Xo=new Xn(n=>MA(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=_A(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return G.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return G.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?G.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,o=>this.eo(e,o,t).next(c=>{c||(n++,i.removeEntry(o,ie.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),G.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),G.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),G.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),G.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=pu(e.data.value)),t}eo(e,t,n){return G.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return G.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var up=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=de(),s=de();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ev(r,e){return ne.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lp=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hp=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return nC()?8:CA(gt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(o=>{i.result=o})}).next(()=>{if(i.result)return;let o=new lp;return this.Ja(e,t,o).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,o,c.size)})}).next(()=>i.result)}Ya(e,t,n,s){return et(t)?G.resolve():n.documentReadCount<this.Wa?(Xs()<=fe.DEBUG&&Q("QueryEngine","SDK will not create cache indexes for query:",jo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),G.resolve()):(Xs()<=fe.DEBUG&&Q("QueryEngine","Query:",jo(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(Xs()<=fe.DEBUG&&Q("QueryEngine","The SDK decides to create cache indexes for query:",jo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Tn(t))):G.resolve())}za(e,t){if(et(t))return G.resolve(null);let n=t;if(f_(n))return G.resolve(null);let s=Tn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=sa(n,null,"F"),s=Tn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(o=>{let c=de(...o);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let B=this.Za(n,u);return this.Xa(n,B,c,l.readTime)?this.za(e,sa(n,null,"F")):this.eu(e,B,n,l)}))})))}Ha(e,t,n,s){return(et(t)?(function(o){for(let c of o.stages){if(c instanceof er||c instanceof Gu)return!1;if(c instanceof Ri){if(c.condition instanceof Fu&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof Sr&&c.condition._expr.params[0].fieldName===_n)continue;return!1}}return!0})(t):f_(t))||s.isEqual(ie.min())?G.resolve(null):this.ja.getDocuments(e,n).next(i=>{let o=this.Za(t,i);return this.Xa(t,o,n,s)?G.resolve(null):(Xs()<=fe.DEBUG&&Q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),T_(t)),this.eu(e,o,t,xb(s,ra)).next(c=>c))})}Za(e,t){let n,s;return et(e)?(n=new tt(ev),s=i=>ml(e,i)):(n=new tt(Fp(e)),s=i=>cl(e,i)),t.forEach((i,o)=>{s(o)&&(n=n.add(o))}),n}Xa(e,t,n,s){if(et(e))return(function(c){return c.stages.some(u=>u instanceof er||u instanceof Gu)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return Xs()<=fe.DEBUG&&Q("QueryEngine","Using full collection scan to execute query:",T_(t)),this.ja.getDocumentsMatchingQuery(e,t,Is.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jp="LocalStore",tv=3e8,Bp=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Ve(Be),this.ru=new Xn(i=>Wy(i),Qy),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Zd(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function nv(r,e,t,n){return new Bp(r,e,t,n)}async function hw(r,e){let t=oe(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let o=[],c=[],u=de();for(let l of s){o.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}for(let l of i){c.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}return t.localDocuments.getDocuments(n,u).next(l=>({ou:l,removedBatchIds:o,addedBatchIds:c}))})})}function rv(r,e){let t=oe(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,B){let d=l.batch,m=d.keys(),_=G.resolve();return m.forEach(g=>{_=_.next(()=>B.getEntry(u,g)).next(N=>{let O=l.docVersions.get(g);ee(O!==null,48541),N.version.compareTo(O)<0&&(d.applyToRemoteDocument(N,l),N.isValidDocument()&&(N.setReadTime(l.commitVersion),B.addEntry(N)))})}),_.next(()=>c.mutationQueue.removeMutationBatch(u,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(c){let u=de();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function Bw(r){let e=oe(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function sv(r,e){let t=oe(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let o=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((B,d)=>{let m=s.get(d);if(!m)return;c.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,d)));let _=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?_=_.withResumeToken(Le.EMPTY_BYTE_STRING,ie.min()).withLastLimboFreeSnapshotVersion(ie.min()):B.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(B.resumeToken,n)),s=s.insert(d,_),(function(N,O,j){return N.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=tv?!0:j.addedDocuments.size+j.modifiedDocuments.size+j.removedDocuments.size>0})(m,_,B)&&c.push(t.Qo.updateTargetData(i,_))});let u=Nt(),l=de();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),c.push(iv(i,o,e.documentUpdates).next(B=>{u=B.au,l=B.uu})),!n.isEqual(ie.min())){let B=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));c.push(B)}return G.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function iv(r,e,t){let n=de(),s=de();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let o=Nt();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(ie.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):Q(Jp,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:o,uu:s}})}function ov(r,e){let t=oe(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Pp),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function av(r,e){let t=oe(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,G.resolve(s)):t.Qo.allocateTargetId(n).next(o=>(s=new Ni(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function fp(r,e,t){let n=oe(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,o=>n.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ki(o))throw o;Q(Jp,`Failed to update sequence numbers for target ${e}: ${o}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function A_(r,e,t){let n=oe(r),s=ie.min(),i=de();return n.persistence.runTransaction("Execute query","readwrite",o=>(function(u,l,B){let d=oe(u),m=d.ru.get(B);return m!==void 0?G.resolve(d.nu.get(m)):d.Qo.getTargetData(l,B)})(n,o,et(e)?e:Tn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(o,c.targetId).next(u=>{i=u})}).next(()=>n.tu.getDocumentsMatchingQuery(o,e,t?s:ie.min(),t?i:de())).next(c=>(cv(n,c),{documents:c,cu:i})))}function cv(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||ie.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dp=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(zn(t),this.Au=!1):Q("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rn="RemoteStore",pp=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Ss(1e3),this.xu=new Ss(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{n.enqueueAndForget(async()=>{Os(this)&&(Q(Rn,"Restarting streams for network reachability change."),await(async function(u){let l=oe(u);l.vu.add(4),await Fa(l),l.Fu.set("Unknown"),l.vu.delete(4),await Cl(l)})(this))})}),this.Fu=new dp(n,s)}};async function Cl(r){if(Os(r))for(let e of r.Du)await e(!0)}async function Fa(r){for(let e of r.Du)await e(!1)}function gp(r,e){return r.wu.get(e)||void 0}function fw(r,e){let t=oe(r),n=gp(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(c,u){let l=gp(c,u);l!==void 0&&c.bu.delete(l);let B=(function(m,_){return _%2!=0?m.xu.next():m.Su.next()})(c,u);return c.wu.set(u,B),c.bu.set(B,u),B})(t,e.targetId);Q(Rn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Ni(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),$p(t)?Qp(t):Vi(t).cr()&&Wp(t,i)}function zp(r,e){let t=oe(r),n=Vi(t),s=gp(t,e);Q(Rn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&dw(t,s),t.yu.size===0&&(n.cr()?n.hr():Os(t)&&t.Fu.set("Unknown"))}function Wp(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ie.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void Q(Rn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}Vi(r).wr(e)}function dw(r,e){r.Ou.st(e),Vi(r).br(e)}function Qp(r){r.Ou=new ef({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):de()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),Vi(r).start(),r.Fu.Vu()}function $p(r){return Os(r)&&!Vi(r).ur()&&r.yu.size>0}function Os(r){return oe(r).vu.size===0}function pw(r){r.Ou=void 0}async function uv(r){r.Fu.set("Online")}async function lv(r){r.yu.forEach((e,t)=>{Wp(r,e)})}async function hv(r,e){pw(r),$p(r)?(r.Fu.mu(e),Qp(r)):r.Fu.set("Unknown")}async function Bv(r,e,t){if(r.Fu.set("Online"),e instanceof _u&&e.state===2&&e.cause)try{await(async function(s,i){let o=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,o),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(r,e)}catch(n){Q(Rn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Wu(r,n)}else if(e instanceof oi?r.Ou.It(e):e instanceof Eu?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(ie.min()))try{let n=await Bw(r.localStore);t.compareTo(n)>=0&&await(function(i,o){let c=i.Ou.Ct(o);c.targetChanges.forEach((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(B);d&&i.yu.set(B,d.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,B)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Le.EMPTY_BYTE_STRING,d.snapshotVersion)),dw(i,l);let m=new Ni(d.target,l,B,d.sequenceNumber);Wp(i,m)});let u=(function(B,d){let m=new Map;d.targetChanges.forEach((g,N)=>{let O=B.bu.get(N);O!==void 0&&m.set(O,g)});let _=new Ve(Be);return d.targetMismatches.forEach((g,N)=>{let O=B.bu.get(g);O!==void 0&&(_=_.insert(O,N))}),new ia(d.snapshotVersion,m,_,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(r,t)}catch(n){Q(Rn,"Failed to raise snapshot:",n),await Wu(r,n)}}async function Wu(r,e,t){if(!ki(e))throw e;r.vu.add(1),await Fa(r),r.Fu.set("Offline"),t||(t=()=>Bw(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{Q(Rn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await Cl(r)})}function gw(r,e){return e().catch(t=>Wu(r,t,e))}async function El(r){let e=oe(r),t=xr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:Pp;for(;fv(e);)try{let s=await ov(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,dv(e,s)}catch(s){await Wu(e,s)}mw(e)&&Cw(e)}function fv(r){return Os(r)&&r.gu.length<10}function dv(r,e){r.gu.push(e);let t=xr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function mw(r){return Os(r)&&!xr(r).ur()&&r.gu.length>0}function Cw(r){xr(r).start()}async function pv(r){xr(r).Fr()}async function gv(r){let e=xr(r);for(let t of r.gu)e.vr(t.mutations)}async function mv(r,e,t){let n=r.gu.shift(),s=Kd.from(n,e,t);await gw(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await El(r)}async function Cv(r,e){e&&xr(r).Sr&&await(async function(n,s){if((function(o){return my(o)&&o!==F.ABORTED})(s.code)){let i=n.gu.shift();xr(n).Er(),await gw(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await El(n)}})(r,e),mw(r)&&Cw(r)}async function v_(r,e){let t=oe(r);t.asyncQueue.verifyOperationInProgress(),Q(Rn,"RemoteStore received new credentials");let n=Os(t);t.vu.add(3),await Fa(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await Cl(t)}async function Ev(r,e){let t=oe(r);e?(t.vu.delete(2),await Cl(t)):e||(t.vu.add(2),await Fa(t),t.Fu.set("Unknown"))}function Vi(r){return r.Mu||(r.Mu=(function(t,n,s){let i=oe(t);return i.Mr(),new df(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:uv.bind(null,r),wn:lv.bind(null,r),Sn:hv.bind(null,r),yr:Bv.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),$p(r)?Qp(r):r.Fu.set("Unknown")):(await r.Mu.stop(),pw(r))})),r.Mu}function xr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=oe(t);return i.Mr(),new pf(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:pv.bind(null,r),Sn:Cv.bind(null,r),Dr:gv.bind(null,r),Cr:mv.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await El(r)):(await r.Nu.stop(),r.gu.length>0&&(Q(Rn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ya=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):zn("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mp=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new Xt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let o=Date.now()+n,c=new r(e,t,o,s,i);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new H(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Yp(r,e){if(zn("AsyncQueue",`${e}: ${r}`),ki(r))return new H(F.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qu=class{constructor(){this.activeTargetIds=Jb()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Cp=class{constructor(){this.Qc=new Qu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Qu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xB(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wa=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||ne.comparator(t.key,n.key):(t,n)=>ne.comparator(t.key,n.key),this.keyedMap=ei(),this.sortedSet=new Ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $u=class{constructor(){this.Kc=new Ve(ne.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):te(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Oi=class r{constructor(e,t,n,s,i,o,c,u,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new r(e,t,wa.emptySet(t),o,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&gl(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ep=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},_p=class{constructor(){this.queries=S_(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=oe(t),i=s.queries;s.queries=S_(),i.forEach((o,c)=>{for(let u of c.zc)u.onError(n)})})(this,new H(F.ABORTED,"Firestore shutting down"))}};function S_(){return new Xn(r=>zy(r),gl)}async function Xp(r,e){let t=oe(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Ep,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){let c=Yp(o,`Initialization of query '${et(e.query)?Kn(e.query):jo(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&eg(t)}async function Zp(r,e){let t=oe(r),n=e.query,s=3,i=t.queries.get(n);if(i){let o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function _v(r,e){let t=oe(r),n=!1;for(let s of e){let i=s.query,o=t.queries.get(i);if(o){for(let c of o.zc)c.Xc(s)&&(n=!0);o.jc=s}}n&&eg(t)}function yv(r,e,t){let n=oe(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function eg(r){r.Yc.forEach(e=>{e.next()})}var yp;(function(r){r.Default="default",r.Cache="cache"})(yp||(yp={}));var Da=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Oi(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Oi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==yp.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yu=class{constructor(e){this.key=e}},Xu=class{constructor(e){this.key=e}},wp=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=de(),this.mutatedKeys=de(),this.Rl=et(e)?$d(e):Fp(e),this.Al=new wa(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new $u,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((d,m)=>{let _=s.get(d),g=XA(this.query,m)?m:null,N=!!_&&this.mutatedKeys.has(_.key),O=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),j=!1;_&&g?_.data.isEqual(g.data)?N!==O&&(n.track({type:3,doc:g}),j=!0):this.pl(_,g)||(n.track({type:2,doc:g}),j=!0,(u&&this.Rl(g,u)>0||l&&this.Rl(g,l)<0)&&(c=!0)):!_&&g?(n.track({type:0,doc:g}),j=!0):_&&!g&&(n.track({type:1,doc:_}),j=!0,(u||l)&&(c=!0)),j&&(g?(o=o.add(g),i=O?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});let B=this.gl(this.query);if(B)if(et(this.query)){let d=[];o.forEach(g=>d.push(g));let m=lw(this.query,d),_=new wa($d(this.query));for(let g of m)_=_.add(g);o.forEach(g=>{_.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),o=_}else{let d=this.yl(this.query);for(;o.size>B;){let m=d==="F"?o.last():o.first();o=o.delete(m.key),i=i.delete(m.key),n.track({type:1,doc:m})}}return{Al:o,fl:n,Xa:c,mutatedKeys:i}}gl(e){return et(e)?OB(e)?.limit:e.limit||void 0}yl(e){if(et(e)){let t=OB(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(et(e)){let n=OB(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let o=e.fl.Gc();o.sort((B,d)=>(function(_,g){let N=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return te(20277,{Bt:O})}};return N(_)-N(g)})(B.type,d.type)||this.Rl(B.doc,d.doc)),this.wl(n),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,o.length!==0||l?{snapshot:new Oi(this.query,e.Al,i,o,e.mutatedKeys,u===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new $u,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=de(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Xu(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Yu(n))}),t}vl(e){this.Tl=e.cu,this.Il=de();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Oi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},tg="SyncEngine",Dp=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Ip=class{constructor(e){this.key=e,this.Cl=!1}},Tp=class{constructor(e,t,n,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new Xn(c=>zy(c),gl),this.Ml=new Map,this.Nl=new Set,this.Bl=new Ve(ne.comparator),this.Ll=new Map,this.$l=new _a,this.Ul={},this.kl=new Map,this.Ql=Ss.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function wv(r,e,t=!0){let n=Iw(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await Ew(n,e,t,!0),s}async function Dv(r,e){let t=Iw(r);await Ew(t,e,!0,!1)}async function Ew(r,e,t,n){let s=await av(r.localStore,et(e)?e:Tn(e)),i=s.targetId,o=r.sharedClientState.addLocalQueryTarget(i,t),c;return n&&(c=await Iv(r,e,i,o==="current",s.resumeToken)),r.isPrimaryClient&&t&&fw(r.remoteStore,s),c}async function Iv(r,e,t,n,s){r.Kl=(d,m,_)=>(async function(N,O,j,Z){let X=O.view.dl(j);X.Xa&&(X=await A_(N.localStore,O.query,!1).then(({documents:b})=>O.view.dl(b,X)));let ue=Z&&Z.targetChanges.get(O.targetId),Me=Z&&Z.targetMismatches.get(O.targetId)!=null,Ie=O.view.applyChanges(X,N.isPrimaryClient,ue,Me);return P_(N,O.targetId,Ie.Sl),Ie.snapshot})(r,d,m,_);let i=await A_(r.localStore,e,!0),o=new wp(e,i.cu),c=o.dl(i.documents),u=oa.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=o.applyChanges(c,r.isPrimaryClient,u);P_(r,t,l.Sl);let B=new Dp(e,t,o);return r.Ol.set(e,B),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function Tv(r,e,t){let n=oe(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(o=>!gl(o,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await fp(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&zp(n.remoteStore,s.targetId),bp(n,s.targetId)}).catch(Li)):(bp(n,s.targetId),await fp(n.localStore,s.targetId,!0))}async function bv(r,e){let t=oe(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),zp(t.remoteStore,n.targetId))}async function Av(r,e,t){let n=xv(r);try{let s=await(function(o,c){let u=oe(o),l=xe.now(),B=c.reduce((_,g)=>_.add(g.key),de()),d,m;return u.persistence.runTransaction("Locally write mutations","readwrite",_=>{let g=Nt(),N=de();return u.su.getEntries(_,B).next(O=>{g=O,g.forEach((j,Z)=>{Z.isValidDocument()||(N=N.add(j))})}).next(()=>u.localDocuments.getOverlayedDocuments(_,g)).next(O=>{d=O;let j=[];for(let Z of c){let X=Pb(Z,d.get(Z.key).overlayedDocument);X!=null&&j.push(new bn(Z.key,X,ty(X.value.mapValue),lt.exists(!0)))}return u.mutationQueue.addMutationBatch(_,l,j,c)}).next(O=>{m=O;let j=O.applyToLocalDocumentSet(d,N);return u.documentOverlayCache.saveOverlays(_,O.batchId,j)})}).then(()=>({batchId:m.batchId,changes:_y(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(o,c,u){let l=o.Ul[o.currentUser.toKey()];l||(l=new Ve(Be)),l=l.insert(c,u),o.Ul[o.currentUser.toKey()]=l})(n,s.batchId,t),await La(n,s.changes),await El(n.remoteStore)}catch(s){let i=Yp(s,"Failed to persist write");t.reject(i)}}async function _w(r,e){let t=oe(r);try{let n=await sv(t.localStore,e);e.targetChanges.forEach((s,i)=>{let o=t.Ll.get(i);o&&(ee(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?ee(o.Cl,14607):s.removedDocuments.size>0&&(ee(o.Cl,42227),o.Cl=!1))}),await La(t,n,e)}catch(n){await Li(n)}}function R_(r,e,t){let n=oe(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,o)=>{let c=o.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(o,c){let u=oe(o);u.onlineState=c;let l=!1;u.queries.forEach((B,d)=>{for(let m of d.zc)m.Zc(c)&&(l=!0)}),l&&eg(u)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function vv(r,e,t){let n=oe(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let o=new Ve(ne.comparator);o=o.insert(i,jt.newNoDocument(i,ie.min()));let c=de().add(i),u=new ia(ie.min(),new Map,new Ve(Be),o,Nt(),c);await _w(n,u),n.Bl=n.Bl.remove(i),n.Ll.delete(e),ng(n)}else await fp(n.localStore,e,!1).then(()=>bp(n,e,t)).catch(Li)}async function Sv(r,e){let t=oe(r),n=e.batch.batchId;try{let s=await rv(t.localStore,e);ww(t,n,null),yw(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await La(t,s)}catch(s){await Li(s)}}async function Rv(r,e,t){let n=oe(r);try{let s=await(function(o,c){let u=oe(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let B;return u.mutationQueue.lookupMutationBatch(l,c).next(d=>(ee(d!==null,37113),B=d.keys(),u.mutationQueue.removeMutationBatch(l,d))).next(()=>u.mutationQueue.performConsistencyCheck(l)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(l,B,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,B)).next(()=>u.localDocuments.getDocuments(l,B))})})(n.localStore,e);ww(n,e,t),yw(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await La(n,s)}catch(s){await Li(s)}}function yw(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function ww(r,e,t){let n=oe(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function bp(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||Dw(r,n)})}function Dw(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(zp(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),ng(r))}function P_(r,e,t){for(let n of t)n instanceof Yu?(r.$l.addReference(n.key,e),Pv(r,n)):n instanceof Xu?(Q(tg,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||Dw(r,n.key)):te(19791,{Gl:n})}function Pv(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(Q(tg,"New document in limbo: "+t),r.Nl.add(n),ng(r))}function ng(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new ne(_e.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Ip(t)),r.Bl=r.Bl.insert(t,n),fw(r.remoteStore,new Ni(Tn(Oa(t.path)),n,"TargetPurposeLimboResolution",Ti.Lr))}}async function La(r,e,t){let n=oe(r),s=[],i=[],o=[];n.Ol.isEmpty()||(n.Ol.forEach((c,u)=>{o.push(n.Kl(u,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,B?"current":"not-current")}if(l){s.push(l);let B=up.Qa(u.targetId,l);i.push(B)}}))}),await Promise.all(o),n.Fl.yr(s),await(async function(u,l){let B=oe(u);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>G.forEach(l,m=>G.forEach(m.Ua,_=>B.persistence.referenceDelegate.addReference(d,m.targetId,_)).next(()=>G.forEach(m.ka,_=>B.persistence.referenceDelegate.removeReference(d,m.targetId,_)))))}catch(d){if(!ki(d))throw d;Q(Jp,"Failed to update sequence numbers: "+d)}for(let d of l){let m=d.targetId;if(!d.fromCache){let _=B.nu.get(m),g=_.snapshotVersion,N=_.withLastLimboFreeSnapshotVersion(g);B.nu=B.nu.insert(m,N)}}})(n.localStore,i))}async function Nv(r,e){let t=oe(r);if(!t.currentUser.isEqual(e)){Q(tg,"User change. New user:",e.toKey());let n=await hw(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new H(F.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await La(t,n.ou)}}function Ov(r,e){let t=oe(r),n=t.Ll.get(e);if(n&&n.Cl)return de().add(n.key);{let s=de(),i=t.Ml.get(e);if(!i)return s;for(let o of i??[]){let c=t.Ol.get(o);s=s.unionWith(c.view.Vl)}return s}}function Iw(r){let e=oe(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=_w.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Ov.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=vv.bind(null,e),e.Fl.yr=_v.bind(null,e.eventManager),e.Fl.Wl=yv.bind(null,e.eventManager),e}function xv(r){let e=oe(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Sv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Rv.bind(null,e),e}var Rs=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ul(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return nv(this.persistence,new hp,e.initialUser,this.serializer)}Hl(e){return new Ju(cp.Jo,this.serializer)}zl(e){return new Cp}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Rs.provider={build:()=>new Rs};var Zu=class extends Rs{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){ee(this.persistence.referenceDelegate instanceof zu,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new _f(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new Ju(n=>zu.Jo(n,t),this.serializer)}};var xi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>R_(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=Nv.bind(null,this.syncEngine),await Ev(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new _p})()}createDatastore(e){let t=ul(e.databaseInfo.databaseId),n=fA(e.databaseInfo);return dA(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,o,c){return new pp(n,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,t=>R_(this.syncEngine,t,0),(function(){return vu.En()?new vu:new lf})())}createSyncEngine(e,t){return(function(s,i,o,c,u,l,B){let d=new Tp(s,i,o,c,u,l);return B&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=oe(t);Q(Rn,"RemoteStore shutting down."),n.vu.add(5),await Fa(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};xi.provider={build:()=>new xi};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ap=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new H(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let o=oe(s),c={documents:i.map(d=>aa(o.serializer,d))},u=await o.fn("BatchGetDocuments",o.serializer.databaseId,_e.emptyPath(),c,i.length),l=new Map;u.forEach(d=>{let m=eA(o.serializer,d);l.set(m.key.toString(),m)});let B=[];return i.forEach(d=>{let m=l.get(d.toString());ee(!!m,55234,{key:d}),B.push(m)}),B})(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new ws(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{let s=ne.fromPath(n);this.mutations.push(new gu(s,this.precondition(s)))}),await(async function(n,s){let i=oe(n),o={writes:s.map(c=>Ty(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,_e.emptyPath(),o)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw te(50498,{eE:e.constructor.name});t=ie.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new H(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ie.min())?lt.exists(!1):lt.updateTime(t):lt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ie.min()))throw new H(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return lt.updateTime(t)}return lt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vp=class{constructor(e,t,n,s,i){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=i,this.tE=n.maxAttempts,this.ar=new ua(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new Ap(this.datastore),t=this.iE(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(s=>{this.sE(s)}))}).catch(n=>{this.sE(n)})})}iE(e){try{let t=this.updateFunction(e);return!Ra(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!my(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fr="FirestoreClient",Sp=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=it.UNAUTHENTICATED,this.clientId=ai.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async o=>{Q(Fr,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(Q(Fr,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Xt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Yp(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function FB(r,e){r.asyncQueue.verifyOperationInProgress(),Q(Fr,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await hw(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function N_(r,e){r.asyncQueue.verifyOperationInProgress();let t=await Fv(r);Q(Fr,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>v_(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>v_(e.remoteStore,s)),r._onlineComponents=e}async function Fv(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){Q(Fr,"Using user provided OfflineComponentProvider");try{await FB(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===F.FAILED_PRECONDITION||s.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Zt("Error using user provided cache. Falling back to memory cache: "+t),await FB(r,new Rs)}}else Q(Fr,"Using default OfflineComponentProvider"),await FB(r,new Zu(void 0));return r._offlineComponents}async function rg(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(Q(Fr,"Using user provided OnlineComponentProvider"),await N_(r,r._uninitializedComponentsProvider._online)):(Q(Fr,"Using default OnlineComponentProvider"),await N_(r,new xi))),r._onlineComponents}function Lv(r){return rg(r).then(e=>e.syncEngine)}function kv(r){return rg(r).then(e=>e.datastore)}async function el(r){let e=await rg(r),t=e.eventManager;return t.onListen=wv.bind(null,e.syncEngine),t.onUnlisten=Tv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Dv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=bv.bind(null,e.syncEngine),t}function Tw(r,e,t,n){let s=new ya(n),i=new Da(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>Xp(await el(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>Zp(await el(r),i))}}function bw(r,e,t={}){let n=new Xt;return r.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let B=new ya({next:m=>{B.Lu(),o.enqueueAndForget(()=>Zp(i,d));let _=m.docs.has(c);!_&&m.fromCache?l.reject(new H(F.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&m.fromCache&&u&&u.source==="server"?l.reject(new H(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new Da(Oa(c.path),B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Xp(i,d)})(await el(r),r.asyncQueue,e,t,n)),n.promise}function Aw(r,e,t={}){let n=new Xt;return r.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let B=new ya({next:m=>{B.Lu(),o.enqueueAndForget(()=>Zp(i,d)),m.fromCache&&u.source==="server"?l.reject(new H(F.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new Da(c instanceof xf?VA(c):c,B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Xp(i,d)})(await el(r),r.asyncQueue,e,t,n)),n.promise}function vw(r,e){let t=new Xt;return r.asyncQueue.enqueueAndForget(async()=>Av(await Lv(r),e,t)),t.promise}function Sw(r,e,t){let n=new Xt;return r.asyncQueue.enqueueAndForget(async()=>{let s=await kv(r);new vp(r.asyncQueue,s,t,e,n).nE()}),n.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mi=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new He(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Vv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(vr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Vv=class extends Mi{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ia=class{convertValue(e,t="none"){switch(Ye(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Tr(e))return this.convertToInt32Value(e.mapValue);if(tn(e))return this.convertToDecimal128Value(e.mapValue)}return Pe(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(un(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return bs.instance();case 1:return As.instance();default:throw te(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Lr(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[ps].arrayValue?.values?.map(n=>Pe(n.doubleValue));return new qt(t)}convertToBsonObjectId(e){let t=e.fields?.[gs]?.stringValue??"";return new yi(t)}convertToBytesWithSubtype(e){let t=e.fields?.[fi],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=un(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],o=s.slice(1);return new hn(Le.fromUint8Array(o),i)}convertToBsonTimestamp(e){let t=e.fields?.[Gn],n=Number(t?.mapValue?.fields?.[Yo]?.integerValue),s=Number(t?.mapValue?.fields?.[Xo]?.integerValue);return new wi(n,s)}convertToRegexValue(e){let t=e.fields?.[yn]?.mapValue?.fields?.[hi]?.stringValue??"",n=e.fields?.[yn]?.mapValue?.fields?.[Bi]?.stringValue??"";return new bi(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[kr]?.integerValue);return new Ii(t)}convertToDecimal128Value(e){let t=e.fields?.[Qn]?.stringValue??"";return new Di(t)}convertGeoPoint(e){return new qn(Pe(e.latitude),Pe(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Sa(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(ui(e));default:return null}}convertTimestamp(e){let t=Wn(e);return new xe(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=_e.fromString(e);ee(vy(n),9688,{name:e});let s=new $o(n.get(1),n.get(3)),i=new ne(n.popFirst(5));return s.isEqual(t)||zn(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _l(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var tl=class extends Ia{constructor(e){super(),this.firestore=e}convertBytes(e){return new hn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new He(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var O_="AsyncQueue",nl=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new ua(this,"async_queue_retry"),this.TE=()=>{let n=xB();n&&Q(O_,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=xB();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=xB();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new Xt;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!ki(e))throw e;Q(O_,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,zn("INTERNAL UNHANDLED ERROR: ",x_(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=mp.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&te(47125,{dE:x_(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function x_(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rn=class extends ll{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new nl,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new nl(e),this._firestoreClient=void 0,await e}}};function sg(r,e){let t=typeof r=="object"?r:Oh(),n=typeof r=="string"?r:e||du,s=_c(t,"firestore").getImmediate({identifier:n});if(!s._initialized){let i=Wm("firestore");i&&xy(s,...i)}return s}function xs(r){if(r._terminated)throw new H(F.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Mv(r),r._firestoreClient}function Mv(r){let e=r._freezeSettings(),t=gA(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Sp(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ps=class extends Ia{constructor(e){super(),this.firestore=e}convertBytes(e){return new hn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new He(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Jn=class r extends Mi{constructor(e,t,n,s,i,o){super(e,t,n,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Bs(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(vr("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new H(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Jn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Jn._jsonSchema={type:ze("string",Jn._jsonSchemaVersion),bundleSource:ze("string","DocumentSnapshot"),bundleName:ze("string"),bundle:ze("string")};var Bs=class extends Jn{data(e={}){return super.data(e)}},Ir=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Hn(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Bs(this._firestore,this._userDataWriter,n.key,n,new Hn(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new H(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{et(s._snapshot.query)?$d(s._snapshot.query):Fp(s.query._query);let u=new Bs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Hn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new Bs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Hn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return c.type!==0&&(l=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),B=o.indexOf(c.doc.key)),{type:Uv(c.type),doc:u,oldIndex:l,newIndex:B}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new H(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ai.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Uv(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return te(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ir._jsonSchemaVersion="firestore/querySnapshot/1.0",Ir._jsonSchema={type:ze("string",Ir._jsonSchemaVersion),bundleSource:ze("string","QuerySnapshot"),bundleName:ze("string"),bundle:ze("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gv(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new H(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var ka=class{},Va=class extends ka{};function lg(r,e,...t){let n=[];e instanceof ka&&n.push(e),n=n.concat(t),(function(i){let o=i.filter(u=>u instanceof ig).length,c=i.filter(u=>u instanceof yl).length;if(o>1||o>0&&c>0)throw new H(F.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var yl=class r extends Va{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return Vw(e._query,t),new An(e.firestore,e.converter,al(e._query,t))}_parse(e){let t=Ns(e.firestore);return(function(i,o,c,u,l,B,d){let m;if((function(N,O){if(typeof N=="number"&&isNaN(N)&&O!=="=="&&O!=="!="&&O!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(N===null&&O!=="=="&&O!=="!="&&O!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,B),l.isKeyField()){if(B==="array-contains"||B==="array-contains-any")throw new H(F.INVALID_ARGUMENT,`Invalid Query. You can't perform '${B}' queries on documentId().`);if(B==="in"||B==="not-in"){Pw(d,B);let g=[];for(let N of d)g.push(Rw(u,i,N));m={arrayValue:{values:g}}}else m=Rw(u,i,d)}else B!=="in"&&B!=="not-in"&&B!=="array-contains-any"||Pw(d,B),m=Mp(c,o,d,B==="in"||B==="not-in");return Je.create(l,B,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Fw(r,e,t){let n=e,s=vr("where",r);return yl._create(s,n,t)}var ig=class r extends ka{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:nn.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s,c=i.getFlattenedFilters();for(let u of c)Vw(o,u),o=al(o,u)})(e._query,t),new An(e.firestore,e.converter,al(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var og=class r extends Va{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){return new An(e.firestore,e.converter,sa(e._query,this._limit,this._limitType))}};function Lw(r){return G_("limit",r),og._create("limit",r,"F")}var ag=class r extends Va{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=Hv(e,this.type,this._docOrFields,this._inclusive);return new An(e.firestore,e.converter,gy(e._query,t))}};function kw(...r){return ag._create("startAfter",r,!1)}function Hv(r,e,t,n){if(t[0]=Ge(t[0]),t[0]instanceof Mi)return(function(i,o,c,u,l){if(!u)throw new H(F.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${c}().`);let B=[];for(let d of hs(i))if(d.field.isKeyField())B.push(Na(o,u.key));else{let m=u.data.field(d.field);if(va(m))throw new H(F.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+d.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(m===null){let _=d.field.canonicalString();throw new H(F.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${_}' (used as the orderBy) does not exist.`)}B.push(m)}return new Yn(B,l)})(r._query,r.firestore._databaseId,e,t[0]._document,n);{let s=Ns(r.firestore);return(function(o,c,u,l,B,d){let m=o.explicitOrderBy;if(B.length>m.length)throw new H(F.INVALID_ARGUMENT,`Too many arguments provided to ${l}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);let _=[];for(let g=0;g<B.length;g++){let N=B[g];if(m[g].field.isKeyField()){if(typeof N!="string")throw new H(F.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${l}(), but got a ${typeof N}`);if(!ol(o)&&N.indexOf("/")!==-1)throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${l}() must be a plain document ID, but '${N}' contains a slash.`);let O=o.path.child(_e.fromString(N));if(!ne.isDocumentKey(O))throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${l}() must result in a valid document path, but '${O}' is not because it contains an odd number of segments.`);let j=new ne(O);_.push(Na(c,j))}else{let O=Mp(u,l,N);_.push(O)}}return new Yn(_,d)})(r._query,r.firestore._databaseId,s,e,t,n)}}function Rw(r,e,t){if(typeof(t=Ge(t))=="string"){if(t==="")throw new H(F.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!ol(e)&&t.indexOf("/")!==-1)throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(_e.fromString(t));if(!ne.isDocumentKey(n))throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Na(r,new ne(n))}if(t instanceof He)return Na(r,t._key);throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ba(t)}.`)}function Pw(r,e){if(!Array.isArray(r)||r.length===0)throw new H(F.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Vw(r,e){let t=(function(s,i){for(let o of s)for(let c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new H(F.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new H(F.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nw(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qv={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cg=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Ns(e)}set(e,t,n){this._verifyNotCommitted();let s=Vr(e,this._firestore),i=_l(s.converter,t,n),o=hl(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(o.toMutation(s._key,lt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=Vr(e,this._firestore),o;return o=typeof(t=Ge(t))=="string"||t instanceof Zn?fl(this._dataReader,"WriteBatch.update",i._key,t,n,s):Bl(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,lt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Vr(e,this._firestore);return this._mutations=this._mutations.concat(new ws(t._key,lt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new H(F.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Vr(r,e){if((r=Ge(r)).firestore!==e)throw new H(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jv=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Ns(e)}get(e){let t=Vr(e,this._firestore),n=new tl(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return te(24041);let i=s[0];if(i.isFoundDocument())return new Mi(this._firestore,n,i.key,i,t.converter);if(i.isNoDocument())return new Mi(this._firestore,n,t._key,null,t.converter);throw te(18433,{doc:i})})}set(e,t,n){let s=Vr(e,this._firestore),i=_l(s.converter,t,n),o=hl(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,o),this}update(e,t,n,...s){let i=Vr(e,this._firestore),o;return o=typeof(t=Ge(t))=="string"||t instanceof Zn?fl(this._dataReader,"Transaction.update",i._key,t,n,s):Bl(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,o),this}delete(e){let t=Vr(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ug=class extends jv{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Vr(e,this._firestore),n=new Ps(this._firestore);return super.get(e).then(s=>new Jn(this._firestore,n,t._key,s._document,new Hn(!1,!1),t.converter))}};function hg(r,e,t){r=At(r,rn);let n={...qv,...t};(function(o){if(o.maxAttempts<1)throw new H(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n);let s=xs(r);return Sw(s,i=>e(new ug(r,i)),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bg(r){r=At(r,He);let e=At(r.firestore,rn),t=xs(e);return bw(t,r._key,{source:"server"}).then(n=>Gw(e,r,n))}function Mw(r){r=At(r,An);let e=At(r.firestore,rn),t=xs(e),n=new Ps(e);return Aw(t,r._query,{source:"server"}).then(s=>new Ir(e,n,r,s))}function Uw(r,e,t){r=At(r,He);let n=At(r.firestore,rn),s=_l(r.converter,e,t),i=Ns(n);return pg(n,[hl(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,lt.none())])}function fg(r,e,t,...n){r=At(r,He);let s=At(r.firestore,rn),i=Ns(s),o;return o=typeof(e=Ge(e))=="string"||e instanceof Zn?fl(i,"updateDoc",r._key,e,t,n):Bl(i,"updateDoc",r._key,e),pg(s,[o.toMutation(r._key,lt.exists(!0))])}function dg(r,...e){r=Ge(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||Nw(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Nw(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,o,c;if(r instanceof He)o=At(r.firestore,rn),c=Oa(r._key.path),i={next:l=>{e[n]&&e[n](Gw(o,r,l))},error:e[n+1],complete:e[n+2]};else{let l=At(r,An);o=At(l.firestore,rn),c=l._query;let B=new Ps(o);i={next:d=>{e[n]&&e[n](new Ir(o,B,l,d))},error:e[n+1],complete:e[n+2]},Gv(r._query)}let u=xs(o);return Tw(u,c,s,i)}function pg(r,e){let t=xs(r);return vw(t,e)}function Gw(r,e,t){let n=t.docs.get(e._key),s=new Ps(r);return new Jn(r,s,e._key,n,new Hn(t.hasPendingWrites,t.fromCache),e.converter)}function Hw(r){return r=At(r,rn),xs(r),new cg(r,e=>pg(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ow="@firebase/firestore",xw="4.21.0";(function(e,t=!0){F_(Ks),fr(new Kt("firestore",(n,{instanceIdentifier:s,options:i})=>{let o=n.getProvider("app").getImmediate(),c=new rn(new Tu(n.getProvider("auth-internal")),new Au(o,n.getProvider("app-check-internal")),J_(o,s),o);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),on(Ow,xw,e),on(Ow,xw,"esm2020")})();var qw=Nh(Fe,"institute-online"),Ma=cB(qw,{persistence:lB}),wl=sg(qw),mg=Vp(wl,"managedGameDirectories","theinstitute","lobbies"),Kv=()=>crypto.randomUUID(),Fs=()=>({updatedAt:Hp(),expiresAt:xe.fromMillis(Date.now()+135e3)}),jw=r=>r&&r.protocol===1&&r.expiresAt?.toMillis()>Date.now(),Cg=(r,e)=>({...e,code:r.id,ref:r,seat:xa(r,"signals","seat")}),gg;async function Eg(){return await Ma.authStateReady(),Ma.currentUser?Ma.currentUser.uid:(gg??=uB(Ma).finally(()=>gg=null),(await gg).user.uid)}async function Kw(){let r=[],e,t=lg(mg,Fw("visibility","==","public"),Lw(25));do{let n=await Mw(e?lg(t,kw(e)):t);for(let s of n.docs)jw(s.data())&&r.push(Cg(s.ref,s.data()));if(n.size<25)break;e=n.docs[n.size-1]}while(r.length<25);return r.sort((n,s)=>Number(s.joinable)-Number(n.joinable)||s.updatedAt.toMillis()-n.updatedAt.toMillis())}async function Jw(r){let e=await Eg(),t=Kv();for(let n=0;n<12;n++){let s=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e4).padStart(4,"0"),i=xa(mg,s),o={...r,ownerUid:e,hostId:t,protocol:1,players:1,capacity:2,phase:"waiting",joinable:!0,queued:0};if(await hg(wl,async u=>{let l=await u.get(i);return l.exists()&&l.data().expiresAt.toMillis()>Date.now()-5e3?!1:(u.set(i,{...o,...Fs()}),!0)}))return Cg(i,o)}throw Error("No free room code. Try again in a moment.")}async function zw(r,e=""){if(!/^\d{4}$/.test(r))throw Error("Enter all four digits of the room code.");let t=await Eg(),n=await Bg(xa(mg,r)),s=n.data();if(!jw(s)||e&&s.hostId!==e)throw Error("This room has closed or the invitation has expired.");if(t===s.ownerUid)throw Error("This is your own room. Join from another device or a separate browser profile.");let i=Cg(n.ref,s);if(!s.joinable){let o=await Bg(i.seat).catch(()=>null);if(s.phase==="finished"||o?.data()?.hostId!==s.hostId||o.data().guestUid!==t)throw Error("Both places in this room are taken.")}return i}var _g=(r,e,t)=>dg(r.seat,n=>e(n.data()),t),Ww=(r,e,t)=>dg(r.ref,n=>e(n.data()),t);async function Dl(r,e,t){let n={phase:e,players:t,joinable:e==="waiting"&&t===1};await fg(r.ref,{...n,hostId:r.hostId,...Fs()}),Object.assign(r,n)}async function Qw(r,e,t){await Uw(r.seat,{guestUid:await Eg(),hostId:r.hostId,session:e,stage:"offer",offer:t,answer:"",...Fs()})}async function $w(r,e,t){await fg(r.seat,{hostId:r.hostId,session:e,stage:"answer",answer:t,...Fs()})}async function Yw(r,e,t){let n=Hw(wl);n.update(r.seat,{hostId:r.hostId,session:e,stage:"connected",offer:"",answer:"",...Fs()}),n.update(r.ref,{hostId:r.hostId,players:2,joinable:!1,phase:t,...Fs()}),await n.commit(),Object.assign(r,{players:2,joinable:!1,phase:t})}async function Il(r,e,t=!1){await hg(wl,async n=>{let s=(await n.get(r.ref)).data();if(s?.hostId!==r.hostId)return;let i=s.ownerUid===Ma.currentUser?.uid,o=(await n.get(r.seat)).data();o&&(i&&t||o.session===e&&(i||o.stage!=="connected"))&&n.delete(r.seat),i&&(t?n.delete(r.ref):(!o||o.session===e)&&n.update(r.ref,{players:1,phase:"waiting",joinable:!0,...Fs()}))})}var zv=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],Xw=r=>new Promise(e=>{function t(){clearTimeout(s),r.removeEventListener("icegatheringstatechange",n),e()}function n(){r.iceGatheringState==="complete"&&t()}let s=setTimeout(t,4800);r.addEventListener("icegatheringstatechange",n),n()}),Ua=class{constructor(e,t){this.host=e,this.cb=t,this.session=crypto.randomUUID(),this.channels={},this.remoteStream=new MediaStream,this.time=performance.now(),this.last=this.time,this.open=!1,this.dead=!1,this.n=0,this.second=0;let n=this.pc=new RTCPeerConnection({iceServers:zv,bundlePolicy:"max-bundle"});if(n.ontrack=({track:s,receiver:i})=>{if(!(e||this.dead||this.remoteStream.getTracks().some(o=>o.kind===s.kind))){try{"jitterBufferTarget"in i?i.jitterBufferTarget=0:"playoutDelayHint"in i&&(i.playoutDelayHint=0)}catch{}this.remoteStream.addTrack(s),this.cb.stream(this.remoteStream)}},n.onconnectionstatechange=()=>{this.dead||(n.connectionState==="failed"&&this.problem(),n.connectionState==="disconnected"&&this.open&&this.cb.slow(!0),n.connectionState==="connected"&&this.open&&this.cb.slow(!1))},e)n.ondatachannel=s=>this.add(s.channel);else{for(let s of["video","audio"])n.addTransceiver(s,{direction:"recvonly"});this.add(n.createDataChannel("command",{ordered:!0})),this.add(n.createDataChannel("motion",{ordered:!1,maxRetransmits:0}))}this.interval=setInterval(()=>this.beat(),1e3)}add(e){let t=e.label;if(this.dead||!["motion","command"].includes(t)||this.channels[t]){e.close();return}this.channels[t]=e,e.onclose=()=>this.problem(),e.onopen=()=>{this.dead||this.open||!["command","motion"].every(n=>this.channels[n]?.readyState==="open")||(this.open=!0,this.last=performance.now(),this.cb.open(this))},e.onmessage=n=>{if(this.dead||typeof n.data!="string"||n.data.length>2048)return;let s=Math.floor(performance.now()/1e3);if(this.second!==s&&(this.n=0,this.second=s),++this.n>512)return;let i;try{i=JSON.parse(n.data)}catch{return}if(!(!Array.isArray(i)||i.length>16)){if(this.last=performance.now(),t==="motion"){this.host&&this.cb.motion(i);return}if(i[0]==="ping"&&Number.isFinite(i[1])){this.send(["pong",i[1]]);return}if(i[0]==="pong"&&Number.isFinite(i[1])){this.cb.latency(Math.max(0,Math.round(this.last-i[1])));return}this.cb.command(i)}}}beat(){if(this.dead)return;let e=performance.now()-this.last;if(!this.open){e>42e3&&this.problem();return}if(this.cb.loading()&&this.pc.connectionState==="connected"&&e<1e5){e<15e3&&this.send(["ping",Math.round(performance.now())]);return}if(e>19e3){this.problem();return}this.cb.slow(e>6e3||this.pc.connectionState==="disconnected"),this.send(["ping",Math.round(performance.now())])}problem(){this.dead||this.warned||(this.warned=!0,this.cb.lost(this))}send(e,t=!1){let n=this.channels[t?"motion":"command"];if(this.dead||n?.readyState!=="open"||t&&n.bufferedAmount>1500)return!1;if(n.bufferedAmount>65536)return this.problem(),!1;try{return n.send(JSON.stringify(e)),!0}catch{return this.problem(),!1}}async offer(){return await this.pc.setLocalDescription(await this.pc.createOffer()),await Xw(this.pc),this.pc.localDescription.sdp}async answer(e){let t=this.pc;await t.setRemoteDescription({type:"offer",sdp:e});let n=t.getTransceivers();if(n.length!==2||!["video","audio"].every(s=>n.some(i=>i.receiver.track.kind===s)))throw Error("This player needs a compatible browser.");for(let s of n)s.direction="sendonly";return await t.setLocalDescription(await t.createAnswer()),await Xw(t),t.localDescription.sdp}async accept(e){this.pc.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:e})}async relay(e){if(!this.host||this.dead)return;let t=this.pc.getTransceivers().find(i=>i.receiver.track.kind===e.kind);if(!t)return;let n=t.sender;if(await n.replaceTrack(e),e.kind!=="video")return;let s=n.getParameters();if(!(!s.encodings||s.encodings.length!==1)){Object.assign(s.encodings[0],{maxFramerate:30,maxBitrate:32e5}),s.degradationPreference="maintain-resolution";try{await n.setParameters(s)}catch{}}}dispose(){this.dead=!0,clearInterval(this.interval),this.pc.close();for(let e of this.remoteStream.getTracks())e.stop()}};var Zw=new Set(["Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","Enter","Tab","Escape","CapsLock","ArrowUp","ArrowRight","ArrowLeft","ArrowDown","F5","F6","F7","F8","F10","F11","F12","Backspace","KeyA","KeyB","KeyC","KeyD","KeyE","KeyF","KeyG","KeyH","KeyI","KeyJ","KeyK","KeyL","KeyM","KeyN","KeyO","KeyP","KeyQ","KeyR","KeyS","KeyT","KeyU","KeyV","KeyW","KeyX","KeyY","KeyZ","Digit0","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9"]),yg=[0,1,2,3,9,10,null,null,4,6,7,8,11,12,13,14],Wv=r=>Math.max(-1,Math.min(1,r)),Tl=[0,0,0,0],bl=class{constructor(){this.reset(),this.seq=-1}reset(){this.queue=[[4,0,!1]],this.target=Tl,this.dx=this.dy=0,this.x=this.y=0,this.seq=-1,this.era=-1,this.dirty=!0}event(e){if(!Array.isArray(e)||e.length!==3)return;let[t,n,s]=e;if(t===4||this.queue.length>=92){this.reset();return}t===3&&(n===4||n===5)&&Number.isFinite(s)&&this.queue.push([3,n,Math.max(0,Math.min(1,s))]),typeof s=="boolean"&&(t===0&&Zw.has(n)||t===1&&[1,2,3,4,5].includes(n)||t===2&&Number.isInteger(n)&&yg.includes(n))&&this.queue.push(e)}motion(e){if(e.length!==8||!e.every(Number.isFinite))return;let[t,n,s,i,...o]=e;t<=this.seq||!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||Math.abs(s)>1e9||Math.abs(i)>1e9||(n!==this.era&&(this.x=0,this.y=0,this.era=n),this.seq=t,this.dx+=s-this.x,this.dy+=i-this.y,this.x=s,this.y=i,this.target=o.map(Wv),this.dirty=!0)}read(){if(!this.queue.length&&!this.dirty)return"";let e=JSON.stringify([this.queue,this.dx,this.dy,this.target]);return this.queue=[],this.dx=this.dy=0,this.dirty=!1,e}},Al=class{constructor(e,t,n,s){this.canPlay=t,this.send=n,this.video=e,this.snap=Tl,this.seq=this.x=this.y=this.era=this.time=0,this.dirty=!1,this.pads=[],this.keys=new Set;let i=u=>[1,3,2][u];e.oncontextmenu=u=>u.preventDefault(),e.onmousedown=u=>{if(t()){if(u.preventDefault(),document.pointerLockElement!==e){this.focus();return}i(u.button)&&this.edge([1,i(u.button),!0])}},window.addEventListener("mouseup",u=>{t()&&i(u.button)&&this.edge([1,i(u.button),!1])}),document.addEventListener("mousemove",u=>{document.pointerLockElement!==e||!t()||(this.x+=u.movementX,this.y+=u.movementY,this.dirty=!0)});let o=!1;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!o&&t()&&this.reset(),o=!1}),e.addEventListener("wheel",u=>{if(!t())return;u.preventDefault();let l=u.deltaY<0?4:5;this.edge([1,l,!0]),this.edge([1,l,!1])},{passive:!1});for(let u of["keydown","keyup"])window.addEventListener(u,l=>{if(!t()||l.metaKey||!Zw.has(l.code)||(l.preventDefault(),l.repeat))return;let B=u==="keydown";if(B&&l.code==="Escape"&&document.pointerLockElement===e&&(o=!0,this.reset(),document.exitPointerLock()),l.code==="Tab"){B&&s();return}B?this.keys.add(l.code):this.keys.delete(l.code),this.edge([0,l.code,B])});window.addEventListener("blur",()=>{t()&&this.reset()});let c=u=>{if(t()){let l=navigator.getGamepads?.()||[],B;for(let d of l)if(d?.connected){B=d;break}B?this.gamepad(B):this.pads.length&&this.reset(),u-this.time>13&&(this.dirty||u-this.time>250)&&(n([++this.seq,this.era,this.x,this.y,...this.snap],!0)&&(this.dirty=!1),this.time=u)}requestAnimationFrame(c)};requestAnimationFrame(c)}focus(){this.video.focus({preventScroll:!0}),this.video.requestPointerLock?.()?.catch(()=>{})}edge(e){this.send(["edge",e])}gamepad(e){for(let n=0;n<yg.length;n++){let s=e.buttons[n];if(s)if(n===6||n===7){let i=Math.round(s.value*100)/100;i!==(this.pads[n]||0)&&(this.edge([3,n-2,i]),this.pads[n]=i)}else s.pressed!==!!this.pads[n]&&(this.edge([2,yg[n],s.pressed]),this.pads[n]=s.pressed)}let t=Tl.map((n,s)=>Math.round((e.axes[s]||0)*1e3)/1e3);t.some((n,s)=>n!==this.snap[s])&&(this.snap=t,this.dirty=!0)}reset(){this.edge([4,0,!1]),this.pads=[],this.snap=Tl,this.keys.clear(),this.x=this.y=0,this.era++,this.dirty=!0}};var J=r=>document.getElementById(r),Bt=["Jupiter","Diana","Venus","Mars","Mercury"],Qv=["#972037","#137345","#ab3464","#bf2825","#2378ad"],Mr=["Aurel","Orin","Kael","Lyra","Seren","Nyra"],$v=["Rufus","Varian","Lucan","Fauna","Lucia","Gaia"],Hi=new bl,Nl=new Al(J("video"),()=>!ae&&ye&&fn&&qe&&!sr&&!za&&!J("manual").open&&!Se,(r,e)=>Ne?.send(r,e),()=>Fl(!1)),eD="Try another network if the two devices can’t connect. Some networks block direct play.",lD=r=>r==="coop"?"Co-op":"Competitive",Yv=r=>r==="coop"?"Fight for one House. You command the army and your guest fights as a soldier.":"Fight for rival Houses. Each of you commands a separate army.",hD=()=>ae||$.mode==="rival",nr=(r,e=90)=>String(r||"").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,e),ft=(r,e)=>J(r).hidden=!e,ke=(r,e)=>{J(r).textContent!==e&&(J(r).textContent=e)},rr=r=>ke("message",r),Ha=r=>{ke("notice",r),ft("notice",!!r)},sn=(r,e)=>Number.isInteger(r)&&r>=0&&r<e.length,Rg=r=>new Promise(e=>setTimeout(e,r)),Xv=new URLSearchParams(location.search).has("meter"),$,ae,Ne,Ja,Lt,kt,_t=!1,qe=!1,sr=!1,ye=!1,fn=!1,Se=!1,Re=!1,Ui=!1,za=!1,Dg,Pg=0;var Sl,Ng,Bn,qa=[1,"Preparing the field"],Ls,Gi=null;function BD(r,e,t,n,s){!$||!ye||Re||Se||!Nn($)||$.mode!=="coop"||t!==co($)||n!==2||typeof s!="boolean"||!Number.isSafeInteger(r)||!Number.isSafeInteger(e)||r<0||e<0||(Gi=["stand-score",r,e,t,n,s],window.instituteRecord?.(r,e,t,n,s),ae&&dt(Gi))}var tD=Promise.resolve(),Ig=[],Rl=new Map,Tg=[],dt=r=>Ne?.send(r),fD=r=>[$.house,Ja,Lt,kt,r],Pl=()=>J("create").elements.battlefield.value==="stand",dD=()=>J("create").elements.battlefield.value==="duel",pD=()=>Bt[+J("house").value]+"’s war room",Og=()=>[+J("guestHouse").value,+J("guestFace").value],Zv=()=>kt===Ja?$v[kt]:Mr[kt],gD=()=>Nn($)?"Survive as many waves as possible. The attackers win if they hold your hall alone for eight seconds. "+(ae?"Command the garrison and keep the gates in repair.":"Build with shared timber and repair gates. Player 1 commands the troops."):$.mode==="coop"?ae?"You command the army. Your partner can fight, ride, gather, build, equip gear and deliver the standard.":"You are a soldier. Fight, ride, gather, build, equip gear and deliver the standard. Player 1 gives orders.":"Take their standard through both gates and deliver it inside your castle. The last House standing wins.";function Wa(r,e,t){e.forEach((n,s)=>J(r).add(new Option(n,String(s)))),J(r).value=String(t)}function nD(r){return r.code==="permission-denied"?"That place is already claimed or the room closed. Refresh the list and try again.":r.code==="auth/too-many-requests"?"Too many lobby requests. Wait a moment and try again.":r.code||r instanceof TypeError||r instanceof DOMException?"Couldn’t connect to the lobby. Check your connection and reopen the room.":nr(r.message,190)||"Couldn’t open this room."}function eS(){return window.isSecureContext&&window.RTCPeerConnection&&window.crypto?.randomUUID&&HTMLCanvasElement.prototype.captureStream}function rD(r){Ui=r;for(let e of document.querySelectorAll("#chooser button,#chooser select,#chooser input"))e.disabled=r||e.value==="rival"&&Pl()}async function xg(){if($||Ui||document.hidden)return;J("refresh").disabled=!0;let r=J("rooms");function e(t){let n=document.createElement("p");n.textContent=t,r.replaceChildren(n)}r.childElementCount||e("Looking for open rooms…");try{let t=await Kw();if($||Ui)return;r.replaceChildren(),t.length||e("No public rooms yet. Host the first one or use a friend’s code.");for(let n of t){let s=document.createElement("button"),i=document.createElement("span"),o=document.createElement("small"),c=document.createElement("span");i.textContent=nr(Bc(n.name),40),o.textContent=[uh(n),lD(n.mode),Bt[n.house],ao[co(n)]].join("  ·  "),i.append(o),c.textContent=n.joinable?"1/2   Join ›":n.phase==="playing"?"Playing":"Full",s.append(i,c),s.disabled=!n.joinable,s.onclick=()=>Ol(n.code,n.hostId),r.append(s)}}catch{e("The directory didn’t respond. Refresh to try again.")}finally{Ui||(J("refresh").disabled=!1)}}function sD(r,e,t,n){let s=J(r);s.style.setProperty("--clan",Qv[e]||"#47566b"),s.querySelector("h3").textContent=t,s.querySelector(".detail").textContent=n}function ir(){if(!$)return;let r=$.mode==="coop",e=co($);ke("rules",[uh($),lD($.mode),ao[e],$.visibility==="public"?"Public":"Code only"].join("   /   ")),ke("title",nr(Bc($.name),40)),ke("number",$.code),ke("role",r?"P2   •   Soldier":"P2   •   Commander");let t=e===4?ch(Jr($),$.mode,Nn($))+" ":"";ke("objective",t+(Jr($)?"Control the bridge and claim its supply drops. ":"")+gD()),sD("first",$.house,"House "+Bt[$.house],(Mr[Ja]||"Host")+"   ·   "+(ae?"You":"Host"));let n=qe||!ae;sD("second",n?Lt:-1,n?"House "+Bt[Lt]:"Open place",n?Zv()+"   ·   "+(ae?_t?"Ready":"Choosing fighter":"You"):"Waiting for a player"),ft("chooseGuest",!ae),J("guestHouse").disabled=r||!qe||_t,J("guestFace").disabled=!qe||_t,J("ready").disabled=!qe||sr||ae&&!_t||ye||Se,ke("ready",ae?"Start battle":_t?"Change fighter":"Ready"),qe&&!sr&&!ye&&rr(ae?_t?"Both players ready.":"Your guest is choosing a fighter.":_t?"Ready. Waiting for the host to start.":"Choose your fighter and press Ready.")}function iD(r){Ig.push(r)}function qi(r){let e=tD.then(r);return tD=e.catch(()=>{}),e}function ja(){!Re&&!Se&&!ye&&rr("The room directory is reconnecting…")}function tS(r){if(!(Re||Se||!$)){if(!r||r.hostId!==$.hostId){Pn("The host closed this lobby.");return}r.phase==="finished"&&Ls===void 0&&setTimeout(()=>{!Re&&Ls===void 0&&Pn("The match has ended.")},1500)}}async function Ol(r,e){if(!(Ui||$)){if(Ha(""),!eS()){Ha("Use a current desktop browser over HTTPS to play online.");return}if(ae=r===void 0,ae&&!document.createElement("canvas").getContext("webgl2")){Ha("The host needs WebGL 2. Enable browser hardware acceleration or join as the guest.");return}rD(!0);try{ae?(Ja=+J("face").value,$=await Jw({mode:Pl()?"coop":J("create").elements.mode.value,visibility:J("visibility").value,house:+J("house").value,...Um(nr(J("name").value,40)||pD(),dD(),+J("skill").value,Pl())})):$=await zw(r,e),Lt=$.mode==="coop"?$.house:($.house+1)%Bt.length,kt=4,J("guestHouse").value=String(Lt),J("guestFace").value=String(kt),J("guestHouse").options[$.house].disabled=$.mode!=="coop",ft("chooser",!1),ft("room",!0),ae||history.replaceState(null,"",location.pathname+location.search+"#code="+$.code+"&host="+$.hostId),rr(ae?"Share your invite code or copy the link.":"Connecting directly to the host…"),ir(),ae?(iD(_g($,nS,ja)),Ng=setInterval(()=>{!$||Se||Re||qi(()=>Dl($,Ls!==void 0?"finished":ye?"playing":"waiting",ye||qe?2:1)).catch(ja)},4e4)):(iD(Ww($,tS,ja)),await CD())}catch(t){if($){Pn(nD(t));return}Ha(nD(t)),rD(!1)}}}function ji(r){Se||Re||sr===r||(sr=r,r&&Hi.reset(),ye?(r&&(ke("pause","Reconnecting"),ke("reason","Battle paused. Waiting for the other player…")),ft("stalled",r)):(r&&rr("Waiting for the connection to recover…"),ir()))}function mD(){return{loading:()=>ye&&!fn,open:r=>{rS(r)},lost:r=>{ks(r)},command:sS,motion:r=>{qe&&fn&&!sr&&Hi.motion(r)},stream:r=>{J("video").srcObject=r,ye&&xl()},slow:r=>{qe&&ji(r)},latency:r=>{r>=0&&r<2e4&&ke("ping",r+" ms")}}}function Qa(){Ne?.dispose(),Ne=null,qe=!1,ae||(bg?.(),bg=null),Hi.reset()}var bg;async function CD(){Qa();let r=Ne=new Ua(!1,mD()),e=await r.offer();r!==Ne||Re||Se||(await Qw($,r.session,e),!(r!==Ne||Re||Se)&&(bg=_g($,t=>{r!==Ne||t?.session!==r.session||t.stage!=="answer"||r.answering||(r.answering=!0,r.accept(t.answer).catch(()=>ks(r)))},()=>{r===Ne&&!qe&&!Re&&ks(r)})))}async function nS(r){if(!$||!ae||Re||Se)return;if(!r){Ne&&!ye&&Fg("The guest left. Your code is still open.");return}if(r.hostId!==$.hostId||r.session===Ne?.session||r.stage!=="offer"||r.expiresAt.toMillis()<=Date.now())return;ye&&ji(!0),Qa();let e=Ne=new Ua(!0,mD());e.session=r.session,ye||(_t=!1,ir(),rr("Connecting to your guest…"));try{let t=await e.answer(r.offer);e===Ne&&!Re&&!Se&&await $w($,r.session,t)}catch{e===Ne&&ks(e)}}async function rS(r){if(!(r!==Ne||Re||Se||!ae))try{if(await qi(()=>Yw($,r.session,ye?"playing":"waiting")),r!==Ne||Re||Se)return;qe=!0,Pg=0,clearTimeout(Sl),ji(!1);for(let e of Rl.values())ED(e);dt(["hello",...fD($.difficulty),ye,fn,qa,Tg,Ls??null]),Dg&&dt(["colors",...Dg]),Gi&&dt(Gi),za&&dt(["common",!0]),ir()}catch{ks(r)}}async function Fg(r){let e=Ne?.session;Qa(),_t=!1,ji(!1),ir(),rr(r),e&&await qi(()=>Il($,e)).catch(ja)}async function ks(r){if(r!==Ne||Se||Re)return;if(ae&&!ye){await Fg("Guest disconnected. Your code is still open.");return}let e=ye||qe||$.phase==="playing";if(ji(!0),!ae&&!e){await Pn(eD);return}if(Qa(),ae){clearTimeout(Sl),Sl=setTimeout(()=>{qe||Pn("Your guest did not reconnect in time.")},95e3);return}if(++Pg>2){Pn(eD);return}await Rg(1100),!Re&&!Se&&!Ne&&CD().catch(()=>{Ne&&ks(Ne)})}function sS(r){if(Re||Se||!$)return;let[e,t,n,s,i,o,c,u,l,B,d]=r;if(e==="leave"){if(ae&&!ye){Fg("Your guest left the lobby. The code is still open.");return}Pn(ae?"Your guest left the match.":"The host left the match.");return}if(ae){if(!qe)return;if(e==="edge"&&ye&&fn&&!sr&&!za&&Hi.event(t),e==="pick"&&!ye&&sn(t,Bt)&&sn(n,Mr)&&typeof s=="boolean"){if($.mode==="coop"!=(t===$.house))return;Lt=t,kt=n,_t=s,ir()}return}if(e==="hello"&&!qe&&t===$.house&&o===$.difficulty&&sn(n,Mr)&&sn(s,Bt)&&sn(i,Mr)&&$.mode==="coop"==(s===t)){qe=!0,Pg=0,ji(!1),Ja=n,c===!0?(Lt=s,kt=i,Ag(),Array.isArray(l)&&oD(...l),u===!0&&Array.isArray(B)&&vg(B[0],B[1]),sn(d,Bt)&&Sg(d)):(_t=!1,ir(),dt(["pick",...Og(),!1]));return}qe&&(e==="start"&&!ye&&sn(t,Bt)&&sn(n,Mr)&&t===$.house==($.mode==="coop")&&(Lt=t,kt=n,Ag()),e==="loading"&&ye&&!fn&&oD(t,n),e==="enter"&&ye&&vg(t,n),e==="colors"&&ye&&yD(t,n),e==="common"&&ye&&typeof t=="boolean"&&wD(t),e==="stand-score"&&BD(t,n,s,i,o),e==="win"&&sn(t,Bt)&&Sg(t),e==="error"&&Pn("The host couldn’t load the game. Start a new room to try again."))}async function iS(){if(!(!$||!qe||sr||ye||Se||Re)){if(!ae){[Lt,kt]=Og(),_t=!_t,ir(),dt(["pick",Lt,kt,_t]);return}if(_t){ye=!0,J("ready").disabled=!0;try{if(await qi(()=>Dl($,"playing",2)),Se||Re)return;dt(["start",Lt,kt]),Ag(),window.instituteHost={options:()=>JSON.stringify([...fD(co($)),Jr($),...Nn($)?[!0]:[]]),read:()=>qe&&!sr&&!Se&&!Re?Hi.read():"hold",relay:ED,common:wD,colors:yD,standScore:BD,enter:vg,menu:()=>Fl(!1),victory:Sg,pointer:r=>{fn&&!Se&&!za&&Ka(!r)},progress:(r,e)=>{let t=Math.floor(r);t===qa[0]&&e===qa[1]||(qa=[t,nr(e)],dt(["loading",...qa]))},failed:r=>{dt(["error"]),Pn("The game couldn’t start. "+nr(r,210))}},Bn=document.createElement("iframe"),Bn.allow="autoplay; fullscreen; gamepad",Bn.title="Player 1 • Commander",Bn.src="../battle/?online=1"+(Nn($)?"&stand=1":Jr($)?"&duel=1":"")+(Xv?"&meter=1":""),J("view").append(Bn)}catch{Pn("Couldn’t start the match. Please create a new lobby.")}}}}function Ag(){ye=!0,ft("front",!1),ft("field",!0),ft("video",!ae),ft("loading",!ae&&!fn),_D(ae?$.house:Lt),ae||(ke("loadDetail","Your host is loading the game. Keep this tab open."),xl())}function xl(){if(!J("video").srcObject||!ye||ae)return;let r=J("video");r.play().then(()=>ft("unmute",r.muted)).catch(e=>{e.name==="NotAllowedError"&&(r.muted=!0,ft("unmute",!0),r.play().catch(()=>{}))})}function oD(r,e){if(!Number.isFinite(r)||typeof e!="string")return;let t=Math.max(1,Math.min(Math.floor(r),100));J("progress").value=t,ke("loadTitle",nr(e)),ke("loadDetail","Your host is preparing the battle   ·   "+t+"%")}async function ED(r){if(Rl.set(r.kind,r),qe&&Ne){let e=Ne;try{await e.relay(r)}catch{e===Ne&&r.kind==="video"&&ks(e)}}}var aD;function Ka(r){clearTimeout(aD),ft("prompt",r),r&&(aD=setTimeout(()=>ft("prompt",!1),5e3))}function vg(r,e){Tg=[nr(r,16),nr(e,16)],fn=!0,ae?(dt(["enter",...Tg]),Ka(!0)):(ft("loading",!1),xl(),Nl.reset(),Ka(!0))}function _D(r){ke("assignment",(ae?"P1":"P2")+"   ·   "+(hD()?"Commander":"Soldier")+"   ·   "+Bt[r])}function yD(r,e){!sn(r,Bt)||!sn(e,Bt)||(Dg=[r,e],ae&&dt(["colors",r,e]),Ls===void 0&&_D(ae?r:e))}function wD(r){za=r,ae?(Hi.reset(),dt(["common",r])):(Nl.reset(),r&&document.pointerLockElement&&document.exitPointerLock()),Ka(!r)}function Sg(r){!sn(r,Bt)||Ls!==void 0||(Ls=r,ae&&(dt(["win",r]),qi(()=>Dl($,"finished",2)).catch(ja)),ke("assignment",Nn($)?"The hall fell  ·  "+(Gi?Gi[1]+" waves cleared":"Last Stand"):"House "+Bt[r]+" wins   ·   Last House standing"))}function Fl(r){if(!(!ye||Re||Se||J("manual").open)){ae||Nl.reset(),document.pointerLockElement&&document.exitPointerLock(),Bn?.contentDocument?.pointerLockElement&&Bn.contentDocument.exitPointerLock(),ke("heading",r?"Leave the battle?":"In the field"),ke("blurb",r?"Leaving ends this match for both players.":gD()+" The battle continues while you read."),J("manual").querySelector("dl").hidden=r;for(let e of document.querySelectorAll(".order"))e.hidden=!hD();J("manual").showModal(),J("resume").focus()}}function Lg(){if(J("manual").close(),!(!fn||Se||Re))if(ae){let r=Bn?.contentDocument?.getElementById("canvas");r?.focus(),r?.requestPointerLock?.()?.catch(()=>{})}else Nl.focus()}async function DD(){clearTimeout(Sl),clearInterval(Ng);for(let e of Ig)e();Ig=[];let r=Ne?.session;Qa();for(let e of Rl.values())e.stop();Rl.clear(),Bn?.remove(),$&&(ae||r)&&await Promise.race([qi(()=>Il($,r,ae)).catch(()=>{}),Rg(4200)])}async function Pn(r){Se||Re||(Se=!0,J("manual").open&&J("manual").close(),ye?(document.pointerLockElement&&document.exitPointerLock(),ke("pause","Battle ended"),ke("reason",r),ft("prompt",!1),ft("stalled",!0),ft("return",!0)):(Ha(r),rr("Return to the lobby list to try again."),J("ready").disabled=!0,ke("cancel","Back to lobbies")),await DD())}async function ID(){Re||(Re=!0,Se||(dt(["leave"]),await Rg(150),await DD()),location.replace(location.pathname+location.search))}window.addEventListener("message",r=>{r.origin!==location.origin||!Bn||r.source!==Bn.contentWindow||r.data?.kind==="battle-exit"&&ID()});window.addEventListener("pagehide",()=>{!Re&&!Se&&ae&&$&&(dt(["leave"]),clearInterval(Ng),Il($,Ne?.session,!0).catch(()=>{}))});document.addEventListener("pointerlockchange",()=>{!ae&&fn&&!Se&&!Re&&Ka(document.pointerLockElement!==J("video"))});J("create").onsubmit=r=>{r.preventDefault(),Ol()};J("create").onchange=()=>{let r=dD(),e=Pl(),t=J("create").querySelector('input[value="rival"]');e&&(J("create").elements.mode.value="coop"),t.disabled=e;let n=J("create").elements.mode.value;ke("hint",e?"Defend one mountain keep together. Hold the hall against endless waves. Both players can build.":r?n==="coop"?"Defend one castle together against an AI army. Claim supply drops on the bridge.":"Command rival armies across one bridge. Capture the enemy standard and bring it home.":Yv(n));let i=+J("skill").value;ke("duelSize",i===4?n==="coop"?"35 vs 40":"35 per side":"40 per side"),ke("army",i===4?ch(r,n,e):""),J("name").maxLength=ah(r,i,e),J("name").placeholder=pD()};J("bycode").onsubmit=r=>{r.preventDefault(),Ol(J("code").value)};J("code").oninput=()=>{J("code").value=J("code").value.replace(/[^0-9]/g,"").slice(0,4)};J("refresh").onclick=xg;J("cancel").onclick=J("end").onclick=J("return").onclick=ID;J("ready").onclick=iS;J("invite").onclick=async()=>{let r=new URL("https://catnmice.com/game/the-institute/?online=1");r.hash="code="+$.code+"&host="+$.hostId;try{await navigator.clipboard.writeText(r.href),rr("Invitation link copied.")}catch{rr("Share the four-digit code with your guest.")}};J("guestHouse").onchange=J("guestFace").onchange=()=>{ae||!qe||ye||_t||([Lt,kt]=Og(),ir(),dt(["pick",Lt,kt,!1]))};J("fullScreen").onclick=()=>{document.fullscreenElement?document.exitFullscreen():J("field").requestFullscreen?.().catch(()=>{})};J("unmute").onclick=()=>{J("video").muted=!1,xl()};J("help").onclick=()=>Fl(!1);J("leave").onclick=()=>Fl(!0);J("resume").onclick=Lg;J("manual").oncancel=r=>{r.preventDefault(),Lg()};Wa("house",Bt,0);Wa("face",Mr,0);Wa("skill",ao,1);Wa("guestHouse",Bt,0);Wa("guestFace",Mr,4);new URLSearchParams(location.search).has("stand")?J("create").elements.battlefield.value="stand":new URLSearchParams(location.search).has("duel")&&(J("create").elements.battlefield.value="duel");new URLSearchParams(location.search).get("conqueror")==="1"&&(J("skill").value=String(4));J("create").onchange();var wg=new URLSearchParams(location.hash.slice(1));if(wg.has("code")){let r=wg.get("code");J("code").value=r,Ol(r,wg.get("host")||"")}else xg();setInterval(()=>{!$&&!Ui&&xg()},35e3);var Ga="",cD=0,uD=!1;function oS(r){if(ye&&!J("manual").open||Re||document.hidden||!navigator.getGamepads)return;let e;try{e=Array.from(navigator.getGamepads()).find(_=>_?.connected)}catch{return}if(!e){Ga="";return}let t=_=>e.buttons[_]?.pressed,[n=0,s=0]=e.axes,i=t(0)?"A":t(1)?"B":t(12)||s<-.65?"up":t(13)||s>.65?"down":t(14)||n<-.65?"left":t(15)||n>.65?"right":"";if(!i){Ga="";return}if(Ga===i&&(r<cD||i==="A"||i==="B"))return;cD=r+(Ga===i?150:390),Ga=i;let o=J("manual").open,c=J(o?"manual":$?"room":"chooser"),u=Array.from(c.querySelectorAll('input:not([type="text"]):checked,select,button')).filter(_=>!_.disabled&&_.getClientRects().length);if(!u.length)return;let l=document.activeElement,B=u.indexOf(l),d=_=>{document.body.classList.add("using-pad"),_.focus({preventScroll:!0}),(_.type==="radio"?_.parentElement:_).scrollIntoView({block:"nearest"})};if(uD||(uD=!0,J("padTip").hidden=!1),i==="B"){o&&Lg();return}if(B<0){d(u[0]);return}if(i==="A"){l.type==="radio"||l.tagName==="SELECT"?d(u[(B+1)%u.length]):l.click();return}let m=i==="up"||i==="left"?-1:1;if(i==="left"||i==="right"){if(l.type==="radio"){let _=[...l.closest("fieldset").querySelectorAll('input[type="radio"]:enabled')];if(_.length>1){let g=_[(_.indexOf(l)+m+_.length)%_.length];g.click(),d(g)}return}if(l.tagName==="SELECT"){let _=[...l.options].filter(g=>!g.disabled);if(_.length){let g=_.indexOf(l.selectedOptions[0]);l.value=_[(g+m+_.length)%_.length].value,l.dispatchEvent(new Event("change",{bubbles:!0}))}return}}d(u[(B+m+u.length)%u.length])}setInterval(()=>oS(performance.now()),34);window.addEventListener("pointerdown",()=>document.body.classList.remove("using-pad"));})();
