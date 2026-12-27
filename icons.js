// Original, 24-unit outline artwork. Every symbol is rendered in the canvas,
// so the export matches the editor and needs no remote fonts or images.
const ICONS = [
["Finance","Dollar","M12 2v20 M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7"],
["Finance","Euro","M19 5c-2-2-4-2-6-2-5 0-8 4-8 9s3 9 8 9c2 0 4-1 6-3 M3 10h13 M3 14h11"],
["Finance","Pound","M8 21h12 M8 21V9a5 5 0 0 1 10 0 M4 13h11"],
["Finance","Wallet","M20 6H5a2 2 0 0 1 0-4h12 M3 4v15a2 2 0 0 0 2 2h16V6 M21 11h-6a2 2 0 0 0 0 4h6"],
["Finance","Coins","M3 5a8 3 0 1 0 16 0 8 3 0 1 0-16 0 M3 5v6c0 4 16 4 16 0V5 M3 11v6c0 4 16 4 16 0v-6"],
["Finance","Credit card","M3 5h18v14H3z M3 9h18 M6 15h5 M14 15h3"],
["Finance","Bank","M2 8 12 2l10 6z M4 21h16 M6 10v8 M10 10v8 M14 10v8 M18 10v8"],
["Finance","Piggy bank","M4 12a7 7 0 0 1 7-7h3l3-2v4a7 7 0 0 1 3 5h2v4h-3l-2 4h-3v-2h-4v2H7l-2-4H3v-3h1 M11 7h4 M17 11h.1"],
["Finance","Receipt","M5 3v19l3-2 4 2 4-2 3 2V3l-3 2-4-2-4 2z M8 9h8 M8 13h8 M8 17h5"],
["Finance","Growth","M3 20h18 M4 17l6-6 4 3 7-9 M16 5h5v5"],
["Business","Briefcase","M3 7h18v14H3z M8 7V3h8v4 M3 12l9 3 9-3 M10 13h4v4h-4z"],
["Business","Building","M5 22V3h14v19 M2 22h20 M9 7h1 M14 7h1 M9 11h1 M14 11h1 M9 15h1 M14 15h1 M10 22v-4h4v4"],
["Business","Store","M3 10 5 3h14l2 7 M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0 M5 13v8h14v-8 M9 21v-5h6v5"],
["Business","Handshake","M2 9l4-4 4 2 3-2 9 7-3 3-3-2 M2 9l4 8 3-2 M8 14l4 5 3-2 2 1 2-3 M8 14l3-5 5 3"],
["Business","Target","M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 6a6 6 0 1 0 0 12 6 6 0 1 0 0-12 M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4"],
["Business","Trophy","M7 3h10v8a5 5 0 0 1-10 0z M7 5H3v3a4 4 0 0 0 4 4 M17 5h4v3a4 4 0 0 1-4 4 M12 16v5 M8 21h8"],
["Business","Megaphone","M3 10h5l12-6v16L8 14H3z M7 14l2 6h3l-2-5"],
["Business","Shopping cart","M2 3h3l3 12h11l3-9H6 M9 20a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0 M17 20a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0"],
["Business","Package","M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 4l9 5"],
["Business","Clipboard","M9 3h6v4H9z M9 5H5v17h14V5h-4 M8 11h8 M8 15h8 M8 19h5"],
["Analytics","Bar chart","M3 21h18 M5 17V9h3v8 M10 17V4h3v13 M15 17v-5h3v5"],
["Analytics","Line chart","M3 3v18h18 M6 15l5-5 4 3 6-7 M18 6h3v3"],
["Analytics","Pie chart","M11 3a9 9 0 1 0 10 10H11z M14 2v8h8a8 8 0 0 0-8-8"],
["Analytics","Scatter plot","M3 3v18h18 M7 16h.1 M8 11h.1 M12 14h.1 M14 7h.1 M17 10h.1 M20 5h.1"],
["Analytics","Gauge","M3 17a9 9 0 0 1 18 0 M5 17h14 M12 17l5-7 M12 7v2 M5 11l2 2 M19 11l-2 2"],
["Analytics","Database","M3 5a9 3 0 1 0 18 0A9 3 0 1 0 3 5 M3 5v7c0 4 18 4 18 0V5 M3 12v7c0 4 18 4 18 0v-7"],
["Analytics","Table","M3 4h18v16H3z M3 9h18 M3 14h18 M9 9v11 M15 9v11"],
["Analytics","Filter","M3 4h18l-7 9v7l-4 2v-9z"],
["Analytics","Dashboard","M3 3h8v8H3z M14 3h7v5h-7z M3 14h8v7H3z M14 11h7v10h-7z"],
["Analytics","Magnifier","M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14 M15 15l6 6"],
["People","Person","M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M4 21v-2a8 8 0 0 1 16 0v2"],
["People","Team","M9 4a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M16 5a3 3 0 0 1 0 6 M2 20v-2a7 7 0 0 1 14 0v2 M18 14a5 5 0 0 1 4 5v1"],
["People","Customer","M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M4 21v-2a8 8 0 0 1 16 0v2 M17 12l2 2 3-3"],
["People","Support","M3 13V11a9 9 0 0 1 18 0v2 M3 12h4v7H3z M17 12h4v7h-4z M21 19l-4 2h-4"],
["People","Chat","M3 4h18v13H9l-6 4z M7 9h10 M7 13h7"],
["People","Email","M3 5h18v14H3z M3 5l9 8 9-8"],
["People","Phone","M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c-1 4-8 1-13-4S1 4 5 3z"],
["People","ID badge","M8 3h8v4h5v15H3V7h5z M8 3v6h8V3 M12 12a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M8 20v-1a4 4 0 0 1 8 0v1"],
["People","Meeting","M7 3a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M17 3a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M2 15v-2a5 5 0 0 1 10 0 M12 13a5 5 0 0 1 10 0v2 M2 17h20 M5 17v5 M19 17v5"],
["People","Star rating","M12 2l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"],
["Technology","Laptop","M4 3h16v13H4z M2 19h20l-2 2H4z"],
["Technology","Monitor","M2 3h20v14H2z M12 17v4 M7 21h10"],
["Technology","Mobile","M7 2h10v20H7z M10 5h4 M11 19h2"],
["Technology","Cloud","M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-1 6 6 0 0 1 0 11z"],
["Technology","Code","M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"],
["Technology","AI spark","M12 2l2 7 7 3-7 2-2 8-2-8-7-2 7-3z M19 2v4 M17 4h4"],
["Technology","Robot","M5 7h14v13H5z M12 7V3 M10 3h4 M2 11v5 M22 11v5 M9 12h.1 M15 12h.1 M9 16h6"],
["Technology","Server","M3 3h18v8H3z M3 13h18v8H3z M6 7h.1 M9 7h.1 M6 17h.1 M9 17h.1 M14 7h4 M14 17h4"],
["Technology","Wi-Fi","M2 8a15 15 0 0 1 20 0 M5 12a10 10 0 0 1 14 0 M8 16a5 5 0 0 1 8 0 M12 20h.1"],
["Technology","Settings","M12 3l2 3 4-1 1 4 3 3-3 2-1 4-4-1-2 4-2-4-4 1-1-4-3-2 3-3 1-4 4 1z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6"],
["Time & Tasks","Calendar","M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M7 14h2 M12 14h2 M7 17h2 M12 17h2"],
["Time & Tasks","Clock","M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 6v6l4 3"],
["Time & Tasks","Stopwatch","M12 6a8 8 0 1 0 0 16 8 8 0 1 0 0-16 M9 2h6 M12 2v4 M18 7l2-2 M12 10v5l3 2"],
["Time & Tasks","Hourglass","M5 2h14 M5 22h14 M7 2v4l5 6-5 6v4 M17 2v4l-5 6 5 6v4"],
["Time & Tasks","Check","M4 12l5 5L20 6"],
["Time & Tasks","Checklist","M4 5l2 2 3-4 M4 12l2 2 3-4 M4 19l2 2 3-4 M12 6h8 M12 13h8 M12 20h8"],
["Time & Tasks","Flag","M4 22V3h16l-4 6 4 6H4"],
["Time & Tasks","Bell","M4 18h16l-3-5V8a5 5 0 0 0-10 0v5z M10 21a2 2 0 0 0 4 0"],
["Time & Tasks","Refresh","M20 9a8 8 0 0 0-14-4L3 8 M3 3v5h5 M4 15a8 8 0 0 0 14 4l3-3 M21 21v-5h-5"],
["Time & Tasks","Bookmark","M6 3h12v19l-6-5-6 5z"],
["Navigation","Location pin","M12 22S4 14 4 8a8 8 0 1 1 16 0c0 6-8 14-8 14z M12 5a3 3 0 1 0 0 6 3 3 0 1 0 0-6"],
["Navigation","Globe","M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M2 12h20 M12 2c-7 6-7 14 0 20 M12 2c7 6 7 14 0 20"],
["Navigation","Map","M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17 M15 5v17"],
["Navigation","Compass","M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M16 8l-2 6-6 2 2-6z"],
["Navigation","Home","M2 11l10-9 10 9 M5 9v13h14V9 M9 22v-8h6v8"],
["Navigation","Airplane","M2 12l8-3V3l2-1 2 1v6l8 3v3l-8-1v5l3 2v1l-5-1-5 1v-1l3-2v-5l-8 1z"],
["Navigation","Car","M3 10l3-6h12l3 6v8H3z M3 10h18 M6 18v3 M18 18v3 M6 14h2 M16 14h2"],
["Navigation","Truck","M2 4h12v14H2z M14 9h5l3 4v5h-8 M6 18a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M18 18a2 2 0 1 0 0 4 2 2 0 1 0 0-4"],
["Navigation","Route","M5 3a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M5 7v5a3 3 0 0 0 3 3h8a3 3 0 0 1 3 3v1 M19 19a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M12 9h8 M17 6l3 3-3 3"],
["Navigation","Ship","M5 11V6h14v5 M9 6V3h6v3 M2 13l10-4 10 4-4 7H6z M12 9v11 M2 22q3-2 6 0t6 0 6 0"],
["Industry","Factory","M3 22V10l6 4V8l6 4V3h4l2 19z M6 18h2 M11 18h2 M16 18h2"],
["Industry","Energy","M13 2 3 14h8l-1 8L21 9h-8z"],
["Industry","Oil drop","M12 2c-2 5-8 10-8 15a8 8 0 0 0 16 0c0-5-6-10-8-15z M8 18c0 2 1 3 3 3"],
["Industry","Leaf","M3 21C2 10 7 3 21 3c0 14-6 18-15 15 M3 21 16 8"],
["Industry","Solar","M12 2v3 M3 12h3 M18 12h3 M5 5l2 2 M19 5l-2 2 M12 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10 M3 20h18"],
["Industry","Medical","M3 3h18v18H3z M10 6h4v4h4v4h-4v4h-4v-4H6v-4h4z"],
["Industry","Book","M3 3h7l2 2 2-2h7v17h-7l-2 2-2-2H3z M12 5v17"],
["Industry","Graduation","M2 9l10-5 10 5-10 5z M6 11v7c4 3 8 3 12 0v-7 M22 9v9"],
["Industry","Gavel","M4 7l5-5 7 7-5 5z M12 10l9 9-3 3-9-9 M2 22h10"],
["Industry","Food","M5 2v8 M2 2v6a3 3 0 0 0 6 0V2 M5 10v12 M17 2c-4 4-4 10 0 12v8 M17 2v12"],
["Symbols","Arrow up","M12 21V3 M5 10l7-7 7 7"],
["Symbols","Arrow down","M12 3v18 M5 14l7 7 7-7"],
["Symbols","Arrow right","M3 12h18 M14 5l7 7-7 7"],
["Symbols","Arrow left","M21 12H3 M10 5l-7 7 7 7"],
["Symbols","Plus","M12 3v18 M3 12h18"],
["Symbols","Minus","M3 12h18"],
["Symbols","Percent","M5 19 19 5 M7 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M17 13a4 4 0 1 0 0 8 4 4 0 1 0 0-8"],
["Symbols","Warning","M12 2 23 21H1z M12 8v6 M12 17h.1"],
["Symbols","Info","M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 11v6 M12 7h.1"],
["Symbols","Heart","M12 21 3 12C-2 5 6 1 12 7c6-6 14-2 9 5z"],
["Files & Security","Folder","M2 5h8l2 3h10v13H2z"],
["Files & Security","File","M5 2h9l5 5v15H5z M14 2v6h5 M8 13h8 M8 17h8"],
["Files & Security","Image","M3 3h18v18H3z M8 6a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M3 19l6-6 4 4 4-5 4 5"],
["Files & Security","Download","M12 2v13 M6 9l6 6 6-6 M3 17v5h18v-5"],
["Files & Security","Upload","M12 16V3 M6 9l6-6 6 6 M3 17v5h18v-5"],
["Files & Security","Lock","M5 10h14v12H5z M8 10V6a4 4 0 0 1 8 0v4 M12 15v3"],
["Files & Security","Shield","M12 2l9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6z M7 12l3 3 7-7"],
["Files & Security","Key","M8 3a5 5 0 1 0 0 10 5 5 0 1 0 0-10 M12 11l9 9 M17 16l3-3 M19 18l3-3"],
["Files & Security","Eye","M2 12Q12-2 22 12 12 26 2 12z M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8"],
["Files & Security","Link","M10 8l4-4a5 5 0 0 1 7 7l-4 4 M14 16l-4 4a5 5 0 0 1-7-7l4-4 M8 16l8-8"]
].map(([category,name,d],index)=>({id:index,category,name,d,path:new Path2D(d)}));
// Full-colour illustrated pictograms, with editable accent colour.
const pictograms=[
"💵","💶","💷","👛","🪙","💳","🏦","🐷","🧾","📈",
"💼","🏢","🏪","🤝","🎯","🏆","📣","🛒","📦","📋",
"📊","📈","◕","🔵","⏱️","🗄️","🗓️","🔽","🖥️","🔍",
"👤","👥","🙋","🎧","💬","✉️","📞","🪪","🗣️","⭐",
"💻","🖥️","📱","☁️","🧑‍💻","✨","🤖","🖧","📶","⚙️",
"📅","🕒","⏱️","⌛","✅","📝","🚩","🔔","🔄","🔖",
"📍","🌍","🗺️","🧭","🏠","✈️","🚗","🚚","🛣️","🚢",
"🏭","⚡","💧","🌿","☀️","🩺","📚","🎓","⚖️","🍴",
"⬆️","⬇️","➡️","⬅️","➕","➖","％","⚠️","ℹ️","❤️",
"📁","📄","🖼️","📥","📤","🔒","🛡️","🔑","👁️","🔗"
];
const iconPalette={"Finance":"#32a96e","Business":"#e9963b","Analytics":"#4285d9","People":"#e27b8d","Technology":"#8e72e5","Time & Tasks":"#d9a041","Navigation":"#3ba9c8","Industry":"#74aa67","Symbols":"#697cdb","Files & Security":"#dd935a"};
ICONS.forEach((i,n)=>{i.emoji=pictograms[n];i.accent=iconPalette[i.category]});
// Canvas-drawn illustrations use rich colour gradients and filled details.
// Native colour emoji provide visual object artwork; technical analytics marks
// use custom filled vector details to avoid ambiguous or unavailable glyphs.
function paintIcon(c,id,x,y,size,color,opacity=100){
 const i=ICONS[id];if(!i)return;c.save();c.translate(x,y);c.scale(size/24,size/24);c.globalAlpha=opacity/100;
 let g=c.createLinearGradient(1,1,23,23);g.addColorStop(0,color+"d9");g.addColorStop(1,color+"4d");
 c.beginPath();c.roundRect(1,1,22,22,6);c.fillStyle=g;c.fill();
 c.beginPath();c.roundRect(1.6,1.6,20.8,20.8,5.5);c.strokeStyle="#ffffff3d";c.lineWidth=.6;c.stroke();
 if(id<=2){
    let coin=c.createLinearGradient(4,3,19,21);coin.addColorStop(0,"#fff1ae");coin.addColorStop(.55,"#edb847");coin.addColorStop(1,"#b67426");c.beginPath();c.arc(12,12.3,8.7,0,Math.PI*2);c.fillStyle="#8c541b";c.fill();c.beginPath();c.arc(12,11.5,8.2,0,Math.PI*2);c.fillStyle=coin;c.fill();c.strokeStyle="#fff1a3";c.lineWidth=.7;c.stroke();c.font="bold 13px Arial";c.fillStyle="#69450d";c.textAlign="center";c.textBaseline="middle";c.fillText(["$","€","£"][id],12,12);
 }else if([20,21,22,23,24,25,26,27,28,29,47,52,76].includes(id)){
   c.save();c.translate(2.5,2.5);c.scale(.8,.8);c.strokeStyle="#fff";c.fillStyle="#fff8";c.lineWidth=2.2;c.lineCap="round";c.lineJoin="round";
   if(id===20){c.fillStyle="#fff";c.fillRect(5,12,4,7);c.fillStyle="#ffe4a0";c.fillRect(10,5,4,14);c.fillStyle="#c0f9e8";c.fillRect(15,8,4,11);c.beginPath();c.moveTo(3,20);c.lineTo(21,20);c.stroke()}
   else if(id===22){c.fillStyle="#fff";c.beginPath();c.moveTo(12,12);c.arc(12,12,9,0,Math.PI*1.5);c.closePath();c.fill();c.fillStyle="#ffd48d";c.beginPath();c.moveTo(14,10);c.arc(14,10,9,-Math.PI/2,0);c.closePath();c.fill()}
   else if(id===23){c.strokeStyle="#fff";c.beginPath();c.moveTo(3,3);c.lineTo(3,21);c.lineTo(21,21);c.stroke();for(let [x,y,col] of [[6,16,"#fff"],[9,10,"#ffd48d"],[12,14,"#fff"],[16,8,"#ffd48d"],[20,5,"#fff"]]){c.fillStyle=col;c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}}
   else {c.fill(i.path,"evenodd");c.stroke(i.path)}
   c.restore();
 }else{
   c.font='17px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText(i.emoji,12,12.5);
 }
 c.restore();
}
