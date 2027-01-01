// Bhagyoday Order App — ek j Worker file (HTML + API + D1 DB binding)
// Cloudflare Workers ma paste karo, D1 binding nu naam DB rakho. Photo Gemini server-side, free key secret GEMINI_API_KEY ma.
const HTML="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content\"><meta name=\"robots\" content=\"noindex,nofollow\"><meta name=\"theme-color\" content=\"#0b2447\"><title>Bhagyoday Order App</title><link rel=\"manifest\" href=\"/manifest.json\"><link rel=\"apple-touch-icon\" href=\"/icon.png\"><style>\n*{box-sizing:border-box}/* App shell: header upar, fakt vachlo bhag (main) scroll thay, niche ni bar\n   app na bhag ma j rese etle item bar niche dhakay j nai.\n   iPhone ma keyboard khule tyare screen upar khase che (offsetTop): app ne\n   ej jagya e khasedo (--app-y) nai to bar vachche aavi ne search dhake ane\n   niche khali jagya re. Keyboard khullu hoy tyare niche ni bar dekhay j nai\n   (body.kb), bandh karta j niche pachhi aavi jashe. Green Total+Send bar\n   pan keyboard khule to dekhay j nai: e niche j rese, keyboard sathe upar\n   aavi ne search/item dhake nai. Keyboard bandh karta j bar niche potani\n   jagya e pachhi aavi jashe, total tyare dekhase. */\nbody{margin:0;font-family:system-ui;background:#eef2f7;color:#12233d;position:fixed;left:0;right:0;top:0;height:100vh;height:100dvh;height:var(--app-h,100dvh);transform:translateY(var(--app-y,0px));display:flex;flex-direction:column;overflow:hidden}body.kb nav,body.kb #orderBar{display:none}body.kb header{padding:7px 14px;font-size:16px}body.kb main{padding:8px}body.kb .card{padding:10px;margin:6px 0}/* Product search karta New Order/Party/Photo upar gayab: search box\n   upar j aavi jay, item keyboard ni upar saaf dekhay, keyboard niche\n   karvu na pade. Search bandh (blur) karta badhu pachhu aavi jashe. */\nbody.searching #orderTop{display:none!important}body.searching nav,body.searching #orderBar{display:none}body.searching header{padding:7px 14px;font-size:16px}body.searching main{padding:8px}body.searching .card{padding:10px;margin:6px 0}body.searching #results .item{padding:6px 0}body.searching #results button{padding:9px;margin:4px 0}/* Qty/Dis lakhta pan New Order/Party/Photo/Search upar gayab: fakt\n   item + qty + dis + total keyboard ni upar saaf dekhay. Dis tap karta\n   search bandh thay to pan Party/Photo pachha aavi item niche dhake nai. */\nbody.editing #orderTop,body.editing #q,body.editing #results,body.editing #note,body.editing #order h3{display:none!important}body.editing nav,body.editing #orderBar{display:none}body.editing header{padding:7px 14px;font-size:16px}body.editing main{padding:8px}body.editing .card{padding:10px;margin:6px 0}#itemsTotal{margin:12px 0 4px;font-size:17px}body.editing #itemsTotal{margin:10px 0 2px}body.editing #items .item{padding:6px 0}body.editing #items input,body.editing #items button{padding:10px;margin:4px 0}/* Party/Note/Photo-line lakhta pan fakt ej box + total dekhay, upar nu dhake nai */body.partying #orderTop>*:not(#party),body.partying #q,body.partying #results,body.partying #note,body.partying #order h3,body.partying #items,body.partying #itemsTotal{display:none!important}body.noting #orderTop,body.noting #q,body.noting #results,body.noting #order h3,body.noting #items,body.noting #itemsTotal{display:none!important}body.lining #party,body.lining #q,body.lining #results,body.lining #note,body.lining #order h3,body.lining #items,body.lining #itemsTotal{display:none!important}body.partying nav,body.partying #orderBar,body.noting nav,body.noting #orderBar,body.lining nav,body.lining #orderBar{display:none}body.partying header,body.noting header,body.lining header{padding:7px 14px;font-size:16px}body.partying main,body.noting main,body.lining main{padding:8px}body.partying .card,body.noting .card,body.lining .card{padding:10px;margin:6px 0}#kbTotal{display:none;flex:none;width:100%;max-width:720px;margin:0 auto;background:#fff8e1;border-top:1px solid #f5b301;padding:7px 12px;font-size:15px}body.kb #kbTotal:not(.hide){display:block}header{flex:none;background:#0b2447;color:#fff;padding:16px;font-weight:800;font-size:20px;display:flex;justify-content:space-between}main{width:100%;max-width:720px;margin:0 auto;padding:14px;flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.card{background:#fff;border-radius:16px;padding:16px;margin:12px 0;box-shadow:0 2px 10px #0001}input,button,textarea{width:100%;padding:13px;margin:6px 0;border:1px solid #cbd5e1;border-radius:12px;font-size:16px}button{background:#0b2447;color:#fff;font-weight:700;border:0}.gold{background:#f5b301;color:#111}.green{background:#149447}.red{background:#c62828}.row{display:flex;gap:8px}.row>*{flex:1}.item{border-bottom:1px solid #eee;padding:10px 0}.ring{width:170px;height:170px;border-radius:50%;margin:12px auto;display:grid;place-items:center;background:conic-gradient(#f5b301 calc(var(--p)*1%),#dbe4ef 0)}.ring b{background:#fff;width:128px;height:128px;border-radius:50%;display:grid;place-items:center;font-size:30px}nav{flex:none;background:#fff;display:flex;border-top:1px solid #ddd;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -2px 10px #0001}nav button{background:none;color:#334155;border-radius:0;margin:0;padding:12px 2px;min-width:0;font-size:14px;line-height:1.15}nav button.on{color:#c62828}.hide{display:none}#update{position:fixed;inset:0;background:#000a;display:none;place-items:center;z-index:9}#update .card{width:90%;max-width:400px;text-align:center}small{color:#64748b}input,textarea{scroll-margin:12px 0 70px}#q{position:sticky;top:0;z-index:3;background:#fff;box-shadow:0 4px 10px #0002}#preview img{width:100%;border-radius:12px;display:block}#preview.zoom{overflow:auto}#preview.zoom img{width:220%;max-width:none}\n/* Order total + Send niche j rese (main ni bahaar, nav ni upar) etle item\n   add karta j total dekhay ane item dhakay nai. */\n#orderBar{flex:none;width:100%;max-width:720px;margin:0 auto;background:#fff;border-top:1px solid #ddd;box-shadow:0 -2px 10px #0001;padding:4px 8px;display:flex;align-items:center;gap:8px}#orderBar.hide{display:none}#orderTotal{flex:1;min-width:0;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#orderTotal b{font-size:16px;color:#0b2447}#orderTotal small{font-size:11px}#orderBar button{flex:0 0 auto;width:auto;margin:0;padding:7px 11px;font-size:14px;line-height:1.1;white-space:nowrap;border-radius:10px}\n</style></head><body><header><span>Bhagyoday Order App</span><span id=\"who\"></span></header><main>\n<section id=\"setup\" class=\"card hide\"><h2>First-Time Setup</h2><p>Create the first Admin account.</p><input id=\"sname\" placeholder=\"Name\" autocomplete=\"name\"><input id=\"sid\" placeholder=\"Login ID\" autocomplete=\"username\"><input id=\"spw\" type=\"password\" placeholder=\"Password (minimum 6 characters)\" autocomplete=\"new-password\"><input id=\"spw2\" type=\"password\" placeholder=\"Confirm Password\" autocomplete=\"new-password\"><button class=\"gold\" onclick=\"setupAdmin()\">Create Admin</button><p id=\"serr\"></p></section>\n<section id=\"login\" class=\"card\"><h2>Login</h2><input id=\"lid\" placeholder=\"ID\" autocomplete=\"username\"><input id=\"lpw\" type=\"password\" placeholder=\"Password\"><button onclick=\"login()\">Login</button><p id=\"lerr\"></p></section>\n<div id=\"app\" class=\"hide\">\n<section id=\"home\"><div class=\"card\"><h2>Staff Performance</h2><div class=\"ring\" id=\"ring\"><b id=\"pct\">0%</b></div><div id=\"perf\"></div></div><button class=\"gold\" onclick=\"show('order')\">+ New Order</button></section>\n<section id=\"order\" class=\"hide\"><div class=\"card\"><div id=\"orderTop\"><h2>New Order</h2><input id=\"party\" name=\"bhagyoday-party\" placeholder=\"Party name\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"words\" enterkeyhint=\"next\" ontouchstart=\"startParty(event)\" onclick=\"startParty(event)\" onfocus=\"startParty(event)\" oninput=\"startParty(event)\"><label>📷 Add Order Photo<input id=\"photo\" type=\"file\" accept=\"image/*\"></label><p id=\"pmsg\"></p><div id=\"preview\" onclick=\"this.classList.toggle('zoom')\"></div><div id=\"lines\"></div></div><input id=\"q\" placeholder=\"Search product / cat no\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"none\" enterkeyhint=\"search\" ontouchstart=\"startSearch(event)\" onclick=\"startSearch(event)\" onfocus=\"startSearch(event)\" oninput=\"startSearch(event);search()\"><div id=\"results\"></div><h3>Items</h3><div id=\"items\"></div><p id=\"itemsTotal\"><b>₹0</b> <small>Total + GST</small></p><textarea id=\"note\" name=\"bhagyoday-note\" placeholder=\"Note — Free / Anything (optional)\" autocomplete=\"off\" autocorrect=\"off\" ontouchstart=\"startNote(event)\" onclick=\"startNote(event)\" onfocus=\"startNote(event)\" oninput=\"startNote(event)\"></textarea></div></section>\n<section id=\"orders\" class=\"hide\"><div class=\"card\"><h2>All Orders</h2><div id=\"olist\"></div><button onclick=\"report('pdf')\">PDF Report</button><button onclick=\"report('excel')\">Excel Report</button></div></section>\n<section id=\"admin\" class=\"hide\"><div class=\"card\"><h2>Admin</h2><div id=\"users\"></div><h3>Add User (Admin / Staff)</h3><input id=\"uname\" placeholder=\"Name\"><input id=\"uid2\" placeholder=\"Login ID\"><input id=\"upw\" placeholder=\"Password\"><select id=\"urole\"><option value=\"staff\">Staff</option><option value=\"admin\">Admin</option></select><button onclick=\"addUser()\">Add User</button><h3>Set Monthly Target</h3><input id=\"teamTarget\" type=\"number\" placeholder=\"Team monthly target ₹\"><button class=\"gold\" onclick=\"divide()\">Set — Automatic Divide</button><h3>Price List Import</h3><small>Paste lines: Cat No, Name, MRP</small><textarea id=\"plist\"></textarea><button onclick=\"importPrices()\">Update Prices</button><button class=\"red\" onclick=\"api('/security-update',{method:'POST',body:'{}'}).then(()=>alert('Update sent to all staff'))\">Security Update — All Staff</button></div></section>\n</div></main>\n<div id=\"kbTotal\" class=\"hide\"></div><div id=\"orderBar\" class=\"hide\"><div id=\"orderTotal\"><b>₹0</b> <small>Total + GST · 0 items · Qty 0</small></div><button class=\"green\" onclick=\"send()\">✅ Send Order</button></div>\n<nav id=\"nav\" class=\"hide\"><button onclick=\"show('home')\">Home</button><button onclick=\"show('order')\">New Order</button><button onclick=\"show('orders')\">All Orders</button><button id=\"navAdmin\" onclick=\"show('admin')\">Admin</button><button onclick=\"logout()\">Logout</button></nav>\n<div id=\"update\"><div class=\"card\"><h2>🔔 New Update</h2><p>Update karya vagar order nai thay.</p><button class=\"gold\" onclick=\"location.reload()\">Update Now</button></div></div>\n<script>\nlet token=localStorage.token||'',user=null,items=[],knownVersion=localStorage.data_version||'';\nconst $=id=>document.getElementById(id);\nasync function api(p,o={}){const r=await fetch('/api'+p,{...o,headers:{'content-type':'application/json',authorization:'Bearer '+token,...(o.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(d.error||'Error');e.data=d;throw e}return d}\nasync function setupAdmin(){try{if($('spw').value!==$('spw2').value)throw new Error('Both passwords must match');const d=await api('/setup',{method:'POST',body:JSON.stringify({name:$('sname').value,login_id:$('sid').value,password:$('spw').value})});$('setup').classList.add('hide');$('login').classList.remove('hide');$('lid').value=d.login_id;$('lpw').value='';$('lerr').textContent='Admin created. Now login.'}catch(e){$('serr').textContent=e.message}}\nasync function checkSetup(){try{const d=await api('/setup-status');if(d.needs_setup){$('login').classList.add('hide');$('setup').classList.remove('hide');return true}}catch(e){$('lerr').textContent=e.message}return false}\nasync function login(){try{const d=await api('/login',{method:'POST',body:JSON.stringify({login_id:$('lid').value,password:$('lpw').value})});token=d.token;localStorage.token=token;user=d.user;enter()}catch(e){$('lerr').textContent=e.message}}\nfunction enter(){$('login').classList.add('hide');$('setup').classList.add('hide');$('app').classList.remove('hide');$('nav').classList.remove('hide');$('who').textContent=user.name;$('navAdmin').style.display=user.role==='admin'?'':'none';loadPerf();checkVersion();setInterval(checkVersion,30000)}\nasync function checkVersion(){try{const d=await api('/version');if(knownVersion&&d.data_version!==knownVersion)$('update').style.display='grid';knownVersion=d.data_version;localStorage.data_version=knownVersion}catch{}}\nfunction show(id){modeSeq++;desiredMode='';desiredEl=null;editEl=null;clearTimeout(editTimer);editTimer=null;document.body.classList.remove('searching','editing','partying','noting','lining');const ot=$('orderTop');if(ot)ot.style.display='';$('kbTotal').classList.toggle('hide',id!=='order');['home','order','orders','admin'].forEach(x=>$(x).classList.toggle('hide',x!==id));$('orderBar').classList.toggle('hide',id!=='order');if(id==='order')drawTotal();if(id==='orders')loadOrders();if(id==='admin')loadUsers();if(id==='home')loadPerf()}\nfunction logout(){localStorage.removeItem('token');location.reload()}\nconst inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');\nasync function loadPerf(){const d=await api('/performance');let t=0,done=0;$('perf').innerHTML=d.staff.map(s=>{t+=s.monthly_target*12;done+=s.done;return `<div class=\"item\"><b>${s.name}</b><br>Done ${inr(s.done)} · Target ${inr(s.monthly_target)} · ${s.monthly_target?Math.round(s.done/s.monthly_target*100):0}%</div>`}).join('');const p=t?Math.min(100,done/t*100):0;$('ring').style.setProperty('--p',p);$('pct').textContent=Math.round(p)+'%'}\nlet lastResults=[],searchSeq=0;\nfunction drawResults(){const left=lastResults.filter(p=>!items.some(i=>i.cat_no===p.cat_no));$('results').innerHTML=lastResults.length?(left.length?left.map(p=>`<div class=\"item\"><b>${p.name}</b><br><small>${p.cat_no} · ${inr(p.mrp)}</small><button onclick='addItem(${JSON.stringify(p)},1,true)'>Add</button></div>`).join(''):'<p>✓ Added — item below.</p>'):'<p>No product found — try fewer words.</p>'}\n// Search tap/lakhta j New Order/Party/Photo tarat gayab: fakt focusin par\n// bharoso nai (iPhone webview ma focus event/activeElement miss thay to\n// upar nu dekhata re ane item keyboard niche dhakai jay). Etle touch/click/\n// focus/input badha par startSearch, orderTop sidhu pan hide, ane iOS\n// search box ne keyboard pase dhakele to pan scroll upar j rakho etle\n// search + item keyboard ni upar saaf dekhay.\nlet modeSeq=0,editEl=null,editTimer=null,editSeq=0,editTyped=false,desiredMode='',desiredEl=null,fullH=0,dismissedAt=0,disTimer=null,disSeq=0;\nconst kbViewportOpen=()=>{const vv=window.visualViewport;return !!(vv&&fullH&&vv.height<fullH-80)};\nfunction applyMode(m){document.body.classList.remove('searching','editing','partying','noting','lining');if(m)document.body.classList.add('kb',m);const ot=$('orderTop');if(ot)ot.style.display=(m&&m!=='partying'&&m!=='lining')?'none':''}\nfunction scrollEditItem(el){const m=document.querySelector('main');const it=el&&el.closest?el.closest('.item'):null;if(m&&it&&it.getBoundingClientRect&&m.getBoundingClientRect)m.scrollTop=Math.max(0,m.scrollTop+it.getBoundingClientRect().top-m.getBoundingClientRect().top-8)}\nfunction reapplyDesired(){if(!desiredMode||Date.now()-dismissedAt<=900)return false;if(document.activeElement!==desiredEl&&!kbViewportOpen())return false;applyMode(desiredMode);if(desiredMode==='editing')scrollEditItem(desiredEl);else if(desiredMode==='searching'){const m=document.querySelector('main');if(m)m.scrollTop=0}return true}\nconst isTouchStart=ev=>!!ev&&(ev.type==='touchstart'||ev.type==='pointerdown');\nfunction cancelDisDismiss(){disSeq++;clearTimeout(disTimer);disTimer=null}\nfunction armDesired(m,el){cancelDisDismiss();desiredMode=m;desiredEl=el;if(m==='editing')editEl=el;setTimeout(()=>reapplyDesired(),700);setTimeout(()=>reapplyDesired(),1400)}\nconst focusEl=el=>{if(el&&document.activeElement!==el){try{el.focus({preventScroll:true})}catch(e){el.focus()}}};\nfunction setMode(m,el){cancelDisDismiss();modeSeq++;desiredMode=m||'';if(el)desiredEl=el;if(!m)desiredEl=null;applyMode(m);fitApp()}\nfunction clearModes(force){if(!force&&desiredMode&&Date.now()-dismissedAt>900&&reapplyDesired())return;editEl=null;clearTimeout(editTimer);editTimer=null;setMode('');document.body.classList.remove('kb')}\n// Keyboard aapoaap niche: Add karya pachi ane Dis lakhya pachi staff ne\n// keyboard niche karvu na pade. Fakt blur purtu nathi — desiredMode/timer\n// baki re to fitApp/focusout keyboard khullu joi mode pachho lavi de ane\n// top gayab j re. Etle badhu cancel karo, active + aapel box banne blur\n// karo (iPhone ma activeElement khotu hoy shake), pachhi item batavo.\nfunction blurAllEditable(blurEl){const list=[];if(blurEl)list.push(blurEl);if(document.querySelectorAll)list.push(...document.querySelectorAll('input,textarea,select'));if(document.activeElement)list.push(document.activeElement);[...new Set(list)].forEach(el=>{if(el&&el.blur)try{el.blur()}catch(e){}});if(document.body&&document.body.focus)try{document.body.focus({preventScroll:true})}catch(e){try{document.body.focus()}catch(_){}}}\nfunction dismissKeyboard(blurEl,itemIndex){dismissedAt=Date.now();cancelDisDismiss();const seq=++modeSeq;desiredMode='';desiredEl=null;editEl=null;clearTimeout(editTimer);editTimer=null;blurAllEditable(blurEl);[60,180,380].forEach(ms=>setTimeout(()=>{if(seq===modeSeq&&!desiredMode)blurAllEditable(blurEl)},ms));setTimeout(()=>{if(seq!==modeSeq||desiredMode)return;if(kbFocus())blurAllEditable(blurEl);clearModes(true);if(itemIndex==null)return;const m=document.querySelector('main');const rows=document.querySelectorAll?document.querySelectorAll('#items .item'):[];const it=rows&&rows[itemIndex];if(m&&it&&it.getBoundingClientRect&&m.getBoundingClientRect)m.scrollTop=Math.max(0,m.scrollTop+it.getBoundingClientRect().top-m.getBoundingClientRect().top-76)},430)}\n// Dis lakhya pachi: chhello ank lakhyo e pachhi 800ms ma keyboard niche.\n// Vachche biju box (qty/search/note/biji Dis) tap kare to cancel thay,\n// khali/khotu Dis hoy to pan nai, Enter/Done dabave to tarat niche jay.\nfunction scheduleDisDismiss(el,x){cancelDisDismiss();const v=String(el.value).trim();if(!v||isNaN(+v)||+v<0||+v>100)return;const seq=disSeq;disTimer=setTimeout(()=>{if(seq!==disSeq||String(el.value).trim()!==v)return;const a=document.activeElement;if(a&&a!==el&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT')&&a.type!=='file')return;dismissKeyboard(el,x)},650)}\nfunction startSearch(ev){if(isTouchStart(ev)){armDesired('searching',$('q'));return}dismissedAt=0;setMode('searching',$('q'));if(ev&&ev.type==='click')focusEl($('q'));const m=document.querySelector('main');if(m)m.scrollTop=0;const seq=modeSeq;setTimeout(()=>{if(seq===modeSeq&&m)m.scrollTop=0;fitApp()},80);setTimeout(()=>{if(seq===modeSeq&&m)m.scrollTop=0},300)}\nfunction startParty(ev){if(isTouchStart(ev)){armDesired('partying',$('party'));return}dismissedAt=0;setMode('partying',$('party'));if(ev&&ev.type==='click')focusEl($('party'));const m=document.querySelector('main');if(m)m.scrollTop=0}\nfunction startNote(ev){if(isTouchStart(ev)){armDesired('noting',$('note'));return}dismissedAt=0;setMode('noting',$('note'));if(ev&&ev.type==='click')focusEl($('note'));const m=document.querySelector('main');if(m)m.scrollTop=0}\nfunction startLines(el,ev){if(isTouchStart(ev)){armDesired('lining',el);return}dismissedAt=0;setMode('lining',el||desiredEl);if(ev&&ev.type==='click')focusEl(el)}\n// Qty/Dis ek click ma keyboard: touchstart par layout badlo nai ane\n// programmatic focus pan nai — box finger nichethi khase / iPhone native\n// tap focus atkave to keyboard pehli click ma khule j nai, biji click\n// karvi pade. Native tap pehla focus thay (focusin), pachhi 280ms ma\n// editing layout aave. Focus miss thay to click (user gesture) ma focus.\n// Scroll ma nani halchal thi blur nai (niche touchmove threshold che).\nfunction startEdit(el,ev){if(!el)return;if(isTouchStart(ev)){armDesired('editing',el);return}cancelDisDismiss();dismissedAt=0;if(ev&&ev.type==='input')editTyped=true;desiredMode='editing';desiredEl=el;\n if(ev&&ev.type==='input'){editEl=el;clearTimeout(editTimer);editTimer=null;modeSeq++;applyMode('editing');scrollEditItem(el);fitApp();return}\n if(editEl===el&&(editTimer||document.body.classList.contains('editing'))){if(ev&&ev.type==='click')focusEl(el);return}\n editEl=el;editTyped=false;modeSeq++;const seq=modeSeq;editSeq=seq;focusEl(el);clearTimeout(editTimer);\n const apply=()=>{if(desiredMode!=='editing'||desiredEl!==el)return;if(document.activeElement!==el&&!kbViewportOpen()&&seq!==modeSeq)return;editTimer=null;applyMode('editing');if(!editTyped&&document.activeElement===el&&el.select)try{el.select()}catch(e){}scrollEditItem(el);fitApp();setTimeout(()=>{if(desiredMode==='editing'&&desiredEl===el&&document.body.classList.contains('editing'))scrollEditItem(el)},80);setTimeout(()=>{if(desiredMode==='editing'&&desiredEl===el&&document.body.classList.contains('editing'))scrollEditItem(el)},300)};\n editTimer=setTimeout(apply,280);setTimeout(apply,650);setTimeout(apply,1300)}\n// Chhello search javab fail thay to juno (khoto) result atki na re:\n// ej query fari try karo, to pan na aave to saaf message, juna item nai.\n// \"rccb 40a\" na DP item \"rccb 40a fp 30ma\" lakhyu pachhi dekhay j nai.\nasync function search(retry=0){if(!document.body.classList.contains('searching'))startSearch();else{document.body.classList.add('kb');const ot=$('orderTop');if(ot)ot.style.display='none'}const q=$('q').value.trim(),seq=++searchSeq;if(q.length<2){lastResults=[];$('results').innerHTML='';return}let d;try{d=await api('/products?q='+encodeURIComponent(q))}catch(e){if(seq!==searchSeq||$('q').value.trim()!==q)return;if(retry<2){await new Promise(r=>setTimeout(r,400));if(seq!==searchSeq||$('q').value.trim()!==q)return;return search(retry+1)}lastResults=[];$('results').innerHTML='<p>Search failed — try again.</p>';return}if(seq!==searchSeq||$('q').value.trim()!==q)return;lastResults=d.products;drawResults()}\n// Add karta j item upar search mathi jatu re: search khali, Add option pachhu nai.\n// Chalti search no juno javab pachhi aave to pan Add pachhu na batave (searchSeq).\n// Ej item biji var add thay to duplicate line nai, qty j vadhe.\n// Search mathi Add karya pachi keyboard aapoaap niche jay ane item dekhay;\n// search ma fari focus nai, staff ne keyboard niche karvu na pade.\nfunction addItem(p,qty=1,fromSearch=false){const ex=items.find(i=>i.cat_no===p.cat_no);if(ex)ex.qty+=qty;else items.push({...p,qty,dis:0});const idx=items.findIndex(i=>i.cat_no===p.cat_no);if(fromSearch){searchSeq++;lastResults=[];$('q').value=''}draw();if(fromSearch){$('results').innerHTML='<p>✓ Added — item below.</p>';dismissKeyboard($('q'),idx)}}\n// Total niche Send sathe j dekhay: qty x MRP, discount bad kari ne.\n// Qty/Dis lakhta j (oninput) total tarat badlay, focus pan na jay.\nconst itemAmount=i=>(+i.qty||0)*(+i.mrp||0)*(1-(+i.dis||0)/100);\nfunction drawTotal(){const qty=items.reduce((s,i)=>s+(+i.qty||0),0),total=items.reduce((s,i)=>s+itemAmount(i),0);const t=`<b>${inr(total)}</b> <small>Total + GST · ${items.length} item${items.length===1?'':'s'} · Qty ${qty}</small>`;$('orderTotal').innerHTML=t;$('itemsTotal').innerHTML=t;const kt=$('kbTotal');if(kt)kt.innerHTML=t}\nfunction draw(){$('items').innerHTML=items.map((i,x)=>`<div class=\"item\"><b>${i.name}</b><br><small>${i.cat_no} · MRP ${inr(i.mrp)}</small><div class=\"row\"><input type=\"number\" inputmode=\"numeric\" autocomplete=\"off\" data-edit=\"1\" data-kind=\"qty\" data-index=\"${x}\" value=\"${i.qty}\" ontouchstart=\"startEdit(this,event)\" onclick=\"startEdit(this,event)\" onfocus=\"startEdit(this,event)\" oninput=\"startEdit(this,event);items[${x}].qty=+this.value;drawTotal()\"><input type=\"number\" inputmode=\"decimal\" autocomplete=\"off\" data-edit=\"1\" data-kind=\"dis\" data-index=\"${x}\" value=\"${i.dis}\" placeholder=\"Dis %\" enterkeyhint=\"done\" ontouchstart=\"startEdit(this,event)\" onclick=\"startEdit(this,event)\" onfocus=\"startEdit(this,event)\" onkeydown=\"if(event.key==='Enter'){event.preventDefault();dismissKeyboard(this,${x})}\" oninput=\"startEdit(this,event);items[${x}].dis=+this.value;drawTotal();scheduleDisDismiss(this,${x})\"><button class=\"red\" onclick=\"items.splice(${x},1);draw();if(!items.length)clearModes(true)\">✕</button></div></div>`).join('');drawTotal();if(lastResults.length)drawResults()}\nlet confirmLines=[];\nfunction drawLines(){\n const ready=confirmLines.filter(l=>l.status==='ready').length,left=confirmLines.filter(l=>l.status==='confirm').length;\n // CONFIRM badha pehla, ready/done niche: pick karta j confirmed item niche\n // jay ane biji CONFIRM ej jagya e tarat batave, scroll karvu na pade.\n const ordered=confirmLines.map((l,x)=>({l,x})).sort((a,b)=>(a.l.status==='confirm'?0:1)-(b.l.status==='confirm'?0:1));\n let doneHead=false;\n $('lines').innerHTML=(confirmLines.length?`<div class=\"item\"><b>${confirmLines.length} lines from photo — check every line</b><br><small>${ready} ready ✓ · ${left} CONFIRM left</small></div>`:'')\n +ordered.map(({l,x})=>{\n  if(l.status==='confirm')return `<div class=\"item\" id=\"cl${x}\"><b>⚠ CONFIRM: ${l.text}</b> × <input type=\"number\" inputmode=\"numeric\" autocomplete=\"off\" data-lines=\"1\" style=\"width:80px;display:inline\" value=\"${l.qty}\" ontouchstart=\"startLines(this,event)\" onclick=\"startLines(this,event)\" onfocus=\"startLines(this,event)\" onchange=\"confirmLines[${x}].qty=+this.value\"><br><small>Tap the correct product:</small>`\n   +(l.candidates.length?l.candidates.map((c,ci)=>`<button onclick=\"pickLine(${x},${ci})\">${c.name}<br><small>${c.cat_no} · MRP ${inr(c.mrp)} — Pick ✓</small></button>`).join(''):'<br><small>No match — search below and add manually.</small>')\n   +`<button class=\"red\" onclick=\"confirmLines.splice(${x},1);drawLines()\">Skip this line</button></div>`;\n  const head=left&&!doneHead?(doneHead=true,`<div class=\"item\"><b>✓ Done</b></div>`):'';\n  return head+`<div class=\"item\">✓ <b>${l.product.name}</b> × ${l.qty}<br><small>${l.product.cat_no} · MRP ${inr(l.product.mrp)}</small></div>`;\n }).join('');\n}\nfunction pickLine(x,ci){const l=confirmLines[x];addItem(l.candidates[ci],l.qty);l.status='ready';l.product=l.candidates[ci];drawLines();}\n// Photo reading: Gemini server-side (free key secret ma), OCR nai.\n// Photo clear: original preview, reading mate 2600px JPEG 0.93, moto hoy to j step-down.\n$('photo').onchange=async e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);$('preview').classList.remove('zoom');$('preview').innerHTML='<img src=\"'+url+'\" alt=\"Order photo\"><small>Tap photo to zoom — clear original photo</small>';$('pmsg').textContent='Reading photo... please wait';\n try{const img=new Image();img.src=url;await img.decode();\n  const make=async(maxSide,q)=>{const sc=Math.min(1,maxSide/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};\n  let dataUrl=await make(2600,.93);\n  if(dataUrl.length>6000000)dataUrl=await make(2200,.90);\n  if(dataUrl.length>6000000)dataUrl=await make(1800,.87);\n  const d=await api('/photo-lines',{method:'POST',body:JSON.stringify({image:dataUrl,mimeType:'image/jpeg'})});\n  confirmLines=d.lines;for(const l of confirmLines)if(l.status==='ready')addItem(l.product,l.qty);\n  if(d.note&&!$('note').value.includes(d.note))$('note').value=($('note').value?$('note').value+' ':'')+d.note;\n  clearModes(true);drawLines();$('pmsg').textContent='';\n }catch(err){clearModes(true);$('pmsg').textContent=err.message;}};\nasync function send(){if(!items.length||!$('party').value)return alert('Party + product add karo');const calc=items.map(i=>({...i,amount:itemAmount(i)}));const d=await api('/orders',{method:'POST',body:JSON.stringify({party:$('party').value,note:$('note').value,items:calc})});const msg=`*${$('party').value}*\\n\\n`+calc.map(i=>`${i.name}\\nCat No: ${i.cat_no}\\nQty: ${i.qty}\\nMRP: ${inr(i.mrp)}\\nDis: ${i.dis}%`).join('\\n\\n')+($('note').value?`\\n\\nNote: ${$('note').value}`:'')+`\\n\\nTotal: ${inr(d.total)} + GST`;open('https://wa.me/?text='+encodeURIComponent(msg));items=[];clearModes(true);draw()}\nasync function loadOrders(){const d=await api('/orders');window._orders=d.orders;$('olist').innerHTML=d.orders.map(o=>`<div class=\"item\"><b>${o.party}</b> · ${inr(o.total)}<br><small>${o.created_by_name||''} · ${o.created_at}</small></div>`).join('')||'No orders'}\nfunction report(type){const rows=(window._orders||[]).map(o=>[o.party,o.created_by_name,o.total,o.created_at]);if(type==='excel'){const csv='Party,Salesman,Total,Date\\n'+rows.map(r=>r.join(',')).join('\\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='bhagyoday-report.csv';a.click()}else{const w=open('');w.document.write('<h1>Bhagyoday Report</h1><table border=1>'+rows.map(r=>'<tr><td>'+r.join('</td><td>')+'</td></tr>').join('')+'</table>');w.print()}}\nasync function loadUsers(){if(user.role!=='admin')return;const d=await api('/users');$('users').innerHTML=d.users.map(u=>`<div class=\"item\"><b>${u.name}</b> (${u.role}) ${u.active?'':'— Deactivated'}<br><small>${u.login_id} · Target ${inr(u.monthly_target)}</small><button class=\"${u.active?'red':'green'}\" onclick=\"toggleUser(${u.id},${u.active?0:1})\">${u.active?'Deactivate':'Activate'}</button></div>`).join('')}\nasync function toggleUser(id,active){await api('/users/update',{method:'POST',body:JSON.stringify({id,active})});loadUsers()}\nasync function addUser(){await api('/users',{method:'POST',body:JSON.stringify({name:$('uname').value,login_id:$('uid2').value,password:$('upw').value,role:$('urole').value})});loadUsers()}\nasync function divide(){const d=await api('/target/divide',{method:'POST',body:JSON.stringify({team_target:+$('teamTarget').value})});alert(d.count+' salesman, darek '+inr(d.each))}\nasync function importPrices(){const products=$('plist').value.split('\\n').map(l=>{const[a,b,c]=l.split(',').map(x=>x&&x.trim());return{cat_no:a,name:b,mrp:+c}});const d=await api('/products/import',{method:'POST',body:JSON.stringify({products})});alert(d.imported+' products updated')}\n// iPhone ma keyboard khule tyare screen ni unchai badlay che ane screen\n// upar pan khase che (offsetTop): app ne ej unchai + ej jagya e rakho nai\n// to niche ni bar vachche aavi ne search/item dhake ane niche khali jagya\n// re. Keyboard khullu hoy tyare bar dekhay j nai, fakt vachlo bhag nano\n// thay; keyboard bandh karta bar niche pachhi aavi jashe. Item scroll\n// karta keyboard niche jatu re (Meet nu solution), badha item saaf dekhay.\nconst kbFocus=()=>{const a=document.activeElement;return !!(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT')&&a.type!=='file')};\n// Keyboard khule to green Total+Send bar dekhay j nai: e niche j rese,\n// keyboard sathe upar aavi ne search/item dhake nai. Game tya lakho\n// (party/search/qty/dis/note) bar hide rese. Keyboard bandh (scroll/blur)\n// karta j bar niche potani jagya e pachhi aavi jashe.\nfunction fitApp(){const vv=window.visualViewport;const s=document.documentElement.style;if(!kbFocus())fullH=Math.max(fullH,window.innerHeight||0,vv?vv.height:0);if(vv){s.setProperty('--app-h',vv.height+'px');s.setProperty('--app-y',(vv.offsetTop||0)+'px')}if(document.body)document.body.classList.toggle('kb',kbFocus()||kbViewportOpen());if(desiredMode&&Date.now()-dismissedAt>900&&(kbViewportOpen()||document.activeElement===desiredEl)){if(!document.body.classList.contains(desiredMode))applyMode(desiredMode);if(desiredMode==='editing')scrollEditItem(desiredEl)}}\n\n// Product search karta New Order/Party/Photo upar gayab thai jay\n// (body.searching): search box upar j aavi jay, item keyboard ni upar\n// saaf dekhay, keyboard niche karvu na pade. Add karya pachi keyboard\n// aapoaap niche jay; keyboard bandh thata sudhi bar/top pachha na aave\n// nai to green bar keyboard sathe upar aavi item dhake.\ndocument.addEventListener('focusin',e=>{const a=e.target;if(!a||(a.tagName!=='INPUT'&&a.tagName!=='TEXTAREA'&&a.tagName!=='SELECT')||a.type==='file')return;if(a.dataset&&a.dataset.edit){startEdit(a);return}document.body.classList.add('kb');if(a.dataset&&a.dataset.lines){startLines();return}if(a.id==='q'){startSearch();return}if(a.id==='party'){startParty();return}if(a.id==='note'){startNote();return}clearModes(true);document.body.classList.add('kb');fitApp();setTimeout(()=>{const m=document.querySelector('main');if(m&&a.getBoundingClientRect&&m.getBoundingClientRect)m.scrollTop=Math.max(0,m.scrollTop+a.getBoundingClientRect().top-m.getBoundingClientRect().top-10);fitApp()},60)});\ndocument.addEventListener('focusout',e=>{const seq=modeSeq;setTimeout(fitApp,60);const check=()=>{if(seq!==modeSeq)return;const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT')&&a.type!=='file'){reapplyDesired();return}if(Date.now()-dismissedAt<=1200){if(kbFocus())blurAllEditable(blurEl);clearModes(true);fitApp();return}if(kbViewportOpen()&&reapplyDesired())return;clearModes();fitApp()};setTimeout(check,350);setTimeout(check,950)});\nif(window.visualViewport){window.visualViewport.addEventListener('resize',fitApp);window.visualViewport.addEventListener('scroll',fitApp);fitApp()}\naddEventListener('orientationchange',()=>setTimeout(()=>{fullH=window.innerHeight||0;fitApp()},100));\nlet touchY=null;const mainEl2=document.querySelector('main');mainEl2.addEventListener('touchstart',e=>{touchY=e.touches&&e.touches[0]?e.touches[0].clientY:null},{passive:true});mainEl2.addEventListener('touchmove',e=>{const y=e.touches&&e.touches[0]?e.touches[0].clientY:null;if(touchY===null||y===null||Math.abs(y-touchY)<14)return;const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA')&&a.type!=='file'){dismissedAt=Date.now();a.blur()}},{passive:true});\ncheckSetup().then(needs=>{if(!needs&&token)api('/me').then(d=>{user=d.user;enter()}).catch(()=>{})});\nif('serviceWorker' in navigator){const hadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{const last=+sessionStorage.swReloadAt||0;if(hadController&&Date.now()-last>10000){sessionStorage.swReloadAt=String(Date.now());location.reload()}});navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(r=>{r.update();setInterval(()=>r.update(),60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()});addEventListener('pageshow',()=>r.update())}).catch(()=>{})}\n</script></body></html>\n";
const MANIFEST="{\"name\":\"Bhagyoday Order App\",\"short_name\":\"Bhagyoday\",\"start_url\":\"/\",\"display\":\"standalone\",\"background_color\":\"#0b2447\",\"theme_color\":\"#0b2447\",\"icons\":[{\"src\":\"/icon.png\",\"sizes\":\"512x512\",\"type\":\"image/jpeg\"}]}";
const SW="self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v14').then(c=>c.add('/')))});self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=='v14').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.url.includes('/api/'))return;e.respondWith(fetch(e.request).catch(()=>caches.match('/')))});\n";
const ICON_B64="/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCAIAAgADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7+ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooATNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKCQBknAqpLqMEZwp3n26VE5xgryZUYuWiRbpGdVGWYAe5rIk1CeTIUhB7VRurqG2ga5vLmOGJRlpJnCqPxPFcc8fFfCrnRDCybszee9tkOPM3H0Xmq76mgPyRsfqcV5brHxt+GujO0cviKO8lX/lnYRtP+G4fL+tcPqX7UPh+JiNJ8M6jdDs9xKkI/IbjXm1s5hDeaR7+E4UzDEq9OhJru1ZfjY+hzqUh4WNR9eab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FOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgBtFOwKMCgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//Z";
// Photo line -> product matching, juni Order App jevu: sure hoy to READY (auto-add),
// sure na hoy to CONFIRM (staff Pick kare). Khotu product auto-add kyarey nai,
// ane khotu CONFIRM ma pan na batave (Glass/Wood/Marble, khoto colour/size/range).
const SYN = [
 // Spec short form badhi rite: rccb40a, fp30ma, 40amp, 30 ma, 30 milliamp,
 // 4p / 4 pole — badha ek j rite vanchay, etle khoto pole/mA aave nai.
 [/\b(rccb|rcbo|elcb|mcb)(\d)/g,'$1 $2'],[/\b(sp|dp|tp|fp)(\d)/g,'$1 $2'],
 [/(\d+(?:\.\d+)?)\s*milli\s*amps?\b/g,'$1ma'],[/(\d+)\s*m\s+a\b/g,'$1ma'],
 [/(\d+(?:\.\d+)?)\s+ma\b/g,'$1ma'],[/(\d+(?:\.\d+)?)\s*amps?\b/g,'$1a'],
 [/(\d+)\s+a\b/g,'$1a'],
 [/\b1\s*p(?:ole)?\b/g,'single pole'],[/\b2\s*p(?:ole)?\b/g,'double pole'],
 [/\b3\s*p(?:ole)?\b/g,'three pole'],[/\b4\s*p(?:ole)?\b/g,'four pole'],
 [/\bc\.?\s?g\.?\b/g,' charcoal grey '],[/\bc6\b|\b6g\b/g,' charcoal grey '],[/charcoal\s*gray/g,'charcoal grey'],[/\bm\.?\s?grey\b|\bm\.?\s?gray\b/g,'metallic grey'],
 [/black beauty/g,'black beauty'],[/\bbb\b/g,'black beauty'],[/\bw\.?\s?m\.?\b/g,'white marble'],[/\bc\.?\s?b\.?\b/g,'caramel brown'],
 [/only cover|cover only/g,'only cover cover plate'],[/only grid|grid only/g,'only grid grid frame'],
 [/\bgraid\b|\bgride\b|\bgird\b/g,'grid'],[/\bfram\b|\bframs\b|\bfraem\b/g,'frame'],
 [/vivid shades?|vibrant shades?/g,'only cover cover plate vivid shade'],
 [/plate\s*\+\s*grid|plate grid|plate and grid/g,'plate grid cover plate grid'],
 [/\bdummy\b/g,'blanking plate'],[/2\s?way/g,'two way'],[/1\s?way/g,'one way'],[/5\s?step/g,'5 step fan regulator'],
 [/\bsp\b/g,'single pole'],[/\bdp\b/g,'double pole'],[/\btp\b/g,'three pole'],[/\bfp\b/g,'four pole'],
 [/\belcb\b/g,'rccb'],[/\bm\s?mod(?:ule)?s?\b/g,' module '],[/(\d+)\s?m\b/g,'$1 module'],
 [/(\d+)ax\b/g,'$1a'], // 10AX = 10A switch rating
];
const GUJ=[[/એન્ટાઇસ|એન્ટાઈસ/g,' entice '],[/ઇંગ્લેઝ|એન્ગ્લેઝ|ઈંગ્લેઝ/g,' englaze '],[/એન્જેમ|ઇન્જેમ/g,' engem '],[/ટ્રિપર/g,' tripper '],[/ચારકોલ/g,' charcoal '],[/ગ્રે/g,' grey '],[/બ્લેક/g,' black '],[/વ્હાઇટ|વ્હાઈટ/g,' white '],[/બ્રાઉન/g,' brown '],[/ગોલ્ડ/g,' gold '],[/સિલ્વર/g,' silver '],[/માર્બલ/g,' marble '],[/સ્વીચ/g,' switch '],[/સોકેટ/g,' socket '],[/કવર/g,' cover '],[/પ્લેટ/g,' plate '],[/ગ્રીડ/g,' grid '],[/ડમી/g,' dummy '],[/રેગ્યુલેટર/g,' regulator '],[/ફેન/g,' fan '],[/બેલ/g,' bell '],[/મોડ્યુલ/g,' module '],[/પોલ/g,' pole ']];
function norm(s){let t=' '+String(s||'').toLowerCase();for(const[r,v]of GUJ)t=t.replace(r,v);t=t.replace(/[^a-z0-9.+]+/g,' ')+' ';
 t=t.replace(/(\d)\.(\d)/g,'$1~$2').replace(/\./g,' ').replace(/~/g,'.'); // "30ma." no dot spec bagade nai, 1.5 em j
 for(const [r,v] of SYN)t=t.replace(r,v);return t.replace(/\s+/g,' ').trim()}
