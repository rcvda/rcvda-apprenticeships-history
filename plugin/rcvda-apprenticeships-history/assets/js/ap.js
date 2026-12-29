/* RCVDA Apprenticeships dashboard — front end. Hand-built inline SVG, no external libraries.
 * Loads the year-aware apprenticeships-data.json (jsDelivr live, bundled fallback), resolves borough
 * colours from rcvda-core tokens (DESIGN.md hex fallback), tracks dark mode, and renders a YEAR-AWARE
 * current-system dashboard (post-covid window set by the `since` attribute). Every count carries its
 * underlying numbers; every source citation routes through one source->URL registry. Five boroughs
 * plus the Tees Valley total, with North East and England benchmarks. */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
var BOR=["Darlington","Hartlepool","Middlesbrough","Redcar & Cleveland","Stockton-on-Tees"];
var TV="Tees Valley", NE="North East", ENG="England";
var BORTV=BOR.concat([TV]);
var AREAS=BOR.concat([NE,ENG]);
var NM={}; BOR.forEach(function(b){NM[b]=b;}); NM[TV]=TV; NM[NE]=NE; NM[ENG]=ENG;
var XLAB={"Darlington":"Darlington","Hartlepool":"Hartlepool","Middlesbrough":"M'brough","Redcar & Cleveland":"Redcar","Stockton-on-Tees":"Stockton","Tees Valley":"Tees Valley","North East":"North East","England":"England"};
var LA_HEX={"Darlington":"#900030","Hartlepool":"#248000","Middlesbrough":"#EF8A00","Redcar & Cleveland":"#217887","Stockton-on-Tees":"#1D8AD7","Tees Valley":"#2A3B72"};
var LA_HEX_D={"Darlington":"#C24A72","Hartlepool":"#5AAE3A","Middlesbrough":"#F2A133","Redcar & Cleveland":"#4FA3B2","Stockton-on-Tees":"#5AAEE6","Tees Valley":"#7D8CC0"};
var LA_TOKEN={"Darlington":"--la-darlington","Hartlepool":"--la-hartlepool","Middlesbrough":"--la-middlesbrough","Redcar & Cleveland":"--la-redcar-cleveland","Stockton-on-Tees":"--la-stockton","Tees Valley":"--la-tvca"};
var BENCH={"North East":{l:"#B7410E",d:"#B7410E"},"England":{l:"#4D4D4D",d:"#C8CED6"}};
var GSSNM={E06000005:"Darlington",E06000001:"Hartlepool",E06000002:"Middlesbrough",E06000003:"Redcar & Cleveland",E06000004:"Stockton-on-Tees"};
var AF_L=["#12436D","#28A197","#801650","#F46A25","#3D3D3D","#A285D1"];
var AF_D=["#6BA8D9","#39C2B0","#CC5E8F","#F5894F","#BFBFBF","#C3A9E8"];
var DRAMP=["#e6e6e6","#b0b0b0","#727272","#333333"];
var MAPPLATE="#f3f5f8";

var SRC_REG=[
  ["Find an apprenticeship","https://www.findapprenticeship.service.gov.uk/"],
  ["DfE Apprenticeships","https://explore-education-statistics.service.gov.uk/find-statistics/apprenticeships/2024-25"],
  ["DfE FE data library","https://www.gov.uk/government/statistical-data-sets/fe-data-library-apprenticeships"],
  ["ONS Local Authority Districts","https://geoportal.statistics.gov.uk/datasets/ons::local-authority-districts-december-2024-boundaries-uk-bgc/about"],
  ["DfE/ESFA provider funding","https://www.gov.uk/guidance/19-funding-allocations"],
  ["Ofsted FE & skills provider list","https://www.gov.uk/government/organisations/ofsted"]
];
function linkSrc(s){for(var i=0;i<SRC_REG.length;i++){var n=SRC_REG[i][0],u=SRC_REG[i][1];if(u&&s.indexOf(n)>=0){s=s.split(n).join('<a href="'+u+'" target="_blank" rel="noopener">'+n+'</a>');}}return s;}

