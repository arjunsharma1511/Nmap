"use strict";
const palette={ink:"#27283e",blue:"#86c7e0",mint:"#b2e2c9",gold:"#ffd581",orange:"#ff8e63",pale:"#f6f2e8"};
function drawing(c){
 function shape(pts,color){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill();}
 function line(x,y,x2,y2,color,width=2){c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();}
 function dot(x,y,r,color){c.beginPath();c.fillStyle=color;c.arc(x,y,r,0,Math.PI*2);c.fill();}
 function text(s,x,y,size=15,color="#e6efea",align="center",bold=true){c.fillStyle=color;c.textAlign=align;c.font=(bold?"600 ":"")+size+"px Consolas, monospace";c.fillText(s,x,y);}
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
 return {shape,line,dot,text,box};
}
function panorama(canvas,t){
 const c=canvas.getContext("2d"),{shape,line,dot,box}=drawing(c),w=1100,h=430;
 const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,"#777ba3");grad.addColorStop(.55,"#e8b39c");grad.addColorStop(1,"#f7c68e");c.fillStyle=grad;c.fillRect(0,0,w,h);
 dot(808,118,66,"#ffe2a5");
 c.save();c.beginPath();c.arc(808,118,66,0,2*Math.PI);c.clip();for(let i=0;i<10;i++)box(725,123+i*6,170,1+i*.19,"#efbe9c");c.restore();
 for(let i=0;i<9;i++){const x=(i*157+t*(i%3+1)*1.3)%1210-60,y=27+(i*23)%100;line(x,y,x+35,y,"#f8daaf77",2);line(x+17,y-4,x+58,y-4,"#f8daaf66",1);}
 const mountains=[[0,225],[92,184],[126,197],[203,148],[237,166],[302,121],[348,164],[448,108],[507,158],[573,94],[602,114],[621,99],[690,166],[724,142],[762,169],[798,157],[857,185],[943,127],[978,157],[1034,108],[1100,152],[1100,430],[0,430]];shape(mountains,"#868599");
 shape([[494,166],[573,94],[602,114],[621,99],[654,133],[627,122],[613,126],[595,118],[582,125],[572,109],[555,128],[546,123]],"#eadbc5");
 shape([[0,241],[100,217],[158,229],[213,197],[291,223],[371,187],[449,215],[505,184],[575,210],[663,170],[740,199],[839,181],[896,205],[982,172],[1100,200],[1100,430],[0,430]],"#656e86");
 shape([[0,271],[140,250],[215,264],[320,214],[405,245],[480,230],[570,253],[650,222],[713,240],[815,205],[930,240],[1013,210],[1100,226],[1100,430],[0,430]],"#4d6078");
 function pine(x,y,z,col){shape([[x,y-z],[x-z*.18,y-z*.5],[x-z*.11,y-z*.52],[x-z*.24,y-z*.19],[x-z*.16,y-z*.21],[x-z*.29,y],[x+z*.29,y],[x+z*.16,y-z*.21],[x+z*.24,y-z*.19],[x+z*.11,y-z*.52],[x+z*.18,y-z*.5]],col);}
 for(let i=0;i<165;i++){const x=i*7,y=269+13*Math.sin(i*.17)+5*Math.cos(i);pine(x,y,13+8*Math.sin(i*3.2),"#455b70");}
 shape([[0,330],[193,287],[301,313],[423,265],[506,282],[608,248],[667,263],[742,246],[820,254],[890,239],[953,248],[1020,231],[1100,245],[1100,430],[0,430]],"#344b60");
 // Observatory buildings, support trusses and tracking dish.
 shape([[666,323],[722,296],[779,301],[813,277],[892,266],[954,282],[1015,266],[1100,280],[1100,430],[659,430]],"#273b50");
 shape([[774,307],[812,281],[892,270],[951,286],[908,285],[864,287],[824,291]],"#75817f");
 box(895,247,65,26,"#c1b6a1");shape([[887,248],[905,232],[953,233],[968,248]],"#744e51");
 for(let i=0;i<4;i++)box(900+i*14,252,8,9,i===0?"#ffd891":"#485563");
 box(946,260,8,13,"#374659");box(922,227,4,8,"#576171");
 const x=847,y=199;
 line(x,y,x-29,279,"#293947",8);line(x,y,x+32,276,"#293947",8);
 line(x-20,257,x+22,254,"#a39077",4);line(x-16,240,x+18,253,"#ac9981",3);
 c.save();c.translate(x,y);c.rotate(-.38+Math.sin(t*.45)*.055);
 c.beginPath();c.moveTo(-69,-26);c.quadraticCurveTo(-4,62,65,-22);c.closePath();c.fillStyle="#b5ab9a";c.fill();
 c.beginPath();c.ellipse(-2,-24,69,13,0,0,2*Math.PI);c.fillStyle="#ecdaca";c.fill();c.strokeStyle="#524954";c.lineWidth=3;c.stroke();
 for(let i=-48;i<57;i+=22){line(i,-24,0,10,"#8d837f",1.5);}
 line(-46,-25,-9,-67,"#424753",2);line(43,-23,-9,-67,"#424753",2);dot(-9,-67,5,"#fcac76");
 for(let k=0;k<3;k++){const phase=(t*.42+k/3)%1;c.strokeStyle="rgba(255,236,188,"+(.72*(1-phase))+")";c.lineWidth=2;c.beginPath();c.arc(-9,-68,11+phase*55,-2.25,-.89);c.stroke();}c.restore();
 dot(x,y+4,8,"#4a535a");dot(x,y+4,3,"#f3bc91");
 // A switchback road with reflectors.
 shape([[1100,318],[982,315],[876,329],[874,334],[1011,343],[1018,348],[874,370],[822,386],[804,430],[840,430],[850,396],[895,381],[1049,354],[1046,340],[933,330],[1005,322],[1100,324]],"#ac9688");
 for(let i=0;i<48;i++){const xx=480+i*14,y=336+13*Math.sin(i*.45);if(xx>775&&xx<977)continue;pine(xx,y,24+10*Math.sin(i),"#293e4e");}
 shape([[0,342],[112,319],[200,331],[305,296],[387,324],[477,302],[553,334],[624,320],[692,358],[748,348],[820,393],[895,430],[0,430]],"#223549");
 for(let i=0;i<55;i++){const xx=i*15-12;pine(xx,338+20*Math.sin(i*.31)+Math.max(0,xx-570)*.26,29+14*Math.cos(i*3),"#223549");}
 for(let i=0;i<4;i++){const xx=(t*5+i*16)%550+385,yy=87+i%3*7;line(xx-4,yy-2,xx,yy+Math.sin(t*2+i)*2,"#626778",1.3);line(xx,yy+Math.sin(t*2+i)*2,xx+4,yy-2,"#626778",1.3);}
}
const observations=[
 [["RIDGE-14","role = website","weather-web"],["weather-web","lookup IP","192.0.2.10"],["name-desk","weather-web","2 approved"],["Probe","Reply","Result"]],
 [["IP 192.0.2.10","TCP","port 443"],["Office PC","local 51820","server 443"],["Destination","192.0.2.10","443/tcp"],["TCP open","Page request","Page result?"]],
 [["nmap","-h","Help screen"],["nmap","-sT -p 443","192.0.2.10"],["-p 443","change port","-p 80"],["Ticket: 443","443 checked","22 untested"]],
 [["2 hosts","2 replies","2 up"],["Discovery","-sn","Host status"],["Echo request","No echo reply","443 accepts"],["Staff desk","Check type","Evidence"]],
 [["SYN","SYN/ACK","ACK"],["Client SYN","Server SYN/ACK","Client ACK"],["SYN","SYN/ACK","ACK"],["SYN","SYN/ACK","ACK"]],
 [["SYN","SYN/ACK","RST"],["Client SYN","Server SYN/ACK","Client RST"],["SYN","SYN/ACK","ACK in A"],["SYN","SYN/ACK","RST in B"]],
 [["22/tcp","RST","closed"],["80/tcp","deny logged","filtered"],["443/tcp","SYN/ACK","open"],["22/tcp","label: ssh","state: closed"]],
 [["UDP to 53","DNS reply","open"],["UDP to 999","ICMP error","closed"],["UDP to 123","no reply","open|filtered"],["53/udp","DNS reply","53/tcp unknown"]],
 [["8080/tcp","port lookup","http-proxy"],["-sV","service reply","VERSION"],["reply: 2.4","owner: 2.4","match"],["port label","product clue","check build"]],
 [["Staff: 443","Guest: 443","same target"],["Guest: 443","deny logged","filtered"],["Guest flow","Boundary log","rule match"],["Staff: open","Guest: filtered","policy fits"]],
 [["08:00 closed","09:10 open","22/tcp changed"],["Normal output","-oN","text file"],["XML output","-oX","labelled fields"],["09:00 start","09:30 end","verify later"]],
 [["GET /","Title returned","http-title"],["Read page","Extract title","Echo Ridge Bulletin"],["443 open","Title received","path /"],["Homepage /","/forecast","data needed"]],
 [["FIN record","no response","open|filtered"],["08:45 / 8080","09:20 / 8080","port matches"],["FIN at 08:45","connect 09:20","context changed"],["08:45 unclear","work window","09:20 open"]],
 [["A: connect","B: HTTP 503","same desk"],["10:00 UTC","/forecast","HTTP 503"],["Record A + B","Read D","Ask owner"],["Staff desk","Load /forecast","Fresh forecast?"]]
];
function drawTheatre(canvas,i,j,beat,t){
 const c=canvas.getContext("2d"),{shape,line,dot,text,box}=drawing(c),w=650,h=204;
 const m=missions[i],packet=(i===4||i===5)&&j<4 || (i===6||i===7)&&j<3 || i===12&&j===0;
 const vals=j===4?[tickets[i][1],tickets[i][2],tickets[i][3]==="—"?"Host status":tickets[i][3]+"/"+(tickets[i][2]==="UDP"?"udp":"tcp")]:observations[i][j];
 const p=(t*.75)%1;
 box(0,0,w,h,"#22283d");for(let x=8;x<w;x+=15)for(let y=9;y<h;y+=15)box(x,y,1,1,"#4c5469");
 if(packet){
  const left=90,right=550;[left,right].forEach(x=>{line(x,38,x,177,"#626d83",2);box(x-20,15,40,20,"#536779");box(x-16,19,32,12,"#203047");box(x-6,35,12,3,"#b2c9ce");});
  text(m.labels[0],left,195,15);text(m.labels[1],right,195,15);
  const handshake=i===4||i===5;
  for(let k=0;k<3;k++){const y=59+k*45,col=k===beat?palette.gold:k<beat?palette.mint:"#768498";
   const isReturn=k===1,report=(!handshake&&k===2),silent=(/no reply|no echo|no response/i.test(vals[k]));
   const a=isReturn?right:left,b=isReturn?left:right;
   if(!report&&!silent){
    line(a,y,b,y,col,1.4);shape([[b,y],[b+(isReturn?9:-9),y-4],[b+(isReturn?9:-9),y+4]],col);
    if(k===beat){const px=a+(b-a)*p;dot(px,y,8,"#ffab6766");dot(px,y,4,palette.gold);}
   }else{for(let x=left;x<right;x+=16)line(x,y,x+7,y,col,1);if(k===beat&&!silent)dot(left+p*(right-left),y,4,col);}
   box(232,y-12,183,24,"#22283d");text(vals[k],324,y+5,16,col);
  }
 }else{
  const compare=m.instrument==="compare"||m.instrument==="report", xs=compare?[112,322,536]:[105,325,545];
  for(let k=0;k<2;k++){line(xs[k]+51,95,xs[k+1]-51,95,"#788399",2);let px=xs[k]+51+(xs[k+1]-xs[k]-102)*p;if(k===Math.min(1,beat))dot(px,95,5,palette.gold);}
  xs.forEach((x,k)=>{const col=k===beat?palette.gold:k<beat?palette.mint:"#8392ad";
   if(m.instrument==="map"&&j!==4){if(k===0&&i===0){shape([[x-22,62],[x+12,62],[x+23,73],[x+23,124],[x-22,124]],"#d6d8cd");shape([[x+12,62],[x+12,73],[x+23,73]],"#93a3a4");for(let n=0;n<4;n++)box(x-14,80+n*8,28-n*3,2,"#526773");box(x-9,57,18,9,"#d99970");}
   else if(k===0){box(x-32,69,64,42,"#a1b4b3");box(x-27,74,54,31,"#27374b");box(x-9,111,18,6,"#819697");box(x-23,117,46,4,"#a1b4b3");line(x-19,87,x-9,87,col,2);box(x-5,84,7,5,col);}
   else if(k===1){shape([[x-35,83],[x-19,71],[x+34,71],[x+21,83]],"#8fa7a7");shape([[x+21,83],[x+34,71],[x+34,98],[x+21,111]],"#536d75");box(x-35,83,56,28,"#a5b7b4");for(let n=0;n<5;n++)box(x-30+n*9,93,6,6,"#324a5b");dot(x+13,88,2,col);}
   else {for(let z=0;z<3;z++){let y=61+z*19;shape([[x-26,y+6],[x-16,y],[x+31,y],[x+22,y+6]],"#a2b7b5");box(x-26,y+6,48,13,"#7d939c");shape([[x+22,y+6],[x+31,y],[x+31,y+13],[x+22,y+19]],"#546f7a");box(x-19,y+10,16,2,"#354d60");dot(x+14,y+12,2,z===Math.floor(t*2)%3?palette.gold:palette.mint);}}
   if(k===beat){line(x-32,130,x-32+64*p,130,col,2);}}
   else if(compare){box(x-34,67,68,56,"#38475d");box(x-34,67,68,6,col);for(let z=0;z<3;z++){box(x-23,84+z*10,40-z*5,3,z===beat?col:"#768698");}if(k===beat)line(x-30,77+37*p,x+30,77+37*p,palette.mint,2);}
   else{box(x-37,72,74,45,col);box(x-33,76,66,37,"#253147");text(k===0?">":k===1?"≈":"▤",x,101,24,col);if(k===beat)box(x+11,101,8,2,Math.sin(t*5)>0?col:"#253147");}
   text(vals[k],x,150,15,col);text(["01","02","03"][k],x,40,12,"#acb6c3");
  });
 }
}