const STOP=new Set('the and with for nos no pcs pc qty only'.split(' '));
const toks=s=>norm(s).split(' ').filter(x=>x&&!STOP.has(x));
const COLOURS=['black beauty','charcoal grey','metallic grey','mountain grey','stone grey','eco grey','white marble','caramel brown','bottle green','gold rush','ice silver','rustic gold','rose gold','firestorm orange','black','white','grey','gray','brown','gold','silver','red','blue','green','orange'];
// Entice cover plate cat code: CB911<mod>F<colour letter><suffix>
// suffix 11 = without grid plain cover (Black Beauty=FB11, Charcoal Grey=FG11,
// Metallic Grey=FM11...), 02 = Glass with grid, 07 = Marble with grid,
// 12 = Wood without grid, 00 = White cover+grid set. Seed name ma colour
// lakhelu nathi ane category khoti che, etle cat code j sacho colour aape che.
const F_COLOUR={B:'black beauty',G:'charcoal grey',M:'metallic grey',E:'eco grey',D:'bottle green',U:'gold rush',I:'ice silver',R:'rustic gold',S:'firestorm orange',L:'rose gold',W:'white',C:'glacier white',A:'dark chocolate wood',F:'cinnamon wood'};
// Seed/DB naam ma coloured Entice cover (F..11) par pan khotu "WHITE" lakhelu che,
// cat no sacho che. Naam batavta pehla cat no mathi sacho colour muko, khoto kadho.
// F..11 = only cover (without grid), etle "WITH GRID FRAMES" pan khotu che.
// --- Simple sacho naam: category khotu naam kadho ---
// "Fan REGULATORS & DIMMERS" category che, product nathi: Regulator line ma
// "Fan Regulator", Blank plate ma "Blank Plate" j batave. Badha product mate
// category prefix kadhi, sachi vastu + module/colour/range batavo.
const RANGE_NAME={1:'Entice',2:'Englaze',3:'Engem',5:'Encurve'};
function catColour(cat){
 const m=cat.match(/^CB9(\d)\d{3}([A-Z])([A-Z])(\d{2})$/);if(!m)return null;
 const[,range,type,letter,suffix]=m;
 if(type==='G'||type==='W')return null; // grid/box no colour nathi
 if(type==='F'){
  if(['02','04','07','12'].includes(suffix))return null; // glass/wood/marble finish
  if(range==='1')return F_COLOUR[letter]||null;
  return{W:'white',M:'metallic grey',B:'black',S:'stone grey',G:'grey'}[letter]||null;
 }
 if(letter==='W')return'white';
 if(letter==='B')return'black';
 if(letter==='G')return range==='1'?'charcoal grey':'grey';
 if(letter==='M')return range==='2'?'metallic grey':null;
 if(letter==='S')return range==='3'?'stone grey':null;
 return null;
}
const titleCase=s=>s.replace(/\b\w/g,c=>c.toUpperCase());
// Naam fakt category j hoy ("HOSPITALITY RANGE", "Data Sockets") to cat code
// mathi sachi vastu banavo.
function synthName(cat){
 const m=cat.match(/^CB9(\d)(\d)(\d{2})([A-Z])[A-Z](\d{2})$/);if(!m)return null;
 const range=m[1],sub=m[2],mod=+m[3],type=m[4],v=m[5];
 const base={S:'Switch '+(+v)+'A',B:'Bell Push '+(+v)+'A',M:'Motor Starter '+(+v)+'A',
  R:'Fan Regulator '+(v==='01'?'4-Step':v==='02'?'5-Step':''),
  D:'Dimmer',C:'Socket '+(+v)+'A',T:v==='11'?'RJ11 Socket':v==='45'?'RJ45 Socket':'TV Socket',
  L:'Foot Light',K:'Mini MCB '+(+v)+'A',F:'Cover Plate',G:'Grid Frame',W:'Metal Box',
  P:'Plug Top '+(+v)+'A',
  A:v==='00'?(mod===1?'Blank Plate':'Accessory'):v==='02'?'USB Charger 2A':
    v==='06'?'Spike Guard':v==='18'?'USB Charger 18W':v==='30'?'USB Charger 30W':'Accessory',
  H:v==='00'?'Spare Key':v==='10'?'DND-MMR Unit':'Key Tag '+(+v)+'A'}[type];
 if(!base)return null;
 let extra='';
 if(type==='S'){ // subcode: 1=1-way 2=2-way 3=1-way+indicator 4=DP+indicator 6/7/8=soft
  if(['6','7','8'].includes(sub)&&range!=='3'&&range!=='5')extra+=' Soft';
  extra+=' '+(sub==='2'||sub==='7'?'2-way':sub==='4'?'DP':'1-way');
  if(['3','4','8'].includes(sub))extra+=' with Indicator';
 }
 if(type==='B'&&['3','4','8'].includes(sub))extra+=' with Indicator';
 if(type==='C'&&sub==='3')extra+=' Combi';
 if(type==='C'&&((range==='1'&&sub==='7')||(range==='2'&&sub==='6')))extra+=' Heavy Duty';
 return (base.trim()+extra).trim()+(mod?' '+mod+'M':'');
}
function cleanDisplayName(cat,name){
 let n=' '+name.replace(/\s+/g,' ').trim()+' ';
 // Cover plate category -> simple Cover Plate Only / Cover Plate + Grid
 n=n.replace(/^ (?:entice )?(Glass|Wood) Plates? (?:with|without) grid frames? /i,(m,k)=>' '+titleCase(k)+' Cover Plate '+(/without/i.test(m)?'Only ':'+ Grid '));
 n=n.replace(/^ Plastic Cover Plates with (?:Plastic|Bi-Material) grid frames /i,' Cover Plate + Grid ');
 n=n.replace(/^ COVER PLATEs? (WITH|WITHOUT) GRID FRAMES?\s*-?\s*/i,(m,w)=>' Cover Plate '+(w.toUpperCase()==='WITHOUT'?'Only ':'+ Grid '));
 n=n.replace(/^ Grid Frames \([^)]*\) /i,' Grid Frame ');
 n=n.replace(/^ Plastic Grid frames /i,' Grid Frame ');
 n=n.replace(/^ Customised GI metal Boxes suitable for (?:CRCA Galvanised Sheet )?/i,' ');
 n=n.replace(/^ Hospitality range Surface Mounting Box/i,' Surface Mounting Box');
 // Category prefix kadho (product naam pachhi aave che)
 const CAT_PREFIX=[
  /^ Fan REGULATORS & DIMMERS /i,/^ SWITCHES & BELL PUSH (?:WITH )?/i,
  /^ SWITCHES - \d+ MODULE \(Mega Switches\) (?:WITH )?/i,
  /^ SWITCHES (?:WITH )?/i,
  /^ POWER SOCKETS (?:WITH )?/i,/^ DATA SOCKETS /i,/^ HOSPITALITY RANGE /i,
  /^ STANDALONE range /i,/^ MODULAR IR TOUCH SWITCHES - Suitable for entice plates /i,
  /^ Introducing /i,/^ DY MCCB /i];
 n=n.replace(/^ SOFT FEEL SWITCHES - \d+ MODULE (?:WITH )?/i,' Soft '); // Soft naam ma rahe, normal thi alag odakhaay
 for(const r of CAT_PREFIX)n=n.replace(r,' ');
 // DB category simple karo
 n=n.replace(/^ SPN DISTRIBUTION BOARDS /i,' SPN Distribution Board ');
 n=n.replace(/^ Single Phase Neutral \(SPN\) DBs /i,' SPN Distribution Board ');
 n=n.replace(/^ VTPN DBs WITH MCCB INCOMER /i,' VTPN Distribution Board MCCB Incomer ');
 n=n.replace(/^ Flexi\/ROW DBs /i,' Flexi/ROW Distribution Board ');
 n=n.replace(/^ ENCLOSURES /i,' Enclosure ');
 // Sachu simple naam
 n=n.replace(/\bBlank off unit\b/gi,'Blank Plate').replace(/\bBlanking plates\b/gi,'Blank Plate');
 n=n.replace(/\bFan regulator\b/g,'Fan Regulator');
 n=n.replace(/\b5 step fan regulator conforms to IS 11037: 2019 /i,'');
 n=n.replace(/\bUSB charger conforms to IS 13252\(Part1\) /i,'');
 n=n.replace(/\bSnow White Mountain Grey\b/gi,' ');
 n=n.replace(/\bCover Plate\+Grid Frame\b/gi,'').replace(/\bwith Grid Frames\b/gi,'').replace(/\bBi-Material Grid Frame\b/gi,'').replace(/\bWHITE\b/g,'White');
 n=n.replace(/\b(\d+) Module Cover Plate\b/gi,'$1 Module');
 n=n.replace(/\b(\d+) Module Grid Frame\b/gi,'$1 Module');
 // Dimension + pack qty kadho (97 X 90 X 14 10, 1M 20, Cover Plate 1/10)
 n=n.replace(/\b\d+(?:\.\d+)? X \d+(?:\.\d+)? X \d+(?:\.\d+)?\b/gi,' ');
 n=n.replace(/\s+\d+\/\d+\s*$/,' ');
 n=n.replace(/(\d+M|\d+ Module|ISI|White|Grey|Gray|Black|Unit|Tag|Bell|Light|Top|Pin|Way|way|Horizontal|Square)\s+\d+\s*$/,'$1 ');
 n=n.trim().replace(/\s{2,}/g,' ').replace(/\s+-\s*$/,'').replace(/^- /,'');
 // Naam khali ke fakt number bache to cat code mathi banavo
 if(!n||/^\d+$/.test(n))n=synthName(cat)||(/R\d{2}$/.test(cat)?'Fan Regulator':'Product');
 // Range + module + colour khuta hoy to umero, jethi sacho product odakhaay
 const cb=cat.match(/^CB9(\d)\d(\d{2})[A-Z][A-Z]\d{2}$/);
 if(cb){
  const range=RANGE_NAME[cb[1]],mod=+cb[2];
  if(mod&&!new RegExp('\\b'+mod+'\\s*(M|Module)\\b','i').test(n)&&!/Surface Mounting|Metal Box/.test(n))n+=' '+mod+'M';
  const colour=catColour(cat);
  if(colour&&!new RegExp('\\b'+colour+'\\b','i').test(n)&&!COLOURS.some(c=>new RegExp('\\b'+c+'\\b','i').test(n)))n+=' - '+titleCase(colour);
  if(range&&!new RegExp('\\b'+range+'\\b','i').test(n))n=range+' '+n;
 }
 return n.replace(/\s{2,}/g,' ').trim();
}
function displayProductName(product,nameArg){
 const cat=String((product&&product.cat_no)||product||'').toUpperCase();
 let name=String(nameArg!==undefined?nameArg:(product&&product.name)||'');
 const f=cat.match(/^CB91[12]\d{2}F([A-Z])11$/);
 if(f){
  const colour=F_COLOUR[f[1]];
  if(colour&&colour!=='white'){
   const title=titleCase(colour);
   name=name.replace(/^COVER PLATEs WITH GRID FRAMES/i,'COVER PLATES WITHOUT GRID FRAMES');
   if(/\bWHITE\b/i.test(name)&&!new RegExp('\\b'+colour+'\\b','i').test(name))name=name.replace(/\bWHITE\b/gi,title);
   else if(/\bVIBRANT SHADES\b/i.test(name))name=name.replace(/\bVIBRANT SHADES\b/gi,title);
   else if(!new RegExp('\\b'+colour+'\\b','i').test(name))name=name+' - '+title;
   for(const c of COLOURS)if(c!==colour&&!colour.includes(c))name=name.replace(new RegExp('\\b'+c+'\\b','gi'),' ');
   name=name.replace(new RegExp('\\b('+title+')(\\s+\\1)+\\b','gi'),'$1');
   name=name.replace(/\s+-\s+(?=\d)/,' - ').replace(/\s{2,}/g,' ').replace(/\s+-\s*$/,'').trim();
  }
 }
 return cleanDisplayName(cat,name);
}
function displayProduct(p){return p?{...p,name:displayProductName(p)}:p}
const RANGE_PREFIX={entice:['CB911','CB912','CB913','CB914','CB915','CB916','CB917','CB918'],englaze:['CB921','CB922','CB923','CB924','CB925','CB926','CB927','CB928'],engem:['CB931','CB932','CB933','CB934','CB935','CB936'],encurve:['CB951','CB952','CB953','CB954','CB955']};
// --- Product type strict: line ma je type lakhyo hoy ej product aave ---
// Regulator line ma Switch/Bell/Motor khotu CONFIRM ma pan nai, badha type mate.
const TYPE_RULES=[
 ['mini mcb',/\bmini mcb\b/],['regulator',/\bregulator\b|\b\d+\s*step fan\b/],['dimmer',/\bdimmer\b/],
 ['bell push',/\bbell push\b/],['ding dong',/ding dong/],['motor starter',/motor starter/],
 ['blanking plate',/blanking plate|blank plate|blank off|\bdummy\b/],['usb charger',/\busb\b.*charg|charg.*\busb\b/],
 ['foot light',/foot light/],['tv socket',/\btv socket\b/],['rj45',/rj\s*45|cat\s*6/],['rj11',/rj\s*11/],
 ['cable outlet',/cable outlet/],['buzzer',/\bbuzzer\b/],['phase indicator',/phase indicator/],
 ['key tag',/key tag/],['dnd',/\bdnd\b|\bmmr\b/],['plug top',/plug top/],['spike guard',/spike guard/],
 ['lamp holder',/lamp holder|ceiling rose/],['metal box',/metal box|gi box/],
 ['cover plate',/only cover|cover plate/],['grid frame',/only grid|grid frame/],
 ['mccb',/\bmccb\b/],['acb',/\bacb\b|air circuit/],['rcbo',/\brcbo\b/],['rccb',/\brccb\b|\belcb\b/],
 ['mcb',/\bmcb\b/],['isolator',/\bisolator\b/],['changeover',/changeover|\bats\b/],
 ['distribution board',/distribution board|\bspn\b|\btpn\b|\bdb\b/],['enclosure',/\benclosure/],
 ['capacitor',/\bcapacitor\b/],['contactor',/\bcontactor\b/],['relay',/\brelay\b/],
 ['starter',/\bstarter\b/],['socket',/\bsocket\b|\bcombi\b/],['switch',/\bswitch\b/],
 ['bell',/\bbell\b/],
];
function lineType(ln){for(const[t,r]of TYPE_RULES)if(r.test(ln))return t;return null}
// CB9 cat code: CB9<range><sub><module 2 digit><type letter><colour letter><variant>
// Type letter j sacho type aape che (naam/category adhooru ke khotu hoy to pan):
// S=Switch B=Bell Push M=Motor Starter R=Regulator D=Dimmer C=Socket T=Data(RJ/TV)
// A=Accessory L=Foot Light K=Mini MCB H=Hospitality F=Cover G=Grid W=Metal Box P=Plug Top
const CB_TYPE={S:'switch',B:'bell push',M:'motor starter',R:'regulator',D:'dimmer',C:'socket',
 T:'data socket',L:'foot light',K:'mini mcb',H:'hospitality',F:'cover plate',G:'grid frame',
 W:'metal box',P:'plug top'};
