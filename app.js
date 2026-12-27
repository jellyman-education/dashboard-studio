"use strict";
const $=id=>document.getElementById(id), canvas=$("canvas"), ctx=canvas.getContext("2d"), clamp=(n,a,b)=>Math.min(Math.max(n,a),b), copy=o=>JSON.parse(JSON.stringify(o));
const themes=[
{name:"Midnight",bg:"#111c32",cell:"#25354f",filter:"#263a49",title:"#eef6ff",accent:"#79c6e9",radius:24,style:0,art:"orbit"},
{name:"Corporate",bg:"#e7edf4",cell:"#ffffff",filter:"#cdd8e3",title:"#19354e",accent:"#2873a4",radius:12,style:1,art:"none"},
{name:"Editorial",bg:"#e9dfcd",cell:"#faf4e9",filter:"#d3c5ae",title:"#3e2820",accent:"#a45b38",radius:9,style:2,art:"dunes"},
{name:"Neon",bg:"#111128",cell:"#292643",filter:"#2b3249",title:"#e5e3ff",accent:"#9f8bff",radius:20,style:3,art:"aurora"},
{name:"Forest",bg:"#142c27",cell:"#29493e",filter:"#354c43",title:"#d8f6e2",accent:"#91c9a0",radius:26,style:4,art:"horizon"},
{name:"Motorsport",bg:"#29191d",cell:"#473238",filter:"#493c40",title:"#fff3e9",accent:"#f3a36e",radius:8,style:5,art:"speed"},
{name:"Minimal",bg:"#f1f2f4",cell:"#ffffff",filter:"#e0e4e8",title:"#202633",accent:"#66778c",radius:0,style:6,art:"none"},
{name:"Ocean",bg:"#0d2b40",cell:"#24465c",filter:"#2c4955",title:"#e4f9ff",accent:"#71d9d0",radius:32,style:7,art:"waves"}
];
const styles=[
{name:"Modern",font:"system-ui",weight:750,letter:0},
{name:"Executive",font:"Arial",weight:700,letter:0},
{name:"Editorial",font:"Georgia",weight:700,letter:-1},
{name:"Futuristic",font:"monospace",weight:800,upper:true,letter:3},
{name:"Classic",font:"Georgia",weight:400,italic:true,letter:0},
{name:"Sport",font:"Impact, Arial Black, sans-serif",weight:900,italic:true,upper:true,letter:1},
{name:"Minimal",font:"Arial",weight:300,letter:1},
{name:"Wide",font:"system-ui",weight:600,upper:true,letter:5},
{name:"Typewriter",font:"Courier New",weight:700,letter:0},
{name:"Outline",font:"Arial Black, Arial",weight:900,upper:true,outline:true,letter:1},
{name:"Art Deco",font:"Georgia, serif",weight:400,upper:true,letter:4,effect:"rule"},
{name:"Condensed",font:"Impact, Arial Narrow, sans-serif",weight:900,upper:true,letter:-1},
{name:"Luxury",font:"Baskerville, Georgia, serif",weight:400,italic:true,letter:2,effect:"shadow"},
{name:"Gradient",font:"system-ui",weight:900,letter:-1,effect:"gradient"},
{name:"Blueprint",font:"Courier New, monospace",weight:400,upper:true,letter:2,effect:"rule"},
{name:"Retro",font:"Georgia, serif",weight:900,italic:true,letter:-1,effect:"offset"},
{name:"Neon",font:"Arial, sans-serif",weight:800,upper:true,letter:3,effect:"glow"},
{name:"Block",font:"Arial Black, Arial, sans-serif",weight:900,upper:true,letter:0,effect:"block"},
{name:"Handwritten",font:"Comic Sans MS, cursive",weight:700,italic:true,letter:0},
{name:"Cinema",font:"Georgia, serif",weight:700,upper:true,letter:6,effect:"shadow"},
{name:"Soft rounded",font:"Trebuchet MS, sans-serif",weight:700,letter:0},
{name:"Underline",font:"system-ui",weight:800,letter:0,effect:"rule"},
{name:"Double stroke",font:"Arial Black, Arial",weight:900,upper:true,letter:2,effect:"double"},
{name:"Terminal",font:"monospace",weight:500,letter:1,effect:"rule"}
];
const arts=[["art01", "Executive Navy"], ["art02", "White Architecture"], ["art03", "Cosmic Horizon"], ["art04", "Cyberpunk City"], ["art05", "Vintage Motorsport"], ["art06", "Black & Gold Marble"], ["art07", "Emerald Forest"], ["art08", "Ocean Depths"], ["art09", "Desert Dunes"], ["art10", "Engineering Blueprint"], ["art11", "Vintage Editorial"], ["art12", "Art Deco"], ["art13", "Frosted Glass"], ["art14", "Retro Synthwave"], ["art15", "Industrial Steel"], ["art16", "Japanese Zen"], ["art17", "Sports Arena"], ["art18", "Soft Pastel"], ["art19", "Topographic"], ["art20", "Abstract Expressionism"], ["art21", "Arctic Glacier"], ["art22", "Monochrome City"], ["art23", "Tropical Botanic"], ["art24", "Alpine Lake"], ["art25", "Mediterranean"], ["art26", "Burgundy Velvet"], ["art27", "Sunset Clouds"], ["art28", "Sci-Fi Architecture"], ["art29", "Coastal Shoreline"], ["art30", "Charcoal Geometry"], ["art31", "Terracotta"], ["art32", "Cherry Blossom"], ["art33", "Patchwork Farmland"], ["art34", "City Lights"], ["art35", "Rainforest Waterfall"], ["art36", "Volcanic Earth"], ["art37", "Midnight Ocean"], ["art38", "Watercolour Sky"], ["art39", "Geometric Modernism"], ["art40", "Natural Linen"]];
const patternNames=["Carbon Fibre","Teal Contours","Paper Geometry","Black Gold Lines","Rose Art Deco","Emerald Grid","Woven Herringbone","Violet Flow","Blue Honeycomb","Ivory Ripples","Graphite Speckle","Sage Arcs","Slate Circles","Midnight Matrix","White Marble","Terracotta Waves","Charcoal Folds","Lavender Grid","Burgundy Fan","Silver Facets"];
const patterns=patternNames.map((name,i)=>["pattern"+String(i+1).padStart(2,"0"),name]);
let artCategory="image";
let S={w:1600,h:900,theme:0,bg:"#111c32",art:"art01",artOpacity:100,upload:null,defaults:{color:"#25354f",opacity:80,radius:24},title:{text:"Your Dashboard",x:40,y:30,size:62,color:"#eef6ff",style:0,on:true,center:false},cells:[],snap:true,grid:true,step:20};
let selected=null, preview=false, history=[],future=[],drag=null,img=null,uid=1,toastTimer,artCache={};
function save(){history.push(copy(S));if(history.length>80)history.shift();future=[];buttons();}
function buttons(){$("undo").disabled=!history.length;$("redo").disabled=!future.length;}
function restore(state){S=state;gridBaseline=null;selected=null;setUpload();refresh();}
function notify(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2200);}
function snap(n){return S.snap?Math.round(n/S.step)*S.step:Math.round(n);}
function floorGrid(n){return S.snap?Math.floor(n/S.step)*S.step:Math.floor(n)}
function boxGrid(o,source=o,force=false){
 if(!S.snap&&!force)return;
 const q=S.step, maxX=Math.floor(S.w/q)*q,maxY=Math.floor(S.h/q)*q;
 let minW=Math.min(q,maxX),minH=Math.min(q,maxY);
 let x=clamp(Math.round(source.x/q)*q,0,maxX-minW),y=clamp(Math.round(source.y/q)*q,0,maxY-minH);
 let r=clamp(Math.round((source.x+source.w)/q)*q,x+minW,maxX),b=clamp(Math.round((source.y+source.h)/q)*q,y+minH,maxY);
 Object.assign(o,{x,y,w:r-x,h:b-y});
}
function realign(source=S.cells,force=false){
 if(!S.snap&&!force)return;
 const q=S.step,original=source.map(o=>({...o}));
 function axis(pos,size,limit){let edges=[...new Set(original.flatMap(o=>[o[pos],o[pos]+o[size]]))].sort((a,b)=>a-b),max=Math.floor(limit/q);if(edges.length>max+1)return null;let map=new Map(),last=-1;edges.forEach((e,i)=>{let slot=clamp(Math.round(e/q),last+1,max-(edges.length-1-i));map.set(e,slot*q);last=slot});return map}
 const xs=axis("x","w",S.w),ys=axis("y","h",S.h);
 S.cells.forEach((o,i)=>{let a=original[i]||o;boxGrid(o,a,force);if(xs){o.x=xs.get(a.x);o.w=xs.get(a.x+a.w)-o.x}if(ys){o.y=ys.get(a.y);o.h=ys.get(a.y+a.h)-o.y}});
}
let gridBaseline=null;
function setGridSpacing(v){if(!gridBaseline)gridBaseline=S.cells.map(o=>({...o}));S.step=+v;realign(gridBaseline,true)}

