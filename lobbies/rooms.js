(()=>{var TI=Object.defineProperty;var bI=(n,e,t)=>e in n?TI(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var M=(n,e,t)=>bI(n,typeof e!="symbol"?e+"":e,t);var Ne={projectId:"magic-servers-1ca0c",apiKey:"AIzaSyC_Pf_pwVsBKhX0hxJimSqOj_HYCM-fi0w",appId:"1:1049266140212:web:dde51f78995df28e8a4661",authDomain:"magic-servers-1ca0c.firebaseapp.com"};var Bh="[Duel] ",fh="[Last Stand] ",zm="[Conqueror] ";var ho=["Recruit","Standard","Veteran","Imperial","Conqueror"],Ht=n=>n.name.startsWith(fh),Nn=n=>n.name.startsWith(Bh),fc=n=>n.replace(/^(?:\[(?:Duel|Last Stand|Conqueror)\] +)+/,""),Wm=(n,e,t=!1)=>(t?fh:n?Bh:"")+(e===4?zm:""),dh=(n,e,t=!1)=>40-Wm(n,e,t).length,vI=(n,e,t,r=!1)=>Wm(e,t,r)+(fc(n)||"The Institute").slice(0,dh(e,t,r));function Qm(n,e,t,r=!1){if(!Number.isInteger(t)||t<0||t>=ho.length)throw Error("Choose a difficulty.");return{name:vI(n,e,t,r),difficulty:t===4?3:t}}function Hs(n){let e=Ht(n)?n.name.slice(fh.length):Nn(n)?n.name.slice(Bh.length):n.name;return n.difficulty===3&&e.startsWith(zm)?4:n.difficulty}function ph(n,e,t=!1){if(t)return"Share 15 defenders against endless waves of Champion troops.";let r=n?35:15;return(e==="coop"?"Share "+r+" troops.":"Each captain commands "+r+" troops.")+(n?e==="coop"?" The AI commands 40.":"":" Each AI House commands 20.")+" All enemy troops have Champion skill."}var gh=n=>Ht(n)?"Last Stand":Nn(n)?"1v1 Duel":"Campaign";var dc=5,sn=["Jupiter","Diana","Venus","Mars","Mercury"],zr=["Aurel","Orin","Kael","Lyra","Seren","Nyra"],$m=["#972037","#137345","#ab3464","#bf2825","#2378ad"],rn=(n,e=dc)=>Number.isInteger(n)&&n>=0&&n<e,mh=n=>Ht(n)||n.mode==="coop",pc=n=>Nn(n)&&!mh(n);function Ch(n,e,t){return!t||mh(n)?[n.house]:pc(n)?t%2===0?[n.house]:t>1?[e[1].house]:sn.map((r,s)=>s).filter(r=>r!==n.house):sn.map((r,s)=>s).filter(r=>e.every((s,i)=>i===t||r!==s.house))}function Bo(n,e){let t=new Set;for(let r=0;r<e.length;r++){let s=e[r],i=s.house,o=s.captain;mh(n)||r===0?s.house=n.house:pc(n)&&r>1?s.house=e[r%2].house:(!rn(s.house)||t.has(s.house))&&(s.house=sn.map((c,u)=>(n.house+u+1)%dc).find(c=>!t.has(c))),s.captain=!t.has(s.house),t.add(s.house),r?(o!==s.captain||i!==s.house)&&(s.ready=!1):s.ready=!0,rn(s.face,zr.length)||(s.face=r)}return e}function Ym(n,e,t,r,s,i){if(!rn(t,e.length)||t===0||!Ch(n,e,t).includes(r)||!rn(s,zr.length)||typeof i!="boolean")return!1;let o=e[t];return o.ready&&i?!1:(o.house=r,o.face=s,o.ready=i,Bo(n,e),!0)}function Xm(n,e,t){if(!Array.isArray(e)||e.length<2||e.length>dc||!rn(t,e.length)||!t||!e.every(s=>Array.isArray(s)&&s.length===3&&rn(s[0])&&rn(s[1],zr.length)&&typeof s[2]=="boolean"))return;let r=Bo(n,e.map(([s,i])=>({house:s,face:i})));if(r.every((s,i)=>s.house===e[i][0]))return r.forEach((s,i)=>s.ready=e[i][2]),r}var gc=n=>n.map(e=>[e.house,e.face,e.ready]),mc=n=>n.length>=2&&n.length<=dc&&n.every(e=>e.ready&&!e.slow&&!e.pending),Eh=n=>n.captain?"Captain":"Soldier",_h=(n,e)=>"P"+(e+1)+" · "+Eh(n)+" · "+sn[n.house];/**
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
 */var Zm=()=>{};/**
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
 */var nC=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},SI=function(n){let e=[],t=0,r=0;for(;t<n.length;){let s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){let i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=n[t++],o=n[t++],c=n[t++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},rC={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){let i=n[s],o=s+1<n.length,c=o?n[s+1]:0,u=s+2<n.length,l=u?n[s+2]:0,B=i>>2,d=(i&3)<<4|c>>4,m=(c&15)<<2|l>>6,w=l&63;u||(w=64,o||(m=64)),r.push(t[B],t[d],t[m],t[w])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(nC(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):SI(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){let i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;let l=s<n.length?t[n.charAt(s)]:64;++s;let d=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||l==null||d==null)throw new Dh;let m=i<<2|c>>4;if(r.push(m),l!==64){let w=c<<4&240|l>>2;if(r.push(w),d!==64){let p=l<<6&192|d;r.push(p)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Dh=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},RI=function(n){let e=nC(n);return rC.encodeByteArray(e,!0)},fo=function(n){return RI(n).replace(/\./g,"")},Cc=function(n){try{return rC.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function sC(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var PI=()=>sC().__FIREBASE_DEFAULTS__,NI=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},OI=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,xI=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,eC=new Set;function yh(n){eC.has(n)||(eC.add(n),console.warn(`[@firebase/util] ${n}`))}function FI(n){if(typeof n!="string")return!1;let e=xI.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function LI(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(yh("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!OI.test(t))yh(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let r of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[r];FI(s)||(yh(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[r])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var kI=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Cc(n[1]);return e?LI(JSON.parse(e)):void 0},Ec=()=>{try{return Zm()||PI()||NI()||kI()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},iC=n=>Ec()?.emulatorHosts?.[n],oC=n=>{let e=iC(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Th=()=>Ec()?.config,aC=n=>Ec()?.[`_${n}`];/**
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
 */var qs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function cC(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[fo(JSON.stringify(t)),fo(JSON.stringify(o)),""].join(".")}/**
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
 */function Bt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function uC(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Bt())}function VI(){let n=Ec()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function lC(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function hC(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function BC(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function fC(){let n=Bt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function dC(){return!VI()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function bh(){try{return typeof indexedDB=="object"}catch{return!1}}function pC(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var MI="FirebaseError",At=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=MI,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,On.prototype.create)}},On=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?UI(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new At(s,c,r)}};function UI(n,e){try{let t=0,r="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){r+=n.substring(t);break}let i=n.indexOf("}",s+2);if(i===-1){r+=n.substring(t);break}let o=n.substring(s+2,i),c=e[o];r+=n.substring(t,s)+(c!=null?String(c):`<${o}?>`),t=i+1}return r}catch{return n}}/**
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
 */function xn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let s of t){if(!r.includes(s))return!1;let i=n[s],o=e[s];if(tC(i)&&tC(o)){if(!xn(i,o))return!1}else if(i!==o)return!1}for(let s of r)if(!t.includes(s))return!1;return!0}function tC(n){return n!==null&&typeof n=="object"}/**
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
 */function _c(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function js(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ks(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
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
 */function gC(n,e){let t=new Ih(n,e);return t.subscribe.bind(t)}var Ih=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");GI(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=wh),s.error===void 0&&(s.error=wh),s.complete===void 0&&(s.complete=wh);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function GI(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function wh(){}/**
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
 */var HS=14400*1e3;/**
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
 */function Ue(n){return n&&n._delegate?n._delegate:n}/**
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
 */function Js(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ah(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */var qt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Wr="[DEFAULT]";/**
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
 */var vh=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new qs;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(qI(e))try{this.getOrInitializeService({instanceIdentifier:Wr})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Wr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Wr){return this.instances.has(e)}getOptions(e=Wr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[i,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);let i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:HI(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Wr){return this.component?this.component.multipleInstances?e:Wr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function HI(n){return n===Wr?void 0:n}function qI(n){return n.instantiationMode==="EAGER"}/**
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
 */var yc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new vh(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var mC;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(mC||(mC={}));var CC;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(CC||(CC={}));/**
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
 */var jI=[],ge;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ge||(ge={}));var KI={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},JI=ge.INFO,zI={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},WI=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),s=zI[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},hr=class{constructor(e){this.name=e,this._logLevel=JI,this._logHandler=WI,this._userLogHandler=null,jI.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?KI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}};var QI=(n,e)=>e.some(t=>n instanceof t),EC,_C;function $I(){return EC||(EC=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function YI(){return _C||(_C=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var yC=new WeakMap,Rh=new WeakMap,wC=new WeakMap,Sh=new WeakMap,Nh=new WeakMap;function XI(n){let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(dn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&yC.set(t,n)}).catch(()=>{}),Nh.set(e,n),e}function ZI(n){if(Rh.has(n))return;let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Rh.set(n,e)}var Ph={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Rh.get(n);if(e==="objectStoreNames")return n.objectStoreNames||wC.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return dn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function DC(n){Ph=n(Ph)}function eT(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(wc(this),e,...t);return wC.set(r,e.sort?e.sort():[e]),dn(r)}:YI().includes(n)?function(...e){return n.apply(wc(this),e),dn(yC.get(this))}:function(...e){return dn(n.apply(wc(this),e))}}function tT(n){return typeof n=="function"?eT(n):(n instanceof IDBTransaction&&ZI(n),QI(n,$I())?new Proxy(n,Ph):n)}function dn(n){if(n instanceof IDBRequest)return XI(n);if(Sh.has(n))return Sh.get(n);let e=tT(n);return e!==n&&(Sh.set(n,e),Nh.set(e,n)),e}var wc=n=>Nh.get(n);function TC(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){let o=indexedDB.open(n,e),c=dn(o);return r&&o.addEventListener("upgradeneeded",u=>{r(dn(o.result),u.oldVersion,u.newVersion,dn(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var nT=["get","getKey","getAll","getAllKeys","count"],rT=["put","add","delete","clear"],Oh=new Map;function IC(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Oh.get(e))return Oh.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,s=rT.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||nT.includes(t)))return;let i=async function(o,...c){let u=this.transaction(o,s?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return Oh.set(e,i),i}DC(n=>({...n,get:(e,t,r)=>IC(e,t)||n.get(e,t,r),has:(e,t)=>!!IC(e,t)||n.has(e,t)}));/**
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
 */var Fh=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(sT(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function sT(n){return n.getComponent()?.type==="VERSION"}var Lh="@firebase/app",bC="0.16.8";/**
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
 */var pn=new hr("@firebase/app"),iT="@firebase/app-compat",oT="@firebase/analytics-compat",aT="@firebase/analytics",cT="@firebase/app-check-compat",uT="@firebase/app-check",lT="@firebase/auth",hT="@firebase/auth-compat",BT="@firebase/crashlytics",fT="@firebase/database",dT="@firebase/data-connect",pT="@firebase/database-compat",gT="@firebase/functions",mT="@firebase/functions-compat",CT="@firebase/installations",ET="@firebase/installations-compat",_T="@firebase/messaging",yT="@firebase/messaging-compat",wT="@firebase/performance",DT="@firebase/performance-compat",IT="@firebase/remote-config",TT="@firebase/remote-config-compat",bT="@firebase/storage",AT="@firebase/storage-compat",vT="@firebase/firestore",ST="@firebase/ai",RT="@firebase/firestore-compat",PT="firebase",NT="13.5.0";/**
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
 */var kh="[DEFAULT]",OT={[Lh]:"fire-core",[iT]:"fire-core-compat",[aT]:"fire-analytics",[oT]:"fire-analytics-compat",[uT]:"fire-app-check",[cT]:"fire-app-check-compat",[lT]:"fire-auth",[hT]:"fire-auth-compat",[BT]:"fire-cls",[fT]:"fire-rtdb",[dT]:"fire-data-connect",[pT]:"fire-rtdb-compat",[gT]:"fire-fn",[mT]:"fire-fn-compat",[CT]:"fire-iid",[ET]:"fire-iid-compat",[_T]:"fire-fcm",[yT]:"fire-fcm-compat",[wT]:"fire-perf",[DT]:"fire-perf-compat",[IT]:"fire-rc",[TT]:"fire-rc-compat",[bT]:"fire-gcs",[AT]:"fire-gcs-compat",[vT]:"fire-fst",[RT]:"fire-fst-compat",[ST]:"fire-vertex","fire-js":"fire-js",[PT]:"fire-js-all"};/**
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
 */var Ic=new Map,xT=new Map,Vh=new Map;function AC(n,e){try{n.container.addComponent(e)}catch(t){pn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Br(n){let e=n.name;if(Vh.has(e))return pn.debug(`There were multiple attempts to register component ${e}.`),!1;Vh.set(e,n);for(let t of Ic.values())AC(t,n);for(let t of xT.values())AC(t,n);return!0}function Tc(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function jt(n){return n==null?!1:n.settings!==void 0}/**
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
 */var FT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Fn=new On("app","Firebase",FT);/**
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
 */var Mh=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new qt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Fn.create("app-deleted",{appName:this._name})}};/**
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
 */var zs=NT;function qh(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:kh,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Fn.create("bad-app-name",{appName:String(s)});if(t||(t=Th()),!t)throw Fn.create("no-options");let i=Ic.get(s);if(i)if(xn(t,i.options)){if(xn(r,i.config))return i;throw Fn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(r)})}else throw Fn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let o=new yc(s);for(let u of Vh.values())o.addComponent(u);let c=new Mh(t,r,o);return Ic.set(s,c),c}function jh(n=kh){let e=Ic.get(n);if(!e&&n===kh&&Th())return qh();if(!e)throw Fn.create("no-app",{appName:n});return e}function on(n,e,t){let r=OT[n]??n;t&&(r+=`-${t}`);let s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pn.warn(o.join(" "));return}Br(new qt(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var LT="firebase-heartbeat-database",kT=1,po="firebase-heartbeat-store",xh=null;function PC(){return xh||(xh=TC(LT,kT,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(po)}catch(t){console.warn(t)}}}}).catch(n=>{throw Fn.create("idb-open",{originalErrorMessage:n.message})})),xh}async function VT(n){try{let t=(await PC()).transaction(po),r=await t.objectStore(po).get(NC(n));return await t.done,r}catch(e){if(e instanceof At)pn.warn(e.message);else{let t=Fn.create("idb-get",{originalErrorMessage:e?.message});pn.warn(t.message)}}}async function vC(n,e){try{let r=(await PC()).transaction(po,"readwrite");await r.objectStore(po).put(e,NC(n)),await r.done}catch(t){if(t instanceof At)pn.warn(t.message);else{let r=Fn.create("idb-set",{originalErrorMessage:t?.message});pn.warn(r.message)}}}function NC(n){return`${n.name}!${n.options.appId}`}/**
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
 */var MT=1024,UT=30,Uh=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Gh(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=SC();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>UT){let s=HT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){pn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=SC(),{heartbeatsToSend:t,unsentEntries:r}=GT(this._heartbeatsCache.heartbeats),s=fo(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return pn.warn(e),""}}};function SC(){return new Date().toISOString().substring(0,10)}function GT(n,e=MT){let t=[],r=n.slice();for(let s of n){let i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),RC(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),RC(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Gh=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return bh()?pC().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await VT(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return vC(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return vC(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function RC(n){return fo(JSON.stringify({version:2,heartbeats:n})).length}function HT(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function qT(n){Br(new qt("platform-logger",e=>new Fh(e),"PRIVATE")),Br(new qt("heartbeat",e=>new Uh(e),"PRIVATE")),on(Lh,bC,n),on(Lh,bC,"esm2020"),on("fire-js","")}/**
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
 */var Hh="firebase-js-sdk-policy",jT=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Dc,OC=!1;function xC(n){if(!jT.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function KT(){if(Dc===void 0){Dc=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{Dc=n.createPolicy(Hh,{createScriptURL:xC})}catch{OC=!0}}return Dc}function FC(n,e){xC(e);let t=KT();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(r){throw OC&&pn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Hh}" Trusted Types policy. To fix this, add "${Hh}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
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
 */qT("");var JT="firebase",zT="13.5.1";/**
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
 */on(JT,zT,"app");/**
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
 */function XC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var ZC=XC,eE=new On("auth","Firebase",XC());/**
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
 */var Sc=new hr("@firebase/auth");function Co(n,...e){Sc.logLevel<=ge.WARN&&Sc.warn(`Auth (${zs}): ${n}`,...e)}function Ac(n,...e){Sc.logLevel<=ge.ERROR&&Sc.error(`Auth (${zs}): ${n}`,...e)}/**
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
 */function dr(n,...e){throw pB(n,...e)}function $r(n,...e){return pB(n,...e)}function Rc(n,e,t){let r={...ZC(),[e]:t};return new On("auth","Firebase",r).create(e,{appName:n.name})}function Yr(n){return Rc(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function pB(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return eE.create(n,...e)}function ie(n,e,...t){if(!n)throw pB(e,...t)}function gn(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Ac(e),new Error(e)}function Io(n,e){n||gn(e)}/**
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
 */function WT(){return LC()==="http:"||LC()==="https:"}function LC(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function QT(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(WT()||hC()||"connection"in navigator)?navigator.onLine:!0}function $T(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */var Xr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Io(t>e,"Short delay should be less than long delay!"),this.isMobile=uC()||BC()}get(){return QT()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function YT(n,e){Io(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */var Pc=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;gn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;gn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;gn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var XT={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */var ZT=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],e0=new Xr(3e4,6e4),tE=new WeakMap;function t0(n){return n instanceof At?tE.get(n):void 0}function Ye(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function _t(n,e,t,r,s={}){return nE(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});let c=_c({...o,key:n.config.apiKey}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...i};return lC()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Js(n.emulatorConfig.host)&&(l.credentials="include"),Pc.fetch()(await rE(n,n.config.apiHost,t,c),l)})}async function nE(n,e,t){n._canInitEmulator=!1;let r={...XT,...e};try{let s=new Yh(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw mo(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let c=i.ok?o.errorMessage:o.error.message,[u,l]=c.split(" : "),B;if(u==="FEDERATED_USER_ID_ALREADY_LINKED")B=mo(n,"credential-already-in-use",o);else if(u==="EMAIL_EXISTS")B=mo(n,"email-already-in-use",o);else if(u==="USER_DISABLED")B=mo(n,"user-disabled",o);else{let d=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");B=l?Rc(n,d,l):$r(n,d)}throw i.ok||tE.set(B,i.status),B}}catch(s){if(s instanceof At)throw s;dr(n,"network-request-failed",{message:String(s)})}}async function pr(n,e,t,r,s={}){let i=await _t(n,e,t,r,s);return"mfaPendingCredential"in i&&dr(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function rE(n,e,t,r){let s=`${e}${t}?${r}`,i=n,o=i.config.emulator?YT(n.config,s):`${n.config.apiScheme}://${s}`;return ZT.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function n0(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Yh=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r($r(this.auth,"network-request-failed")),e0.get())})}};function mo(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let s=$r(n,e,r);return s.customData._tokenResponse=t,s}/**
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
 */function kC(n){return n!==void 0&&n.enterprise!==void 0}var Nc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return n0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function sE(n,e){return _t(n,"GET","/v2/recaptchaConfig",Ye(n,e))}/**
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
 */async function r0(n,e){return _t(n,"POST","/v1/accounts:delete",e)}async function Oc(n,e){return _t(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Eo(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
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
 */async function iE(n,e=!1){let t=Ue(n),r=await t.getIdToken(e),s=gB(r);ie(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:Eo(Kh(s.auth_time)),issuedAtTime:Eo(Kh(s.iat)),expirationTime:Eo(Kh(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Kh(n){return Number(n)*1e3}function gB(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ac("JWT malformed, contained fewer than 3 sections"),null;try{let s=Cc(t);return s?JSON.parse(s):(Ac("Failed to decode base64 JWT payload"),null)}catch(s){return Ac("Caught error parsing JWT payload as JSON",s?.toString()),null}}function VC(n){let e=gB(n);return ie(e,"internal-error"),ie(typeof e.exp<"u","internal-error"),ie(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function To(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw mB(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function mB(n){return n instanceof At?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}/**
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
 */var Xh=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let r=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},r)}isRetryableError(e){if(mB(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let r=t0(e);return r!==void 0&&(r===429||r>=500&&r<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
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
 */var bo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Eo(this.lastLoginAt),this.creationTime=Eo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function xc(n){let e=n.auth,t=await n.getIdToken(),r=await To(n,Oc(e,{idToken:t}));ie(r?.users.length,e,"internal-error");let s=r.users[0];n._notifyReloadListener(s);let i=s.providerUserInfo?.length?aE(s.providerUserInfo):[],o=s0(n.providerData,i),c=n.isAnonymous,u=!(n.email&&s.passwordHash)&&!o?.length,l=c?u:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new bo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(n,B)}async function oE(n){let e=Ue(n);await xc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function s0(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function aE(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function i0(n,e){let t=await nE(n,{},async()=>{let r=_c({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=await rE(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Js(n.emulatorConfig.host)&&(u.credentials="include"),Pc.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function o0(n,e){return _t(n,"POST","/v2/accounts:revokeToken",Ye(n,e))}/**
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
 */var _o=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ie(e.idToken,"internal-error"),ie(typeof e.idToken<"u","internal-error"),ie(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):VC(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ie(e.length!==0,"internal-error");let t=VC(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ie(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:s,expiresIn:i}=await i0(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new n;return r&&(ie(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ie(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ie(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return gn("not implemented")}};/**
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
 */function fr(n,e){ie(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Ln=class n{constructor({uid:e,auth:t,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new Xh(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new bo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await To(this,this.stsTokenManager.getToken(this.auth,e));if(ie(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(r){Co(`Failed to persist refreshed token: ${r}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return iE(this,e)}reload(){return oE(this)}_assign(e){this!==e&&(ie(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ie(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await xc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(jt(this.auth.app))return Promise.reject(Yr(this.auth));let e=await this.getIdToken();return await To(this,r0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:d,emailVerified:m,isAnonymous:w,providerData:p,stsTokenManager:S}=t;ie(d&&S,e,"internal-error");let P=_o.fromJSON(this.name,S);ie(typeof d=="string",e,"internal-error"),fr(r,e.name),fr(s,e.name),ie(typeof m=="boolean",e,"internal-error"),ie(typeof w=="boolean",e,"internal-error"),fr(i,e.name),fr(o,e.name),fr(c,e.name),fr(u,e.name),fr(l,e.name),fr(B,e.name);let G=new n({uid:d,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:P,createdAt:l,lastLoginAt:B});return p&&Array.isArray(p)&&(G.providerData=p.map(W=>({...W}))),u&&(G._redirectEventId=u),G}static async _fromIdTokenResponse(e,t,r=!1){let s=new _o;s.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await xc(i),i}static async _fromGetAccountInfoResponse(e,t,r){let s=t.users[0];ie(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?aE(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new _o;c.updateFromIdToken(r);let u=new n({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new bo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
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
 */var MC=new Map;function Qr(n){Io(n instanceof Function,"Expected a class definition");let e=MC.get(n);return e?(Io(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,MC.set(n,e),e)}/**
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
 */var Fc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Fc.type="NONE";var Zh=Fc;/**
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
 */function Jh(n,e,t){return`firebase:${n}:${e}:${t}`}var yo=class n{constructor(e,t,r,s=null){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:o}=this.auth;this.fullUserKey=Jh(this.userKey,i.apiKey,o),this.fullPersistenceKey=Jh("persistence",i.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let r=t.existingValue??null;if(!r||typeof r!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Ln._fromJSON(this.auth,r)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Oc(this.auth,{idToken:e}).catch(()=>{});return t?Ln._fromGetAccountInfoResponse(this.auth,t,e):null}return Ln._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,r="authUser"){if(!t.length)return new n(Qr(Zh),e,r);let s=Jh(r,e.config.apiKey,e.name),i=null,o=null,c=new Set;for(let p of t){let S=null;try{S=await p._get(s)}catch{c.add(p);continue}if(S)try{let P;if(typeof S=="string"){let G=await Oc(e,{idToken:S}).catch(()=>{});if(!G)break;P=await Ln._fromGetAccountInfoResponse(e,G,S)}else P=Ln._fromJSON(e,S);i=P,o=p;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:S,timedOut:P}=await p._probeAvailability();if(S)return p;P&&(c.add(p),u.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),B=l[0]||Qr(Zh),d=null;o&&i&&(o!==B&&(d=i),B=o);let m=u.has(B)?i:null,w=l.filter(p=>p._shouldAllowMigration);return!B._shouldAllowMigration||!w.length&&!u.has(B)?new n(B,e,r,m):(u.has(B)||(B=w[0],d&&await B._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==B&&!c.has(p))try{await p._remove(s)}catch{}})),new n(B,e,r,m))}};/**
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
 */function UC(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(cE(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(a0(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(lE(e))return"Blackberry";if(hE(e))return"Webos";if(c0(e))return"Safari";if((e.includes("chrome/")||u0(e))&&!e.includes("edge/"))return"Chrome";if(uE(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function a0(n=Bt()){return/firefox\//i.test(n)}function c0(n=Bt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function u0(n=Bt()){return/crios\//i.test(n)}function cE(n=Bt()){return/iemobile/i.test(n)}function uE(n=Bt()){return/android/i.test(n)}function lE(n=Bt()){return/blackberry/i.test(n)}function hE(n=Bt()){return/webos/i.test(n)}function l0(n=Bt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function h0(){return fC()&&document.documentMode===10}function B0(n=Bt()){return l0(n)||uE(n)||hE(n)||lE(n)||/windows phone/i.test(n)||cE(n)}/**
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
 */function BE(n,e=[]){let t;switch(n){case"Browser":t=UC(Bt());break;case"Worker":t=`${UC(Bt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${zs}/${r}`}/**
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
 */var eB=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=i=>new Promise((o,c)=>{try{let u=e(i);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function f0(n,e={}){return _t(n,"GET","/v2/passwordPolicy",Ye(n,e))}/**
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
 */var d0=6,tB=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??d0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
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
 */var nB=class{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Lc(this),this.idTokenSubscription=new Lc(this),this.beforeStateQueue=new eB(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=eE,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Qr(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await yo.create(this,e)}catch(r){Co(`Failed to initialize persistence: ${r}`),this.persistenceManager=await yo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(r){Co(`Failed to initialize current user: ${r}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let r=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){r!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&ie(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Oc(this,{idToken:e}),r=await Ln._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(jt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),r=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?r:null):this.directlySetCurrentUser(null)}return ie(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?r:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await xc(e)}catch(i){if(mB(i))return this.directlySetCurrentUser(null)}let r=t!==null,s=r&&JSON.stringify(e.toJSON())===t;return!r||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=$T()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(jt(this.app))return Promise.reject(Yr(this));let t=e?Ue(e):null;return t&&ie(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ie(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return jt(this.app)?Promise.reject(Yr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return jt(this.app)?Promise.reject(Yr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Qr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await f0(this),t=new tB(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new On("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await o0(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Qr(e)||this._popupRedirectResolver;ie(t,this,"argument-error"),this.redirectPersistenceManager=await yo.create(this,[Qr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(r){let s=r?.message||String(r),i=Rc(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:r},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let r=t.storedUser??null;r&&ie(this.tenantId===r.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(r,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ie(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}).catch(u=>{if(!o)if(typeof t!="function"&&t.error)t.error(u);else if(r)r(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,r,s);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e,t=!1,r=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||r)&&s(),this.persistenceManager&&!r)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let o=i?.message||String(i),c=Rc(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw c.customData={originalError:i},c}if(t&&!r){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ie(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=BE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(jt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Co(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Lo(n){return Ue(n)}var Lc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=gC(t=>this.observer=t)}get next(){return ie(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var CB={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function p0(n){CB=n}function g0(n){return CB.loadJS(n)}function m0(){return CB.recaptchaEnterpriseScript}function C0(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */var rB=class{constructor(){this.enterprise=new sB}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},sB=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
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
 */var E0="recaptcha-enterprise",wo="NO_RECAPTCHA",GC="onFirebaseAuthREInstanceReady",Ao=class n{constructor(e){this.type=E0,this.auth=Lo(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{sE(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new Nc(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,o,c){let u=window.grecaptcha;kC(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(wo)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new rB().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(async c=>{if(!t&&kC(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=m0();u.length!==0&&(u+=c+`&onload=${GC}`),n.scriptInjectionDeferred=new qs,window[GC]=()=>{n.scriptInjectionDeferred?.resolve()},g0(u).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{s(c,i,o)}).catch(l=>{o(l)})}}).catch(c=>{o(c)})})}};Ao.scriptInjectionDeferred=null;async function go(n,e,t,r=!1,s=!1){let i=new Ao(n),o;if(s)o=wo;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Do(n,e,t,r,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await go(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await go(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await go(n,e,t);return r(n,i).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await go(n,e,t,!1,!0);return r(n,c)}return Promise.reject(o)})}else{let i=await go(n,e,t,!1,!0);return r(n,i)}else return Promise.reject(s+" provider is not supported.")}async function _0(n){let e=Lo(n),t=await sE(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Nc(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Ao(e).verify().catch(()=>{})}/**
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
 */function EB(n,e){let t=Tc(n,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(xn(i,e??{}))return s;dr(s,"already-initialized")}return t.initialize({options:e})}function y0(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Qr);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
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
 */var Zr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return gn("not implemented")}_getIdTokenResponse(e){return gn("not implemented")}_linkToIdToken(e,t){return gn("not implemented")}_getReauthenticationResolver(e){return gn("not implemented")}};/**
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
 */async function w0(n,e){return _t(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function D0(n,e){return pr(n,"POST","/v1/accounts:signInWithPassword",Ye(n,e))}/**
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
 */async function I0(n,e){return pr(n,"POST","/v1/accounts:signInWithEmailLink",Ye(n,e))}async function T0(n,e){return pr(n,"POST","/v1/accounts:signInWithEmailLink",Ye(n,e))}/**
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
 */var vo=class n extends Zr{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Do(e,t,"signInWithPassword",D0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return I0(e,{email:this._email,oobCode:this._password});default:dr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Do(e,r,"signUpPassword",w0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return T0(e,{idToken:t,email:this._email,oobCode:this._password});default:dr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function Ws(n,e){return pr(n,"POST","/v1/accounts:signInWithIdp",Ye(n,e))}/**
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
 */var b0="http://localhost",es=class n extends Zr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):dr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=t;if(!r||!s)return null;let o=new n(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Ws(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Ws(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Ws(e,t)}buildRequest(){let e={requestUri:b0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=_c(t)}return e}};/**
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
 */async function HC(n,e){return _t(n,"POST","/v1/accounts:sendVerificationCode",Ye(n,e))}async function A0(n,e){return pr(n,"POST","/v1/accounts:signInWithPhoneNumber",Ye(n,e))}async function v0(n,e){let t=await pr(n,"POST","/v1/accounts:signInWithPhoneNumber",Ye(n,e));if(t.temporaryProof)throw mo(n,"account-exists-with-different-credential",t);return t}var S0={USER_NOT_FOUND:"user-not-found"};async function R0(n,e){let t={...e,operation:"REAUTH"};return pr(n,"POST","/v1/accounts:signInWithPhoneNumber",Ye(n,t),S0)}/**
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
 */var So=class n extends Zr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return A0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return v0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return R0(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i}=e;return!r&&!t&&!s&&!i?null:new n({verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i})}};/**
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
 */function P0(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function N0(n){let e=js(Ks(n)).link,t=e?js(Ks(e)).deep_link_id:null,r=js(Ks(n)).deep_link_id;return(r?js(Ks(r)).link:null)||r||t||e||n}var kc=class n{constructor(e){let t=js(Ks(e)),r=t.apiKey??null,s=t.oobCode??null,i=P0(t.mode??null);ie(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=N0(e);try{return new n(t)}catch{return null}}};/**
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
 */var $s=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return vo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=kc.parseLink(t);return ie(r,"argument-error"),vo._fromEmailAndCode(e,r.code,r.tenantId)}};$s.PROVIDER_ID="password";$s.EMAIL_PASSWORD_SIGN_IN_METHOD="password";$s.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var iB=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Ys=class extends iB{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var Ro=class n extends Ys{constructor(){super("facebook.com")}static credential(e){return es._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ro.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ro.PROVIDER_ID="facebook.com";/**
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
 */var Po=class n extends Ys{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return es._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Po.GOOGLE_SIGN_IN_METHOD="google.com";Po.PROVIDER_ID="google.com";/**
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
 */var No=class n extends Ys{constructor(){super("github.com")}static credential(e){return es._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};No.GITHUB_SIGN_IN_METHOD="github.com";No.PROVIDER_ID="github.com";/**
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
 */var Oo=class n extends Ys{constructor(){super("twitter.com")}static credential(e,t){return es._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Oo.TWITTER_SIGN_IN_METHOD="twitter.com";Oo.PROVIDER_ID="twitter.com";/**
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
 */async function O0(n,e){return pr(n,"POST","/v1/accounts:signUp",Ye(n,e))}/**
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
 */var ts=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){let i=await Ln._fromIdTokenResponse(e,r,s),o=qC(r);return new n({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let s=qC(r);return new n({user:e,providerId:s,_tokenResponse:r,operationType:t})}};function qC(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */async function _B(n){if(jt(n.app))return Promise.reject(Yr(n));let e=Lo(n);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new ts({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await O0(e,{returnSecureToken:!0}),r=await ts._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(r.user),r}/**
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
 */var oB=class n extends At{constructor(e,t,r,s){super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new n(e,t,r,s)}};function fE(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?oB._fromErrorAndOperation(n,i,e,r):i})}/**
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
 */async function x0(n,e,t=!1){let r=await To(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ts._forOperation(n,"link",r)}/**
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
 */async function F0(n,e,t=!1){let{auth:r}=n;if(jt(r.app))return Promise.reject(Yr(r));let s="reauthenticate";try{let i=await To(n,fE(r,s,e,n),t);ie(i.idToken,r,"internal-error");let o=gB(i.idToken);ie(o,r,"internal-error");let{sub:c}=o;return ie(n.uid===c,r,"user-mismatch"),ts._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&dr(r,"user-mismatch"),i}}/**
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
 */async function L0(n,e,t=!1){if(jt(n.app))return Promise.reject(Yr(n));let r="signIn",s=await fE(n,r,e),i=await ts._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}/**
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
 */function jC(n,e){return _t(n,"POST","/v2/accounts/mfaEnrollment:start",Ye(n,e))}function k0(n,e){return _t(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ye(n,e))}function V0(n,e){return _t(n,"POST","/v2/accounts/mfaEnrollment:start",Ye(n,e))}function M0(n,e){return _t(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ye(n,e))}var Vc="__sak";/**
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
 */var Mc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Vc,"1"),this.storage.removeItem(Vc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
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
 */var U0=1e3,G0=10,aB=class extends Mc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=B0(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);h0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,G0):s()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},U0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};aB.type="LOCAL";/**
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
 */var H0=1e3;function zh(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Wh(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var cB=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Wh(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:zh(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Wh(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Wh(e);if(window.cookieStore){let c=(l=>{let B=l.changed.find(m=>m.name===r);B&&t(B.value),l.deleted.find(m=>m.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=zh(r),i=setInterval(()=>{let c=zh(r);c!==s&&(t(c),s=c)},H0),o=()=>clearInterval(i);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};cB.type="COOKIE";/**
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
 */var Uc=class extends Mc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Uc.type="SESSION";var yB=Uc;/**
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
 */function q0(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Gc=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});let c=Array.from(o).map(async l=>l(t.origin,i)),u=await q0(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Gc.receivers=[];/**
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
 */function dE(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var uB=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,u)=>{let l=dE("",20);s.port1.start();let B=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(d){let m=d;if(m.data.eventId===l)switch(m.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(B),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};/**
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
 */function KC(){return window}/**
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
 */function pE(){return typeof KC().WorkerGlobalScope<"u"&&typeof KC().importScripts=="function"}async function j0(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function K0(){return navigator?.serviceWorker?.controller||null}function J0(){return pE()?self:null}/**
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
 */var gE="firebaseLocalStorageDb",z0=1,Xs="firebaseLocalStorage",Hc="fbase_key",JC="firebase:auth:idb",W0=800,Q0=3,zC=800,ko=2500,Qs="DB_TIMEOUT",ns=class{constructor(e){this.request=e}toPromise(e=ko){return new Promise((t,r)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}r(new Error(Qs))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),r(this.request.error))})})}};function Wc(n,e){return n.transaction([Xs],e?"readwrite":"readonly").objectStore(Xs)}function $0(){let n=indexedDB.deleteDatabase(gE);return new ns(n).toPromise()}function mE(){let n=indexedDB.open(gE,z0);return new Promise((e,t)=>{let r=!1,s=setTimeout(()=>{r||(r=!0,t(new Error(Qs)))},ko);n.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let i=n.result;try{i.createObjectStore(Xs,{keyPath:Hc})}catch(o){r||(r=!0,clearTimeout(s),t(o))}}),n.addEventListener("success",async()=>{let i=n.result;if(r){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Xs))r=!0,e(i);else{i.close();try{await $0();let o=await mE();r=!0,e(o)}catch(o){r||(r=!0,t(o))}}})})}async function Y0(n,e,t,r=ko){let s=Wc(n,!0).put({[Hc]:e,value:t});return new ns(s).toPromise(r)}async function X0(n,e){let t=Wc(n,!1).get(e),r=await new ns(t).toPromise();return r===void 0?null:r.value}function Z0(n,e,t=ko){let r=Wc(n,!0).delete(e);return new ns(r).toPromise(t)}function eb(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function WC(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function Qh(n,e,t,r=ko){let s=n.transaction([Xs],"readwrite"),i=s.objectStore(Xs);return new Promise((o,c)=>{let u=!1,l=!1,B={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(Qs))}},r),m=p=>{u||(u=!0,clearTimeout(d),o(p))},w=p=>{u||(u=!0,clearTimeout(d),c(p))};try{s.addEventListener("complete",()=>{l&&m(B)}),s.addEventListener("error",()=>w(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>w(eb(s)));let p=i.get(e);p.addEventListener("error",()=>w(p.error)),p.addEventListener("success",()=>{if(!u)try{let S=p.result,P=S?.value??null,{request:G,changed:W}=t(i,S);if(!G){B={changed:!1,skipped:!0,existingValue:P},l=!0;return}B={changed:W,skipped:!1,existingValue:P},G.addEventListener("error",()=>w(G.error)),G.addEventListener("success",()=>{l=!0})}catch(S){try{s.abort()}catch{}w(S)}})}catch(p){w(p)}})}var lB=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=mE();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let r=0;for(;;){if(!t())return;let s,i=null;try{let o=this._openDb();return i=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(o instanceof Error&&o.message===Qs||!t()||r++>Q0)throw o}}}async initializeServiceWorkerMessaging(){return pE()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Gc._getInstance(J0()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await j0(),!this.activeServiceWorker)return;this.sender=new uB(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||K0()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await Y0(e,Vc,"1",zC),await Z0(e,Vc,zC)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Qs}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Qh(i,e,(o,c)=>({changed:WC(c,t),request:o.put({[Hc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,r){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(o=>Qh(o,e,(c,u)=>{let l=u?.value??null;return r(l)?{changed:WC(u,t),request:c.put({[Hc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(r=>X0(r,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Qs&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>Qh(s,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let o=Wc(i,!1).getAll();return new ns(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let r=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:o}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),r.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),r.push(i));return r}catch(t){return!this.isClosing&&e===this.pollGeneration&&Co(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(JC);return e.onmessage=t=>{let r=t.data?.key;typeof r=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,r)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(JC);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},W0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};lB.type="LOCAL";/**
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
 */function QC(n,e){return _t(n,"POST","/v2/accounts/mfaSignIn:start",Ye(n,e))}function tb(n,e){return _t(n,"POST","/v2/accounts/mfaSignIn:finalize",Ye(n,e))}function nb(n,e){return _t(n,"POST","/v2/accounts/mfaSignIn:finalize",Ye(n,e))}/**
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
 */var wR=C0("rcb"),DR=new Xr(3e4,6e4);/**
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
 */var vc="recaptcha";/**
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
 */async function rb(n,e,t){if(!n._getRecaptchaConfig())try{await _0(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let s=r.session;if("phoneNumber"in r){ie(s.type==="enroll",n,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Do(n,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===wo){ie(t?.type===vc,l,"argument-error");let d=await $h(l,B,t);return jC(l,d)}return jC(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{ie(s.type==="signin",n,"internal-error");let i=r.multiFactorHint?.uid||r.multiFactorUid;ie(i,n,"missing-multi-factor-info");let o={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Do(n,o,"mfaSmsSignIn",async(B,d)=>{if(d.phoneSignInInfo.captchaResponse===wo){ie(t?.type===vc,B,"argument-error");let m=await $h(B,d,t);return QC(B,m)}return QC(B,d)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Do(n,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===wo){ie(t?.type===vc,u,"argument-error");let B=await $h(u,l,t);return HC(u,B)}return HC(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function $h(n,e,t){ie(t.type===vc,n,"argument-error");let r=await t.verify();ie(typeof r=="string",n,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:r,captchaResponse:o,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:i,clientType:o,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:r}),s}/**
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
 */var xo=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Lo(e)}verifyPhoneNumber(e,t){return rb(this.auth,e,Ue(t))}static credential(e,t){return So._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?So._fromTokenResponse(t,r):null}};xo.PROVIDER_ID="phone";xo.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var Fo=class extends Zr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ws(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ws(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ws(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function sb(n){return L0(n.auth,new Fo(n),n.bypassAuthState)}function ib(n){let{auth:e,user:t}=n;return ie(t,e,"internal-error"),F0(t,new Fo(n),n.bypassAuthState)}async function ob(n){let{auth:e,user:t}=n;return ie(t,e,"internal-error"),x0(t,new Fo(n),n.bypassAuthState)}/**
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
 */var hB=class{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(c)(u)}catch(B){this.reject(B);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return sb;case"linkViaPopup":case"linkViaRedirect":return ob;case"reauthViaPopup":case"reauthViaRedirect":return ib;default:dr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var ab=new Xr(2e3,1e4);var BB=class n extends hB{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ie(e,this.auth,"internal-error"),e}async onExecution(){Io(this.filter.length===1,"Popup operations only handle one event");let e=dE();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject($r(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject($r(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject($r(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,ab.get())}};e()}};BB.currentPopupAction=null;/**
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
 */var IR=600*1e3;/**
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
 */var TR=new Xr(3e4,6e4);/**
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
 */var bR=new Xr(5e3,15e3);/**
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
 */var AR=encodeURIComponent("fac");/**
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
 */var qc=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return gn("unexpected MultiFactorSessionType")}}},fB=class n extends qc{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return k0(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return tb(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},jc=class{constructor(){}static assertion(e){return fB._fromCredential(e)}};jc.FACTOR_ID="phone";var Kc=class{static assertionForEnrollment(e,t){return Jc._fromSecret(e,t)}static assertionForSignIn(e,t){return Jc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ie(typeof t.user?.auth<"u","internal-error");let r=await V0(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return zc._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};Kc.FACTOR_ID="totp";var Jc=class n extends qc{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ie(typeof this.secret<"u",e,"argument-error"),M0(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ie(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return nb(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},zc=class n{constructor(e,t,r,s,i,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(bc(e)||bc(t))&&(r=!0),r&&(bc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),bc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function bc(n){return typeof n>"u"||n?.length===0}var $C="@firebase/auth",YC="1.13.13";/**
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
 */var dB=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ie(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function cb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ub(n){Br(new qt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;ie(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:BE(n)},l=new nB(r,s,i,u);return y0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Br(new qt("auth-internal",e=>{let t=Lo(e.getProvider("auth").getImmediate());return(r=>new dB(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),on($C,YC,cb(n)),on($C,YC,"esm2020")}/**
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
 */function lb(){return document.getElementsByTagName("head")?.[0]??document}function hb(n){return new Promise((e,t)=>{let r=document.createElement("script");try{FC(r,n)}catch(s){t(s);return}r.onload=e,r.onerror=s=>{let i=$r("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",lb().appendChild(r)})}/**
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
 */var Bb=300,vR=aC("authIdTokenMaxAge")||Bb;p0({loadJS:hb,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ub("Browser");var CE=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},EE={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var kn,wB;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,_){function D(){}D.prototype=_.prototype,T.F=_.prototype,T.prototype=new D,T.prototype.constructor=T,T.D=function(v,b,N){for(var y=Array(arguments.length-2),bt=2;bt<arguments.length;bt++)y[bt-2]=arguments[bt];return _.prototype[b].apply(v,y)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,_,D){D||(D=0);let v=Array(16);if(typeof _=="string")for(var b=0;b<16;++b)v[b]=_.charCodeAt(D++)|_.charCodeAt(D++)<<8|_.charCodeAt(D++)<<16|_.charCodeAt(D++)<<24;else for(b=0;b<16;++b)v[b]=_[D++]|_[D++]<<8|_[D++]<<16|_[D++]<<24;_=T.g[0],D=T.g[1],b=T.g[2];let N=T.g[3],y;y=_+(N^D&(b^N))+v[0]+3614090360&4294967295,_=D+(y<<7&4294967295|y>>>25),y=N+(b^_&(D^b))+v[1]+3905402710&4294967295,N=_+(y<<12&4294967295|y>>>20),y=b+(D^N&(_^D))+v[2]+606105819&4294967295,b=N+(y<<17&4294967295|y>>>15),y=D+(_^b&(N^_))+v[3]+3250441966&4294967295,D=b+(y<<22&4294967295|y>>>10),y=_+(N^D&(b^N))+v[4]+4118548399&4294967295,_=D+(y<<7&4294967295|y>>>25),y=N+(b^_&(D^b))+v[5]+1200080426&4294967295,N=_+(y<<12&4294967295|y>>>20),y=b+(D^N&(_^D))+v[6]+2821735955&4294967295,b=N+(y<<17&4294967295|y>>>15),y=D+(_^b&(N^_))+v[7]+4249261313&4294967295,D=b+(y<<22&4294967295|y>>>10),y=_+(N^D&(b^N))+v[8]+1770035416&4294967295,_=D+(y<<7&4294967295|y>>>25),y=N+(b^_&(D^b))+v[9]+2336552879&4294967295,N=_+(y<<12&4294967295|y>>>20),y=b+(D^N&(_^D))+v[10]+4294925233&4294967295,b=N+(y<<17&4294967295|y>>>15),y=D+(_^b&(N^_))+v[11]+2304563134&4294967295,D=b+(y<<22&4294967295|y>>>10),y=_+(N^D&(b^N))+v[12]+1804603682&4294967295,_=D+(y<<7&4294967295|y>>>25),y=N+(b^_&(D^b))+v[13]+4254626195&4294967295,N=_+(y<<12&4294967295|y>>>20),y=b+(D^N&(_^D))+v[14]+2792965006&4294967295,b=N+(y<<17&4294967295|y>>>15),y=D+(_^b&(N^_))+v[15]+1236535329&4294967295,D=b+(y<<22&4294967295|y>>>10),y=_+(b^N&(D^b))+v[1]+4129170786&4294967295,_=D+(y<<5&4294967295|y>>>27),y=N+(D^b&(_^D))+v[6]+3225465664&4294967295,N=_+(y<<9&4294967295|y>>>23),y=b+(_^D&(N^_))+v[11]+643717713&4294967295,b=N+(y<<14&4294967295|y>>>18),y=D+(N^_&(b^N))+v[0]+3921069994&4294967295,D=b+(y<<20&4294967295|y>>>12),y=_+(b^N&(D^b))+v[5]+3593408605&4294967295,_=D+(y<<5&4294967295|y>>>27),y=N+(D^b&(_^D))+v[10]+38016083&4294967295,N=_+(y<<9&4294967295|y>>>23),y=b+(_^D&(N^_))+v[15]+3634488961&4294967295,b=N+(y<<14&4294967295|y>>>18),y=D+(N^_&(b^N))+v[4]+3889429448&4294967295,D=b+(y<<20&4294967295|y>>>12),y=_+(b^N&(D^b))+v[9]+568446438&4294967295,_=D+(y<<5&4294967295|y>>>27),y=N+(D^b&(_^D))+v[14]+3275163606&4294967295,N=_+(y<<9&4294967295|y>>>23),y=b+(_^D&(N^_))+v[3]+4107603335&4294967295,b=N+(y<<14&4294967295|y>>>18),y=D+(N^_&(b^N))+v[8]+1163531501&4294967295,D=b+(y<<20&4294967295|y>>>12),y=_+(b^N&(D^b))+v[13]+2850285829&4294967295,_=D+(y<<5&4294967295|y>>>27),y=N+(D^b&(_^D))+v[2]+4243563512&4294967295,N=_+(y<<9&4294967295|y>>>23),y=b+(_^D&(N^_))+v[7]+1735328473&4294967295,b=N+(y<<14&4294967295|y>>>18),y=D+(N^_&(b^N))+v[12]+2368359562&4294967295,D=b+(y<<20&4294967295|y>>>12),y=_+(D^b^N)+v[5]+4294588738&4294967295,_=D+(y<<4&4294967295|y>>>28),y=N+(_^D^b)+v[8]+2272392833&4294967295,N=_+(y<<11&4294967295|y>>>21),y=b+(N^_^D)+v[11]+1839030562&4294967295,b=N+(y<<16&4294967295|y>>>16),y=D+(b^N^_)+v[14]+4259657740&4294967295,D=b+(y<<23&4294967295|y>>>9),y=_+(D^b^N)+v[1]+2763975236&4294967295,_=D+(y<<4&4294967295|y>>>28),y=N+(_^D^b)+v[4]+1272893353&4294967295,N=_+(y<<11&4294967295|y>>>21),y=b+(N^_^D)+v[7]+4139469664&4294967295,b=N+(y<<16&4294967295|y>>>16),y=D+(b^N^_)+v[10]+3200236656&4294967295,D=b+(y<<23&4294967295|y>>>9),y=_+(D^b^N)+v[13]+681279174&4294967295,_=D+(y<<4&4294967295|y>>>28),y=N+(_^D^b)+v[0]+3936430074&4294967295,N=_+(y<<11&4294967295|y>>>21),y=b+(N^_^D)+v[3]+3572445317&4294967295,b=N+(y<<16&4294967295|y>>>16),y=D+(b^N^_)+v[6]+76029189&4294967295,D=b+(y<<23&4294967295|y>>>9),y=_+(D^b^N)+v[9]+3654602809&4294967295,_=D+(y<<4&4294967295|y>>>28),y=N+(_^D^b)+v[12]+3873151461&4294967295,N=_+(y<<11&4294967295|y>>>21),y=b+(N^_^D)+v[15]+530742520&4294967295,b=N+(y<<16&4294967295|y>>>16),y=D+(b^N^_)+v[2]+3299628645&4294967295,D=b+(y<<23&4294967295|y>>>9),y=_+(b^(D|~N))+v[0]+4096336452&4294967295,_=D+(y<<6&4294967295|y>>>26),y=N+(D^(_|~b))+v[7]+1126891415&4294967295,N=_+(y<<10&4294967295|y>>>22),y=b+(_^(N|~D))+v[14]+2878612391&4294967295,b=N+(y<<15&4294967295|y>>>17),y=D+(N^(b|~_))+v[5]+4237533241&4294967295,D=b+(y<<21&4294967295|y>>>11),y=_+(b^(D|~N))+v[12]+1700485571&4294967295,_=D+(y<<6&4294967295|y>>>26),y=N+(D^(_|~b))+v[3]+2399980690&4294967295,N=_+(y<<10&4294967295|y>>>22),y=b+(_^(N|~D))+v[10]+4293915773&4294967295,b=N+(y<<15&4294967295|y>>>17),y=D+(N^(b|~_))+v[1]+2240044497&4294967295,D=b+(y<<21&4294967295|y>>>11),y=_+(b^(D|~N))+v[8]+1873313359&4294967295,_=D+(y<<6&4294967295|y>>>26),y=N+(D^(_|~b))+v[15]+4264355552&4294967295,N=_+(y<<10&4294967295|y>>>22),y=b+(_^(N|~D))+v[6]+2734768916&4294967295,b=N+(y<<15&4294967295|y>>>17),y=D+(N^(b|~_))+v[13]+1309151649&4294967295,D=b+(y<<21&4294967295|y>>>11),y=_+(b^(D|~N))+v[4]+4149444226&4294967295,_=D+(y<<6&4294967295|y>>>26),y=N+(D^(_|~b))+v[11]+3174756917&4294967295,N=_+(y<<10&4294967295|y>>>22),y=b+(_^(N|~D))+v[2]+718787259&4294967295,b=N+(y<<15&4294967295|y>>>17),y=D+(N^(b|~_))+v[9]+3951481745&4294967295,T.g[0]=T.g[0]+_&4294967295,T.g[1]=T.g[1]+(b+(y<<21&4294967295|y>>>11))&4294967295,T.g[2]=T.g[2]+b&4294967295,T.g[3]=T.g[3]+N&4294967295}r.prototype.v=function(T,_){_===void 0&&(_=T.length);let D=_-this.blockSize,v=this.C,b=this.h,N=0;for(;N<_;){if(b==0)for(;N<=D;)s(this,T,N),N+=this.blockSize;if(typeof T=="string"){for(;N<_;)if(v[b++]=T.charCodeAt(N++),b==this.blockSize){s(this,v),b=0;break}}else for(;N<_;)if(v[b++]=T[N++],b==this.blockSize){s(this,v),b=0;break}}this.h=b,this.o+=_},r.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var _=1;_<T.length-8;++_)T[_]=0;_=this.o*8;for(var D=T.length-8;D<T.length;++D)T[D]=_&255,_/=256;for(this.v(T),T=Array(16),_=0,D=0;D<4;++D)for(let v=0;v<32;v+=8)T[_++]=this.g[D]>>>v&255;return T};function i(T,_){var D=c;return Object.prototype.hasOwnProperty.call(D,T)?D[T]:D[T]=_(T)}function o(T,_){this.h=_;let D=[],v=!0;for(let b=T.length-1;b>=0;b--){let N=T[b]|0;v&&N==_||(D[b]=N,v=!1)}this.g=D}var c={};function u(T){return-128<=T&&T<128?i(T,function(_){return new o([_|0],_<0?-1:0)}):new o([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return d;if(T<0)return P(l(-T));let _=[],D=1;for(let v=0;T>=D;v++)_[v]=T/D|0,D*=4294967296;return new o(_,0)}function B(T,_){if(T.length==0)throw Error("number format error: empty string");if(_=_||10,_<2||36<_)throw Error("radix out of range: "+_);if(T.charAt(0)=="-")return P(B(T.substring(1),_));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(_,8)),v=d;for(let N=0;N<T.length;N+=8){var b=Math.min(8,T.length-N);let y=parseInt(T.substring(N,N+b),_);b<8?(b=l(Math.pow(_,b)),v=v.j(b).add(l(y))):(v=v.j(D),v=v.add(l(y)))}return v}var d=u(0),m=u(1),w=u(16777216);n=o.prototype,n.m=function(){if(S(this))return-P(this).m();let T=0,_=1;for(let D=0;D<this.g.length;D++){let v=this.i(D);T+=(v>=0?v:4294967296+v)*_,_*=4294967296}return T},n.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(p(this))return"0";if(S(this))return"-"+P(this).toString(T);let _=l(Math.pow(T,6));var D=this;let v="";for(;;){let b=se(D,_).g;D=G(D,b.j(_));let N=((D.g.length>0?D.g[0]:D.h)>>>0).toString(T);if(D=b,p(D))return N+v;for(;N.length<6;)N="0"+N;v=N+v}},n.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function p(T){if(T.h!=0)return!1;for(let _=0;_<T.g.length;_++)if(T.g[_]!=0)return!1;return!0}function S(T){return T.h==-1}n.l=function(T){return T=G(this,T),S(T)?-1:p(T)?0:1};function P(T){let _=T.g.length,D=[];for(let v=0;v<_;v++)D[v]=~T.g[v];return new o(D,~T.h).add(m)}n.abs=function(){return S(this)?P(this):this},n.add=function(T){let _=Math.max(this.g.length,T.g.length),D=[],v=0;for(let b=0;b<=_;b++){let N=v+(this.i(b)&65535)+(T.i(b)&65535),y=(N>>>16)+(this.i(b)>>>16)+(T.i(b)>>>16);v=y>>>16,N&=65535,y&=65535,D[b]=y<<16|N}return new o(D,D[D.length-1]&-2147483648?-1:0)};function G(T,_){return T.add(P(_))}n.j=function(T){if(p(this)||p(T))return d;if(S(this))return S(T)?P(this).j(P(T)):P(P(this).j(T));if(S(T))return P(this.j(P(T)));if(this.l(w)<0&&T.l(w)<0)return l(this.m()*T.m());let _=this.g.length+T.g.length,D=[];for(var v=0;v<2*_;v++)D[v]=0;for(v=0;v<this.g.length;v++)for(let b=0;b<T.g.length;b++){let N=this.i(v)>>>16,y=this.i(v)&65535,bt=T.i(b)>>>16,Gr=T.i(b)&65535;D[2*v+2*b]+=y*Gr,W(D,2*v+2*b),D[2*v+2*b+1]+=N*Gr,W(D,2*v+2*b+1),D[2*v+2*b+1]+=y*bt,W(D,2*v+2*b+1),D[2*v+2*b+2]+=N*bt,W(D,2*v+2*b+2)}for(T=0;T<_;T++)D[T]=D[2*T+1]<<16|D[2*T];for(T=_;T<2*_;T++)D[T]=0;return new o(D,0)};function W(T,_){for(;(T[_]&65535)!=T[_];)T[_+1]+=T[_]>>>16,T[_]&=65535,_++}function K(T,_){this.g=T,this.h=_}function se(T,_){if(p(_))throw Error("division by zero");if(p(T))return new K(d,d);if(S(T))return _=se(P(T),_),new K(P(_.g),P(_.h));if(S(_))return _=se(T,P(_)),new K(P(_.g),_.h);if(T.g.length>30){if(S(T)||S(_))throw Error("slowDivide_ only works with positive integers.");for(var D=m,v=_;v.l(T)<=0;)D=Ee(D),v=Ee(v);var b=le(D,1),N=le(v,1);for(v=le(v,2),D=le(D,2);!p(v);){var y=N.add(v);y.l(T)<=0&&(b=b.add(D),N=y),v=le(v,1),D=le(D,1)}return _=G(T,b.j(_)),new K(b,_)}for(b=d;T.l(_)>=0;){for(D=Math.max(1,Math.floor(T.m()/_.m())),v=Math.ceil(Math.log(D)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),N=l(D),y=N.j(_);S(y)||y.l(T)>0;)D-=v,N=l(D),y=N.j(_);p(N)&&(N=m),b=b.add(N),T=G(T,y)}return new K(b,T)}n.B=function(T){return se(this,T).h},n.and=function(T){let _=Math.max(this.g.length,T.g.length),D=[];for(let v=0;v<_;v++)D[v]=this.i(v)&T.i(v);return new o(D,this.h&T.h)},n.or=function(T){let _=Math.max(this.g.length,T.g.length),D=[];for(let v=0;v<_;v++)D[v]=this.i(v)|T.i(v);return new o(D,this.h|T.h)},n.xor=function(T){let _=Math.max(this.g.length,T.g.length),D=[];for(let v=0;v<_;v++)D[v]=this.i(v)^T.i(v);return new o(D,this.h^T.h)};function Ee(T){let _=T.g.length+1,D=[];for(let v=0;v<_;v++)D[v]=T.i(v)<<1|T.i(v-1)>>>31;return new o(D,T.h)}function le(T,_){let D=_>>5;_%=32;let v=T.g.length-D,b=[];for(let N=0;N<v;N++)b[N]=_>0?T.i(N+D)>>>_|T.i(N+D+1)<<32-_:T.i(N+D);return new o(b,T.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,wB=EE.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=B,kn=EE.Integer=o}).apply(typeof CE<"u"?CE:typeof self<"u"?self:typeof window<"u"?window:{});function tt(n,e,t,r){if(t==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!r:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?r:t==="a"?r.call(n):r?r.value:e.get(n)}var Qc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Vn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var DB,fb,Zs,IB,Vo,$c,TB,bB,AB;(function(){var n,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Qc=="object"&&Qc];for(var h=0;h<a.length;++h){var f=a[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var f=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var R=a[g];if(!(R in f))break e;f=f[R]}a=a[a.length-1],g=f[a],h=h(g),h!=g&&h!=null&&e(f,a,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(h){var f=[],g;for(g in h)Object.prototype.hasOwnProperty.call(h,g)&&f.push([g,h[g]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function u(a,h,f){return a.call.apply(a.bind,arguments)}function l(a,h,f){return l=u,l.apply(null,arguments)}function B(a,h){var f=Array.prototype.slice.call(arguments,1);return function(){var g=f.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function d(a,h){function f(){}f.prototype=h.prototype,a.Z=h.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(g,R,x){for(var Q=Array(arguments.length-2),fe=2;fe<arguments.length;fe++)Q[fe-2]=arguments[fe];return h.prototype[R].apply(g,Q)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function w(a){let h=a.length;if(h>0){let f=Array(h);for(let g=0;g<h;g++)f[g]=a[g];return f}return[]}function p(a,h){for(let g=1;g<arguments.length;g++){let R=arguments[g];var f=typeof R;if(f=f!="object"?f:R?Array.isArray(R)?"array":f:"null",f=="array"||f=="object"&&typeof R.length=="number"){f=a.length||0;let x=R.length||0;a.length=f+x;for(let Q=0;Q<x;Q++)a[f+Q]=R[Q]}else a.push(R)}}class S{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function P(a){o.setTimeout(()=>{throw a},0)}function G(){var a=T;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class W{constructor(){this.h=this.g=null}add(h,f){let g=K.get();g.set(h,f),this.h?this.h.next=g:this.g=g,this.h=g}}var K=new S(()=>new se,a=>a.reset());class se{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Ee,le=!1,T=new W,_=()=>{let a=Promise.resolve(void 0);Ee=()=>{a.then(D)}};function D(){for(var a;a=G();){try{a.h.call(a.g)}catch(f){P(f)}var h=K;h.j(a),h.h<100&&(h.h++,a.next=h.g,h.g=a)}le=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function b(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}b.prototype.h=function(){this.defaultPrevented=!0};var N=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let f=()=>{};o.addEventListener("test",f,h),o.removeEventListener("test",f,h)}catch{}return a})();function y(a){return/^[\s\xa0]*$/.test(a)}function bt(a,h){b.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,h)}d(bt,b),bt.prototype.init=function(a,h){let f=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget,h||(f=="mouseover"?h=a.fromElement:f=="mouseout"&&(h=a.toElement)),this.relatedTarget=h,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&bt.Z.h.call(this)},bt.prototype.h=function(){bt.Z.h.call(this);let a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Gr="closure_listenable_"+(Math.random()*1e6|0),zD=0;function WD(a,h,f,g,R){this.listener=a,this.proxy=null,this.src=h,this.type=f,this.capture=!!g,this.ha=R,this.key=++zD,this.da=this.fa=!1}function Ya(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Xa(a,h,f){for(let g in a)h.call(f,a[g],g,a)}function QD(a,h){for(let f in a)h.call(void 0,a[f],f,a)}function Jg(a){let h={};for(let f in a)h[f]=a[f];return h}let zg="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Wg(a,h){let f,g;for(let R=1;R<arguments.length;R++){g=arguments[R];for(f in g)a[f]=g[f];for(let x=0;x<zg.length;x++)f=zg[x],Object.prototype.hasOwnProperty.call(g,f)&&(a[f]=g[f])}}function Za(a){this.src=a,this.g={},this.h=0}Za.prototype.add=function(a,h,f,g,R){let x=a.toString();a=this.g[x],a||(a=this.g[x]=[],this.h++);let Q=jl(a,h,g,R);return Q>-1?(h=a[Q],f||(h.fa=!1)):(h=new WD(h,this.src,x,!!g,R),h.fa=f,a.push(h)),h};function ql(a,h){let f=h.type;if(f in a.g){var g=a.g[f],R=Array.prototype.indexOf.call(g,h,void 0),x;(x=R>=0)&&Array.prototype.splice.call(g,R,1),x&&(Ya(h),a.g[f].length==0&&(delete a.g[f],a.h--))}}function jl(a,h,f,g){for(let R=0;R<a.length;++R){let x=a[R];if(!x.da&&x.listener==h&&x.capture==!!f&&x.ha==g)return R}return-1}var Kl="closure_lm_"+(Math.random()*1e6|0),Jl={};function Qg(a,h,f,g,R){if(Array.isArray(h)){for(let x=0;x<h.length;x++)Qg(a,h[x],f,g,R);return null}return f=Xg(f),a&&a[Gr]?a.J(h,f,c(g)?!!g.capture:!1,R):$D(a,h,f,!1,g,R)}function $D(a,h,f,g,R,x){if(!h)throw Error("Invalid event type");let Q=c(R)?!!R.capture:!!R,fe=Wl(a);if(fe||(a[Kl]=fe=new Za(a)),f=fe.add(h,f,g,Q,x),f.proxy)return f;if(g=YD(),f.proxy=g,g.src=a,g.listener=f,a.addEventListener)N||(R=Q),R===void 0&&(R=!1),a.addEventListener(h.toString(),g,R);else if(a.attachEvent)a.attachEvent(Yg(h.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return f}function YD(){function a(f){return h.call(a.src,a.listener,f)}let h=XD;return a}function $g(a,h,f,g,R){if(Array.isArray(h))for(var x=0;x<h.length;x++)$g(a,h[x],f,g,R);else g=c(g)?!!g.capture:!!g,f=Xg(f),a&&a[Gr]?(a=a.i,x=String(h).toString(),x in a.g&&(h=a.g[x],f=jl(h,f,g,R),f>-1&&(Ya(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete a.g[x],a.h--)))):a&&(a=Wl(a))&&(h=a.g[h.toString()],a=-1,h&&(a=jl(h,f,g,R)),(f=a>-1?h[a]:null)&&zl(f))}function zl(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[Gr])ql(h.i,a);else{var f=a.type,g=a.proxy;h.removeEventListener?h.removeEventListener(f,g,a.capture):h.detachEvent?h.detachEvent(Yg(f),g):h.addListener&&h.removeListener&&h.removeListener(g),(f=Wl(h))?(ql(f,a),f.h==0&&(f.src=null,h[Kl]=null)):Ya(a)}}}function Yg(a){return a in Jl?Jl[a]:Jl[a]="on"+a}function XD(a,h){if(a.da)a=!0;else{h=new bt(h,this);let f=a.listener,g=a.ha||a.src;a.fa&&zl(a),a=f.call(g,h)}return a}function Wl(a){return a=a[Kl],a instanceof Za?a:null}var Ql="__closure_events_fn_"+(Math.random()*1e9>>>0);function Xg(a){return typeof a=="function"?a:(a[Ql]||(a[Ql]=function(h){return a.handleEvent(h)}),a[Ql])}function ht(){v.call(this),this.i=new Za(this),this.M=this,this.G=null}d(ht,v),ht.prototype[Gr]=!0,ht.prototype.removeEventListener=function(a,h,f,g){$g(this,a,h,f,g)};function Ct(a,h){var f,g=a.G;if(g)for(f=[];g;g=g.G)f.push(g);if(a=a.M,g=h.type||h,typeof h=="string")h=new b(h,a);else if(h instanceof b)h.target=h.target||a;else{var R=h;h=new b(g,a),Wg(h,R)}R=!0;let x,Q;if(f)for(Q=f.length-1;Q>=0;Q--)x=h.g=f[Q],R=ec(x,g,!0,h)&&R;if(x=h.g=a,R=ec(x,g,!0,h)&&R,R=ec(x,g,!1,h)&&R,f)for(Q=0;Q<f.length;Q++)x=h.g=f[Q],R=ec(x,g,!1,h)&&R}ht.prototype.N=function(){if(ht.Z.N.call(this),this.i){var a=this.i;for(let h in a.g){let f=a.g[h];for(let g=0;g<f.length;g++)Ya(f[g]);delete a.g[h],a.h--}}this.G=null},ht.prototype.J=function(a,h,f,g){return this.i.add(String(a),h,!1,f,g)},ht.prototype.K=function(a,h,f,g){return this.i.add(String(a),h,!0,f,g)};function ec(a,h,f,g){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();let R=!0;for(let x=0;x<h.length;++x){let Q=h[x];if(Q&&!Q.da&&Q.capture==f){let fe=Q.listener,$e=Q.ha||Q.src;Q.fa&&ql(a.i,Q),R=fe.call($e,g)!==!1&&R}}return R&&!g.defaultPrevented}function ZD(a,h){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=l(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:o.setTimeout(a,h||0)}function Zg(a){a.g=ZD(()=>{a.g=null,a.i&&(a.i=!1,Zg(a))},a.l);let h=a.h;a.h=null,a.m.apply(null,h)}class eI extends v{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Zg(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Qi(a){v.call(this),this.h=a,this.g={}}d(Qi,v);var em=[];function tm(a){Xa(a.g,function(h,f){this.g.hasOwnProperty(f)&&zl(h)},a),a.g={}}Qi.prototype.N=function(){Qi.Z.N.call(this),tm(this)},Qi.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var $l=o.JSON.stringify,tI=o.JSON.parse,nI=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function nm(){}function rm(){}var $i={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Yl(){b.call(this,"d")}d(Yl,b);function Xl(){b.call(this,"c")}d(Xl,b);var Hr={},sm=null;function tc(){return sm=sm||new ht}Hr.Ia="serverreachability";function im(a){b.call(this,Hr.Ia,a)}d(im,b);function Yi(a){let h=tc();Ct(h,new im(h))}Hr.STAT_EVENT="statevent";function om(a,h){b.call(this,Hr.STAT_EVENT,a),this.stat=h}d(om,b);function Et(a){let h=tc();Ct(h,new om(h,a))}Hr.Ja="timingevent";function am(a,h){b.call(this,Hr.Ja,a),this.size=h}d(am,b);function Xi(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},h)}function Zi(){this.g=!0}Zi.prototype.ua=function(){this.g=!1};function rI(a,h,f,g,R,x){a.info(function(){if(a.g)if(x){var Q="",fe=x.split("&");for(let Pe=0;Pe<fe.length;Pe++){var $e=fe[Pe].split("=");if($e.length>1){let et=$e[0];$e=$e[1];let fn=et.split("_");Q=fn.length>=2&&fn[1]=="type"?Q+(et+"="+$e+"&"):Q+(et+"=redacted&")}}}else Q=null;else Q=x;return"XMLHTTP REQ ("+g+") [attempt "+R+"]: "+h+`
`+f+`
`+Q})}function sI(a,h,f,g,R,x,Q){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+R+"]: "+h+`
`+f+`
`+x+" "+Q})}function Ms(a,h,f,g){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+oI(a,f)+(g?" "+g:"")})}function iI(a,h){a.info(function(){return"TIMEOUT: "+h})}Zi.prototype.info=function(){};function oI(a,h){if(!a.g)return h;if(!h)return null;try{let x=JSON.parse(h);if(x){for(a=0;a<x.length;a++)if(Array.isArray(x[a])){var f=x[a];if(!(f.length<2)){var g=f[1];if(Array.isArray(g)&&!(g.length<1)){var R=g[0];if(R!="noop"&&R!="stop"&&R!="close")for(let Q=1;Q<g.length;Q++)g[Q]=""}}}}return $l(x)}catch{return h}}var nc={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},cm={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},um;function Zl(){}d(Zl,nm),Zl.prototype.g=function(){return new XMLHttpRequest},um=new Zl;function eo(a){return encodeURIComponent(String(a))}function aI(a){var h=1;a=a.split(":");let f=[];for(;h>0&&a.length;)f.push(a.shift()),h--;return a.length&&f.push(a.join(":")),f}function ir(a,h,f,g){this.j=a,this.i=h,this.l=f,this.S=g||1,this.V=new Qi(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new lm}function lm(){this.i=null,this.g="",this.h=!1}var hm={},eh={};function th(a,h,f){a.M=1,a.A=sc(Bn(h)),a.u=f,a.R=!0,Bm(a,null)}function Bm(a,h){a.F=Date.now(),rc(a),a.B=Bn(a.A);var f=a.B,g=a.S;Array.isArray(g)||(g=[String(g)]),Tm(f.i,"t",g),a.C=0,f=a.j.L,a.h=new lm,a.g=qm(a.j,f?h:null,!a.u),a.P>0&&(a.O=new eI(l(a.Y,a,a.g),a.P)),h=a.V,f=a.g,g=a.ba;var R="readystatechange";Array.isArray(R)||(R&&(em[0]=R.toString()),R=em);for(let x=0;x<R.length;x++){let Q=Qg(f,R[x],g||h.handleEvent,!1,h.h||h);if(!Q)break;h.g[Q.key]=Q}h=a.J?Jg(a.J):{},a.u?(a.v||(a.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,h)):(a.v="GET",a.g.ea(a.B,a.v,null,h)),Yi(),rI(a.i,a.v,a.B,a.l,a.S,a.u)}ir.prototype.ba=function(a){a=a.target;let h=this.O;h&&cr(a)==3?h.j():this.Y(a)},ir.prototype.Y=function(a){try{if(a==this.g)e:{let fe=cr(this.g),$e=this.g.ya(),Pe=this.g.ca();if(!(fe<3)&&(fe!=3||this.g&&(this.h.h||this.g.la()||Nm(this.g)))){this.K||fe!=4||$e==7||($e==8||Pe<=0?Yi(3):Yi(2)),nh(this);var h=this.g.ca();this.X=h;var f=cI(this);if(this.o=h==200,sI(this.i,this.v,this.B,this.l,this.S,fe,h),this.o){if(this.U&&!this.L){t:{if(this.g){var g,R=this.g;if((g=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(g)){var x=g;break t}}x=null}if(a=x)Ms(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,rh(this,a);else{this.o=!1,this.m=3,Et(12),qr(this),to(this);break e}}if(this.R){a=!0;let et;for(;!this.K&&this.C<f.length;)if(et=uI(this,f),et==eh){fe==4&&(this.m=4,Et(14),a=!1),Ms(this.i,this.l,null,"[Incomplete Response]");break}else if(et==hm){this.m=4,Et(15),Ms(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else Ms(this.i,this.l,et,null),rh(this,et);if(fm(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),fe!=4||f.length!=0||this.h.h||(this.m=1,Et(16),a=!1),this.o=this.o&&a,!a)Ms(this.i,this.l,f,"[Invalid Chunked Response]"),qr(this),to(this);else if(f.length>0&&!this.W){this.W=!0;var Q=this.j;Q.g==this&&Q.aa&&!Q.P&&(Q.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),lh(Q),Q.P=!0,Et(11))}}else Ms(this.i,this.l,f,null),rh(this,f);fe==4&&qr(this),this.o&&!this.K&&(fe==4?Mm(this.j,this):(this.o=!1,rc(this)))}else DI(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,Et(12)):(this.m=0,Et(13)),qr(this),to(this)}}}catch{}};function cI(a){if(!fm(a))return a.g.la();let h=Nm(a.g);if(h==="")return"";let f="",g=h.length,R=cr(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return qr(a),to(a),"";a.h.i=new o.TextDecoder}for(let x=0;x<g;x++)a.h.h=!0,f+=a.h.i.decode(h[x],{stream:!(R&&x==g-1)});return h.length=0,a.h.g+=f,a.C=0,a.h.g}function fm(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function uI(a,h){var f=a.C,g=h.indexOf(`
`,f);return g==-1?eh:(f=Number(h.substring(f,g)),isNaN(f)?hm:(g+=1,g+f>h.length?eh:(h=h.slice(g,g+f),a.C=g+f,h)))}ir.prototype.cancel=function(){this.K=!0,qr(this)};function rc(a){a.T=Date.now()+a.H,dm(a,a.H)}function dm(a,h){if(a.D!=null)throw Error("WatchDog timer not null");a.D=Xi(l(a.aa,a),h)}function nh(a){a.D&&(o.clearTimeout(a.D),a.D=null)}ir.prototype.aa=function(){this.D=null;let a=Date.now();a-this.T>=0?(iI(this.i,this.B),this.M!=2&&(Yi(),Et(17)),qr(this),this.m=2,to(this)):dm(this,this.T-a)};function to(a){a.j.I==0||a.K||Mm(a.j,a)}function qr(a){nh(a);var h=a.O;h&&typeof h.dispose=="function"&&h.dispose(),a.O=null,tm(a.V),a.g&&(h=a.g,a.g=null,h.abort(),h.dispose())}function rh(a,h){try{var f=a.j;if(f.I!=0&&(f.g==a||sh(f.h,a))){if(!a.L&&sh(f.h,a)&&f.I==3){try{var g=f.Ba.g.parse(h)}catch{g=null}if(Array.isArray(g)&&g.length==3){var R=g;if(R[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)lc(f),cc(f);else break e;uh(f),Et(18)}}else f.xa=R[1],0<f.xa-f.K&&R[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Xi(l(f.Va,f),6e3));mm(f.h)<=1&&f.ta&&(f.ta=void 0)}else Kr(f,11)}else if((a.L||f.g==a)&&lc(f),!y(h))for(R=f.Ba.g.parse(h),h=0;h<R.length;h++){let Pe=R[h],et=Pe[0];if(!(et<=f.K))if(f.K=et,Pe=Pe[1],f.I==2)if(Pe[0]=="c"){f.M=Pe[1],f.ba=Pe[2];let fn=Pe[3];fn!=null&&(f.ka=fn,f.j.info("VER="+f.ka));let Jr=Pe[4];Jr!=null&&(f.za=Jr,f.j.info("SVER="+f.za));let ur=Pe[5];ur!=null&&typeof ur=="number"&&ur>0&&(g=1.5*ur,f.O=g,f.j.info("backChannelRequestTimeoutMs_="+g)),g=f;let lr=a.g;if(lr){let Bc=lr.g?lr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Bc){var x=g.h;x.g||Bc.indexOf("spdy")==-1&&Bc.indexOf("quic")==-1&&Bc.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(ih(x,x.h),x.h=null))}if(g.G){let hh=lr.g?lr.g.getResponseHeader("X-HTTP-Session-Id"):null;hh&&(g.wa=hh,Fe(g.J,g.G,hh))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),g=f;var Q=a;if(g.na=Hm(g,g.L?g.ba:null,g.W),Q.L){Cm(g.h,Q);var fe=Q,$e=g.O;$e&&(fe.H=$e),fe.D&&(nh(fe),rc(fe)),g.g=Q}else km(g);f.i.length>0&&uc(f)}else Pe[0]!="stop"&&Pe[0]!="close"||Kr(f,7);else f.I==3&&(Pe[0]=="stop"||Pe[0]=="close"?Pe[0]=="stop"?Kr(f,7):ch(f):Pe[0]!="noop"&&f.l&&f.l.qa(Pe),f.A=0)}}Yi(4)}catch{}}var lI=class{constructor(a,h){this.g=a,this.map=h}};function pm(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function gm(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function mm(a){return a.h?1:a.g?a.g.size:0}function sh(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function ih(a,h){a.g?a.g.add(h):a.h=h}function Cm(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}pm.prototype.cancel=function(){if(this.i=Em(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Em(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let h=a.i;for(let f of a.g.values())h=h.concat(f.G);return h}return w(a.i)}var _m=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function hI(a,h){if(a){a=a.split("&");for(let f=0;f<a.length;f++){let g=a[f].indexOf("="),R,x=null;g>=0?(R=a[f].substring(0,g),x=a[f].substring(g+1)):R=a[f],h(R,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function or(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;a instanceof or?(this.l=a.l,no(this,a.j),this.o=a.o,this.g=a.g,ro(this,a.u),this.h=a.h,oh(this,bm(a.i)),this.m=a.m):a&&(h=String(a).match(_m))?(this.l=!1,no(this,h[1]||"",!0),this.o=so(h[2]||""),this.g=so(h[3]||"",!0),ro(this,h[4]),this.h=so(h[5]||"",!0),oh(this,h[6]||"",!0),this.m=so(h[7]||"")):(this.l=!1,this.i=new oo(null,this.l))}or.prototype.toString=function(){let a=[];var h=this.j;h&&a.push(io(h,ym,!0),":");var f=this.g;return(f||h=="file")&&(a.push("//"),(h=this.o)&&a.push(io(h,ym,!0),"@"),a.push(eo(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(io(f,f.charAt(0)=="/"?dI:fI,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",io(f,gI)),a.join("")},or.prototype.resolve=function(a){let h=Bn(this),f=!!a.j;f?no(h,a.j):f=!!a.o,f?h.o=a.o:f=!!a.g,f?h.g=a.g:f=a.u!=null;var g=a.h;if(f)ro(h,a.u);else if(f=!!a.h){if(g.charAt(0)!="/")if(this.g&&!this.h)g="/"+g;else{var R=h.h.lastIndexOf("/");R!=-1&&(g=h.h.slice(0,R+1)+g)}if(R=g,R==".."||R==".")g="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){g=R.lastIndexOf("/",0)==0,R=R.split("/");let x=[];for(let Q=0;Q<R.length;){let fe=R[Q++];fe=="."?g&&Q==R.length&&x.push(""):fe==".."?((x.length>1||x.length==1&&x[0]!="")&&x.pop(),g&&Q==R.length&&x.push("")):(x.push(fe),g=!0)}g=x.join("/")}else g=R}return f?h.h=g:f=a.i.toString()!=="",f?oh(h,bm(a.i)):f=!!a.m,f&&(h.m=a.m),h};function Bn(a){return new or(a)}function no(a,h,f){a.j=f?so(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function ro(a,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);a.u=h}else a.u=null}function oh(a,h,f){h instanceof oo?(a.i=h,mI(a.i,a.l)):(f||(h=io(h,pI)),a.i=new oo(h,a.l))}function Fe(a,h,f){a.i.set(h,f)}function sc(a){return Fe(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function so(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function io(a,h,f){return typeof a=="string"?(a=encodeURI(a).replace(h,BI),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function BI(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var ym=/[#\/\?@]/g,fI=/[#\?:]/g,dI=/[#\?]/g,pI=/[#\?@]/g,gI=/#/g;function oo(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function jr(a){a.g||(a.g=new Map,a.h=0,a.i&&hI(a.i,function(h,f){a.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}n=oo.prototype,n.add=function(a,h){jr(this),this.i=null,a=Us(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(h),this.h+=1,this};function wm(a,h){jr(a),h=Us(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function Dm(a,h){return jr(a),h=Us(a,h),a.g.has(h)}n.forEach=function(a,h){jr(this),this.g.forEach(function(f,g){f.forEach(function(R){a.call(h,R,g,this)},this)},this)};function Im(a,h){jr(a);let f=[];if(typeof h=="string")Dm(a,h)&&(f=f.concat(a.g.get(Us(a,h))));else for(a=Array.from(a.g.values()),h=0;h<a.length;h++)f=f.concat(a[h]);return f}n.set=function(a,h){return jr(this),this.i=null,a=Us(this,a),Dm(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=Im(this,a),a.length>0?String(a[0]):h):h};function Tm(a,h,f){wm(a,h),f.length>0&&(a.i=null,a.g.set(Us(a,h),w(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],h=Array.from(this.g.keys());for(let g=0;g<h.length;g++){var f=h[g];let R=eo(f);f=Im(this,f);for(let x=0;x<f.length;x++){let Q=R;f[x]!==""&&(Q+="="+eo(f[x])),a.push(Q)}}return this.i=a.join("&")};function bm(a){let h=new oo;return h.i=a.i,a.g&&(h.g=new Map(a.g),h.h=a.h),h}function Us(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function mI(a,h){h&&!a.j&&(jr(a),a.i=null,a.g.forEach(function(f,g){let R=g.toLowerCase();g!=R&&(wm(this,g),Tm(this,R,f))},a)),a.j=h}function CI(a,h){let f=new Zi;if(o.Image){let g=new Image;g.onload=B(ar,f,"TestLoadImage: loaded",!0,h,g),g.onerror=B(ar,f,"TestLoadImage: error",!1,h,g),g.onabort=B(ar,f,"TestLoadImage: abort",!1,h,g),g.ontimeout=B(ar,f,"TestLoadImage: timeout",!1,h,g),o.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else h(!1)}function EI(a,h){let f=new Zi,g=new AbortController,R=setTimeout(()=>{g.abort(),ar(f,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:g.signal}).then(x=>{clearTimeout(R),x.ok?ar(f,"TestPingServer: ok",!0,h):ar(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(R),ar(f,"TestPingServer: error",!1,h)})}function ar(a,h,f,g,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),g(f)}catch{}}function _I(){this.g=new nI}function ic(a){this.i=a.Sb||null,this.h=a.ab||!1}d(ic,nm),ic.prototype.g=function(){return new oc(this.i,this.h)};function oc(a,h){ht.call(this),this.H=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(oc,ht),n=oc.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=h,this.readyState=1,co(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(h.body=a),(this.H||o).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ao(this)),this.readyState=0},n.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,co(this)),this.g&&(this.readyState=3,co(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Am(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function Am(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}n.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?ao(this):co(this),this.readyState==3&&Am(this)}},n.Oa=function(a){this.g&&(this.response=this.responseText=a,ao(this))},n.Na=function(a){this.g&&(this.response=a,ao(this))},n.ga=function(){this.g&&ao(this)};function ao(a){a.readyState=4,a.l=null,a.j=null,a.B=null,co(a)}n.setRequestHeader=function(a,h){this.A.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=h.next();return a.join(`\r
`)};function co(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(oc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function vm(a){let h="";return Xa(a,function(f,g){h+=g,h+=":",h+=f,h+=`\r
`}),h}function ah(a,h,f){e:{for(g in f){var g=!1;break e}g=!0}g||(f=vm(f),typeof a=="string"?f!=null&&eo(f):Fe(a,h,f))}function Me(a){ht.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Me,ht);var yI=/^https?$/i,wI=["POST","PUT"];n=Me.prototype,n.Fa=function(a){this.H=a},n.ea=function(a,h,f,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():um.g(),this.g.onreadystatechange=m(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(x){Sm(this,x);return}if(a=f||"",f=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var R in g)f.set(R,g[R]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let x of g.keys())f.set(x,g.get(x));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(f.keys()).find(x=>x.toLowerCase()=="content-type"),R=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(wI,h,void 0)>=0)||g||R||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,Q]of f)this.g.setRequestHeader(x,Q);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(x){Sm(this,x)}};function Sm(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.o=5,Rm(a),ac(a)}function Rm(a){a.A||(a.A=!0,Ct(a,"complete"),Ct(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,Ct(this,"complete"),Ct(this,"abort"),ac(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ac(this,!0)),Me.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Pm(this):this.Xa())},n.Xa=function(){Pm(this)};function Pm(a){if(a.h&&typeof i<"u"){if(a.v&&cr(a)==4)setTimeout(a.Ca.bind(a),0);else if(Ct(a,"readystatechange"),cr(a)==4){a.h=!1;try{let x=a.ca();e:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var g;if(g=x===0){let Q=String(a.D).match(_m)[1]||null;!Q&&o.self&&o.self.location&&(Q=o.self.location.protocol.slice(0,-1)),g=!yI.test(Q?Q.toLowerCase():"")}f=g}if(f)Ct(a,"complete"),Ct(a,"success");else{a.o=6;try{var R=cr(a)>2?a.g.statusText:""}catch{R=""}a.l=R+" ["+a.ca()+"]",Rm(a)}}finally{ac(a)}}}}function ac(a,h){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);let f=a.g;a.g=null,h||Ct(a,"ready");try{f.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function cr(a){return a.g?a.g.readyState:0}n.ca=function(){try{return cr(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),tI(h)}};function Nm(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function DI(a){let h={};a=(a.g&&cr(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(y(a[g]))continue;var f=aI(a[g]);let R=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let x=h[R]||[];h[R]=x,x.push(f)}QD(h,function(g){return g.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function uo(a,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||h}function Om(a){this.za=0,this.i=[],this.j=new Zi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=uo("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=uo("baseRetryDelayMs",5e3,a),this.Za=uo("retryDelaySeedMs",1e4,a),this.Ta=uo("forwardChannelMaxRetries",2,a),this.va=uo("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new pm(a&&a.concurrentRequestLimit),this.Ba=new _I,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=Om.prototype,n.ka=8,n.I=1,n.connect=function(a,h,f,g){Et(0),this.W=a,this.H=h||{},f&&g!==void 0&&(this.H.OSID=f,this.H.OAID=g),this.F=this.X,this.J=Hm(this,null,this.W),uc(this)};function ch(a){if(xm(a),a.I==3){var h=a.V++,f=Bn(a.J);if(Fe(f,"SID",a.M),Fe(f,"RID",h),Fe(f,"TYPE","terminate"),lo(a,f),h=new ir(a,a.j,h),h.M=2,h.A=sc(Bn(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=h.A,f=!0),f||(h.g=qm(h.j,null),h.g.ea(h.A)),h.F=Date.now(),rc(h)}Gm(a)}function cc(a){a.g&&(lh(a),a.g.cancel(),a.g=null)}function xm(a){cc(a),a.v&&(o.clearTimeout(a.v),a.v=null),lc(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function uc(a){if(!gm(a.h)&&!a.m){a.m=!0;var h=a.Ea;Ee||_(),le||(Ee(),le=!0),T.add(h,a),a.D=0}}function II(a,h){return mm(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=h.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=Xi(l(a.Ea,a,h),Um(a,a.D)),a.D++,!0)}n.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;let R=new ir(this,this.j,a),x=this.o;if(this.U&&(x?(x=Jg(x),Wg(x,this.U)):x=this.U),this.u!==null||this.R||(R.J=x,x=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var g=this.i[f];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(h+=g,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=Lm(this,R,h),f=Bn(this.J),Fe(f,"RID",a),Fe(f,"CVER",22),this.G&&Fe(f,"X-HTTP-Session-Id",this.G),lo(this,f),x&&(this.R?h="headers="+eo(vm(x))+"&"+h:this.u&&ah(f,this.u,x)),ih(this.h,R),this.Ra&&Fe(f,"TYPE","init"),this.S?(Fe(f,"$req",h),Fe(f,"SID","null"),R.U=!0,th(R,f,null)):th(R,f,h),this.I=2}}else this.I==3&&(a?Fm(this,a):this.i.length==0||gm(this.h)||Fm(this))};function Fm(a,h){var f;h?f=h.l:f=a.V++;let g=Bn(a.J);Fe(g,"SID",a.M),Fe(g,"RID",f),Fe(g,"AID",a.K),lo(a,g),a.u&&a.o&&ah(g,a.u,a.o),f=new ir(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),h&&(a.i=h.G.concat(a.i)),h=Lm(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),ih(a.h,f),th(f,g,h)}function lo(a,h){a.H&&Xa(a.H,function(f,g){Fe(h,g,f)}),a.l&&Xa({},function(f,g){Fe(h,g,f)})}function Lm(a,h,f){f=Math.min(a.i.length,f);let g=a.l?l(a.l.Ka,a.l,a):null;e:{var R=a.i;let fe=-1;for(;;){let $e=["count="+f];fe==-1?f>0?(fe=R[0].g,$e.push("ofs="+fe)):fe=0:$e.push("ofs="+fe);let Pe=!0;for(let et=0;et<f;et++){var x=R[et].g;let fn=R[et].map;if(x-=fe,x<0)fe=Math.max(0,R[et].g-100),Pe=!1;else try{x="req"+x+"_"||"";try{var Q=fn instanceof Map?fn:Object.entries(fn);for(let[Jr,ur]of Q){let lr=ur;c(ur)&&(lr=$l(ur)),$e.push(x+Jr+"="+encodeURIComponent(lr))}}catch(Jr){throw $e.push(x+"type="+encodeURIComponent("_badmap")),Jr}}catch{g&&g(fn)}}if(Pe){Q=$e.join("&");break e}}Q=void 0}return a=a.i.splice(0,f),h.G=a,Q}function km(a){if(!a.g&&!a.v){a.Y=1;var h=a.Da;Ee||_(),le||(Ee(),le=!0),T.add(h,a),a.A=0}}function uh(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=Xi(l(a.Da,a),Um(a,a.A)),a.A++,!0)}n.Da=function(){if(this.v=null,Vm(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=Xi(l(this.Wa,this),a)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Et(10),cc(this),Vm(this))};function lh(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function Vm(a){a.g=new ir(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var h=Bn(a.na);Fe(h,"RID","rpc"),Fe(h,"SID",a.M),Fe(h,"AID",a.K),Fe(h,"CI",a.F?"0":"1"),!a.F&&a.ia&&Fe(h,"TO",a.ia),Fe(h,"TYPE","xmlhttp"),lo(a,h),a.u&&a.o&&ah(h,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=sc(Bn(h)),f.u=null,f.R=!0,Bm(f,a)}n.Va=function(){this.C!=null&&(this.C=null,cc(this),uh(this),Et(19))};function lc(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function Mm(a,h){var f=null;if(a.g==h){lc(a),lh(a),a.g=null;var g=2}else if(sh(a.h,h))f=h.G,Cm(a.h,h),g=1;else return;if(a.I!=0){if(h.o)if(g==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var R=a.D;g=tc(),Ct(g,new am(g,f)),uc(a)}else km(a);else if(R=h.m,R==3||R==0&&h.X>0||!(g==1&&II(a,h)||g==2&&uh(a)))switch(f&&f.length>0&&(h=a.h,h.i=h.i.concat(f)),R){case 1:Kr(a,5);break;case 4:Kr(a,10);break;case 3:Kr(a,6);break;default:Kr(a,2)}}}function Um(a,h){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*h}function Kr(a,h){if(a.j.info("Error code "+h),h==2){var f=l(a.bb,a),g=a.Ua;let R=!g;g=new or(g||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||no(g,"https"),sc(g),R?CI(g.toString(),f):EI(g.toString(),f)}else Et(2);a.I=0,a.l&&a.l.pa(h),Gm(a),xm(a)}n.bb=function(a){a?(this.j.info("Successfully pinged google.com"),Et(2)):(this.j.info("Failed to ping google.com"),Et(1))};function Gm(a){if(a.I=0,a.ja=[],a.l){let h=Em(a.h);(h.length!=0||a.i.length!=0)&&(p(a.ja,h),p(a.ja,a.i),a.h.i.length=0,w(a.i),a.i.length=0),a.l.oa()}}function Hm(a,h,f){var g=f instanceof or?Bn(f):new or(f);if(g.g!="")h&&(g.g=h+"."+g.g),ro(g,g.u);else{var R=o.location;g=R.protocol,h=h?h+"."+R.hostname:R.hostname,R=+R.port;let x=new or(null);g&&no(x,g),h&&(x.g=h),R&&ro(x,R),f&&(x.h=f),g=x}return f=a.G,h=a.wa,f&&h&&Fe(g,f,h),Fe(g,"VER",a.ka),lo(a,g),g}function qm(a,h,f){if(h&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Aa&&!a.ma?new Me(new ic({ab:f})):new Me(a.ma),h.Fa(a.L),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function jm(){}n=jm.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function hc(){}hc.prototype.g=function(a,h){return new xt(a,h)};function xt(a,h){ht.call(this),this.g=new Om(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(a?a["X-WebChannel-Client-Profile"]=h.sa:a={"X-WebChannel-Client-Profile":h.sa}),this.g.U=a,(a=h&&h.Qb)&&!y(a)&&(this.g.u=a),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!y(h)&&(this.g.G=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Gs(this)}d(xt,ht),xt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},xt.prototype.close=function(){ch(this.g)},xt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=$l(a),a=f);h.i.push(new lI(h.Ya++,a)),h.I==3&&uc(h)},xt.prototype.N=function(){this.g.l=null,delete this.j,ch(this.g),delete this.g,xt.Z.N.call(this)};function Km(a){Yl.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(let f in h){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}d(Km,Yl);function Jm(){Xl.call(this),this.status=1}d(Jm,Xl);function Gs(a){this.g=a}d(Gs,jm),Gs.prototype.ra=function(){Ct(this.g,"a")},Gs.prototype.qa=function(a){Ct(this.g,new Km(a))},Gs.prototype.pa=function(a){Ct(this.g,new Jm)},Gs.prototype.oa=function(){Ct(this.g,"b")},hc.prototype.createWebChannel=hc.prototype.g,xt.prototype.send=xt.prototype.o,xt.prototype.open=xt.prototype.m,xt.prototype.close=xt.prototype.close,AB=Vn.createWebChannelTransport=function(){return new hc},bB=Vn.getStatEventTarget=function(){return tc()},TB=Vn.Event=Hr,$c=Vn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},nc.NO_ERROR=0,nc.TIMEOUT=8,nc.HTTP_ERROR=6,Vo=Vn.ErrorCode=nc,cm.COMPLETE="complete",IB=Vn.EventType=cm,rm.EventType=$i,$i.OPEN="a",$i.CLOSE="b",$i.ERROR="c",$i.MESSAGE="d",ht.prototype.listen=ht.prototype.J,Zs=Vn.WebChannel=rm,fb=Vn.FetchXmlHttpFactory=ic,Me.prototype.listenOnce=Me.prototype.K,Me.prototype.getLastError=Me.prototype.Ha,Me.prototype.getLastErrorCode=Me.prototype.ya,Me.prototype.getStatus=Me.prototype.ca,Me.prototype.getResponseJson=Me.prototype.La,Me.prototype.getResponseText=Me.prototype.la,Me.prototype.send=Me.prototype.ea,Me.prototype.setWithCredentials=Me.prototype.Fa,DB=Vn.XhrIo=Me}).apply(typeof Qc<"u"?Qc:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var Se,k=(Se=class{},M(Se,"FOLD_CASE",1),M(Se,"LITERAL",2),M(Se,"CLASS_NL",4),M(Se,"DOT_NL",8),M(Se,"ONE_LINE",16),M(Se,"NON_GREEDY",32),M(Se,"PERL_X",64),M(Se,"UNICODE_GROUPS",128),M(Se,"WAS_DOLLAR",256),M(Se,"LOOKBEHIND",512),M(Se,"MATCH_NL",Se.CLASS_NL|Se.DOT_NL),M(Se,"PERL",Se.CLASS_NL|Se.ONE_LINE|Se.PERL_X|Se.UNICODE_GROUPS),M(Se,"POSIX",0),M(Se,"UNANCHORED",0),M(Se,"ANCHOR_START",1),M(Se,"ANCHOR_BOTH",2),M(Se,"ANCHOR_POS",3),Se),ot={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Go=128,xB=new Int32Array(Go),FB=new Int32Array(Go),Yc=65535;for(let n=0;n<Go;n++)n>=97&&n<=122?xB[n]=n-32:xB[n]=n,n>=65&&n<=90?FB[n]=n+32:FB[n]=n;var OB,V=(OB=class{static toUpperCase(n){if(n<Go)return xB[n];let e=String.fromCodePoint(n).toUpperCase(),t=e.codePointAt(0)>Yc?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=r.codePointAt(0)>Yc?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}static toLowerCase(n){if(n<Go)return FB[n];let e=String.fromCodePoint(n).toLowerCase(),t=e.codePointAt(0)>Yc?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=r.codePointAt(0)>Yc?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}},M(OB,"CODES",Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125})),OB),C=class{constructor(n,e=!1){this.data=n,this.isStride1=e,this.SIZE=e?2:3}getLo(n){return this.data[n*this.SIZE]}getHi(n){return this.data[n*this.SIZE+1]}getStride(n){return this.isStride1?1:this.data[n*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},db="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",YE=new Uint8Array(256);for(let n=0;n<64;n++)YE[db.charCodeAt(n)]=n;var XE=n=>{let e=[],t=0,r=0;for(let s=0;s<n.length;s++){let i=YE[n.charCodeAt(s)];t|=(i&31)<<r,(i&32)===0?(e.push(t),t=0,r=0):r+=5}return e},E=(n,e)=>{let t=XE(n),r=e?t.length/2:t.length/3,s=new Uint32Array(r*3),i=0,o=0;for(let c=0;c<r;c++)i+=t[o++],s[c*3]=i,i+=t[o++],s[c*3+1]=i,s[c*3+2]=e?1:t[o++];return s},pb=n=>{let e=XE(n),t=new Map,r=0;for(let s=0;s<e.length;s+=2){r+=e[s];let i=e[s+1],o=i>>>1^-(i&1);t.set(r,r+o)}return t},Xc=class{constructor(n){this.initializer=n,this.cache=new Map}has(n){return Object.hasOwn(this.initializer,n)}get(n){if(this.cache.has(n))return this.cache.get(n);let e=this.has(n)?this.initializer[n]():null;return this.cache.set(n,e),e}},mr,yt=(mr=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=pb("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new C(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}},M(mr,"_CASE_ORBIT",null),M(mr,"_Print",null),M(mr,"CATEGORIES",new Xc({C:()=>new C(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new C(E("AfgDgB",!0)),Cf:()=>new C(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new C(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new C(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new C(E("gg2B--B",!0)),L:()=>new C(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new C(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new C(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new C(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new C(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new C(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new C(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new C(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new C(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new C(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new C(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new C(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new C(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new C(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new C(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new C(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new C(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new C(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new C(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new C(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new C(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new C(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new C(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new C(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new C(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new C(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new C(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new C(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new C(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new C(E("ohIA",!0)),Zp:()=>new C(E("phIA",!0)),Zs:()=>new C(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new C(E("wBJIFbF",!0)),Alphabetic:()=>new C(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new C(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new C(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new C(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new C(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new C(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new C(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new C(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new C(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new C(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new C(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new C(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new C(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new C(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new C(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),M(mr,"SCRIPTS",new Xc({Adlam:()=>new C(E("go6DrCFJFB",!0)),Ahom:()=>new C(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new C(E("ggxCmS",!0)),Arabic:()=>new C(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new C(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new C(E("g4iC1BEG",!0)),Balinese:()=>new C(E("g4GsCCxB",!0)),Bamum:()=>new C(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new C(E("w26CdDF",!0)),Batak:()=>new C(E("g+GzBJD",!0)),Bengali:()=>new C(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new C(E("g17CYDY",!0)),Bhaiksuki:()=>new C(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new C(E("qXB6wLqBxDf",!0)),Brahmi:()=>new C(E("ggkCtCFjBKA",!0)),Braille:()=>new C(E("ggK-H",!0)),Buginese:()=>new C(E("gwGbDB",!0)),Buhid:()=>new C(E("g6FT",!0)),Canadian_Aboriginal:()=>new C(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new C(E("g1gCwB",!0)),Caucasian_Albanian:()=>new C(E("wphCzBMA",!0)),Chakma:()=>new C(E("gokC0BCR",!0)),Cham:()=>new C(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new C(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new C(E("w9jCb",!0)),Common:()=>new C(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new C(E("ifNxkKzDGG",!0)),Cuneiform:()=>new C(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new C(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new C(E("w8rCiD",!0)),Cyrillic:()=>new C(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new C(E("gghCvC",!0)),Devanagari:()=>new C(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new C(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new C(E("ggmC7B",!0)),Duployan:()=>new C(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new C(E("ggsC1iBL68D",!0)),Elbasan:()=>new C(E("gohCnB",!0)),Elymaic:()=>new C(E("g-jCW",!0)),Ethiopic:()=>new C(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new C(E("gqjClBEcJB",!0)),Georgian:()=>new C(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new C(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new C(E("w5gCa",!0)),Grantha:()=>new C(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new C(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new C(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new C(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new C(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new C(E("go4C5B",!0)),Han:()=>new C(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new C(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new C(E("gojCnBJJ",!0)),Hanunoo:()=>new C(E("g5FU",!0)),Hatran:()=>new C(E("gniCSCBGE",!0)),Hebrew:()=>new C(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new C(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new C(E("giiCVCI",!0)),Inherited:()=>new C(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new C(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new C(E("g6iCVDH",!0)),Javanese:()=>new C(E("gsqBtCDJFB",!0)),Kaithi:()=>new C(E("gkkCiCLA",!0)),Kannada:()=>new C(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new C(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new C(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new C(E("goqBtBCA",!0)),Kharoshthi:()=>new C(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new C(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new C(E("g8F9CDJHJnPf",!0)),Khojki:()=>new C(E("gwkCRCuB",!0)),Khudawadi:()=>new C(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new C(E("gq7C5B",!0)),Lao:()=>new C(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new C(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new C(E("ggH3BEOEC",!0)),Limbu:()=>new C(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new C(E("gwhC2JKVLH",!0)),Linear_B:()=>new C(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new C(E("wmpBvBx1eA",!0)),Lycian:()=>new C(E("g0gCc",!0)),Lydian:()=>new C(E("gpiCZGA",!0)),Mahajani:()=>new C(E("wqkCmB",!0)),Makasar:()=>new C(E("g3nCY",!0)),Malayalam:()=>new C(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new C(E("giCbDA",!0)),Manichaean:()=>new C(E("g2iCmBFL",!0)),Marchen:()=>new C(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new C(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new C(E("gy7C6C",!0)),Meetei_Mayek:()=>new C(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new C(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new C(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new C(E("gsiCf",!0)),Miao:()=>new C(E("g47CqCF4BIQ",!0)),Modi:()=>new C(E("gwlCkCMJ",!0)),Mongolian:()=>new C(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new C(E("gy6CeCJFB",!0)),Multani:()=>new C(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new C(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new C(E("gkiCeJI",!0)),Nag_Mundari:()=>new C(E("wm5DpB",!0)),Nandinagari:()=>new C(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new C(E("gsGrBFZHKEB",!0)),Newa:()=>new C(E("gglC7CCE",!0)),Nko:()=>new C(E("g+B6BDC",!0)),Nushu:()=>new C(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new C(E("go4DsBENDJFB",!0)),Ogham:()=>new C(E("g0Fc",!0)),Ol_Chiki:()=>new C(E("wiHvB",!0)),Ol_Onal:()=>new C(E("wu5DqBFA",!0)),Old_Hungarian:()=>new C(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new C(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new C(E("g0iCf",!0)),Old_Permic:()=>new C(E("w6gCqB",!0)),Old_Persian:()=>new C(E("g9gCjBFN",!0)),Old_Sogdian:()=>new C(E("g4jCnB",!0)),Old_South_Arabian:()=>new C(E("gziCf",!0)),Old_Turkic:()=>new C(E("ggjCoC",!0)),Old_Uyghur:()=>new C(E("w7jCZ",!0)),Oriya:()=>new C(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new C(E("wlhCjBFjB",!0)),Osmanya:()=>new C(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new C(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new C(E("gjiCf",!0)),Pau_Cin_Hau:()=>new C(E("g2mC4B",!0)),Phags_Pa:()=>new C(E("giqB3B",!0)),Phoenician:()=>new C(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new C(E("g8iCRIDNG",!0)),Rejang:()=>new C(E("wpqBjBMA",!0)),Runic:()=>new C(E("g1FqCEK",!0)),Samaritan:()=>new C(E("ggCtBDO",!0)),Saurashtra:()=>new C(E("gkqBlCJL",!0)),Sharada:()=>new C(E("gskC-ChsCH",!0)),Shavian:()=>new C(E("wihCvB",!0)),Siddham:()=>new C(E("gslC1BDlB",!0)),Sidetic:()=>new C(E("gqiCZ",!0)),SignWriting:()=>new C(E("gg2DrUQECO",!0)),Sinhala:()=>new C(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new C(E("w5jCpB",!0)),Sora_Sompeng:()=>new C(E("wmkCYIJ",!0)),Soyombo:()=>new C(E("wymCyC",!0)),Sundanese:()=>new C(E("g8G-BhIH",!0)),Sunuwar:()=>new C(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new C(E("ggqBsB",!0)),Syriac:()=>new C(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new C(E("g4FVKA",!0)),Tagbanwa:()=>new C(E("g7FMCCCB",!0)),Tai_Le:()=>new C(E("wqGdDE",!0)),Tai_Tham:()=>new C(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new C(E("g0qBiCZE",!0)),Tai_Yo:()=>new C(E("g25DeCVJB",!0)),Takri:()=>new C(E("g0lC5BHJ",!0)),Tamil:()=>new C(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new C(E("wz6CuCCJ",!0)),Tangut:()=>new C(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new C(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new C(E("g8BxB",!0)),Thai:()=>new C(E("hwD5BGb",!0)),Tibetan:()=>new C(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new C(E("wpL3BIBPA",!0)),Tirhuta:()=>new C(E("gklCnCJJ",!0)),Todhri:()=>new C(E("guhCzB",!0)),Tolong_Siki:()=>new C(E("wtnCrBFJ",!0)),Toto:()=>new C(E("w04De",!0)),Tulu_Tigalari:()=>new C(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new C(E("g8gCdCA",!0)),Unknown:()=>new C(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new C(E("gopBrJ",!0)),Vithkuqi:()=>new C(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new C(E("g24D5BGA",!0)),Warang_Citi:()=>new C(E("glmCyCNA",!0)),Yezidi:()=>new C(E("g0jCpBCCDB",!0)),Yi:()=>new C(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new C(E("gwmCnC",!0))})),M(mr,"FOLD_CATEGORIES",new Xc({L:()=>new C(E("laA",!0)),LC:()=>new C(E("laA",!0)),Ll:()=>new C(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new C(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new C(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new C(E("5cgBgBlgHAB",!1)),Mn:()=>new C(E("5cgBgBlgHAB",!1)),Emoji:()=>new C(E("8mJA",!0)),Extended_Pictographic:()=>new C(E("8mJA",!0)),Lowercase:()=>new C(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new C(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new C(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),M(mr,"FOLD_SCRIPT",new Xc({Common:()=>new C(E("8cgBgB",!1)),Greek:()=>new C(E("1FwUwU",!1)),Inherited:()=>new C(E("5cgBgBlgHAB",!1))})),mr),vB=null,we,$=(we=class{static isUnsearchable(e){return e===we.RUNE_ERROR||e>=we.MIN_HIGH_SURROGATE&&e<=we.MAX_LOW_SURROGATE}static is32(e,t){let r=0,s=e.length;for(;r<s;){let i=r+Math.floor((s-r)/2),o=e.getLo(i),c=e.getHi(i);if(o<=t&&t<=c){let u=e.getStride(i);return(t-o)%u===0}t<o?s=i:r=i+1}return!1}static is(e,t){if(t<=we.MAX_LATIN1){for(let r=0;r<e.length;r++){if(t>e.getHi(r))continue;let s=e.getLo(r);if(t<s)return!1;let i=e.getStride(r);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&we.is32(e,t)}static isPrint(e){return e<=we.MAX_LATIN1?e>=32&&e<we.MAX_ASCII||e>=161&&e!==173:we.is(yt.Print,e)}static simpleFold(e){if(yt.CASE_ORBIT.has(e))return yt.CASE_ORBIT.get(e);if(e<=we.MAX_ASCII){let t=V.toLowerCase(e);return t!==e?t:V.toUpperCase(e)}return e}static foldOrbits(){if(vB===null){let e=Array.from(yt.CASE_ORBIT.keys());for(let i=0;i<=we.MAX_ASCII;i++)yt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>we.simpleFold(i)!==i).sort((i,o)=>i-o),r=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){r[i]=s.length;for(let o=we.simpleFold(t[i]);o!==t[i];o=we.simpleFold(o))s.push(o)}r[t.length]=s.length,vB={runes:Int32Array.from(t),start:r,partners:Int32Array.from(s)}}return vB}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=we.MAX_ASCII&&t<=we.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let r=we.simpleFold(e);r!==e;r=we.simpleFold(r))if(r===t)return!0;return!1}},M(we,"MAX_RUNE",1114111),M(we,"RUNE_ERROR",65533),M(we,"MAX_ASCII",127),M(we,"MAX_LATIN1",255),M(we,"MAX_BMP",65535),M(we,"MIN_FOLD",65),M(we,"MAX_FOLD",125251),M(we,"MIN_HIGH_SURROGATE",55296),M(we,"MAX_HIGH_SURROGATE",56319),M(we,"MIN_LOW_SURROGATE",56320),M(we,"MAX_LOW_SURROGATE",57343),M(we,"MIN_SUPPLEMENTARY_CODE_POINT",65536),we),Ho=class extends Error{constructor(n){super(n),this.name="RE2JSException"}},be=class extends Ho{constructor(n,e=null){let t=`error parsing regexp: ${n}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=n,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Uo=class extends Ho{constructor(n){super(n),this.name="RE2JSCompileException"}},vt=class extends Ho{constructor(n){super(n),this.name="RE2JSGroupException"}},ZE=class extends Ho{constructor(n){super(n),this.name="RE2JSFlagsException"}},su=class extends Ho{constructor(n){super(n),this.name="RE2JSInternalException"}},kB=256,e_=new Uint8Array(kB);for(let n=0;n<kB;n++)e_[n]=97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57||n===95?1:0;var SB=null,RB=null,ue,U=(ue=class{static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:ue.typeName(e)}static checkPattern(e){if(!ue.isString(e))throw new TypeError(`The pattern must be a string, not ${ue.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(ue.checkInput(e),!ue.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!ue.isString(e)&&!ue.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${ue.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;ue.checkLength(e.length);let t=new Uint8Array(e.length);for(let r=0;r<e.length;r++){let s=e[r];t[r]=typeof s=="number"?s:ue.toByte(s,r)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${ue.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static checkLength(e){if(e>ue.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${ue.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!ue.isString(e))throw new TypeError(`${t} must be a string, not ${ue.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!ue.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${ue.typeName(e)}`)}static checkFlags(e){let t=ot.MULTILINE|ot.DOTALL|ot.CASE_INSENSITIVE|ot.DISABLE_UNICODE_GROUPS|ot.LONGEST_MATCH|ot.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new ZE("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return V.CODES[0]<=e&&e<=V.CODES[9]||V.CODES.a<=e&&e<=V.CODES.z||V.CODES.A<=e&&e<=V.CODES.Z}static unhex(e){return V.CODES[0]<=e&&e<=V.CODES[9]?e-V.CODES[0]:V.CODES.a<=e&&e<=V.CODES.f?e-V.CODES.a+10:V.CODES.A<=e&&e<=V.CODES.F?e-V.CODES.A+10:-1}static escapeRune(e){let t="";if($.isPrint(e))ue.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case V.CODES['"']:t+='\\"';break;case V.CODES["\\"]:t+="\\\\";break;case V.CODES["	"]:t+="\\t";break;case V.CODES[`
`]:t+="\\n";break;case V.CODES["\r"]:t+="\\r";break;case V.CODES["\b"]:t+="\\b";break;case V.CODES["\f"]:t+="\\f";break;default:{let r=e.toString(16);e<256?(t+="\\x",r.length===1&&(t+="0"),t+=r):t+=`\\x{${r}}`;break}}return t}static stringToRunes(e){let t=String(e),r=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);r.push(i),s+=i>$.MAX_BMP?2:1}return new Int32Array(r)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<kB?e_[e]===1:!1}static emptyOpContext(e,t){let r=0;return e<0&&(r|=ue.EMPTY_BEGIN_TEXT|ue.EMPTY_BEGIN_LINE),e===10&&(r|=ue.EMPTY_BEGIN_LINE),t<0&&(r|=ue.EMPTY_END_TEXT|ue.EMPTY_END_LINE),t===10&&(r|=ue.EMPTY_END_LINE),ue.isWordRune(e)!==ue.isWordRune(t)?r|=ue.EMPTY_WORD_BOUNDARY:r|=ue.EMPTY_NO_WORD_BOUNDARY,r}static quoteMeta(e){return ue.checkString(e,"The text to quote"),ue.toText(e).split("").map(t=>ue.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>$.MAX_BMP?2:1}static toArray(e){let t=e.length,r=new Array(t);for(let s=0;s<t;s++)r[s]=e[s];return r}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return SB||(SB=new TextEncoder),SB.encode(e);{let t=[],r=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[r++]=i:i<2048?(t[r++]=i>>6|192,t[r++]=i&63|128):(i&64512)===$.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===$.MIN_LOW_SURROGATE?(i=$.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[r++]=i>>18|240,t[r++]=i>>12&63|128,t[r++]=i>>6&63|128,t[r++]=i&63|128):(t[r++]=i>>12|224,t[r++]=i>>6&63|128,t[r++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){RB||(RB=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return RB.decode(t)}else{let t=[],r=0,s=0;for(;r<e.length;){let i=e[r++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[r++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[r++],c=e[r++],u=e[r++],l=((i&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-$.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode($.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode($.MIN_LOW_SURROGATE+(l&1023))}else{let o=e[r++],c=e[r++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|c&63)}}return t.join("")}}},M(ue,"METACHARACTERS","\\.+*?()|[]{}^$"),M(ue,"EMPTY_BEGIN_LINE",1),M(ue,"EMPTY_END_LINE",2),M(ue,"EMPTY_BEGIN_TEXT",4),M(ue,"EMPTY_END_TEXT",8),M(ue,"EMPTY_WORD_BOUNDARY",16),M(ue,"EMPTY_NO_WORD_BOUNDARY",32),M(ue,"EMPTY_ALL",-1),M(ue,"MAX_INPUT_LENGTH",2147483647),ue),t_=(n=[],e=0)=>{let t=Object.create(null);for(let r=0;r<n.length;r++){let s=n[r],i=e+r;t[s]=i,t[i]=s}return Object.freeze(t)},Cr,as=(Cr=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Cr.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Cr.Encoding.UTF_16}},M(Cr,"Encoding",t_(["UTF_16","UTF_8"])),Cr),_E=class extends as{constructor(n=null){super(),this.given=n,this.bytes=U.toBytes(n),this.bytes!==null&&U.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return as.Encoding.UTF_8}asCharSequence(){return U.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},gb=class extends as{constructor(n=null){super(),this.charSequence=n}asGiven(){return this.charSequence}getEncoding(){return as.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return U.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},ss=class{static utf16(n){return U.checkStringInput(n),new gb(U.toText(n))}static utf8(n){return U.checkInput(n),U.isByteArray(n)?new _E(n):new _E(U.stringToUtf8ByteArray(U.toText(n)))}},wt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},an,mb=(an=class extends wt{constructor(e,t=0,r=e.length,s=r){super(),U.checkLength(r),this.bytes=e,this.start=t,this.end=r,this.contextEnd=s}indexOfString(e,t){let r=e.bytes;if(r.length===0)return t;let s=this.indexOf(this.bytes,r,this.start+t);return s!==-1&&s<=this.end-r.length?s-this.start:-1}indexOfAnyString(e,t){let r=e.automaton8(),s=r.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-r.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return wt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let r,s,i=128,o=191;if(t>=194&&t<=223)r=2,s=t&31;else if(t>=224&&t<=239)r=3,s=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)r=4,s=t&7,t===240?i=144:t===244&&(o=143);else return an.RUNE_ERROR_STEP;if(e+r>this.end)return an.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>o)return an.RUNE_ERROR_STEP;if(s=s<<6|c&63,r>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return an.RUNE_ERROR_STEP;if(s=s<<6|u&63,r>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return an.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|r}index(e,t){t+=this.start;let r=this.indexOf(this.bytes,e.prefixUTF8,t);return r<0?r:r-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let o=this.step(s-this.start);t=s+(o&7)===e?o>>3:$.RUNE_ERROR}}let r=-1;if(e<this.end)r=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;r=s<128?s:$.RUNE_ERROR}return U.emptyOpContext(t,r)}indexOf(e,t,r=0){let s=t.length;if(s===0)return r<=this.end?r:-1;let i=t[0],o=this.end-s,c=typeof e.indexOf=="function",u=r;for(;u<=o;){if(c){if(u=e.indexOf(i,u),u===-1||u>o)return-1}else{for(;u<=o&&e[u]!==i;)u++;if(u>o)return-1}let l=!0;for(let B=1;B<s;B++)if(e[u+B]!==t[B]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},M(an,"RUNE_ERROR_STEP",$.RUNE_ERROR<<3|1),an),Cb=class extends wt{constructor(n,e=0,t=n.length,r=t){super(),this.charSequence=n,this.start=e,this.end=t,this.contextEnd=r}indexOfString(n,e){let t=this.charSequence.indexOf(n.str,this.start+e);return t!==-1&&t<=this.end-n.str.length?t-this.start:-1}indexOfAnyString(n,e){let t=n.automaton16(),r=t.searchUTF16(this.charSequence,this.start+e,this.end);return r<0?-1:Math.max(e,r-t.maxLength-this.start)}step(n){if(n+=this.start,n>=this.end)return wt.EOF();let e=this.charSequence.charCodeAt(n);if(e<$.MIN_HIGH_SURROGATE||e>$.MAX_HIGH_SURROGATE||n+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(n+1);return t>=$.MIN_LOW_SURROGATE&&t<=$.MAX_LOW_SURROGATE?(e-$.MIN_HIGH_SURROGATE)*1024+(t-$.MIN_LOW_SURROGATE)+$.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(n,e){e+=this.start;let t=this.charSequence.indexOf(n.prefix,e);return t<0||t>this.end-n.prefix.length?-1:t-e}context(n){n+=this.start;let e=n>this.start&&n<=this.end?this.charSequence.charCodeAt(n-1):-1,t=n<this.contextEnd?this.charSequence.charCodeAt(n):-1;return U.emptyOpContext(e,t)}prefixLength(n){return n.prefix.length}},ve=class{static fromUTF8(n,e=0,t=n.length,r=t){return new mb(U.toBytes(n),e,t,r)}static fromUTF16(n,e=0,t=void 0,r=void 0){return U.checkStringInput(n),n=U.toText(n),t=t??n.length,new Cb(n,e,t,r??t)}},is,yE=(is=class{static quoteReplacement(e,t=!1){return U.checkString(e,"The text to quote"),e=U.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(r=>{let s=r.codePointAt(0);return s===V.CODES["\\"]||s===V.CODES.$?`\\${r}`:r}).join(""):e.indexOf("$")<0?e:e.split("").map(r=>r.codePointAt(0)===V.CODES.$?"$$":r).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let r=this.patternInput.re2();this.patternGroupCount=r.numberOfCapturingGroups(),this.groups=[],this.namedGroups=r.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=r.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof as?this.resetMatcherInput(t):U.isByteArray(t)?this.resetMatcherInput(ss.utf8(t)):this.resetMatcherInput(ss.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=k.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof as||(U.isByteArray(e)?e=ss.utf8(e):e=ss.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(U.isString(e)){e=U.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new vt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(U.isString(e)){e=U.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new vt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(U.isString(e)){e=U.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new vt(`group '${e}' not found`);e=s}let t=this.start(e),r=this.end(e);return t<0&&r<0?null:this.substring(t,r)}getNamedGroups(){if(!this.hasMatch)throw new vt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new vt(`Group index out of bounds: ${U.describe(e)}`);if(!this.hasMatch)throw new vt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new vt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,k.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,k.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new vt(`start index out of bounds: ${U.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?ve.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):ve.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,k.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let r=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return r[0]?(this.groups=r[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?U.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(U.checkString(e,"The replacement"),e=U.toText(e));let r="",s=this.start(),i=this.end();return this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i,r+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),r}appendReplacementInternalJava(e){let t="",r=0,s=e.length,i=0;for(;i<s;){let o=e.codePointAt(i);if(o===V.CODES["\\"]){if(r<i&&(t+=e.substring(r,i)),i++,i>=s)throw new vt("character to be escaped is missing");r=i,i++;continue}if(o===V.CODES.$){if(r<i&&(t+=e.substring(r,i)),i+1>=s)throw new vt("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(V.CODES[0]<=c&&c<=V.CODES[9]){let u=c-V.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<V.CODES[0]||d>V.CODES[9]||u*10+d-V.CODES[0]>this.patternGroupCount)break;u=u*10+d-V.CODES[0]}if(u>this.patternGroupCount)throw new vt(`n > number of groups: ${u}`);let B=this.group(u);B!==null&&(t+=B),i=l,r=i}else if(c===V.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==V.CODES["}"];)u++;if(u>=s)throw new vt("named capture group is missing trailing '}'");let l=e.substring(i+2,u),B=this.group(l);B!==null&&(t+=B),i=u+1,r=i}else throw new vt("Illegal group reference");continue}i++}return r<s&&(t+=e.substring(r,s)),t}appendReplacementInternalJs(e){let t=c=>c>=48&&c<=57,r=this.patternGroupCount,s="",i=0,o=!1;for(;i<e.length;){let c=e.indexOf("$",i);if(c<0)break;s+=e.substring(i,c),i=c;let u=e.charCodeAt(i+1);if(u===V.CODES.$)s+="$",i+=2;else if(u===V.CODES["&"])s+=this.group(0),i+=2;else if(u===V.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(u===V.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(u)){let l=1,B=u-48,d=e.charCodeAt(i+2);if(t(d)&&B*10+d-48<=r&&(l=2,B=B*10+d-48),B>=1&&B<=r){let m=this.group(B);m!==null&&(s+=m)}else s+=e.substring(i,i+1+l);i+=1+l}else if(u===V.CODES["<"]&&this.hasNamedGroups){let l=o?-1:e.indexOf(">",i+2);if(l<0)o=!0,s+="$<",i+=2;else{let B=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,B)){let d=this.group(B);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,r=!1){U.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",o=i?"":U.toText(e),c=null;if(i){if(this.groupCount()>=is.MAX_REPLACER_ARGS)throw new vt("Too many capture groups to safely invoke replacer function");c=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,c):this.appendReplacement(o,r),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let r="",s=this.start(),i=this.end();this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i;let o=this.matchArray();return o.push(s,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),r+=String(e(...o)),r}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let r=this.group(t);e.push(r===null?void 0:r)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},M(is,"MAX_REPLACER_ARGS",65535),is),_e,O=(_e=class{static isRuneOp(e){return _e.RUNE<=e&&e<=_e.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let r of e)t+=U.escapeRune(r);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&k.FOLD_CASE)!==0?$.equalsIgnoreCase(o,e):e===o}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&k.FOLD_CASE)!==0?$.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case _e.ALT:return`alt -> ${this.out}, ${this.arg}`;case _e.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case _e.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case _e.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case _e.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case _e.FAIL:return"fail";case _e.NOP:return`nop -> ${this.out}`;case _e.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case _e.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case _e.RUNE:return this.runes===null?"rune <null>":["rune ",_e.escapeRunes(this.runes),(this.arg&k.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case _e.RUNE1:return`rune1 ${_e.escapeRunes(this.runes)} -> ${this.out}`;case _e.RUNE_ANY:return`any -> ${this.out}`;case _e.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},M(_e,"ALT",1),M(_e,"ALT_MATCH",2),M(_e,"CAPTURE",3),M(_e,"EMPTY_WIDTH",4),M(_e,"FAIL",5),M(_e,"MATCH",6),M(_e,"NOP",7),M(_e,"RUNE",8),M(_e,"RUNE1",9),M(_e,"RUNE_ANY",10),M(_e,"RUNE_ANY_NOT_NL",11),M(_e,"LB_WRITE",12),M(_e,"LB_CHECK",13),_e),os,wE=(os=class{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}init(e){this.ncap=e;let t=Math.min(this.densePcs.length,os.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,r=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));r.set(this.denseCaps),this.denseCaps=r}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},M(os,"INITIAL_THREADS",32),os),Eb=class{constructor(n){this.pos=-1,this.pcs=new Int32Array(n.numInst()),this.size=0,this.lbTable=new Int32Array(n.numLb+1)}reset(){this.pos=-1,this.size=0}},Er,n_=(Er=class{static fromRE2(e){let t=new Er;return t.prog=e.prog,t.re2=e,t.q0=new wE(t.prog.numInst()),t.q1=new wE(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?U.emptyInts():U.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,r,s=null){let i=this.re2.cond;if(i===U.EMPTY_ALL||(r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let o=this.prog.numLb>0,c=t,u=t,l=!1;o&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let B=o&&s!==null,d=this.q0,m=this.q1,w=e.step(u),p=w>>3,S=w&7,P=-1,G=0;w!==wt.EOF()&&(w=e.step(u+S),P=w>>3,G=w&7);let W=e.context(u);for(o&&(l?this.restoreLookbehinds(s,d,W):this.spawnLookbehinds(d,u,W));;){if(d.mainThreads===0){if((i&U.EMPTY_BEGIN_TEXT)!==0&&u!==0||r!==k.UNANCHORED&&u>c||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&P!==this.re2.prefixRune&&e.canCheckPrefix()){let Ee=e.index(this.re2,u);if(Ee<0)break;u+=Ee,w=e.step(u),p=w>>3,S=w&7,w=e.step(u+S),P=w>>3,G=w&7,W=e.context(u)}}u>=c&&(B&&(this.saveLookbehinds(s,d,u),B=!1),!this.matched&&(u===c||r===k.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(d,this.prog.start,u,this.matchcap,0,W)));let K=u+S;if(W=e.context(K),this.step(d,m,u,K,p,W,r,u===e.endPos()),S===0||this.ncap===0&&this.matched)break;u+=S,p=P,S=G,p!==-1&&(w=e.step(u+S),P=w>>3,G=w&7);let se=d;d=m,m=se}return d.clear(),m.clear(),this.matched}matchSet(e,t,r){let s=this.re2.cond;if(s===U.EMPTY_ALL)return[];if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,c=this.q0,u=this.q1,l=e.step(i),B=l>>3,d=l&7,m=-1,w=0;l!==wt.EOF()&&(l=e.step(i+d),m=l>>3,w=l&7);let p=i===0?U.emptyOpContext(-1,B):e.context(i),S=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,p);!(c.mainThreads===0&&((s&U.EMPTY_BEGIN_TEXT)!==0&&i!==0||(r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&i!==0));){(i===0||r===k.UNANCHORED)&&i>=o&&this.add(c,this.prog.start,i,this.matchcap,0,p);let P=i+d;p=e.context(P);for(let W=0;W<c.size;W++){let K=c.densePcs[W],se=this.prog.inst[K];if(se.op!==O.MATCH&&!O.isRuneOp(se.op))continue;let Ee=c.threadOf[W]*this.ncap,le=!1;switch(se.op){case O.MATCH:if(r===k.ANCHOR_BOTH&&i!==e.endPos())break;S.add(se.arg);break;case O.RUNE:le=se.matchRune(B);break;case O.RUNE1:le=B===se.runes[0];break;case O.RUNE_ANY:le=!0;break;case O.RUNE_ANY_NOT_NL:le=B!==10;break;default:continue}le&&this.add(u,se.out,P,c.denseCaps,Ee,p)}if(c.clear(),d===0)break;i+=d,B=m,d=w,B!==-1&&(l=e.step(i+d),m=l>>3,w=l&7);let G=c;c=u,u=G}return u.clear(),Array.from(S).sort((P,G)=>P-G)}step(e,t,r,s,i,o,c,u){let l=this.re2.longest;for(let B=0;B<e.size;B++){let d=e.densePcs[B],m=this.prog.inst[d];if(m.op!==O.MATCH&&!O.isRuneOp(m.op))continue;let w=e.threadOf[B]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[w])continue;let p=!1;switch(m.op){case O.MATCH:if(c===k.ANCHOR_BOTH&&!u)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<r)&&(e.denseCaps[w+1]=r,this.copyCaps(this.matchcap,0,e.denseCaps,w)),l||(e.size=0),this.matched=!0;break;case O.RUNE:p=m.matchRune(i);break;case O.RUNE1:p=i===m.runes[0];break;case O.RUNE_ANY:p=!0;break;case O.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,m.out,s,e.denseCaps,w,o)}e.clear()}spawnLookbehinds(e,t,r){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,r)}restoreLookbehinds(e,t,r){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,r)}saveLookbehinds(e,t,r){let s=0;for(let i=0;i<t.size;i++){let o=t.densePcs[i];this.prog.lbInst[o]===1&&O.isRuneOp(this.prog.inst[o].op)&&(e.pcs[s++]=o)}e.size=s,e.pos=r,e.lbTable.set(this.lbTable)}copyCaps(e,t,r,s){let i=this.ncap;if(i>Er.MAX_LOOP_COPY){e.set(r.subarray(s,s+i),t);return}for(let o=0;o<i;o++)e[t+o]=r[s+o]}add(e,t,r,s,i,o){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),d=this.prog.inst[t];switch(d.op){case O.FAIL:t=0;break;case O.ALT:case O.ALT_MATCH:c[u++]=d.arg,c[u++]=0,t=d.out;break;case O.EMPTY_WIDTH:t=(d.arg&~o)===0?d.out:0;break;case O.NOP:t=d.out;break;case O.CAPTURE:d.arg<this.ncap&&(c[u++]=-d.arg-1,c[u++]=s[i+d.arg],s[i+d.arg]=r),t=d.out;break;case O.LB_WRITE:this.lbTable[Math.abs(d.arg)]=r,t=d.out;break;case O.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===r?d.out:0:t=this.lbTable[-d.arg]!==r?d.out:0;break;case O.MATCH:case O.RUNE:case O.RUNE1:case O.RUNE_ANY:case O.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let m=e.threads*this.ncap;e.threadOf[B]=e.threads++,m+this.ncap>e.denseCaps.length&&e.growCaps(m+this.ncap),this.copyCaps(e.denseCaps,m,s,i)}t=0;break;default:throw new su("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},M(Er,"MAX_LOOP_COPY",32),Er),_b=(n,e,t)=>{let r=-2128831035;for(let s=0;s<n.length;s++)r^=n[s],r=Math.imul(r,16777619);r^=e,r=Math.imul(r,16777619);for(let s=0;s<t.length;s++)r^=t[s],r=Math.imul(r,16777619);return r},DE=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},IE=(n,e,t,r)=>n.flag===t&&DE(n.nfaStates,e)&&DE(n.matchIDs,r),PB=[],Mo=-1,Zc=class{constructor(n,e,t){this.nfaStates=n,this.flag=e,this.isMatch=(e&VB.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Ae,VB=(Ae=class{constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let r=0;r<e.numInst();r++){let s=e.getInst(r).op;if(s===O.LB_WRITE||s===O.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case O.RUNE:case O.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&k.FOLD_CASE)!==0)for(let o=$.simpleFold(i.runes[0]);o!==i.runes[0];o=$.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case O.RUNE_ANY_NOT_NL:t(10,10);break;case O.EMPTY_WIDTH:(i.arg&(U.EMPTY_BEGIN_LINE|U.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(U.EMPTY_WORD_BOUNDARY|U.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let r=new Int32Array($.MAX_LATIN1+1);for(let s=0;s<=$.MAX_LATIN1;s++)r[s]=this.searchClass(s);this.latin1Class=r}runeClass(e){return e<=$.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,r=0,s=t.length;for(;r<s;){let i=r+s>>1;t[i]<=e?r=i+1:s=i}return r}closure(e,t){let r=new Set,s=Array.from(e),i=0;for(;s.length>0;){let o=s.pop();if(o===0||r.has(o))continue;r.add(o);let c=this.prog.getInst(o);switch(c.op){case O.ALT:case O.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case O.NOP:case O.CAPTURE:s.push(c.out);break;case O.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(r).sort((o,c)=>o-c),needflags:i}}getState(e,t,r){let s=_b(e,t,r),i=this.stateCache.get(s);if(i instanceof Zc){if(IE(i,e,t,r))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(IE(i[u],e,t,r))return i[u]}let o=Ae.stateCost(e,r);if(this.memBudget<o)return null;this.memBudget-=o;let c=new Zc(e,t,r);return i===void 0?this.stateCache.set(s,c):i instanceof Zc?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let r=t.length===0?0:Ae.ARRAY_OVERHEAD+Ae.ELEMENT_SIZE*t.length;return Ae.STATE_OVERHEAD+Ae.ELEMENT_SIZE*e.length+r}*cachedStates(){for(let e of this.stateCache.values())e instanceof Zc?yield e:yield*e}makeState(e,t,r){let s=this.closure(e,t&Ae.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=Ae.FLAG_MATCH),i|=s.needflags<<Ae.FLAG_NEED_SHIFT,this.getState(s.pcs,i,r)}allocTable(e,t){let r=this.numClasses+1,s=Ae.TABLE_OVERHEAD+Ae.ELEMENT_SIZE*r;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(r).fill(null);return t===k.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,r,s){let i=s===k.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let W=i[t];if(W!==null)return W}else if(i=this.allocTable(e,s),i===null)return null;let o=e.flag>>>Ae.FLAG_NEED_SHIFT,c=e.flag&Ae.FLAG_EMPTY_MASK,u=c,l=0;r===10&&(u|=U.EMPTY_END_LINE,l|=U.EMPTY_BEGIN_LINE),r===Mo&&(u|=U.EMPTY_END_LINE|U.EMPTY_END_TEXT);let B=(e.flag&Ae.FLAG_LAST_WORD)!==0,d=r!==Mo&&U.isWordRune(r);u|=d===B?U.EMPTY_NO_WORD_BOUNDARY:U.EMPTY_WORD_BOUNDARY;let m=e.nfaStates;(u&~c&o)!==0&&(m=this.closure(m,u).pcs);let w=[],p=!1,S=PB;for(let W=0;W<m.length;W++){let K=this.prog.getInst(m[W]);K.op===O.MATCH?(p||(p=!0,S=[]),S.push(K.arg)):r!==Mo&&O.isRuneOp(K.op)&&K.matchRune(r)&&w.push(K.out)}S.length>1&&S.sort((W,K)=>W-K),s===k.UNANCHORED&&r!==Mo&&w.push(this.prog.start);let P=l;p&&(P|=Ae.FLAG_MATCH),d&&(P|=Ae.FLAG_LAST_WORD);let G=this.makeState(w,P,S);return G===null?null:(i[t]=G,G)}start(e,t){let r=e.context(t),s;if((r&U.EMPTY_BEGIN_TEXT)!==0)s=U.EMPTY_BEGIN_TEXT|U.EMPTY_BEGIN_LINE;else if((r&U.EMPTY_BEGIN_LINE)!==0)s=U.EMPTY_BEGIN_LINE;else{let o=e.step(t),c=o>=0&&U.isWordRune(o>>3);s=(r&U.EMPTY_WORD_BOUNDARY)!==0!==c?Ae.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,PB),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,PB),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,r,s,i,o){let c=this.step(e,t,r,s);if(c!==null)return c;if(o.resetPos>=0&&i-o.resetPos<Ae.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,r,s),c)}run(e,t,r,s,i){let o=e.endPos(),c=this.latin1Class,u=r===k.UNANCHORED,l={resetPos:-1},B=t;for(;B<o;){let d=e.step(B),m=d>>3,w=d&7;if(w===0)break;let p=m<=$.MAX_LATIN1?c[m]:this.runeClass(m),S=u&&s.next!==null?s.next[p]:null;if(S===null&&(S=this.stepOrReset(s,p,m,r,B,l),S===null))return null;if(s=S,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;B+=w}return s=this.stepOrReset(s,this.numClasses,Mo,r,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,r){if(this.failed)return null;if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,r,s,(i,o)=>r!==k.ANCHOR_BOTH||o)}matchSet(e,t,r){if(this.failed)return null;if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,o=(c,u)=>{if(r!==k.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,r,s,o)===null?null:Array.from(i).sort((c,u)=>c-u)}},M(Ae,"FLAG_EMPTY_MASK",255),M(Ae,"FLAG_MATCH",256),M(Ae,"FLAG_LAST_WORD",512),M(Ae,"FLAG_NEED_SHIFT",16),M(Ae,"STATE_OVERHEAD",150),M(Ae,"ARRAY_OVERHEAD",40),M(Ae,"ELEMENT_SIZE",8),M(Ae,"TABLE_OVERHEAD",48),M(Ae,"PROGRESS_PER_STATE",10),Ae),yb=32,wb=500,NB=256,Db=262144,Ib=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(NB),this.jobArg=new Uint8Array(NB),this.jobPos=new Int32Array(NB),this.jobLen=0,this.visited=new Uint32Array(0)}reset(n,e,t){this.end=e,this.jobLen=0,this.ncap=t;let r=n.numInst()*(e+1)+yb-1>>>5;this.visited.length<r?this.visited=new Uint32Array(r):this.visited.fill(0,0,r),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(n,e){let t=n*(this.end+1)+e,r=t>>>5,s=1<<(t&31);return(this.visited[r]&s)!==0?!1:(this.visited[r]|=s,!0)}push(n,e,t,r){if(n.prog.getInst(e).op!==O.FAIL&&(r||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=r?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(n,e,t,r,s){let i=n.longest;for(this.push(n,t,r,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(o,u));){l=!1;let B=n.prog.getInst(o);switch(B.op){case O.FAIL:break;case O.ALT:if(c){c=!1,o=B.arg;continue}else{this.push(n,o,u,!0),o=B.out;continue}case O.ALT_MATCH:{let d=n.prog.getInst(B.out);if(O.isRuneOp(d.op)){this.push(n,B.arg,u,!1),o=B.arg,u=this.end;continue}this.push(n,B.out,this.end,!1),o=B.out;continue}case O.RUNE:{let d=e.step(u);if(d===wt.EOF()||!B.matchRune(d>>3))break;u+=d&7,o=B.out;continue}case O.RUNE1:{let d=e.step(u);if(d===wt.EOF()||d>>3!==B.runes[0])break;u+=d&7,o=B.out;continue}case O.RUNE_ANY_NOT_NL:{let d=e.step(u);if(d===wt.EOF()||d>>3===10)break;u+=d&7,o=B.out;continue}case O.RUNE_ANY:{let d=e.step(u);if(d===wt.EOF())break;u+=d&7,o=B.out;continue}case O.CAPTURE:if(c){this.cap[B.arg]=u;break}else{B.arg<this.ncap&&(this.push(n,o,this.cap[B.arg],!0),this.cap[B.arg]=u),o=B.out;continue}case O.EMPTY_WIDTH:{let d=e.context(u);if((B.arg&~d)!==0)break;o=B.out;continue}case O.NOP:o=B.out;continue;case O.MATCH:{if(s===k.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let d=this.matchcap[1];if((d===-1||i&&u>0&&u>d)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case O.LB_WRITE:case O.LB_CHECK:throw new su("Backtracker cannot evaluate Lookbehind instructions");default:throw new su("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},eu=[],tu=class r_{static shouldBacktrack(e){return e.numInst()<=wb}static maxBitStateLen(e){return r_.shouldBacktrack(e)?Math.floor(Db/e.numInst()):0}static execute(e,t,r,s,i){let o=e.cond;if(o===U.EMPTY_ALL||(s===k.ANCHOR_START||s===k.ANCHOR_BOTH)&&r!==0||(o&U.EMPTY_BEGIN_TEXT)!==0&&r!==0)return null;let c=eu.length>0?eu.pop():new Ib,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((o&U.EMPTY_BEGIN_TEXT)!==0||s!==k.UNANCHORED)c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)&&(l=!0);else{let d=-1;for(;r<=u&&d!==0;r+=d){if(e.prefix.length>0){let w=t.index(e,r);if(w<0)break;r+=w}if(c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)){l=!0;break}let m=t.step(r);d=m===wt.EOF()?0:m&7}}if(!l)return eu.push(c),null;let B=i===0?[]:U.toArray(c.matchcap.subarray(0,i));return eu.push(c),B}},TE=class{constructor(n){this.sparse=new Uint32Array(n),this.dense=new Uint32Array(n),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(n){return n<this.sparse.length&&this.sparse[n]<this.size&&this.dense[this.sparse[n]]===n}insert(n){this.contains(n)||this.insertNew(n)}insertNew(n){n>=this.sparse.length||(this.sparse[n]=this.size,this.dense[this.size]=n,this.size++)}},Tb=(n,e,t,r)=>{let s=n.length,i=e.length,o=0,c=0,u=[],l=[],B=!0,d=-1,m=w=>{let p=w?n:e,S=w?o:c,P=w?t:r;return d>0&&p[S]<=u[d]?!1:(u.push(p[S],p[S+1]),w?o+=2:c+=2,d+=2,l.push(P),!0)};for(;o<s||c<i;)if(c>=i?B=m(!0):o>=s||e[c]<n[o]?B=m(!1):B=m(!0),!B)return null;return{merged:u,next:l}},bb=class{constructor(n){this.start=n.start,this.numCap=n.numCap,this.inst=new Array(n.inst.length);for(let e=0;e<n.inst.length;e++){let t=n.inst[e],r=new O(t.op);r.out=t.out,r.arg=t.arg,r.runes=t.runes?t.runes:new Int32Array(0),r.next=null,this.inst[e]=r}}},Ab=n=>{let e=new bb(n);for(let t=0;t<e.inst.length;t++){let r=e.inst[t];if(r.op!==O.ALT&&r.op!==O.ALT_MATCH)continue;let s="out",i="arg",o=e.inst[r[i]];if(o.op!==O.ALT&&o.op!==O.ALT_MATCH&&(s="arg",i="out",o=e.inst[r[i]],o.op!==O.ALT&&o.op!==O.ALT_MATCH))continue;let c=e.inst[r[s]];if(c.op===O.ALT||c.op===O.ALT_MATCH)continue;let u="out",l="arg",B=!1;o.out===t?B=!0:o.arg===t&&(B=!0,u="arg",l="out"),B&&(o[u]=r[s]),r[s]===o[u]&&(r[i]=o[l])}return e},vb=n=>{let e=new TE(n.inst.length),t=new TE(n.inst.length),r=new Array(n.inst.length),s=new Array(n.inst.length).fill(!1),i=0,o=l=>(i+=4*(l+(l>>1)+1),i<=LB.MAX_TABLE_BYTES),c=l=>{let B=n.inst[l];switch(B.op){case O.ALT:case O.ALT_MATCH:{let d=s[B.out],m=s[B.arg];if(d&&m)return!1;if(m){let P=B.out;B.out=B.arg,B.arg=P;let G=d;d=m,m=G}d&&(s[l]=!0,B.op=O.ALT_MATCH);let w=r[B.out]||[],p=r[B.arg]||[];if(!o(w.length+p.length))return!1;let S=Tb(w,p,B.out,B.arg);if(!S)return!1;r[l]=new Int32Array(S.merged),B.next=new Uint32Array(S.next);break}case O.CAPTURE:case O.EMPTY_WIDTH:case O.NOP:if(s[l]=s[B.out],!o(r[B.out]?r[B.out].length:0))return!1;r[l]=r[B.out]?new Int32Array(r[B.out]):new Int32Array(0),B.next=new Uint32Array(Math.floor(r[l].length/2)+1).fill(B.out);break;case O.MATCH:case O.FAIL:s[l]=B.op===O.MATCH;break;case O.RUNE:{if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!B.runes||B.runes.length===0){if(!o(0))return!1;r[l]=new Int32Array(0),B.next=new Uint32Array([B.out]);break}let d=[];if(B.runes.length===1&&(B.arg&k.FOLD_CASE)!==0){let m=B.runes[0];d.push(m,m);for(let w=$.simpleFold(m);w!==m;w=$.simpleFold(w))d.push(w,w);if(d.sort((w,p)=>w-p),!o(d.length))return!1}else{if(!o(B.runes.length))return!1;for(let m=0;m<B.runes.length;m++)d.push(B.runes[m])}r[l]=new Int32Array(d),B.next=new Uint32Array(Math.floor(d.length/2)+1).fill(B.out),B.op=O.RUNE;break}case O.RUNE1:{if(s[l]=!1,B.next&&B.next.length>0)break;e.insert(B.out);let d=[];if((B.arg&k.FOLD_CASE)!==0){let m=B.runes[0];d.push(m,m);for(let w=$.simpleFold(m);w!==m;w=$.simpleFold(w))d.push(w,w);d.sort((w,p)=>w-p)}else d.push(B.runes[0],B.runes[0]);if(!o(d.length))return!1;r[l]=new Int32Array(d),B.next=new Uint32Array(Math.floor(d.length/2)+1).fill(B.out),B.op=O.RUNE;break}case O.RUNE_ANY:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!o(2))return!1;r[l]=new Int32Array([0,$.MAX_RUNE]),B.next=new Uint32Array([B.out]);break;case O.RUNE_ANY_NOT_NL:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!o(4))return!1;r[l]=new Int32Array([0,9,11,$.MAX_RUNE]),B.next=new Uint32Array(Math.floor(r[l].length/2)+1).fill(B.out)}return!0},u=l=>{let B=[l],d=[0];for(;B.length>0;){let m=B.length-1,w=B[m],p=n.inst[w];if(d[m]===0){if(t.contains(w)){B.pop(),d.pop();continue}t.insert(w)}let S=0;switch(p.op){case O.ALT:case O.ALT_MATCH:S=2;break;case O.CAPTURE:case O.EMPTY_WIDTH:case O.NOP:S=1}if(d[m]<S){B.push(d[m]===0?p.out:p.arg),d[m]++,d.push(0);continue}if(B.pop(),d.pop(),!c(w))return!1}return!0};for(e.clear(),e.insert(n.start);!e.empty();)if(t.clear(),!u(e.next()))return null;for(let l=0;l<n.inst.length;l++)r[l]&&(n.inst[l].runes=r[l]);return n},Sb=(n,e)=>{for(let t=0;t<e.inst.length;t++){let r=e.inst[t];switch(r.op){case O.ALT:case O.ALT_MATCH:case O.RUNE:break;case O.CAPTURE:case O.EMPTY_WIDTH:case O.NOP:case O.MATCH:case O.FAIL:n.inst[t].next=null;break;case O.RUNE1:case O.RUNE_ANY:case O.RUNE_ANY_NOT_NL:n.inst[t].next=null,n.inst[t].op=r.op,n.inst[t].runes=r.runes?r.runes:new Int32Array(0)}}},Un,LB=(Un=class{static compile(e){if(e.start===0||e.inst.length>=Un.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==O.EMPTY_WIDTH||(t.arg&U.EMPTY_BEGIN_TEXT)===0)return null;let r=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===O.ALT||e.inst[i].op===O.ALT_MATCH){r=!0;break}for(let i=0;i<e.inst.length;i++){let o=e.inst[i],c=e.inst[o.out].op;switch(o.op){case O.ALT:case O.ALT_MATCH:if(c===O.MATCH||e.inst[o.arg].op===O.MATCH)return null;break;case O.EMPTY_WIDTH:if(c===O.MATCH){if((o.arg&U.EMPTY_END_TEXT)===U.EMPTY_END_TEXT)continue;return null}break;default:if(c===O.MATCH&&r)return null}}let s=Ab(e);return s=vb(s),s!==null&&Sb(s,e),s}static next(e,t){let r=e.matchRunePos(t);return r>=0?e.next[r]:e.op===O.ALT_MATCH?e.out:0}static execute(e,t,r,s,i){let o=e.onepass;if(!o)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(r),B=l>>3,d=l&7,m=wt.EOF(),w=-1,p=0;l!==wt.EOF()&&(m=t.step(r+d),m!==wt.EOF()&&(w=m>>3,p=m&7));let S=t.context(r),P=o.start,G;for(;;){switch(G=o.inst[P],P=G.out,G.op){case O.MATCH:return s===k.ANCHOR_BOTH&&r!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=r),i===0?[]:U.toArray(c));case O.RUNE:if(!G.matchRune(B))return null;break;case O.RUNE1:if(B!==G.runes[0])return null;break;case O.RUNE_ANY:break;case O.RUNE_ANY_NOT_NL:if(B===10)return null;break;case O.ALT:case O.ALT_MATCH:P=Un.next(G,B);continue;case O.FAIL:return null;case O.NOP:continue;case O.EMPTY_WIDTH:if((G.arg&~S)!==0)return null;continue;case O.CAPTURE:G.arg<c.length&&(c[G.arg]=r);continue;default:throw new su("bad inst")}if(d===0)break;r+=d,S=w===-1?t.context(r):U.emptyOpContext(B,w),B=w,d=p,B!==-1&&(m=t.step(r+d),m!==wt.EOF()?(w=m>>3,p=m&7):(w=-1,p=0))}return u?i===0?[]:U.toArray(c):null}},M(Un,"MAX_INST",1e3),M(Un,"MAX_TABLE_BYTES",8<<20),Un),Z,I=(Z=class{static isPseudoOp(e){return e>=Z.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===V.CODES["-"]?"\\":""}static fromRegexp(e){let t=new Z(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=Z.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=Z.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case Z.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case Z.Op.EMPTY_MATCH:e+="(?:)";break;case Z.Op.STAR:case Z.Op.PLUS:case Z.Op.QUEST:case Z.Op.REPEAT:{let t=this.subs[0];switch(t.op>Z.Op.CAPTURE||t.op===Z.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case Z.Op.STAR:e+="*";break;case Z.Op.PLUS:e+="+";break;case Z.Op.QUEST:e+="?";break;case Z.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&k.NON_GREEDY)!==0&&(e+="?");break}case Z.Op.CONCAT:for(let t of this.subs)t.op===Z.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case Z.Op.ALTERNATE:{let t="";for(let r of this.subs)e+=t,t="|",e+=r.appendTo();break}case Z.Op.LITERAL:(this.flags&k.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=U.escapeRune(t);(this.flags&k.FOLD_CASE)!==0&&(e+=")");break;case Z.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case Z.Op.ANY_CHAR:e+="(?s:.)";break;case Z.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case Z.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case Z.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==Z.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case Z.Op.BEGIN_TEXT:e+="\\A";break;case Z.Op.END_TEXT:(this.flags&k.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case Z.Op.BEGIN_LINE:e+="^";break;case Z.Op.END_LINE:e+="$";break;case Z.Op.WORD_BOUNDARY:e+="\\b";break;case Z.Op.NO_WORD_BOUNDARY:e+="\\B";break;case Z.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===$.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let r=this.runes[t]+1,s=this.runes[t+1]-1;e+=Z.quoteIfHyphen(r),e+=U.escapeRune(r),r!==s&&(e+="-",e+=Z.quoteIfHyphen(s),e+=U.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let r=this.runes[t],s=this.runes[t+1];e+=Z.quoteIfHyphen(r),e+=U.escapeRune(r),r!==s&&(e+="-",e+=Z.quoteIfHyphen(s),e+=U.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let r=t.pop();if(r.op===Z.Op.CAPTURE&&e<r.cap&&(e=r.cap),r.subs!==null)for(let s=0;s<r.subs.length;s++)t.push(r.subs[s])}return e}equals(e){let t=[this],r=[e],s=[-1];for(;t.length>0;){let i=t.length-1,o=t[i],c=r[i];if(s[i]<0){if(!Z.sameNode(o,c))return!1;s[i]=0}let u=s[i];if(u<Z.comparedSubs(o)){s[i]=u+1,t.push(o.subs[u]),r.push(c.subs[u]),s.push(-1);continue}t.pop(),r.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case Z.Op.ALTERNATE:case Z.Op.CONCAT:return e.subs.length;case Z.Op.STAR:case Z.Op.PLUS:case Z.Op.QUEST:case Z.Op.REPEAT:case Z.Op.CAPTURE:case Z.Op.PLB:case Z.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof Z)||e.op!==t.op)return!1;switch(e.op){case Z.Op.END_TEXT:if((e.flags&k.WAS_DOLLAR)!==(t.flags&k.WAS_DOLLAR))return!1;break;case Z.Op.LITERAL:case Z.Op.CHAR_CLASS:if((e.flags&k.FOLD_CASE)!==(t.flags&k.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let r=0;r<e.runes.length;r++)if(e.runes[r]!==t.runes[r])return!1;break;case Z.Op.ALTERNATE:case Z.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case Z.Op.STAR:case Z.Op.PLUS:case Z.Op.QUEST:if((e.flags&k.NON_GREEDY)!==(t.flags&k.NON_GREEDY))return!1;break;case Z.Op.REPEAT:if((e.flags&k.NON_GREEDY)!==(t.flags&k.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case Z.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case Z.Op.PLB:case Z.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},M(Z,"Op",t_(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),Z),MB=class{static walk(n,e){let t=[],r=n,s;for(;;){if(r.subs.length===0)s=e.leaf(r);else{let i=e.enter(r);if(i.result===void 0){t.push({re:r,state:i,i:0}),r=r.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){r=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},bE=class{constructor(n,e){let t=new Map,r=[0],s=[0],i=[0],o=[0];for(let p of n){let S=0;for(let P=0;P<p.length;P++){let G=S*e+p[P],W=t.get(G);W===void 0&&(W=r.length,t.set(G,W),r.push(S),s.push(p[P]),i.push(i[S]+1),o.push(0)),S=W}o[S]=1}let c=r.length,u=new Int32Array(c-1);for(let p=1;p<c;p++)u[p-1]=p;u.sort((p,S)=>r[p]-r[S]||s[p]-s[S]);let l=new Int32Array(c+1);for(let p=1;p<c;p++)l[r[p]+1]++;for(let p=0;p<c;p++)l[p+1]+=l[p];let B=new Int32Array(c-1);for(let p=0;p<u.length;p++)B[p]=s[u[p]];this.childStart=l,this.childUnit=B,this.childNode=u;let d=new Int32Array(c);for(let p=0;p<c;p++)d[p]=p;d.sort((p,S)=>i[p]-i[S]);let m=new Int32Array(c),w=Uint8Array.from(o);for(let p=1;p<c;p++){let S=d[p],P=r[S];if(P!==0){let G=m[P],W=this.next(G,s[S]);for(;W<0&&G!==0;)G=m[G],W=this.next(G,s[S]);m[S]=W>=0?W:0}w[S]|=w[m[S]]}this.fail=m,this.match=w,this.maxLength=i.reduce((p,S)=>Math.max(p,S),0)}next(n,e){let t=this.childStart[n],r=this.childStart[n+1],s=this.childUnit;for(;t<r;){let i=t+r>>1,o=s[i];if(o===e)return this.childNode[i];o<e?t=i+1:r=i}return-1}advance(n,e){for(;;){let t=this.next(n,e);if(t>=0)return t;if(n===0)return 0;n=this.fail[n]}}searchUTF16(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n.charCodeAt(s)),this.match[r]===1)return s+1;return-1}searchUTF8(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n[s]),this.match[r]===1)return s+1;return-1}},Rb=class{constructor(n){this.from=new Int32Array(n).fill(-1),this.at=new Int32Array(n)}reset(){this.from.fill(-1)}},Ft,Be=(Ft=class{constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Ft.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let r=new Array(t.str.length);for(let s=0;s<t.str.length;s++)r[s]=t.str.charCodeAt(s);return r});this.ac16=new bE(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new bE(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,r=null){switch(this.type){case Ft.Type.NONE:return!0;case Ft.Type.EXACT:return this.occursFrom(e,t,r);case Ft.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,r))return!1;return!0;case Ft.Type.OR:if(this.allExact)return this.occursFrom(e,t,r);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,r))return!0;return!1;default:return!0}}occursFrom(e,t,r){if(r===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=r.from[this.slot];if(s>=0&&t>=s){let o=r.at[this.slot];if(o<0||t<=o)return o>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return r.from[this.slot]=t,r.at[this.slot]=i,i>=0}},M(Ft,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),M(Ft,"MAX_SCANS",32),M(Ft,"MAX_AC_UNITS",1<<18),Ft),cn,Pb=(cn=class{static build(e){if(!e)return new Be(Be.Type.NONE);let t=MB.walk(e,cn.WALKER),r=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===Be.Type.EXACT||i.allExact)i.slot=r++;else for(let o of i.subs)s.push(o)}return t.slots=r,t}static leaf(e){if(e.op!==I.Op.LITERAL)return new Be(Be.Type.NONE);if(e.runes.length===0||(e.flags&k.FOLD_CASE)!==0)return new Be(Be.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if($.isUnsearchable(e.runes[s]))return new Be(Be.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let r=new Be(Be.Type.EXACT);return r.str=t,r.bytes=U.stringToUtf8ByteArray(r.str),r}static enter(e){switch(e.op){case I.Op.CAPTURE:case I.Op.PLUS:return{result:void 0,subs:null,sub:null};case I.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new Be(Be.Type.NONE)};case I.Op.CONCAT:return{result:void 0,pf:new Be(Be.Type.AND),subs:[]};case I.Op.ALTERNATE:return{result:void 0,pf:new Be(Be.Type.OR),subs:[]};default:return{result:new Be(Be.Type.NONE)}}}static child(e,t,r){if(t.subs===null){t.sub=r;return}if(t.pf.type===Be.Type.AND){if(r.type===Be.Type.NONE)return;if(r.type===Be.Type.AND){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r);return}if(r.type===Be.Type.NONE){t.result=new Be(Be.Type.NONE);return}if(r.type===Be.Type.OR){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r)}static leave(e,t){if(t.subs===null)return t.sub;let r=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===Be.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(r.type===Be.Type.AND){let l=[],B=0;for(let d of i)B+d.cost>Be.MAX_SCANS||(l.push(d),B+=d.cost);return l.length===0?new Be(Be.Type.NONE):l.length===1?l[0]:(r.subs=l,r.cost=B,r)}if(i.length===0)return new Be(Be.Type.NONE);if(i.length===1)return i[0];r.subs=i;let o=!0,c=0,u=0;for(let l of i)l.type!==Be.Type.EXACT?o=!1:u+=l.bytes.length,c+=l.cost;return o?u>Be.MAX_AC_UNITS?new Be(Be.Type.NONE):(r.allExact=!0,r.cost=1,r):c>Be.MAX_SCANS?new Be(Be.Type.NONE):(r.cost=c,r)}},M(cn,"WALKER",{leaf:e=>cn.leaf(e),enter:e=>cn.enter(e),child:(e,t,r)=>cn.child(e,t,r),leave:(e,t)=>cn.leave(e,t)}),cn),Kt=class{constructor(n=0,e=0){this.head=n,this.tail=e}},Nb=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(n){return this.inst[n]}numInst(){return this.inst.length}addInst(n){this.inst.push(new O(n))}markLookbehindInsts(){let n=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||n[t]===1)continue;n[t]=1;let r=this.inst[t];switch(r.op){case O.ALT:case O.ALT_MATCH:e.push(r.out,r.arg);break;case O.MATCH:case O.FAIL:break;default:e.push(r.out)}}this.lbInst=n}skipNop(n){let e=this.inst[n];for(;e.op===O.NOP||e.op===O.CAPTURE;)e=this.inst[n],n=e.out;return e}prefix(){let n="",e=this.skipNop(this.start);if(!O.isRuneOp(e.op)||e.runes.length!==1)return[e.op===O.MATCH,n];for(;O.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&k.FOLD_CASE)===0&&!$.isUnsearchable(e.runes[0]);)n+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===O.MATCH,n]}startCond(){let n=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case O.EMPTY_WIDTH:n|=t.arg;break;case O.FAIL:return-1;case O.CAPTURE:case O.NOP:break;default:break e}e=t.out}return n}patch(n,e){let t=n.head;for(;t!==0;){let r=this.inst[t>>1];(t&1)===0?(t=r.out,r.out=e):(t=r.arg,r.arg=e)}}append(n,e){if(n.head===0)return e;if(e.head===0)return n;let t=this.inst[n.tail>>1];return(n.tail&1)===0?t.out=e.head:t.arg=e.head,new Kt(n.head,e.tail)}toString(){let n="";for(let e=0;e<this.inst.length;e++){let t=n.length;n+=e,e===this.start&&(n+="*"),n+="        ".substring(n.length-t),n+=this.inst[e],n+=`
`}return n}},ye=class{constructor(n,e){this.sign=n,this.cls=e}},AE=[48,57],vE=[9,10,12,13,32,32],SE=[48,57,65,90,95,95,97,122],RE=new Map([["\\d",new ye(1,AE)],["\\D",new ye(-1,AE)],["\\s",new ye(1,vE)],["\\S",new ye(-1,vE)],["\\w",new ye(1,SE)],["\\W",new ye(-1,SE)]]),PE=[48,57,65,90,97,122],NE=[65,90,97,122],OE=[0,127],xE=[9,9,32,32],FE=[0,31,127,127],LE=[48,57],kE=[33,126],VE=[97,122],ME=[32,126],UE=[33,47,58,64,91,96,123,126],GE=[9,13,32,32],HE=[65,90],qE=[48,57,65,90,95,95,97,122],jE=[48,57,65,70,97,102],KE=new Map([["[:alnum:]",new ye(1,PE)],["[:^alnum:]",new ye(-1,PE)],["[:alpha:]",new ye(1,NE)],["[:^alpha:]",new ye(-1,NE)],["[:ascii:]",new ye(1,OE)],["[:^ascii:]",new ye(-1,OE)],["[:blank:]",new ye(1,xE)],["[:^blank:]",new ye(-1,xE)],["[:cntrl:]",new ye(1,FE)],["[:^cntrl:]",new ye(-1,FE)],["[:digit:]",new ye(1,LE)],["[:^digit:]",new ye(-1,LE)],["[:graph:]",new ye(1,kE)],["[:^graph:]",new ye(-1,kE)],["[:lower:]",new ye(1,VE)],["[:^lower:]",new ye(-1,VE)],["[:print:]",new ye(1,ME)],["[:^print:]",new ye(-1,ME)],["[:punct:]",new ye(1,UE)],["[:^punct:]",new ye(-1,UE)],["[:space:]",new ye(1,GE)],["[:^space:]",new ye(-1,GE)],["[:upper:]",new ye(1,HE)],["[:^upper:]",new ye(-1,HE)],["[:word:]",new ye(1,qE)],["[:^word:]",new ye(-1,qE)],["[:xdigit:]",new ye(1,jE)],["[:^xdigit:]",new ye(-1,jE)]]),JE=new WeakMap,Jt,gr=(Jt=class{static charClassToString(e,t){let r="[";for(let s=0;s<t;s+=2){s>0&&(r+=" ");let i=e[s],o=e[s+1];i===o?r+=`0x${i.toString(16)}`:r+=`0x${i.toString(16)}-0x${o.toString(16)}`}return r+="]",r}static sortRanges(e,t){let r=t>>1,s=new Array(r);for(let o=0;o<r;o++)s[o]=o;s.sort((o,c)=>e[2*o]-e[2*c]||e[2*c+1]-e[2*o+1]);let i=e.slice(0,t);for(let o=0;o<r;o++)e[2*o]=i[2*s[o]],e[2*o+1]=i[2*s[o]+1]}constructor(e=U.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=JE.get(e)??Math.max(Jt.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),JE.set(e,this.cleanAt),e}static isClean(e,t){for(let r=2;r<t;r+=2)if(e[r]<=e[r-2]||e[r]<=e[r-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Jt.isClean(this.r,this.len))return this;Jt.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let r=this.r[t],s=this.r[t+1];if(r<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=r,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&k.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let r=2;r<=4;r+=2)if(this.len>=r){let s=this.r[this.len-r],i=this.r[this.len-r+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-r]=e),t>i&&(this.r[this.len-r+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Jt.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=$.MIN_FOLD&&t>=$.MAX_FOLD)return this.appendRange(e,t);if(t<$.MIN_FOLD||e>$.MAX_FOLD)return this.appendRange(e,t);e<$.MIN_FOLD&&(this.appendRange(e,$.MIN_FOLD-1),e=$.MIN_FOLD),t>$.MAX_FOLD&&(this.appendRange($.MAX_FOLD+1,t),t=$.MAX_FOLD),this.appendRange(e,t);let{runes:r,start:s,partners:i}=$.foldOrbits(),o=0,c=r.length;for(;o<c;){let u=o+c>>>1;r[u]<e?o=u+1:c=u}for(;o<r.length&&r[o]<=t;o++)for(let u=s[o];u<s[o+1];u++){let l=i[u];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let r=0;r<e.length;r+=2){let s=e[r],i=e[r+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=$.MAX_RUNE&&this.appendRange(t,$.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let r=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(r,s);continue}for(let o=r;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let r=0;r<e.length;++r){let s=e.getLo(r),i=e.getHi(r),o=e.getStride(r);if(o===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=o)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=$.MAX_RUNE&&this.appendRange(t,$.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let r=0;r<this.len;r+=2){let s=this.r[r],i=this.r[r+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=$.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=$.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let r=e.cls;return t&&(r=new Jt().appendFoldedClass(r).cleanClass().toArray()),this.appendClassWithSign(r,e.sign)}toString(){return Jt.charClassToString(this.r,this.len)}},M(Jt,"MIN_CLEAN_LENGTH",4096),Jt),Ob=class{constructor(n){this.str=n,this.position=0}pos(){return this.position}rewindTo(n){this.position=n}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(n){this.position+=n}skipString(n){this.position+=n.length}pop(){let n=this.str.codePointAt(this.position);return this.position+=U.charCount(n),n}lookingAt(n){return this.str.startsWith(n,this.position)}rest(){return this.str.substring(this.position)}from(n){return this.str.substring(n,this.position)}toString(){return this.rest()}},j,iu=(j=class{static unicodeTable(e){return e==="Any"?{tab:j.ANY_TABLE,fold:j.ANY_TABLE,sign:1}:e==="Ascii"?{tab:j.ASCII_TABLE,fold:j.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:yt.CATEGORIES.get("Cn"),fold:yt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:yt.CATEGORIES.get("LC"),fold:yt.FOLD_CATEGORIES.get("LC"),sign:1}:yt.CATEGORIES.has(e)?{tab:yt.CATEGORIES.get(e),fold:yt.FOLD_CATEGORIES.get(e),sign:1}:yt.SCRIPTS.has(e)?{tab:yt.SCRIPTS.get(e),fold:yt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<$.MIN_FOLD||e>$.MAX_FOLD)return e;let t=e,r=e;for(e=$.simpleFold(e);e!==r;e=$.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===I.Op.EMPTY_MATCH)return null;if(e.op===I.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===I.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let r=new I(I.Op.LITERAL);return r.flags=t,r.runes=U.stringToRunes(e),r}static parse(e,t){return new j(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let r=j.parseInt(e);if(r===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=r;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=j.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),r<0||r>1e3||s===-2||s>1e3||s>=0&&r>s)throw new be(j.ERR_INVALID_REPEAT_SIZE,e.from(t));return r<<16|s&$.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let r=e.codePointAt(t);if(r!==V.CODES._&&!U.isalnum(r))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=V.CODES[0]&&e.peek()<=V.CODES[9];)e.skip(1);let r=e.from(t);return r.length===0||r.length>1&&r.codePointAt(0)===V.CODES[0]?-1:r.length>8?-2:parseInt(r,10)}static isCharClass(e){return e.op===I.Op.LITERAL&&e.runes.length===1||e.op===I.Op.CHAR_CLASS||e.op===I.Op.ANY_CHAR_NOT_NL||e.op===I.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case I.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case I.Op.CHAR_CLASS:for(let r=0;r<e.runes.length;r+=2)if(e.runes[r]<=t&&t<=e.runes[r+1])return!0;return!1;case I.Op.ANY_CHAR_NOT_NL:return t!==V.CODES[`
`];case I.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case I.Op.ANY_CHAR:break;case I.Op.ANY_CHAR_NOT_NL:j.matchRune(t,V.CODES[`
`])&&(e.op=I.Op.ANY_CHAR);break;case I.Op.CHAR_CLASS:{let r=new gr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===I.Op.LITERAL?r.appendLiteral(t.runes[0],t.flags):r.appendClass(t.runes),e.runes=r.toGrowableArray();break}case I.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=I.Op.CHAR_CLASS,e.runes=new gr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new be(j.ERR_TRAILING_BACKSLASH);let r=e.pop();e:switch(r){case V.CODES[1]:case V.CODES[2]:case V.CODES[3]:case V.CODES[4]:case V.CODES[5]:case V.CODES[6]:case V.CODES[7]:if(!e.more()||e.peek()<V.CODES[0]||e.peek()>V.CODES[7])break;case V.CODES[0]:{let s=r-V.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<V.CODES[0]||e.peek()>V.CODES[7]);i++)s=s*8+e.peek()-V.CODES[0],e.skip(1);return s}case V.CODES.x:{if(!e.more())break;if(r=e.pop(),r===V.CODES["{"]){let o=0,c=0;for(;;){if(!e.more())break e;if(r=e.pop(),r===V.CODES["}"])break;let u=U.unhex(r);if(u<0||(c=c*16+u,c>$.MAX_RUNE))break e;o++}if(o===0)break e;return c}let s=U.unhex(r);if(!e.more())break;r=e.pop();let i=U.unhex(r);if(s<0||i<0)break;return s*16+i}case V.CODES.a:return V.CODES["\x07"];case V.CODES.f:return V.CODES["\f"];case V.CODES.n:return V.CODES[`
`];case V.CODES.r:return V.CODES["\r"];case V.CODES.t:return V.CODES["	"];case V.CODES.v:return V.CODES["\v"];default:if(r<=$.MAX_ASCII&&!U.isalnum(r))return r}throw new be(j.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new be(j.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?j.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let r=t.pop();if(r.op===I.Op.CAPTURE)return!0;for(let s=0;s<r.subs.length;s++)t.push(r.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new I(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>j.MAX_RUNES)throw new be(j.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>j.MAX_SIZE)throw new be(j.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===I.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(j.MAX_SIZE/this.repeats)?this.repeats=j.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(j.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,r=[e];for(;r.length>0;){let s=r[r.length-1],i=s.subs,o=!1;for(let c=0;c<i.length;c++)t.has(i[c])||(r.push(i[c]),o=!0);o||(r.pop(),t.set(s,j.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let r=0;switch(e.op){case I.Op.LITERAL:r=e.runes.length;break;case I.Op.PLB:case I.Op.NLB:r=4+t.get(e.subs[0]);break;case I.Op.CAPTURE:case I.Op.STAR:r=2+t.get(e.subs[0]);break;case I.Op.PLUS:case I.Op.QUEST:r=1+t.get(e.subs[0]);break;case I.Op.CONCAT:for(let s=0;s<e.subs.length;s++)r=r+t.get(e.subs[s]);break;case I.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)r=r+t.get(e.subs[s]);e.subs.length>1&&(r=r+e.subs.length-1);break;case I.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?r=2+s:r=1+e.min*s;break}r=e.max*s+(e.max-e.min);break}}return Math.max(1,r)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>j.MAX_HEIGHT)throw new be(j.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<j.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,r=[e];for(;r.length>0;){let s=r[r.length-1],i=s.subs,o=1,c=!1;for(let u=0;u<i.length;u++){let l=t.get(i[u]);l===void 0?(r.push(i[u]),c=!0):o<1+l&&(o=1+l)}c||(r.pop(),t.set(s,o))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!I.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~k.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~k.FOLD_CASE}else if(e.op===I.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&$.simpleFold(e.runes[0])===e.runes[2]&&$.simpleFold(e.runes[2])===e.runes[0]||e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&$.simpleFold(e.runes[0])===e.runes[1]&&$.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|k.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|k.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let r=this.stack.length;if(r<2)return!1;let s=this.stack[r-1],i=this.stack[r-2];if(s.op!==I.Op.LITERAL||i.op!==I.Op.LITERAL||(s.flags&k.FOLD_CASE)!==(i.flags&k.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let r=this.newRegexp(I.Op.LITERAL);return r.flags=t,(t&k.FOLD_CASE)!==0&&(e=j.minFoldRune(e)),r.runes=[e],r}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=j.MAX_GROUP_DEPTH)throw new be(j.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(I.Op.LEFT_PAREN)}repeat(e,t,r,s,i,o){let c=this.flags;if((c&k.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=k.NON_GREEDY),o!==-1))throw new be(j.ERR_INVALID_REPEAT_OP,i.from(o));let u=this.stack.length;if(u===0)throw new be(j.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(I.isPseudoOp(l.op))throw new be(j.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=r,B.flags=c,B.subs=[l],this.stack[u-1]=B,this.checkLimits(B),e===I.Op.REPEAT&&(t>=2||r>=2)&&!this.repeatIsValid(B,1e3))throw new be(j.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let r=[e],s=[t];for(;r.length>0;){let i=r.pop(),o=s.pop();if(i.op===I.Op.REPEAT){let c=i.max;if(c===0)continue;if(c<0&&(c=i.min),c>o)return!1;c>0&&(o=Math.trunc(o/c))}for(let c=0;c<i.subs.length;c++)r.push(i.subs[c]),s.push(o)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(I.Op.EMPTY_MATCH)):this.repush(this.collapse(e,I.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(I.Op.NO_MATCH)):this.repush(this.collapse(e,I.Op.ALTERNATE))}cleanAlt(e){e.op===I.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!gr.isClean(e.runes,e.runes.length))&&(e.runes=new gr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===$.MAX_RUNE?(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES[`
`]-1&&e.runes[2]===V.CODES[`
`]+1&&e.runes[3]===$.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let r=this.hoist(e,t);return t===I.Op.ALTERNATE?this.alternation(r,this.factor(r.subs)):r}hoist(e,t){let r=t===I.Op.CONCAT&&this.size!==null,s=t===I.Op.CONCAT&&this.height!==null,i=0,o=0,c=0;for(let d of e)c+=d.op===t?d.subs.length:1;let u=new Array(c).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(r&&(i+=this.calcSize(d)),s&&(o=Math.max(o,this.calcHeight(d)-1)));for(let m=0;m<d.subs.length;m++)u[l++]=d.subs[m];this.reuse(d)}else r&&(i+=this.calcSize(d)),s&&(o=Math.max(o,this.calcHeight(d))),u[l++]=d;let B=this.newRegexp(t);return B.subs=u,r&&this.size.set(B,Math.max(1,i)),s&&this.height.set(B,1+o),B}alternation(e,t){if(e.subs=t,e.subs.length===1){let r=e;e=e.subs[0],this.reuse(r)}return e}factor(e){if(e.length<2)return e;let t=[],r=j.factorFrame(e,null);for(;;){let s=r.round===1?this.factorRound1(r):this.factorRound2(r);if(s!==null){if(t.push(r),t.length>=j.MAX_HEIGHT)throw new be(j.ERR_NESTING_DEPTH);let l=this.hoist(s,I.Op.ALTERNATE);r=j.factorFrame(l.subs,l);continue}if(r.round===1){r.round=2,r.lensub=r.lenout,r.lenout=0,r.start=0,r.i=0;continue}let i=this.factorRound3(r.array,r.lenout);i=j.factorRound4(r.array,i);let o=r.array.slice(0,i);if(t.length===0)return o;let c=this.alternation(r.alt,o);r=t.pop();let u=this.newRegexp(I.Op.CONCAT);u.subs=[r.prefix,c],r.prefix=null,r.array[r.lenout++]=u}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let r=e.i,s=null,i=0,o=0;if(r<e.lensub){let u=t[r];if(u.op===I.Op.CONCAT&&u.subs.length>0&&(u=u.subs[0]),u.op===I.Op.LITERAL&&(s=u.runes,i=u.runes.length,o=u.flags&k.FOLD_CASE),o===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let c=null;if(r!==e.start)if(r===e.start+1)t[e.lenout++]=t[e.start];else{let u=this.newRegexp(I.Op.LITERAL);u.flags=e.strflags,u.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<r;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=u,c=t.slice(e.start,r)}if(e.start=r,e.str=s,e.strlen=i,e.strflags=o,c!==null)return e.i++,c}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let r=e.i,s=null;if(r<e.lensub&&(s=j.leadingRegexp(t[r]),e.first!==null&&e.first.equals(s)&&(j.isCharClass(e.first)||e.first.op===I.Op.REPEAT&&e.first.min===e.first.max&&j.isCharClass(e.first.subs[0]))))continue;let i=null;if(r!==e.start)if(r===e.start+1)t[e.lenout++]=t[e.start];else{for(let o=e.start;o<r;o++){let c=o!==e.start;t[o]=this.removeLeadingRegexp(t[o],c),this.forgetLimits(t[o])}e.prefix=e.first,i=t.slice(e.start,r)}if(e.start=r,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let r=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&j.isCharClass(e[i]))){if(i!==r)if(i===r+1)e[s++]=e[r];else{let o=r;for(let u=r+1;u<i;u++){let l=e[o],B=e[u];(l.op<B.op||l.op===B.op&&(l.runes!==null?l.runes.length:0)<(B.runes!==null?B.runes.length:0))&&(o=u)}let c=e[r];e[r]=e[o],e[o]=c;for(let u=r+1;u<i;u++)j.mergeCharClass(e[r],e[u]),this.reuse(e[u]);this.cleanAlt(e[r]),e[s++]=e[r]}i<t&&(e[s++]=e[i]),r=i+1}return s}static factorRound4(e,t){let r=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===I.Op.EMPTY_MATCH&&e[s+1].op===I.Op.EMPTY_MATCH||(e[r++]=e[s]);return r}removeLeadingString(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){let r=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=r,r.op===I.Op.EMPTY_MATCH)switch(this.reuse(r),e.subs.length){case 0:case 1:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===I.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=I.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 1:{let r=e;e=e.subs[0],this.reuse(r);break}}return e}return t&&this.reuse(e),this.newRegexp(I.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&k.LITERAL)!==0)return j.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,r=-1,s=new Ob(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case V.CODES["("]:if((this.flags&k.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&k.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case V.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case V.CODES[")"]:this.parseRightParen(),s.skip(1);break;case V.CODES["^"]:(this.flags&k.ONE_LINE)!==0?this.op(I.Op.BEGIN_TEXT):this.op(I.Op.BEGIN_LINE),s.skip(1);break;case V.CODES.$:(this.flags&k.ONE_LINE)!==0?this.op(I.Op.END_TEXT).flags|=k.WAS_DOLLAR:this.op(I.Op.END_LINE),s.skip(1);break;case V.CODES["."]:(this.flags&k.DOT_NL)!==0?this.op(I.Op.ANY_CHAR):this.op(I.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case V.CODES["["]:this.parseClass(s);break;case V.CODES["*"]:case V.CODES["+"]:case V.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case V.CODES["*"]:o=I.Op.STAR;break;case V.CODES["+"]:o=I.Op.PLUS;break;case V.CODES["?"]:o=I.Op.QUEST}this.repeat(o,t,r,i,s,e);break}case V.CODES["{"]:{let o=s.pos(),c=j.parseRepeat(s);if(c<0){s.rewindTo(o),this.literal(s.pop());break}i=o,t=c>>16,r=(c&$.MAX_BMP)<<16>>16,this.repeat(I.Op.REPEAT,t,r,i,s,e);break}case V.CODES["\\"]:{let o=s.pos();if(s.skip(1),(this.flags&k.PERL_X)!==0&&s.more())switch(s.pop()){case V.CODES.A:this.op(I.Op.BEGIN_TEXT);break e;case V.CODES.b:this.op(I.Op.WORD_BOUNDARY);break e;case V.CODES.B:this.op(I.Op.NO_WORD_BOUNDARY);break e;case V.CODES.C:throw new be(j.ERR_INVALID_ESCAPE,"\\C");case V.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let m=l.codePointAt(d);this.literal(m),d+=U.charCount(m)}break e}case V.CODES.z:this.op(I.Op.END_TEXT);break e;default:s.rewindTo(o)}else s.rewindTo(o);let c=this.newRegexp(I.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new gr;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new gr;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(o),this.reuse(c),this.literal(j.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new be(j.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),r=e.rest();if(r.startsWith("(?P<")||r.startsWith("(?<")){let c=r.charAt(2)==="P"?4:3,u=r.indexOf(">");if(u<0)throw new be(j.ERR_INVALID_NAMED_CAPTURE,r);let l=r.substring(c,u);if(e.skipString(l),e.skip(c+1),!j.isValidCaptureName(l))throw new be(j.ERR_INVALID_NAMED_CAPTURE,r.substring(0,u+1));let B=this.leftParen();if(B.cap=++this.numCap,this.namedGroups[l])throw new be(j.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,o=!1;e:for(;e.more();){let c=e.pop();switch(c){case V.CODES.i:s|=k.FOLD_CASE,o=!0;break;case V.CODES.m:s&=~k.ONE_LINE,o=!0;break;case V.CODES.s:s|=k.DOT_NL,o=!0;break;case V.CODES.U:s|=k.NON_GREEDY,o=!0;break;case V.CODES["-"]:if(i<0)break e;i=-1,s=~s,o=!1;break;case V.CODES[":"]:case V.CODES[")"]:if(i<0){if(!o)break e;s=~s}c===V.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new be(j.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(I.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===I.Op.VERTICAL_BAR&&j.isCharClass(this.stack[e-1])&&j.isCharClass(this.stack[e-3])){let t=this.stack[e-1],r=this.stack[e-3];if(t.op>r.op){let s=r;r=t,t=s,this.stack[e-3]=r}return j.mergeCharClass(r,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],r=this.stack[e-2];if(r.op===I.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=r,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new be(j.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==I.Op.LEFT_PAREN)throw new be(j.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(j.hasCapture(e))throw new be(j.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=I.Op.PLB:t.op=I.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=I.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let r=e.pos();if((this.flags&k.PERL_X)===0||!e.more()||e.pop()!==V.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(r),i=RE.has(s)?RE.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&k.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let r=t.substring(e,this.posixFrom+1).indexOf(":]");r>=0&&(this.posixEnd=e+r)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let r=e.pos(),s=this.posixClassEnd(r+2);if(s<0)return!1;let i=this.wholeRegexp.substring(r,s+2);e.skipString(i);let o=KE.has(i)?KE.get(i):null;if(o===null)throw new be(j.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&k.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let r=e.pos();if((this.flags&k.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===V.CODES.P&&(s=-1),!e.more())throw e.rewindTo(r),new be(j.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==V.CODES["{"])o=U.runeToString(i);else{let B=e.rest(),d=B.indexOf("}");if(d<0)throw e.rewindTo(r),new be(j.ERR_INVALID_CHAR_RANGE,e.rest());o=B.substring(0,d),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===V.CODES["^"]&&(s=0-s,o=o.substring(1));let c=j.unicodeTable(o);if(c===null)throw new be(j.ERR_INVALID_CHAR_RANGE,e.from(r));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&k.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let B=new gr().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let r=this.newRegexp(I.Op.CHAR_CLASS);r.flags=this.flags;let s=new gr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&k.CLASS_NL)===0&&s.appendRange(V.CODES[`
`],V.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==V.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&k.PERL_X)===0&&!o){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new be(j.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=j.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=j.parseClassChar(e,t),l<u)throw new be(j.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&k.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),r.runes=s.toArray(),this.push(r)}},M(j,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),M(j,"ERR_INVALID_CHAR_RANGE","invalid character class range"),M(j,"ERR_INVALID_ESCAPE","invalid escape sequence"),M(j,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),M(j,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),M(j,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),M(j,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),M(j,"ERR_MISSING_BRACKET","missing closing ]"),M(j,"ERR_MISSING_PAREN","missing closing )"),M(j,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),M(j,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),M(j,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),M(j,"ERR_UNEXPECTED_PAREN","unexpected )"),M(j,"ERR_NESTING_DEPTH","expression nests too deeply"),M(j,"ERR_LARGE","expression too large"),M(j,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),M(j,"MAX_HEIGHT",1e3),M(j,"MAX_GROUP_DEPTH",250),M(j,"MAX_SIZE",1398101),M(j,"MAX_RUNES",33554432),M(j,"ANY_TABLE",new C(new Uint32Array([0,$.MAX_RUNE,1]))),M(j,"ASCII_TABLE",new C(new Uint32Array([0,127,1]))),M(j,"ASCII_FOLD_TABLE",new C(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),j),xb=new Int32Array([0,V.CODES[`
`]-1,V.CODES[`
`]+1,$.MAX_RUNE]),zE=new Int32Array([0,$.MAX_RUNE]),nu=class{constructor(n=0,e=new Kt,t=!1){this.i=n,this.out=e,this.nullable=t}},mn,s_=(mn=class{static compileRegexp(e){let t=new mn,r=t.compile(e);return t.prog.patch(r.out,t.newInst(O.MATCH).i),t.prog.start=r.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new mn;if(e.length===0)return t.prog.start=t.newInst(O.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let r=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let o=t.compile(e[i]),c=t.newInst(O.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(o.out,c.i),r.push(o.i)}let s=r[0];for(let i=1;i<r.length;i++){let o=t.newInst(O.ALT),c=t.prog.getInst(o.i);c.out=s,c.arg=r[i],s=o.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new Nb,this.maxInst=iu.MAX_SIZE+mn.FIXED_INSTS,this.newInst(O.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,r)=>this.child(e,t,r),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Uo(`${iu.ERR_LARGE}: the program needs more than ${this.maxInst-mn.FIXED_INSTS} instructions`);return this.prog.addInst(e),new nu(this.prog.numInst()-1,new Kt,!0)}nop(){let e=this.newInst(O.NOP);return e.out=new Kt(e.i<<1,e.i<<1),e}fail(){return new nu}cap(e){let t=this.newInst(O.CAPTURE);return t.out=new Kt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new nu(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let r=this.newInst(O.ALT),s=this.prog.getInst(r.i);return s.out=e.i,s.arg=t.i,r.out=this.prog.append(e.out,t.out),r.nullable=e.nullable||t.nullable,r}loop(e,t){let r=this.newInst(O.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new Kt(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new Kt(r.i<<1|1,r.i<<1|1)),this.prog.patch(e.out,r.i),r}quest(e,t){if(e.i===0)return this.nop();let r=this.newInst(O.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new Kt(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new Kt(r.i<<1|1,r.i<<1|1)),r.out=this.prog.append(r.out,e.out),r}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new nu(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(O.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Kt(t.i<<1,t.i<<1),t}rune(e,t){let r=this.newInst(O.RUNE);r.nullable=!1;let s=this.prog.getInst(r.i);return s.runes=e,t&=k.FOLD_CASE,(e.length!==1||$.simpleFold(e[0])===e[0])&&(t&=~k.FOLD_CASE),s.arg=t,r.out=new Kt(r.i<<1,r.i<<1),(t&k.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=O.RUNE1:e.length===2&&e[0]===0&&e[1]===$.MAX_RUNE?s.op=O.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===V.CODES[`
`]-1&&e[2]===V.CODES[`
`]+1&&e[3]===$.MAX_RUNE&&(s.op=O.RUNE_ANY_NOT_NL),r}lookBehind(e,t){let r=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(O.LB_WRITE);this.prog.getInst(s.i).arg=r;let i=this.rune(zE,0),o=this.star(i,!0),c=this.cat(o,e);this.prog.patch(c.out,s.i);let u=this.newInst(O.LB_CHECK);return this.prog.getInst(u.i).arg=r,this.prog.lbStarts.push(c.i),Math.abs(r)>this.prog.numLb&&(this.prog.numLb=Math.abs(r)),u.out=new Kt(u.i<<1,u.i<<1),u}compile(e){return MB.walk(e,this.walker)}leaf(e){switch(e.op){case I.Op.NO_MATCH:return this.fail();case I.Op.EMPTY_MATCH:return this.nop();case I.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let r of e.runes){let s=this.runeCache.get(r);s===void 0&&(s=new Int32Array([r]),this.runeCache.set(r,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case I.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case I.Op.ANY_CHAR_NOT_NL:return this.rune(xb,0);case I.Op.ANY_CHAR:return this.rune(zE,0);case I.Op.BEGIN_LINE:return this.empty(U.EMPTY_BEGIN_LINE);case I.Op.END_LINE:return this.empty(U.EMPTY_END_LINE);case I.Op.BEGIN_TEXT:return this.empty(U.EMPTY_BEGIN_TEXT);case I.Op.END_TEXT:return this.empty(U.EMPTY_END_TEXT);case I.Op.WORD_BOUNDARY:return this.empty(U.EMPTY_WORD_BOUNDARY);case I.Op.NO_WORD_BOUNDARY:return this.empty(U.EMPTY_NO_WORD_BOUNDARY);case I.Op.CONCAT:case I.Op.ALTERNATE:return this.nop();default:throw new Uo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{result:void 0,sub:null};case I.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Uo("regexp: unhandled case in compile")}}child(e,t,r){e.op===I.Op.CONCAT?t.f=t.f===null?r:this.cat(t.f,r):e.op===I.Op.ALTERNATE?t.f=t.f===null?r:this.alt(t.f,r):t.sub=r}leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:return this.lookBehind(t.sub,e.lb);case I.Op.CAPTURE:{let r=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),r)}case I.Op.STAR:return this.star(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.PLUS:return this.plus(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.QUEST:return this.quest(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.CONCAT:case I.Op.ALTERNATE:return t.f;default:throw new Uo("regexp: unhandled case in compile")}}},M(mn,"FIXED_INSTS",2),mn),He,i_=(He=class{static simplify(e){return e===null?null:MB.walk(e,He.WALKER)}static leaf(e){if(e.op===I.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new I(I.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===$.MAX_RUNE)return new I(I.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES[`
`]-1&&e.runes[2]===V.CODES[`
`]+1&&e.runes[3]===$.MAX_RUNE)return new I(I.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{result:void 0,subs:null,sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case I.Op.REPEAT:return e.min===0&&e.max===0?{result:new I(I.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,r,s){if(t.subs===null){t.sub=r;return}if(r!==e.subs[s]&&(t.changed=!0),e.op===I.Op.CONCAT){if(r.op===I.Op.NO_MATCH){t.result=new I(I.Op.NO_MATCH);return}if(r.op===I.Op.EMPTY_MATCH){t.changed=!0;return}if(r.op===I.Op.CONCAT){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}else{if(r.op===I.Op.NO_MATCH){t.changed=!0;return}if(r.op===I.Op.ALTERNATE){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}t.subs.push(r)}static leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:{let r=t.sub;if(r!==e.subs[0]){let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[r],s}return e}case I.Op.CONCAT:case I.Op.ALTERNATE:if(t.changed){let r=t.subs;if(r.length===0)return new I(e.op===I.Op.CONCAT?I.Op.EMPTY_MATCH:I.Op.NO_MATCH);if(r.length===1)return r[0];let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=r,s}return e;case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return He.simplify1(e.op,e.flags,t.sub,e);case I.Op.REPEAT:return He.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return He.simplify1(I.Op.STAR,e.flags,t,null);if(e.min===1)return He.simplify1(I.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(He.simplify1(I.Op.PLUS,e.flags,t,null)),He.concat(s)}if(e.min===1&&e.max===1)return t;let r=null;if(e.min>0){r=[];for(let s=0;s<e.min;s++)r.push(t)}if(e.max>e.min){let s=He.simplify1(I.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=He.simplify1(I.Op.QUEST,e.flags,He.concat([t,s]),null);if(r===null)return s;r.push(s)}return r!==null?He.concat(r):new I(I.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===I.Op.NO_MATCH)return new I(I.Op.NO_MATCH);if(i.op!==I.Op.EMPTY_MATCH){if(i.op===I.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new I(I.Op.EMPTY_MATCH);if(t.length===1)return t[0];let r=new I(I.Op.CONCAT);return r.subs=t,r}static simplify1(e,t,r,s){if(r.op===I.Op.EMPTY_MATCH)return r;if(r.op===I.Op.NO_MATCH)return e===I.Op.PLUS?r:new I(I.Op.EMPTY_MATCH);if(e===r.op&&(t&k.NON_GREEDY)===(r.flags&k.NON_GREEDY))return r;if(s!==null&&s.op===e&&(s.flags&k.NON_GREEDY)===(t&k.NON_GREEDY)&&r===s.subs[0])return s;let i=new I(e);return i.flags=t,i.subs=[r],i}},M(He,"WALKER",{leaf:e=>He.leaf(e),enter:e=>He.enter(e),child:(e,t,r,s)=>He.child(e,t,r,s),leave:(e,t)=>He.leave(e,t)}),He),Fb=class rs{static initTest(e){let t=rs.compile(e),r=new rs(t.expr,t.prog,t.numSubexp,t.longest);return r.cond=t.cond,r.prefix=t.prefix,r.prefixUTF8=t.prefixUTF8,r.prefixComplete=t.prefixComplete,r.prefixRune=t.prefixRune,r.prefilter=t.prefilter,r.namedGroups=t.namedGroups,r}static compile(e){return rs.compileImpl(e,k.PERL,!1)}static compilePOSIX(e){return rs.compileImpl(e,k.POSIX,!0)}static compileImpl(e,t,r){let s=iu.parse(e,t),i=s.maxCap(),o=s.namedGroups,c=Pb.build(s);s=i_.simplify(s);let u=s_.compileRegexp(s),l=new rs(e,u,i,r);l.prefilter=c.type===Be.Type.NONE?null:c;let[B,d]=u.prefix();return l.prefixComplete=B,l.prefix=d,l.prefixUTF8=U.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=o,l}static match(e,t){return rs.compile(e).match(t)}constructor(e,t,r=0,s=0){this.expr=e,this.prog=t,this.numSubexp=r,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=LB.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new VB(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,r,s){if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1,c=e.prefixLength(this);if(r===k.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,o=i+c}else if(r===k.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,o=c}else if(r===k.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=c}else if(r===k.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,o=t+c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=o,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new Eb(this.prog):null}createPrefilterState(){return this.prefilter!==null?new Rb(this.prefilter.slots):null}executeEngine(e,t,r,s,i=null,o=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,r,s);if(this.prefilter!==null&&r===k.UNANCHORED&&(t===0||o!==null)&&!this.prefilter.eval(e,t,o))return null;if(this.onepass!==null)return LB.execute(this,e,t,r,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=tu.maxBitStateLen(this.prog)?tu.execute(this,e,t,r,s):this.doExecuteNFA(e,t,r,s,i);if(this.prog.numLb===0){let c=this.dfa.match(e,t,r);if(c!==null)return c?[]:null;if(e.endPos()<=tu.maxBitStateLen(this.prog))return tu.execute(this,e,t,r,s)}return this.doExecuteNFA(e,t,r,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,r,s,i=null){let o=this.get();o||(o=n_.fromRE2(this)),o.init(s);let c=o.match(e,t,r,i)?o.submatches():null;return this.put(o),c}match(e){return this.executeEngine(ve.fromUTF16(e),0,k.UNANCHORED,0)!==null}matchWithGroup(e,t,r,s,i,o=null){return e instanceof as||(U.isByteArray(e)?e=ss.utf8(e):e=ss.utf16(e)),this.matchMachineInput(e,t,r,s,i,o)}submatches(e,t,r,s,i,o,c=null){let u=e.isUTF16Encoding()?ve.fromUTF16(e.asCharSequence(),0,r,s):ve.fromUTF8(e.asBytes(),0,r,s),l=i===k.ANCHOR_BOTH?i:k.ANCHOR_POS;return this.executeEngine(u,t,l,2*o,c)}matchMachineInput(e,t,r,s,i,o=null,c=null){if(t>r)return[!1,null];let u=e.isUTF16Encoding()?ve.fromUTF16(e.asCharSequence(),0,r):ve.fromUTF8(e.asBytes(),0,r),l=this.executeEngine(u,t,s,2*i,o,c);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(ve.fromUTF8(e),0,k.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,r){let s=0,i=0,o="",c=ve.fromUTF16(e),u=this.createLookbehindState(),l=this.createPrefilterState(),B=0;for(;i<=e.length;){let d=this.executeEngine(c,i,k.UNANCHORED,2,u,l);if(d===null||d.length===0)break;o+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(o+=t(e.substring(d[0],d[1])),B++),s=d[1];let m=c.step(i)&7;if(i+m>d[1]?i+=m:i+1>d[1]?i++:i=d[1],B>=r)break}return o+=e.substring(s),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let r=new Array(t).fill(-1);for(let s=0;s<e.length;s++)r[s]=e[s];e=r}return e}allMatches(e,t,r=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let o=0,c=0,u=-1,l=this.createLookbehindState(),B=this.createPrefilterState();for(;c<t&&o<=i;){let d=this.executeEngine(e,o,k.UNANCHORED,this.prog.numCap,l,B);if(d===null||d.length===0)break;let m=!0;if(d[1]===o){d[0]===u&&(m=!1);let w=e.step(o);w<0?o=i+1:o+=w&7}else o=d[1];u=d[1],m&&(s.push(r(this.pad(d))),c++)}return s}findUTF8(e){let t=this.executeEngine(ve.fromUTF8(e),0,k.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(ve.fromUTF8(e),0,k.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(ve.fromUTF16(e),0,k.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(ve.fromUTF16(e),0,k.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(ve.fromUTF8(e),0,k.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.slice(t[2*s],t[2*s+1]));return r}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(ve.fromUTF8(e),0,k.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(ve.fromUTF16(e),0,k.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.substring(t[2*s],t[2*s+1]));return r}findSubmatchIndex(e){return this.pad(this.executeEngine(ve.fromUTF16(e),0,k.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let r=this.allMatches(ve.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return r.length===0?null:r}findAllUTF8Index(e,t){let r=this.allMatches(ve.fromUTF8(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAll(e,t){let r=this.allMatches(ve.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return r.length===0?null:r}findAllIndex(e,t){let r=this.allMatches(ve.fromUTF16(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAllUTF8Submatch(e,t){let r=this.allMatches(ve.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.slice(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllUTF8SubmatchIndex(e,t){let r=this.allMatches(ve.fromUTF8(e),t);return r.length===0?null:r}findAllSubmatch(e,t){let r=this.allMatches(ve.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.substring(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllSubmatchIndex(e,t){let r=this.allMatches(ve.fromUTF16(e),t);return r.length===0?null:r}},St,iN=(St=class{constructor(e=St.UNANCHORED,t=0,r=8388608){if(![St.UNANCHORED,St.ANCHOR_START,St.ANCHOR_BOTH].includes(e))throw new ZE("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(U.checkFlags(t),typeof r!="number"||Number.isNaN(r)||r<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof r=="number"?r:U.typeName(r)}`);this.anchor=e,this.jsFlags=t,this.maxMem=r;let s=k.PERL;(t&ot.DISABLE_UNICODE_GROUPS)!==0&&(s&=~k.UNICODE_GROUPS),(t&ot.LOOKBEHINDS)!==0&&(s|=k.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Uo("Cannot add patterns after compile");U.checkPattern(e),e=U.toText(e);let t=e;(this.jsFlags&ot.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&ot.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&ot.MULTILINE)!==0&&(t=`(?m)${t}`);let r=iu.parse(t,this.re2Flags);return this.regexps.push(i_.simplify(r)),this.regexps.length-1}compile(){this.prog||(this.prog=s_.compileSet(this.regexps),this.dfa=new VB(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=U.isByteArray(e)?ve.fromUTF8(e):ve.fromUTF16(e),r=k.UNANCHORED;this.anchor===St.ANCHOR_START?r=k.ANCHOR_START:this.anchor===St.ANCHOR_BOTH&&(r=k.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,r);if(s!==null)return s;let i=n_.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,r)}},M(St,"UNANCHORED",k.UNANCHORED),M(St,"ANCHOR_START",k.ANCHOR_START),M(St,"ANCHOR_BOTH",k.ANCHOR_BOTH),St),o_=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],Lb=n=>{let e=[],t=0;for(let[r,s]of n)r>t&&e.push([t,r-1]),t=s+1;return t<=$.MAX_RUNE&&e.push([t,$.MAX_RUNE]),e},ru=n=>`\\x{${n.toString(16).toUpperCase()}}`,a_=n=>n.map(([e,t])=>e===t?ru(e):`${ru(e)}-${ru(t)}`).join(""),WE=a_(o_),kb=a_(Lb(o_)),Vb="[^\\n\\r\\x{2028}\\x{2029}]",Mb="unsupported named backreference",QE="unsupported class set syntax of the v flag",Ub=class Mn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let r=t+2;r<t+6;r++)if(!Mn.isHexadecimal(e[r]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,r){let s=r,i=!0;for(let o=t;o<e.length;o++){let c=e[o];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return r}static translate(e){let t="",r=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),r=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!U.isString(e))return e;e=U.toText(e);let o="",c=!1,u=e.length;u===0&&(o="(?:)",c=!0);let l=!1,B=0,d=[],m=!1,w=null,p=0;for(;p<u;){let P=e[p];if(P==="\\"){if(p+1<u)switch(P=e[p+1],P){case"\\":o+="\\\\",p+=2;continue;case"c":if(p+2<u){let K=e[p+2].charCodeAt(0);if(K>=65&&K<=90||K>=97&&K<=122){let se=K%32;o+="\\x",o+=(se>>4).toString(16).toUpperCase(),o+=(se&15).toString(16).toUpperCase(),p+=3,c=!0;continue}}o+="c",p+=2,c=!0;continue;case"u":if(p+2<u)if(e[p+2]==="{"){let K=p+3,se=!1,Ee=!1;for(;K<u;){let le=e[K];if(le==="}"){Ee=!0;break}if(!Mn.isHexadecimal(le))break;se=!0,K++}if(Ee&&se){o+="\\x",p+=2,c=!0;continue}}else{let K=Mn.unicodeEscapeAt(e,p);if(K>=0){let se=K>=55296&&K<=56319?Mn.unicodeEscapeAt(e,p+6):-1;se>=56320&&se<=57343?(o+=ru((K-55296<<10)+(se-56320)+65536),p+=12):(o+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),c=!0;continue}}o+="u",p+=2,c=!0;continue;case"x":{let K=!1;if(p+2<u&&e[p+2]==="{"){let se=p+3,Ee=!1,le=!1;for(;se<u;){let T=e[se];if(T==="}"){le=!0;break}if(!Mn.isHexadecimal(T))break;Ee=!0,se++}le&&Ee&&(K=!0)}else p+3<u&&Mn.isHexadecimal(e[p+2])&&Mn.isHexadecimal(e[p+3])&&(K=!0);K?(o+="\\x",p+=2):(o+="x",p+=2,c=!0);continue}case"s":case"S":{l?(o+=P==="s"?WE:kb,p+=2,e[p]==="-"&&!i&&(o+="\\-",p+=1)):(o+=(P==="s"?"[":"[^")+WE+"]",p+=2),c=!0;continue}case"k":if(!l&&w===null){let K=e[p+2]==="<"?e.indexOf(">",p+3):-1;w=K<0?"\\k":e.substring(p,K+1)}o+="k",p+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+P,p+=2;continue;default:{if(P==="q"&&l&&i)throw new be(QE,e.substring(B));let K=e.codePointAt(p+1);if(K>=48&&K<=57||K>=65&&K<=90||K>=97&&K<=122){let se=U.charCount(K);o+=e.substring(p+1,p+1+se),p+=se+1,c=!0}else{o+="\\";let se=U.charCount(K);o+=e.substring(p+1,p+1+se),p+=se+1}continue}}}else if(P==="/"){o+="\\/",p+=1,c=!0;continue}else if(P==="."&&!l&&r&&!s){o+=Vb,p+=1,c=!0;continue}else{if(l&&i&&(P==="["||(P==="-"||P==="&")&&e[p+1]===P))throw new be(QE,e.substring(B));if(l&&P==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){o+="\\-",p+=1,c=!0;continue}else if(P==="["){if(!l&&e[p+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",p+=2,c=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){o+="[\\x00-\\x{10FFFF}]",p+=3,c=!0;continue}l||(B=p),l=!0}else if(P==="]")l=!1;else if(!l&&P==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<u&&!"=!>)".includes(e[p+3])){m=!0,o+="(?P<",p+=3,c=!0;continue}s=Mn.dotAllInGroup(e,p+2,s)}}else!l&&P===")"&&d.length>0&&(s=d.pop())}let G=e.codePointAt(p),W=U.charCount(G);o+=e.substring(p,p+W),p+=W}if(m&&w!==null)throw new be(Mb,w);let S=c?o:e;return t.length>0?`(?${t})${S}`:S}},$E=(n,e)=>{let t=n.matchArray();return t.index=n.start(0),t.input=e,t.groups=n.namedGroupsObject(),t},Je,ou=(Je=class{static quote(e){return U.quoteMeta(e)}static quoteReplacement(e,t=!1){return yE.quoteReplacement(e,t)}static translateRegExp(e){return Ub.translate(e)}static compile(e,t=0){U.checkPattern(e),U.checkFlags(t),e=U.toText(e);let r=e;(t&Je.CASE_INSENSITIVE)!==0&&(r=`(?i)${r}`),(t&Je.DOTALL)!==0&&(r=`(?s)${r}`),(t&Je.MULTILINE)!==0&&(r=`(?m)${r}`);let s=k.PERL;(t&Je.DISABLE_UNICODE_GROUPS)!==0&&(s&=~k.UNICODE_GROUPS),(t&Je.LOOKBEHINDS)!==0&&(s|=k.LOOKBEHIND);let i=new Je(e,t);return i.re2Input=Fb.compileImpl(r,s,(t&Je.LONGEST_MATCH)!==0),i}static matches(e,t){return Je.compile(e).testExact(t)}static initTest(e,t,r){if(e==null)throw new Error("pattern is null");if(r==null)throw new Error("re2 is null");let s=new Je(e,t);return s.re2Input=r,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return U.isByteArray(e)&&(e=ss.utf8(e)),new yE(this,e)}test(e){return U.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=U.isByteArray(e)?ve.fromUTF8(e):ve.fromUTF16(e);return this.re2Input.executeEngine(t,0,k.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?$E(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:U.typeName(t)}`);let r=this.matcher(e),s=[],i=0,o=0;for(;r.find();){if(o===0&&r.end()===0){o=r.end();continue}if(t>0&&s.length===t-1)break;if(o===r.start()){if(t===0){i+=1,o=r.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.start())),o=r.end()}if(t===0&&o!==r.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.inputLength()))}return(t!==0||s.length===0&&!(o===r.inputLength()&&o>0))&&s.push(r.substring(o,r.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield $E(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}},M(Je,"CASE_INSENSITIVE",ot.CASE_INSENSITIVE),M(Je,"DOTALL",ot.DOTALL),M(Je,"MULTILINE",ot.MULTILINE),M(Je,"DISABLE_UNICODE_GROUPS",ot.DISABLE_UNICODE_GROUPS),M(Je,"LONGEST_MATCH",ot.LONGEST_MATCH),M(Je,"LOOKBEHINDS",ot.LOOKBEHINDS),Je);/**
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
 */var ki="13.5.0";function z_(n){ki=n}/**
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
 */var ds=new hr("@firebase/firestore");function ei(){return ds.logLevel}function Y(n,...e){if(ds.logLevel<=ge.DEBUG){let t=e.map(Gp);ds.debug(`Firestore (${ki}): ${n}`,...t)}}function zn(n,...e){if(ds.logLevel<=ge.ERROR){let t=e.map(Gp);ds.error(`Firestore (${ki}): ${n}`,...t)}}function Yt(n,...e){if(ds.logLevel<=ge.WARN){let t=e.map(Gp);ds.warn(`Firestore (${ki}): ${n}`,...t)}}function Gp(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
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
 */function te(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,W_(n,r,t)}function W_(n,e,t){let r=`FIRESTORE (${ki}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw zn(r),new Error(r)}function ee(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||W_(e,s,r)}function ce(n,e){return n}/**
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
 */function Gb(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */var ui=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let s=Gb(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}};function de(n,e){return n<e?-1:n>e?1:0}function Zo(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let s=n.charAt(r),i=e.charAt(r);if(s!==i)return UB(s)===UB(i)?de(s,i):UB(s)?1:-1}return de(n.length,e.length)}var Hb=55296,qb=57343;function UB(n){let e=n.charCodeAt(0);return e>=Hb&&e<=qb}function li(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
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
 */var Ve=class n{constructor(e,t){this.comparator=e,this.root=t||wn.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,wn.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,wn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ii(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ii(this.root,e,this.comparator,!1)}getReverseIterator(){return new ii(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ii(this.root,e,this.comparator,!0)}},ii=class{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},wn=class n{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??n.RED,this.left=s??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new n(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this,i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return n.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw te(43730,{key:this.key,value:this.value});if(this.right.isRed())throw te(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw te(27949);return e+(this.isRed()?0:1)}};wn.EMPTY=null,wn.RED=!0,wn.BLACK=!1;wn.EMPTY=new class{constructor(){this.size=0}get key(){throw te(57766)}get value(){throw te(16141)}get color(){throw te(16727)}get left(){throw te(29726)}get right(){throw te(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new wn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Ze=class n{constructor(e){this.comparator=e,this.data=new Ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new gu(this.data.getIterator())}getIteratorFrom(e){return new gu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},gu=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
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
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},q=class extends At{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var Cn="__name__",mu=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&te(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&te(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let s=0;s<r;s++){let i=n.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return de(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),s=n.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?n.extractNumericId(e).compare(n.extractNumericId(t)):Zo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return kn.fromString(e.substring(4,e.length-2))}},Te=class n extends mu{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new q(F.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new n(t)}static emptyPath(){return new n([])}},jb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Pt=class ti extends mu{construct(e,t,r){return new ti(e,t,r)}static isValidIdentifier(e){return jb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ti.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Cn}static keyField(){return new ti([Cn])}static fromServerFormat(e){let t=[],r="",s=0,i=()=>{if(r.length===0)throw new q(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new q(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new q(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new q(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ti(t)}static emptyPath(){return new ti([])}};/**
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
 */var Qt=class n{constructor(e){this.fields=e,e.sort(Pt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ze(Pt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return li(this.fields,e.fields,(t,r)=>t.isEqual(r))}};/**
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
 */function ps(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Fr(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Q_(n,e){let t=[];for(let r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function $_(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */var ne=class n{constructor(e){this.path=e}static fromPath(e){return new n(Te.fromString(e))}static fromName(e){return new n(Te.fromString(e).popFirst(5))}static empty(){return new n(Te.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Te.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Te.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Te(e.slice()))}};/**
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
 */function Y_(n,e,t){if(!t)throw new q(F.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function X_(n,e,t,r){if(e===!0&&r===!0)throw new q(F.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function c_(n){if(!ne.isDocumentKey(n))throw new q(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function u_(n){if(ne.isDocumentKey(n))throw new q(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Sa(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ra(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":te(12329,{type:typeof n})}function It(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new q(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ra(n);throw new q(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function Z_(n,e){if(e<=0)throw new q(F.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function Ke(n,e){let t={typeString:n};return e&&(t.value=e),t}function Pa(n,e){if(!Sa(n))throw new q(F.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0,o=e[r].optional;if(!(r in n)){if(o)continue;t=`JSON missing required field: '${r}'`;break}let c=n[r];if(s&&typeof c!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new q(F.INVALID_ARGUMENT,t);return!0}/**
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
 */var l_=-62135596800,h_=1e6,Le=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*h_);return new n(t,r)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new q(F.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,r;if(e>=0n)t=Number(e/1000000000n),r=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),r=0):(t=Number(e/1000000000n-1n),r=Number(s+1000000000n))}return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<l_)throw new q(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/h_}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new q(F.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?de(this.nanoseconds,e.nanoseconds):de(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Pa(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-l_;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Le._jsonSchemaVersion="firestore/timestamp/1.0",Le._jsonSchema={type:Ke("string",Le._jsonSchemaVersion),seconds:Ke("number"),nanoseconds:Ke("number")};/**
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
 */var Cu=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var ke=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Cu("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return de(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ke.EMPTY_BYTE_STRING=new ke("");var Kb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Wn(n){if(ee(!!n,39018),typeof n=="string"){let e=0,t=Kb.exec(n);if(ee(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Oe(n.seconds),nanos:Oe(n.nanos)}}function Oe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function un(n){return typeof n=="string"?ke.fromBase64String(n):ke.fromUint8Array(n)}/**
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
 */var ey="server_timestamp",ty="__type__",ny="__previous_value__",ry="__local_write_time__";function Na(n){return(n?.mapValue?.fields||{})[ty]?.stringValue===ey}function Oa(n){let e=n.mapValue.fields[ny];return Na(e)?Oa(e):e}function hi(n){let e=Wn(n.mapValue.fields[ry].timestampValue);return new Le(e.seconds,e.nanos)}/**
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
 */var zB=class{constructor(e,t,r,s,i,o,c,u,l,B,d,m,w){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=d,this._customHeaders=m,this.grpcFlowControlWindow=w}},Eu="(default)",ea=class n{constructor(e,t){this.projectId=e,this.database=t||Eu}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Eu}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function sy(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new q(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ea(n.options.projectId,e)}/**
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
 */var qe=class n{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let r=new n;return r.parse(e,t),r}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let r=this.I,s=this.V(e,r);if(s==0&&this.isEmpty(r)||(t+=s)<n.m)return;if(t>n.p)return void(this.exponent=Number(n.S));let i=this.v(t,r);this.D(t,i,r)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let r=0;for(;r<e.length&&e[r]==0;)r+=1;if(r==e.length)return 0;let s=-r;if(e.length-r>n.C){let i=e[n.C]>=5,o=new Array(n.C).fill(0);for(let c=0;c<n.C;c++)o[c]=e[c+r];i&&(s+=this.F(o)),e=o,r=0}for(let i=e.length-1;i>=r;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let r=0;r<t;r++){let s=e[r]%10n;e[r]=e[r]/10n,r+1<t&&(e[r+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let r=t[0]<<31n|t[1]>>1n,s=Number(r)/n.M;return Math.floor(Number(e)*n.N+this.log2(s))}log2(e){return n.B*Math.log(e)}D(e,t,r){let s=this.h;this.L(-t,s);let i=this.R;this.$(r,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=n.q)<=0||(t+=this.K(i),BigInt(t)>=n.S?this.exponent=Number(n.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(n.G[0],t);let r=n.G;e<0&&(e=-e,r=n.j);let s=n.H,i=32,o=!0;for(;e>0;)e>=s&&(o?(this.W(r[i],t),o=!1):this.J(t,r[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let r=0;r<t.length;r++)t[r]=e[r]}J(e,t,r){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,r),r[0]=e[0]+t[0]+BigInt(s)}Y(e,t,r){for(let s=0;s<r.length;s++)r[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];r[i+s+1]=r[i+s+1]+(o&n.te)&0xffffffffffffffffn,r[i+s]=r[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)r[s-1]=r[s-1]+(r[s]>>32n)&0xffffffffffffffffn,r[s]&=n.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,r){for(let o=0;o<r.length;o++)r[o]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let o=i-1;o>=0;o--)for(let c=i-1;c>=0;c--){let u=e[o]*s[c];r[c+o+1]=r[c+o+1]+(u&n.te)&0xffffffffffffffffn,r[c+o]=r[c+o]+(u>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=n.te}U(e){let t=e.length-1;e[0]&=n.te,e[t]*=10n;for(let r=t-1;r>=0;r--)e[r]=10n*e[r]+(e[r+1]>>32n)&0xffffffffffffffffn,e[r+1]&=n.te}k(e){let t=31-n.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&n._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.te,t[2]=e[2]>>32n,t[3]=e[2]&n.te,t[4]=e[3]>>32n,t[5]=e[3]&n.te}ie(e,t){let r=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=r+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<s&n.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let o=1;o<r;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&n.te|e[o+1]>>s);e[r]=e[r]<<i&n.te}}se(e,t,r){let s=t;e[s]=e[s]+r&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&n._e)!=0n;i--)e[i]&=n.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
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
 */var nt,oi,WB,hu,Bu,Ko;qe.C=59,qe.p=646456993,qe.m=-646457032,qe.M=0xccccccccccccd00,qe.oe=0x8000000000000000n,qe.H=2147483648,qe.te=0x00000000ffffffffn,qe._e=0xffffffff00000000n,qe.N=Math.log(10)/Math.log(2),qe.B=1/Math.log(2),qe.q=2147483647,qe.S=0xffffffffn,qe.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],qe.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Re=class n{constructor(e,t,r,s){this.negative=e,this.ae=t,this.u=r,this.l=s}exponent(){return this.ae-qe.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===tt(n,nt,"f",oi)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===tt(n,nt,"f",oi)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,r;if(this.negative){if(!e.negative)return-1;t=1,r=-1}else{if(e.negative)return 1;t=-1,r=1}return this.ae<e.ae?t:this.ae>e.ae?r:this.u<e.u?t:this.u>e.u?r:this.l<e.l?t:this.l>e.l?r:0}debug(){return(this.negative?"+":"-")+tt(n,nt,"m",WB).call(n,this.u)+tt(n,nt,"m",WB).call(n,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.le:n.Ee;if(e===0)return Math.sign(1/e)>0?n.he:n.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let r=t.getBigUint64(0),s=BigInt.asUintN(64,r<<12n),i=2047&Number(r>>52n);if(i===0){let o=qe.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new n(e<0,tt(n,nt,"m",Ko).call(n,i-1023),s,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.le;if(e==="Infinity"||e==="+Infinity")return n.Ee;let t=new Array(e.length).fill(0),r=0,s=0,i=0,o=!1;for(e[r]==="-"?(o=!0,r++):e[r]==="+"&&r++;tt(n,nt,"m",hu).call(n,e,r);)t[s++]=tt(n,nt,"m",Bu).call(n,e,r++);if(e[r]==="."){let u=++r;for(;tt(n,nt,"m",hu).call(n,e,r);)t[s++]=tt(n,nt,"m",Bu).call(n,e,r++);i=u-r}if(e[r]==="e"||e[r]==="E"){let u=0;r++;let l=1;e[r]==="-"?(l=-1,r++):e[r]==="+"&&r++;let B=r;for(;tt(n,nt,"m",hu).call(n,e,r);)if(u=10*u+tt(n,nt,"m",Bu).call(n,e,r++),r-B>9)throw new Error("Exponent too large "+e);if(r===B)throw new Error("Invalid number "+e);i+=u*l}if(s===0||r!==e.length)throw new Error("Invalid number "+e);let c=qe.A(t.slice(0,s),i);return new n(o,c.exponent,c.u,c.l)}};nt=Re,WB=function(e){return e.toString(16).padStart(16,"0")},hu=function(e,t){let r=e.codePointAt(t);return r!==void 0&&r>=48&&r<=57},Bu=function(e,t){return e.codePointAt(t)-48},Ko=function(e){return e+qe.q},oi={value:Number(qe.S)},Re.he=new Re(!1,0,0n,0n),Re.Te=new Re(!0,0,0n,0n),Re.NaN=new Re(!1,tt(Re,nt,"f",oi),1n<<63n,0n),Re.le=new Re(!0,tt(Re,nt,"f",oi),0n,0n),Re.Ee=new Re(!1,tt(Re,nt,"f",oi),0n,0n),new Re(!0,tt(Re,nt,"m",Ko).call(Re,63),0n,0n),new Re(!1,tt(Re,nt,"m",Ko).call(Re,0),0n,0n),new Re(!0,tt(Re,nt,"m",Ko).call(Re,0),0n,0n);/**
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
 */var Hp=-1;function xa(n){return n==null}function Bi(n){return n===0&&1/n==-1/0}function Jb(n){return typeof n=="number"&&Number.isInteger(n)&&!Bi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function iy(n){return typeof n=="string"}/**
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
 */var cl="__type__",ul="__vector__",gs="value",zb="server_timestamp",qp="__min__",Fa="__max__",En="__regex__",fi="pattern",di="options",ms="__oid__",Lr="__int__",Qn="__decimal128__",Gn="__request_timestamp__",ta="seconds",na="increment",pi="__binary__",gi={nullValue:"NULL_VALUE"},au={mapValue:{fields:{__type__:{stringValue:Fa}}}},WN={mapValue:{fields:{[cl]:{stringValue:ul},[gs]:{arrayValue:{}}}}},QN={mapValue:{fields:{[qp]:{nullValue:"NULL_VALUE"}}}},$N={mapValue:{fields:{[Fa]:{nullValue:"NULL_VALUE"}}}},YN={mapValue:{fields:{[ms]:{stringValue:""}}}},XN={mapValue:{fields:{[Gn]:{mapValue:{fields:{[ta]:{integerValue:0},[na]:{integerValue:0}}}}}}},ZN={mapValue:{fields:{[En]:{mapValue:{fields:{[fi]:{stringValue:""},[di]:{stringValue:""}}}}}}},Ce,zt;(zt=Ce||(Ce={})).Pe="regexValue",zt.Ie="bsonObjectIdValue",zt.Re="int32Value",zt.Ae="decimal128Value",zt.Ve="bsonTimestampValue",zt.de="bsonBinaryValue",zt.fe="minKeyValue",zt.me="maxKeyValue",zt.pe="maxValue",zt.ge="vectorValue",zt.ye="serverTimestampValue",zt.we="regularMapValue";var B_={[ul]:Ce.ge,[Fa]:Ce.pe,[zb]:Ce.ye},oy={[En]:Ce.Pe,[ms]:Ce.Ie,[Lr]:Ce.Re,[Qn]:Ce.Ae,[Gn]:Ce.Ve,[pi]:Ce.de,[qp]:Ce.fe,[Fa]:Ce.me},Wb=new Set(Object.values(oy)),Nt={booleanValue:!0},st={booleanValue:!1};function Qe(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return te(28295,{value:n});switch(jp(n)){case Ce.ye:return 6;case Ce.pe:return 9007199254740991;case Ce.ge:return 14;case Ce.Pe:return 12;case Ce.Ie:return 10;case Ce.Re:case Ce.Ae:return 3;case Ce.Ve:return 5;case Ce.de:return 8;case Ce.fe:return 1;case Ce.me:return 16;default:return 15}}function Xt(n,e,t){if(n===e)return!0;let r=Qe(n);if(r!==Qe(e))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return hi(n).isEqual(hi(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let c=Wn(i.timestampValue),u=Wn(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(i,o){return ly(i,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(i,o){return Oe(i.geoPointValue.latitude)===Oe(o.geoPointValue.latitude)&&Oe(i.geoPointValue.longitude)===Oe(o.geoPointValue.longitude)})(n,e);case 3:return(function(i,o,c){if(Zt(i)&&Zt(o))return cy(i,o)===0;if("integerValue"in i&&"integerValue"in o||Ir(i)&&Ir(o))return sa(i)===sa(o);let u,l;if("doubleValue"in i&&"doubleValue"in o)u=Oe(i.doubleValue),l=Oe(o.doubleValue);else{if(!c?.be)return!1;u=Oe(i.integerValue??i.doubleValue),l=Oe(o.integerValue??o.doubleValue)}return u===l?!!c?.Se||Bi(u)===Bi(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(n,e,t);case 13:return li(n.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Xt(s,i,t));case 14:case 15:return(function(i,o,c){let u=i.mapValue.fields||{},l=o.mapValue.fields||{};if(ps(u)!==ps(l))return!1;for(let B in u)if(u.hasOwnProperty(B)&&(l[B]===void 0||!Xt(u[B],l[B],c)))return!1;return!0})(n,e,t);case 5:return uy(n,e)===0;case 12:return hy(n,e)===0;case 10:return By(n,e)===0;default:return te(52216,{left:n})}}function ra(n,e){return(n.values||[]).find(t=>Xt(t,e))!==void 0}function Ot(n,e){if(n===e)return 0;let t=Qe(n),r=Qe(e);if(t!==r)return de(t,r);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return de(n.booleanValue,e.booleanValue);case 3:return ia(n,e);case 4:return d_(n.timestampValue,e.timestampValue);case 6:return d_(hi(n),hi(e));case 7:return Zo(n.stringValue,e.stringValue);case 8:return ly(n,e);case 9:return(function(i,o){let c=i.split("/"),u=o.split("/");for(let l=0;l<c.length&&l<u.length;l++){let B=de(c[l],u[l]);if(B!==0)return B}return de(c.length,u.length)})(n.referenceValue,e.referenceValue);case 11:return(function(i,o){let c=de(Oe(i.latitude),Oe(o.latitude));return c!==0?c:de(Oe(i.longitude),Oe(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return p_(n.arrayValue,e.arrayValue);case 14:return(function(i,o){let c=i.fields||{},u=o.fields||{},l=c[gs]?.arrayValue,B=u[gs]?.arrayValue,d=de(l?.values?.length||0,B?.values?.length||0);return d!==0?d:p_(l,B)})(n.mapValue,e.mapValue);case 15:return(function(i,o){if(i===au.mapValue&&o===au.mapValue)return 0;if(i===au.mapValue)return 1;if(o===au.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=o.fields||{},B=Object.keys(l);u.sort(),B.sort();for(let d=0;d<u.length&&d<B.length;++d){let m=Zo(u[d],B[d]);if(m!==0)return m;let w=Ot(c[u[d]],l[B[d]]);if(w!==0)return w}return de(u.length,B.length)})(n.mapValue,e.mapValue);case 5:return uy(n,e);case 12:return hy(n,e);case 10:return By(n,e);default:throw te(23264,{ve:t})}}function sa(n){let e;return e=Ir(n)?n.mapValue.fields[Lr].integerValue:n.integerValue||n.doubleValue,Oe(e)}function ay(n){return n.mapValue.fields[Qn].stringValue}function ia(n,e){if(Zt(n)||Zt(e))return cy(n,e);let t=sa(n),r=sa(e);return isNaN(t)?isNaN(r)?0:-1:isNaN(r)?1:de(t,r)}function cy(n,e){let t=f_(n),r=f_(e);return t.ue()&&r.ue()?0:t.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:t.compareTo(r)}function f_(n){return Zt(n)?Re.fromString(ay(n)):Re.fromNumber(sa(n))}function d_(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return de(n,e);let t=Wn(n),r=Wn(e),s=de(t.seconds,r.seconds);return s!==0?s:de(t.nanos,r.nanos)}function p_(n,e){let t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){let i=Ot(t[s],r[s]);if(i!==void 0&&i!==0)return i}return de(t.length,r.length)}function uy(n,e){let t=n.mapValue.fields?.[Gn].mapValue?.fields?.[ta],r=e.mapValue.fields?.[Gn].mapValue?.fields?.[ta],s=n.mapValue.fields?.[Gn].mapValue?.fields?.[na],i=e.mapValue.fields?.[Gn].mapValue?.fields?.[na],o=ia(t,r);return o!==0?o:ia(s,i)}function g_(n){if("bytesValue"in n)return{subtype:0,bytes:un(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[pi],r=t?.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");let s=un(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],o=s.slice(1);return{subtype:i,bytes:ke.fromUint8Array(o)}}function ly(n,e){let t=g_(n),r=g_(e);return t.subtype!==r.subtype?t.subtype<r.subtype?-1:1:t.bytes.compareTo(r.bytes)}function hy(n,e){let t=n.mapValue.fields,r=t?.[En]?.mapValue?.fields?.[fi]?.stringValue??"",s=t?.[En]?.mapValue?.fields?.[di]?.stringValue??"",i=e.mapValue.fields,o=i?.[En]?.mapValue?.fields?.[fi]?.stringValue??"",c=i?.[En]?.mapValue?.fields?.[di]?.stringValue??"",u=Zo(r,o);return u!==0?u:de(s,c)}function By(n,e){return Zo(n.mapValue.fields?.[ms]?.stringValue??"",e.mapValue.fields?.[ms]?.stringValue??"")}function mi(n){return QB(n)}function QB(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Wn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return un(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ne.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(let i of t.values||[])s?s=!1:r+=",",r+=QB(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let o of r)i?i=!1:s+=",",s+=`${o}:${QB(t.fields[o])}`;return s+"}"})(n.mapValue):te(61005,{value:n})}function _u(n){switch(Qe(n)){case 0:case 2:return 4;case 3:return Zt(n)?16:8;case 4:case 11:return 16;case 6:let e=Oa(n);return e?16+_u(e):16;case 7:return 2*n.stringValue.length;case 8:return"bytesValue"in n?un(n.bytesValue).approximateByteSize():m_(n.mapValue);case 9:return n.referenceValue.length;case 13:return(function(r){return(r.values||[]).reduce((s,i)=>s+_u(i),0)})(n.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return m_(n.mapValue);default:throw te(13486,{value:n})}}function m_(n){let e=0;return Fr(n.fields,(t,r)=>{e+=t.length+_u(r)}),e}function La(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function _n(n){return!!n&&"integerValue"in n}function yn(n){return!!n&&"doubleValue"in n}function Zt(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return ps(e)===1&&e[Qn]&&!!e[Qn].stringValue}function Ir(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return ps(e)===1&&e[Lr]?.integerValue!==void 0}function $n(n){return _n(n)||yn(n)||!!n&&Ir(n)||!!n&&Zt(n)}function Ci(n){return!!n&&"arrayValue"in n}function kt(n){return!!n&&"nullValue"in n}function it(n){return!(!yn(n)||!isNaN(Number(n.doubleValue)))||!(!Zt(n)||ay(n)!=="NaN")}function hs(n){return!!n&&"mapValue"in n}function jp(n){if(!n.mapValue?.fields)return Ce.we;let e=n.mapValue.fields,t=e[cl]?.stringValue;if(t&&B_[t])return B_[t];if(ps(e)===1){let r=Object.keys(e);return oy[r[0]]??Ce.we}return Ce.we}function $B(n){return(n?.mapValue?.fields||{})[cl]?.stringValue===ul}function YB(n){return(n?.mapValue?.fields||{})[gs]?.arrayValue}function Jo(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Fr(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Jo(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Jo(n.arrayValue.values[t]);return e}return{...n}}/**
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
 */var dt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!hs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Jo(t)}setAll(e){let t=Pt.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=Jo(o):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){let t=this.field(e.popLast());hs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Xt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];hs(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Fr(t,(s,i)=>e[s]=i);for(let s of r)delete e[s]}clone(){return new n(Jo(this.value))}};function fy(n){let e=[];return Fr(n.fields,(t,r)=>{let s=new Pt([t]);if(hs(r)&&!(function(o){return Wb.has(jp(o))})(r)){let i=fy(r.mapValue).fields;if(i.length===0)e.push(s);else for(let o of i)e.push(s.child(o))}else e.push(s)}),new Qt(e)}/**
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
 */function Kp(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Bi(e)?"-0":e}}function ai(n){return{integerValue:""+n}}function ll(n,e,t){return Jb(e)?ai(e):Kp(n,e)}/**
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
 */var Ei=class{constructor(){this._=void 0}};function Qb(n,e,t){return n instanceof Cs?(function(s,i){let o={fields:{[ty]:{stringValue:ey},[ry]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Na(i)&&(i=Oa(i)),i&&(o.fields[ny]=i),{mapValue:o}})(t,e):n instanceof Es?py(n,e):n instanceof _s?gy(n,e):n instanceof ys?(function(s,i){let o=dy(s,i),c=C_(o)+C_(s.De);return Zt(o)||Zt(s.De)?{mapValue:{fields:{[Qn]:{stringValue:c.toString()}}}}:Ir(o)?yn(s.De)?{doubleValue:c}:_n(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[Lr]:ai(c)}}}:_n(o)&&(_n(s.De)||Ir(s.De))?ai(c):Kp(s.serializer,c)})(n,e):n instanceof _i?(function(s,i){return!$n(i)||it(s.De)?s.De:it(i)?i:ia(s.De,i)<0?s.De:i})(n,e):n instanceof yi?(function(s,i){return!$n(i)||it(s.De)?s.De:it(i)?i:ia(s.De,i)>0?s.De:i})(n,e):void 0}function $b(n,e,t){return n instanceof Es?py(n,e):n instanceof _s?gy(n,e):t}function dy(n,e){return n instanceof ys?$n(e)?e:{integerValue:0}:null}var Cs=class extends Ei{},Es=class extends Ei{constructor(e){super(),this.elements=e}};function py(n,e){let t=my(e);for(let r of n.elements)t.some(s=>Xt(s,r))||t.push(r);return{arrayValue:{values:t}}}var _s=class extends Ei{constructor(e){super(),this.elements=e}};function gy(n,e){let t=my(e);for(let r of n.elements)t=t.filter(s=>!Xt(s,r));return{arrayValue:{values:t}}}var oa=class extends Ei{constructor(e,t){super(),this.serializer=e,this.De=t}},ys=class extends oa{},_i=class extends oa{},yi=class extends oa{};function C_(n){return _n(n)?Oe(n.integerValue):yn(n)?Oe(n.doubleValue):Ir(n)?Oe(n.mapValue.fields[Lr].integerValue):Zt(n)?parseFloat(n.mapValue.fields[Qn].stringValue):0}function my(n){return Ci(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */var XB=class{constructor(e,t){this.field=e,this.transform=t}};function Yb(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof Es&&s instanceof Es||r instanceof _s&&s instanceof _s?li(r.elements,s.elements,Xt):r instanceof ys&&s instanceof ys||r instanceof _i&&s instanceof _i||r instanceof yi&&s instanceof yi?Xt(r.De,s.De):r instanceof Cs&&s instanceof Cs})(n.transform,e.transform)}var ZB=class{constructor(e,t){this.version=e,this.transformResults=t}},ct=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function fu(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var wi=class{};function Cy(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ds(n.key,ct.none()):new ws(n.key,n.data,ct.none());{let t=n.data,r=dt.empty(),s=new Ze(Pt.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new In(n.key,r,new Qt(s.toArray()),ct.none())}}function Xb(n,e,t){n instanceof ws?(function(s,i,o){let c=s.value.clone(),u=__(s.fieldTransforms,i,o.transformResults);c.setAll(u),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof In?(function(s,i,o){if(!fu(s.precondition,i))return void i.convertToUnknownDocument(o.version);let c=__(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(Ey(s)),u.setAll(c),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function zo(n,e,t,r){return n instanceof ws?(function(i,o,c,u){if(!fu(i.precondition,o))return c;let l=i.value.clone(),B=y_(i.fieldTransforms,u,o);return l.setAll(B),o.convertToFoundDocument(o.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof In?(function(i,o,c,u){if(!fu(i.precondition,o))return c;let l=y_(i.fieldTransforms,u,o),B=o.data;return B.setAll(Ey(i)),B.setAll(l),o.convertToFoundDocument(o.version,B).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(n,e,t,r):(function(i,o,c){return fu(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function Zb(n,e){let t=null;for(let r of n.fieldTransforms){let s=e.data.field(r.field),i=dy(r.transform,s||null);i!=null&&(t===null&&(t=dt.empty()),t.set(r.field,i))}return t||null}function E_(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&li(r,s,(i,o)=>Yb(i,o))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var ws=class extends wi{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},In=class extends wi{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function Ey(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function __(n,e,t){let r=new Map;ee(n.length===t.length,32656,{Ce:t.length,Fe:n.length});for(let s=0;s<t.length;s++){let i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,$b(o,c,t[s]))}return r}function y_(n,e,t){let r=new Map;for(let s of n){let i=s.transform,o=t.data.field(s.field);r.set(s.field,Qb(i,o,e))}return r}var Ds=class extends wi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},yu=class extends wi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var Yn=class{constructor(e,t){this.position=e,this.inclusive=t}};function w_(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){let i=e[s],o=n.position[s];if(i.field.isKeyField()?r=ne.comparator(ne.fromName(o.referenceValue),t.key):r=Ot(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function D_(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Xt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var wu=class{},je=class n extends wu{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new tf(e,t,r):t==="array-contains"?new sf(e,r):t==="in"?new of(e,r):t==="not-in"?new af(e,r):t==="array-contains-any"?new cf(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new nf(e,r):new rf(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ot(t,this.value)):t!==null&&Qe(this.value)===Qe(t)&&this.matchesComparison(Ot(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return te(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},en=class n extends wu{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new n(e,t)}matches(e){return _y(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function _y(n){return n.op==="and"}function yy(n){return eA(n)&&_y(n)}function eA(n){for(let e of n.filters)if(e instanceof en)return!1;return!0}function ef(n){if(n instanceof je)return n.field.canonicalString()+n.op.toString()+mi(n.value);if(yy(n))return n.filters.map(e=>ef(e)).join(",");{let e=n.filters.map(t=>ef(t)).join(",");return`${n.op}(${e})`}}function wy(n,e){return n instanceof je?(function(r,s){return s instanceof je&&r.op===s.op&&r.field.isEqual(s.field)&&Xt(r.value,s.value)})(n,e):n instanceof en?(function(r,s){return s instanceof en&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&wy(o,s.filters[c]),!0):!1})(n,e):void te(19439)}function Dy(n){return n instanceof je?(function(t){return`${t.field.canonicalString()} ${t.op} ${mi(t.value)}`})(n):n instanceof en?(function(t){return t.op.toString()+" {"+t.getFilters().map(Dy).join(" ,")+"}"})(n):"Filter"}var tf=class extends je{constructor(e,t,r){super(e,t,r),this.key=ne.fromName(r.referenceValue)}matches(e){let t=ne.comparator(e.key,this.key);return this.matchesComparison(t)}},nf=class extends je{constructor(e,t){super(e,"in",t),this.keys=Iy("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},rf=class extends je{constructor(e,t){super(e,"not-in",t),this.keys=Iy("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function Iy(n,e){return(e.arrayValue?.values||[]).map(t=>ne.fromName(t.referenceValue))}var sf=class extends je{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ci(t)&&ra(t.arrayValue,this.value)}},of=class extends je{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&ra(this.value.arrayValue,t)}},af=class extends je{constructor(e,t){super(e,"not-in",t)}matches(e){if(ra(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ra(this.value.arrayValue,t)}},cf=class extends je{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ci(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>ra(this.value.arrayValue,r))}};/**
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
 */var Is=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function tA(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var ae=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Le(0,0))}static max(){return new n(new Le(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Ut=class n{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,ae.min(),ae.min(),ae.min(),dt.empty(),0)}static newFoundDocument(e,t,r,s){return new n(e,1,t,ae.min(),r,s,0)}static newNoDocument(e,t){return new n(e,2,t,ae.min(),ae.min(),dt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,ae.min(),ae.min(),dt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ae.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=dt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=dt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ae.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var aa=-1,Du=class{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}};Du.UNKNOWN_ID=-1;function nA(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=ae.fromTimestamp(r===1e9?new Le(t+1,0):new Le(t,r));return new Ts(s,ne.empty(),e)}function rA(n){return new Ts(n.readTime,n.key,aa)}var Ts=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ae.min(),ne.empty(),aa)}static max(){return new n(ae.max(),ne.empty(),aa)}};function sA(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ne.comparator(n.documentKey,e.documentKey),t!==0?t:de(n.largestBatchId,e.largestBatchId))}/**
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
 */var uf=class{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Me=null}};function I_(n,e=null,t=[],r=[],s=null,i=null,o=null){return new uf(n,e,t,r,s,i,o)}function Ty(n){let e=ce(n);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>ef(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>(function(i){return i.field.canonicalString()+i.dir})(r)).join(","),xa(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>mi(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>mi(r)).join(",")),e.Me=t}return e.Me}function by(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!tA(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!wy(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!D_(n.startAt,e.startAt)&&D_(n.endAt,e.endAt)}function cs(n){return!!n.isCorePipeline}function Ay(n){return!!n.path&&ne.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */var Tr=class{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function iA(n,e,t,r,s,i,o,c){return new Tr(n,e,t,r,s,i,o,c)}function ka(n){return new Tr(n)}function T_(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function oA(n){return ne.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function hl(n){return n.collectionGroup!==null}function Bs(n){let e=ce(n);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new Ze(Pt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Is(i,r))}),t.has(Pt.keyField().canonicalString())||e.Ne.push(new Is(Pt.keyField(),r))}return e.Ne}function Dn(n){let e=ce(n);return e.Be||(e.Be=aA(e,Bs(n))),e.Be}function aA(n,e){if(n.limitType==="F")return I_(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Is(s.field,i)});let t=n.endAt?new Yn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Yn(n.startAt.position,n.startAt.inclusive):null;return I_(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Bl(n,e){let t=n.filters.concat([e]);return new Tr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ca(n,e,t){return new Tr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function vy(n,e){return new Tr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),n.limit,n.limitType,e,n.endAt)}function cA(n,e){return by(Dn(n),Dn(e))&&n.limitType===e.limitType}function Wo(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>Dy(s)).join(", ")}]`),xa(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>mi(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>mi(s)).join(",")),`Target(${r})`})(Dn(n))}; limitType=${n.limitType})`}function fl(n,e){return e.isFoundDocument()&&(function(r,s){let i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ne.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(let i of Bs(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(let i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,u){let l=w_(o,c,u);return o.inclusive?l<=0:l<0})(r.startAt,Bs(r),s)||r.endAt&&!(function(o,c,u){let l=w_(o,c,u);return o.inclusive?l>=0:l>0})(r.endAt,Bs(r),s))})(n,e)}function Jp(n){return(e,t)=>{let r=!1;for(let s of Bs(n)){let i=uA(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function uA(n,e,t){let r=n.field.isKeyField()?ne.comparator(e.key,t.key):(function(i,o,c){let u=o.data.field(i),l=c.data.field(i);return u!==null&&l!==null?Ot(u,l):te(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return te(19790,{direction:n.dir})}}/**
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
 */var lf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var ze,De;function Sy(n){switch(n){case F.OK:return te(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return te(15467,{code:n})}}function Ry(n){if(n===void 0)return zn("GRPC error has no .code"),F.UNKNOWN;switch(n){case ze.OK:return F.OK;case ze.CANCELLED:return F.CANCELLED;case ze.UNKNOWN:return F.UNKNOWN;case ze.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case ze.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case ze.INTERNAL:return F.INTERNAL;case ze.UNAVAILABLE:return F.UNAVAILABLE;case ze.UNAUTHENTICATED:return F.UNAUTHENTICATED;case ze.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case ze.NOT_FOUND:return F.NOT_FOUND;case ze.ALREADY_EXISTS:return F.ALREADY_EXISTS;case ze.PERMISSION_DENIED:return F.PERMISSION_DENIED;case ze.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case ze.ABORTED:return F.ABORTED;case ze.OUT_OF_RANGE:return F.OUT_OF_RANGE;case ze.UNIMPLEMENTED:return F.UNIMPLEMENTED;case ze.DATA_LOSS:return F.DATA_LOSS;default:return te(39323,{code:n})}}(De=ze||(ze={}))[De.OK=0]="OK",De[De.CANCELLED=1]="CANCELLED",De[De.UNKNOWN=2]="UNKNOWN",De[De.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",De[De.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",De[De.NOT_FOUND=5]="NOT_FOUND",De[De.ALREADY_EXISTS=6]="ALREADY_EXISTS",De[De.PERMISSION_DENIED=7]="PERMISSION_DENIED",De[De.UNAUTHENTICATED=16]="UNAUTHENTICATED",De[De.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",De[De.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",De[De.ABORTED=10]="ABORTED",De[De.OUT_OF_RANGE=11]="OUT_OF_RANGE",De[De.UNIMPLEMENTED=12]="UNIMPLEMENTED",De[De.INTERNAL=13]="INTERNAL",De[De.UNAVAILABLE=14]="UNAVAILABLE",De[De.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var Xn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Fr(this.inner,(t,r)=>{for(let[s,i]of r)e(s,i)})}isEmpty(){return $_(this.inner)}size(){return this.innerSize}};/**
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
 */var lA=new Ve(ne.comparator);function Rt(){return lA}var Py=new Ve(ne.comparator);function ni(...n){let e=Py;for(let t of n)e=e.insert(t.key,t);return e}function Ny(n){let e=Py;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function _r(){return Qo()}function Oy(){return Qo()}function Qo(){return new Xn(n=>n.toString(),(n,e)=>n.isEqual(e))}var hA=new Ve(ne.comparator),BA=new Ze(ne.comparator);function me(...n){let e=BA;for(let t of n)e=e.add(t);return e}var fA=new Ze(de);function dA(){return fA}/**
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
 */var pA=null;/**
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
 */function gA(){return new TextEncoder}/**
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
 */var mA=new kn([4294967295,4294967295],0);function b_(n){let e=gA().encode(n),t=new wB;return t.update(e),new Uint8Array(t.digest())}function A_(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new kn([t,r],0),new kn([s,i],0)]}var hf=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new us(`Invalid padding: ${t}`);if(r<0)throw new us(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new us(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new us(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=kn.fromNumber(this.$e)}ke(e,t,r){let s=e.add(t.multiply(kn.fromNumber(r)));return s.compare(mA)===1&&(s=new kn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=b_(e),[r,s]=A_(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);if(!this.Qe(o))return!1}return!0}static create(e,t,r){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new n(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.$e===0)return;let t=b_(e),[r,s]=A_(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);this.qe(o)}}qe(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},us=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var ua=class n{constructor(e,t,r,s,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let s=new Map;return s.set(e,la.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ae.min(),s,new Ve(de),Rt(),Rt(),me())}},la=class n{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,me(),me(),me())}};/**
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
 */var ci=class{constructor(e,t,r,s){this.Ke=e,this.removedTargetIds=t,this.key=r,this.We=s}},Iu=class{constructor(e,t){this.targetId=e,this.Ge=t}},Tu=class{constructor(e,t,r=ke.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}},bu=class{constructor(e){this.targetId=e,this.je=0,this.ze=v_(),this.He=ke.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=me(),t=me(),r=me();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:te(38017,{changeType:i})}}),new la(this.He,this.Je,e,t,r)}nt(){this.Ye=!1,this.ze=v_()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,ee(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},qo="WatchChangeAggregator",Bf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=Rt(),this.Et=cu(),this.ht=Rt(),this.Tt=cu(),this.Pt=new Ve(de)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let r=this.ct.get(t);if(r)switch(e.state){case 0:this.dt(t)&&r.et(e.resumeToken);break;case 1:r._t(),r.Ze||r.nt(),r.et(e.resumeToken);break;case 2:r._t(),r.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(r.ot(),r.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),r.et(e.resumeToken));break;default:te(56790,{state:e.state})}else Y(qo,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((r,s)=>{this.dt(s)&&t(s)})}gt(e){return cs(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Ay(e)}yt(e){let t=e.targetId,r=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(r===0){let o=new ne(cs(i)?Te.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,Ut.newNoDocument(o,ae.min()))}else ee(r===1,20013,"Single document existence filter with count: "+r);else{let o=this.bt(t);if(o!==r){let c=this.St(e),u=c?this.xt(c,e,o):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}pA?.o((function(B,d,m,w,p){let S={localCacheCount:B,existenceFilterCount:d.count,databaseId:m.database,projectId:m.projectId},P=d.unchangedNames;return P&&(S.bloomFilter={applied:p===0,hashCount:P?.hashCount??0,bitmapLength:P?.bits?.bitmap?.length??0,padding:P?.bits?.padding??0,mightContain:G=>w?.mightContain(G)??!1}),S})(o,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t,o,c;try{o=un(r).toUint8Array()}catch(u){if(u instanceof Cu)return Yt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new hf(o,s,i)}catch(u){return Yt(u instanceof us?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,r){return t.Ge.count===r-this.Dt(e,t.targetId)?0:2}Dt(e,t){let r=this.ut.getRemoteKeysForTarget(t),s=0;return r.forEach(i=>{let o=this.ut.vt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,o)=>{let c=this.wt(o);if(c){if(i.current&&this.gt(c.target)){let u=cs(c.target)?Te.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new ne(u);this.Ft(l).has(o)||this.Ot(o,l)||this.At(o,l,Ut.newNoDocument(l,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let r=me();this.Tt.forEach((i,o)=>{let c=!0;o.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));let s=new ua(e,t,this.Pt,this.lt,this.ht,r);return this.lt=Rt(),this.Et=cu(),this.ht=Rt(),this.Tt=cu(),this.Pt=new Ve(de),s}Rt(e,t){let r=this.ct.get(e);if(!r||!this.dt(e))return void Y(qo,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;r.rt(t.key,s),cs(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,r){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),r&&(cs(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,r):this.lt=this.lt.insert(t,r))):Y(qo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let r=t.tt();return this.ut.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}st(e){let t=this.ct.get(e);t||(Y(qo,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new bu(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Ze(de),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Ze(de),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||Y(qo,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new bu(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function cu(){return new Ve(ne.comparator)}function v_(){return new Ve(ne.comparator)}var CA={asc:"ASCENDING",desc:"DESCENDING"},EA={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},_A={and:"AND",or:"OR"},ff=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function df(n,e){return n.useProto3Json||xa(e)?e:{value:e}}function $o(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function zp(n){let e=Wn(n);return new Le(e.seconds,e.nanos)}function pf(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function du(n,e){return $o(n,e.toTimestamp())}function Vt(n){return ee(!!n,49232),ae.fromTimestamp(zp(n))}function Wp(n,e){return gf(n,e).canonicalString()}function gf(n,e){let t=(function(s){return new Te(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function xy(n){let e=Te.fromString(n);return ee(Uy(e),10190,{key:e.toString()}),e}function ha(n,e){return Wp(n.databaseId,e.path)}function Yo(n,e){let t=xy(e);if(t.get(1)!==n.databaseId.projectId)throw new q(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new q(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ne(Ly(t))}function Fy(n,e){return Wp(n.databaseId,e)}function yA(n){let e=xy(n);return e.length===4?Te.emptyPath():Ly(e)}function mf(n){return new Te(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Ly(n){return ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function S_(n,e,t){return{name:ha(n,e),fields:t.value.mapValue.fields}}function wA(n,e){return"found"in e?(function(r,s){ee(!!s.found,43571),s.found.name,s.found.updateTime;let i=Yo(r,s.found.name),o=Vt(s.found.updateTime),c=s.found.createTime?Vt(s.found.createTime):ae.min(),u=new dt({mapValue:{fields:s.found.fields}});return Ut.newFoundDocument(i,o,c,u)})(n,e):"missing"in e?(function(r,s){ee(!!s.missing,3894),ee(!!s.readTime,22933);let i=Yo(r,s.missing),o=Vt(s.readTime);return Ut.newNoDocument(i,o)})(n,e):te(7234,{result:e})}function DA(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:te(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,B){return l.useProto3Json?(ee(B===void 0||typeof B=="string",58123),ke.fromBase64String(B||"")):(ee(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),ke.fromUint8Array(B||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(l){let B=l.code===void 0?F.UNKNOWN:Ry(l.code);return new q(B,l.message||"")})(o);t=new Tu(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let s=Yo(n,r.document.name),i=Vt(r.document.updateTime),o=r.document.createTime?Vt(r.document.createTime):ae.min(),c=new dt({mapValue:{fields:r.document.fields}}),u=Ut.newFoundDocument(s,i,o,c),l=r.targetIds||[],B=r.removedTargetIds||[];t=new ci(l,B,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let s=Yo(n,r.document),i=r.readTime?Vt(r.readTime):ae.min(),o=Ut.newNoDocument(s,i),c=r.removedTargetIds||[];t=new ci([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let s=Yo(n,r.document),i=r.removedTargetIds||[];t=new ci([],i,s,null)}else{if(!("filter"in e))return te(11601,{Bt:e});{e.filter;let r=e.filter;r.targetId;let{count:s=0,unchangedNames:i}=r,o=new lf(s,i),c=r.targetId;t=new Iu(c,o)}}return t}function ky(n,e){let t;if(e instanceof ws)t={update:S_(n,e.key,e.value)};else if(e instanceof Ds)t={delete:ha(n,e.key)};else if(e instanceof In)t={update:S_(n,e.key,e.data),updateMask:OA(e.fieldMask)};else{if(!(e instanceof yu))return te(16599,{Lt:e.type});t={verify:ha(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>(function(i,o){let c=o.transform;if(c instanceof Cs)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Es)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof _s)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ys)return{fieldPath:o.field.canonicalString(),increment:c.De};if(c instanceof _i)return{fieldPath:o.field.canonicalString(),minimum:c.De};if(c instanceof yi)return{fieldPath:o.field.canonicalString(),maximum:c.De};throw te(20930,{transform:o.transform})})(0,r))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:du(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:te(27497)})(n,e.precondition)),t}function IA(n,e){return n&&n.length>0?(ee(e!==void 0,14353),n.map(t=>(function(s,i){let o=s.updateTime?Vt(s.updateTime):Vt(i);return o.isEqual(ae.min())&&(o=Vt(i)),new ZB(o,s.transformResults||[])})(t,e))):[]}function TA(n,e){return{documents:[Fy(n,e.path)]}}function bA(n,e){let t={structuredQuery:{}},r=e.path,s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Fy(n,s);let i=(function(l){if(l.length!==0)return My(en.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let o=(function(l){if(l.length!==0)return l.map(B=>(function(m){return{field:ri(m.field),direction:RA(m.dir)}})(B))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=df(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function AA(n){let e=yA(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,s=null;if(r>0){ee(r===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(d){let m=Vy(d);return m instanceof en&&yy(m)?m.getFilters():[m]})(t.where));let o=[];t.orderBy&&(o=(function(d){return d.map(m=>(function(p){return new Is(si(p.field),(function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(m))})(t.orderBy));let c=null;t.limit&&(c=(function(d){let m;return m=typeof d=="object"?d.value:d,xa(m)?null:m})(t.limit));let u=null;t.startAt&&(u=(function(d){let m=!!d.before,w=d.values||[];return new Yn(w,m)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let m=!d.before,w=d.values||[];return new Yn(w,m)})(t.endAt)),iA(e,s,o,i,c,"F",u,l)}function vA(n,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return te(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function SA(n,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(n))}}}}function Vy(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=si(t.unaryFilter.field);return je.create(r,"==",{doubleValue:NaN});case"IS_NULL":let s=si(t.unaryFilter.field);return je.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=si(t.unaryFilter.field);return je.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=si(t.unaryFilter.field);return je.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return te(61313);default:return te(60726)}})(n):n.fieldFilter!==void 0?(function(t){return je.create(si(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return te(58110);default:return te(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return en.create(t.compositeFilter.filters.map(r=>Vy(r)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return te(1026)}})(t.compositeFilter.op))})(n):te(30097,{filter:n})}function RA(n){return CA[n]}function PA(n){return EA[n]}function NA(n){return _A[n]}function ri(n){return{fieldPath:n.canonicalString()}}function si(n){return Pt.fromServerFormat(n.fieldPath)}function My(n){return n instanceof je?(function(t){if(t.op==="=="){if(it(t.value))return{unaryFilter:{field:ri(t.field),op:"IS_NAN"}};if(kt(t.value))return{unaryFilter:{field:ri(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(it(t.value))return{unaryFilter:{field:ri(t.field),op:"IS_NOT_NAN"}};if(kt(t.value))return{unaryFilter:{field:ri(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ri(t.field),op:PA(t.op),value:t.value}}})(n):n instanceof en?(function(t){let r=t.getFilters().map(s=>My(s));return r.length===1?r[0]:{compositeFilter:{op:NA(t.op),filters:r}}})(n):te(54877,{filter:n})}function OA(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Uy(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function Gy(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function Ba(n,e){let t={fields:{}};return e.forEach((r,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=r._toProto(n)}),{mapValue:t}}function Au(n){return{stringValue:n}}/**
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
 */function dl(n){return new ff(n,!0)}/**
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
 */var Di=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Ii=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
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
 */var hn=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new q(F.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(ke.fromBase64String(e),t)}catch(r){throw new q(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(e,t=0){return new n(ke.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Pa(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};hn._jsonSchemaVersion="firestore/bytes/1.0",hn._jsonSchema={type:Ke("string",hn._jsonSchemaVersion),bytes:Ke("string"),subtype:{...Ke("number"),optional:!0}};/**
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
 */var Ti=class{constructor(e){this.stringValue=e,this.value=Re.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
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
 */var Zn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Pt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function Hy(){return new Zn(Cn)}/**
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
 */var bs=class{constructor(e){this._methodName=e}};/**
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
 */var qn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return de(this._lat,e._lat)||de(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Pa(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};qn._jsonSchemaVersion="firestore/geoPoint/1.0",qn._jsonSchema={type:Ke("string",qn._jsonSchemaVersion),latitude:Ke("number"),longitude:Ke("number")};/**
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
 */var bi=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var As=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};As.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */var vs=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};vs.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */var rt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};rt.UNAUTHENTICATED=new rt(null),rt.GOOGLE_CREDENTIALS=new rt("google-credentials-uid"),rt.FIRST_PARTY=new rt("first-party-uid"),rt.MOCK_USER=new rt("mock-user");/**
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
 */var $t=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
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
 */var vu=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Su=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(rt.UNAUTHENTICATED))}shutdown(){}},Cf=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Ru=class{constructor(e){this.Qt=e,this.currentUser=rt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.Kt===void 0,42304);let r=this.qt,s=u=>this.qt!==r?(r=this.qt,t(u)):Promise.resolve(),i=new $t;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new $t,e.enqueueRetryable(()=>s(this.currentUser))};let o=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{Y("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):(Y("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new $t)}},0),o()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.qt!==e?(Y("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ee(typeof r.accessToken=="string",31837,{Gt:r}),new vu(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{jt:e}),new rt(e)}},Ef=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r,this.type="FirstParty",this.user=rt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},_f=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r}getToken(){return Promise.resolve(new Ef(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(rt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Pu=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Nu=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,jt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){ee(this.Kt===void 0,3512);let r=i=>{if(i.error!=null)return Y("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let o=i.token!==this.en;return this.en=i.token,Y("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>r(i))};let s=i=>{Y("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):Y("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Pu(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Pu(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function qy(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */var yf=class{nn(e){}shutdown(){}};/**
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
 */var R_="ConnectivityMonitor",Ou=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){Y(R_,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){Y(R_,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var uu=null;function wf(){return uu===null?uu=(function(){return 268435456+Math.round(2147483648*Math.random())})():uu++,"0x"+uu.toString(16)}/**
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
 */var GB="RestConnection",xA={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},Df=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${r}/databases/${s}`,this.In=this.databaseId.database===Eu?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Rn(e,t,r,s,i){let o=wf(),c=this.An(e,t.toUriEncodedString());Y(GB,`Sending RPC '${e}' ${o}:`,c,r);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),B=Js(l);return this.dn(e,c,u,r,B).then(d=>(Y(GB,`Received RPC '${e}' ${o}: `,d),d),d=>{throw Yt(GB,`RPC '${e}' ${o} failed with error: `,d,"url: ",c,"request:",r),d})}fn(e,t,r,s,i,o){return this.Rn(e,t,r,s,i)}Vn(e,t,r){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ki})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let r=xA[e],s=`${this.Tn}/v1/${t}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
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
 */var If=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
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
 */var ft="WebChannelConnection",jo=(n,e,t)=>{n.listen(e,r=>{try{t(r)}catch(s){setTimeout(()=>{throw s},0)}})},xu=class n extends Df{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!n.Bn){let e=bB();jo(e,TB.STAT_EVENT,t=>{t.stat===$c.PROXY?Y(ft,"STAT_EVENT: detected buffering proxy"):t.stat===$c.NOPROXY&&Y(ft,"STAT_EVENT: detected no buffering proxy")}),n.Bn=!0}}dn(e,t,r,s,i){let o=wf();return new Promise((c,u)=>{let l=new DB;l.setWithCredentials(!0),l.listenOnce(IB.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Vo.NO_ERROR:let d=l.getResponseJson();Y(ft,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(d)),c(d);break;case Vo.TIMEOUT:Y(ft,`RPC '${e}' ${o} timed out`),u(new q(F.DEADLINE_EXCEEDED,"Request time out"));break;case Vo.HTTP_ERROR:let m=l.getStatus();if(Y(ft,`RPC '${e}' ${o} failed with status:`,m,"response text:",l.getResponseText()),m>0){let w=l.getResponseJson();Array.isArray(w)&&(w=w[0]);let p=w?.error;if(p&&p.status&&p.message){let S=(function(G){let W=G.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(W)>=0?W:F.UNKNOWN})(p.status);u(new q(S,p.message))}else u(new q(F.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new q(F.UNAVAILABLE,"Connection failed."));break;default:te(9055,{Ln:e,streamId:o,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{Y(ft,`RPC '${e}' ${o} completed.`)}});let B=JSON.stringify(s);Y(ft,`RPC '${e}' ${o} sending request:`,s),l.send(t,"POST",B,r,15)})}kn(e,t,r){let s=wf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;let l=i.join("");Y(ft,`Creating RPC '${e}' stream ${s}: ${l}`,c);let B=o.createWebChannel(l,c);this.Qn(B);let d=!1,m=!1,w=new If({mn:p=>{m?Y(ft,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(Y(ft,`Opening RPC '${e}' stream ${s} transport.`),B.open(),d=!0),Y(ft,`RPC '${e}' stream ${s} sending:`,p),B.send(p))},pn:()=>B.close()});return jo(B,Zs.EventType.OPEN,()=>{m||(Y(ft,`RPC '${e}' stream ${s} transport opened.`),w.Dn())}),jo(B,Zs.EventType.CLOSE,()=>{m||(m=!0,Y(ft,`RPC '${e}' stream ${s} transport closed`),w.Fn(),this.qn(B))}),jo(B,Zs.EventType.ERROR,p=>{m||(m=!0,Yt(ft,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),w.Fn(new q(F.UNAVAILABLE,"The operation could not be completed")))}),jo(B,Zs.EventType.MESSAGE,p=>{if(!m){let S=p.data[0];ee(!!S,16349);let P=S,G=P?.error||P[0]?.error;if(G){Y(ft,`RPC '${e}' stream ${s} received error:`,G);let W=G.status,K=(function(le){let T=ze[le];if(T!==void 0)return Ry(T)})(W),se=G.message;W==="NOT_FOUND"&&se.includes("database")&&se.includes("does not exist")&&se.includes(this.databaseId.database)&&Yt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),K===void 0&&(K=F.INTERNAL,se="Unknown error status: "+W+" with message "+G.message),m=!0,w.Fn(new q(K,se)),B.close()}else Y(ft,`RPC '${e}' stream ${s} received:`,S),w.On(S)}}),n.Nn(),setTimeout(()=>{w.Cn()},0),w}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,r){super.Vn(e,t,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return AB()}};/**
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
 */function FA(n){return new xu(n)}xu.Bn=!1;var fa=class{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=r,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),r=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-r);s>0&&Y("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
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
 */var P_="PersistentStream",Fu=class{constructor(e,t,r,s,i,o,c,u){this.Kn=e,this.tr=r,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new fa(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===F.RESOURCE_EXHAUSTED?(zn(t.toString()),zn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.rr===t&&this.dr(r,s)},r=>{e(()=>{let s=new q(F.UNKNOWN,"Fetching auth token failed: "+r.message);return this.mr(s)})})}dr(e,t){let r=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{r(()=>this.listener.gn())}),this.stream.wn(()=>{r(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{r(()=>this.mr(s))}),this.stream.onMessage(s=>{r(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return Y(P_,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(Y(P_,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Tf=class extends Fu{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=DA(this.serializer,e),r=(function(i){if(!("targetChange"in i))return ae.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?ae.min():o.readTime?Vt(o.readTime):ae.min()})(e);return this.listener.yr(t,r)}wr(e){let t={};t.database=mf(this.serializer),t.addTarget=(function(i,o){let c,u=o.target;if(c=cs(u)?{pipelineQuery:SA(i,u)}:Ay(u)?{documents:TA(i,u)}:{query:bA(i,u).$t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=pf(i,o.resumeToken);let l=df(i,o.expectedCount);l!==null&&(c.expectedCount=l)}else if(o.snapshotVersion.compareTo(ae.min())>0){c.readTime=$o(i,o.snapshotVersion.toTimestamp());let l=df(i,o.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=vA(this.serializer,e);r&&(t.labels=r),this.Pr(t)}br(e){let t={};t.database=mf(this.serializer),t.removeTarget=e,this.Pr(t)}},bf=class extends Fu{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=IA(e.writeResults,e.commitTime),r=Vt(e.commitTime);return this.listener.Cr(r,t)}Fr(){let e={};e.database=mf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>ky(this.serializer,r))};this.Pr(t)}};/**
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
 */var Af=class{},vf=class extends Af{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new q(F.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,r,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,gf(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new q(F.UNKNOWN,i.toString())})}fn(e,t,r,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.fn(e,gf(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new q(F.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function LA(n,e,t,r){return new vf(n,e,t,r)}/**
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
 */var kA="ComponentProvider",N_=new Map;function VA(n,e,t,r,s){return new zB(n,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,qy(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,r,s._customHeaders,s.grpcFlowControlWindow)}/**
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
 */var O_={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},jy=41943040,Wt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};Wt.DEFAULT_COLLECTION_PERCENTILE=10,Wt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Wt.DEFAULT=new Wt(jy,Wt.DEFAULT_COLLECTION_PERCENTILE,Wt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Wt.DISABLED=new Wt(-1,0,0);/**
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
 */var Ai=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.Nr(r),this.Br=r=>t.writeSequenceNumber(r))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Ai.Lr=-1;/**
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
 */var MA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Sf=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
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
 */async function Vi(n){if(n.code!==F.FAILED_PRECONDITION||n.message!==MA)throw n;Y("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var H=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&te(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},u=>r(u))}),o=!0,i===s&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(s=>s?n.resolve(s):r());return t}static forEach(e,t){let r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new n((r,s)=>{let i=e.length,o=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(B=>{o[l]=B,++c,c===i&&r(o)},B=>s(B))}})}static doWhile(e,t){return new n((r,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}};/**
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
 */function UA(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Mi(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var x_="LruGarbageCollector",GA=1048576;function F_([n,e],[t,r]){let s=de(n,t);return s===0?de(e,r):s}var Rf=class{constructor(e){this.ui=e,this.buffer=new Ze(F_),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();F_(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Pf=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){Y(x_,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Mi(t)?Y(x_,"Ignoring IndexedDB error during garbage collection: ",t):await Vi(t)}await this.Ti(3e5)})}},Nf=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return H.resolve(Ai.Lr);let r=new Rf(t);return this.Pi.forEachTarget(e,s=>r.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>r.Ei(s))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Pi.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Y("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve(O_)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(Y("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),O_):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let r,s,i,o,c,u,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(Y("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(r=d,c=Date.now(),this.removeTargets(e,r,t))).next(d=>(i=d,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(d=>(l=Date.now(),ei()<=ge.DEBUG&&Y("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-B}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${d} documents in `+(l-u)+`ms
Total Duration: ${l-B}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function HA(n,e){return new Nf(n,e)}/**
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
 */var Ky="firestore.googleapis.com",L_=!0,Lu=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new q(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Ky,this.ssl=L_}else this.host=e.host,this.ssl=e.ssl??L_;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=jy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<GA)throw new q(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(X_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=qy(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new q(F.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(r,s){if(r===s)return!0;if(!r||!s)return!1;let i=Object.keys(r),o=Object.keys(s);if(i.length!==o.length)return!1;for(let c of i)if(r[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},pl=class{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Lu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Lu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Su;switch(r.type){case"firstParty":return new _f(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new q(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=N_.get(t);r&&(Y(kA,"Removing Datastore"),N_.delete(t),r.terminate())})(this),Promise.resolve()}};function Jy(n,e,t,r={}){n=It(n,pl);let s=Js(e),i=n._getSettings(),o={...i,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;s&&Ah(`https://${c}`),i.host!==Ky&&i.host!==c&&Yt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:r};if(!xn(u,o)&&(n._setSettings(u),r.mockUserToken)){let l,B;if(typeof r.mockUserToken=="string")l=r.mockUserToken,B=rt.MOCK_USER;else{l=cC(r.mockUserToken,n._app?.options.projectId);let d=r.mockUserToken.sub||r.mockUserToken.user_id;if(!d)throw new q(F.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new rt(d)}n._authCredentials=new Cf(new vu(l,B))}}/**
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
 */var Tn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ge=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new jn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Pa(t,n._jsonSchema))return new n(e,r||null,new ne(Te.fromString(t.referencePath)))}};Ge._jsonSchemaVersion="firestore/documentReference/1.0",Ge._jsonSchema={type:Ke("string",Ge._jsonSchemaVersion),referencePath:Ke("string")};var jn=class n extends Tn{constructor(e,t,r){super(e,t,ka(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ge(this.firestore,null,new ne(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Qp(n,e,...t){if(n=Ue(n),Y_("collection","path",e),n instanceof pl){let r=Te.fromString(e,...t);return u_(r),new jn(n,null,r)}{if(!(n instanceof Ge||n instanceof jn))throw new q(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Te.fromString(e,...t));return u_(r),new jn(n.firestore,null,r)}}function Va(n,e,...t){if(n=Ue(n),arguments.length===1&&(e=ui.newId()),Y_("doc","path",e),n instanceof pl){let r=Te.fromString(e,...t);return c_(r),new Ge(n,null,new ne(r))}{if(!(n instanceof Ge||n instanceof jn))throw new q(F.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Te.fromString(e,...t));return c_(r),new Ge(n.firestore,n instanceof jn?n.converter:null,new ne(r))}}/**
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
 */var vi=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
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
 */var Mt=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Pa(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new q(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Mt._jsonSchemaVersion="firestore/vectorValue/1.0",Mt._jsonSchema={type:Ke("string",Mt._jsonSchemaVersion),vectorValues:Ke("object")};/**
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
 */var qA=/^__.*__$/,Of=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new In(e,this.data,this.fieldMask,t,this.fieldTransforms):new ws(e,this.data,t,this.fieldTransforms)}},ku=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new In(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function zy(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw te(40011,{dataSource:n})}}var xf=class n{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Mu(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(zy(this.dataSource)&&qA.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},Ff=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||dl(e)}createContext(e,t,r,s=!1){return new xf({dataSource:e,methodName:t,targetDoc:r,path:Pt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Os(n){let e=n._freezeSettings(),t=dl(n._databaseId);return new Ff(n._databaseId,!!e.ignoreUndefinedProperties,t)}function gl(n,e,t,r,s,i={}){let o=n.createContext(i.merge||i.mergeFields?2:0,e,t,s);Yp("Data must be an object, but it was:",o,r);let c=Wy(r,o),u,l;if(i.merge)u=new Qt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){let B=[];for(let d of i.mergeFields){let m=Ar(e,d,t);if(!o.contains(m))throw new q(F.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Yy(B,m)||B.push(m)}u=new Qt(B),l=o.fieldTransforms.filter(d=>u.covers(d.field))}else u=null,l=o.fieldTransforms;return new Of(new dt(c),u,l)}var Vu=class n extends bs{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var Lf=class n extends bs{_toFieldTransform(e){return new XB(e.path,new Cs)}isEqual(e){return e instanceof n}};function ml(n,e,t,r){let s=n.createContext(1,e,t);Yp("Data must be an object, but it was:",s,r);let i=[],o=dt.empty();Fr(r,(u,l)=>{let B=Xp(e,u,t);l=Ue(l);let d=s.childContextForFieldPath(B);if(l instanceof Vu)i.push(B);else{let m=br(l,d);m!=null&&(i.push(B),o.set(B,m))}});let c=new Qt(i);return new ku(o,c,s.fieldTransforms)}function Cl(n,e,t,r,s,i){let o=n.createContext(1,e,t),c=[Ar(e,r,t)],u=[s];if(i.length%2!=0)throw new q(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(Ar(e,i[m])),u.push(i[m+1]);let l=[],B=dt.empty();for(let m=c.length-1;m>=0;--m)if(!Yy(l,c[m])){let w=c[m],p=u[m];p=Ue(p);let S=o.childContextForFieldPath(w);if(p instanceof Vu)l.push(w);else{let P=br(p,S);P!=null&&(l.push(w),B.set(w,P))}}let d=new Qt(l);return new ku(B,d,o.fieldTransforms)}function $p(n,e,t,r=!1){return br(t,n.createContext(r?4:3,e))}function br(n,e,t){if($y(n=Ue(n)))return Yp("Unsupported field value:",e,n),Wy(n,e);if(n instanceof bs)return(function(s,i){if(!zy(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let o=[],c=0;for(let u of s){let l=br(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),c++}return{arrayValue:{values:o}}})(n,e)}return(function(s,i,o){if((s=Ue(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return ll(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=Le.fromDate(s);return{timestampValue:$o(i.serializer,c)}}if(s instanceof Le){let c=new Le(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:$o(i.serializer,c)}}if(Qy(s)){let c=Le.fromInstant(s),u=new Le(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:$o(i.serializer,u)}}if(s instanceof qn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof hn)return s.subtype===0?{bytesValue:pf(i.serializer,s._byteString)}:(function(u,l){let B=l.toUint8Array(),d=new Uint8Array(B.length+1);return d[0]=l.subtype,d.set(B,1),{mapValue:{fields:{[pi]:{bytesValue:pf(u,ke.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof Ge){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:Wp(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Mt)return(function(u,l){let B=u instanceof Mt?u.toArray():u;return{mapValue:{fields:{[cl]:{stringValue:ul},[gs]:{arrayValue:{values:B.map(m=>{if(typeof m!="number")throw l.createError("VectorValues must only contain numeric values.");return Kp(l.serializer,m)})}}}}}})(s,i);if(s instanceof vi)return(function(u){return{mapValue:{fields:{[En]:{mapValue:{fields:{[fi]:{stringValue:u.pattern},[di]:{stringValue:u.options}}}}}}}})(s);if(s instanceof Di)return(function(u){return{mapValue:{fields:{[ms]:{stringValue:u.value}}}}})(s);if(s instanceof bi)return(function(u){return{mapValue:{fields:{[Lr]:ai(u.value)}}}})(s);if(s instanceof Ti)return(function(u){return{mapValue:{fields:{[Qn]:{stringValue:u.stringValue}}}}})(s);if(s instanceof Ii)return(function(u){return{mapValue:{fields:{[Gn]:{mapValue:{fields:{[ta]:ai(u.seconds),[na]:ai(u.increment)}}}}}}})(s);if(s instanceof vs)return(function(){return{mapValue:{fields:{[qp]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof As)return(function(){return{mapValue:{fields:{[Fa]:{nullValue:"NULL_VALUE"}}}}})();if(Gy(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Ra(s)}`)})(n,e)}function Wy(n,e){let t={};return $_(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Fr(n,(r,s)=>{let i=br(s,e.childContextForField(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function Qy(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function $y(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Le||n instanceof qn||n instanceof hn||n instanceof Ge||n instanceof bs||n instanceof Mt||n instanceof vs||n instanceof As||n instanceof bi||n instanceof Ti||n instanceof vi||n instanceof Di||n instanceof Ii||Qy(n)||Gy(n))}function Yp(n,e,t){if(!$y(t)||!Sa(t)){let r=Ra(t);throw r==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+r)}}function Ar(n,e,t){if((e=Ue(e))instanceof Zn)return e._internalPath;if(typeof e=="string")return Xp(n,e);throw Mu("Field path arguments must be of type string or ",n,!1,void 0,t)}var jA=new RegExp("[~\\*/\\[\\]]");function Xp(n,e,t){if(e.search(jA)>=0)throw Mu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Zn(...e.split("."))._internalPath}catch{throw Mu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Mu(n,e,t,r,s){let i=r&&!r.isEmpty(),o=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${r}`),o&&(u+=` in document ${s}`),u+=")"),new q(F.INVALID_ARGUMENT,c+n+u)}function Yy(n,e){return n.some(t=>t.isEqual(e))}function Xy(n){return typeof n._readUserData=="function"}/**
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
 */var pt=class n{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let r=dt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let o=e[s],c;i.nestedOptions&&Sa(o)?c={mapValue:{fields:new n(i.nestedOptions).getOptionsProto(t,o)}}:o&&(c=br(o,t)??void 0),c&&r.set(Pt.fromServerFormat(i.serverName),c)}}return r}getOptionsProto(e,t,r){let s=this._getKnownOptions(t,e);if(r){let i=new Map(Q_(r,(o,c)=>[Pt.fromServerFormat(c),o!==void 0?br(o,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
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
 */function KA(n){return typeof n=="object"&&n!==null&&!!("nullValue"in n&&(n.nullValue===null||n.nullValue==="NULL_VALUE")||"booleanValue"in n&&(n.booleanValue===null||typeof n.booleanValue=="boolean")||"integerValue"in n&&(n.integerValue===null||typeof n.integerValue=="number"||typeof n.integerValue=="string")||"doubleValue"in n&&(n.doubleValue===null||typeof n.doubleValue=="number")||"timestampValue"in n&&(n.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(n.timestampValue))||"stringValue"in n&&(n.stringValue===null||typeof n.stringValue=="string")||"bytesValue"in n&&(n.bytesValue===null||n.bytesValue instanceof Uint8Array)||"referenceValue"in n&&(n.referenceValue===null||typeof n.referenceValue=="string")||"geoPointValue"in n&&(n.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(n.geoPointValue))||"arrayValue"in n&&(n.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(n.arrayValue))||"mapValue"in n&&(n.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Sa(t.fields))})(n.mapValue))||"fieldReferenceValue"in n&&(n.fieldReferenceValue===null||typeof n.fieldReferenceValue=="string")||"functionValue"in n&&(n.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(n.functionValue))||"pipelineValue"in n&&(n.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(n.pipelineValue)))}function Zp(){return new Lf("serverTimestamp")}function Zy(n){return new Mt(n)}/**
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
 */function J(n){let e;return n instanceof bn?n:(e=Sa(n)?zA(n):n instanceof Array?WA(n):ew(n,void 0),e)}function HB(n){if(n instanceof bn)return n;if(n instanceof Mt)return da(n);if(Array.isArray(n))return da(Zy(n));throw new Error("Unsupported value: "+typeof n)}function El(n){return iy(n)?pu(n):J(n)}var bn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new L("add",[this,J(e)],"add")}asBoolean(){if(this instanceof Sr)return this;if(this instanceof Si)return new Gu(this);if(this instanceof vr)return new Mf(this);if(this instanceof L)return new Uu(this);throw new q("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new L("subtract",[this,J(e)],"subtract")}multiply(e){return new L("multiply",[this,J(e)],"multiply")}divide(e){return new L("divide",[this,J(e)],"divide")}mod(e){return new L("mod",[this,J(e)],"mod")}equal(e){return new L("equal",[this,J(e)],"equal").asBoolean()}notEqual(e){return new L("not_equal",[this,J(e)],"notEqual").asBoolean()}lessThan(e){return new L("less_than",[this,J(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new L("less_than_or_equal",[this,J(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new L("greater_than",[this,J(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new L("greater_than_or_equal",[this,J(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let r=[e,...t].map(s=>J(s));return new L("array_concat",[this,...r],"arrayConcat")}arrayContains(e){return new L("array_contains",[this,J(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new ls(e.map(J),"arrayContainsAll"):e;return new L("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new ls(e.map(J),"arrayContainsAny"):e;return new L("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new L("array_reverse",[this])}arrayLength(){return new L("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new ls(e.map(J),"equalAny"):e;return new L("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new ls(e.map(J),"notEqualAny"):e;return new L("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new L("exists",[this],"exists").asBoolean()}charLength(){return new L("char_length",[this],"charLength")}like(e){return new L("like",[this,J(e)],"like").asBoolean()}regexContains(e){return new L("regex_contains",[this,J(e)],"regexContains").asBoolean()}regexFind(e){return new L("regex_find",[this,J(e)],"regexFind")}regexFindAll(e){return new L("regex_find_all",[this,J(e)],"regexFindAll")}regexMatch(e){return new L("regex_match",[this,J(e)],"regexMatch").asBoolean()}stringContains(e){return new L("string_contains",[this,J(e)],"stringContains").asBoolean()}startsWith(e){return new L("starts_with",[this,J(e)],"startsWith").asBoolean()}endsWith(e){return new L("ends_with",[this,J(e)],"endsWith").asBoolean()}toLower(){return new L("to_lower",[this],"toLower")}toUpper(){return new L("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(J(e)),new L("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(J(e)),new L("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(J(e)),new L("rtrim",t,"rtrim")}type(){return new L("type",[this])}isType(e){return new L("is_type",[this,da(e)],"isType").asBoolean()}stringConcat(e,...t){let r=[e,...t].map(J);return new L("string_concat",[this,...r],"stringConcat")}stringIndexOf(e){return new L("string_index_of",[this,J(e)],"stringIndexOf")}stringRepeat(e){return new L("string_repeat",[this,J(e)],"stringRepeat")}stringReplaceAll(e,t){return new L("string_replace_all",[this,J(e),J(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new L("string_replace_one",[this,J(e),J(t)],"stringReplaceOne")}concat(e,...t){let r=[e,...t].map(J);return new L("concat",[this,...r],"concat")}reverse(){return new L("reverse",[this],"reverse")}arrayFilter(e,t){return new L("array_filter",[this,J(e),t],"arrayFilter")}arrayTransform(e,t){return new L("array_transform",[this,J(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,r){return new L("array_transform",[this,J(e),J(t),r],"arrayTransformWithIndex")}arraySlice(e,t){let r=[this,J(e)];return t!==void 0&&r.push(J(t)),new L("array_slice",r,"arraySlice")}arrayFirst(){return new L("array_first",[this],"arrayFirst")}arrayFirstN(e){return new L("array_first_n",[this,J(e)],"arrayFirstN")}arrayLast(){return new L("array_last",[this],"arrayLast")}arrayLastN(e){return new L("array_last_n",[this,J(e)],"arrayLastN")}arrayMaximum(){return new L("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new L("maximum_n",[this,J(e)],"arrayMaximumN")}arrayMinimum(){return new L("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new L("minimum_n",[this,J(e)],"arrayMinimumN")}arrayIndexOf(e){return new L("array_index_of",[this,J(e),J("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new L("array_index_of",[this,J(e),J("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new L("array_index_of_all",[this,J(e)],"arrayIndexOfAll")}byteLength(){return new L("byte_length",[this],"byteLength")}ceil(){return new L("ceil",[this])}floor(){return new L("floor",[this])}abs(){return new L("abs",[this])}exp(){return new L("exp",[this])}mapGet(e){return new L("map_get",[this,da(e)],"mapGet")}mapSet(e,t,...r){let s=[this,J(e),J(t),...r.map(J)];return new L("map_set",s,"mapSet")}mapKeys(){return new L("map_keys",[this],"mapKeys")}mapValues(){return new L("map_values",[this],"mapValues")}mapEntries(){return new L("map_entries",[this],"mapEntries")}getField(e){return new L("get_field",[this,J(e)],"get_field")}count(){return Lt._create("count",[this],"count")}sum(){return Lt._create("sum",[this],"sum")}average(){return Lt._create("average",[this],"average")}minimum(){return Lt._create("minimum",[this],"minimum")}maximum(){return Lt._create("maximum",[this],"maximum")}first(){return Lt._create("first",[this],"first")}last(){return Lt._create("last",[this],"last")}arrayAgg(){return Lt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Lt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Lt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let r=[e,...t];return new L("maximum",[this,...r.map(J)],"logicalMaximum")}logicalMinimum(e,...t){let r=[e,...t];return new L("minimum",[this,...r.map(J)],"minimum")}vectorLength(){return new L("vector_length",[this],"vectorLength")}cosineDistance(e){return new L("cosine_distance",[this,HB(e)],"cosineDistance")}dotProduct(e){return new L("dot_product",[this,HB(e)],"dotProduct")}euclideanDistance(e){return new L("euclidean_distance",[this,HB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new L("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new L("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new L("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new L("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new L("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new L("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new L("timestamp_add",[this,J(e),J(t)],"timestampAdd")}timestampSubtract(e,t){return new L("timestamp_subtract",[this,J(e),J(t)],"timestampSubtract")}timestampDiff(e,t){return new L("timestamp_diff",[this,El(e),J(t)],"timestampDiff")}timestampExtract(e,t){let r=[this,J(e)];return t&&r.push(J(t)),new L("timestamp_extract",r,"timestampExtract")}documentId(){return new L("document_id",[this],"documentId")}parent(){return new L("parent",[this],"parent")}substring(e,t){let r=J(e);return new L("substring",t===void 0?[this,r]:[this,r,J(t)],"substring")}arrayGet(e){return new L("array_get",[this,J(e)],"arrayGet")}isError(){return new L("is_error",[this],"isError").asBoolean()}ifError(e){let t=new L("if_error",[this,J(e)],"ifError");return e instanceof Sr?t.asBoolean():t}isAbsent(){return new L("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new L("map_remove",[this,J(e)],"mapRemove")}mapMerge(e,...t){let r=J(e),s=t.map(J);return new L("map_merge",[this,r,...s],"mapMerge")}pow(e){return new L("pow",[this,J(e)])}trunc(e){return e===void 0?new L("trunc",[this]):new L("trunc",[this,J(e)],"trunc")}round(e){return e===void 0?new L("round",[this]):new L("round",[this,J(e)],"round")}collectionId(){return new L("collection_id",[this])}length(){return new L("length",[this])}ln(){return new L("ln",[this])}sqrt(){return new L("sqrt",[this])}stringReverse(){return new L("string_reverse",[this])}ifAbsent(e){return new L("if_absent",[this,J(e)],"ifAbsent")}ifNull(e){return new L("if_null",[this,J(e)],"ifNull")}coalesce(e,...t){return new L("coalesce",[this,J(e),...t.map(J)],"coalesce")}join(e){return new L("join",[this,J(e)],"join")}log10(){return new L("log10",[this])}arraySum(){return new L("sum",[this])}split(e){return new L("split",[this,J(e)])}timestampTruncate(e,t){let r=[this,J(e)];return t&&r.push(J(t)),new L("timestamp_trunc",r)}ascending(){return QA(this)}descending(){return $A(this)}as(e){return new Vf(this,e,"as")}},Lt=class n{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,r){let s=new n(e,t);return s._methodName=r,s}as(e){return new kf(this,e,"as")}over(e){return new Gf(this.name,this.params,new Uf(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},kf=class{constructor(e,t,r){this.aggregate=e,this.alias=t,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}},Vf=class{constructor(e,t,r){this.expr=e,this.alias=t,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},ls=class extends bn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},vr=class extends bn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new L("geo_distance",[this,J(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function pu(n){return JA(n,"field")}function JA(n,e){return new vr(typeof n=="string"?Cn===n?Hy()._internalPath:Ar("field",n):n._internalPath,e)}var Si=class n extends bn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new n(e,void 0);return t._protoValue=e,t}_toProto(e){return ee(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,KA(this._protoValue)||(this._protoValue=br(this.value,e))}};function da(n,e){return ew(n,"constant")}function ew(n,e){let t=new Si(n,e);return typeof n=="boolean"?new Gu(t):t}var L=class extends bn{constructor(e,t,r,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,r!==void 0&&(this._methodName=r),s!==void 0&&(this._options=s)}get _optionsUtil(){return new pt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Sr=class n extends bn{get _methodName(){return this._expr._methodName}countIf(){return Lt._create("count_if",[this],"countIf")}not(){return new L("not",[this],"not").asBoolean()}conditional(e,t){return new L("conditional",[this,e,t],"conditional")}ifError(e){let t=J(e),r=new L("if_error",[this,t],"ifError");return t instanceof n?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},Uu=class extends Sr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},Gu=class extends Sr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},Mf=class extends Sr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function zA(n,e){let t=[];for(let r in n)if(Object.prototype.hasOwnProperty.call(n,r)){let s=n[r];t.push(da(r)),t.push(J(s))}return new L("map",t,"map")}function WA(n){return(function(t,r){return new L("array",t.map(s=>J(s)),r)})(n,"array")}function QA(n){return new Hu(El(n),"ascending","ascending")}function $A(n){return new Hu(El(n),"descending","descending")}var Hu=class{constructor(e,t,r){this.expr=e,this.direction=t,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Au(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function qB(n){return n instanceof bn}var Uf=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(El),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(r=>r._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(r=>r._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(qB(t.preceding)&&t.preceding._readUserData(e),qB(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let r={};t.preceding!==void 0&&(r.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(r.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(r.unit=Au(s)),{mapValue:{fields:r}}}frameBoundToProto(e,t,r){if(typeof t=="number")return ll(e,t);if(iy(t))return Au(t);if(qB(t))return t._toProto(e);throw new q("invalid-argument",`Invalid window frame bound: '${r}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},Gf=class{constructor(e,t=[],r,s){this.name=e,this.params=t,this.window=r,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new Hf(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},Hf=class{constructor(e,t,r){this.windowFunction=e,this.alias=t,this._methodName=r}_readUserData(e){this.windowFunction._readUserData(e)}};/**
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
 */var Dt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},qu=class extends Dt{get _name(){return"add_fields"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ba(e,this.fields)]}}_readUserData(e){super._readUserData(e),Rr(this.fields,e)}};var ju=class extends Dt{get _name(){return"aggregate"}get _optionsUtil(){return new pt({})}constructor(e,t,r){super(r),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Ba(e,this.accumulators),Ba(e,this.groups)]}}_readUserData(e){super._readUserData(e),Rr(this.groups,e),Rr(this.accumulators,e)}},Ku=class extends Dt{get _name(){return"distinct"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ba(e,this.groups)]}}_readUserData(e){super._readUserData(e),Rr(this.groups,e)}},Ri=class extends Dt{get _name(){return"collection"}get _optionsUtil(){return new pt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=YA(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Pi=class extends Dt{get _name(){return"collection_group"}get _optionsUtil(){return new pt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var pa=class extends Dt{get _name(){return"database"}get _optionsUtil(){return new pt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},ga=class extends Dt{get _name(){return"documents"}get _optionsUtil(){return new pt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new q(F.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let r=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(r);if(s.size!==r.length)throw new q(F.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=r,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Ni=class extends Dt{get _name(){return"where"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Rr(this.condition,e)}};var er=class extends Dt{get _name(){return"limit"}get _optionsUtil(){return new pt({})}constructor(e,t){ee(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[ll(e,this.limit)]}}},Ju=class extends Dt{get _name(){return"offset"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[ll(e,this.offset)]}}},qf=class extends Dt{get _name(){return"select"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ba(e,this.selections)]}}_readUserData(e){super._readUserData(e),Rr(this.selections,e)}},ln=class extends Dt{get _name(){return"sort"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Rr(this.orderings,e)}};var jf=class n extends Dt{get _name(){return"replace_with"}get _optionsUtil(){return new pt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Au(n.Si)]}}_readUserData(e){super._readUserData(e),Rr(this.map,e)}};jf.Si="full_replace";function YA(n){let e=typeof n=="string"?n:n.path;return e.startsWith("/")?e:"/"+e}function Rr(n,e){return Xy(n)?n._readUserData(e):Array.isArray(n)?n.forEach(t=>t._readUserData(e)):n instanceof Map?n.forEach(t=>t._readUserData(e)):Object.values(n).forEach(t=>t._readUserData(e)),n}/**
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
 */var Kf=class n{constructor(e,t,r,s){this._db=e,this.userDataReader=t,this._userDataWriter=r,this.stages=s}Fi(e,t){let r=this.userDataReader.createContext(3,e);return Xy(t)?t._readUserData(r):Array.isArray(t)?t.forEach(s=>s._readUserData(r)):t.forEach(s=>s._readUserData(r)),t}where(e){let t=this.stages.map(r=>r);return this.Fi("where",e),t.push(new Ni(e,{})),new n(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(r=>r);return t.push(new er(e,{})),new n(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let r=this.stages.map(s=>s);return"orderings"in e?r.push(new ln(this.Fi("sort",e.orderings),{})):r.push(new ln(this.Fi("sort",[e,...t]),{})),new n(this._db,this.userDataReader,this._userDataWriter,r)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var at=class{constructor(e,t,r){this.serializer=e,this.stages=t,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return _l(this)}getPipelineCollectionGroup(){return eg(this)}getPipelineCollectionId(){return XA(this)}getPipelineDocuments(){return Jf(this)}getPipelineFlavor(){return(function(t){let r="exact";return t.stages.forEach((s,i)=>{s._name!==Ku.name&&s._name!==ju.name||(r="keyless"),s._name===qf.name&&r==="exact"&&(r="augmented"),s._name===qu.name&&i<t.stages.length-1&&r==="exact"&&(r="augmented")}),r})(this)}getPipelineSourceType(){return yr(this)}};function yr(n){let e=n.stages[0];return e instanceof Ri||e instanceof Pi||e instanceof pa||e instanceof ga?e._name:"unknown"}function _l(n){if(yr(n)==="collection")return n.stages[0].gi}function eg(n){if(yr(n)==="collection_group")return n.stages[0].collectionId}function XA(n){switch(yr(n)){case"collection":return Te.fromString(_l(n)).lastSegment();case"collection_group":return eg(n);default:return}}function Jf(n){if(yr(n)==="documents")return n.stages[0].yi}var A=class n{constructor(e,t){this.type=e,this.value=t}static Mi(){return new n("ERROR",void 0)}static Ni(){return new n("UNSET",void 0)}static Bi(){return new n("NULL",gi)}static newValue(e){return kt(e)?new n("NULL",gi):(function(r){return!!r&&"booleanValue"in r})(e)?new n("BOOLEAN",e):_n(e)?new n("INT",e):yn(e)?new n("DOUBLE",e):(function(r){return!!r&&"timestampValue"in r&&!!r.timestampValue})(e)?new n("TIMESTAMP",e):(function(r){return!!r&&"stringValue"in r})(e)?new n("STRING",e):(function(r){return!!r&&"bytesValue"in r})(e)?new n("BYTES",e):e.referenceValue?new n("REFERENCE",e):e.geoPointValue?new n("GEO_POINT",e):Ci(e)?new n("ARRAY",e):$B(e)?new n("VECTOR",e):hs(e)?new n("MAP",e):new n("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function Xo(n){if(!n.Li())return n.value}function tw(n){return n instanceof Sr?n._expr:n}function oe(n){if((n=tw(n))instanceof vr)return new zf(n);if(n instanceof Si)return new Wf(n);if(n instanceof ls)return new Qf(n);if(n instanceof L){if(n.name==="add")return new $f(n);if(n.name==="subtract")return new Yf(n);if(n.name==="multiply")return new Xf(n);if(n.name==="divide")return new Zf(n);if(n.name==="mod")return new ed(n);if(n.name==="and")return new td(n);if(n.name==="equal")return new dd(n);if(n.name==="not_equal")return new pd(n);if(n.name==="less_than")return new gd(n);if(n.name==="less_than_or_equal")return new md(n);if(n.name==="greater_than")return new Cd(n);if(n.name==="greater_than_or_equal")return new Ed(n);if(n.name==="array_concat")return new _d(n);if(n.name==="array_reverse")return new yd(n);if(n.name==="array_contains")return new wd(n);if(n.name==="array_contains_all")return new Dd(n);if(n.name==="array_contains_any")return new Id(n);if(n.name==="array_length")return new Td(n);if(n.name==="array_element")return new bd(n);if(n.name==="equal_any")return new zu(n);if(n.name==="not_equal_any")return new sd(n);if(n.name==="is_nan")return new id(n);if(n.name==="is_not_nan")return new od(n);if(n.name==="is_null")return new ad(n);if(n.name==="is_not_null")return new cd(n);if(n.name==="is_error")return new ud(n);if(n.name==="exists")return new ld(n);if(n.name==="not")return new Oi(n);if(n.name==="or")return new nd(n);if(n.name==="xor")return new rd(n);if(n.name==="conditional")return new hd(n);if(n.name==="maximum")return new Bd(n);if(n.name==="minimum")return new fd(n);if(n.name==="reverse")return new Ad(n);if(n.name==="replace_first")return new vd(n);if(n.name==="replace_all")return new Sd(n);if(n.name==="char_length")return new Rd(n);if(n.name==="byte_length")return new Pd(n);if(n.name==="like")return new Nd(n);if(n.name==="regex_contains")return new Od(n);if(n.name==="regex_match")return new xd(n);if(n.name==="string_contains")return new Fd(n);if(n.name==="starts_with")return new Ld(n);if(n.name==="ends_with")return new kd(n);if(n.name==="to_lower")return new Vd(n);if(n.name==="to_upper")return new Md(n);if(n.name==="trim")return new Ud(n);if(n.name==="string_concat")return new Gd(n);if(n.name==="map_get")return new Hd(n);if(n.name==="cosine_distance")return new qd(n);if(n.name==="dot_product")return new jd(n);if(n.name==="euclidean_distance")return new Kd(n);if(n.name==="vector_length")return new Jd(n);if(n.name==="unix_micros_to_timestamp")return new zd(n);if(n.name==="timestamp_to_unix_micros")return new $d(n);if(n.name==="unix_millis_to_timestamp")return new Wd(n);if(n.name==="timestamp_to_unix_millis")return new Yd(n);if(n.name==="unix_seconds_to_timestamp")return new Qd(n);if(n.name==="timestamp_to_unix_seconds")return new Xd(n);if(n.name==="timestamp_add")return new Zd(n);if(n.name==="timestamp_subtract")return new ep(n)}throw new Error(`Unknown Expr : ${n}`)}var zf=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Cn)return A.newValue({referenceValue:ha(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return A.newValue({timestampValue:du(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return A.newValue({timestampValue:du(e.serializer,t.createTime)});let r=t.data.field(this.expr._fieldPath);return r?Na(r)?A.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:du(i.serializer,ae.fromTimestamp(hi(o)))};if(i.serverTimestampBehavior==="previous"){let c=Oa(o);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,r)):A.newValue(r):A.Ni()}},Wf=class{constructor(e){this.expr=e}evaluate(e,t){return A.newValue(this.expr._getValue())}},Qf=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.fi.map(s=>oe(s).evaluate(e,t));return r.some(s=>s.Li())?A.Mi():A.newValue({arrayValue:{values:r.map(s=>s.value)}})}};function ut(n){return yn(n)?Number(n.doubleValue):Number(n.integerValue)}function An(n){return BigInt(n.integerValue)}var ZA=BigInt("0x7fffffffffffffff"),ev=-BigInt("0x8000000000000000"),Ss=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length>=2,24778);let r=oe(this.expr.params[0]).evaluate(e,t),s=oe(this.expr.params[1]).evaluate(e,t),i=this.Ui(r,s);for(let o of this.expr.params.slice(2)){let c=oe(o).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return A.Mi();if(e.$i()||t.$i())return A.Bi();let r=e.value,s=t.value;if(!yn(r)&&!_n(r)||!yn(s)&&!_n(s))return A.Mi();if(yn(r)||yn(s)){let i=this.ki(r,s);return i?A.newValue(i):A.Mi()}if(_n(r)&&_n(s)){let i=this.Qi(r,s);return i===void 0?A.Mi():typeof i=="number"?A.newValue({doubleValue:i}):i<ev||i>ZA?A.Mi():A.newValue({integerValue:`${i}`})}return A.Mi()}};function tr(n,e){return Qe(n)!==Qe(e)?"TYPE_MISMATCH":it(n)||it(e)?"NOT_EQ":kt(n)&&kt(e)?"EQ":kt(n)||kt(e)?"NULL":Ci(n)&&Ci(e)?(function(r,s){if(r.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(r.values?.length??0);o++){let c=r.values[o],u=s.values[o];switch(tr(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:te(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(n.arrayValue,e.arrayValue):$B(n)&&$B(e)||hs(n)&&hs(e)?(function(r,s){let i=r.fields||{},o=s.fields||{};if(ps(i)!==ps(o))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(tr(i[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(n.mapValue,e.mapValue):(function(r,s){return Xt(r,s,{xe:!1,be:!0,Se:!0})})(n,e)?"EQ":"NOT_EQ"}var $f=class extends Ss{Qi(e,t){return An(e)+An(t)}ki(e,t){return{doubleValue:ut(e)+ut(t)}}},Yf=class extends Ss{constructor(e){super(e),this.expr=e}Qi(e,t){return An(e)-An(t)}ki(e,t){return{doubleValue:ut(e)-ut(t)}}},Xf=class extends Ss{constructor(e){super(e),this.expr=e}Qi(e,t){return An(e)*An(t)}ki(e,t){return{doubleValue:ut(e)*ut(t)}}},Zf=class extends Ss{constructor(e){super(e),this.expr=e}Qi(e,t){let r=An(t);if(r!==BigInt(0))return An(e)/r}ki(e,t){let r=ut(t);return r===0?{doubleValue:Bi(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:ut(e)/r}}},ed=class extends Ss{constructor(e){super(e),this.expr=e}Qi(e,t){let r=An(t);if(r!==BigInt(0))return An(e)%r}ki(e,t){let r=ut(t);if(r!==0)return{doubleValue:ut(e)%r}}},td=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=oe(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return A.newValue(st);break;case"NULL":s=!0;break;default:r=!0}}return r?A.Mi():s?A.Bi():A.newValue(Nt)}},Oi=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,9634);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return A.newValue({booleanValue:!r.value?.booleanValue});case"NULL":return A.Bi();default:return A.Mi()}}},nd=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=oe(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return A.newValue(Nt);break;case"NULL":s=!0;break;default:r=!0}}return r?A.Mi():s?A.Bi():A.newValue(st)}},rd=class n{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=oe(i).evaluate(e,t);switch(o.type){case"BOOLEAN":r=n.xor(r,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return A.Mi()}}return s?A.Bi():A.newValue({booleanValue:r})}static xor(e,t){return(e||t)&&!(e&&t)}},zu=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,55094);let r=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return A.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();for(let o of i.value?.arrayValue?.values??[])switch(kt(s.value)&&kt(o)?"EQ":tr(s.value,o)){case"EQ":return A.newValue(Nt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:te(44608,{value:s.value,candidate:o})}return r?A.Bi():A.newValue(st)}},sd=class{constructor(e){this.expr=e}evaluate(e,t){return new Oi(new L("not",[new L("equal_any",this.expr.params)])).evaluate(e,t)}},id=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,23322);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return A.newValue(st);case"DOUBLE":return A.newValue({booleanValue:isNaN(ut(r.value))});case"NULL":return A.Bi();default:return A.Mi()}}},od=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,50406),new Oi(new L("not",[new L("is_nan",this.expr.params)])).evaluate(e,t)}},ad=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,23123),oe(this.expr.params[0]).evaluate(e,t).type){case"NULL":return A.newValue(Nt);case"UNSET":case"ERROR":return A.Mi();default:return A.newValue(st)}}},cd=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,23167),new Oi(new L("not",[new L("is_null",this.expr.params)])).evaluate(e,t)}},ud=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,5228),oe(this.expr.params[0]).evaluate(e,t).type==="ERROR"?A.newValue(Nt):A.newValue(st)}},ld=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,6877),oe(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return A.Mi();case"UNSET":return A.newValue(st);default:return A.newValue(Nt)}}},hd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,11706);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return r.value?.booleanValue?oe(this.expr.params[1]).evaluate(e,t):oe(this.expr.params[2]).evaluate(e,t);case"NULL":return oe(this.expr.params[2]).evaluate(e,t);default:return A.Mi()}}},Bd=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>oe(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ot(i.value,s.value)>0?i:s}return s===void 0?A.Bi():s}},fd=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>oe(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ot(i.value,s.value)<0?i:s}return s===void 0?A.Bi():s}},Pr=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return A.Mi()}let s=oe(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return A.Mi()}return this.Wi(r,s)}},dd=class extends Pr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return A.newValue(Nt);if(e.$i()||t.$i()||it(e.value)||it(t.value)||Qe(e.value)!==Qe(t.value))return A.newValue(st);switch(tr(e.value,t.value)){case"EQ":return A.newValue(Nt);case"NOT_EQ":return A.newValue(st);case"NULL":return A.Bi();default:te(44615,{left:e,right:t})}}},pd=class extends Pr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(tr(e.value,t.value)){case"EQ":return A.newValue(st);case"NOT_EQ":case"TYPE_MISMATCH":return A.newValue(Nt);case"NULL":return A.Bi();default:te(44614,{left:e,right:t})}}},gd=class extends Pr{constructor(e){super(e),this.expr=e}Wi(e,t){return Qe(e.value)!==Qe(t.value)||it(e.value)||it(t.value)?A.newValue(st):A.newValue({booleanValue:Ot(e.value,t.value)<0})}},md=class extends Pr{constructor(e){super(e),this.expr=e}Wi(e,t){return Qe(e.value)!==Qe(t.value)||it(e.value)||it(t.value)?A.newValue(st):tr(e.value,t.value)==="EQ"?A.newValue(Nt):A.newValue({booleanValue:Ot(e.value,t.value)<0})}},Cd=class extends Pr{constructor(e){super(e),this.expr=e}Wi(e,t){return Qe(e.value)!==Qe(t.value)||it(e.value)||it(t.value)?A.newValue(st):A.newValue({booleanValue:Ot(e.value,t.value)>0})}},Ed=class extends Pr{constructor(e){super(e),this.expr=e}Wi(e,t){return Qe(e.value)!==Qe(t.value)||it(e.value)||it(t.value)?A.newValue(st):tr(e.value,t.value)==="EQ"?A.newValue(Nt):A.newValue({booleanValue:Ot(e.value,t.value)>0})}},_d=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},yd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,216);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"ARRAY":{let s=r.value.arrayValue?.values??[];return A.newValue({arrayValue:{values:[...s].reverse()}})}default:return A.Mi()}}},wd=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===2,52884),new zu(new L("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},Dd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,1392);let r=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of o){let l=!1;r=!1;for(let B of c){switch(kt(u)&&kt(B)?"EQ":tr(u,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:te(44613,{value:B,search:u})}if(l)break}if(!l)return A.newValue(st)}return A.newValue(Nt)}},Id=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,2680);let r=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of o)switch(kt(u)&&kt(l)?"EQ":tr(u,l)){case"EQ":return A.newValue(Nt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:te(60403,{value:u,search:l})}return r?A.Bi():A.newValue(st)}},Td=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,38605);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"ARRAY":return A.newValue({integerValue:`${r.value?.arrayValue?.values?.length??0}`});default:return A.Mi()}}},bd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Ad=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1508);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"BYTES":{let s=r.value?.bytesValue;if(typeof s=="string"){let i=ke.fromBase64String(s).toUint8Array();return i.reverse(),A.newValue({bytesValue:ke.fromUint8Array(i).toBase64()})}return A.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=r.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,c=>c.segment).reverse();return A.newValue({stringValue:o.join("")})}default:return A.Mi()}}},vd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Sd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Rd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,19400);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=o.codePointAt(u+1);B!==void 0&&B>=56320&&B<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(r.value.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}default:return A.Mi()}}},Pd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,8486);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BYTES":{let s=r.value?.bytesValue;return typeof s=="string"?A.newValue({integerValue:ke.fromBase64String(s).toUint8Array().length}):A.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=o.codePointAt(u+1);if(B===void 0||!(B>=56320&&B<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(r.value?.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}case"NULL":return A.Bi();default:return A.Mi()}}},Nr=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return A.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":r=!0;break;default:return A.Mi()}return r?A.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},Nd=class extends Nr{Gi(e,t){try{let r=(function(o){let c="";for(let u=0;u<o.length;u++){let l=o.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=ou.compile(r);return A.newValue({booleanValue:s.matches(e)})}catch(r){return Yt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${r}`),A.Mi()}}},Od=class extends Nr{Gi(e,t){try{let r=ou.compile(t);return A.newValue({booleanValue:r.test(e)})}catch{return Yt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),A.Mi()}}},xd=class extends Nr{Gi(e,t){try{return A.newValue({booleanValue:ou.compile(t).matches(e)})}catch{return Yt(`Invalid regex pattern found in regex_match: ${t}, returning error`),A.Mi()}}},Fd=class extends Nr{Gi(e,t){return A.newValue({booleanValue:e.includes(t)})}},Ld=class extends Nr{Gi(e,t){return A.newValue({booleanValue:e.startsWith(t)})}},kd=class extends Nr{Gi(e,t){return A.newValue({booleanValue:e.endsWith(t)})}},Vd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,29079);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return A.newValue({stringValue:r.value?.stringValue?.toLowerCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Md=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,60487);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return A.newValue({stringValue:r.value?.stringValue?.toUpperCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Ud=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,28544);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return A.newValue({stringValue:r.value?.stringValue?.trim()});case"NULL":return A.Bi();default:return A.Mi()}}},Gd=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(o=>oe(o).evaluate(e,t)),s="",i=!1;for(let o of r)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return A.Mi()}return i?A.Bi():A.newValue({stringValue:s})}},Hd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,4483);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"UNSET":return A.Ni();case"MAP":break;default:return A.Mi()}let s=oe(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return A.Mi();let i=r.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?A.Ni():A.newValue(i)}},ma=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return A.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let o=YB(s.value),c=YB(i.value);if(o===void 0||c===void 0||o.values?.length!==c.values?.length)return A.Mi();let u=this.ji(o,c);return u===void 0||isNaN(u)?A.Mi():A.newValue({doubleValue:u})}},qd=class extends ma{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return;let i=0,o=0,c=0;for(let l=0;l<r.length;l++){if(!$n(r[l])||!$n(s[l]))return;let B=ut(r[l]),d=ut(s[l]);i+=B*d,o+=B*B,c+=d*d}let u=Math.sqrt(o)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},jd=class extends ma{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!$n(r[o])||!$n(s[o]))return;i+=ut(r[o])*ut(s[o])}return i}},Kd=class extends ma{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!$n(r[o])||!$n(s[o]))return;let c=ut(r[o]),u=ut(s[o]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},Jd=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,39044);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":{let s=YB(r.value);return A.newValue({integerValue:s?.values?.length??0})}case"NULL":return A.Bi();default:return A.Mi()}}},Ca=BigInt(-62135596800),Ea=BigInt(253402300799),Wu=BigInt(1e3),wr=BigInt(1e6),tv=Ca*Wu,nv=Ea*Wu+BigInt(999),rv=Ca*wr,sv=Ea*wr+BigInt(999999);function tg(n){return n>=rv&&n<=sv}function nw(n){return n>=Ca&&n<=Ea}function _a(n,e){let t=BigInt(n);return!(t<Ca||t>Ea)&&!(e<0||e>=1e9)&&(t!==Ca||e===0)&&!(t===Ea&&e>999999999)}function rw(n,e){return e<0?{seconds:n-1,nanos:e+1e9}:{seconds:n,nanos:e}}function ng(n){return BigInt(n.seconds)*wr+BigInt(Math.trunc(n.nanoseconds/1e3))}var ya=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return A.Bi();default:return A.Mi()}}},zd=class extends ya{toTimestamp(e){if(!tg(e))return A.Mi();let t=Number(e/wr),r=Number(e%wr*BigInt(1e3)),s=rw(t,r);return t=s.seconds,r=s.nanos,_a(t,r)?A.newValue({timestampValue:{seconds:t,nanos:r}}):A.Mi()}},Wd=class extends ya{toTimestamp(e){if(!(function(o){return o>=tv&&o<=nv})(e))return A.Mi();let t=Number(e/Wu),r=Number(e%Wu*BigInt(1e6)),s=rw(t,r);return t=s.seconds,r=s.nanos,_a(t,r)?A.newValue({timestampValue:{seconds:t,nanos:r}}):A.Mi()}},Qd=class extends ya{toTimestamp(e){if(!nw(e))return A.Mi();let t=Number(e);return A.newValue({timestampValue:{seconds:t,nanos:0}})}},wa=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let r=oe(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":return A.Bi();default:return A.Mi()}let s=zp(r.value.timestampValue);return _a(s.seconds,s.nanoseconds)?this.zi(s):A.Mi()}},$d=class extends wa{zi(e){let t=ng(e);return tg(t)?A.newValue({integerValue:`${t.toString()}`}):A.Mi()}},Yd=class extends wa{zi(e){let t=ng(e),r=t/BigInt(1e3),s=t%BigInt(1e3);return r>BigInt(0)||s===BigInt(0)?A.newValue({integerValue:r.toString()}):A.newValue({integerValue:(r-BigInt(1)).toString()})}},Xd=class extends wa{zi(e){let t=BigInt(e.seconds);return nw(t)?A.newValue({integerValue:t.toString()}):A.Mi()}},Qu=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let r=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":r=!0;break;default:return A.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t),o;switch(i.type){case"STRING":if(o=(function(W){switch(W){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return A.Mi();break;case"NULL":r=!0;break;default:return A.Mi()}let c=oe(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let u=BigInt(c.value.integerValue),l;try{switch(o){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return A.Mi()}if(o!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(o)))return A.Mi()}catch(G){return Yt(`Error during timestamp arithmetic: ${G}`),A.Mi()}let B=zp(s.value.timestampValue);if(!_a(B.seconds,B.nanoseconds))return A.Mi();let d=ng(B),m=this.Ji(d,l);if(!tg(m))return A.Mi();let w=Number(m/wr),p=m%wr,S=Number((p<0?p+wr:p)*BigInt(1e3)),P=p<0?w-1:w;return _a(P,S)?A.newValue({timestampValue:{seconds:P,nanos:S}}):A.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Zd=class extends Qu{Ji(e,t){return e+t}},ep=class extends Qu{Ji(e,t){return e-t}};/**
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
 */function Da(n){if((n=tw(n))instanceof vr)return`fld(${n.fieldName})`;if(n instanceof Si)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof Ge?`ref(${t.path})`:t instanceof Mt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(n.value)})`;if(n instanceof L)return`fn(${n.name},[${n.params.map(Da).join(",")}])`;if(n.expressionType==="ListOfExpressions")return`list([${n.fi.map(Da).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(n,null,2)}`)}function iv(n){if(n instanceof qu)return`${n._name}(${lu(n.fields)})`;if(n instanceof ju){let e=`${n._name}(${lu(n.accumulators)})`;return n.groups.size>0&&(e+=`grouping(${lu(n.groups)})`),e}if(n instanceof Ku)return`${n._name}(${lu(n.groups)})`;if(n instanceof Ri)return`${n._name}(${n.gi})`;if(n instanceof Pi)return`${n._name}(${n.collectionId})`;if(n instanceof pa)return`${n._name}()`;if(n instanceof ga)return`${n._name}(${n.yi.sort()})`;if(n instanceof Ni)return`${n._name}(${Da(n.condition)})`;if(n instanceof er)return`${n._name}(${n.limit})`;if(n instanceof ln)return`${n._name}(${(function(t){return t.map(r=>`${Da(r.expr)}${r.direction}`).join(",")})(n.orderings)})`;throw new Error(`Unrecognized stage ${n._name}`)}function lu(n){return`${Array.from(n.entries()).sort().map(([e,t])=>`${e}=${Da(t)}`).join(",")}`}function Kn(n){return n.stages.map(e=>iv(e)).join("|")}function sw(n,e){return Kn(n)===Kn(e)}function Xe(n){return n instanceof at}function k_(n){return Xe(n)?Kn(n):Wo(n)}function iw(n){return Xe(n)?Kn(n):(function(t){return`${Ty(Dn(t))}|lt:${t.limitType}`})(n)}function yl(n,e){return n instanceof at&&e instanceof at?sw(n,e):!(n instanceof at&&!(e instanceof at)||!(n instanceof at)&&e instanceof at)&&cA(n,e)}function ow(n){return cs(n)?Kn(n):Ty(n)}function aw(n,e){return n instanceof at&&e instanceof at?sw(n,e):!(n instanceof at&&!(e instanceof at)||!(n instanceof at)&&e instanceof at)&&by(n,e)}function ov(n,e){let t=(function(s){let i=!1,o=[];for(let c of s)if(c instanceof ln)if(i=!0,c.orderings.some(u=>u.expr instanceof vr&&u.expr.fieldName===Cn))o.push(c);else{let u=c.orderings.map(l=>l);u.push(pu(Cn).ascending()),o.push(new ln(u,{}))}else c instanceof er&&(i||(o.push(new ln([pu(Cn).ascending()],{})),i=!0)),o.push(c);return i||o.push(new ln([pu(Cn).ascending()],{})),o})(n.stages);if(n.userDataReader){let r=n.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(r))}return new at(n.userDataReader.serializer,t,e)}/**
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
 */var tp=class{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&Xb(i,e,r[s])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=zo(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=zo(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Oy();return this.mutations.forEach(s=>{let i=e.get(s.key),o=i.overlayedDocument,c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;let u=Cy(o,c);u!==null&&r.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(ae.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),me())}isEqual(e){return this.batchId===e.batchId&&li(this.mutations,e.mutations,(t,r)=>E_(t,r))&&li(this.baseMutations,e.baseMutations,(t,r)=>E_(t,r))}},np=class n{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){ee(e.mutations.length===r.length,58842,{Yi:e.mutations.length,Zi:r.length});let s=(function(){return hA})(),i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new n(e,t,r,s)}};/**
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
 */var cw="";function av(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=V_(e)),e=cv(n.get(t),e);return V_(e)}function cv(n,e){let t=e,r=n.length;for(let s=0;s<r;s++){let i=n.charAt(s);switch(i){case"\0":t+="";break;case cw:t+="";break;default:t+=i}}return t}function V_(n){return n+cw+""}/**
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
 */var uv="remoteDocuments",uw="owner";var lw="mutationQueues";var hw="mutations";/**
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
 */var Bw="documentMutations",lv="remoteDocumentsV14";var fw="remoteDocumentGlobal";var dw="targets";var pw="targetDocuments";var gw="targetGlobal",mw="collectionParents";var Cw="clientMetadata";var Ew="bundles";var _w="namedQueries";var hv="indexConfiguration";var Bv="indexState";var fv="indexEntries";var yw="documentOverlays";var dv="globals";var pv=[lw,hw,Bw,uv,dw,uw,gw,pw,Cw,fw,mw,Ew,_w],tO=[...pv,yw],gv=[lw,hw,Bw,lv,dw,uw,gw,pw,Cw,fw,mw,Ew,_w,yw],mv=gv,Cv=[...mv,hv,Bv,fv];var nO=[...Cv,dv];/**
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
 */var rp=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var xi=class n{constructor(e,t,r,s,i=ae.min(),o=ae.min(),c=ke.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var sp=class{constructor(e){this.es=e}};function Ev(n){let e=AA({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ca(e,e.limit,"L"):e}/**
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
 */var $u=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Oe(e.integerValue));else if("doubleValue"in e){let r=Oe(e.doubleValue);this.ds(r,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(un(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let r=jp(e);if(r===Ce.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(r===Ce.ge)this.Ss(e.mapValue,t);else if(r===Ce.me)this.As(t,999);else if(r===Ce.fe)this.As(t,7);else if(r===Ce.de){let s=e.mapValue?.fields,i=s?.[pi],o=i?.bytesValue,c=un(o).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(ke.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(r===Ce.Pe)this.vs(e.mapValue,t);else if(r===Ce.Ve)this.Ds(e.mapValue,t);else if(r===Ce.Ie)this.Cs(e.mapValue,t);else if(r===Ce.Re)this.Fs(e.mapValue,t);else if(r===Ce.Ae){let s=parseFloat(e.mapValue.fields[Qn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):te(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Bi(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Oe(e.fields[Lr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Wn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let r=e.fields||{};this.As(t,55);for(let s of Object.keys(r))this.ps(s,t),this.Is(r[s],t)}Ss(e,t){let r=e.fields||{};this.As(t,53);let s=gs,i=r[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Oe(i)),this.ps(s,t),this.Is(r[s],t)}Ms(e,t){let r=e.values||[];this.As(t,50);for(let s of r)this.Is(s,t)}ws(e,t){this.As(t,37);let r=e.split("/").filter(s=>s.length>0);ne.fromSegments(r.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let r=e.fields||{};r&&this.Os(r[Gn].mapValue,t)}Cs(e,t){this.As(t,43);let r=e.fields||{},s=r[ms]?.stringValue||"";t.ys(un(s))}xs(e,t){this.As(t,31);let r=e.fields||{},s=r[pi]?.bytesValue||"";t.ys(un(s)),this.gs(t)}vs(e,t){this.As(t,47);let r=e.fields||{},s=r[En]?.mapValue?.fields||{};s&&(t.Ls(s[fi]?.stringValue||""),t.Ls(s[di]?.stringValue||"")),this.gs(t)}};$u.$s=new $u;/**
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
 */var ip=class{constructor(){this.f_=new op}addToCollectionParentIndex(e,t){return this.f_.add(t),H.resolve()}getCollectionParents(e,t){return H.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return H.resolve()}deleteFieldIndex(e,t){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,t){return H.resolve()}getDocumentsMatchingTarget(e,t){return H.resolve(null)}getIndexType(e,t){return H.resolve(0)}getFieldIndexes(e,t){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,t){return H.resolve(Ts.min())}getMinOffsetFromCollectionGroup(e,t){return H.resolve(Ts.min())}updateCollectionGroup(e,t,r){return H.resolve()}updateIndexEntries(e,t){return H.resolve()}},op=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Ze(Te.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ze(Te.comparator)).toArray()}};/**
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
 */var rO=new Uint8Array(0);/**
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
 */var Rs=class n{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new n(0)}static j_(){return new n(-1)}};/**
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
function ww(n,e){let t=e;for(let r of n.stages)t=yv({serializer:n.serializer,serverTimestampBehavior:n.listenOptions?.serverTimestampBehavior},r,t);return t}function wl(n,e){return ww(n,[e]).length>0}function _v(n,e){return Xe(n)?wl(n,e):fl(n,e)}function yv(n,e,t){if(e instanceof Ri)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Ni)return(function(s,i,o){return o.filter(c=>{let u=Xo(oe(i.condition).evaluate(s,c));return u!==void 0&&Xt(u,Nt)})})(n,e,t);if(e instanceof Pi)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof pa)return(function(s,i,o){return o.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof ga)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof er)return(function(s,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof ln)return(function(s,i,o){let c=i.orderings.map(u=>({no:oe(u.expr),direction:u.direction}));return[...o].sort((u,l)=>{for(let{no:B,direction:d}of c){let m=Xo(B.evaluate(s,u)),w=Xo(B.evaluate(s,l)),p=Ot(m??gi,w??gi);if(p!==0)return d==="ascending"?p:-p}return 0})})(n,e,t);throw new Error(`Unknown stage: ${e._name}`)}function ap(n){let e=(function(r){for(let s=r.stages.length-1;s>=0;s--){let i=r.stages[s];if(i instanceof ln)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(n);return(t,r)=>{for(let s of e){let i=Xo(oe(s.expr).evaluate({serializer:n.serializer},t)),o=Xo(oe(s.expr).evaluate({serializer:n.serializer},r)),c=Ot(i||gi,o||gi);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function jB(n){for(let e=n.stages.length-1;e>=0;e--){let t=n.stages[e];if(t instanceof er)return{limit:t.limit}}}/**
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
 */var cp=class{constructor(){this.changes=new Xn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ut.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?H.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var up=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var lp=class{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&zo(r.mutation,s,Qt.empty(),Le.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,me()).next(()=>r))}getLocalViewOfDocuments(e,t,r=me()){let s=_r();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=ni();return i.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=_r();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,me()))}populateOverlays(e,t,r){let s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=Rt(),o=Qo(),c=(function(){return Qo()})();return t.forEach((u,l)=>{let B=r.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof In)?i=i.insert(l.key,l):B!==void 0?(o.set(l.key,B.mutation.getFieldMask()),zo(B.mutation,l,B.mutation.getFieldMask(),Le.now())):o.set(l.key,Qt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,B)=>o.set(l,B)),t.forEach((l,B)=>c.set(l,new up(B,o.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let r=Qo(),s=new Ve((o,c)=>o-c),i=me();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let B=r.get(u)||Qt.empty();B=c.applyToLocalView(l,B),r.set(u,B);let d=(s.get(c.batchId)||me()).add(u);s=s.insert(c.batchId,d)})}).next(()=>{let o=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,B=u.value,d=Oy();B.forEach(m=>{if(!i.has(m)){let w=Cy(t.get(m),r.get(m));w!==null&&d.set(m,w),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,l,d))}return H.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return Xe(t)?this.getDocumentsMatchingPipeline(e,t,r,s):oA(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):hl(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{let o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):H.resolve(_r()),c=aa,u=i;return o.next(l=>H.forEach(l,(B,d)=>(c<d.largestBatchId&&(c=d.largestBatchId),i.get(B)?H.resolve():this.remoteDocumentCache.getEntry(e,B).next(m=>{u=u.insert(B,m)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,me())).next(B=>({batchId:c,changes:Ny(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ne(t)).next(r=>{let s=ni();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){let i=t.collectionGroup,o=ni();return this.indexManager.getCollectionParents(e,i).next(c=>H.forEach(c,u=>{let l=(function(d,m){return new Tr(m,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,r,s).next(B=>{B.forEach((d,m)=>{o=o.insert(d,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>fl(t,c)))}getDocumentsMatchingPipeline(e,t,r,s){if(yr(t)==="collection_group"){let i=eg(t),o=ni();return this.indexManager.getCollectionParents(e,i).next(c=>H.forEach(c,u=>{let l=(function(d,m){let w=d.stages.map(p=>p instanceof Pi?new Ri(m.canonicalString(),{}):p);return new at(d.serializer,w)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,r,s).next(B=>{B.forEach((d,m)=>{o=o.insert(d,m)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,r.largestBatchId).next(o=>{switch(i=o,yr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s);case"documents":let c=me();for(let u of Jf(t))c=c.add(ne.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new q("invalid-argument",`Invalid pipeline source to execute offline: ${Kn(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>wl(t,c)))}}retrieveMatchingLocalDocuments(e,t,r){e.forEach((i,o)=>{let c=o.getKey();t.get(c)===null&&(t=t.insert(c,Ut.newInvalidDocument(c)))});let s=ni();return t.forEach((i,o)=>{let c=e.get(i);c!==void 0&&zo(c.mutation,o,Qt.empty(),Le.now()),r(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(e,t,r){switch(yr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Te.fromString(_l(t)),r);case"collection_group":throw new q("invalid-argument",`Unexpected collection group pipeline: ${Kn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Jf(t).map(s=>ne.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new q("invalid-argument",`Failed to get overlays for pipeline: ${Kn(t)}`)}}};/**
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
 */var hp=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return H.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Vt(s.createTime)}})(t)),H.resolve()}getNamedQuery(e,t){return H.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:Ev(s.bundledQuery),readTime:Vt(s.readTime)}})(t)),H.resolve()}};/**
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
 */var Bp=class{constructor(){this.overlays=new Ve(ne.comparator),this.ho=new Map}getOverlay(e,t){return H.resolve(this.overlays.get(t))}getOverlays(e,t){let r=_r();return H.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}getAllOverlays(e,t){let r=_r();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&r.set(s,i)}),H.resolve(r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.hs(e,t,i)}),H.resolve()}removeOverlaysForBatchId(e,t,r){let s=this.ho.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(r)),H.resolve()}getOverlaysForCollection(e,t,r){let s=_r(),i=t.length+1,o=new ne(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return H.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Ve((l,B)=>l-B),o=this.overlays.getIterator();for(;o.hasNext();){let l=o.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let B=i.get(l.largestBatchId);B===null&&(B=_r(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let c=_r(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,B)=>c.set(l,B)),!(c.size()>=s)););return H.resolve(c)}hs(e,t,r){let s=this.overlays.get(r.key);if(s!==null){let o=this.ho.get(s.largestBatchId).delete(r.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new rp(t,r));let i=this.ho.get(t);i===void 0&&(i=me(),this.ho.set(t,i)),this.ho.set(t,i.add(r.key))}};/**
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
 */var fp=class{constructor(){this.sessionToken=ke.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,H.resolve()}};/**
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
 */var Ia=class{constructor(){this.To=new Ze(We.Po),this.Io=new Ze(We.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let r=new We(e,t);this.To=this.To.add(r),this.Io=this.Io.add(r)}Ao(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vo(new We(e,t))}fo(e,t){e.forEach(r=>this.removeReference(r,t))}mo(e){let t=new ne(new Te([])),r=new We(t,e),s=new We(t,e+1),i=[];return this.Io.forEachInRange([r,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ne(new Te([])),r=new We(t,e),s=new We(t,e+1),i=me();return this.Io.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){let t=new We(e,0),r=this.To.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},We=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ne.comparator(e.key,t.key)||de(e.wo,t.wo)}static Ro(e,t){return de(e.wo,t.wo)||ne.comparator(e.key,t.key)}};/**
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
 */var dp=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Ze(We.Po)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new tp(i,t,r,s);this.mutationQueue.push(o);for(let c of s)this.bo=this.bo.add(new We(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return H.resolve(o)}lookupMutationBatch(e,t){return H.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,s=this.xo(r),i=s<0?0:s;return H.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?Hp:this.ss-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new We(t,0),s=new We(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([r,s],o=>{let c=this.So(o.wo);i.push(c)}),H.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ze(de);return t.forEach(s=>{let i=new We(s,0),o=new We(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],c=>{r=r.add(c.wo)})}),H.resolve(this.vo(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,s=r.length+1,i=r;ne.isDocumentKey(i)||(i=i.child(""));let o=new We(new ne(i),0),c=new Ze(de);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},o),H.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(r=>{let s=this.So(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ee(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.bo;return H.forEach(t.mutations,s=>{let i=new We(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=r})}cs(e){}containsKey(e,t){let r=new We(t,0),s=this.bo.firstAfterOrEqual(r);return H.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var pp=class{constructor(e){this.Co=e,this.docs=(function(){return new Ve(ne.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Co(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return H.resolve(r?r.document.mutableCopy():Ut.newInvalidDocument(t))}getEntries(e,t){let r=Rt();return t.forEach(s=>{let i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Ut.newInvalidDocument(s))}),H.resolve(r)}getAllEntries(e){let t=Rt();return this.docs.forEach((r,s)=>{t=t.insert(r,s.document)}),H.resolve(t)}getDocumentsMatchingQuery(e,t,r,s){let i,o;Xe(t)?(i=Te.fromString(_l(t)),o=B=>wl(t,B)):(i=t.path,o=B=>fl(t,B));let c=Rt(),u=new ne(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:B,value:{document:d}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||sA(rA(d),r)<=0||(s.has(d.key)||o(d))&&(c=c.insert(d.key,d.mutableCopy()))}return H.resolve(c)}getAllFromCollectionGroup(e,t,r,s){te(9500)}Fo(e,t){return H.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new gp(this)}getSize(e){return H.resolve(this.size)}},gp=class extends cp{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(r)}),H.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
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
 */var mp=class{constructor(e){this.persistence=e,this.Oo=new Xn(t=>ow(t),aw),this.lastRemoteSnapshotVersion=ae.min(),this.highestTargetId=0,this.Mo=0,this.No=new Ia,this.targetCount=0,this.Bo=Rs.G_()}forEachTarget(e,t){return this.Oo.forEach((r,s)=>t(s)),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Mo&&(this.Mo=t),H.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Rs(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,H.resolve()}updateTargetData(e,t){return this.J_(t),H.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,t,r){let s=0,i=[];return this.Oo.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),H.waitFor(i).next(()=>s)}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,t){let r=this.Oo.get(t)||null;return H.resolve(r)}addMatchingKeys(e,t,r){return this.No.Ao(t,r),H.resolve()}removeMatchingKeys(e,t,r){this.No.fo(t,r);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),H.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),H.resolve()}getMatchingKeysForTargetId(e,t){let r=this.No.yo(t);return H.resolve(r)}containsKey(e,t){return H.resolve(this.No.containsKey(t))}};/**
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
 */var Yu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Ai(0),this.Uo=!1,this.Uo=!0,this.ko=new fp,this.referenceDelegate=e(this),this.Qo=new mp(this),this.indexManager=new ip,this.remoteDocumentCache=(function(s){return new pp(s)})(r=>this.referenceDelegate.qo(r)),this.serializer=new sp(t),this.Ko=new hp(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Bp,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.Lo[e.toKey()];return r||(r=new dp(t,this.referenceDelegate),this.Lo[e.toKey()]=r),r}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,r){Y("MemoryPersistence","Starting transaction:",e);let s=new Cp(this.$o.next());return this.referenceDelegate.Wo(),r(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return H.or(Object.values(this.Lo).map(r=>()=>r.containsKey(e,t)))}},Cp=class extends Sf{constructor(e){super(),this.currentSequenceNumber=e}},Ep=class n{constructor(e){this.persistence=e,this.zo=new Ia,this.Ho=null}static Jo(e){return new n(e)}get Yo(){if(this.Ho)return this.Ho;throw te(60996)}addReference(e,t,r){return this.zo.addReference(r,t),this.Yo.delete(r.toString()),H.resolve()}removeReference(e,t,r){return this.zo.removeReference(r,t),this.Yo.add(r.toString()),H.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),H.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.Yo,r=>{let s=ne.fromPath(r);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,ae.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(r=>{r?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return H.or([()=>H.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},Xu=class n{constructor(e,t){this.persistence=e,this.Xo=new Xn(r=>av(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=HA(this,t)}static Jo(e,t){return new n(e,t)}Wo(){}Go(e){return H.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(s=>r+s))}Z_(e){let t=0;return this.Ri(e,r=>{t++}).next(()=>t)}Ri(e,t){return H.forEach(this.Xo,(r,s)=>this.eo(e,r,s).next(i=>i?H.resolve():t(s)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,o=>this.eo(e,o,t).next(c=>{c||(r++,i.removeEntry(o,ae.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),H.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),H.resolve()}removeReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),H.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=_u(e.data.value)),t}eo(e,t,r){return H.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return H.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var _p=class n{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Ua=r,this.ka=s}static Qa(e,t){let r=me(),s=me();for(let i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new n(e,t.fromCache,r,s)}};/**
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
 */function wv(n,e){return ne.comparator(n.key,e.key)}/**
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
 */var yp=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var wp=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return dC()?8:UA(Bt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,r,s){let i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;let o=new yp;return this.Ja(e,t,o).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,o,c.size)})}).next(()=>i.result)}Ya(e,t,r,s){return Xe(t)?H.resolve():r.documentReadCount<this.Wa?(ei()<=ge.DEBUG&&Y("QueryEngine","SDK will not create cache indexes for query:",Wo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),H.resolve()):(ei()<=ge.DEBUG&&Y("QueryEngine","Query:",Wo(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Ga*s?(ei()<=ge.DEBUG&&Y("QueryEngine","The SDK decides to create cache indexes for query:",Wo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Dn(t))):H.resolve())}za(e,t){if(Xe(t))return H.resolve(null);let r=t;if(T_(r))return H.resolve(null);let s=Dn(r);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(r.limit!==null&&i===1&&(r=ca(r,null,"F"),s=Dn(r)),this.indexManager.getDocumentsMatchingTarget(e,s).next(o=>{let c=me(...o);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let B=this.Za(r,u);return this.Xa(r,B,c,l.readTime)?this.za(e,ca(r,null,"F")):this.eu(e,B,r,l)}))})))}Ha(e,t,r,s){return(Xe(t)?(function(o){for(let c of o.stages){if(c instanceof er||c instanceof Ju)return!1;if(c instanceof Ni){if(c.condition instanceof Uu&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof vr&&c.condition._expr.params[0].fieldName===Cn)continue;return!1}}return!0})(t):T_(t))||s.isEqual(ae.min())?H.resolve(null):this.ja.getDocuments(e,r).next(i=>{let o=this.Za(t,i);return this.Xa(t,o,r,s)?H.resolve(null):(ei()<=ge.DEBUG&&Y("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),k_(t)),this.eu(e,o,t,nA(s,aa)).next(c=>c))})}Za(e,t){let r,s;return Xe(e)?(r=new Ze(wv),s=i=>wl(e,i)):(r=new Ze(Jp(e)),s=i=>fl(e,i)),t.forEach((i,o)=>{s(o)&&(r=r.add(o))}),r}Xa(e,t,r,s){if(Xe(e))return(function(c){return c.stages.some(u=>u instanceof er||u instanceof Ju)})(e);if(e.limit===null)return!1;if(r.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,r){return ei()<=ge.DEBUG&&Y("QueryEngine","Using full collection scan to execute query:",k_(t)),this.ja.getDocumentsMatchingQuery(e,t,Ts.min(),r)}eu(e,t,r,s){return this.ja.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}};/**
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
 */var rg="LocalStore",Dv=3e8,Dp=class{constructor(e,t,r,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Ve(de),this.ru=new Xn(i=>ow(i),aw),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(r)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new lp(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function Iv(n,e,t,r){return new Dp(n,e,t,r)}async function Dw(n,e){let t=ce(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{let o=[],c=[],u=me();for(let l of s){o.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}for(let l of i){c.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}return t.localDocuments.getDocuments(r,u).next(l=>({ou:l,removedBatchIds:o,addedBatchIds:c}))})})}function Tv(n,e){let t=ce(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,B){let d=l.batch,m=d.keys(),w=H.resolve();return m.forEach(p=>{w=w.next(()=>B.getEntry(u,p)).next(S=>{let P=l.docVersions.get(p);ee(P!==null,48541),S.version.compareTo(P)<0&&(d.applyToRemoteDocument(S,l),S.isValidDocument()&&(S.setReadTime(l.commitVersion),B.addEntry(S)))})}),w.next(()=>c.mutationQueue.removeMutationBatch(u,d))})(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=me();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function Iw(n){let e=ce(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function bv(n,e){let t=ce(n),r=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let o=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((B,d)=>{let m=s.get(d);if(!m)return;c.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,d)));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?w=w.withResumeToken(ke.EMPTY_BYTE_STRING,ae.min()).withLastLimboFreeSnapshotVersion(ae.min()):B.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(B.resumeToken,r)),s=s.insert(d,w),(function(S,P,G){return S.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=Dv?!0:G.addedDocuments.size+G.modifiedDocuments.size+G.removedDocuments.size>0})(m,w,B)&&c.push(t.Qo.updateTargetData(i,w))});let u=Rt(),l=me();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),c.push(Av(i,o,e.documentUpdates).next(B=>{u=B.au,l=B.uu})),!r.isEqual(ae.min())){let B=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(B)}return H.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function Av(n,e,t){let r=me(),s=me();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=Rt();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(ae.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):Y(rg,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:o,uu:s}})}function vv(n,e){let t=ce(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Hp),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Sv(n,e){let t=ce(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Qo.getTargetData(r,e).next(i=>i?(s=i,H.resolve(s)):t.Qo.allocateTargetId(r).next(o=>(s=new xi(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Qo.addTargetData(r,s).next(()=>s))))}).then(r=>{let s=t.nu.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(r.targetId,r),t.ru.set(e,r.targetId)),r})}async function Ip(n,e,t){let r=ce(n),s=r.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Mi(o))throw o;Y(rg,`Failed to update sequence numbers for target ${e}: ${o}`)}r.nu=r.nu.remove(e),r.ru.delete(s.target)}function M_(n,e,t){let r=ce(n),s=ae.min(),i=me();return r.persistence.runTransaction("Execute query","readwrite",o=>(function(u,l,B){let d=ce(u),m=d.ru.get(B);return m!==void 0?H.resolve(d.nu.get(m)):d.Qo.getTargetData(l,B)})(r,o,Xe(e)?e:Dn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Qo.getMatchingKeysForTargetId(o,c.targetId).next(u=>{i=u})}).next(()=>r.tu.getDocumentsMatchingQuery(o,e,t?s:ae.min(),t?i:me())).next(c=>(Rv(r,c),{documents:c,cu:i})))}function Rv(n,e){e.forEach((t,r)=>{let s=r.key.getCollectionGroup(),i=n.iu.get(s)||ae.min();r.readTime.compareTo(i)>0&&n.iu.set(s,r.readTime)})}/**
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
 */var Tp=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(zn(t),this.Au=!1):Y("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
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
 */var vn="RemoteStore",bp=class{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Rs(1e3),this.xu=new Rs(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{r.enqueueAndForget(async()=>{xs(this)&&(Y(vn,"Restarting streams for network reachability change."),await(async function(u){let l=ce(u);l.vu.add(4),await Ma(l),l.Fu.set("Unknown"),l.vu.delete(4),await Dl(l)})(this))})}),this.Fu=new Tp(r,s)}};async function Dl(n){if(xs(n))for(let e of n.Du)await e(!0)}async function Ma(n){for(let e of n.Du)await e(!1)}function Ap(n,e){return n.wu.get(e)||void 0}function Tw(n,e){let t=ce(n),r=Ap(t,e.targetId);if(r!==void 0&&t.yu.has(r))return;let s=(function(c,u){let l=Ap(c,u);l!==void 0&&c.bu.delete(l);let B=(function(m,w){return w%2!=0?m.xu.next():m.Su.next()})(c,u);return c.wu.set(u,B),c.bu.set(B,u),B})(t,e.targetId);Y(vn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new xi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),ag(t)?og(t):Ui(t).cr()&&ig(t,i)}function sg(n,e){let t=ce(n),r=Ui(t),s=Ap(t,e);Y(vn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),r.cr()&&bw(t,s),t.yu.size===0&&(r.cr()?r.hr():xs(t)&&t.Fu.set("Unknown"))}function ig(n,e){if(n.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ae.min())>0){let t=n.bu.get(e.targetId);if(t===void 0)return void Y(vn,"SDK target ID not found for remote ID: "+e.targetId);let r=n.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(r)}Ui(n).wr(e)}function bw(n,e){n.Ou.st(e),Ui(n).br(e)}function og(n){n.Ou=new Bf({getRemoteKeysForTarget:e=>{let t=n.bu.get(e);return t!==void 0?n.remoteSyncer.getRemoteKeysForTarget(t):me()},Nt:e=>n.yu.get(e)||null,vt:()=>n.datastore.serializer.databaseId}),Ui(n).start(),n.Fu.Vu()}function ag(n){return xs(n)&&!Ui(n).ur()&&n.yu.size>0}function xs(n){return ce(n).vu.size===0}function Aw(n){n.Ou=void 0}async function Pv(n){n.Fu.set("Online")}async function Nv(n){n.yu.forEach((e,t)=>{ig(n,e)})}async function Ov(n,e){Aw(n),ag(n)?(n.Fu.mu(e),og(n)):n.Fu.set("Unknown")}async function xv(n,e,t){if(n.Fu.set("Online"),e instanceof Tu&&e.state===2&&e.cause)try{await(async function(s,i){let o=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,o),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(n,e)}catch(r){Y(vn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Zu(n,r)}else if(e instanceof ci?n.Ou.It(e):e instanceof Iu?n.Ou.yt(e):n.Ou.Vt(e),!t.isEqual(ae.min()))try{let r=await Iw(n.localStore);t.compareTo(r)>=0&&await(function(i,o){let c=i.Ou.Ct(o);c.targetChanges.forEach((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(B);d&&i.yu.set(B,d.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,B)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(ke.EMPTY_BYTE_STRING,d.snapshotVersion)),bw(i,l);let m=new xi(d.target,l,B,d.sequenceNumber);ig(i,m)});let u=(function(B,d){let m=new Map;d.targetChanges.forEach((p,S)=>{let P=B.bu.get(S);P!==void 0&&m.set(P,p)});let w=new Ve(de);return d.targetMismatches.forEach((p,S)=>{let P=B.bu.get(p);P!==void 0&&(w=w.insert(P,S))}),new ua(d.snapshotVersion,m,w,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(n,t)}catch(r){Y(vn,"Failed to raise snapshot:",r),await Zu(n,r)}}async function Zu(n,e,t){if(!Mi(e))throw e;n.vu.add(1),await Ma(n),n.Fu.set("Offline"),t||(t=()=>Iw(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{Y(vn,"Retrying IndexedDB access"),await t(),n.vu.delete(1),await Dl(n)})}function vw(n,e){return e().catch(t=>Zu(n,t,e))}async function Il(n){let e=ce(n),t=Or(e),r=e.gu.length>0?e.gu[e.gu.length-1].batchId:Hp;for(;Fv(e);)try{let s=await vv(e.localStore,r);if(s===null){e.gu.length===0&&t.hr();break}r=s.batchId,Lv(e,s)}catch(s){await Zu(e,s)}Sw(e)&&Rw(e)}function Fv(n){return xs(n)&&n.gu.length<10}function Lv(n,e){n.gu.push(e);let t=Or(n);t.cr()&&t.Sr&&t.vr(e.mutations)}function Sw(n){return xs(n)&&!Or(n).ur()&&n.gu.length>0}function Rw(n){Or(n).start()}async function kv(n){Or(n).Fr()}async function Vv(n){let e=Or(n);for(let t of n.gu)e.vr(t.mutations)}async function Mv(n,e,t){let r=n.gu.shift(),s=np.from(r,e,t);await vw(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await Il(n)}async function Uv(n,e){e&&Or(n).Sr&&await(async function(r,s){if((function(o){return Sy(o)&&o!==F.ABORTED})(s.code)){let i=r.gu.shift();Or(r).Er(),await vw(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Il(r)}})(n,e),Sw(n)&&Rw(n)}async function U_(n,e){let t=ce(n);t.asyncQueue.verifyOperationInProgress(),Y(vn,"RemoteStore received new credentials");let r=xs(t);t.vu.add(3),await Ma(t),r&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await Dl(t)}async function Gv(n,e){let t=ce(n);e?(t.vu.delete(2),await Dl(t)):e||(t.vu.add(2),await Ma(t),t.Fu.set("Unknown"))}function Ui(n){return n.Mu||(n.Mu=(function(t,r,s){let i=ce(t);return i.Mr(),new Tf(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:Pv.bind(null,n),wn:Nv.bind(null,n),Sn:Ov.bind(null,n),yr:xv.bind(null,n)}),n.Du.push(async e=>{e?(n.Mu.Er(),ag(n)?og(n):n.Fu.set("Unknown")):(await n.Mu.stop(),Aw(n))})),n.Mu}function Or(n){return n.Nu||(n.Nu=(function(t,r,s){let i=ce(t);return i.Mr(),new bf(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:()=>Promise.resolve(),wn:kv.bind(null,n),Sn:Uv.bind(null,n),Dr:Vv.bind(null,n),Cr:Mv.bind(null,n)}),n.Du.push(async e=>{e?(n.Nu.Er(),await Il(n)):(await n.Nu.stop(),n.gu.length>0&&(Y(vn,`Stopping write stream with ${n.gu.length} pending writes`),n.gu=[]))})),n.Nu}/**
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
 */var Ta=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):zn("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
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
 */var vp=class n{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new $t,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){let o=Date.now()+r,c=new n(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function cg(n,e){if(zn("AsyncQueue",`${e}: ${n}`),Mi(n))return new q(F.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */var el=class{constructor(){this.activeTargetIds=dA()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Sp=class{constructor(){this.Qc=new el,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,r){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new el,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */function KB(){return typeof document<"u"?document:null}/**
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
 */var ba=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ne.comparator(t.key,r.key):(t,r)=>ne.comparator(t.key,r.key),this.keyedMap=ni(),this.sortedSet=new Ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};/**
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
 */var tl=class{constructor(){this.Kc=new Ve(ne.comparator)}track(e){let t=e.doc.key,r=this.Kc.get(t);r?e.type!==0&&r.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&r.type!==1?this.Kc=this.Kc.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.Kc=this.Kc.remove(t):e.type===1&&r.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):te(63341,{Bt:e,Wc:r}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,r)=>{e.push(r)}),e}},Fi=class n{constructor(e,t,r,s,i,o,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,s,i){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,ba.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&yl(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}};/**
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
 */var Rp=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Pp=class{constructor(){this.queries=G_(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,r){let s=ce(t),i=s.queries;s.queries=G_(),i.forEach((o,c)=>{for(let u of c.zc)u.onError(r)})})(this,new q(F.ABORTED,"Firestore shutting down"))}};function G_(){return new Xn(n=>iw(n),yl)}async function ug(n,e){let t=ce(n),r=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(r=2):(i=new Rp,r=e.Jc()?0:1);try{switch(r){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){let c=cg(o,`Initialization of query '${Xe(e.query)?Kn(e.query):Wo(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&hg(t)}async function lg(n,e){let t=ce(n),r=e.query,s=3,i=t.queries.get(r);if(i){let o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function Hv(n,e){let t=ce(n),r=!1;for(let s of e){let i=s.query,o=t.queries.get(i);if(o){for(let c of o.zc)c.Xc(s)&&(r=!0);o.jc=s}}r&&hg(t)}function qv(n,e,t){let r=ce(n),s=r.queries.get(e);if(s)for(let i of s.zc)i.onError(t);r.queries.delete(e)}function hg(n){n.Yc.forEach(e=>{e.next()})}var Np;(function(n){n.Default="default",n.Cache="cache"})(Np||(Np={}));var Aa=class{constructor(e,t,r){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=r||{}}Xc(e){if(!this.options.includeMetadataChanges){let r=[];for(let s of e.docChanges)s.type!==3&&r.push(s);e=new Fi(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let r=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Fi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Np.Cache}};/**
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
 */var nl=class{constructor(e){this.key=e}},rl=class{constructor(e){this.key=e}},Op=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=me(),this.mutatedKeys=me(),this.Rl=Xe(e)?ap(e):Jp(e),this.Al=new ba(this.Rl)}get Vl(){return this.Tl}dl(e,t){let r=t?t.fl:new tl,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((d,m)=>{let w=s.get(d),p=_v(this.query,m)?m:null,S=!!w&&this.mutatedKeys.has(w.key),P=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),G=!1;w&&p?w.data.isEqual(p.data)?S!==P&&(r.track({type:3,doc:p}),G=!0):this.pl(w,p)||(r.track({type:2,doc:p}),G=!0,(u&&this.Rl(p,u)>0||l&&this.Rl(p,l)<0)&&(c=!0)):!w&&p?(r.track({type:0,doc:p}),G=!0):w&&!p&&(r.track({type:1,doc:w}),G=!0,(u||l)&&(c=!0)),G&&(p?(o=o.add(p),i=P?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});let B=this.gl(this.query);if(B)if(Xe(this.query)){let d=[];o.forEach(p=>d.push(p));let m=ww(this.query,d),w=new ba(ap(this.query));for(let p of m)w=w.add(p);o.forEach(p=>{w.has(p.key)||(i=i.delete(p.key),r.track({type:1,doc:p}))}),o=w}else{let d=this.yl(this.query);for(;o.size>B;){let m=d==="F"?o.last():o.first();o=o.delete(m.key),i=i.delete(m.key),r.track({type:1,doc:m})}}return{Al:o,fl:r,Xa:c,mutatedKeys:i}}gl(e){return Xe(e)?jB(e)?.limit:e.limit||void 0}yl(e){if(Xe(e)){let t=jB(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Xe(e)){let r=jB(e)?.limit;return[t.size===r?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let o=e.fl.Gc();o.sort((B,d)=>(function(w,p){let S=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return te(20277,{Bt:P})}};return S(w)-S(p)})(B.type,d.type)||this.Rl(B.doc,d.doc)),this.wl(r),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,o.length!==0||l?{snapshot:new Fi(this.query,e.Al,i,o,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new tl,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=me(),this.Al.forEach(r=>{this.xl(r.key)&&(this.Il=this.Il.add(r.key))});let t=[];return e.forEach(r=>{this.Il.has(r)||t.push(new rl(r))}),this.Il.forEach(r=>{e.has(r)||t.push(new nl(r))}),t}vl(e){this.Tl=e.cu,this.Il=me();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Fi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},Bg="SyncEngine",xp=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Fp=class{constructor(e){this.key=e,this.Cl=!1}},Lp=class{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new Xn(c=>iw(c),yl),this.Ml=new Map,this.Nl=new Set,this.Bl=new Ve(ne.comparator),this.Ll=new Map,this.$l=new Ia,this.Ul={},this.kl=new Map,this.Ql=Rs.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function jv(n,e,t=!0){let r=Lw(n),s,i=r.Ol.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await Pw(r,e,t,!0),s}async function Kv(n,e){let t=Lw(n);await Pw(t,e,!0,!1)}async function Pw(n,e,t,r){let s=await Sv(n.localStore,Xe(e)?e:Dn(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t),c;return r&&(c=await Jv(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Tw(n.remoteStore,s),c}async function Jv(n,e,t,r,s){n.Kl=(d,m,w)=>(async function(S,P,G,W){let K=P.view.dl(G);K.Xa&&(K=await M_(S.localStore,P.query,!1).then(({documents:T})=>P.view.dl(T,K)));let se=W&&W.targetChanges.get(P.targetId),Ee=W&&W.targetMismatches.get(P.targetId)!=null,le=P.view.applyChanges(K,S.isPrimaryClient,se,Ee);return q_(S,P.targetId,le.Sl),le.snapshot})(n,d,m,w);let i=await M_(n.localStore,e,!0),o=new Op(e,i.cu),c=o.dl(i.documents),u=la.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),l=o.applyChanges(c,n.isPrimaryClient,u);q_(n,t,l.Sl);let B=new xp(e,t,o);return n.Ol.set(e,B),n.Ml.has(t)?n.Ml.get(t).push(e):n.Ml.set(t,[e]),l.snapshot}async function zv(n,e,t){let r=ce(n),s=r.Ol.get(e),i=r.Ml.get(s.targetId);if(i.length>1)return r.Ml.set(s.targetId,i.filter(o=>!yl(o,e))),void r.Ol.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Ip(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&sg(r.remoteStore,s.targetId),kp(r,s.targetId)}).catch(Vi)):(kp(r,s.targetId),await Ip(r.localStore,s.targetId,!0))}async function Wv(n,e){let t=ce(n),r=t.Ol.get(e),s=t.Ml.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),sg(t.remoteStore,r.targetId))}async function Qv(n,e,t){let r=nS(n);try{let s=await(function(o,c){let u=ce(o),l=Le.now(),B=c.reduce((w,p)=>w.add(p.key),me()),d,m;return u.persistence.runTransaction("Locally write mutations","readwrite",w=>{let p=Rt(),S=me();return u.su.getEntries(w,B).next(P=>{p=P,p.forEach((G,W)=>{W.isValidDocument()||(S=S.add(G))})}).next(()=>u.localDocuments.getOverlayedDocuments(w,p)).next(P=>{d=P;let G=[];for(let W of c){let K=Zb(W,d.get(W.key).overlayedDocument);K!=null&&G.push(new In(W.key,K,fy(K.value.mapValue),ct.exists(!0)))}return u.mutationQueue.addMutationBatch(w,l,G,c)}).next(P=>{m=P;let G=P.applyToLocalDocumentSet(d,S);return u.documentOverlayCache.saveOverlays(w,P.batchId,G)})}).then(()=>({batchId:m.batchId,changes:Ny(d)}))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,u){let l=o.Ul[o.currentUser.toKey()];l||(l=new Ve(de)),l=l.insert(c,u),o.Ul[o.currentUser.toKey()]=l})(r,s.batchId,t),await Ua(r,s.changes),await Il(r.remoteStore)}catch(s){let i=cg(s,"Failed to persist write");t.reject(i)}}async function Nw(n,e){let t=ce(n);try{let r=await bv(t.localStore,e);e.targetChanges.forEach((s,i)=>{let o=t.Ll.get(i);o&&(ee(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?ee(o.Cl,14607):s.removedDocuments.size>0&&(ee(o.Cl,42227),o.Cl=!1))}),await Ua(t,r,e)}catch(r){await Vi(r)}}function H_(n,e,t){let r=ce(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let s=[];r.Ol.forEach((i,o)=>{let c=o.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(o,c){let u=ce(o);u.onlineState=c;let l=!1;u.queries.forEach((B,d)=>{for(let m of d.zc)m.Zc(c)&&(l=!0)}),l&&hg(u)})(r.eventManager,e),s.length&&r.Fl.yr(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function $v(n,e,t){let r=ce(n);r.sharedClientState.updateQueryState(e,"rejected",t);let s=r.Ll.get(e),i=s&&s.key;if(i){let o=new Ve(ne.comparator);o=o.insert(i,Ut.newNoDocument(i,ae.min()));let c=me().add(i),u=new ua(ae.min(),new Map,new Ve(de),o,Rt(),c);await Nw(r,u),r.Bl=r.Bl.remove(i),r.Ll.delete(e),fg(r)}else await Ip(r.localStore,e,!1).then(()=>kp(r,e,t)).catch(Vi)}async function Yv(n,e){let t=ce(n),r=e.batch.batchId;try{let s=await Tv(t.localStore,e);xw(t,r,null),Ow(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Ua(t,s)}catch(s){await Vi(s)}}async function Xv(n,e,t){let r=ce(n);try{let s=await(function(o,c){let u=ce(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let B;return u.mutationQueue.lookupMutationBatch(l,c).next(d=>(ee(d!==null,37113),B=d.keys(),u.mutationQueue.removeMutationBatch(l,d))).next(()=>u.mutationQueue.performConsistencyCheck(l)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(l,B,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,B)).next(()=>u.localDocuments.getDocuments(l,B))})})(r.localStore,e);xw(r,e,t),Ow(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Ua(r,s)}catch(s){await Vi(s)}}function Ow(n,e){(n.kl.get(e)||[]).forEach(t=>{t.resolve()}),n.kl.delete(e)}function xw(n,e,t){let r=ce(n),s=r.Ul[r.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ul[r.currentUser.toKey()]=s}}function kp(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ml.get(e))n.Ol.delete(r),t&&n.Fl.Wl(r,t);n.Ml.delete(e),n.isPrimaryClient&&n.$l.mo(e).forEach(r=>{n.$l.containsKey(r)||Fw(n,r)})}function Fw(n,e){n.Nl.delete(e.path.canonicalString());let t=n.Bl.get(e);t!==null&&(sg(n.remoteStore,t),n.Bl=n.Bl.remove(e),n.Ll.delete(t),fg(n))}function q_(n,e,t){for(let r of t)r instanceof nl?(n.$l.addReference(r.key,e),Zv(n,r)):r instanceof rl?(Y(Bg,"Document no longer in limbo: "+r.key),n.$l.removeReference(r.key,e),n.$l.containsKey(r.key)||Fw(n,r.key)):te(19791,{Gl:r})}function Zv(n,e){let t=e.key,r=t.path.canonicalString();n.Bl.get(t)||n.Nl.has(r)||(Y(Bg,"New document in limbo: "+t),n.Nl.add(r),fg(n))}function fg(n){for(;n.Nl.size>0&&n.Bl.size<n.maxConcurrentLimboResolutions;){let e=n.Nl.values().next().value;n.Nl.delete(e);let t=new ne(Te.fromString(e)),r=n.Ql.next();n.Ll.set(r,new Fp(t)),n.Bl=n.Bl.insert(t,r),Tw(n.remoteStore,new xi(Dn(ka(t.path)),r,"TargetPurposeLimboResolution",Ai.Lr))}}async function Ua(n,e,t){let r=ce(n),s=[],i=[],o=[];r.Ol.isEmpty()||(r.Ol.forEach((c,u)=>{o.push(r.Kl(u,e,t).then(l=>{if((l||t)&&r.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,B?"current":"not-current")}if(l){s.push(l);let B=_p.Qa(u.targetId,l);i.push(B)}}))}),await Promise.all(o),r.Fl.yr(s),await(async function(u,l){let B=ce(u);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>H.forEach(l,m=>H.forEach(m.Ua,w=>B.persistence.referenceDelegate.addReference(d,m.targetId,w)).next(()=>H.forEach(m.ka,w=>B.persistence.referenceDelegate.removeReference(d,m.targetId,w)))))}catch(d){if(!Mi(d))throw d;Y(rg,"Failed to update sequence numbers: "+d)}for(let d of l){let m=d.targetId;if(!d.fromCache){let w=B.nu.get(m),p=w.snapshotVersion,S=w.withLastLimboFreeSnapshotVersion(p);B.nu=B.nu.insert(m,S)}}})(r.localStore,i))}async function eS(n,e){let t=ce(n);if(!t.currentUser.isEqual(e)){Y(Bg,"User change. New user:",e.toKey());let r=await Dw(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new q(F.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ua(t,r.ou)}}function tS(n,e){let t=ce(n),r=t.Ll.get(e);if(r&&r.Cl)return me().add(r.key);{let s=me(),i=t.Ml.get(e);if(!i)return s;for(let o of i??[]){let c=t.Ol.get(o);s=s.unionWith(c.view.Vl)}return s}}function Lw(n){let e=ce(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Nw.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=tS.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=$v.bind(null,e),e.Fl.yr=Hv.bind(null,e.eventManager),e.Fl.Wl=qv.bind(null,e.eventManager),e}function nS(n){let e=ce(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Yv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Xv.bind(null,e),e}var Ps=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=dl(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return Iv(this.persistence,new wp,e.initialUser,this.serializer)}Hl(e){return new Yu(Ep.Jo,this.serializer)}zl(e){return new Sp}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Ps.provider={build:()=>new Ps};var sl=class extends Ps{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){ee(this.persistence.referenceDelegate instanceof Xu,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Pf(r,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Wt.withCacheSize(this.cacheSizeBytes):Wt.DEFAULT;return new Yu(r=>Xu.Jo(r,t),this.serializer)}};var Li=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>H_(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=eS.bind(null,this.syncEngine),await Gv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Pp})()}createDatastore(e){let t=dl(e.databaseInfo.databaseId),r=FA(e.databaseInfo);return LA(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new bp(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,t=>H_(this.syncEngine,t,0),(function(){return Ou.En()?new Ou:new yf})())}createSyncEngine(e,t){return(function(s,i,o,c,u,l,B){let d=new Lp(s,i,o,c,u,l);return B&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=ce(t);Y(vn,"RemoteStore shutting down."),r.vu.add(5),await Ma(r),r.Cu.shutdown(),r.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Li.provider={build:()=>new Li};/**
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
 */var Vp=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new q(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let o=ce(s),c={documents:i.map(d=>ha(o.serializer,d))},u=await o.fn("BatchGetDocuments",o.serializer.databaseId,Te.emptyPath(),c,i.length),l=new Map;u.forEach(d=>{let m=wA(o.serializer,d);l.set(m.key.toString(),m)});let B=[];return i.forEach(d=>{let m=l.get(d.toString());ee(!!m,55234,{key:d}),B.push(m)}),B})(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Ds(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let s=ne.fromPath(r);this.mutations.push(new yu(s,this.precondition(s)))}),await(async function(r,s){let i=ce(r),o={writes:s.map(c=>ky(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,Te.emptyPath(),o)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw te(50498,{eE:e.constructor.name});t=ae.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new q(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ae.min())?ct.exists(!1):ct.updateTime(t):ct.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ae.min()))throw new q(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ct.updateTime(t)}return ct.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var Mp=class{constructor(e,t,r,s,i){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=s,this.deferred=i,this.tE=r.maxAttempts,this.ar=new fa(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new Vp(this.datastore),t=this.iE(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.sE(s)}))}).catch(r=>{this.sE(r)})})}iE(e){try{let t=this.updateFunction(e);return!xa(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Sy(t)}return!1}};/**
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
 */var xr="FirestoreClient",Up=class{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this._databaseInfo=s,this.user=rt.UNAUTHENTICATED,this.clientId=ui.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{Y(xr,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(Y(xr,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new $t;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=cg(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function JB(n,e){n.asyncQueue.verifyOperationInProgress(),Y(xr,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Dw(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function j_(n,e){n.asyncQueue.verifyOperationInProgress();let t=await rS(n);Y(xr,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>U_(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>U_(e.remoteStore,s)),n._onlineComponents=e}async function rS(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Y(xr,"Using user provided OfflineComponentProvider");try{await JB(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===F.FAILED_PRECONDITION||s.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Yt("Error using user provided cache. Falling back to memory cache: "+t),await JB(n,new Ps)}}else Y(xr,"Using default OfflineComponentProvider"),await JB(n,new sl(void 0));return n._offlineComponents}async function dg(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Y(xr,"Using user provided OnlineComponentProvider"),await j_(n,n._uninitializedComponentsProvider._online)):(Y(xr,"Using default OnlineComponentProvider"),await j_(n,new Li))),n._onlineComponents}function sS(n){return dg(n).then(e=>e.syncEngine)}function iS(n){return dg(n).then(e=>e.datastore)}async function il(n){let e=await dg(n),t=e.eventManager;return t.onListen=jv.bind(null,e.syncEngine),t.onUnlisten=zv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Kv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Wv.bind(null,e.syncEngine),t}function kw(n,e,t,r){let s=new Ta(r),i=new Aa(e,s,t);return n.asyncQueue.enqueueAndForget(async()=>ug(await il(n),i)),()=>{s.Lu(),n.asyncQueue.enqueueAndForget(async()=>lg(await il(n),i))}}function Vw(n,e,t={}){let r=new $t;return n.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let B=new Ta({next:m=>{B.Lu(),o.enqueueAndForget(()=>lg(i,d));let w=m.docs.has(c);!w&&m.fromCache?l.reject(new q(F.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&u&&u.source==="server"?l.reject(new q(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new Aa(ka(c.path),B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return ug(i,d)})(await il(n),n.asyncQueue,e,t,r)),r.promise}function Mw(n,e,t={}){let r=new $t;return n.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let B=new Ta({next:m=>{B.Lu(),o.enqueueAndForget(()=>lg(i,d)),m.fromCache&&u.source==="server"?l.reject(new q(F.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new Aa(c instanceof Kf?ov(c):c,B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return ug(i,d)})(await il(n),n.asyncQueue,e,t,r)),r.promise}function Uw(n,e){let t=new $t;return n.asyncQueue.enqueueAndForget(async()=>Qv(await sS(n),e,t)),t.promise}function Gw(n,e,t){let r=new $t;return n.asyncQueue.enqueueAndForget(async()=>{let s=await iS(n);new Mp(n.asyncQueue,s,t,e,r).nE()}),r.promise}/**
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
 */var Gi=class{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ge(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new oS(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Ar("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},oS=class extends Gi{data(){return super.data()}};/**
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
 */var va=class{convertValue(e,t="none"){switch(Qe(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Ir(e))return this.convertToInt32Value(e.mapValue);if(Zt(e))return this.convertToDecimal128Value(e.mapValue)}return Oe(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(un(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return As.instance();case 1:return vs.instance();default:throw te(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Fr(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){let t=e.fields?.[gs].arrayValue?.values?.map(r=>Oe(r.doubleValue));return new Mt(t)}convertToBsonObjectId(e){let t=e.fields?.[ms]?.stringValue??"";return new Di(t)}convertToBytesWithSubtype(e){let t=e.fields?.[pi],r=t?.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=un(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],o=s.slice(1);return new hn(ke.fromUint8Array(o),i)}convertToBsonTimestamp(e){let t=e.fields?.[Gn],r=Number(t?.mapValue?.fields?.[ta]?.integerValue),s=Number(t?.mapValue?.fields?.[na]?.integerValue);return new Ii(r,s)}convertToRegexValue(e){let t=e.fields?.[En]?.mapValue?.fields?.[fi]?.stringValue??"",r=e.fields?.[En]?.mapValue?.fields?.[di]?.stringValue??"";return new vi(t,r)}convertToInt32Value(e){let t=Number(e.fields?.[Lr]?.integerValue);return new bi(t)}convertToDecimal128Value(e){let t=e.fields?.[Qn]?.stringValue??"";return new Ti(t)}convertGeoPoint(e){return new qn(Oe(e.latitude),Oe(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Oa(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(hi(e));default:return null}}convertTimestamp(e){let t=Wn(e);return new Le(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Te.fromString(e);ee(Uy(r),9688,{name:e});let s=new ea(r.get(1),r.get(3)),i=new ne(r.popFirst(5));return s.isEqual(t)||zn(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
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
 */function Tl(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var ol=class extends va{constructor(e){super(),this.firestore=e}convertBytes(e){return new hn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ge(this.firestore,null,t)}};/**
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
 */var K_="AsyncQueue",al=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new fa(this,"async_queue_retry"),this.TE=()=>{let r=KB();r&&Y(K_,"Visibility state changed to "+r.visibilityState),this.ar.er()},this.PE=e;let t=KB();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=KB();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new $t;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Mi(e))throw e;Y(K_,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(r=>{throw this.cE=r,this.lE=!1,zn("INTERNAL UNHANDLED ERROR: ",J_(r)),r}).then(r=>(this.lE=!1,r))));return this.PE=t,t}enqueueAfterDelay(e,t,r){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=vp.createAndSchedule(this,e,t,r,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&te(47125,{dE:J_(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function J_(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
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
 */var tn=class extends pl{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new al,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new al(e),this._firestoreClient=void 0,await e}}};function pg(n,e){let t=typeof n=="object"?n:jh(),r=typeof n=="string"?n:e||Eu,s=Tc(t,"firestore").getImmediate({identifier:r});if(!s._initialized){let i=oC("firestore");i&&Jy(s,...i)}return s}function Fs(n){if(n._terminated)throw new q(F.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||aS(n),n._firestoreClient}function aS(n){let e=n._freezeSettings(),t=VA(n._databaseId,n._app?.options.appId||"",n._persistenceKey,n._app?.options.apiKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Up(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(n._componentsProvider))}/**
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
 */var Ns=class extends va{constructor(e){super(),this.firestore=e}convertBytes(e){return new hn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ge(this.firestore,null,t)}};/**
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
 */var Hn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Jn=class n extends Gi{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new fs(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Ar("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new q(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Jn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Jn._jsonSchema={type:Ke("string",Jn._jsonSchemaVersion),bundleSource:Ke("string","DocumentSnapshot"),bundleName:Ke("string"),bundle:Ke("string")};var fs=class extends Jn{data(e={}){return super.data(e)}},Dr=class n{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Hn(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new fs(this._firestore,this._userDataWriter,r.key,r,new Hn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{Xe(s._snapshot.query)?ap(s._snapshot.query):Jp(s.query._query);let u=new fs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Hn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new fs(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Hn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return c.type!==0&&(l=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),B=o.indexOf(c.doc.key)),{type:cS(c.type),doc:u,oldIndex:l,newIndex:B}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new q(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ui.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function cS(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return te(61501,{type:n})}}/**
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
 */Dr._jsonSchemaVersion="firestore/querySnapshot/1.0",Dr._jsonSchema={type:Ke("string",Dr._jsonSchemaVersion),bundleSource:Ke("string","QuerySnapshot"),bundleName:Ke("string"),bundle:Ke("string")};/**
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
 */function uS(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new q(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Ga=class{},Ha=class extends Ga{};function yg(n,e,...t){let r=[];e instanceof Ga&&r.push(e),r=r.concat(t),(function(i){let o=i.filter(u=>u instanceof gg).length,c=i.filter(u=>u instanceof bl).length;if(o>1||o>0&&c>0)throw new q(F.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let s of r)n=s._apply(n);return n}var bl=class n extends Ha{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return $w(e._query,t),new Tn(e.firestore,e.converter,Bl(e._query,t))}_parse(e){let t=Os(e.firestore);return(function(i,o,c,u,l,B,d){let m;if((function(S,P){if(typeof S=="number"&&isNaN(S)&&P!=="=="&&P!=="!="&&P!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(S===null&&P!=="=="&&P!=="!="&&P!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,B),l.isKeyField()){if(B==="array-contains"||B==="array-contains-any")throw new q(F.INVALID_ARGUMENT,`Invalid Query. You can't perform '${B}' queries on documentId().`);if(B==="in"||B==="not-in"){qw(d,B);let p=[];for(let S of d)p.push(Hw(u,i,S));m={arrayValue:{values:p}}}else m=Hw(u,i,d)}else B!=="in"&&B!=="not-in"&&B!=="array-contains-any"||qw(d,B),m=$p(c,o,d,B==="in"||B==="not-in");return je.create(l,B,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function zw(n,e,t){let r=e,s=Ar("where",n);return bl._create(s,r,t)}var gg=class n extends Ga{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:en.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s,c=i.getFlattenedFilters();for(let u of c)$w(o,u),o=Bl(o,u)})(e._query,t),new Tn(e.firestore,e.converter,Bl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var mg=class n extends Ha{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Tn(e.firestore,e.converter,ca(e._query,this._limit,this._limitType))}};function Ww(n){return Z_("limit",n),mg._create("limit",n,"F")}var Cg=class n extends Ha{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=lS(e,this.type,this._docOrFields,this._inclusive);return new Tn(e.firestore,e.converter,vy(e._query,t))}};function Qw(...n){return Cg._create("startAfter",n,!1)}function lS(n,e,t,r){if(t[0]=Ue(t[0]),t[0]instanceof Gi)return(function(i,o,c,u,l){if(!u)throw new q(F.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${c}().`);let B=[];for(let d of Bs(i))if(d.field.isKeyField())B.push(La(o,u.key));else{let m=u.data.field(d.field);if(Na(m))throw new q(F.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+d.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(m===null){let w=d.field.canonicalString();throw new q(F.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${w}' (used as the orderBy) does not exist.`)}B.push(m)}return new Yn(B,l)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{let s=Os(n.firestore);return(function(o,c,u,l,B,d){let m=o.explicitOrderBy;if(B.length>m.length)throw new q(F.INVALID_ARGUMENT,`Too many arguments provided to ${l}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);let w=[];for(let p=0;p<B.length;p++){let S=B[p];if(m[p].field.isKeyField()){if(typeof S!="string")throw new q(F.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${l}(), but got a ${typeof S}`);if(!hl(o)&&S.indexOf("/")!==-1)throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${l}() must be a plain document ID, but '${S}' contains a slash.`);let P=o.path.child(Te.fromString(S));if(!ne.isDocumentKey(P))throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${l}() must result in a valid document path, but '${P}' is not because it contains an odd number of segments.`);let G=new ne(P);w.push(La(c,G))}else{let P=$p(u,l,S);w.push(P)}}return new Yn(w,d)})(n._query,n.firestore._databaseId,s,e,t,r)}}function Hw(n,e,t){if(typeof(t=Ue(t))=="string"){if(t==="")throw new q(F.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!hl(e)&&t.indexOf("/")!==-1)throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Te.fromString(t));if(!ne.isDocumentKey(r))throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return La(n,new ne(r))}if(t instanceof Ge)return La(n,t._key);throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ra(t)}.`)}function qw(n,e){if(!Array.isArray(n)||n.length===0)throw new q(F.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function $w(n,e){let t=(function(s,i){for(let o of s)for(let c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new q(F.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new q(F.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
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
 */function jw(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}/**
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
 */var hS={maxAttempts:5};/**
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
 */var Eg=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Os(e)}set(e,t,r){this._verifyNotCommitted();let s=kr(e,this._firestore),i=Tl(s.converter,t,r),o=gl(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,ct.none())),this}update(e,t,r,...s){this._verifyNotCommitted();let i=kr(e,this._firestore),o;return o=typeof(t=Ue(t))=="string"||t instanceof Zn?Cl(this._dataReader,"WriteBatch.update",i._key,t,r,s):ml(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,ct.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=kr(e,this._firestore);return this._mutations=this._mutations.concat(new Ds(t._key,ct.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new q(F.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function kr(n,e){if((n=Ue(n)).firestore!==e)throw new q(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */var BS=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Os(e)}get(e){let t=kr(e,this._firestore),r=new ol(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return te(24041);let i=s[0];if(i.isFoundDocument())return new Gi(this._firestore,r,i.key,i,t.converter);if(i.isNoDocument())return new Gi(this._firestore,r,t._key,null,t.converter);throw te(18433,{doc:i})})}set(e,t,r){let s=kr(e,this._firestore),i=Tl(s.converter,t,r),o=gl(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,t,r,...s){let i=kr(e,this._firestore),o;return o=typeof(t=Ue(t))=="string"||t instanceof Zn?Cl(this._dataReader,"Transaction.update",i._key,t,r,s):ml(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,o),this}delete(e){let t=kr(e,this._firestore);return this._transaction.delete(t._key),this}};/**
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
 */var _g=class extends BS{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=kr(e,this._firestore),r=new Ns(this._firestore);return super.get(e).then(s=>new Jn(this._firestore,r,t._key,s._document,new Hn(!1,!1),t.converter))}};function wg(n,e,t){n=It(n,tn);let r={...hS,...t};(function(o){if(o.maxAttempts<1)throw new q(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r);let s=Fs(n);return Gw(s,i=>e(new _g(n,i)),r)}/**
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
 */function Dg(n){n=It(n,Ge);let e=It(n.firestore,tn),t=Fs(e);return Vw(t,n._key,{source:"server"}).then(r=>Zw(e,n,r))}function Yw(n){n=It(n,Tn);let e=It(n.firestore,tn),t=Fs(e),r=new Ns(e);return Mw(t,n._query,{source:"server"}).then(s=>new Dr(e,r,n,s))}function Xw(n,e,t){n=It(n,Ge);let r=It(n.firestore,tn),s=Tl(n.converter,e,t),i=Os(r);return bg(r,[gl(i,"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,ct.none())])}function Ig(n,e,t,...r){n=It(n,Ge);let s=It(n.firestore,tn),i=Os(s),o;return o=typeof(e=Ue(e))=="string"||e instanceof Zn?Cl(i,"updateDoc",n._key,e,t,r):ml(i,"updateDoc",n._key,e),bg(s,[o.toMutation(n._key,ct.exists(!0))])}function Tg(n,...e){n=Ue(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||jw(e[r])||(t=e[r++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(jw(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let i,o,c;if(n instanceof Ge)o=It(n.firestore,tn),c=ka(n._key.path),i={next:l=>{e[r]&&e[r](Zw(o,n,l))},error:e[r+1],complete:e[r+2]};else{let l=It(n,Tn);o=It(l.firestore,tn),c=l._query;let B=new Ns(o);i={next:d=>{e[r]&&e[r](new Dr(o,B,l,d))},error:e[r+1],complete:e[r+2]},uS(n._query)}let u=Fs(o);return kw(u,c,s,i)}function bg(n,e){let t=Fs(n);return Uw(t,e)}function Zw(n,e,t){let r=t.docs.get(e._key),s=new Ns(n);return new Jn(n,s,e._key,r,new Hn(t.hasPendingWrites,t.fromCache),e.converter)}function eD(n){return n=It(n,tn),Fs(n),new Eg(n,e=>bg(n,e))}/**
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
 */var Kw="@firebase/firestore",Jw="4.21.0";(function(e,t=!0){z_(zs),Br(new qt("firestore",(r,{instanceIdentifier:s,options:i})=>{let o=r.getProvider("app").getImmediate(),c=new tn(new Ru(r.getProvider("auth-internal")),new Nu(o,r.getProvider("app-check-internal")),sy(o,s),o);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),on(Kw,Jw,e),on(Kw,Jw,"esm2020")})();var tD=qh(Ne,"institute-online"),qa=EB(tD,{persistence:yB}),vl=pg(tD),vg=Qp(vl,"managedGameDirectories","theinstitute","lobbies"),fS=()=>crypto.randomUUID(),Hi=()=>({updatedAt:Zp(),expiresAt:Le.fromMillis(Date.now()+135e3)}),Al=" ·09",nD=n=>n&&(n.protocol===2&&n.capacity===5||n.protocol===1&&n.capacity===2&&n.name?.endsWith(Al))&&n.expiresAt?.toMillis()>Date.now(),rD=[1,2,3,4],ja=n=>n.protocol===1?[1]:rD,Sg=(n,e)=>({...e,name:e.protocol===1?e.name.slice(0,-Al.length):e.name,code:n.id,ref:n}),Ls=(n,e)=>Va(n.ref,"signals",n.protocol===1?"seat":"p"+e),sD=n=>"institute:place:"+n.hostId,iD=(n,e)=>{try{sessionStorage.setItem(sD(n),String(e))}catch{}};function dS(n){try{return Number(sessionStorage.getItem(sD(n)))}catch{return 0}}var Ag;async function Rg(){return await qa.authStateReady(),qa.currentUser?qa.currentUser.uid:(Ag??=_B(qa).finally(()=>Ag=null),(await Ag).user.uid)}async function oD(){let n=[],e,t=yg(vg,zw("visibility","==","public"),Ww(25));do{let r=await Yw(e?yg(t,Qw(e)):t);for(let s of r.docs)nD(s.data())&&n.push(Sg(s.ref,s.data()));if(r.size<25)break;e=r.docs[r.size-1]}while(n.length<25);return n.sort((r,s)=>Number(s.joinable)-Number(r.joinable)||s.updatedAt.toMillis()-r.updatedAt.toMillis())}async function aD(n){let e=await Rg(),t=fS(),r=!1;for(let s=0;s<12;s++){let i=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e4).padStart(4,"0"),o=Va(vg,i),c={...n,ownerUid:e,hostId:t,protocol:2,players:1,capacity:5,phase:"waiting",joinable:!0,queued:0};if(r&&(c.capacity=2,c.protocol=1,c.name=n.name.slice(0,40-Al.length)+Al),await wg(vl,async l=>{let B=await l.get(o);return B.exists()&&B.data().expiresAt.toMillis()>Date.now()-5e3?!1:(l.set(o,{...c,...Hi()}),!0)}).catch(l=>{if(r||l.code!=="permission-denied")throw l;return r=!0,!1}))return Sg(o,c)}throw Error("No free room code. Try again in a moment.")}async function cD(n,e=""){if(!/^\d{4}$/.test(n))throw Error("Enter all four digits of the room code.");let t=await Rg(),r=await Dg(Va(vg,n)),s=r.data();if(!nD(s)||e&&s.hostId!==e)throw Error("This room has closed or the invitation has expired.");if(t===s.ownerUid)throw Error("This is your own room. Join from another device or a separate browser profile.");let i=Sg(r.ref,s);if(s.phase==="finished")throw Error("The match has ended.");let o=dS(i);if(ja(i).includes(o)){let c=(await Dg(Ls(i,o)).catch(()=>null))?.data();c?.hostId===s.hostId&&c.guestUid===t&&(i.place=o)}if(!i.place&&!s.joinable)throw Error(s.phase==="playing"?"This battle has started.":"All places are taken.");return i}var Pg=(n,e,t,r)=>Tg(Ls(n,e),s=>t(s.data()),r),uD=(n,e,t)=>Tg(n.ref,r=>e(r.data()),t);function lD(n,e,t){return{phase:e,players:t,joinable:e==="waiting"&&t<n.capacity,hostId:n.hostId}}async function Ng(n,e,t){let r=lD(n,e,t);await Ig(n.ref,{...r,...Hi()}),Object.assign(n,r)}async function hD(n,e,t){let r=await Rg(),s=ja(n),i=crypto.getRandomValues(new Uint8Array(1))[0]%s.length,o=s.map((c,u)=>s[(i+u)%s.length]);n.place&&o.unshift(n.place);for(let c of new Set(o))if(!(n.phase==="playing"&&c!==n.place))try{return await Xw(Ls(n,c),{guestUid:r,hostId:n.hostId,session:e,stage:"offer",offer:t,answer:"",...Hi()}),n.place=c,iD(n,c),c}catch(u){if(u.code!=="permission-denied")throw u}throw Error("The room is full or the match has already started.")}async function BD(n,e,t,r){await Ig(Ls(n,e),{hostId:n.hostId,session:t,stage:"answer",answer:r,...Hi()})}async function fD(n,e,t,r,s){let i=eD(vl),o=lD(n,r,s);i.update(Ls(n,e),{hostId:n.hostId,session:t,stage:"connected",offer:"",answer:"",...Hi()}),i.update(n.ref,{...o,...Hi()}),await i.commit(),Object.assign(n,o)}async function Sl(n,e,t,r=!1){!r&&!rD.includes(e)||(await wg(vl,async s=>{let i=(await s.get(n.ref)).data();if(i?.hostId!==n.hostId)return;let o=i.ownerUid===qa.currentUser?.uid;if(o&&r){for(let c of ja(n))s.delete(Ls(n,c));s.delete(n.ref)}else if(!r){let c=Ls(n,e),u=(await s.get(c)).data();u&&u.hostId===n.hostId&&u.session===t&&(o||u.stage!=="connected")&&s.delete(c)}}),!r&&e===n.place&&iD(n,0))}var gS=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],dD=n=>new Promise(e=>{function t(){clearTimeout(s),n.removeEventListener("icegatheringstatechange",r),e()}function r(){n.iceGatheringState==="complete"&&t()}let s=setTimeout(t,4800);n.addEventListener("icegatheringstatechange",r),r()}),Rl=class{constructor(e,t){this.host=e,this.cb=t,this.session=crypto.randomUUID(),this.channels={},this.newest=-1,this.time=performance.now(),this.last=this.time,this.open=!1,this.dead=!1,this.n=0,this.second=0;let r=this.pc=new RTCPeerConnection({iceServers:gS,bundlePolicy:"max-bundle"});r.onconnectionstatechange=()=>{this.dead||(r.connectionState==="failed"&&this.problem(),r.connectionState==="disconnected"&&this.open&&this.cb.slow(!0),r.connectionState==="connected"&&this.open&&this.cb.slow(!1))},e?r.ondatachannel=s=>this.add(s.channel):(this.add(r.createDataChannel("world",{ordered:!1,maxRetransmits:0})),this.add(r.createDataChannel("command",{ordered:!0})),this.add(r.createDataChannel("motion",{ordered:!1,maxRetransmits:0}))),this.interval=setInterval(()=>this.beat(),1e3)}add(e){let t=e.label;if(this.dead||!["motion","command","world"].includes(t)||this.channels[t]){e.close();return}this.channels[t]=e,e.onclose=()=>this.problem(),e.onopen=()=>{this.dead||this.open||!["world","command","motion"].every(r=>this.channels[r]?.readyState==="open")||(this.open=!0,this.last=performance.now(),this.cb.open(this))},e.onmessage=r=>{if(this.dead||typeof r.data!="string")return;if(t==="world"){if(this.host||r.data.length>64e3)return;let o=r.data.indexOf(":");if(o<1||o>12)return;let c=Number(r.data.slice(0,o));if(!Number.isSafeInteger(c)||c<=this.newest)return;this.newest=c,this.last=performance.now(),this.cb.world(r.data.slice(o+1));return}if(r.data.length>2048)return;let s=Math.floor(performance.now()/1e3);if(this.second!==s&&(this.n=0,this.second=s),++this.n>512)return;let i;try{i=JSON.parse(r.data)}catch{return}if(!(!Array.isArray(i)||i.length>16)){if(this.last=performance.now(),t==="motion"){this.host&&this.cb.motion(i);return}if(i[0]==="ping"&&Number.isFinite(i[1])){this.send(["pong",i[1]]);return}if(i[0]==="pong"&&Number.isFinite(i[1])){this.cb.latency(Math.max(0,Math.round(this.last-i[1])));return}this.cb.command(i)}}}beat(){if(this.dead)return;let e=performance.now()-this.last;if(!this.open){e>42e3&&this.problem();return}if(this.cb.loading()&&this.pc.connectionState==="connected"&&e<2e5){e<15e3&&this.send(["ping",Math.round(performance.now())]);return}if(e>19e3){this.problem();return}this.cb.slow(e>6e3||this.pc.connectionState==="disconnected"),this.send(["ping",Math.round(performance.now())])}problem(){this.dead||this.warned||(this.warned=!0,this.cb.lost(this))}send(e,t=!1){let r=this.channels[t?"motion":"command"];if(this.dead||r?.readyState!=="open"||t&&r.bufferedAmount>1500)return!1;if(r.bufferedAmount>65536)return this.problem(),!1;try{return r.send(JSON.stringify(e)),!0}catch{return this.problem(),!1}}async offer(){return await this.pc.setLocalDescription(await this.pc.createOffer()),await dD(this.pc),this.pc.localDescription.sdp}async answer(e){let t=this.pc;if(await t.setRemoteDescription({type:"offer",sdp:e}),t.getTransceivers().length)throw Error("This room accepts game data only.");return await t.setLocalDescription(await t.createAnswer()),await dD(t),t.localDescription.sdp}async accept(e){this.pc.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:e})}sample(e,t){let r=this.channels.world;if(!this.host||this.dead||r?.readyState!=="open"||r.bufferedAmount>32e3||t.length>63970)return!1;try{return r.send(String(e)+":"+t),!0}catch{return!1}}dispose(){this.dead=!0,clearInterval(this.interval),this.pc.close()}};var mS=new Set(["Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","Enter","Tab","Escape","CapsLock","ArrowUp","ArrowRight","ArrowLeft","ArrowDown","F5","F6","F7","F8","F10","F11","F12","Backspace","KeyA","KeyB","KeyC","KeyD","KeyE","KeyF","KeyG","KeyH","KeyI","KeyJ","KeyK","KeyL","KeyM","KeyN","KeyO","KeyP","KeyQ","KeyR","KeyS","KeyT","KeyU","KeyV","KeyW","KeyX","KeyY","KeyZ","Digit0","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9"]),CS=[0,1,2,3,9,10,null,null,4,6,7,8,11,12,13,14],ES=n=>Math.max(-1,Math.min(1,n)),_S=[0,0,0,0],Pl=class{constructor(){this.reset(),this.seq=-1}reset(){this.queue=[[4,0,!1]],this.target=_S,this.dx=this.dy=0,this.x=this.y=0,this.seq=-1,this.era=-1,this.dirty=!0}event(e){if(!Array.isArray(e)||e.length!==3)return;let[t,r,s]=e;if(t===4||this.queue.length>=92){this.reset();return}t===3&&(r===4||r===5)&&Number.isFinite(s)&&this.queue.push([3,r,Math.max(0,Math.min(1,s))]),typeof s=="boolean"&&(t===0&&mS.has(r)||t===1&&[1,2,3,4,5].includes(r)||t===2&&Number.isInteger(r)&&CS.includes(r))&&this.queue.push(e)}motion(e){if(e.length!==8||!e.every(Number.isFinite))return;let[t,r,s,i,...o]=e;t<=this.seq||!Number.isSafeInteger(t)||!Number.isSafeInteger(r)||Math.abs(s)>1e9||Math.abs(i)>1e9||(r!==this.era&&(this.x=0,this.y=0,this.era=r),this.seq=t,this.dx+=s-this.x,this.dy+=i-this.y,this.x=s,this.y=i,this.target=o.map(ES),this.dirty=!0)}read(){if(!this.queue.length&&!this.dirty)return"";let e=JSON.stringify([this.queue,this.dx,this.dy,this.target]);return this.queue=[],this.dx=this.dy=0,this.dirty=!1,e}};var gt=n=>document.getElementById(n),Ka=(n,e,t)=>(n+e+t)%t;function yS(n){return n&&!n.disabled&&!n.closest("[hidden],[inert]")&&n.getClientRects().length&&getComputedStyle(n).visibility!=="hidden"&&(n.type!=="radio"||n.checked)}function nn(n){n&&(n.focus({preventScroll:!0}),(n.type==="radio"?n.parentElement:n).scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"}))}function wS(n,e){let t=n.type==="radio",r=t?[...n.form.elements[n.name]].filter(o=>!o.disabled):[...n.options].filter(o=>!o.disabled);if(!r.length)return;let s=t?n:n.selectedOptions[0],i=r[Ka(r.indexOf(s),e,r.length)];t?(i.click(),nn(i)):(n.value=i.value,n.dispatchEvent(new Event("change",{bubbles:!0})))}function pD({active:n,root:e,back:t}){let r=gt("padKeys"),s=gt("keyGrid"),i,o="",c=3,u="",l=0;function B(p=!1){p&&(i.value=o,i.dispatchEvent(new Event("input",{bubbles:!0})),i.dispatchEvent(new Event("change",{bubbles:!0}))),r.close(),nn(p&&i.id==="code"&&o.length===4?gt("join"):i)}function d(p){i=p;let S=p.id==="code";c=S?3:7,o=p.value,gt("keyHeading").textContent=S?"Invite code":"Room name";let P=S?[..."123456789","⌫","0","Done"]:[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890","Space","⌫","Clear","Done","-","’"],G=()=>{gt("typed").textContent=S?[...(o+"····").slice(0,4)].join("  "):o||p.placeholder,s.querySelector('[data-key="Done"]').setAttribute("aria-disabled",S&&o.length!==4?"true":"false")};s.style.setProperty("--cols",c),s.replaceChildren();for(let W of P){let K=document.createElement("button");K.type="button",K.textContent=W,K.dataset.key=W,W==="⌫"&&(K.ariaLabel="Delete last character"),K.onclick=()=>{if(W==="Done"){(!S||o.length===4)&&B(!0);return}W==="⌫"?o=o.slice(0,-1):W==="Clear"?o="":o.length<i.maxLength&&(o+=W==="Space"?" ":W),G(),S&&o.length===4&&nn(s.lastElementChild)},s.append(K)}G(),r.showModal(),nn(s.firstElementChild)}r.oncancel=p=>{p.preventDefault(),B()},gt("closeKeys").onclick=()=>B(),gt("codePad").onclick=()=>d(gt("code"));function m(p){let S=document.querySelector("dialog[open]");if(S===r){let Ee=[...s.children],le=Math.max(0,Ee.indexOf(document.activeElement));if(p==="B")return B();if(p==="A")return Ee[le].click();if(p==="X")return s.querySelector('[data-key="⌫"]').click();if(p==="start")return Ee.find(_=>_.dataset.key==="Done").click();let T={left:-1,right:1,up:-c,down:c}[p];T&&nn(Ee[Ka(le,T,Ee.length)]);return}let P=S||e(),G=[...P.querySelectorAll("button,a[href],input:not([type=hidden]),select")].filter(yS);if(p==="B"){S?S.dispatchEvent(new Event("cancel",{cancelable:!0}))&&S.close():t();return}if(!G.length)return;let W=document.activeElement,K=G.indexOf(W);if(!S&&P===gt("front")){if(p==="X")return nn(gt("code")),d(gt("code"));if(p==="LB")return nn(gt("create").querySelector("input:checked"));if(p==="RB")return nn(gt("code"))}if(p==="start"&&!S){let Ee=G.find(le=>le.id==="ready"||le.id==="return"||le.id==="resume");if(Ee)return Ee.click()}if(K<0){let Ee=G.find(le=>le.id==="return"||le.id==="ready"||le.id==="resume"||le.type==="radio"||le.id==="guestHouse"||le.id==="guestFace");return nn(Ee||G[0])}let se=W.tagName==="SELECT"||W.type==="radio";if(p==="A")return W===gt("name")||W===gt("code")?d(W):se?nn(G[Ka(K,1,G.length)]):W.click();if(p==="left"||p==="right"){let Ee=p==="left"?-1:1;return se?wS(W,Ee):nn(G[Ka(K,Ee,G.length)])}(p==="down"||p==="up")&&nn(G[Ka(K,p==="down"?1:-1,G.length)])}function w(p){if(requestAnimationFrame(w),document.hidden||!navigator.getGamepads)return;let S;try{S=Array.from(navigator.getGamepads()).find(se=>se?.connected)}catch{return}if(!S){u="";return}let P=se=>S.buttons[se]?.pressed||S.buttons[se]?.value>.55,[G=0,W=0]=S.axes||[],K=P(0)?"A":P(1)?"B":P(2)?"X":P(9)?"start":P(4)?"LB":P(5)?"RB":P(12)||W<-.6?"up":P(13)||W>.6?"down":P(14)||G<-.6?"left":P(15)||G>.6?"right":"";if(!n()||!K){u=K,l=p+380;return}u===K&&(p<l||!["up","down","left","right"].includes(K))||(l=p+(u===K?140:380),u=K,document.body.classList.add("using-pad"),gt("padTip").hidden=!1,m(K))}window.addEventListener("pointerdown",()=>document.body.classList.remove("using-pad"),!0),requestAnimationFrame(w)}var z=n=>document.getElementById(n),TD=n=>n==="coop"?"Co-op":"Competitive",gD="Couldn’t connect directly. Try a different network or have the host reopen the lobby.",zi=(n,e=90)=>String(n||"").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,e),Tt=(n,e)=>z(n).hidden=!e,xe=(n,e)=>{z(n).textContent!==e&&(z(n).textContent=e)},Vr=n=>xe("message",n),Ja=n=>{xe("notice",n),Tt("notice",!!n)},Vg=n=>new Promise(e=>setTimeout(e,n)),xl=new URLSearchParams(location.search),bD=xl.has("meter"),Fl=()=>z("create").elements.battlefield.value==="stand",AD=()=>z("create").elements.battlefield.value==="duel",vD=()=>sn[+z("house").value]+"’s war room",X,he=!1,Rn=0,re=[],mt,Gt,Sn,nr,pe=!1,lt=!1,ks=!1,Vs=!1,qi=!1,Ll=!1,ji=!1,Mr=!1,Mg,xg,SD=0,mD=Promise.resolve(),CD,Fg="",Nl=0,Lg=0,RD=0,ED=0,_D=0,yD=0,PD="",Pn=new Map,kg=[],Wi=n=>mt?.link?.send(n);function rr(n){for(let e of Pn.values())e.pending||e.link?.send(n)}var sr=()=>re[Rn];function DS(n){let e=re[n].face,t=re.slice(0,n).filter(r=>r.face===e).length;return t===1?["Rufus","Varian","Lucan","Fauna","Lucia","Gaia"][e]:zr[e]+(["",""," III"," IV"," V"][t]||"")}var ND=()=>sr()?.captain,Ie=()=>!Ll&&!qi;function wD(n){kg.push(n)}function Wa(n){let e=mD.then(n);return mD=e.catch(()=>{}),e}var OD=()=>nr!==void 0?"finished":pe?"playing":"waiting";function Ug(){!Ie()||!X||!he||Wa(()=>Ng(X,OD(),re.length)).catch(kl)}function kl(){Ie()&&!pe&&Vr("The room directory is reconnecting…")}function xD(n,e,t,r,s){!X||!pe||!Ie()||!Ht(X)||X.mode!=="coop"||t!==Hs(X)||r!==re.length||typeof s!="boolean"||!Number.isSafeInteger(n)||!Number.isSafeInteger(e)||n<0||e<0||Sn&&(n<Sn[1]||e<Sn[2])||(Sn=["stand-score",n,e,t,r,s],window.instituteRecord?.(n,e,t,r,s),he&&rr(Sn))}function FD(){let n=ND()?"You lead your House.":"P"+(1+re.findIndex(t=>t.house===sr()?.house))+" commands your House.",e=Ht(X)?"Stop raiders escaping the castle with your flag. Down the carrier and touch the flag to return it.":Nn(X)?"Cross the bridge and bring the enemy standard home to win.":"Steal rival standards and return them to your keep. The last House standing wins.";return n+" Everyone can build. "+e}function Qa(n,e,t){e.forEach((r,s)=>z(n).add(new Option(r,String(s)))),z(n).value=String(t)}function DD(n){return n.code==="permission-denied"?"This seat is unavailable. Refresh and try again.":n.code==="auth/too-many-requests"?"Too many lobby requests. Wait a moment and try again.":n.code||n instanceof TypeError||n instanceof DOMException?"Couldn’t connect to the lobby. Check your connection and try again.":zi(n.message,190)||"Couldn’t open this room."}function ID(n){ji=n;for(let e of document.querySelectorAll("#chooser button,#chooser select,#chooser input"))e.disabled=n||e.value==="rival"&&Fl()}async function Gg(){if(X||ji||document.hidden)return;z("refresh").disabled=!0;let n=z("rooms");function e(t){let r=document.createElement("p");r.textContent=t,n.replaceChildren(r)}n.childElementCount||e("Looking for open rooms…");try{let t=await oD();if(X||ji)return;let r=document.activeElement?.dataset?.listing;n.replaceChildren(),t.length||e("No public rooms yet. Host the first one or use a friend’s code.");for(let s of t){let i=document.createElement("button"),o=document.createElement("span"),c=document.createElement("small"),u=document.createElement("span");o.textContent=zi(fc(s.name),40),c.textContent=[gh(s),TD(s.mode),sn[s.house],ho[Hs(s)]].join("  ·  "),o.append(c),u.textContent=s.players+"/"+s.capacity+"   "+(s.joinable?"Join ›":s.phase==="playing"?"Playing":s.phase==="finished"?"Finished":"Full"),i.append(o,u),i.disabled=!s.joinable,i.dataset.listing=s.hostId,i.onclick=()=>Ml(s.code,s.hostId),n.append(i),r===s.hostId&&!i.disabled&&i.focus()}}catch{e("The directory didn’t respond. Refresh to try again.")}finally{ji||(z("refresh").disabled=!1)}}function $a(){if(!X||pe||!Ie())return;let n=Hs(X),e=sr(),t=e?.ready;xe("rules",[gh(X),TD(X.mode),ho[n],X.visibility==="public"?"Public":"Code only"].join("   /   ")),xe("title",zi(fc(X.name),40)),xe("number",X.code),xe("tally",re.length+" / "+X.capacity+" assembled"+(pc(X)&&re.length>1?"    ·    "+Math.ceil(re.length/2)+" vs "+Math.floor(re.length/2):"")),xe("padTip","↑ ↓ Move   ·   ← → Choose   ·   A Select   ·   B Leave   ·   Start "+(he?"Launch":"Ready"));let r=n===4?ph(Nn(X),X.mode,Ht(X))+" ":"";xe("objective",e?r+FD():"Contacting the host…");let s=z("seats");s.replaceChildren();for(let i=0;i<X.capacity;i++){let o=re[i],c=z("seat").content.firstElementChild.cloneNode(!0);c.classList.toggle("empty",!o),c.classList.toggle("own",!!o&&i===Rn),c.style.setProperty("--clan",o?$m[o.house]:"#485767"),c.querySelector(".kicker").textContent="P"+(i+1)+(o?" · "+Eh(o):""),c.querySelector("h3").textContent=o?sn[o.house]:"Open",c.querySelector(".detail").textContent=o?DS(i)+(i===Rn?" · You":i?"":" · Host"):"";let u=c.querySelector(".state");u.textContent=o?o.slow?"Connecting":o.ready?"Ready":"Choosing":"",u.classList.toggle("set",!!o?.ready&&!o.slow),s.append(c)}if(Tt("chooseGuest",!!e&&!he),e&&!he){let i=Ch(X,re,Rn);for(let o of z("guestHouse").options)o.disabled=!i.includes(+o.value);z("guestHouse").value=String(e.house),z("guestFace").value=String(e.face),z("guestHouse").disabled=t||Mr||i.length<2,z("guestFace").disabled=t||Mr}if(z("ready").disabled=!e||Mr||he&&(!mc(re)||Pn.size!==re.length-1),xe("ready",he?"Start battle":t?"Change fighter":"Ready"),Mr)Vr("Reconnecting…");else if(!e)Vr("Connecting directly to the host…");else if(he){let i=re.filter(o=>!o.ready).length;Vr(Pn.size>re.length-1?"Connecting a player…":re.length===1?X.capacity===2?"Two-player room. Share your code with one friend.":"Share the invite code. You can start with two to five players.":i?"Waiting for "+i+" to ready up.":"Everyone is ready. Start now or wait for friends.")}else Vr(t?"Ready. Waiting for the host.":"Choose your fighter and press Ready.")}function Hg(){if(pe||!he)return;Bo(X,re),$a();let n=gc(re);re.slice(1).forEach((e,t)=>e.link?.send(["roster",n,t+1]))}function IS(n){if(!(!Ie()||!X)){if(!n||n.hostId!==X.hostId){Ur("The host closed this lobby.");return}n.phase==="finished"&&nr===void 0&&setTimeout(()=>{Ie()&&nr===void 0&&Ur("The match has ended.")},3e3)}}async function Ml(n,e){if(ji||X)return;if(Ja(""),!window.isSecureContext||!window.RTCPeerConnection||!window.crypto?.randomUUID){Ja("Use a current desktop browser over HTTPS to play online.");return}let t=document.createElement("canvas").getContext("webgl2");if(!t){Ja("This device needs WebGL 2. Enable browser hardware acceleration and reopen the lobby.");return}t.getExtension("WEBGL_lose_context")?.loseContext(),he=n===void 0,ID(!0);try{if(he?(X=await aD({mode:Fl()?"coop":z("create").elements.mode.value,visibility:z("visibility").value,house:+z("house").value,...Qm(zi(z("name").value,40)||vD(),AD(),+z("skill").value,Fl())}),re=Bo(X,[{face:+z("face").value,house:X.house}])):X=await cD(n,e),Tt("chooser",!1),Tt("room",!0),he||history.replaceState(null,"",location.pathname+location.search+"#code="+X.code+"&host="+X.hostId),$a(),he){for(let r of ja(X))wD(Pg(X,r,s=>TS(r,s),kl));Mg=setInterval(Ug,35e3),z("invite").focus()}else wD(uD(X,IS,kl)),await kD()}catch(r){if(X){Ur(DD(r));return}Ja(DD(r)),ID(!1)}}function LD(n){let e=new Rl(he,{loading:()=>pe&&(!lt||!n.loaded),open:t=>{bS(n,t)},lost:t=>{Ji(n,t)},motion:t=>{he&&n.link===e&&n.loaded&&lt&&!Vs&&!n.pending&&!n.slow&&n.pilot.motion(t)},world:t=>{!he&&mt===n&&e===n.link&&ks&&pe&&Ie()&&(Fg=t,Lg=performance.now(),lt||Ul())},command:t=>{n.link===e&&AS(n,t)},slow:t=>{n.link===e&&!n.pending&&n.slow!==t&&qg(n,t)},latency:t=>{if(n.link!==e||t<0||t>2e4)return;n.latency=t;let r=he?Math.max(...re.map(s=>s.latency||0)):t;xe("ping",r+" ms"),z("ping").title=he?"Longest round trip among guests":"Round trip to host"}});return n.link=e,e}function qg(n,e){n.slow=e,e&&n.pilot?.reset(),he||(Mr=e,pe&&(e&&(xe("pause","Reconnecting"),xe("reason","Restoring your place with the host…")),Tt("stalled",e))),$a()}function Ki(n){n.link?.dispose(),n.link=null,n.pilot?.reset(),he||(xg?.(),xg=null)}async function kD(){mt&&Ki(mt);let n=mt={pending:!0,loaded:!1},e=LD(n),t=await e.offer();if(n.link!==e||!Ie())return;let r=await hD(X,e.session,t);n.link!==e||!Ie()||(n.id=r,xg=Pg(X,r,s=>{n.link!==e||s?.session!==e.session||s.stage!=="answer"||e.answering||(e.answering=!0,e.accept(s.answer).catch(()=>Ji(n,e)))},()=>{n.link===e&&n.pending&&Ie()&&Ji(n,e)}))}async function TS(n,e){if(!X||!he||!Ie())return;let t=Pn.get(n);if(!e){t&&!pe&&za(t);return}if(e.hostId!==X.hostId||t?.session===e.session||e.stage!=="offer"||e.expiresAt.toMillis()<=Date.now()||pe&&(!t||t.uid!==e.guestUid||!re.includes(t)||nr!==void 0))return;if(t&&t.uid!==e.guestUid){if(pe)return;za(t),t=null}t||(t={id:n,uid:e.guestUid,pilot:new Pl,face:[4,2,3,1,5,0].find(s=>re.every(i=>i.face!==s)&&![...Pn.values()].some(i=>i.face===s)),house:-1,ready:!1},Pn.set(n,t)),clearTimeout(t.timeout),Ki(t),t.pending=!0,t.session=e.session,t.loaded=!1,t.progress=0;let r=LD(t);r.session=e.session,$a();try{let s=await r.answer(e.offer);t.link===r&&Ie()&&await BD(X,n,e.session,s)}catch{t.link===r&&Ji(t,r)}}async function bS(n,e){if(!(e!==n.link||!Ie()||!he))try{await Wa(async()=>{if(n.link!==e||!Ie())return;let t=!re.includes(n);if(t&&(pe||re.length>=X.capacity))throw Error("No place");await fD(X,n.id,e.session,OD(),re.length+Number(t)),!(n.link!==e||!Ie())&&(n.pending=!1,n.slow=!1,t&&re.push(n),pe?(e.send(["start",gc(re),re.indexOf(n)]),Sn&&e.send(Sn),nr!==void 0&&e.send(["win",nr])):Hg())})}catch{Ji(n,e)}}async function za(n){if(Pn.get(n.id)!==n)return;let e=n.session;clearTimeout(n.timeout),Ki(n),Pn.delete(n.id),pe?(n.disconnected=!0,n.pending=!1,n.loaded=!1,lt&&qD("P"+(re.indexOf(n)+1)+" left the battle"),Vl()):(re=re.filter(t=>t!==n),Hg()),await Wa(()=>Sl(X,n.id,e)).catch(kl),pe||Ug()}async function Ji(n,e){if(!(e!==n.link||!Ie())){if(he&&!pe){await za(n);return}if(qg(n,!0),Ki(n),he){clearTimeout(n.timeout),n.timeout=setTimeout(()=>{!n.link&&Ie()&&za(n)},95e3);return}if(++SD>2){Ur(gD);return}await Vg(1200),Ie()&&mt===n&&!n.link&&kD().catch(()=>{mt?.link?Ji(mt,mt.link):Ur(gD)})}}function AS(n,e){if(!Ie()||!X)return;let[t,r,s,i,o,c]=e;if(t==="leave"){he?za(n):Ur("The host left the match.");return}if(he){if(n.pending)return;t==="pick"&&!pe?(Ym(X,re,re.indexOf(n),r,s,i),Hg()):t==="edge"&&pe&&lt&&n.loaded&&!n.slow&&!Vs?n.pilot.event(r):t==="loaded"&&pe?(n.loaded=!0,n.slow=!1,n.pilot.reset(),Vl(),lt&&n.link.send(["go"])):t==="progress"&&Number.isFinite(r)&&(n.progress=Math.min(100,Math.max(0,Math.floor(r))),Vl());return}if(t==="roster"||t==="start"){if(pe&&t==="roster")return;let u=Xm(X,r,s);if(!u||u.length>X.capacity||t==="start"&&!mc(u)||pe&&(Rn!==s||re.length!==u.length))return;let l=n.pending;re=u,Rn=s,n.pending=!1,SD=0,qg(n,!1),t==="start"?pe?ks&&Wi(["loaded"]):jD():($a(),l&&(z("guestHouse").disabled?z("guestFace"):z("guestHouse")).focus())}else t==="go"&&pe&&ks?Ul():t==="stand-score"?xD(r,s,i,o,c):t==="win"&&pe&&rn(r)?HD(r):t==="colors"&&pe?UD(r):t==="notice"&&pe&&typeof r=="string"?qD(zi(r)):t==="waiting"&&pe&&ks&&!lt&&Number.isInteger(r)&&r>=0&&r<=re.length&&jg(r)}function VD(n){he||!sr()||pe||Mr||!Ie()||Wi(["pick",+z("guestHouse").value,+z("guestFace").value,n])}async function vS(){if(!(pe||!X||!Ie()||z("ready").disabled)){if(!he){VD(!sr().ready);return}if(!(!mc(re)||Pn.size!==re.length-1)){pe=!0,z("ready").disabled=!0;try{if(await Wa(()=>Ng(X,"playing",re.length)),!Ie())return;re.slice(1).forEach((n,e)=>n.link?.send(["start",gc(re),e+1])),jD()}catch{Ur("Couldn’t start the match. Please create a new lobby.")}}}}function MD(n){sr()&&xe("assignment",_h({...sr(),house:n},Rn))}function UD(n){!Array.isArray(n)||n.length!==re.length||!n.every(e=>rn(e))||(he&&rr(["colors",n]),nr===void 0&&MD(n[Rn]))}function GD(n){Vs=!!n;for(let e of re)e.pilot?.reset();Gl(!1)}function HD(n){!rn(n)||nr!==void 0||(nr=n,he?(rr(["win",n]),Ug()):PD=JSON.stringify([n,Sn?.[1]||0,Sn?.[2]||0]),xe("assignment",Ht(X)?"Flag lost   ·   "+(Sn?.[1]||0)+" waves cleared":"House "+sn[n]+" wins"),GD(!0),lt||Ul())}function jg(n){Tt("loading",!0),xe("loadTitle","Assembling the company"),z("progress").value=Math.round(n*100/re.length),xe("loadDetail",n+" of "+re.length+" battlefields ready")}function Vl(){if(!he||!pe||!ks||lt||!Ie())return;let n=1+re.slice(1).filter(e=>e.loaded||e.disconnected).length;n===re.length?(rr(["go"]),Ul()):(jg(n),rr(["waiting",n]))}function Ul(){!Ie()||!ks||(mt&&(mt.loaded=!0),!lt&&(lt=!0,Lg=performance.now(),RD=Lg,Tt("loading",!1),Tt("stalled",!1),Gl(!Vs),Gt?.contentDocument?.getElementById("canvas")?.focus({preventScroll:!0})))}function qD(n){!lt||!Ie()||(he&&rr(["notice",n]),xe("prompt",n),Gl(!0))}function Gl(n){clearTimeout(CD),Tt("prompt",n),CD=setTimeout(()=>{Tt("prompt",!1),xe("prompt","Click to look around or use your controller")},4800)}function SS(n){let e=Math.floor(n);!he&&e>ED+4&&(ED=e,Wi(["progress",e]))}function RS(){ks=!0,he?Vl():(jg(1),Wi(["loaded"]))}function PS(n,e){if(!(!he||!lt||!Ie())){Nl++;for(let t=1;t<re.length;t++){let r=re[t];if(r.pending||r.slow||!r.loaded||!r.link)continue;let s=n+"|"+e[t-1];r.link.sample(Nl,s)&&(_D++,yD+=s.length)}bD&&Nl%90===0&&console.log("LOCAL VIEWS",Nl,_D,yD,"ms",Math.round(performance.now()-RD))}}function jD(){pe=!0,X.phase="playing",Tt("front",!1),Tt("field",!0),MD(sr().house),Ht(X)&&window.instituteBoard?.(re.length,Hs(X));let n=JSON.stringify([re[0].house,re[0].face,re[1].house,re[1].face,Hs(X),Nn(X),Ht(X),re.map(e=>[e.house,e.face]),Rn]);window.instituteHost=Object.freeze({options:()=>n,ready:()=>lt&&Ie()&&!Mr,latency:()=>mt?.latency??65,quality:()=>+z("graphics").value,inputAllowed:()=>lt&&Ie()&&!document.documentElement.dataset.records&&!Mr&&!Vs&&!z("manual").open&&!document.querySelector("dialog[open]"),read:e=>re[e]?.pilot?.read()||"",pull:()=>{let e=Fg;return Fg="",e},end:()=>PD,send:(e,t)=>mt?.link?.send(e,t),sample:PS,colors:UD,common:GD,enter:RS,progress:SS,menu:()=>Hl(!1),standScore:(...e)=>{he&&xD(...e)},victory:e=>{he&&HD(e)},pointer:e=>{lt&&Ie()&&!Vs&&Gl(!e)},failed:e=>{Ie()&&(he?rr(["leave"]):Wi(["leave"]),Ur("The game couldn’t start. "+zi(e,190)))}}),Gt=document.createElement("iframe"),Gt.allow="autoplay; fullscreen; gamepad",Gt.title=_h(sr(),Rn),Gt.src="../battle/?online=1"+(Ht(X)?"&stand=1":Nn(X)?"&duel=1":"")+(bD?"&meter=1":""),z("view").prepend(Gt)}function Hl(n){if(!(!pe||!Ie()||z("manual").open)){Gt?.contentDocument?.pointerLockElement&&Gt.contentDocument.exitPointerLock(),xe("heading",n?"Leave the battle?":"In the field"),xe("blurb",n?he?"Leaving ends the battle for everyone.":"The remaining players can continue this battle.":FD()+" The battle continues while you read."),z("manual").querySelector("dl").hidden=n;for(let e of document.querySelectorAll(".order"))e.hidden=!ND();z("manual").showModal(),z("resume").focus(),Gt?.contentWindow?.InstituteBridge?.neutral?.()}}function KD(){if(z("manual").close(),!lt||!Ie())return;let n=Gt?.contentDocument?.getElementById("canvas");n?.focus(),document.body.classList.contains("using-pad")||n?.requestPointerLock?.()?.catch(()=>{})}async function JD(){clearInterval(Mg);for(let e of kg)e();kg.length=0;let n=mt?.link?.session;mt&&Ki(mt);for(let e of Pn.values())clearTimeout(e.timeout),Ki(e);Gt?.remove(),X&&(he||n)&&await Promise.race([Wa(()=>Sl(X,X.place,n,he)).catch(()=>{}),Vg(4500)])}async function Ur(n){Ie()&&(qi=!0,z("manual").open&&z("manual").close(),pe?(xe("pause","Battle ended"),xe("reason",n),Tt("prompt",!1),Tt("stalled",!0),Tt("return",!0),z("return").focus()):(Ja(n),Vr("Return to the lobby list to try again."),z("ready").disabled=!0,xe("cancel","Back to lobbies"),z("cancel").focus()),await JD())}async function Kg(){Ll||(Ll=!0,qi||(he?rr(["leave"]):Wi(["leave"]),await Vg(160),await JD()),location.replace(location.pathname+location.search))}window.addEventListener("message",n=>{n.origin!==location.origin||!Gt||n.source!==Gt.contentWindow||n.data?.kind==="battle-exit"&&Kg()});window.addEventListener("pagehide",()=>{Ie()&&he&&X&&(rr(["leave"]),clearInterval(Mg),Sl(X,0,null,!0).catch(()=>{}))});try{let n=localStorage.getItem("institute:render");["0","1","2","3"].includes(n)&&(z("graphics").value=n)}catch{}z("graphics").onchange=()=>{try{localStorage.setItem("institute:render",z("graphics").value)}catch{}};z("create").onsubmit=n=>{n.preventDefault(),Ml()};z("create").onchange=()=>{let n=AD(),e=Fl(),t=z("create").querySelector('input[value="rival"]');e&&(z("create").elements.mode.value="coop"),t.disabled=e;let r=z("create").elements.mode.value;xe("hint",e?"Defend the mountain keep against endless waves. Stop the flag carrier before they escape.":n?r==="coop"?"Defend one castle together against an AI army. Control the bridge and claim its supplies.":"Players alternate between two Houses. P1 and P2 captain their teams. Five players fight 3 against 2.":r==="coop"?"Fight for one House. The host commands the army. All five players can build.":"Up to five captains can each lead a different House. AI commands the rest.");let i=+z("skill").value;xe("duelSize",i===4?r==="coop"?"35 vs 40":"35 per side":"Two armies"),xe("army",i===4?ph(n,r,e):""),z("name").maxLength=dh(n,i,e),z("name").placeholder=vD()};z("bycode").onsubmit=n=>{n.preventDefault(),Ml(z("code").value)};z("code").oninput=()=>{z("code").value=z("code").value.replace(/[^0-9]/g,"").slice(0,4)};z("refresh").onclick=Gg;z("cancel").onclick=z("end").onclick=z("return").onclick=Kg;z("ready").onclick=vS;z("invite").onclick=async()=>{let n=new URL("https://catnmice.com/game/the-institute/?online=1");n.hash="code="+X.code+"&host="+X.hostId;try{await navigator.clipboard.writeText(n.href),Vr("Invitation link copied.")}catch{Vr("Share the four-digit invite code with your friends.")}};z("guestHouse").onchange=z("guestFace").onchange=()=>VD(!1);z("fullScreen").onclick=()=>{document.fullscreenElement?document.exitFullscreen():z("field").requestFullscreen?.().catch(()=>{})};z("help").onclick=()=>Hl(!1);z("leave").onclick=()=>Hl(!0);z("resume").onclick=KD;z("manual").oncancel=n=>{n.preventDefault(),KD()};Qa("house",sn,0);Qa("face",zr,0);Qa("skill",ho,1);Qa("guestHouse",sn,0);Qa("guestFace",zr,4);xl.has("stand")?z("create").elements.battlefield.value="stand":xl.has("duel")&&(z("create").elements.battlefield.value="duel");xl.get("conqueror")==="1"&&(z("skill").value=String(4));z("create").onchange();var Og=new URLSearchParams(location.hash.slice(1));if(Og.has("code")){let n=Og.get("code");z("code").value=n,Ml(n,Og.get("host")||"")}else Gg();setInterval(()=>{!X&&!ji&&Gg()},35e3);pD({active:()=>!Ll&&!document.documentElement.dataset.records&&(!pe||qi||!!document.querySelector("dialog[open]")||Vs),root:()=>z(qi&&pe?"stalled":pe?"tools":X?"room":"front"),back:()=>{qi||!pe&&X?Kg():pe?Hl(!0):document.querySelector(".home").click()}});})();