function prodType(p,cat,ln){
 const cb=cat.match(/^CB9\d{4}([A-Z])([A-Z])(\d{2,})/);
 if(cb){
  let t=CB_TYPE[cb[1]]||null;
  if(cb[1]==='A'){ // accessory subtype variant/name mathi
   if(/ding dong/.test(ln))t='ding dong';
   else if(/blank off|blanking/.test(ln)||cb[3]==='00'&&/blank/.test(ln))t='blanking plate';
   else if(/usb|charger/.test(ln)||['02','18','30'].includes(cb[3]))t='usb charger';
   else if(/cable outlet/.test(ln))t='cable outlet';
   else if(/buzzer/.test(ln))t='buzzer';
   else if(/phase indicator/.test(ln))t='phase indicator';
   else if(/spike guard/.test(ln))t='spike guard';
   else t='accessory';
  }
  if(cb[1]==='T')t=cb[3]==='45'?'rj45':cb[3]==='11'?'rj11':'tv socket';
  if(cb[1]==='H')t=/dnd|mmr/.test(ln)?'dnd':'key tag';
  if(cb[1]==='L'&&/lamp holder|ceiling rose/.test(ln))t='lamp holder';
  if(cat.startsWith('CB916')&&cb[1]==='F')t='regulator'; // touch IR fan regulator
  return t;
 }
 // Non-CB: category shabdo ("switches & bell push with" jeva) kadhi ne type shodho
 const clean=ln.replace(/switches & bell push with|fan regulators & dimmers|power sockets with|data sockets|hospitality range|standalone range/g,' ');
 return lineType(clean);
}
// Colour letter range pramane: Entice G=Charcoal, Englaze M=Metallic, Engem S=Stone,
// Encurve G=Grey. "grey" lakhyu hoy to grey-family, "white" to W, "black" to B j.
const GREY_LETTER={CB91:['G'],CB92:['M'],CB93:['S'],CB95:['G']};
function colourOk(colour,cat,info,pn){
 const cb=cat.match(/^(CB9\d)\d{3}[A-Z]([A-Z])\d+$/);
 if(!cb||info.isGridOnly)return true; // grid no colour nathi
 const letter=cb[2],grey=GREY_LETTER[cb[1]]||[];
 if(colour==='grey'||colour==='gray')return grey.includes(letter)||/grey|gray/.test(pn);
 if(colour==='charcoal grey')return letter==='G'&&cb[1]==='CB91'||pn.includes('charcoal grey');
 if(colour==='metallic grey')return letter==='M'&&cb[1]==='CB92'||pn.includes('metallic grey');
 if(colour==='stone grey')return letter==='S'&&cb[1]==='CB93'||pn.includes('stone grey');
 if(colour==='white')return letter==='W'||letter==='C';
 if(colour==='black'||colour==='black beauty')return letter==='B';
 return true; // bija cover colour F_COLOUR thi check thay che
}
function prodInfo(p){
 const cat=String(p.cat_no||'').toUpperCase(),name=String(p.name||''),ln=name.toLowerCase();
 const f=cat.match(/^CB9\d{2}(\d{2})F([A-Z])(\d{2})$/);
 const g=cat.match(/^CB9\d{2}(\d{2})GB00$/);
 const modName=(ln.match(/(\d+)\s*module/)||[])[1];
 let module=modName?+modName:null;
 const cbMod=cat.match(/^CB9\d{2}(\d{2})[A-Z][A-Z]\d{2}$/);
 if(cbMod&&+cbMod[1]>0)module=+cbMod[1]; // cat code mathi module (naam ma na hoy to pan)
 if(f)module=+f[1];
 if(g)module=+g[1]; // 02 = 1/2 module grid (1M ane 2M banne mate)
 const fancy=/glass plates|wood plates|wooden|marble finish|marble plates/.test(ln)||(f&&['02','07','12'].includes(f[3]));
 const fancyKind=f&&f[3]==='02'?'glass':f&&f[3]==='07'?'marble':f&&f[3]==='12'?'wood':/glass/.test(ln)?'glass':/marble/.test(ln)?'marble':fancy?'wood':null;
 return{cat,ln,f,g,module,fancy,fancyKind,type:prodType(p,cat,ln),
  colour:f&&f[3]==='11'?F_COLOUR[f[2]]||null:null,
  withoutGrid:!!(f&&['11','12'].includes(f[3]))||ln.includes('without grid'),
  withGrid:!!(f&&['00','02','07'].includes(f[3]))||(!f&&(ln.includes('with grid')||ln.includes('cover plate+grid')||ln.includes('cover plate + grid'))),
  isCover:!!f||(ln.includes('cover plate')&&!ln.startsWith('grid frames')&&!ln.includes('metal box')&&!ln.includes('grid frame')),
  isGridOnly:!!g||((ln.startsWith('grid frames')||ln.includes('grid frame'))&&!ln.includes('metal box')&&!ln.includes('cover plate'))};
}
// Special variant fakt lakhyu hoy to j: normal switch lakhyu hoy to Soft/Touch/
// Indicator khotu nai, 6A socket ma Heavy Duty/Combi/Soon khota option nai.
// Naam adhooru hoy to cat subcode variant aape che (S/B sub3/4/8=indicator,
// S/B sub6/7/8=soft, C sub3=combi, C sub4/8=soon, C sub7 Entice/ sub6 Englaze=heavy).
const VARIANTS=[['soft',/\bsoft\b/],['touch',/\btouch\b|\bir switch\b/],
 ['heavy duty',/heavy duty/],['combi',/\bcombi\b/],
 ['soon',/\bsoon\b/]]; // indicator alag: DP switch jevu fakt indicator ma j male to e sacho che