var VIC={
  "trending-up":'<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  "users-round":'<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
  "map-pin":'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  "graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  landmark:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M4 11 12 4l8 7"/>',
  calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  "chevron-down":'<path d="m6 9 6 6 6-6"/>',
  "pound-sterling":'<path d="M18 7c0-5.333-8-5.333-8 0"/><path d="M10 7v14"/><path d="M6 21h12"/><path d="M6 13h10"/>',
  database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>'
};
function vicon(n,sz){sz=sz||18;return '<svg class="vic" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(VIC[n]||"")+'</svg>';}
function rootOf(host){return host.closest?host.closest(".rcvda-ap"):null;}
function hidOf(host){var r=rootOf(host);if(!r||!host.id)return{};r._hid=r._hid||{};r._hid[host.id]=r._hid[host.id]||{};return r._hid[host.id];}
function selOf(host){var r=rootOf(host);return(r&&r._sel)||null;}
function isBench(a){return a===NE||a===ENG;}
function dimA(host,code){if(isBench(code))return 1;var s=selOf(host);return(s&&code!==s)?0.18:1;}
function cvar(n,fb){var v="";try{v=getComputedStyle(document.documentElement).getPropertyValue(n).trim();}catch(e){}return v||fb;}
function dark(){var t=document.documentElement.getAttribute("data-theme");if(t)return t==="dark";return !!(window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches);}
function areaCol(a){if(a===NE)return dark()?BENCH[NE].d:BENCH[NE].l;if(a===ENG)return dark()?BENCH[ENG].d:BENCH[ENG].l;return dark()?LA_HEX_D[a]:cvar(LA_TOKEN[a],LA_HEX[a]);}
function laCol(c){return dark()?LA_HEX_D[c]:cvar(LA_TOKEN[c],LA_HEX[c]);}
function af(i){return (dark()?AF_D:AF_L)[i];}
function uiC(host){var cs=getComputedStyle(host);return{ink:cs.getPropertyValue("--n-ink").trim()||"#0e1f40",muted:cs.getPropertyValue("--n-muted").trim()||"#5a6b86",line:cs.getPropertyValue("--n-line").trim()||"#d9e0ea"};}
function el(tag,at){var e=document.createElementNS(NS,tag);if(at)for(var k in at)e.setAttribute(k,at[k]);return e;}
function commas(n){return n==null?"—":Number(n).toLocaleString();}
function pctf(v){return v==null?"—":(Math.round(v*100)/100)+"%";}
function hx(h){h=h.replace("#","");return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function lerp(stops,t){t=Math.max(0,Math.min(1,t));var x=t*(stops.length-1),i=Math.min(stops.length-2,Math.floor(x)),f=x-i,a=hx(stops[i]),b=hx(stops[i+1]);return"rgb("+Math.round(a[0]+(b[0]-a[0])*f)+","+Math.round(a[1]+(b[1]-a[1])*f)+","+Math.round(a[2]+(b[2]-a[2])*f)+")";}
function cntClause(num,den,unit,denunit){if(num==null)return "";var s=" · "+commas(num)+(unit?(" "+unit):"");if(den!=null)s+=" of "+commas(den)+(denunit?(" "+denunit):"");return s;}
function gbp(v){if(v==null)return "—";var a=Math.abs(v);if(a>=1e9)return "£"+(Math.round(v/1e8)/10)+"bn";if(a>=1e6)return "£"+(Math.round(v/1e5)/10)+"m";if(a>=1e3)return "£"+Math.round(v/1e3)+"k";return "£"+Math.round(v);}
function fcyl(y){return String(y).replace("-","/");}
var FUNDSRC="DfE/ESFA provider funding (final funded values); provider region from the Ofsted FE & skills provider list";
var PROV_SHORT={"10006341":"ETC","10002917":"Hartlepool College"};
function provName(name,uk){if(uk&&PROV_SHORT[uk])return PROV_SHORT[uk];return String(name).replace(/\s+(Limited|Ltd\.?|LLP|PLC)$/i,"");}
var NATTAG="UK-wide";
function natHqSet(PF){return (PF&&PF.national_hq)||[];}
function natHqSum(PF,FB,y){var s=0,n=natHqSet(PF),r=(PF.tv_providers[FB]&&PF.tv_providers[FB][y])||[];r.forEach(function(p){if(n.indexOf(p.ukprn)>=0)s+=p.total;});return s;}

var TIP;
function tipEl(){if(!TIP){TIP=document.createElement("div");TIP.className="aptip";document.body.appendChild(TIP);}return TIP;}
function tipShow(host,evt,html){var t=tipEl();t.className="aptip";t.innerHTML=html;t.style.opacity="1";tipMove(evt);}
function tipMove(evt){if(!TIP)return;var x=evt.clientX+14,y=evt.clientY+14;var w=TIP.offsetWidth,h=TIP.offsetHeight;if(x+w>innerWidth)x=evt.clientX-w-14;if(y+h>innerHeight)y=evt.clientY-h-14;TIP.style.left=x+"px";TIP.style.top=y+"px";}
function tipHide(){if(TIP)TIP.style.opacity="0";}
function hoverable(node,host,html){node.style.cursor="default";node.addEventListener("mouseenter",function(e){tipShow(host,e,html);});node.addEventListener("mousemove",tipMove);node.addEventListener("mouseleave",tipHide);}

function niceMax(v){if(v<=0)return 1;var p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;var n=f<=1?1:f<=2?2:f<=5?5:10;return n*p;}
function ticks(lo,hi,n){var out=[],step=(hi-lo)/n;for(var i=0;i<=n;i++)out.push(lo+step*i);return out;}
var VBW=360, VBH=248, PADL=38, PADR=12, PADT=12, PADB=50;
function fmtK(v){v=Math.round(v*10)/10;if(Math.abs(v)>=1000)return (Math.round(v/100)/10)+"k";return ""+v;}
function axes(svg,host,lo,hi,fmt,cats,rot){
  var c=uiC(host),pw=VBW-PADL-PADR,ph=VBH-PADT-PADB;
  ticks(lo,hi,4).forEach(function(tv){
    var y=PADT+ph-(tv-lo)/(hi-lo)*ph;
    svg.appendChild(el("line",{x1:PADL,y1:y,x2:VBW-PADR,y2:y,stroke:c.line,"stroke-width":1}));
    var tx=el("text",{x:PADL-5,y:y+3.5,"text-anchor":"end",fill:c.muted,"font-size":9});tx.textContent=fmt(tv);svg.appendChild(tx);
  });
  if(cats)cats.forEach(function(lab,i){
    if(!rot&&cats.length>8){var _st=Math.ceil(cats.length/7);if(i%_st!==0&&i!==cats.length-1)return;}
    var x=PADL+(i+0.5)/cats.length*pw,y=VBH-PADB+(rot?11:13);
    var a={x:x,y:y,fill:c.muted,"font-size":rot?8.5:9,"text-anchor":rot?"end":"middle"};
    if(rot)a.transform="rotate(-30 "+x.toFixed(1)+" "+y.toFixed(1)+")";
    var tx=el("text",a);tx.textContent=lab;svg.appendChild(tx);
  });
  return{pw:pw,ph:ph,x0:PADL,y0:PADT+ph,yFor:function(v){return PADT+ph-(v-lo)/(hi-lo)*ph;}};
}
function newSvg(host){var s=el("svg",{viewBox:"0 0 "+VBW+" "+VBH,class:"chart",role:"img"});host.innerHTML="";host.appendChild(s);return s;}
function emptyPanel(host,msg){var c=uiC(host);var s=el("svg",{viewBox:"0 0 "+VBW+" "+VBH,class:"chart",role:"img"});host.innerHTML="";host.appendChild(s);var t=el("text",{x:VBW/2,y:VBH/2,"text-anchor":"middle",fill:c.muted,"font-size":12});t.textContent=msg;s.appendChild(t);}
function allNull(arr){return arr.every(function(v){return v==null;});}

function barChart(host,o){
  var AR=o.areas||AREAS;
  var vals=AR.map(function(a){return o.val[a];});
  if(allNull(vals)){emptyPanel(host,o.empty||"No data for this year");return;}
  var s=newSvg(host),hi=niceMax(Math.max.apply(null,vals.filter(function(x){return x!=null;}))),
      A=axes(s,host,0,hi,function(v){return fmtK(v)+(o.pct?"%":"");},AR.map(function(a){return XLAB[a];}),true);
  var bw=A.pw/AR.length*0.62;
  AR.forEach(function(a,i){
    var v=o.val[a];if(v==null)return;
    var x=A.x0+(i+0.5)/AR.length*A.pw-bw/2,y=A.yFor(v),h=A.y0-y;
    var r=el("rect",{x:x,y:y,width:bw,height:Math.max(0,h),rx:3,fill:areaCol(a),"fill-opacity":dimA(host,a)});
    var num=o.num&&o.num[a],den=o.den&&o.den[a];
    var vtxt=(o.pct?v:commas(v))+(o.pct?"%":"")+(o.vsuffix||"");
    hoverable(r,host,"<b>"+NM[a]+"</b>: "+vtxt+cntClause(num,den,o.unit,o.denunit));
    s.appendChild(r);
    var lt=el("text",{x:x+bw/2,y:y-3,"text-anchor":"middle",fill:uiC(host).muted,"font-size":8.5,"font-weight":"700"});lt.textContent=(o.pct?v:commas(v));s.appendChild(lt);
  });
}
function groupedBar(host,o){
  var AR=o.areas||AREAS;
  var hid=hidOf(host),vis=o.groups.filter(function(g){return !hid[g.label];});
  var all=[];(vis.length?vis:o.groups).forEach(function(g){all=all.concat(g.vals.filter(function(x){return x!=null;}));});
  if(!all.length){emptyPanel(host,o.empty||"No data for this year");legend(host,o.groups.map(function(g){return{label:g.label,color:g.color};}));return;}
  var s=newSvg(host),hi=niceMax(Math.max.apply(null,all)),
      A=axes(s,host,0,hi,function(v){return fmtK(v)+(o.pct?"%":"");},AR.map(function(a){return XLAB[a];}),true);
  var gw=A.pw/AR.length*0.66,bw=gw/(vis.length||1);
  AR.forEach(function(a,ai){
    var gx=A.x0+(ai+0.5)/AR.length*A.pw-gw/2;
    vis.forEach(function(g,j){
      var v=g.vals[ai];if(v==null)return;
      var x=gx+j*bw,y=A.yFor(v),h=A.y0-y;
      var r=el("rect",{x:x,y:y,width:Math.max(0,bw-1),height:Math.max(0,h),rx:2,fill:g.color,"fill-opacity":dimA(host,a)});
      var num=g.num&&g.num[ai],den=g.den&&g.den[ai];
      hoverable(r,host,"<b>"+NM[a]+" — "+g.label+"</b>: "+(o.pct?v+"%":commas(v))+cntClause(num,den,o.unit,o.denunit));
      s.appendChild(r);
    });
  });
  legend(host,o.groups.map(function(g){return{label:g.label,color:g.color};}));
}
function lineChart(host,o){
  var hid=hidOf(host),_bn={};if(!o.noBorDim){BOR.forEach(function(b){_bn[NM[b]]=1;});_bn[NM[TV]]=1;}
  var vis=o.series.filter(function(se){return !hid[se.label];});
  var all=[];vis.forEach(function(se){all=all.concat(se.values.filter(function(x){return x!=null;}));});if(!all.length)all=[0];
  var lo=o.zero?0:Math.floor(Math.min.apply(null,all)),hi=Math.ceil(Math.max.apply(null,all));if(hi-lo<2){hi=lo+2;}
  var s=newSvg(host),A=axes(s,host,lo,hi,(o.fmtAxis||function(v){return fmtK(v)+(o.pct?"%":"");}),o.labels,false);
  var xAt=function(i){return A.x0+(i/(o.labels.length-1))*A.pw;};
  if(o.markIdx!=null&&o.markIdx>=0){var mc=uiC(host);var mx=xAt(o.markIdx);s.appendChild(el("line",{x1:mx,y1:PADT,x2:mx,y2:A.y0,stroke:mc.muted,"stroke-width":1,"stroke-dasharray":"2 3","stroke-opacity":0.7}));
    var _ma=(o.markIdx>=o.labels.length-2)?"end":(o.markIdx<=1?"start":"middle");var ml=el("text",{x:mx,y:PADT-2,"text-anchor":_ma,fill:mc.muted,"font-size":8.5});ml.textContent=o.labels[o.markIdx];s.appendChild(ml);}
  vis.forEach(function(se){
    var _s=selOf(host),op=(_s&&_bn[se.label]&&se.label!==NM[_s])?0.16:1;
    var d="";se.values.forEach(function(v,i){if(v==null)return;var x=xAt(i),y=A.yFor(v);d+=(d?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);});
    s.appendChild(el("path",{d:d,fill:"none",stroke:se.color,"stroke-width":se.dash?1.4:2,"stroke-dasharray":se.dash||"","stroke-linejoin":"round","stroke-opacity":op}));
    if(!se.dash)se.values.forEach(function(v,i){if(v==null)return;var x=xAt(i),y=A.yFor(v);var big=(i===o.markIdx);var ci=el("circle",{cx:x,cy:y,r:big?4:2.6,fill:se.color,"fill-opacity":op,stroke:big?"#fff":"none","stroke-width":big?1.4:0});
      var num=se.counts?se.counts[i]:null,den=se.dens?se.dens[i]:null;
      hoverable(ci,host,"<b>"+se.label+"</b> "+o.labels[i]+": "+(o.fmtTip?o.fmtTip(v):(o.pct?v+"%":commas(v)))+((num!=null&&o.fmtCnt)?(" · "+o.fmtCnt(num)+(den!=null?" of "+o.fmtCnt(den):"")):cntClause(num,den,o.unit,o.denunit)));s.appendChild(ci);});
  });
  var _x=o.series.filter(function(se){return !_bn[se.label];});
  if(_x.length)legend(host,_x.map(function(se){return{label:se.label,color:se.color};}));
}
function stackBar(host,o){
  var A_=o.areas||BORTV;
  var tot=A_.map(function(a){return (o.totals&&o.totals[a]!=null)?o.totals[a]:o.segs.reduce(function(s,g){return s+(g.vals[a]||0);},0);});
  var mx=Math.max.apply(null,tot.filter(function(x){return x!=null;}));
  if(!(mx>0)){emptyPanel(host,o.empty||"No data");legend(host,o.segs.map(function(g){return{label:g.label,color:g.color};}));return;}
  var s=newSvg(host),hi=o.pct?100:niceMax(mx),
      A=axes(s,host,0,hi,(o.pct?function(v){return v+"%";}:fmtK),A_.map(function(a){return XLAB[a];}),true);
  var bw=A.pw/A_.length*0.6;
  A_.forEach(function(a,i){
    var x=A.x0+(i+0.5)/A_.length*A.pw-bw/2, acc=0, op=o.nodim?1:dimA(host,a), total=tot[i];
    o.segs.forEach(function(g){
      var v=g.vals[a]; if(v==null||v<=0)return;
      var dv=o.pct?(total?v/total*100:0):v;
      var y0=A.yFor(acc), y1=A.yFor(acc+dv); acc+=dv;
      var r=el("rect",{x:x,y:y1,width:bw,height:Math.max(0,y0-y1),fill:g.color,"fill-opacity":op});
      var sh=total?(Math.round(v/total*1000)/10):null;
      hoverable(r,host,"<b>"+NM[a]+" — "+g.label+"</b>: "+(o.pct?((sh!=null?sh+"% · ":"")+commas(v)+" of "+commas(total)+(g.note&&g.note[a]?"<br>"+g.note[a]:"")):(commas(v)+(sh!=null?(" ("+sh+"% of "+commas(total)+")"):""))));
      s.appendChild(r);
    });
  });
  legend(host,o.segs.map(function(g){return{label:g.label,color:g.color};}));
}
function legend(host,items){var hid=hidOf(host);var d=document.createElement("div");d.className="legend";
  items.forEach(function(it){var b=document.createElement("button");b.type="button";b.className="legitem"+(hid[it.label]?" is-off":"");
    b.innerHTML='<i style="background:'+it.color+'"></i>'+it.label;
    b.addEventListener("click",function(){hid[it.label]=!hid[it.label];if(host.closest(".rcvda-ap")._redraw)host.closest(".rcvda-ap")._redraw();});
    d.appendChild(b);});
  host.parentNode.insertBefore(d,host.nextSibling);
}

function eachCoord(g,cb){function r(ring){ring.forEach(function(c){cb(c[0],c[1]);});}if(g.type==="Polygon")g.coordinates.forEach(r);else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(r);});}
function makeProj(geo,W,H,pad){var mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;geo.features.forEach(function(f){eachCoord(f.geometry,function(lo,la){if(lo<mnx)mnx=lo;if(lo>mxx)mxx=lo;if(la<mny)mny=la;if(la>mxy)mxy=la;});});
  var k=Math.cos((mny+mxy)/2*Math.PI/180),lonS=(mxx-mnx)*k,latS=(mxy-mny),iw=W-2*pad,ih=H-2*pad,s=Math.min(iw/lonS,ih/latS),ox=pad+(iw-lonS*s)/2,oy=pad+(ih-latS*s)/2;
  return function(lo,la){return[ox+(lo-mnx)*k*s,oy+(mxy-la)*s];};}
