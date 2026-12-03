(function(){
var BASE=(window.ZD_BASE||(""));
function g(f){return fetch(BASE+f+"?t="+Date.now()).then(function(r){if(!r.ok)throw f;return r.json()})}
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function norm(s){return String(s).replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase()}
function secs(d){var p=String(d).split(":").map(Number);return p.length==3?p[0]*3600+p[1]*60+p[2]:p[0]*60+(p[1]||0)}
function hrs(s){var h=Math.round(s/3600);return h<1?"أقل من ساعة":ar(h)+" ساعة"}
function mins(s){var m=Math.round(s/60);return m<60?ar(m)+" دقيقة":hrs(s)}
var TX={};var MEDIA={};g("zad-media.json").then(function(j){MEDIA=j}).catch(function(){});
var sheet,eps,stt;
function stripT(t){return t.replace(/^الحقيبة الشرعية \| /,"")}
function addAudio(m,r){if(typeof m==="string")m={u:m};var au=document.createElement("audio");au.controls=true;au.preload="metadata";r.appendChild(au);
 if(m.c){fetch("https://api.pcloud.com/getpublinkdownload?code="+encodeURIComponent(m.c)+(m.f?"&fileid="+encodeURIComponent(m.f):""),{referrerPolicy:"no-referrer"}).then(function(x){return x.json()}).then(function(j){if(j&&j.hosts&&j.path){au.src="https://"+j.hosts[0]+j.path;au.play().catch(function(){})}}).catch(function(){})}
 else if(m.u){au.src=m.u;au.play().catch(function(){})}}
function grpRow(gr,k,sub){
 var r=el("div","ep grp"),t=el("div","t"),nb=el("span","n",ar(k));t.appendChild(nb);
 var X=TX[gr[0]],tt=el("div","tb");tt.appendChild(el("div","ti",X?X.t:stripT(gr[1])));
 if(X)tt.appendChild(el("div","dc",X.d));else if(gr[2])tt.appendChild(el("div","dc",gr[2]));
 if(X)tt.appendChild(el("div","sub",stripT(gr[1])));if(X&&X.n)tt.appendChild(el("div","sub",X.n));
 if(sub)tt.appendChild(el("div","sub",sub));
 var tot=0;gr[3].forEach(function(e){tot+=secs(e[1])});
 tt.appendChild(el("div","sub",gr[3].length>1?ar(gr[3].length)+" دروس · "+mins(tot):mins(tot)));
 t.appendChild(tt);r.appendChild(t);
 var pl=el("div","pills"),m=MEDIA[gr[0]],au=null;
 if(X){var rb=el("button","pill","اقرأ الملخص"),sx=null;rb.type="button";rb.onclick=function(e){e.stopPropagation();if(!sx){sx=el("div","stx");sx.setAttribute("dir","rtl");X.x.split(/\n\s*\n/).forEach(function(p){p=p.trim();if(!p)return;var ls=p.split("\n"),h=/^[0-9٠-٩]+[\)\.]/.test(ls[0])&&ls[0].length<90;if(h){sx.appendChild(el("h5",0,ls[0]));p=ls.slice(1).join("\n").trim();if(p)sx.appendChild(el("p",0,p))}else sx.appendChild(el("p",0,p))});sx.style.display="none";r.appendChild(sx)}var on=sx.style.display!="none";sx.style.display=on?"none":"";rb.textContent=on?"اقرأ الملخص":"إخفاء الملخص"};pl.appendChild(rb)}
 if(m){var b=el("button","pill","استمع");b.type="button";b.onclick=function(){if(au)return;au=1;addAudio(m,r)};pl.appendChild(b)}
 if(gr[3].length==1){var a=el("a","pill f","فيديو");a.href="https://youtu.be/"+gr[3][0][2];a.target="_blank";a.rel="noopener noreferrer";pl.appendChild(a);r.appendChild(pl);return r}
 var ex=el("button","pill f","الدروس");ex.type="button";pl.appendChild(ex);r.appendChild(pl);
 var box=el("div","lessons");box.style.display="none";
 gr[3].forEach(function(e,j){
  var lr=el("div","ls"),lt=el("div","t");
  lt.appendChild(el("span","n2",ar(j+1)));
  var lw=el("div","ti2",stripT(e[0]));lt.appendChild(lw);lt.appendChild(el("span","du",e[1]));lr.appendChild(lt);
  var lp=el("div","pills");var a2=el("a","pill f","فيديو");a2.href="https://youtu.be/"+e[2];a2.target="_blank";a2.rel="noopener noreferrer";lp.appendChild(a2);lr.appendChild(lp);box.appendChild(lr)});
 r.appendChild(box);
 ex.onclick=function(){var on=box.style.display!="none";box.style.display=on?"none":"";ex.textContent=on?"الدروس":"إخفاء"};
 t.style.cursor="pointer";t.onclick=function(){ex.click()};
 return r}
function openSer(p,sn){eps.innerHTML="";stt.textContent=p[0];stt.setAttribute("data-s",sn);p[4].forEach(function(gr,k){eps.appendChild(grpRow(gr,k+1))});sheet.classList.add("on");document.body.style.overflow="hidden";eps.scrollTop=0}
function closeSer(){sheet.classList.remove("on");document.body.style.overflow=""}
g("zad-texts.json").then(function(j){TX=j}).catch(function(){}).then(function(){return Promise.all([1,2,3,4,5,6,7].map(function(i){return g("zad-s"+i+".json")}))}).then(function(D){
 sheet=document.getElementById("zdSheet");eps=document.getElementById("zdEps");stt=document.getElementById("zdSt");
 document.getElementById("zdBack").onclick=closeSer;
 var np=0,ng=0;function rc(p){var n=0;p[4].forEach(function(gr){if(gr[0].charAt(0)!=="x")n++});return n}
 D.forEach(function(s){np+=s[1].length;s[1].forEach(function(p){ng+=rc(p)})});
 var st=document.getElementById("zdStats");
 [[D.length,"مراحل"],[np,"سلسلة"],[ng,"ملخص"]].forEach(function(a){var d=el("div","stat");d.appendChild(el("b",0,ar(a[0])));d.appendChild(el("span",0,a[1]));st.appendChild(d)});
 var L=document.getElementById("zdList");
 D.forEach(function(s,i){
  var sec=el("section","stg"),hd=el("div","sh2"),bd=el("span","bdg",ar(i+1));hd.appendChild(bd);
  var nm=s[0].replace(/^[\d٠-٩]+\.\s*/,"");hd.appendChild(el("h2",0,nm));
  var tot=0,cn=0;s[1].forEach(function(p){cn+=rc(p);p[4].forEach(function(gr){gr[3].forEach(function(e){tot+=secs(e[1])})})});hd.appendChild(el("span","meta",ar(s[1].length)+" سلسلة · "+ar(cn)+" ملخص · "+hrs(tot)));sec.appendChild(hd);
  var gr2=el("div","grid");
  s[1].forEach(function(p,k){var t=el("button","tile");t.type="button";t.appendChild(el("i","dm"));var th=el("div","th");th.appendChild(el("span","tn",ar(k+1)));th.appendChild(el("span","tt",p[0].replace(/^الحقيبة الشرعية \| /,"")));t.appendChild(th);var pt=0;p[4].forEach(function(gr){gr[3].forEach(function(e){pt+=secs(e[1])})});t.appendChild(el("span","tc",ar(rc(p))+" ملخص · "+hrs(pt)));t.onclick=function(){openSer(p,nm)};gr2.appendChild(t)});
  sec.appendChild(gr2);L.appendChild(sec)});
 var hp=document.querySelector("#zd .hero p");if(hp)hp.textContent=hp.textContent.replace("حلقات","ملخصات");var q=document.getElementById("zdQ");q.placeholder="ابحث عن سلسلة أو ملخص";var R=document.getElementById("zdRes"),timer;
 var IDX=[];D.forEach(function(s){s[1].forEach(function(p){p[4].forEach(function(gr,k){var et="";gr[3].forEach(function(e){et+=" "+e[0]});var X=TX[gr[0]];IDX.push([norm(gr[1]+" "+gr[2]+" "+p[0]+et+(X?" "+X.t+" "+X.d+" "+X.x:"")),gr,p[0],k+1])})})});
 q.oninput=function(){clearTimeout(timer);timer=setTimeout(function(){var v=norm(q.value.trim());R.innerHTML="";if(v.length<2){L.style.display="";return}
  L.style.display="none";var ws=v.split(/\s+/),n=0,tot=0;
  for(var i=0;i<IDX.length;i++){var ok=true;for(var w=0;w<ws.length;w++)if(IDX[i][0].indexOf(ws[w])<0){ok=false;break}if(ok){tot++;if(n<40){R.appendChild(grpRow(IDX[i][1],IDX[i][3],IDX[i][2]));n++}}}
  if(!tot)R.appendChild(el("div","none","لا توجد نتائج لهذا البحث"));else if(tot>n)R.appendChild(el("div","none","تم عرض أول "+ar(n)+" من "+ar(tot)+" نتيجة، اكتب كلمات أكتر لتضييق البحث"))},180)};
}).catch(function(){document.getElementById("zdList").textContent="تعذر تحميل البيانات"});
})();