function prodVariants(p,info){
 const v=new Set(),ln=info.ln;
 for(const[k,r]of VARIANTS)if(r.test(ln))v.add(k);
 const m=info.cat.match(/^(CB9\d)(\d)\d{2}([A-Z])/);
 if(m){const[,range,sub,type]=m;
  if((type==='S'||type==='B')&&['3','4','8'].includes(sub))v.add('indicator');
  if((type==='S'||type==='B')&&['6','7','8'].includes(sub)&&range!=='CB93'&&range!=='CB95')v.add('soft');
  if(type==='C'&&sub==='3')v.add('combi');
  if(type==='C'&&['4','8'].includes(sub))v.add('soon');
  if(type==='C'&&((range==='CB91'&&sub==='7')||(range==='CB92'&&sub==='6')))v.add('heavy duty');
 }
 if(/touch/.test(ln)){v.add('touch');if(!/\bsoft\b/.test(ln))v.delete('soft');}
 return v;
}
function matchLine(text,products,relaxVariants=false){
 const lt=toks(text),ln=norm(text);
 // exact cat no in line
 const cat=String(text).toUpperCase().replace(/[^A-Z0-9]/g,'');
 const exact=products.find(p=>cat.includes(String(p.cat_no).toUpperCase().replace(/[^A-Z0-9]/g,''))&&String(p.cat_no).length>=6);
 if(exact)return{status:'ready',product:displayProduct(exact),candidates:[displayProduct(exact)],score:100};
 const colour=COLOURS.find(c=>ln.includes(c));
 const size=(ln.match(/(\d+)\s*module/)||[])[1]?+(ln.match(/(\d+)\s*module/))[1]:null;
 const rating=(ln.match(/(\d+)\s*a\b/)||[])[1];
 let ltype=lineType(ln);
 // Grid Frame (cover/plate vagar) = fakt grid j; Vivid Shade plate = fakt cover j.
 // Photo vanchva ma "Grid Frame" tunku thai ne fakt "Grid"/"Frame" aave to pan
 // grid j che, Cover Plate khotu nai. "plate" ekli hoy to cover plate j.
 const plateGridText=/plate grid|plate with grid|cover plate grid/.test(ln);
 if(plateGridText&&!ln.includes('only cover')&&!ln.includes('only grid'))ltype='cover plate';
 else if(/\b(grid|frame)\b/.test(ln)&&!/cover|plate/.test(ln))ltype='grid frame';
 else if(/\bvivid shade\b/.test(ln))ltype='cover plate';
 else if(!ltype&&/\bplate\b/.test(ln))ltype='cover plate';
 const onlyCover=ln.includes('only cover')||ln.includes('without grid');
 const onlyGrid=ln.includes('only grid')||ltype==='grid frame';
 const plateGrid=!onlyCover&&!onlyGrid&&plateGridText;
 const range=['entice','englaze','engem','encurve'].find(r=>ln.includes(r));
 const lineVariants=new Set(VARIANTS.filter(([,r])=>r.test(ln)).map(([k])=>k));
 if(ltype==='socket'&&rating==='16')lineVariants.add('combi'); // 16A socket = combi j male che
 const scored=products.map(p=>{
  const info=prodInfo(p);
  // MRP 0 = haji launch/price nathi (Soft Switch/Soon socket): READY/CONFIRM ma nai
  if(p.mrp!==undefined&&p.mrp!==null&&+p.mrp<=0)return null;
  // Variant strict banne baju: lakhyu na hoy to special nai, lakhyu hoy to ej
  const pv=prodVariants(p,info);
  if(!relaxVariants){
   for(const v of pv)if(v!=='indicator'&&!lineVariants.has(v))return null;
   for(const v of lineVariants)if(!pv.has(v))return null;
  }
  // Way cat subcode thi: 1-way line ma 2-way khotu nai (naam adhooru hoy to pan)
  const subM=info.cat.match(/^CB9\d(\d)\d{2}S/);
  if(subM&&ln.includes('one way')&&['2','7'].includes(subM[1]))return null;
  if(subM&&ln.includes('two way')&&['1','3','4','6','8'].includes(subM[1]))return null;
  // Indicator lakhyu hoy to indicator valu j; na lakhyu hoy to normal pehlu
  // (score ma), pan fakt indicator valu j male to e j sacho (DP switch).
  if(/\bindicator\b/.test(ln)&&info.type!=='phase indicator'&&!pv.has('indicator'))return null;
  const pn=norm((p.range_name||'')+' '+displayProductName(p)+' '+p.name),pt=new Set(toks((p.range_name||'')+' '+displayProductName(p)+' '+p.name));
  // --- Hard filter: khotu CONFIRM ma pan nai ---
  // Product type strict: Regulator ma Switch/Bell/Motor nai, badha type mate ej.
  // "bell" lakhyu hoy to bell push + ding dong banne chale; "starter" ma motor starter pan.
  if(ltype){
   const ok=ltype==='mini mcb'||ltype==='mcb'?['mcb','mini mcb'].includes(info.type)
    :ltype==='bell'?['bell push','ding dong'].includes(info.type)
    :ltype==='starter'?['starter','motor starter'].includes(info.type)
    :ltype==='data socket'?['rj11','rj45','tv socket'].includes(info.type)
    :info.type===ltype;
   if(!ok)return null;
  }
  // Metal Box fakt box lakhyu hoy to j; plate/grid/vivid line ma khotu nai
  if(info.type==='metal box'&&ltype!=='metal box')return null;
  if(info.type==='grid frame'&&ltype!=='grid frame'&&!plateGrid)return null;
  if(info.type==='cover plate'&&ltype==='grid frame')return null;
  // Colour letter strict (grey/white/black): khoto colour CONFIRM ma pan nai
  if(colour&&!colourOk(colour,info.cat,info,pn))return null;
  if(ln.includes('tripper')&&info.type==='mini mcb')return null; // Tripper MCB = DB MCB, plate mini nai
  // Glass/Wood/Marble fakt lakhyu hoy to j
  if(info.fancy&&!(info.fancyKind&&ln.includes(info.fancyKind)))return null;
  for(const fk of ['glass','wood','marble'])if(ln.includes(fk)&&info.fancyKind!==fk)return null;
  // Range lakhi hoy to biji range nai (Entice line ma Englaze plate nai)
  if(range&&!RANGE_PREFIX[range].some(x=>info.cat.startsWith(x)))return null;
  // Only cover = cover plate without grid; grid set / only grid nai
  if(onlyCover&&(!info.isCover||info.withGrid||info.isGridOnly))return null;
  // Only grid = grid frame j; cover plate nai
  if(onlyGrid&&!info.isGridOnly)return null;
  if(!onlyGrid&&ln.includes('cover plate')&&!info.isCover)return null;
  if(size&&(info.isCover||info.isGridOnly)&&!info.module)return null;
  // Plate+grid = set j; only cover / only grid nai
  if(plateGrid&&(!info.isCover||!info.withGrid||info.isGridOnly))return null;
  // Module size lakhyu hoy to khotu size nai (1/2 grid = 1M/2M banne)
  if(size&&info.module&&info.module!==size&&!(info.g&&info.module===2&&(size===1||size===2)))return null;
  // Colour: cat code no colour ke naam ma lakhelo bijo colour hoy to nai.
  // Black Beauty = fakt FB11 (ke naam ma black beauty); Glass FB02 upar j nikli gayu.
  if(colour&&!onlyGrid){
   if(info.colour&&info.colour!==colour)return null;
   const nameColour=info.colour?null:COLOURS.find(c=>c!==colour&&pn.includes(c)&&!(colour==='black beauty'&&c==='black'));
   if(nameColour&&!pn.includes(colour))return null;
   if(colour==='black beauty'&&info.isCover&&!(info.colour==='black beauty'||pn.includes('black beauty')))return null;
   if(colour==='charcoal grey'&&info.isCover&&info.f&&info.colour!=='charcoal grey')return null;
   if(colour==='metallic grey'&&info.isCover&&info.f&&info.colour!=='metallic grey')return null;
  }
  // Rating/pole/way/step lakhyu hoy to khotu spec CONFIRM ma pan nai
  if(rating&&/\d+\s*a\b/.test(pn)&&!new RegExp('(^| )'+rating+' ?a( |$)').test(pn))return null;
  // CB switch/bell/motor/mini-mcb cat suffix = rating (06/10/16/25/32), naam adhooru hoy to pan
  const cbRate=info.cat.match(/^CB9\d{4}[SBMK][A-Z](\d{2})$/);
  if(rating&&cbRate&&+cbRate[1]!==+rating)return null;
  // mA lakhyu hoy to ej mA: 30mA line ma 100mA/300mA khotu CONFIRM ma pan nai
  const ma=(ln.match(/(\d+(?:\.\d+)?)ma\b/)||[])[1];
  const pMa=(pn.match(/(\d+(?:\.\d+)?)ma\b/)||[])[1];
  if(ma&&pMa!==ma)return null;
  // Pole cat no mathi pan (BC2=DP, BC4=FP): naam ma pole na hoy to pan khoto nai
  const catPole=['single pole','double pole','three pole','four pole'][+((info.cat.match(/^(?:BA|BC|BE)([1-4])/)||[])[1])-1];
  for(const pole of ['single pole','double pole','three pole','four pole']){
   if(ln.includes(pole)&&catPole&&catPole!==pole)return null;
   if(ln.includes(pole)&&/(single|double|three|four) pole/.test(pn)&&!pn.includes(pole))return null;
  }
  if(ln.includes('one way')&&pn.includes('two way')&&!pn.includes('one way'))return null;
  if(ln.includes('two way')&&pn.includes('one way')&&!pn.includes('two way'))return null;
  const step=(ln.match(/(\d+)\s*step/)||[])[1];
  if(step&&/\d+\s*step/.test(pn)&&!new RegExp(step+'\\s*step').test(pn))return null;
  let s=0;for(const t of lt)if(pt.has(t))s+=10;
  if(ltype&&info.type===ltype)s+=30; // type sacho = moto score (naam adhooru hoy to pan)
  if(colour&&(pn.includes(colour)||info.colour===colour||colourOk(colour,info.cat,info,pn)&&/^CB9/.test(info.cat)))s+=25;
  else if(colour&&!onlyGrid)s-=30;
  if(size&&info.module===size)s+=25;
  if(onlyCover&&info.withoutGrid)s+=25;
  if(onlyGrid&&info.isGridOnly)s+=25;
  if(plateGrid&&info.withGrid)s+=25;
  if(rating&&new RegExp('(^| )'+rating+' ?a( |$)').test(pn))s+=20; else if(rating&&/\d+\s*a\b/.test(pn))s-=25;
  if(ma&&pMa===ma)s+=25; // sacho mA = moto score, Four Pole 30mA pehlu
  for(const pole of ['single pole','double pole','three pole','four pole'])
   if(ln.includes(pole)&&!pn.includes(pole))s-=40;
  for(const k of ['entice','englaze','engem','tripper'])
   if(ln.includes(k)&&pn.includes(k))s+=15; else if(ln.includes(k)&&['entice','englaze','engem','tripper'].includes(k)&&!range)s-=20;
  if(range&&RANGE_PREFIX[range].some(x=>info.cat.startsWith(x)))s+=15;
  if(pv.has('indicator')&&!/\bindicator\b/.test(ln))s-=25; // normal switch pehlo, indicator pachhi
  return{p,s};
 }).filter(x=>x&&x.s>0).sort((a,b)=>b.s-a.s);
 // Duplicate/confusing option kadho: ek j naam be var CONFIRM ma na batave,
 // uncho score (normal/sacho) valu ek j rakho.
 const seenName=new Set(),deduped=[];
 for(const x of scored){const k=norm(displayProductName(x.p));if(seenName.has(k))continue;seenName.add(k);deduped.push(x);}
 scored.length=0;scored.push(...deduped);
 const top=scored.slice(0,5).map(x=>displayProduct(x.p));
 if(!top.length){
  // Variant valu j ek matra option hoy (Englaze 1M switch = Soft Feel j) to
  // khali na batavo, e j CONFIRM ma aave; normal male to upar j filter thai gayu.
  if(!relaxVariants&&!lineVariants.size){const r=matchLine(text,products,true);
   return{status:'confirm',product:null,candidates:r.candidates,score:r.score};}
  return{status:'confirm',product:null,candidates:[],score:0};
 }
 const [a,b]=scored;
 // READY fakt jyare clear winner: uncho score ane bijaa karta ghano aagad,
 // athva ek j sacho product bache (badha khota filter thai gaya hoy)
 const ready=a.s>=55&&(!b||a.s-b.s>=20||scored.length===1);
 return{status:ready?'ready':'confirm',product:ready?displayProduct(a.p):null,candidates:top,score:a.s};
}
function matchLines(lines,products){
 return lines.map(l=>{const m=matchLine(l.text,products);
  return{text:l.text,qty:+l.qty||1,status:m.status,product:m.product,candidates:m.candidates};});
}