function pathD(g,proj){var d="";function r(ring){ring.forEach(function(c,i){var p=proj(c[0],c[1]);d+=(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);});d+="Z";}if(g.type==="Polygon")g.coordinates.forEach(r);else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(r);});return d;}
function polyArea(g){function ra(r){var a=0;for(var i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(a/2);}var t=0;if(g.type==="Polygon")g.coordinates.forEach(function(r){t+=ra(r);});else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(function(r){t+=ra(r);});});return t;}
function centroid(g,proj){var sx=0,sy=0,n=0;eachCoord(g,function(lo,la){var p=proj(lo,la);sx+=p[0];sy+=p[1];n++;});return[sx/n,sy/n];}
function choropleth(host,geo,per1000,cnt,sel){
  var W=760,H=440,s=el("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Tees Valley boroughs by apprenticeship starts per 1,000 residents"});
  host.innerHTML="";host.appendChild(s);
  s.appendChild(el("rect",{x:0,y:0,width:W,height:H,rx:10,fill:MAPPLATE}));
  var proj=makeProj(geo,W,H,14),vals=BOR.map(function(b){return per1000[b];}).filter(function(x){return x!=null;});
  var lo=Math.min.apply(null,vals.length?vals:[0]),hi=Math.max.apply(null,vals.length?vals:[1]);if(hi<=lo)hi=lo+1;
  var feats=geo.features.slice().map(function(f){var code=GSSNM[f.properties.LAD26CD];return{f:f,code:code,a:polyArea(f.geometry)};}).filter(function(x){return x.code;});
  feats.sort(function(a,b){return b.a-a.a;});
  feats.forEach(function(x){var dm=(sel&&x.code!==sel);
    var v=per1000[x.code],t=(v==null?0:(v-lo)/(hi-lo)),fill=v==null?"#dcdcdc":lerp(DRAMP,t),border=laCol(x.code);
    var p=el("path",{d:pathD(x.f.geometry,proj),fill:fill,"fill-opacity":dm?0.3:0.9,stroke:border,"stroke-width":dm?1.2:2.6,"stroke-opacity":dm?0.4:1,"stroke-linejoin":"round"});
    hoverable(p,host,"<b>"+NM[x.code]+"</b>: "+(v==null?"—":(Math.round(v*10)/10)+" per 1,000")+cntClause(cnt[x.code],null,"starts"));
    s.appendChild(p);
    var cen=centroid(x.f.geometry,proj);
    var lab=el("text",{x:cen[0],y:cen[1]+3,"text-anchor":"middle","font-size":13,"font-weight":"700",fill:"#1a1a1a","fill-opacity":dm?0.35:0.95});lab.textContent=(v==null?"—":(Math.round(v*10)/10));s.appendChild(lab);
  });
}