function roundRect(c,x,y,w,h,r){r=clamp(r,0,Math.min(w,h)/2);c.beginPath();c.roundRect(x,y,w,h,r);c.closePath();}
function rgb(hex){return [parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)]}
function rgba(hex,a){return "rgba("+rgb(hex).join(",")+","+a+")"}
// Backgrounds are original, text-free artwork, not tied to any palette.
let cyberArtwork=null;
const sheets=Array.from({length:5},(_,i)=>{let image=new Image();image.onload=()=>{for(const c of document.querySelectorAll("canvas[data-sheet='"+i+"']"))drawArtwork(c.getContext("2d"),c.width,c.height,c.dataset.art);render()};image.src="artwork/sheet-"+(i+1)+".webp";return image});
const patternSheets=Array.from({length:2},(_,i)=>{let image=new Image();image.onload=()=>{document.querySelectorAll("canvas[data-sheet='p"+i+"']").forEach(c=>drawArtwork(c.getContext("2d"),c.width,c.height,c.dataset.art));render()};image.src="artwork/pattern-"+(i+1)+".webp";return image});
function drawArtwork(c,w,h,id){
 const pi=patterns.findIndex(a=>a[0]===id);
 if(pi>=0){const im=patternSheets[Math.floor(pi/10)];if(!im?.complete||!im.naturalWidth)return;const n=pi%10,tw=im.naturalWidth/2,th=im.naturalHeight/5,sw=tw-4,sh=th-4;let cw=Math.min(sw,sh*w/h),ch=Math.min(sh,sw*h/w);c.drawImage(im,(n%2)*tw+2+(sw-cw)/2,Math.floor(n/2)*th+2+(sh-ch)/2,cw,ch,0,0,w,h);return;}
 const index=arts.findIndex(a=>a[0]===id);if(index<0)return;const image=sheets[Math.floor(index/8)];if(!image||!image.complete||!image.naturalWidth)return;
 if(id==="art04"){if(!cyberArtwork?.complete||!cyberArtwork.naturalWidth)return;let iw=cyberArtwork.naturalWidth,ih=cyberArtwork.naturalHeight,cw=Math.min(iw,ih*w/h),ch=Math.min(ih,iw*h/w);c.drawImage(cyberArtwork,(iw-cw)/2,(ih-ch)/2,cw,ch,0,0,w,h);return;}
 const n=index%8,tw=image.naturalWidth/2,th=image.naturalHeight/4;
 // Inset slightly to avoid adjacent tiles' edges.
 const inset=2,sx=(n%2)*tw+inset,sy=Math.floor(n/2)*th+inset,sw=tw-2*inset,sh=th-2*inset;
 let cropW=sw,cropH=sh;if(sw/sh>w/h)cropW=sh*w/h;else cropH=sw*h/w;
 c.drawImage(image,sx+(sw-cropW)/2,sy+(sh-cropH)/2,cropW,cropH,0,0,w,h);
}
function font(t){const s=styles[t.style];return (s.italic?"italic ":"")+s.weight+" "+t.size+"px "+s.font}
function titleStr(t){return styles[t.style].upper?t.text.toUpperCase():t.text}
function titleBounds(c,t){c.font=font(t);let text=titleStr(t), letter=styles[t.style].letter;c.letterSpacing=letter+"px";let width=c.measureText(text).width;return {x:t.center?t.x-width/2:t.x,y:t.y,w:width,h:t.size*1.25}}
function drawTitle(c,t){if(!t.on||!t.text)return;
 const st=styles[t.style],str=titleStr(t),b=titleBounds(c,t);c.save();c.font=font(t);c.letterSpacing=st.letter+"px";c.textBaseline="top";c.textAlign=t.center?"center":"left";c.fillStyle=t.color;c.strokeStyle=t.color;c.lineWidth=Math.max(1,t.size*.025);
 if(st.effect==="gradient"){let g=c.createLinearGradient(0,t.y,0,t.y+t.size);g.addColorStop(0,"#ffffff");g.addColorStop(1,t.color);c.fillStyle=g}
 if(st.effect==="shadow"||st.effect==="glow"){c.shadowColor=st.effect==="glow"?t.color:"#000a";c.shadowBlur=t.size*.18;c.shadowOffsetY=st.effect==="shadow"?t.size*.08:0}
 if(st.effect==="offset"){c.fillStyle=rgba(t.color,.45);c.fillText(str,t.x+t.size*.065,t.y+t.size*.065);c.fillStyle=t.color}
 if(st.effect==="block"){roundRect(c,b.x-t.size*.11,b.y-t.size*.05,b.w+t.size*.22,b.h,t.size*.07);c.fillStyle=rgba(t.color,.2);c.fill();c.fillStyle=t.color}
 if(st.outline)c.strokeText(str,t.x,t.y);else if(st.effect==="double"){c.strokeStyle=rgba(t.color,.35);c.lineWidth=t.size*.12;c.strokeText(str,t.x,t.y);c.fillStyle=t.color;c.fillText(str,t.x,t.y)}else c.fillText(str,t.x,t.y);
 if(st.effect==="rule"){c.shadowBlur=0;c.fillStyle=t.color;c.fillRect(b.x,b.y+t.size*1.15,b.w,Math.max(2,t.size*.035))}c.restore()
}
function render(edit=true, target=canvas){
 const c=target.getContext("2d");if(target.width!==S.w||target.height!==S.h){target.width=S.w;target.height=S.h}
 c.clearRect(0,0,S.w,S.h);c.fillStyle=S.bg;c.fillRect(0,0,S.w,S.h);
 c.save();c.globalAlpha=S.artOpacity/100;if(S.art==="upload"&&img&&img.complete&&img.naturalWidth){let z=Math.max(S.w/img.width,S.h/img.height),w=img.width*z,h=img.height*z;c.drawImage(img,(S.w-w)/2,(S.h-h)/2,w,h)}else if(S.art!=="none")drawArtwork(c,S.w,S.h,S.art);c.restore();
 for(const o of S.cells){roundRect(c,o.x,o.y,o.w,o.h,o.radius);c.fillStyle=rgba(o.color,o.opacity/100);c.fill();c.save();roundRect(c,o.x,o.y,o.w,o.h,o.radius);c.clip();for(const i of o.icons||[]){let b=iconBounds(o,i);paintIcon(c,i.symbol,b.x,b.y,b.w,i.color,i.opacity)}c.restore();}
 drawTitle(c,S.title);
 if(edit&&!preview){if(S.grid){c.save();c.fillStyle="rgba(210,231,255,.23)";const d=Math.max(1,S.w/1300);const step=S.step*Math.max(1,Math.ceil(S.w/700/S.step));for(let x=step;x<S.w;x+=step)for(let y=step;y<S.h;y+=step)c.fillRect(x,y,d,d);c.restore()}
 let chosen=selectedIcon();let o=selected==="title"?titleBounds(c,S.title):chosen?iconBounds(chosen.cell,chosen.icon):S.cells.find(x=>x.id===selected);
 if(o){let scale=canvas.width/Math.max(1,canvas.clientWidth),line=1.5*scale; c.strokeStyle="#a4e4c9";c.lineWidth=line;c.strokeRect(o.x,o.y,o.w,o.h);if(selected!=="title"&&!chosen){c.fillStyle="#a4e4c9";for(const [x,y] of [[o.x,o.y],[o.x+o.w,o.y],[o.x,o.y+o.h],[o.x+o.w,o.y+o.h]]) c.fillRect(x-4*scale,y-4*scale,8*scale,8*scale);}}}
}
function fit(){const stage=$("stage"), css=getComputedStyle(stage), aw=Math.max(100,stage.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)),ah=Math.max(100,stage.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom));const z=Math.min(aw/S.w,ah/S.h);canvas.style.width=Math.floor(S.w*z)+"px";canvas.style.height=Math.floor(S.h*z)+"px";render();}
function createCell(type,x,y,w,h){const d=S.defaults;return {id:uid++,type,x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h),color:type==="filter"?themes[S.theme].filter:d.color,opacity:d.opacity,radius:d.radius,icons:[]}}
function preset(name){
 if(name==="blank"){S.cells=[];selected=null;return}
 const layout=LAYOUTS.find(a=>a.id===name)||LAYOUTS[0],W=S.w,H=S.h,q=S.snap?S.step:1;
 const qround=n=>Math.round(n/q)*q, maxX=Math.floor(W/q)*q,maxY=Math.floor(H/q)*q;
 let m=Math.min(q*2,Math.floor(Math.min(W,H)*.07/q)*q),g=Math.max(q,qround(W*.0125));
 let top=Math.max(m,qround(S.title.on?Math.min(H*.3,Math.max(H*.148,S.title.y+S.title.size*1.25+g)):m));
 let right=Math.max(m+q,maxX-m),bottom=Math.max(top+q,maxY-m),aw=right-m,ah=bottom-top;
 // For very small canvases or coarse grids, reduce gutters rather than overlap.
 if(aw<q*12||ah<q*8)g=0;
 function edge(k,units,start,length){return qround(start+k/units*length)}
 S.cells=layout.cells.map(t=>{let x=edge(t.x,12,m,aw),y=edge(t.y,8,top,ah),r=edge(t.x+t.w,12,m,aw)-(t.x+t.w<12-.001?g:0),b=edge(t.y+t.h,8,top,ah)-(t.y+t.h<8-.001?g:0);return createCell(t.type,clamp(x,0,maxX-q),clamp(y,0,maxY-q),Math.max(q,r-x),Math.max(q,b-y))});
 // If spacing is too coarse for a layout, maintain the visual arrangement on a finer exact grid.
 const clash=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 if(S.cells.some((a,i)=>S.cells.slice(i+1).some(b=>clash(a,b)))||S.cells.some(o=>o.x+o.w>W||o.y+o.h>H)){
  let margin=Math.round(Math.min(W,H)*.035),top2=Math.max(margin,Math.round(H*.16)),g2=Math.max(2,Math.round(W*.01)),ww=W-margin*2,hh=H-top2-margin;
  S.cells=layout.cells.map(t=>createCell(t.type,margin+t.x/12*ww,top2+t.y/8*hh,t.w/12*ww-(t.x+t.w<12-.001?g2:0),t.h/8*hh-(t.y+t.h<8-.001?g2:0)));
  if(S.snap){S.step=5;realign();}
 }
 selected=null;
}
function addTile(type,x,y){if(preview){notify("Switch to Edit canvas to add cells");return}save();const sizes={primary:[.40,.38],secondary:[.28,.27],kpi:[.22,.15],filter:[.16,.54]},[ww,hh]=sizes[type],w=Math.min(S.w,snap(S.w*ww)),h=Math.min(S.h,snap(S.h*hh));let o=createCell(type,clamp(snap(x??(S.w-w)/2),0,S.w-w),clamp(snap(y??(S.h-h)/2),0,S.h-h),w,h);boxGrid(o);S.cells.push(o);selected=o.id;refresh();notify("Cell added")}
function iconBounds(cell,i){const size=Math.max(1,Math.min(i.size,cell.w,cell.h));const pad=Math.min(16,Math.max(0,(Math.min(cell.w,cell.h)-size)/2));return{x:i.anchor==="top-left"?cell.x+pad:clamp(cell.x+i.rx*cell.w-size/2,cell.x,cell.x+cell.w-size),y:i.anchor==="top-left"?cell.y+pad:clamp(cell.y+i.ry*cell.h-size/2,cell.y,cell.y+cell.h-size),w:size,h:size}}
function selectedIcon(){for(const cell of S.cells){let icon=(cell.icons||[]).find(i=>i.id===selected);if(icon)return {cell,icon}}return null}
function targetCell(p){return [...S.cells].reverse().find(o=>p.x>=o.x&&p.x<=o.x+o.w&&p.y>=o.y&&p.y<=o.y+o.h)}
function addIcon(symbol,p){if(preview){notify("Switch to Edit canvas to add icons");return}let cell=p?targetCell(p):selectedCell()||selectedIcon()?.cell;if(!cell){notify("Select a cell or drop the icon directly onto one");return}save();let size=Math.min(56,Math.round(Math.min(cell.w,cell.h)*.35));let i={id:"icon-"+uid++,symbol:+symbol,anchor:"top-left",rx:Math.min(.5,(size/2+16)/cell.w),ry:Math.min(.5,(size/2+16)/cell.h),size,color:ICONS[symbol].accent,opacity:100};(cell.icons??=[]).push(i);selected=i.id;refresh();notify(ICONS[symbol].name+" added")}
let lastSelected=null;
function updateInspector(){let o=S.cells.find(x=>x.id===selected),chosen=selectedIcon();if(lastSelected!==selected){let section=$("inspectorSection"),right=document.querySelector(".right");if(o||chosen){right.prepend(section);right.scrollTop=0}else{right.append(section);if(selected==="title")right.scrollTop=0}lastSelected=selected;}$("emptySelection").hidden=!!o||!!chosen||selected==="title";$("cellInspector").hidden=!o;$("titleInspector").hidden=selected!=="title";$("iconInspector").hidden=!chosen;if(chosen){let i=chosen.icon;$("iconName").textContent=ICONS[i.symbol].name;$("iconColor").value=i.color;$("iconSize").value=i.size;$("iconSizeVal").textContent=i.size+" px";$("iconOpacity").value=i.opacity;$("iconOpacityVal").textContent=i.opacity+"%";}if(o){$("selectedName").textContent=({primary:"Primary cell",secondary:"Secondary cell",kpi:"KPI card",filter:"Filter panel"})[o.type];for(const [id,k] of [["cellX","x"],["cellY","y"],["cellW","w"],["cellH","h"],["cellColor","color"],["cellOpacity","opacity"],["cellRadius","radius"]])$(id).value=k==="color"?o[k]:Math.round(o[k]);$("cellOpacityVal").textContent=o.opacity+"%";$("cellRadiusVal").textContent=o.radius+" px"}}
function refresh(){let r=S.w+","+S.h;$("ratio").value=[...$("ratio").options].some(o=>o.value===r)?r:"custom";$("width").value=S.w;$("height").value=S.h;$("sizeLabel").textContent=S.w+" × "+S.h+" px";$("snap").checked=S.snap;$("grid").checked=S.grid;$("gridSize").value=S.step;$("gridvalue").textContent=S.step+" px";$("bgColor").value=S.bg;$("bgOpacity").value=S.artOpacity;$("bgOpacityVal").textContent=S.artOpacity+"%";$("titleText").value=S.title.text;$("titleOn").checked=S.title.on;$("titleSize").value=S.title.size;$("titleSizeVal").textContent=S.title.size+" px";$("titleColor").value=S.title.color;$("defaultColor").value=S.defaults.color;$("defaultOpacity").value=S.defaults.opacity;$("defaultOpacityVal").textContent=S.defaults.opacity+"%";$("defaultRadius").value=S.defaults.radius;$("defaultRadiusVal").textContent=S.defaults.radius+" px";$("count").textContent=S.cells.length+" cells";$("canvasStatus").textContent=preview?"Clean export preview":selected===null?"Select or drag an element to edit":selected==="title"?"Title selected":selectedIcon()?"Icon selected · drag to reposition":"Drag to move · corner handles to resize";document.querySelectorAll("[data-theme]").forEach(b=>b.classList.toggle("active",+b.dataset.theme===S.theme));document.querySelectorAll("[data-art]").forEach(b=>b.classList.toggle("active",b.dataset.art===S.art));document.querySelectorAll("[data-title]").forEach(b=>b.classList.toggle("active",+b.dataset.title===S.title.style));$("palette").replaceChildren(...[themes[S.theme].cell,themes[S.theme].filter,themes[S.theme].accent,themes[S.theme].title].map(color=>{let s=document.createElement("span");s.style.background=color;s.title=color;return s}));updateInspector();buttons();fit()}
function resize(w,h){w=clamp(Math.round(w||S.w),320,3840);h=clamp(Math.round(h||S.h),320,3840);save();let sx=w/S.w,sy=h/S.h;for(let o of S.cells){o.x=Math.round(o.x*sx);o.y=Math.round(o.y*sy);o.w=Math.round(o.w*sx);o.h=Math.round(o.h*sy)}S.title.x=Math.round(S.title.x*sx);S.title.y=Math.round(S.title.y*sy);S.title.size=clamp(Math.round(S.title.size*Math.min(sx,sy)),18,160);S.w=w;S.h=h;realign();refresh()}
function changeTheme(i){save();let t=themes[i];S.theme=i;S.title.color=t.title;S.defaults.color=t.cell;for(let o of S.cells){o.color=o.type==="filter"?t.filter:t.cell;}refresh()}
themes.forEach((t,i)=>{let b=document.createElement("button");b.className="theme-btn";b.dataset.theme=i;let sw=document.createElement("i");sw.style.background="linear-gradient(135deg,"+t.cell+" 50%,"+t.accent+" 50%)";b.append(sw,document.createTextNode(t.name));b.onclick=()=>changeTheme(i);$("themes").append(b)});
[...arts,...patterns].forEach(([id,name])=>{let b=document.createElement("button");b.className="bg-btn";b.dataset.art=id;b.dataset.cat=id.startsWith("pattern")?"pattern":"image";let c=document.createElement("canvas");c.width=240;c.height=135;c.dataset.sheet=b.dataset.cat==="pattern"?"p"+Math.floor(patterns.findIndex(a=>a[0]===id)/10):Math.floor(arts.findIndex(a=>a[0]===id)/8);c.dataset.art=id;drawArtwork(c.getContext("2d"),240,135,id);let t=document.createElement("span");t.textContent=name;b.append(c,t);b.onclick=()=>{save();S.art=id;refresh()};$("backgrounds").append(b)});
function filterArtwork(){let q=$("artSearch").value.trim().toLowerCase();document.querySelectorAll(".bg-btn").forEach(b=>b.hidden=b.dataset.cat!==artCategory||!b.textContent.toLowerCase().includes(q));$("imagesTab").classList.toggle("active",artCategory==="image");$("patternsTab").classList.toggle("active",artCategory==="pattern")}
$("artSearch").oninput=filterArtwork;$("imagesTab").onclick=()=>{artCategory="image";filterArtwork()};$("patternsTab").onclick=()=>{artCategory="pattern";filterArtwork()};$("noArtwork").onclick=()=>{save();S.art="none";refresh()};filterArtwork();
styles.forEach((s,i)=>{let b=document.createElement("button");b.className="title-btn";b.dataset.title=i;let a=document.createElement("span");a.className="sample";a.textContent=s.upper?"Aa".toUpperCase():"Aa";a.style.fontFamily=s.font;a.style.fontWeight=s.weight;a.style.fontStyle=s.italic?"italic":"normal";a.style.letterSpacing=s.letter+"px";if(s.outline){a.style.webkitTextStroke="1px #eef3f9";a.style.color="transparent"}if(s.effect)a.dataset.effect=s.effect;let n=document.createElement("span");n.textContent=s.name;b.append(a,n);b.onclick=()=>{save();S.title.style=i;refresh()};$("titleStyles").append(b)});
function setUpload(){if(!S.upload){img=null;return}img=new Image();img.onload=()=>render();img.src=S.upload;}
$("upload").onchange=e=>{let f=e.target.files[0];if(!f)return;let reader=new FileReader();reader.onload=()=>{save();S.upload=reader.result;S.art="upload";setUpload();refresh();notify("Background uploaded")};reader.readAsDataURL(f);e.target.value=""}
function bind(id,set,range=false){let el=$(id);if(range){el.addEventListener("pointerdown",save);el.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key))save()});el.oninput=()=>{set(el.value);refresh()}}else el.onchange=()=>{save();set(el.type==="checkbox"?el.checked:el.value);refresh()}}
$("ratio").onchange=()=>{let v=$("ratio").value;if(v!=="custom")resize(...v.split(",").map(Number))};$("width").onchange=()=>resize(+$("width").value,S.h);$("height").onchange=()=>resize(S.w,+$("height").value);
bind("snap",v=>{S.snap=v;if(v)realign()});bind("grid",v=>S.grid=v);bind("gridSize",setGridSpacing,true);$("gridSize").addEventListener("pointerdown",()=>{gridBaseline=S.cells.map(o=>({...o}))});$("gridSize").addEventListener("change",()=>{gridBaseline=null});$("gridSize").addEventListener("blur",()=>{gridBaseline=null});bind("bgColor",v=>S.bg=v);bind("bgOpacity",v=>S.artOpacity=+v,true);
$("titleText").addEventListener("focus",save);$("titleText").addEventListener("input",e=>{S.title.text=e.target.value;render()});$("titleText").addEventListener("change",refresh);bind("titleOn",v=>S.title.on=v);bind("titleSize",v=>S.title.size=+v,true);bind("titleColor",v=>S.title.color=v);
$("titleLeft").onclick=()=>{save();S.title.center=false;S.title.x=Math.round(S.w*.025);refresh()};$("titleCenter").onclick=()=>{save();S.title.center=true;S.title.x=S.w/2;refresh()};
function setDefault(k,v){S.defaults[k]=v;for(const o of S.cells)o[k]=v}
$("defaultColor").addEventListener("pointerdown",save);$("defaultColor").oninput=e=>{setDefault("color",e.target.value);render();updateInspector()};$("defaultColor").onchange=refresh;
bind("defaultOpacity",v=>setDefault("opacity",+v),true);bind("defaultRadius",v=>setDefault("radius",+v),true);
function selectedCell(){return S.cells.find(o=>o.id===selected)}
for(let [id,k] of [["cellX","x"],["cellY","y"],["cellW","w"],["cellH","h"],["cellColor","color"],["cellOpacity","opacity"],["cellRadius","radius"]])bind(id,v=>{let o=selectedCell();if(!o)return;let prior={...o};if(k==="color")o[k]=v;else if(k==="x")o[k]=clamp(+v||0,0,S.w-o.w);else if(k==="y")o[k]=clamp(+v||0,0,S.h-o.h);else if(k==="w")o[k]=clamp(+v||20,20,S.w-o.x);else if(k==="h")o[k]=clamp(+v||20,20,S.h-o.y);else o[k]=+v;if(["x","y","w","h"].includes(k)){boxGrid(o)}},["cellOpacity","cellRadius"].includes(id));
function remove(){let chosen=selectedIcon();if(chosen){save();chosen.cell.icons=chosen.cell.icons.filter(i=>i.id!==selected);selected=chosen.cell.id;refresh();return}if(!selectedCell())return;save();S.cells=S.cells.filter(o=>o.id!==selected);selected=null;refresh()}
$("delete").onclick=remove;$("duplicate").onclick=()=>{let o=selectedCell();if(!o)return;save();let n={...copy(o),id:uid++,x:clamp(o.x+S.step,0,S.w-o.w),y:clamp(o.y+S.step,0,S.h-o.h)};n.icons=(n.icons||[]).map(i=>({...i,id:"icon-"+uid++}));boxGrid(n);S.cells.push(n);selected=n.id;refresh()};$("front").onclick=()=>{let o=selectedCell();if(!o)return;save();S.cells=S.cells.filter(a=>a.id!==o.id);S.cells.push(o);refresh()};
document.querySelectorAll("[data-tile]").forEach(b=>{b.onclick=()=>addTile(b.dataset.tile);b.ondragstart=e=>{e.dataTransfer.setData("text/plain",b.dataset.tile);e.dataTransfer.effectAllowed="copy"}});
document.querySelectorAll("[data-layout]").forEach(b=>b.onclick=()=>{save();preset(b.dataset.layout);refresh()});$("new").onclick=()=>{save();S.cells=[];selected=null;S.title.text="Your Dashboard";refresh();notify("New blank canvas")};
function point(e){let r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*S.w/r.width,y:(e.clientY-r.top)*S.h/r.height}}
canvas.ondragover=e=>{e.preventDefault();$("dropHint").style.display="grid"};canvas.ondragleave=()=>$("dropHint").style.display="none";$("wrap").ondrop=e=>{e.preventDefault();$("dropHint").style.display="none";let t=e.dataTransfer.getData("text/plain");if(t.startsWith("icon:")){addIcon(+t.slice(5),point(e));return}if(["primary","secondary","kpi","filter"].includes(t)){let p=point(e);addTile(t,p.x,p.y)}};
function hit(p){let o=selectedCell(),tol=10*S.w/canvas.clientWidth;if(o){for(let [i,x,y] of [["nw",o.x,o.y],["ne",o.x+o.w,o.y],["sw",o.x,o.y+o.h],["se",o.x+o.w,o.y+o.h]])if(Math.abs(p.x-x)<tol&&Math.abs(p.y-y)<tol)return {o,corner:i}}let t=S.title;if(t.on&&t.text){let b=titleBounds(ctx,t);if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)return {o:t,title:true}}for(let o of [...S.cells].reverse())if(p.x>=o.x&&p.x<=o.x+o.w&&p.y>=o.y&&p.y<=o.y+o.h){for(let i of [...(o.icons||[])].reverse()){let b=iconBounds(o,i);if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)return {o:i,icon:true,cell:o}}return {o};}return null}
canvas.onpointerdown=e=>{if(preview)return;let p=point(e),h=hit(p);if(!h){selected=null;refresh();return}selected=h.title?"title":h.o.id;drag={p,h,start:{...h.o},saved:false};canvas.setPointerCapture(e.pointerId);refresh()};
canvas.onpointermove=e=>{if(preview)return;let p=point(e);if(!drag){let h=hit(p);canvas.style.cursor=h?.corner?(h.corner==="nw"||h.corner==="se"?"nwse-resize":"nesw-resize"):h?"grab":"default";return}let {h,start,p:origin}=drag,dx=p.x-origin.x,dy=p.y-origin.y,o=h.o;if(!drag.saved&&Math.abs(dx)+Math.abs(dy)>2){save();drag.saved=true}if(!drag.saved)return;if(h.icon){let b=iconBounds(h.cell,start),rx=(b.x+b.w/2-h.cell.x)/h.cell.w,ry=(b.y+b.h/2-h.cell.y)/h.cell.h;o.anchor=null;o.rx=clamp(rx+dx/h.cell.w,0,1);o.ry=clamp(ry+dy/h.cell.h,0,1)}else if(h.title){o.x=clamp(snap(start.x+dx),0,S.w);o.y=clamp(snap(start.y+dy),0,S.h-o.size)}else if(!h.corner){o.x=clamp(snap(start.x+dx),0,floorGrid(S.w-o.w));o.y=clamp(snap(start.y+dy),0,floorGrid(S.h-o.h))}else{let l=start.x,r=start.x+start.w,t=start.y,b=start.y+start.h,min=S.snap?S.step:20;if(h.corner.includes("w"))l=clamp(snap(l+dx),0,r-min);else r=clamp(snap(r+dx),l+min,floorGrid(S.w));if(h.corner.includes("n"))t=clamp(snap(t+dy),0,b-min);else b=clamp(snap(b+dy),t+min,floorGrid(S.h));Object.assign(o,{x:l,y:t,w:r-l,h:b-t})}updateInspector();render()};
canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;refresh()};
$("undo").onclick=()=>{if(history.length){future.push(copy(S));restore(history.pop())}};$("redo").onclick=()=>{if(future.length){history.push(copy(S));restore(future.pop())}};
document.addEventListener("keydown",e=>{if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault();remove()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?$("redo").click():$("undo").click()}if(e.key==="Escape"){selected=null;refresh()}});
$("preview").onclick=()=>{preview=!preview;$("preview").textContent=preview?"✎ Edit canvas":"◉ Preview";refresh()};$("export").onclick=()=>{let out=document.createElement("canvas");render(false,out);out.toBlob(blob=>{if(!blob){notify("Could not export image");return}let a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(S.title.text.trim().replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"")||"tableau-background")+"-"+S.w+"x"+S.h+".png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);notify("PNG exported at "+S.w+" × "+S.h+" px")},"image/png")};
// Icon gallery and per-icon controls
const categories=[...new Set(ICONS.map(i=>i.category))];
categories.forEach(c=>{let o=document.createElement("option");o.value=c;o.textContent=c;$("iconCategory").append(o)});
function gallery(){let q=$("iconSearch").value.trim().toLowerCase(),cat=$("iconCategory").value,list=ICONS.filter(i=>(cat==="all"||i.category===cat)&&(!q||(i.name+" "+i.category).toLowerCase().includes(q)));$("iconResultCount").textContent=list.length+" icons";let buttons=list.map(i=>{let b=document.createElement("button");b.className="icon-item";b.draggable=true;b.title=i.name+" — drag into a cell";b.setAttribute("aria-label",i.name);let c=document.createElement("canvas");c.width=c.height=64;paintIcon(c.getContext("2d"),i.id,4,4,56,i.accent);let l=document.createElement("span");l.textContent=i.name;b.append(c,l);b.onclick=()=>addIcon(i.id);b.ondragstart=e=>{e.dataTransfer.setData("text/plain","icon:"+i.id);e.dataTransfer.effectAllowed="copy"};return b});if(!buttons.length){let e=document.createElement("div");e.className="empty";e.textContent="No matching icons";buttons=[e]}$("iconGallery").replaceChildren(...buttons)}
function switchLibrary(which){for(let n of ["cells","icons","layouts"]){$(n+"Library").hidden=n!==which;$(n+"Tab").classList.toggle("active",n===which)}$("elementHint").textContent=which==="icons"?"Drag an icon into a cell":which==="layouts"?"Choose a layout to replace the current cells":"Drag onto canvas or click to add";fit()}
$("cellsTab").onclick=()=>switchLibrary("cells");$("iconsTab").onclick=()=>switchLibrary("icons");$("layoutsTab").onclick=() =>switchLibrary("layouts");$("browseLayouts").onclick=()=>switchLibrary("layouts");$("iconSearch").oninput=gallery;$("iconCategory").onchange=gallery;gallery();
LAYOUTS.forEach(layout=>{let b=document.createElement("button");b.className="layout-choice";b.dataset.layoutChoice=layout.id;let c=document.createElement("canvas");c.width=192;c.height=108;let x=c.getContext("2d");x.fillStyle="#111926";x.fillRect(0,0,192,108);x.fillStyle="#c9d6e5";x.fillRect(7,6,58,5);for(let t of layout.cells){let tx=7+t.x/12*178,ty=19+t.y/8*82,tw=t.w/12*178-2,th=t.h/8*82-2;x.beginPath();x.roundRect(tx,ty,tw,th,3);x.fillStyle=t.type==="kpi"?"#79b9b0":t.type==="filter"?"#927db8":t.type==="primary"?"#527991":"#3c536e";x.fill()}let n=document.createElement("strong");n.textContent=layout.name;let detail=document.createElement("small");detail.textContent=layout.cells.length+" cells"+(layout.cells.some(t=>t.type==="filter")?" · Filters":"");b.append(c,n,detail);b.onclick=()=>{save();preset(layout.id);refresh();notify(layout.name+" applied")};$("layoutGallery").append(b)});
for(const [id,key] of [["iconColor","color"],["iconSize","size"],["iconOpacity","opacity"]])bind(id,v=>{let chosen=selectedIcon();if(chosen)chosen.icon[key]=key==="color"?v:+v},key!=="color");
$("deleteIcon").onclick=remove;$("duplicateIcon").onclick=()=>{let ch=selectedIcon();if(!ch)return;save();let i={...ch.icon,id:"icon-"+uid++,anchor:null,rx:clamp(ch.icon.rx+.1,0,1),ry:clamp(ch.icon.ry+.1,0,1)};ch.cell.icons.push(i);selected=i.id;refresh()};
$("centerIcon").onclick=()=>{let ch=selectedIcon();if(!ch)return;save();ch.icon.anchor=null;ch.icon.rx=ch.icon.ry=.5;refresh()};
for(let color of ["#ffffff","#dbe7f1","#b6c9d5","#25354f","#0f1827","#171923","#9fe3c7","#5bb7e8","#bba7ed","#e8aa83","#cf757d","#708b79"]){let b=document.createElement("button");b.style.background=color;b.title=color;b.setAttribute("aria-label","Cell colour "+color);b.onclick=()=>{let o=selectedCell();if(!o)return;save();o.color=color;refresh()};$("cellSwatches").append(b)}

const interfaceNames={aurora:"Aurora Glass",obsidian:"Obsidian & Pearl",oceanic:"Oceanic Studio",prism:"Prism Atelier"};
function setInterface(key,announce=false){
 if(!Object.hasOwn(interfaceNames,key))key="aurora";
 document.body.dataset.interface=key;
 $("interfaceName").textContent=interfaceNames[key];
 document.querySelectorAll(".concept-grid figure").forEach(f=>{
   let active=f.dataset.interface===key,button=f.querySelector(".choose-interface");
   f.classList.toggle("chosen",active);
   button.textContent=active?"Selected":"Use this interface";
   button.setAttribute("aria-pressed",String(active));
 });
 try{localStorage.setItem("studioInterface",key)}catch{}
 if(announce){$("conceptDialog").close();notify(interfaceNames[key]+" applied")}
 requestAnimationFrame(fit);
}
function setAppearance(light){
 document.body.classList.toggle("light",light);
 $("appearance").innerHTML=light?"☾ <span>Dark mode</span>":"☀ <span>Light mode</span>";
 $("appearance").setAttribute("aria-pressed",String(light));
 try{localStorage.setItem("studioAppearance",light?"light":"dark")}catch{}
}
$("designConcepts").onclick=()=>$("conceptDialog").showModal();
$("closeConcepts").onclick=()=>$("conceptDialog").close();
document.querySelectorAll(".concept-grid figure").forEach(f=>{
 f.querySelector("img").onclick=()=>f.classList.toggle("expanded");
 f.querySelector(".choose-interface").onclick=()=>setInterface(f.dataset.interface,true);
});
let light=false,interfaceKey="aurora";
try{light=localStorage.getItem("studioAppearance")==="light"||(!localStorage.getItem("studioAppearance")&&window.matchMedia("(prefers-color-scheme: light)").matches);interfaceKey=localStorage.getItem("studioInterface")||"aurora"}catch{}
setInterface(interfaceKey);setAppearance(light);
$("appearance").onclick=()=>setAppearance(!document.body.classList.contains("light"));
new ResizeObserver(fit).observe($("stage"));preset("five");refresh();


cyberArtwork=new Image();cyberArtwork.onload=()=>{let c=document.querySelector("canvas[data-art=art04]");if(c)drawArtwork(c.getContext("2d"),c.width,c.height,"art04");render()};cyberArtwork.src="artwork/cyberpunk.webp";