// --- Manual search: spelling mistake hoy to pan sacho product batavo ---
// Staff price list nu exact naam lakhva majboor nathi: "swich", "soket",
// "entise charcol", "blak buty", "regulater", "dumy" — badha ma sacho
// product pehlo aave. Pan rating/module jeva number exact j rese,
// etle 10A lakhya ma 16A khotu upar nai aave.
const SEARCH_FILLER=new Set('modular new item product wala vala joie aapo please'.split(' '));
const SEARCH_ALIAS={dummy:'blank plate',dumy:'blank plate',plug:'socket',
 bellpush:'bell push',coverplate:'cover plate',gridframe:'grid frame',
 blackbeauty:'black beauty',fanregulator:'fan regulator',metalbox:'metal box',
 plugtop:'plug top',footlight:'foot light',keytag:'key tag',onlycover:'only cover',
 onlygrid:'only grid',plategrid:'plate grid'};
function editDist(a,b){
 const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 99;
 let prev=Array.from({length:n+1},(_,j)=>j),prev2=null;
 for(let i=1;i<=m;i++){const cur=[i];
  for(let j=1;j<=n;j++){let v=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,prev2[j-2]+1); // akshar ulta-sulta
   cur[j]=v;}
  prev2=prev;prev=cur;}
 return prev[n];
}
function soundKey(s){return s.replace(/ph/g,'f').replace(/ck/g,'k').replace(/qu/g,'k')
 .replace(/x/g,'ks').replace(/z/g,'s').replace(/v/g,'w')
 .replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/(.)\1+/g,'$1');}