function loadJSON(src,fb){return fetch(src,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json();}).catch(function(){return fb?fetch(fb,{cache:"no-store"}).then(function(r){return r.json();}):Promise.reject();});}
function kpi(k,v,n){return '<div class="kpi"><div class="k">'+k+'</div><div class="v">'+v+'</div><div class="n">'+n+'</div></div>';}
function panel(id,title,sub,src,cls){return '<div class="panel'+(cls?' '+cls:'')+'"><h3>'+title+'</h3><p class="sub">'+sub+'</p><div class="chart-host" id="'+id+'"></div><p class="src">Source: '+linkSrc(src)+'</p></div>';}

function hfield(D,field,y,areas){var m={};(areas||AREAS).forEach(function(a){var r=D.headline[a]&&D.headline[a][y];m[a]=r?r[field]:null;});return m;}
function catMap(obj,cat,y,areas){var m={};(areas||BORTV).forEach(function(a){var r=obj[a]&&obj[a][y];m[a]=r?r[cat]:null;});return m;}
function per1000Map(D,y,areas){var m={};(areas||AREAS).forEach(function(a){var r=D.per_capita[a]&&D.per_capita[a][y];m[a]=r&&r.per100k!=null?Math.round(r.per100k/10)/10:null;});return m;}
function per1000Cnt(D,y,areas){var m={};(areas||AREAS).forEach(function(a){var r=D.per_capita[a]&&D.per_capita[a][y];m[a]=r?r.starts:null;});return m;}

