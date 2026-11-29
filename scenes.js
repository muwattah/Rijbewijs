/* Original, schematic SVG traffic scenes. No external images. */
(function(){
'use strict';
const colors={A:'#1267bc',B:'#c84236',C:'#e9a323',D:'#7754b3'};
const names={N:'boven',E:'rechts',S:'onder',W:'links'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rect=(x,y,w,h,fill,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+extra+'/>';
const line=(x,y,x2,y2,stroke='#fff',extra='')=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+stroke+'" fill="none" '+extra+'/>';
const txt=(x,y,t,size=13,color='#152b37',extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-family="system-ui,Arial,sans-serif" font-weight="700" text-anchor="middle" '+extra+'>'+esc(t)+'</text>';
const circle=(x,y,r,fill,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
const path=(d,fill,stroke,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" '+extra+'/>';
const arrow=(d,color)=>path(d,'none',color,'stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 5" marker-end="url(#arr'+color.slice(1)+')"');
const labels=(x,y,t)=>rect(x-13,y-13,26,26,'#fff','rx="6" stroke="#1b3645" stroke-width="1.5"')+txt(x,y+5,t,15);
function vehicle(x,y,angle,id,type='car'){
 const c=colors[id]||'#e4e6e9';let v='';
 if(type==='motor'){v=rect(-4,-26,8,16,'#18262d','rx="4"')+rect(-4,12,8,15,'#18262d','rx="4"')+rect(-9,-12,18,24,c,'rx="7" stroke="#132f40" stroke-width="1.5"')+line(-15,-11,15,-11,'#1a2631','stroke-width="3"')+circle(0,0,6,'#f1f5f7','stroke="#213645" stroke-width="2"')+rect(-5,-19,10,5,'#fff3b6','rx="2"');}
 else if(type==='bike'){v=rect(-2,-24,4,19,'#19292f','rx="2"')+rect(-2,5,4,19,'#19292f','rx="2"')+line(0,-16,0,17,c,'stroke-width="5"')+line(-10,-13,10,-13,c,'stroke-width="3"')+circle(0,0,6,c,'stroke="#fff" stroke-width="2"');}
 else if(type==='ped'){v=circle(0,-7,7,c,'stroke="#172b35" stroke-width="1"')+rect(-7,1,14,17,c,'rx="5"')+line(-4,15,-9,24,c,'stroke-width="4"')+line(4,15,9,24,c,'stroke-width="4"');}
 else {const long=type==='bus'||type==='tram'?38:type==='ambulance'||type==='van'?32:27;v=rect(-17,-long,34,long*2,c,'rx="7" stroke="#233b47" stroke-width="2"')+rect(-13,-long+7,26,12,'#b9dbe5','rx="3"')+rect(-13,long-15,26,9,'#b9dbe5','rx="3"')+rect(-16,-long+2,7,4,'#fff2bb','rx="2"')+rect(9,-long+2,7,4,'#fff2bb','rx="2"')+rect(-15,long-5,6,3,'#ffb3a5')+rect(9,long-5,6,3,'#ffb3a5');if(type==='tram')v+=rect(-10,-5,20,10,'#e5e9ec','rx="2"');if(type==='ambulance')v+=rect(-16,-long+1,32,8,'#e8e8e8','rx="3"')+rect(-11,-long+2,8,6,'#54c4ff','rx="2"')+rect(3,-long+2,8,6,'#54c4ff','rx="2"')+rect(-12,-7,24,24,'#f5f8ee','rx="4"')+line(-8,5,8,5,'#c73835','stroke-width="6"')+line(0,-3,0,13,'#c73835','stroke-width="6"');if(type==='bus')v+=rect(-14,-4,28,12,'#b9dbe5','rx="2"');}
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+v+'</g>'+labels(x+24,y+18,id);
}
function sign(x,y,code){
 let s='';
 const ring=(fill='#fff',stroke='#c62e35')=>circle(0,0,18,fill,'stroke="'+stroke+'" stroke-width="5"');
 if(code==='B1')s=path('M-21 -15H21L0 21Z','#fff','#c62e35','stroke-width="4" stroke-linejoin="round"');
 else if(code==='B5')s=path('M-9 -21H9L21 -9V9L9 21H-9L-21 9V-9Z','#c62e35','#fff','stroke-width="2"')+txt(0,4,'STOP',9,'#fff');
 else if(code==='B9'||code==='B11')s=path('M0 -24L24 0 0 24 -24 0Z','#fff','#303c43','stroke-width="1.5"')+path('M0 -17L17 0 0 17 -17 0Z','#f4c740','#555','stroke-width="1"')+(code==='B11'?line(-17,17,17,-17,'#171e24','stroke-width="5"'):'');
 else if(code==='B17'||code==='A45'||code==='B15'){s=path('M0 -23L23 19H-23Z','#fff','#c62e35','stroke-width="4" stroke-linejoin="round"');if(code==='B17')s+=line(-8,-5,8,10,'#172632','stroke-width="4"')+line(8,-5,-8,10,'#172632','stroke-width="4"');else s+=line(0,-8,0,12,'#172632','stroke-width="7"')+line(-10,1,10,1,'#172632','stroke-width="3"');}
 else if(code==='C1')s=ring('#c62e35')+rect(-14,-4,28,8,'#fff');
 else if(code==='C3')s=ring();
 else if(code==='C35')s=ring()+rect(-12,-7,9,14,'#bd3339','rx="2"')+rect(3,-7,9,14,'#20292e','rx="2"');
 else if(code==='B19')s=ring()+path('M-6 10V-9M-12 -3L-6 -10 0 -3','none','#c62e35','stroke-width="3"')+path('M7 -10V9M1 3L7 10 13 3','none','#172632','stroke-width="3"');
 else if(code==='B21')s=rect(-20,-20,40,40,'#185c9c','rx="2"')+path('M-7 11V-10M-13 -4L-7 -11 -1 -4','none','#fff','stroke-width="4"')+path('M8 -10V9M2 3L8 10 14 3','none','#df4141','stroke-width="3"');
 else if(code==='D5')s=ring('#185c9c','#185c9c')+path('M-10 -4A12 12 0 1 1 4 11','none','#fff','stroke-width="3"')+path('M4 5L4 13 13 10','#fff','#fff');
 else if(code.startsWith('C43:'))s=ring()+txt(0,6,code.split(':')[1],15);
 else if(code==='F12a')s=rect(-24,-17,48,34,'#185c9c','rx="2"')+rect(-17,-6,16,12,'#fff')+path('M-20 -6L-9 -14 2 -6','#fff','#fff')+circle(12,-5,4,'#fff')+line(12,-1,12,10,'#fff','stroke-width="3"');
 else if(code==='E1'||code==='E3')s=ring('#185c9c')+line(-13,-13,13,13,'#c62e35','stroke-width="4"')+(code==='E3'?line(13,-13,-13,13,'#c62e35','stroke-width="4"'):'');
 else if(code==='F111')s=rect(-24,-18,48,36,'#185c9c','rx="2"')+txt(0,-2,'FIETS',9,'#fff')+txt(0,10,'ZONE',9,'#fff');
 else if(code==='F5')s=rect(-20,-20,40,40,'#185c9c')+path('M-8 15L-3 -14M8 15L3 -14M-14 -1H14','none','#fff','stroke-width="3"');
 else if(code==='B22'||code==='B23')s=path('M-20 -15H20L0 20Z','#fff','#c62e35','stroke-width="4"')+txt(0,-2,code==='B22'?'→':'↑',14)+txt(0,8,'fiets',7);
 else s=rect(-20,-16,40,32,'#fff','stroke="#273b45" rx="3"')+txt(0,4,code,12);
 return '<g transform="translate('+x+' '+y+')">'+s+txt(0,34,code.replace(':',' '),10)+'</g>';
}
function light(x,y,on){
 return '<g transform="translate('+x+' '+y+')">'+rect(-10,-23,20,46,'#243139','rx="5" stroke="#f1f1f1"')+['red','amber','green'].map((a,i)=>circle(0,-14+i*14,5,(a===on||(on==='flash'&&a==='amber'))?['#fa424e','#f9bb23','#36d890'][i]:'#67747a','stroke="#1d252a"')).join('')+(on==='flash'?txt(0,36,'KNIPPERT',9):'')+'</g>';
}
const crossStarts={N:[291,68,180],E:[553,173,270],S:[349,332,0],W:[87,227,90]};
const approach={N:[243,104],E:[500,127],S:[397,297],W:[140,273]};
const starts={N:[291,103],E:[513,173],S:[349,297],W:[127,227]};
const ends={N:[349,25],E:[613,227],S:[291,375],W:[27,173]};
const turn={N:{straight:'S',left:'E',right:'W'},E:{straight:'W',left:'S',right:'N'},S:{straight:'N',left:'W',right:'E'},W:{straight:'E',left:'N',right:'S'}};
function cross(s){
 let g=rect(0,0,640,400,'#d7e5cd');
 if(s.t==='T'){g+=rect(255,0,130,400,'#bfc4c1')+rect(0,135,385,130,'#bfc4c1')+rect(265,0,110,400,'#5b6870')+rect(0,145,375,110,'#5b6870');}
 else {g+=rect(245,0,150,400,'#c5cac6')+rect(0,125,640,150,'#c5cac6')+rect(265,0,110,400,'#5b6870')+rect(0,145,640,110,'#5b6870');}
 g+=line(320,0,320,145,'#e3e7e8','stroke-width="2" stroke-dasharray="12 10"')+line(320,255,320,400,'#e3e7e8','stroke-width="2" stroke-dasharray="12 10"')+line(0,200,265,200,'#e3e7e8','stroke-width="2" stroke-dasharray="12 10"');if(s.t!=='T')g+=line(375,200,640,200,'#e3e7e8','stroke-width="2" stroke-dasharray="12 10"');
 if(s.dirt==='W'){g+=rect(0,145,265,110,'#bda47d');}
 if(s.rail){const y=s.rail==='lower'?227:173;for(let i=0;i<640;i+=17)g+=rect(i,y-15,4,30,'#aeb3b1');g+=line(0,y-9,640,y-9,'#263039','stroke-width="3"')+line(0,y+9,640,y+9,'#263039','stroke-width="3"');}
 if(s.zebra){const z=s.zebra;for(let i=0;i<8;i++){if(z==='S'||z==='N')g+=rect(268+i*13,z==='S'?263:115,8,21,'#f7f8f6');else g+=rect(z==='E'?383:236,149+i*13,21,8,'#f7f8f6');}}
 if(s.cycle){g+=rect(0,265,640,16,'#bd7060')+line(0,265,640,265,'white','stroke-width="2" stroke-dasharray="8 7"')+line(0,281,640,281,'white','stroke-width="2" stroke-dasharray="8 7"');}
 if(s.sidewalk){g+=rect(238,0,20,400,'#ddd3b7')+line(238,0,238,400,'#fff','stroke-width="2"');}
 for(const [a,code] of Object.entries(s.signs||{})){const [x,y]=approach[a];g+=sign(x,y,code);if(code==='B5'){if(a==='S')g+=line(322,272,375,272,'white','stroke-width="5"');if(a==='E')g+=line(390,146,390,198,'white','stroke-width="5"');if(a==='N')g+=line(265,129,318,129,'white','stroke-width="5"');if(a==='W')g+=line(249,202,249,255,'white','stroke-width="5"');}}
 for(const [a,on] of Object.entries(s.lights||{})){const [x,y]=approach[a];g+=light(x+(s.signs?.[a]?32:0),y);}
 if(s.agent){g+=circle(320,200,14,'#e4bc83','stroke="#152d3a" stroke-width="2"')+rect(307,186,26,28,'#255b80','rx="4"')+(s.agent==='up'?line(334,202,334,155,'#255b80','stroke-width="9" stroke-linecap="round"')+circle(334,152,5,'#e9bf86'):line(287,200,353,200,'#255b80','stroke-width="9" stroke-linecap="round"'))+circle(320,184,8,'#e9bf86','stroke="#152d3a"')+txt(320,232,'AGENT',11,'#fff');}
 for(const v of s.v||[]){const [id,a,m,type]=v;const p=s.positions?.[id]||crossStarts[a];if(!p)continue;const dst=turn[a][m]||turn[a].straight,st=s.positions?.[id]?[p[0],p[1]+(a==='S'?-30:30)]:starts[a],en=ends[dst];let d='M'+st.join(' ')+' ';if(m==='straight')d+='L'+en.join(' ');else d+='Q320 200 '+en.join(' ');g+=arrow(d,colors[id]);g+=vehicle(...p,id,type|| (id==='A'?'motor':'car'));}
 for(const p of s.extra||[]){const [id,x,y,ang,type,dx,dy]=p;if(dx!==undefined)g+=arrow('M'+x+' '+y+'L'+dx+' '+dy,colors[id]);g+=vehicle(x,y,ang,id,type);}
 if(s.block){g+=rect(285,177,70,45,'#c9b58e','rx="4" stroke="#473d33" stroke-width="2"')+txt(320,204,'FILE',12);}
 return g;
}
function road(s){
 let g=rect(0,0,640,400,'#d7e5cd');
 const multi=s.type==='lanes';const one=s.type==='one';g+=rect(0,88,640,224,'#c5cac6')+rect(0,100,640,200,'#5b6870');
 if(multi){for(let i=1;i<3;i++)g+=line(0,100+i*200/3,640,100+i*200/3,'white','stroke-width="2" stroke-dasharray="15 12"');}
 else if(!one&&!s.unmarked)g+=line(0,200,640,200,'white','stroke-width="3" '+(s.solid?'':'stroke-dasharray="15 12"'));
 if(s.cycle)g+=rect(0,304,640,19,'#bb6f5c')+line(0,304,640,304,'white','stroke-width="2" stroke-dasharray="10 8"');
 if(s.zebra){for(let i=0;i<10;i++)g+=rect(335,103+i*20,24,11,'#fff');} if(s.cycleCross){for(let i=0;i<9;i++){g+=rect(326,105+i*22,7,10,'#fff')+rect(365,105+i*22,7,10,'#fff');}}
 if(s.rail){for(let i=0;i<12;i++)g+=rect(305,95+i*19,52,5,'#b2a288');g+=line(319,85,319,315,'#273842','stroke-width="4"')+line(343,85,343,315,'#273842','stroke-width="4"');}
 if(s.obstacle)g+=rect(s.obstacle[0],s.obstacle[1],s.obstacle[2],s.obstacle[3],'#bcb09d','rx="4" stroke="#273842" stroke-width="2"')+txt(s.obstacle[0]+s.obstacle[2]/2,s.obstacle[1]+s.obstacle[3]/2+5,s.obstacle[4]||'WERF',11);
 if(s.merge)g+=path('M440 100H640V168H530Z','#c5cac6','#fff','stroke-width="2"');
 if(s.driveway)g+=rect(310,300,65,100,'#b8bebb')+line(310,300,310,400,'#e6e9e7','stroke-width="2"')+line(375,300,375,400,'#e6e9e7','stroke-width="2"');
 if(s.shoulder)g+=rect(0,303,640,65,'#727e84')+line(0,303,640,303,'#fff','stroke-width="4"');
 if(s.sidewalk)g+=rect(0,306,640,55,'#ddd4bd')+line(0,306,640,306,'#ece8df','stroke-width="3"');
 if(s.busStop){g+=rect(300,303,145,35,'#c8d0d0','rx="4"')+line(300,303,445,303,'#fff','stroke-width="2" stroke-dasharray="8 6"')+rect(405,338,7,37,'#647985')+rect(391,337,35,22,'#155c9d','rx="2"')+txt(409,351,'BUS',10,'white');}
 if(s.parking){g+=rect(0,312,640,55,'#a8b6b7');for(let i=60;i<640;i+=65)g+=line(i,314,i,365,'#fff','stroke-width="2"');}
 if(s.surface==='wet')g+='<g stroke="#86b7d0" stroke-width="2" opacity=".8">'+Array.from({length:22},(_,i)=>'<path d="M'+(15+i*29)+' '+(115+(i*37)%175)+'l16 -6"/>').join('')+'</g>';
 if(s.surface==='oil')g+=path('M300 232q15-24 34-9t33 5q20 25-11 38t-43-6q-21-9-13-28','#263f43','#829b99','stroke-width="2"');
 if(s.surface==='gravel')g+='<g fill="#c6b59b">'+Array.from({length:55},(_,i)=>circle(285+(i*17)%125,214+(i*13)%70,2+(i%3),'#cab8a0')).join('')+'</g>';
 if(s.surface==='marking')for(let i=0;i<4;i++)g+=rect(315+i*9,205,5,92,'#e9eeee');
 for(const [x,y,code] of s.signs||[])g+=sign(x,y,code);
 for(const [x,y,on] of s.lights||[])g+=light(x,y,on);
 for(const [id,x,y,ang,type,dx,dy] of s.v||[]){if(dx!==undefined)g+=arrow('M'+x+' '+y+'L'+dx+' '+dy,colors[id]);g+=vehicle(x,y,ang,id,type);}
 for(const [x,y,t] of s.notes||[])g+=rect(x-45,y-12,90,25,'#fff','rx="6" stroke="#657a7a"')+txt(x,y+5,t,12);
 if(s.barrier){const y=s.barrier==='lower'?204:106;g+=rect(300,y,12,90,'#e8e8e8')+Array.from({length:5},(_,i)=>rect(300,y+1+i*17,12,8,'#c62e35')).join('');}
 return g;
}
function round(s){
 let g=rect(0,0,640,400,'#d7e5cd')+rect(260,0,120,400,'#5b6870')+rect(0,140,640,120,'#5b6870')+circle(320,200,132,'#5b6870','stroke="#c5cac6" stroke-width="8"')+circle(320,200,68,'#b4d2a2','stroke="#ddd9bf" stroke-width="8"');
 g+=circle(320,200,100,'none','stroke="#ddd" stroke-width="1.5" stroke-dasharray="12 12"')+line(320,330,320,400,'#fff','stroke-width="2" stroke-dasharray="12 10"')+sign(398,336,'B1')+sign(448,336,'D5');
 g+=vehicle(350,365,0,'A','motor')+arrow('M350 337Q375 290 412 266',colors.A)+vehicle(221,192,180,'B','car')+arrow('M221 220Q230 304 320 301',colors.B);
 return g;
}
function technical(s){
 let g=rect(0,0,640,400,'#edf2f2')+rect(0,330,640,70,'#d7e2e2');
 if(s.diagram==='gear'){
  g+=circle(320,61,37,'#a8c4d2','stroke="#29434c" stroke-width="4"')+rect(286,62,68,14,'#244652','rx="5"')+path('M278 105L362 105 380 205 260 205Z','#355e77','#203740','stroke-width="3"')+path('M280 110L222 178 238 192 286 146M360 110L418 178 402 192 354 146','#355e77','#203740','stroke-width="3"')+circle(222,193,12,'#273b48')+circle(418,193,12,'#273b48')+path('M270 207L320 207 320 305 279 305Z','#405364','#203740','stroke-width="3"')+path('M320 207L370 207 361 305 320 305Z','#405364','#203740','stroke-width="3"')+rect(267,300,53,30,'#263843','rx="5"')+rect(320,300,53,30,'#263843','rx="5"');
  const p={helmet:[320,61],jacket:[320,151],gloves:[418,193],pants:[343,256],boots:[345,315]}[s.part];
  if(p)g+=circle(p[0],p[1],s.part==='jacket'?50:23,'none','stroke="#ed9b24" stroke-width="5"')+line(p[0]+22,p[1],500,p[1],'#b86a0d','stroke-width="3"')+labels(520,p[1],'?');
 }else if(s.diagram==='tyre'){
  g+=circle(320,205,128,'#273943','stroke="#14242c" stroke-width="5"')+circle(320,205,72,'#e1e9e9','stroke="#667b84" stroke-width="5"');
  for(let i=0;i<16;i++)g+='<g transform="rotate('+(i*22.5)+' 320 205)">'+path('M294 82L312 103 330 89','none','#788990','stroke-width="5" stroke-linecap="round"')+'</g>';
  g+=line(320,78,320,105,'#e6a32e','stroke-width="5"')+line(320,88,487,88,'#b86a0d','stroke-width="3"')+labels(510,88,'?');
 }else if(s.diagram==='controls'){
  g+=rect(265,95,110,125,'#d1dce0','rx="15" stroke="#647985" stroke-width="3"')+circle(320,130,26,'#1c3445')+txt(320,136,'0',18,'#fff')+path('M130 160Q225 95 274 167H366Q415 95 510 160','none','#384c58','stroke-width="18" stroke-linecap="round"')+rect(72,144,90,35,'#253541','rx="7"')+rect(478,144,90,35,'#253541','rx="7"')+path('M100 133Q142 115 189 143M540 133Q498 115 451 143','none','#607986','stroke-width="8" stroke-linecap="round"')+rect(177,143,45,36,'#576d78','rx="5"')+rect(418,143,45,36,'#576d78','rx="5"')+rect(429,147,22,12,'#d63e39','rx="3"');
  const p={clutch:[147,124],frontbrake:[494,124],throttle:[523,160],switch:[440,153]}[s.part];
  if(p)g+=circle(p[0],p[1],28,'none','stroke="#ee9c26" stroke-width="5"')+line(p[0],p[1]+28,p[0],265,'#b86a0d','stroke-width="3"')+labels(p[0],285,'?');
  g+=txt(320,320,'Bovenaanzicht · gebruikelijke handbediening',15);
 }else{
  g+=circle(155,260,76,'#273943','stroke="#1d2b32" stroke-width="4"')+circle(155,260,54,'#edf2f2','stroke="#738995" stroke-width="5"')+circle(485,260,76,'#273943','stroke="#1d2b32" stroke-width="4"')+circle(485,260,54,'#edf2f2','stroke="#738995" stroke-width="5"');
  g+=path('M155 260L245 140 352 260H155L230 220H400L430 122 485 260','none','#3f5b69','stroke-width="12" stroke-linecap="round" stroke-linejoin="round"')+path('M230 145Q289 102 362 137L341 191H255Z','#1876aa','#254b65','stroke-width="3"')+rect(170,135,90,17,'#253541','rx="8"')+path('M418 125L402 81H440','none','#314b58','stroke-width="8" stroke-linecap="round"')+rect(271,205,86,57,'#8e9ba1','rx="8" stroke="#354d58" stroke-width="3"')+circle(155,260,26,'#72818b','stroke="#364c57" stroke-width="2"')+circle(485,260,33,'#bac9cf','stroke="#586b75" stroke-width="3"')+path('M155 235L280 235 280 260 155 285Z','none','#192e36','stroke-width="5" stroke-dasharray="4 3"')+path('M218 161L190 221','none','#e5b34d','stroke-width="12" stroke-dasharray="5 3"')+rect(445,105,24,17,'#f8eab0','rx="4" stroke="#334d57"')+rect(169,136,18,10,'#c53737','rx="2"');
  const p={chain:[216,240],brake:[485,260],shock:[205,193],frontlight:[456,113],engine:[310,232],wheel:[155,260]}[s.part];if(p)g+=circle(p[0],p[1],30,'none','stroke="#ed9b24" stroke-width="5"')+line(p[0],p[1]-30,p[0],65,'#b86a0d','stroke-width="3"')+labels(p[0],45,'?');
 }
 return g;
}
function signboard(s){return rect(0,0,640,400,'#e8efeb')+'<g transform="translate(320 185) scale(4.5)">'+sign(0,0,s.code)+'</g>';}

function render(s){
 if(!s)return '';
 const defs='<defs>'+Object.values(colors).map(c=>'<marker id="arr'+c.slice(1)+'" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0L6 3 0 6Z" fill="'+c+'"/></marker>').join('')+'</defs>';
 let g=s.type==='cross'?cross(s):s.type==='round'?round(s):s.type==='technical'?technical(s):s.type==='sign'?signboard(s):road(s);
 const legend=Object.entries(colors).filter(([id])=>(s.v||[]).some(v=>v[0]===id)||(s.extra||[]).some(v=>v[0]===id)||s.type==='round'&&['A','B'].includes(id)).map(([id,c])=>'<span><i style="background:'+c+'"></i>'+id+(id==='A'?' · jij':'')+'</span>').join('');
 const key=(s.type==='technical'||s.type==='sign')?'Schematische illustratie':'Stippelpijlen = voorgenomen richting';
 return '<figure class="traffic-scene"><svg viewBox="0 0 640 400" role="img" aria-label="'+esc(s.alt||'Verkeerssituatie met voertuigen en rijrichtingen')+'">'+defs+g+'</svg><figcaption><div class="scene-legend">'+legend+'<span>'+key+'</span></div><div class="scene-caption">'+esc(s.alt||'Schematische situatie, niet op schaal.')+'</div></figcaption></figure>';
}
window.MotorScenes={render,sign};
})();