const isSubseq=(q,t)=>{let i=0;for(const c of t)if(c===q[i])i++;return i===q.length};
function searchTokenScore(q,t){
 if(q===t)return 100;
 if(/\d/.test(q)||/\d/.test(t)){ // number/rating/module exact j, khotu spec nai
  if(/^\d+$/.test(q)&&t===q+'a')return 92; // "10" lakhya ma 10A
  return 0;}
 if(q.length>=3&&t.startsWith(q))return 90-Math.min(8,t.length-q.length); // adhooru lakhyu
 if(t.length>=3&&q.startsWith(t))return 84-Math.min(8,q.length-t.length);
 if(q[0]!==t[0]&&soundKey(q)[0]!==soundKey(t)[0])return 0;
 const d=editDist(q,t),allow=q.length<=4?1:2;
 if(d<=allow)return 80-d*9; // 1 bhul = 71, 2 bhul = 62
 if(q.length>=4&&isSubseq(q,t))return 66; // "buty" -> beauty
 const sq=soundKey(q),st=soundKey(t);
 if(sq===st)return 70;
 if(editDist(sq,st)<=1)return 62;
 return 0;
}
function searchQueryScore(q,ptoks){
 let best=0;
 for(const t of ptoks)best=Math.max(best,searchTokenScore(q,t));
 // Alias: "dumy" -> blank plate, "plug" -> socket (exact product pehlu rese)
 for(const[k,v]of Object.entries(SEARCH_ALIAS)){
  if(q!==k&&searchTokenScore(q,k)<62)continue;
  const parts=v.split(' ');
  const s=Math.min(...parts.map(w=>Math.max(...ptoks.map(t=>searchTokenScore(w,t)),0)));
  if(s)best=Math.max(best,q==='plug'?Math.min(s,60):s-4);
 }
 // Be shabdo bhega lakhi didha hoy: "coverplate", "blackbeauty"
 if(q.length>=7&&!/\d/.test(q))
  for(let i=3;i<=q.length-3;i++){
   const a=Math.max(...ptoks.map(t=>searchTokenScore(q.slice(0,i),t)),0);
   const b=Math.max(...ptoks.map(t=>searchTokenScore(q.slice(i),t)),0);
   if(a&&b)best=Math.max(best,Math.min(a,b)-3);
  }
 return best;
}
function searchProducts(products,query,limit=80){
 const raw=String(query||'').trim();
 const qtoks=[...new Set(toks(raw).filter(t=>!SEARCH_FILLER.has(t)))];
 if(!qtoks.length)return products.slice(0,limit).map(displayProduct);
 const qNorm=norm(raw),qCat=raw.toUpperCase().replace(/[^A-Z0-9]/g,'');
 // Pole lakhyu hoy (SP/DP/TP/FP ke single/double/three/four pole) to ej pole
 // aave: FP ma Double Pole khotu pehlu ke niche, kyay nai aave.
 const POLES=['single pole','double pole','three pole','four pole'];
 const qPole=POLES.find(p=>qNorm.includes(p))||
  POLES[+((raw.toLowerCase().match(/\b([1-4])\s?p\b/)||[])[1])-1]||null;
 // mA lakhyu hoy to ej mA aave: 30ma ma 100ma/300ma khotu kyay nai.
 // RCCB/RCBO/MCCB/ACB lakhyu hoy to ej type, bijo type fuzzy thi nai aave.
 const qMa=(qNorm.match(/(\d+(?:\.\d+)?)ma\b/)||[])[1]||null;
 const qType=['rccb','rcbo','mccb','acb'].find(t=>qtoks.includes(t))||null;
 const scored=[];
 for(const p of products){
  const disp=displayProduct(p);
  const hay=(p.range_name||'')+' '+disp.name; // original category naam nai: khota match aave
  const ptoks=[...new Set(toks(hay))];
  // Short form pan chale: CG / BB / dummy product naam ma na hoy to pan
  const hn=norm(hay);
  if(hn.includes('charcoal grey'))ptoks.push('cg');
  if(hn.includes('black beauty'))ptoks.push('bb');
  if(hn.includes('blank plate'))ptoks.push('dummy');
  if(hn.includes('metallic grey'))ptoks.push('mgrey');
  if(hn.includes('cover plate only')||hn.includes('grid frame'))ptoks.push('only');
  if(/^(BA|BC)/.test(String(p.cat_no||'').toUpperCase())&&/\b(mcb|rccb|rcbo|isolator)\b/.test(hn))ptoks.push('tripper');
  const cat=String(p.cat_no||'').toUpperCase();
  if(qPole){
   const pPole=POLES.find(x=>hn.includes(x))||
    POLES[+((cat.match(/^(?:BA|BC|BE)([1-4])/)||[])[1])-1]||null;
   if(pPole!==qPole)continue; // khoto pole search ma batave j nai
  }
  if(qMa&&(hn.match(/(\d+(?:\.\d+)?)ma\b/)||[])[1]!==qMa)continue; // khoto mA nai
  if(qType&&!hn.includes(qType))continue; // RCCB ma RCBO/MCB khotu nai
  let total=0,ok=true;
  for(const q of qtoks){
   let s=searchQueryScore(q,ptoks);
   // Cat no: adhooro ke O/0, I/1 ni bhul hoy to pan male
   const catQ=q.toUpperCase();
   if(catQ.length>=3&&(cat.includes(catQ)||
     cat.replace(/O/g,'0').replace(/I/g,'1').includes(catQ.replace(/O/g,'0').replace(/I/g,'1'))))
    s=Math.max(s,95);
   if(!s){ok=false;break;}
   total+=s;
  }
  if(!ok)continue;
  let score=total/qtoks.length;
  if(qNorm&&hn.includes(qNorm))score+=15; // exact lakhyu hoy e pehlu
  if(qCat.length>=5&&cat.includes(qCat))score+=25;
  // Normal product pehlu: special variant lakhyu na hoy to pachhi, MRP0 chhelle
  for(const v of ['soft','touch','indicator','heavy','combi','soon','mech','rj11','rj45','tv','glass','wood','marble','led'])
   if(ptoks.includes(v)&&!qtoks.includes(v))score-=7;
  if(ptoks.includes('key')&&!qtoks.includes('key'))score-=7;
  if(hn.includes('two way')&&!qNorm.includes('two way'))score-=5;
  if(p.mrp!==undefined&&p.mrp!==null&&+p.mrp<=0)score-=25;
  score-=Math.min(5,ptoks.length*0.25);
  scored.push({p:disp,score});
 }
 return scored.sort((a,b)=>b.score-a.score
  ||((+b.p.mrp>0)-(+a.p.mrp>0))||a.p.name.localeCompare(b.p.name))
  .slice(0,limit).map(x=>x.p);
}