function vacStats(V,D){
  var o={val:{},num:{},den:{}},L=V&&V.latest,ys=D.meta.cuts_years,y=ys[ys.length-1];
  if(!L||!L.areas||!L.areas[TV])return null;
  function pop(a){var r=D.per_capita[a]&&D.per_capita[a][y];return r?r.population:null;}
  BORTV.concat([NE,ENG]).forEach(function(a){
    var n=L.areas[a]?L.areas[a].adverts:null,p=a===TV?BOR.reduce(function(t,b){return t+(pop(b)||0);},0):pop(a);
    if(a===ENG&&n!=null)n-=L.national_adverts||0;
    o.num[a]=n;o.den[a]=p;o.val[a]=(n==null||!p)?null:Math.round(n/p*1e6)/10;});
  o.date=new Date(L.date+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  o.tv=L.areas[TV].adverts;o.nat=L.national_adverts||0;
  var ex=L.additional||{},nm=Object.keys(ex).filter(function(k){return ex[k]&&ex[k].areas&&ex[k].areas[TV];});
  o.extra=nm.length?" Not in the bars: "+nm.map(function(k){return commas(ex[k].areas[TV].adverts)+" on "+k;}).join(" and ")+" in Tees Valley.":"";
  return o;}

function render(host,D,geo){
  var LV0=vacStats(host._vac,D);
  var M=D.meta, SINCE=host.getAttribute("data-since")||"2020/21";
  function ord(y){return parseInt(String(y).slice(0,4),10);}
  var YEARS=M.cuts_years.filter(function(y){return ord(y)>=ord(SINCE);});
  var TLAB=M.spine_years.filter(function(y){return ord(y)>=ord(SINCE);});
  if(host._yr==null||host._yr>=YEARS.length)host._yr=YEARS.length-1;
  var yi=host._yr, yl=YEARS[yi], sel=host._sel, SP=sel||TV, snap=M.snapshot_year;
  var SRC="DfE Apprenticeships, "+M.latest+" release";
  var SRCt="DfE FE data library (starts since 2010) and DfE Apprenticeships";
  var hl=D.headline[SP]&&D.headline[SP][yl], lv=D.by_level[SP]&&D.by_level[SP][yl];
  var higherShare=(hl&&lv&&hl.starts)?Math.round(lv.Higher/hl.starts*1000)/10:null;
  var prevY=YEARS[yi-1], hprev=prevY&&D.headline[SP]?D.headline[SP][prevY]:null;
  var yoy=(hl&&hprev&&hprev.starts)?Math.round((hl.starts-hprev.starts)/hprev.starts*1000)/10:null;
  var yoyTxt=yoy==null?"":(yoy>0?"+"+yoy+"% on "+prevY:(yoy+"% on "+prevY));
  var achR=D.context.achievement_rate&&D.context.achievement_rate[ENG];
  var achY=achR?Object.keys(achR).sort().pop():null;
  var PF=D.provider_funding||null, FUND="";
  var FB,FY,fly,fEng,fNE,fTV,fprovLatest;
  if(PF){
    FB=host._fbasis||PF.basis_default||"adjusted";
    FY=PF.funding_years; fly=FY[FY.length-1];
    var _fn=PF.national[FB]; fEng=_fn[ENG]; fNE=_fn[NE]; fTV=_fn[TV];
    fprovLatest=(PF.tv_providers[FB][fly]||[]);
    var engT=fEng[fly].total, neT=fNE[fly].total, tvT=fTV[fly].total;
    var shEng=engT?Math.round(tvT/engT*1000)/10:null, shNE=neT?Math.round(tvT/neT*1000)/10:null;
    var FS=host._fscope||"all";
    var _nhq=natHqSet(PF), _isNat=function(uk){return _nhq.indexOf(uk)>=0;};
    var natList=fprovLatest.filter(function(p){return _isNat(p.ukprn);}).sort(function(a,b){return b.total-a.total;});
    var natT=natList.reduce(function(a,p){return a+p.total;},0);
    var natPct=tvT?Math.round(natT/tvT*1000)/10:null;
    var natNames=natList.map(function(p){return provName(p.name,p.ukprn);}).join(", ");
    var tvSc=FS==="local"?(tvT-natT):tvT;
    var shEngSc=engT?Math.round(tvSc/engT*1000)/10:null, shNESc=neT?Math.round(tvSc/neT*1000)/10:null;
    var tvLab=FS==="local"?"Tees Valley (locally-rooted)":"Tees Valley";
    var fcov=(PF.ofsted_match_pct&&PF.ofsted_match_pct[fly])||null;
    FUND=
     '<div class="band"><h3>'+vicon("pound-sterling")+'Where the money goes \u2014 provider funding</h3><div class="rule"></div></div>'+
     '<p class="lede">Apprenticeship funding actually paid to training providers, '+fcyl(FY[0])+' onward. The series starts there because DfE\u2019s 2017/18 file leaves out levy payments. This is <b>provider-based, not learner geography</b>: \u201cTees Valley\u201d and \u201cNorth East\u201d here mean providers <i>based</i> in that area, not apprenticeship money for residents there \u2014 a Teesside apprentice trained by a national provider counts under that provider, not here. England is the full national total. Early-year North East and Tees Valley figures are slight undercounts, as providers since closed or merged carry no region.</p>'+
     '<div class="fbasis" role="group" aria-label="Funding basis">'+
       '<span class="fbasis-lab">Classify providers by</span>'+
       '<button type="button" class="fbasis-btn'+(FB==="registered"?" is-active":"")+'" data-fb="registered" aria-pressed="'+(FB==="registered")+'">Registered location</button>'+
       '<button type="button" class="fbasis-btn'+(FB==="adjusted"?" is-active":"")+'" data-fb="adjusted" aria-pressed="'+(FB==="adjusted")+'">Local view</button>'+
       '<span class="fbasis-note">'+(FB==="adjusted"?"TTE Training, Redcar &amp; Cleveland College and Cleveland Youth Association counted as Tees Valley":"Pure registered location (Ofsted list) \u2014 TTE Training sits in the North West")+'</span>'+
     '</div>'+
     '<div class="fbasis" role="group" aria-label="Tees Valley total">'+
       '<span class="fbasis-lab">Tees Valley total</span>'+
       '<button type="button" class="fbasis-btn fscope-btn'+(FS==="all"?" is-active":"")+'" data-fs="all" aria-pressed="'+(FS==="all")+'">All providers</button>'+
       '<button type="button" class="fbasis-btn fscope-btn'+(FS==="local"?" is-active":"")+'" data-fs="local" aria-pressed="'+(FS==="local")+'">Locally-rooted</button>'+
       '<span class="fbasis-note">'+(FS==="local"?("National-HQ specialists set aside \u2014 "+natNames+" \u2014 UK-wide delivery from a Tees Valley base"):"Every Tees Valley-based provider, national-HQ specialists included")+'</span>'+
     '</div>'+
     '<div class="kpis">'+
       kpi("England apprenticeship funding",gbp(engT),"paid to providers, "+fcyl(fly))+
       kpi("North East",gbp(neT),"providers based in the region, "+fcyl(fly))+
       kpi(tvLab,gbp(tvSc),(shEngSc!=null?shEngSc+"% of England":"")+(shNESc!=null?" \u00b7 "+shNESc+"% of the North East":"")+" \u00b7 "+fcyl(fly))+
       kpi("National-HQ providers",gbp(natT),(natPct!=null?natPct+"% of Tees Valley":"")+" \u00b7 "+commas(natList.length)+" UK-wide, HQ\u2019d here")+
       kpi("Tees Valley providers",commas(fprovLatest.length),"funded in "+fcyl(fly)+(fcov?(" \u00b7 "+fcov+"% region-matched"):""))+
     '</div>'+
     '<div class="grid">'+
       panel("c-fund-trend","Apprenticeship funding over time","Money paid to Tees Valley and North East providers each year. England is the national total above.",FUNDSRC)+
       panel("c-fund-share","Tees Valley\u2019s share of the pot","Tees Valley provider funding as a share of the North East and of England, over time.",FUNDSRC)+
       panel("c-fund-levy","Levy share of apprenticeship funding (England and North East)","The share of provider funding paid through the levy. The rest is non-levy funding, including apprentices carried over from earlier years.",FUNDSRC)+
     '</div>'+
     '<div class="maprow"><div class="panel wide"><h3>Tees Valley providers by funding, '+fcyl(fly)+'</h3><p class="sub">Apprenticeship money paid to each Tees Valley-based provider in '+fcyl(fly)+'. Levy and non-levy on hover.</p><div class="chart-host" id="c-fund-prov"></div><p class="src">Source: '+linkSrc(FUNDSRC)+'</p></div></div>'+
     '<div class="grid"><div class="panel wide"><h3>Top Tees Valley providers over time</h3><p class="sub">How the largest Tees Valley providers\u2019 apprenticeship funding has moved, '+fcyl(FY[0])+' onward.</p><div class="chart-host" id="c-fund-provtrend"></div><p class="src">Source: '+linkSrc(FUNDSRC)+'</p></div></div>';
  }

  host.innerHTML=
    (host.getAttribute("data-title")?'<h1>'+host.getAttribute("data-title")+'</h1>':'')+
    '<p class="lede">'+(host.getAttribute("data-lede")||('The current apprenticeship picture across the five Tees Valley authorities from '+SINCE+' onward — starts, achievements and participation, broken down by level, age, sex, ethnicity and sector subject area, each compared with the North East region (the DfE statistical region, which includes Tees Valley) and England. Figures are from the DfE Apprenticeships release; use the year selector to move through the series. Tees Valley is shown by default — use the borough key to focus an authority. Counts are rounded to the nearest 10.'))+'</p>'+
    '<div class="borkey" role="group" aria-label="Controls">'+
      '<span class="borkey-lab">Boroughs</span>'+
      '<button type="button" class="borchip'+(sel?"":" is-active")+'" data-bor="" aria-pressed="'+(sel?"false":"true")+'"><i style="background:'+laCol(TV)+'"></i>Tees Valley</button>'+
      BOR.map(function(b){var on=sel===b;return '<button type="button" class="borchip'+(on?" is-active":"")+'" data-bor="'+b+'" aria-pressed="'+(on?"true":"false")+'"><i style="background:'+laCol(b)+'"></i>'+b+'</button>';}).join("")+
      '<div class="yearsel-wrap">'+
        '<button type="button" class="yeartoggle" aria-haspopup="listbox" aria-expanded="false" title="Choose academic year">'+vicon("calendar",16)+'<span class="yeartoggle-lab">'+yl+(yi===YEARS.length-1?" · latest":"")+'</span>'+vicon("chevron-down",14)+'</button>'+
        '<div class="yearpop" role="dialog" aria-label="Choose academic year"><div class="yearpop-lab">Academic year</div>'+
          '<ul class="yearmenu" role="listbox">'+YEARS.map(function(lab,i){return {lab:lab,i:i};}).reverse().map(function(o){var on=o.i===yi;return '<li><button type="button" role="option" class="yritem'+(on?" is-active":"")+'" data-y="'+o.i+'" aria-selected="'+(on?"true":"false")+'">'+o.lab+(o.i===YEARS.length-1?' <span class="yritem-tag">latest</span>':'')+'</button></li>';}).join("")+'</ul>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="kpis">'+
      kpi(NM[SP]+" apprenticeship starts",commas(hl?hl.starts:null),(yoyTxt?yoyTxt+" · ":"")+(higherShare!=null?higherShare+"% at higher level":"")+" · "+yl)+
      kpi("Achievements",commas(hl?hl.achievements:null),"completed in "+yl)+
      kpi("Participation",commas(hl?hl.participation:null),"apprentices in learning, "+yl)+
      kpi("Achievement rate (England)",pctf(achY?achR[achY]:null),"national rate, "+(achY||"")+" · not published by borough")+
    '</div>'+
    '<div class="band"><h3>'+vicon("trending-up")+'Starts</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-starts","Apprenticeship starts by borough, "+yl,"How many apprenticeships began in each authority. Counts are learner-residence based.",SRC)+
      panel("c-trend","Starts over time","Apprenticeship starts for each borough and the Tees Valley total, "+SINCE+" onward; "+yl+" is marked.",SRCt)+
      panel("c-per1000","Starts per 1,000 residents, "+yl,"Starts against the working-age population, so boroughs compare fairly — with North East and England.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("layers")+'What they are doing</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-level","Starts by level, "+yl,"Intermediate, advanced and higher (including degree) apprenticeships — the mix has shifted up the levels.",SRC)+
      panel("c-age","Starts by age, "+yl,"Under 19, 19–24 and 25+ — apprenticeships are now mostly an adult route.",SRC)+
      panel("c-sex","Starts by sex, "+yl,"Female and male starts in each authority.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("users-round")+'Who and what — '+snap+' snapshot</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-eth","Starts by ethnicity, "+snap,"Ethnic group of apprentices. Borough-level detail is published for the latest year only.",SRC)+
      '<div class="panel"><h3>Top sector subject areas, '+snap+'</h3><p class="sub">What '+NM[SP]+' apprentices are training in — the ten largest subject areas by starts.</p><div class="chart-host" id="c-ssa"></div><p class="src">Source: '+linkSrc(SRC)+'</p></div>'+
    '</div>'+
    '<div class="band"><h3>'+vicon("map-pin")+'Where</h3><div class="rule"></div></div>'+
    '<div class="maprow">'+
      '<div class="panel wide"><h3>Starts per 1,000 residents across Tees Valley, '+yl+'</h3><p class="sub">Borough shading = apprenticeship starts per 1,000 residents. Darker is higher. Boundaries ONS LAD (GSS-keyed).</p>'+
        '<div class="mapwrap"><div class="chart-host" id="c-map"></div></div>'+
        '<div class="legend" id="map-leg"></div>'+
        '<p class="src">Source: '+linkSrc(SRC)+'. Boundaries '+linkSrc("ONS Local Authority Districts")+' (GSS-keyed).</p></div>'+
    '</div>'+
    '<div class="band"><h3>'+vicon("landmark")+'The wider system — England &amp; North East</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-ach","Achievement rate over time (England)","The share of apprentices who complete. Published nationally, not by borough.",SRC)+
      panel("c-levy","Levy vs non-levy starts (England and North East), "+yl,"Since 2017 larger employers fund apprenticeships through the apprenticeship levy. Share of starts in each area.",SRC)+
      '<div class="panel"><h3>By provider type (England and North East), '+yl+'</h3><p class="sub">Who delivers apprenticeship training \u2014 each provider type\u2019s share of starts.</p><div class="chart-host" id="c-prov"></div><p class="src">Source: '+linkSrc(SRC)+'</p></div>'+
      (LV0?panel("c-livevac","Live apprenticeship adverts, "+LV0.date,commas(LV0.tv)+" adverts open across Tees Valley. Bars show adverts per 100,000 working-age residents. England leaves out "+commas(LV0.nat)+" adverts with no fixed workplace."+LV0.extra,"Find an apprenticeship, counted weekly by RCVDA; population from DfE Apprenticeships"):"")+
      panel("c-vac","Apprenticeship vacancies (England)","Vacancies and adverts posted on the national Find an apprenticeship service. Complete academic years only.",SRC)+
    '</div>'+
    FUND+'<div class="foot">'+vicon("database",16)+'<div><b>A living dashboard.</b> Figures are read from the open-data repo <a href="https://github.com/rcvda/tees-valley-apprenticeships" target="_blank" rel="noopener">rcvda/tees-valley-apprenticeships</a> and refresh as new DfE releases are folded in. Underlying DfE data under the Open Government Licence v3.0; compiled by RCVDA (data CC BY 4.0).</div></div>';

  barChart(host.querySelector("#c-starts"),{areas:BOR,val:hfield(D,"starts",yl,BOR),unit:"starts"});
  lineChart(host.querySelector("#c-trend"),{labels:TLAB,zero:true,unit:"starts",markIdx:TLAB.indexOf(yl),series:BORTV.map(function(a){
    return{label:NM[a],color:(a===TV?areaCol(TV):laCol(a)),values:TLAB.map(function(yy){return D.starts_trend[a]?D.starts_trend[a][yy]:null;})};})});
  barChart(host.querySelector("#c-per1000"),{areas:AREAS,val:per1000Map(D,yl,AREAS),num:per1000Cnt(D,yl,AREAS),den:(function(){var m={};AREAS.forEach(function(a){var r=D.per_capita[a]&&D.per_capita[a][yl];m[a]=r?r.population:null;});return m;})(),unit:"starts",denunit:"residents",vsuffix:""});
  var LV=["Intermediate","Advanced","Higher"];
  stackBar(host.querySelector("#c-level"),{areas:BORTV,totals:hfield(D,"starts",yl,BORTV),segs:LV.map(function(l,i){return{label:l,color:af(i),vals:catMap(D.by_level,l,yl,BORTV)};})});
  var AG=["Under 19","19-24","25+"];
  stackBar(host.querySelector("#c-age"),{areas:BORTV,totals:hfield(D,"starts",yl,BORTV),segs:AG.map(function(l,i){return{label:l,color:af([1,3,4][i]),vals:catMap(D.by_age,l,yl,BORTV)};})});
  var SXl=["Female","Male"];
  stackBar(host.querySelector("#c-sex"),{areas:BORTV,totals:hfield(D,"starts",yl,BORTV),segs:SXl.map(function(l,i){return{label:l,color:af(i),vals:catMap(D.by_sex,l,yl,BORTV)};})});

  var eth=D.ethnicity||{}, ethKeys=Object.keys(eth[TV]||{});
  stackBar(host.querySelector("#c-eth"),{areas:BORTV,segs:ethKeys.map(function(k,i){var m={};BORTV.forEach(function(a){m[a]=eth[a]?eth[a][k]:null;});return{label:k,color:af(i%6),vals:m};})});

  // SSA — ranked horizontal bars for the spotlight area
  var ssa=(D.ssa&&D.ssa[SP])||{}, ssaArr=Object.keys(ssa).map(function(k){return[k,ssa[k]];}).sort(function(a,b){return (b[1]||0)-(a[1]||0);}).slice(0,10);
  var ssaHost=host.querySelector("#c-ssa"),ssaMax=ssaArr.length?ssaArr[0][1]:1;
  ssaHost.innerHTML='<div class="hbars">'+ssaArr.map(function(r){var w=ssaMax?Math.round((r[1]||0)/ssaMax*100):0;
    return '<div class="hbar"><span class="hbar-l">'+r[0]+'</span><span class="hbar-t"><span class="hbar-f" style="width:'+w+'%;background:'+af(0)+'"></span></span><span class="hbar-v">'+commas(r[1])+'</span></div>';}).join("")+'</div>';

  choropleth(host.querySelector("#c-map"),geo,per1000Map(D,yl,BOR),per1000Cnt(D,yl,BOR),sel);
  host.querySelector("#map-leg").innerHTML='<span><i style="background:linear-gradient(90deg,'+DRAMP.join(",")+');border-radius:2px;width:120px;height:11px;display:inline-block"></i> Lower → higher</span>';

  if(achR){var ay=Object.keys(achR).sort();lineChart(host.querySelector("#c-ach"),{labels:ay,pct:true,zero:false,series:[{label:"England achievement rate",color:af(1),values:ay.map(function(k){return achR[k];})}]});}
  else emptyPanel(host.querySelector("#c-ach"),"No data");
  var levy=D.context.levy&&D.context.levy[ENG]&&D.context.levy[ENG][yl];
  var ctxAreas=function(k){return [ENG,NE].filter(function(a){return D.context[k]&&D.context[k][a]&&D.context[k][a][yl];});};
  if(levy){var lk=Object.keys(levy),lA=ctxAreas("levy");stackBar(host.querySelector("#c-levy"),{areas:lA,nodim:true,pct:true,segs:lk.map(function(k,i){var m={};lA.forEach(function(a){m[a]=D.context.levy[a][yl][k];});return{label:(k.indexOf("levy")>=0?"Levy-funded":"Non-levy"),color:af(i),vals:m};})});}
  else emptyPanel(host.querySelector("#c-levy"),"No data");
  var prov=(D.context.provider&&D.context.provider[ENG]&&D.context.provider[ENG][yl])||{};
  var pA=ctxAreas("provider"),pk=Object.keys(prov).filter(function(k){return prov[k]>0;}).sort(function(a,b){return prov[b]-prov[a];});
  if(pk.length){
    var pv=function(a,k){return D.context.provider[a][yl][k]||0;},pTail=pk.slice(3);
    var pSegs=pk.slice(0,3).map(function(k,i){var m={};pA.forEach(function(a){m[a]=pv(a,k);});return{label:k,color:af(i),vals:m};});
    if(pTail.length){var tm={},tn={};pA.forEach(function(a){tm[a]=pTail.reduce(function(t,k){return t+pv(a,k);},0);tn[a]=pTail.map(function(k){return k+" "+commas(pv(a,k));}).join(" \u00b7 ");});pSegs.push({label:"Smaller types combined",color:af(3),vals:tm,note:tn});}
    stackBar(host.querySelector("#c-prov"),{areas:pA,nodim:true,pct:true,segs:pSegs});
  }else emptyPanel(host.querySelector("#c-prov"),"No data");
  if(LV0)barChart(host.querySelector("#c-livevac"),{areas:BORTV.concat([NE,ENG]),val:LV0.val,num:LV0.num,den:LV0.den,unit:"adverts",denunit:"residents",vsuffix:" per 100,000"});
  var vac=D.context.vacancies&&D.context.vacancies[ENG];
  if(vac){var vy=Object.keys(vac).sort();lineChart(host.querySelector("#c-vac"),{labels:vy,zero:true,series:[{label:"Adverts",color:af(3),values:vy.map(function(k){return vac[k].adverts;})},{label:"Vacancies",color:af(0),values:vy.map(function(k){return vac[k].vacancies;})}]});}
  else emptyPanel(host.querySelector("#c-vac"),"No data");
  if(PF){
    var FS=host._fscope||"all";
    var _nhq=natHqSet(PF),isNat=function(uk){return _nhq.indexOf(uk)>=0;};
    function tvYr(y){var b=fTV[y].total;return FS==="local"?(b-natHqSum(PF,FB,y)):b;}
    var tvLab2=FS==="local"?"Tees Valley (local)":"Tees Valley";
    lineChart(host.querySelector("#c-fund-trend"),{labels:FY,zero:true,noBorDim:true,fmtAxis:gbp,fmtTip:gbp,series:[
      {label:tvLab2,color:areaCol(TV),values:FY.map(function(y){return tvYr(y);})},
      {label:"North East",color:areaCol(NE),values:FY.map(function(y){return fNE[y].total;})}]});
    lineChart(host.querySelector("#c-fund-share"),{labels:FY,pct:true,zero:true,noBorDim:true,series:[
      {label:"% of England",color:af(0),values:FY.map(function(y){return fEng[y].total?Math.round(tvYr(y)/fEng[y].total*1000)/10:null;})},
      {label:"% of North East",color:af(1),values:FY.map(function(y){return fNE[y].total?Math.round(tvYr(y)/fNE[y].total*1000)/10:null;})}]});
    var LY=FY.filter(function(y){return fEng[y].levy>0;});
    lineChart(host.querySelector("#c-fund-levy"),{labels:LY,pct:true,zero:true,noBorDim:true,fmtCnt:gbp,series:[[ENG,fEng],[NE,fNE]].map(function(q){return{label:q[0],color:areaCol(q[0]),values:LY.map(function(y){return q[1][y].total?Math.round(q[1][y].levy/q[1][y].total*1000)/10:null;}),counts:LY.map(function(y){return q[1][y].levy;}),dens:LY.map(function(y){return q[1][y].total;})};})});
    var _ph=host.querySelector("#c-fund-prov");
    if(_ph){var _mx=fprovLatest.length?fprovLatest[0].total:1;
      _ph.innerHTML='<div class="hbars hbars-wide">'+fprovLatest.map(function(p){var w=_mx>0?Math.round(p.total/_mx*100):0;
        return '<div class="hbar" title="Levy '+gbp(p.levy)+' \u00b7 Non-levy '+gbp(p.nonlevy)+(p.other?(" \u00b7 Carry-in "+gbp(p.other)):"")+'"><span class="hbar-l">'+provName(p.name,p.ukprn)+(isNat(p.ukprn)?' <span class="prov-tag">'+NATTAG+'</span>':'')+'</span><span class="hbar-t"><span class="hbar-f" style="width:'+w+'%;background:'+af(0)+'"></span></span><span class="hbar-v">'+gbp(p.total)+'</span></div>';}).join("")+'</div>';}
    var _agg={};FY.forEach(function(y){(PF.tv_providers[FB][y]||[]).forEach(function(p){var e=_agg[p.ukprn]=_agg[p.ukprn]||{name:p.name,uk:p.ukprn,yv:{}};e.name=p.name;e.uk=p.ukprn;e.yv[y]=p.total;});});
    var _top=Object.keys(_agg).map(function(k){return _agg[k];}).sort(function(a,b){return (b.yv[fly]||0)-(a.yv[fly]||0);}).slice(0,6);
    lineChart(host.querySelector("#c-fund-provtrend"),{labels:FY,zero:true,noBorDim:true,fmtAxis:gbp,fmtTip:gbp,series:_top.map(function(pr,i){return {label:provName(pr.name,pr.uk),color:af(i%6),values:FY.map(function(y){return pr.yv[y]!=null?pr.yv[y]:null;})};})});
  }
}

function boot(host){
  var src=host.getAttribute("data-src"),fb=host.getAttribute("data-fallback"),gsrc=host.getAttribute("data-geo"),gfb=host.getAttribute("data-geo-fallback");
  host.innerHTML='<div class="loading">Loading…</div>';
  function closeYear(){var w=host.querySelector(".yearsel-wrap.is-open");if(w){w.classList.remove("is-open");var t=w.querySelector(".yeartoggle");if(t)t.setAttribute("aria-expanded","false");}}
  host.addEventListener("click",function(e){
    var yt=e.target.closest(".yeartoggle");
    if(yt){e.stopPropagation();var w=yt.closest(".yearsel-wrap");var open=w.classList.toggle("is-open");yt.setAttribute("aria-expanded",open?"true":"false");if(open){var a=w.querySelector(".yritem.is-active");if(a)a.scrollIntoView({block:"nearest"});}return;}
    var yi2=e.target.closest(".yritem");
    if(yi2){var yi=parseInt(yi2.getAttribute("data-y"),10);closeYear();if(!isNaN(yi)&&yi!==host._yr){host._yr=yi;if(host._redraw)host._redraw();}return;}
    var fsb=e.target.closest(".fscope-btn");if(fsb){var ns=fsb.getAttribute("data-fs");if(ns&&ns!==host._fscope){host._fscope=ns;if(host._redraw)host._redraw();}return;}
    var fbb=e.target.closest(".fbasis-btn");if(fbb){var nb=fbb.getAttribute("data-fb");if(nb&&nb!==host._fbasis){host._fbasis=nb;if(host._redraw)host._redraw();}return;}
    var b=e.target.closest(".borkey .borchip");if(!b)return;var v=b.getAttribute("data-bor")||null;host._sel=(v&&host._sel!==v)?v:null;if(host._redraw)host._redraw();
  });
  document.addEventListener("click",function(e){var w=host.querySelector(".yearsel-wrap.is-open");if(w&&!w.contains(e.target))closeYear();});
  var vsrc=/apprenticeships-data\.json/.test(src||"")?src.replace("apprenticeships-data.json","vacancies-live.json"):"";
  Promise.all([loadJSON(src,fb),loadJSON(gsrc,gfb),vsrc?loadJSON(vsrc,"").catch(function(){return null;}):null]).then(function(res){
    var D=res[0],geo=res[1];host._vac=res[2];
    if(host._sel===undefined)host._sel=null;
    if(host._yr===undefined)host._yr=null;
    if(host._fbasis===undefined)host._fbasis=(D.provider_funding&&D.provider_funding.basis_default)||"adjusted";
    if(host._fscope===undefined)host._fscope="all";
    var draw=function(){render(host,D,geo);};
    draw();host._redraw=draw;
    var mo=new MutationObserver(function(){if(host._redraw)host._redraw();});
    mo.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    if("ResizeObserver" in window){var _w=0,_raf=0;new ResizeObserver(function(en){var w=en&&en[0]?Math.round(en[0].contentRect.width):0;if(w===_w)return;_w=w;if(_raf)return;_raf=requestAnimationFrame(function(){_raf=0;if(host._redraw)host._redraw();});}).observe(host);}
  }).catch(function(){host.innerHTML='<div class="loading">Could not load the dashboard data.</div>';});
}
function init(){var hs=document.querySelectorAll(".rcvda-ap");for(var i=0;i<hs.length;i++)boot(hs[i]);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