// Gemini photo reading (server-side, free key secret mathi). Key app/chat/code ma nai.
const PHOTO_PAUSED_MSG='Photo reading is paused (free limit finished). Please add items manually below. It will start again automatically when the limit opens.';
function parseRetryDelayMs(data,headers){
 const details=data?.error?.details||[];
 for(const d of details){const v=d?.retryDelay;if(v){const m=String(v).match(/([\d.]+)s/);if(m)return Math.ceil(parseFloat(m[1])*1000)}}
 const ra=headers?.get?.('retry-after');
 if(ra){const n=Number(ra);if(Number.isFinite(n))return n*1000;const t=Date.parse(ra);if(t>Date.now())return t-Date.now()}
 const msg=JSON.stringify(data||{});
 if(/PerDay|per day|daily/i.test(msg))return 60*60*1000; // retryDelay na hoy to 1 kalak pachhi auto try
 return 60*1000;
}
function isQuotaError(status,data){return status===429||/RESOURCE_EXHAUSTED|quota|rate limit/i.test(JSON.stringify(data||{}))}
function parseGeminiLines(data){
 const text=(data?.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('\n').trim();
 const clean=text.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
 let obj;try{obj=JSON.parse(clean)}catch{const m=clean.match(/\{[\s\S]*\}/);if(!m)return{lines:[],note:''};try{obj=JSON.parse(m[0])}catch{return{lines:[],note:''}}}
 const lines=(Array.isArray(obj.lines)?obj.lines:[]).map(l=>({text:String(l.text||l.item||'').trim(),qty:Math.max(0,Number(l.qty)||1)})).filter(l=>l.text&&l.qty>0).slice(0,100);
 return{lines,note:String(obj.note||'').trim()};
}
const GEMINI_PROMPT=`Read this handwritten electrical order photo (Gujarati, Roman Gujarati or English short forms). Return ONLY JSON: {"lines":[{"text":"...","qty":1}],"note":""}
Rules:
- One line per ordered item, quantity separate. Quantity may be first or last.
- Carry heading range/colour into every line below it (example heading "Entice CG" then "cover plate 12M" => "Entice Charcoal Grey cover plate 12 module"). CG means Charcoal Grey. M.Grey means Metallic Grey. Black Beauty means black.
- Keep range, colour, module size, rating (6A/16A), pole (SP/DP/TP/FP), 1way/2way, plate+grid, only cover, dummy, 5-step fan exactly as written. Do not guess a different size, colour or pole.
- "Grid Frame" alone means only grid frame, never cover plate. Misspellings like "Graid fram", "Grid fram" or just "Grid"/"Frame" also mean grid frame: write "grid frame" in that line, never change it to plate or cover plate, and never copy the next line's item into it. "Vivid Shade" plate means only cover plate, never grid frame or metal box. Keep both exactly as written, as separate lines. Numbered lines are separate items even when size and quantity are the same.
- Ditto marks repeat the item above with the new quantity. Ignore crossed-out lines. Ignore party name, date, phone and totals.
- Fraction writing means module size on top and quantity below: "3/3" under only cover = cover plate 3 module qty 3; "8/22" = 8 module qty 22. "1 8 2 / 15" style may be 18 module qty 15, read carefully.
- Free quantity or extra notes (example "+20 Free") go in "note", not as an item.
- If a word is unclear, write your best reading; do not invent items.`;
const GEMINI_MODELS=['gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.8-flash','gemini-2.5-flash-lite'];
async function readPhotoWithGemini(env,image,mimeType,fetchFn=fetch){
 // Navo free project 2.5 model na pan aape, etle pehla nava free model, error/quota aave to biju model try.
 const models=[...new Set([env.GEMINI_MODEL,...GEMINI_MODELS].filter(Boolean))];
 let last=null,lastQuota=null;
 for(const model of models){
  try{
   const r=await fetchFn(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts:[{text:GEMINI_PROMPT},{inlineData:{mimeType,data:image}}]}],generationConfig:{temperature:0,responseMimeType:'application/json',maxOutputTokens:4096}})});
   const data=await r.json().catch(()=>({}));
   last={status:r.status,data,headers:r.headers,model};
   if(isQuotaError(r.status,data)){lastQuota=last;continue}
   if(r.status>=200&&r.status<300&&parseGeminiLines(data).lines.length)return last;
  }catch(e){last={status:0,data:{error:{message:String(e?.message||e)}},headers:null,model}}
 }
 return lastQuota||last||{status:0,data:{},headers:null};
}



const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}});
const enc=new TextEncoder();
async function hash(pw,salt){const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:100000,hash:'SHA-256'},k,256);return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const uid=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function bump(db){await db.prepare("UPDATE settings SET v=CAST(v AS INTEGER)+1 WHERE k='data_version'").run()}
async function me(req,db){const t=(req.headers.get('authorization')||'').replace('Bearer ','');if(!t)return null;const s=await db.prepare('SELECT user_id,expires_at FROM sessions WHERE token=?').bind(t).first();if(!s||s.expires_at<Date.now())return null;const u=await db.prepare('SELECT id,login_id,name,role,active,monthly_target FROM users WHERE id=?').bind(s.user_id).first();return u&&u.active?u:null}
async function apiRequest(request,env){
 const db=env.DB; if(!db)return J({error:'Database not connected'},500);
 const path=new URL(request.url).pathname.replace(/^\/api/,'')||'/'; const m=request.method;
 const body=m==='POST'?await request.json().catch(()=>({})):{}; 
 try{
 if(path==='/setup-status'&&m==='GET'){const r=await db.prepare('SELECT COUNT(*) AS c FROM users').first();return J({needs_setup:!(r&&r.c>0)})}
 if(path==='/setup'&&m==='POST'){const name=String(body.name||'').trim(),login_id=String(body.login_id||'').trim().toLowerCase(),password=String(body.password||'');
  if(!name||!login_id||password.length<6)return J({error:'Name, Login ID and password (minimum 6 characters) required'},400);
  const salt=uid();const r=await db.prepare("INSERT INTO users(login_id,name,role,pass_hash,salt,monthly_target) SELECT ?,?,'admin',?,?,0 WHERE NOT EXISTS(SELECT 1 FROM users)").bind(login_id,name,await hash(password,salt),salt).run();
  if(!(r.meta&&r.meta.changes))return J({error:'Setup already done. Please login.'},409);
  return J({ok:true,login_id})}
 if(path==='/login'&&m==='POST'){const u=await db.prepare('SELECT * FROM users WHERE login_id=?').bind(String(body.login_id||'').trim().toLowerCase()).first();if(!u||!u.active||await hash(String(body.password||''),u.salt)!==u.pass_hash)return J({error:'Wrong ID or password'},401);const t=uid();await db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(t,u.id,Date.now()+30*864e5).run();return J({token:t,user:{id:u.id,name:u.name,role:u.role,monthly_target:u.monthly_target}})}
 const u=await me(request,db); if(!u)return J({error:'Login required'},401);
 const admin=u.role==='admin';
 if(path==='/me')return J({user:u});
 if(path==='/version'){const r=await db.prepare("SELECT v FROM settings WHERE k='data_version'").first();const pr=await db.prepare("SELECT v FROM settings WHERE k='photo_paused_until'").first();const until=+pr?.v||0;return J({data_version:r?.v||'1',photo_available:!!env.GEMINI_API_KEY&&until<=Date.now(),photo_paused_until:until>Date.now()?until:0})}
 if(path==='/products'){const q=new URL(request.url).searchParams.get('q')||'';const r=await db.prepare('SELECT * FROM products ORDER BY name').all();return J({products:searchProducts(r.results,q)})}
 if(path==='/orders'&&m==='GET'){const sql=admin?'SELECT * FROM orders ORDER BY id DESC LIMIT 500':'SELECT * FROM orders WHERE created_by=? ORDER BY id DESC LIMIT 500';const r=admin?await db.prepare(sql).all():await db.prepare(sql).bind(u.id).all();return J({orders:r.results})}
 if(path==='/orders'&&m==='POST'){const items=body.items||[];const total=items.reduce((s,i)=>s+(+i.amount||0),0);const r=await db.prepare('INSERT INTO orders(party,created_by,created_by_name,total,note) VALUES(?,?,?,?,?)').bind(body.party,u.id,u.name,total,body.note||'').run();const oid=r.meta.last_row_id;for(const i of items){await db.prepare('INSERT INTO order_items(order_id,cat_no,name,qty,mrp,dis,amount) VALUES(?,?,?,?,?,?,?)').bind(oid,i.cat_no,displayProductName(i.cat_no,i.name),i.qty,i.mrp,i.dis,i.amount).run();await db.prepare('INSERT INTO party_rates VALUES(?,?,?,?) ON CONFLICT(party,cat_no) DO UPDATE SET mrp=excluded.mrp,dis=excluded.dis').bind(body.party,i.cat_no,i.mrp,i.dis).run()}return J({id:oid,total})}
 if(path==='/party-rates'){const r=await db.prepare('SELECT * FROM party_rates WHERE party=?').bind(new URL(request.url).searchParams.get('party')||'').all();return J({rates:r.results})}
 if(path==='/performance'){const r=await db.prepare('SELECT u.id,u.name,u.role,u.monthly_target,COALESCE(SUM(o.total),0) done FROM users u LEFT JOIN orders o ON o.created_by=u.id WHERE u.active=1 GROUP BY u.id').all();return J({staff:admin?r.results:r.results.filter(x=>x.id===u.id)})}
 if(path==='/photo-lines'&&m==='POST'){
  // Gemini server-side, free key secret GEMINI_API_KEY mathi. Limit puri thay to photo bandh, manual chalu.
  const paused=await db.prepare("SELECT v FROM settings WHERE k='photo_paused_until'").first();
  const until=+paused?.v||0;
  if(!env.GEMINI_API_KEY||until>Date.now())return J({error:PHOTO_PAUSED_MSG,photo_available:false,photo_paused_until:until>Date.now()?until:0},503);
  const image=String(body.image||'').replace(/^data:[^;]+;base64,/,'');
  const mimeType=['image/jpeg','image/png','image/webp'].includes(body.mimeType)?body.mimeType:'image/jpeg';
  if(!image||image.length>9000000)return J({error:'Photo is too large or missing. Please take a clear photo again, or add items manually.'},400);
  let gr;try{gr=await readPhotoWithGemini(env,image,mimeType)}catch{return J({error:'Photo reading failed. Please try again, or add items manually below.',photo_available:true},502)}
  if(isQuotaError(gr.status,gr.data)){
   const pauseUntil=Date.now()+parseRetryDelayMs(gr.data,gr.headers);
   await db.prepare("INSERT INTO settings(k,v) VALUES('photo_paused_until',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(String(pauseUntil)).run();
   return J({error:PHOTO_PAUSED_MSG,photo_available:false,photo_paused_until:pauseUntil},503);}
  if(gr.status<200||gr.status>=300)return J({error:'Photo reading failed. Please try again, or add items manually below.',photo_available:true},502);
  const parsed=parseGeminiLines(gr.data);
  if(!parsed.lines.length)return J({error:'No order lines could be read. Please take a clear photo again, or add items manually below.',photo_available:true},422);
  if(until)await db.prepare("INSERT INTO settings(k,v) VALUES('photo_paused_until','0') ON CONFLICT(k) DO UPDATE SET v='0'").run();
  const pr=await db.prepare('SELECT cat_no,name,mrp,range_name FROM products').all();
  return J({lines:matchLines(parsed.lines,pr.results),note:parsed.note,photo_available:true});}
 if(!admin)return J({error:'Admin only'},403);
 if(path==='/users'&&m==='GET'){const r=await db.prepare('SELECT id,login_id,name,role,active,monthly_target FROM users ORDER BY role,name').all();return J({users:r.results})}
 if(path==='/users'&&m==='POST'){const salt=uid();await db.prepare('INSERT INTO users(login_id,name,role,pass_hash,salt,monthly_target) VALUES(?,?,?,?,?,?)').bind(String(body.login_id).trim().toLowerCase(),body.name,body.role==='admin'?'admin':'staff',await hash(String(body.password),salt),salt,+body.monthly_target||0).run();await bump(db);return J({ok:true})}
 if(path==='/users/update'&&m==='POST'){if(body.active!==undefined){await db.prepare('UPDATE users SET active=? WHERE id=?').bind(body.active?1:0,body.id).run();if(!body.active)await db.prepare('DELETE FROM sessions WHERE user_id=?').bind(body.id).run()}if(body.monthly_target!==undefined)await db.prepare('UPDATE users SET monthly_target=? WHERE id=?').bind(+body.monthly_target,body.id).run();if(body.password){const s=uid();await db.prepare('UPDATE users SET pass_hash=?,salt=? WHERE id=?').bind(await hash(String(body.password),s),s,body.id).run()}await bump(db);return J({ok:true})}
 if(path==='/target/divide'&&m==='POST'){const r=await db.prepare("SELECT id FROM users WHERE role='staff' AND active=1").all();const each=r.results.length?(+body.team_target||0)/r.results.length:0;for(const x of r.results)await db.prepare('UPDATE users SET monthly_target=? WHERE id=?').bind(each,x.id).run();await bump(db);return J({ok:true,each,count:r.results.length})}
 if(path==='/products/import'&&m==='POST'){let n=0;for(const p of body.products||[]){if(!p.cat_no||!p.name)continue;await db.prepare('INSERT INTO products VALUES(?,?,?,?) ON CONFLICT(cat_no) DO UPDATE SET name=excluded.name,mrp=excluded.mrp').bind(p.cat_no,displayProductName(p.cat_no,p.name),+p.mrp||0,p.range_name||'').run();n++}await bump(db);return J({ok:true,imported:n})}
 if(path==='/security-update'&&m==='POST'){await bump(db);return J({ok:true})}
 return J({error:'Not found'},404);
 }catch(e){return J({error:'Server error'},500)}
}

export default{async fetch(request,env){
 const u=new URL(request.url);
 if(u.pathname.startsWith('/api/'))return apiRequest(request,env);
 if(u.pathname==='/manifest.json')return new Response(MANIFEST,{headers:{'content-type':'application/json'}});
 if(u.pathname==='/sw.js')return new Response(SW,{headers:{'content-type':'application/javascript','cache-control':'no-store'}});
 if(u.pathname==='/icon.png'){const b=Uint8Array.from(atob(ICON_B64),c=>c.charCodeAt(0));return new Response(b,{headers:{'content-type':'image/jpeg','cache-control':'public,max-age=86400'}})}
 return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store'}});
}};
