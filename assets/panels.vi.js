/* 구조 먼저 보는 캐릭터 그리기 연구실 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Hình thí nghiệm: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Hình thí nghiệm: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

/* ---------- 캐릭터 얼굴(가슴 위) 그리기 — 캔버스 ---------- */
var CH={
 haru:{hair:'#E9909A',hair2:'#D9707E',streak:'#1E2F5C',buns:true,ahoge:true,eye:'#3D8BE0',skin:'#F6D3B8',outfit:'hoodie',long:true},
 sia:{hair:'#1E1B22',hair2:'#4A4656',eye:'#7A7680',skin:'#F6D9C4',outfit:'maid',long:true,earring:true},
 moa:{hair:'#D8C09A',hair2:'#B89C74',eye:'#B07A3E',skin:'#F8DCC8',outfit:'cardigan',long:true,headband:true,ribbon:'L',wavy:true}
};
function cfg(name,over){var o={};var b=CH[name];for(var k in b)o[k]=b[k];for(var j in over)o[j]=over[j];return o;}
function drawBust(ctx,W,H,o){
  var cx=W/2,s=W/200;ctx.save();ctx.clearRect(0,0,W,H);ctx.fillStyle=o.bg||'#f4f6f9';ctx.fillRect(0,0,W,H);
  var ln=o.line||2.2*s;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=o.ink||'#2a2230';ctx.lineWidth=ln;
  function E(x,y,rx,ry,fill,stroke){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke!==false)ctx.stroke();}
  // 뒷머리
  if(o.long){ctx.fillStyle=o.hair;ctx.beginPath();ctx.moveTo(cx-48*s,78*s);ctx.quadraticCurveTo(cx-62*s,150*s,cx-52*s,200*s);ctx.lineTo(cx+52*s,200*s);ctx.quadraticCurveTo(cx+62*s,150*s,cx+48*s,78*s);ctx.closePath();ctx.fill();ctx.stroke();}
  else{ctx.fillStyle=o.hair;ctx.beginPath();ctx.moveTo(cx-46*s,80*s);ctx.quadraticCurveTo(cx-50*s,120*s,cx-36*s,128*s);ctx.lineTo(cx+36*s,128*s);ctx.quadraticCurveTo(cx+50*s,120*s,cx+46*s,80*s);ctx.closePath();ctx.fill();ctx.stroke();}
  // 몸·옷
  var body=o.outfit==='maid'?'#34363F':o.outfit==='cardigan'?'#D4B48A':o.outfit==='generic'?'#8a93a6':'#A99AC8';
  ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(cx-70*s,200*s);ctx.quadraticCurveTo(cx-66*s,150*s,cx-26*s,140*s);ctx.lineTo(cx+26*s,140*s);ctx.quadraticCurveTo(cx+66*s,150*s,cx+70*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();
  if(o.outfit==='hoodie'&&o.coat!==false){ctx.fillStyle='#fbfbfd';ctx.beginPath();ctx.moveTo(cx-70*s,200*s);ctx.quadraticCurveTo(cx-66*s,150*s,cx-30*s,141*s);ctx.lineTo(cx-18*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx+70*s,200*s);ctx.quadraticCurveTo(cx+66*s,150*s,cx+30*s,141*s);ctx.lineTo(cx+18*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.moveTo(cx-8*s,150*s);ctx.lineTo(cx-10*s,175*s);ctx.moveTo(cx+8*s,150*s);ctx.lineTo(cx+10*s,175*s);ctx.stroke();ctx.strokeStyle=o.ink||'#2a2230';}
  if(o.outfit==='maid'){ctx.fillStyle='#fbfbfd';ctx.fillRect(cx-16*s,136*s,32*s,12*s);ctx.strokeRect(cx-16*s,136*s,32*s,12*s);ctx.fillStyle='#8C8C94';E(cx-12*s,154*s,12*s,8*s,'#8C8C94');E(cx+12*s,154*s,12*s,8*s,'#8C8C94');E(cx,154*s,5*s,5*s,'#77777f');
    ctx.fillStyle='#F4F2EE';ctx.beginPath();ctx.moveTo(cx-30*s,200*s);ctx.lineTo(cx-24*s,172*s);ctx.lineTo(cx+24*s,172*s);ctx.lineTo(cx+30*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();}
  if(o.outfit==='cardigan'){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(cx-18*s,142*s);ctx.lineTo(cx,175*s);ctx.lineTo(cx+18*s,142*s);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#A8323C';ctx.beginPath();ctx.moveTo(cx,150*s);ctx.lineTo(cx-12*s,144*s);ctx.lineTo(cx-12*s,158*s);ctx.closePath();ctx.moveTo(cx,150*s);ctx.lineTo(cx+12*s,144*s);ctx.lineTo(cx+12*s,158*s);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#FAF8F4';ctx.beginPath();ctx.moveTo(cx-34*s,200*s);ctx.lineTo(cx-28*s,178*s);ctx.lineTo(cx+28*s,178*s);ctx.lineTo(cx+34*s,200*s);ctx.closePath();ctx.fill();ctx.stroke();}
  // 목·얼굴
  ctx.fillStyle=o.skin;ctx.fillRect(cx-11*s,118*s,22*s,24*s);ctx.beginPath();ctx.moveTo(cx-11*s,118*s);ctx.lineTo(cx-11*s,140*s);ctx.moveTo(cx+11*s,118*s);ctx.lineTo(cx+11*s,140*s);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-38*s,70*s);ctx.quadraticCurveTo(cx-40*s,112*s,cx,128*s);ctx.quadraticCurveTo(cx+40*s,112*s,cx+38*s,70*s);ctx.closePath();ctx.fillStyle=o.skin;ctx.fill();ctx.stroke();
  // 눈
  [-1,1].forEach(function(d){var ex=cx+d*17*s,ey=96*s;E(ex,ey,8.5*s,10.5*s,'#ffffff');E(ex,ey+1*s,6.5*s,8.5*s,o.eye,false);E(ex,ey+2*s,3.4*s,4.6*s,shade(o.eye,0.45),false);E(ex-2.4*s,ey-3*s,2.2*s,2.2*s,'#ffffff',false);
    ctx.beginPath();ctx.moveTo(ex-10*s,ey-10*s);ctx.quadraticCurveTo(ex,ey-14*s,ex+10*s,ey-9*s);ctx.lineWidth=ln*1.4;ctx.stroke();ctx.lineWidth=ln;});
  ctx.beginPath();ctx.moveTo(cx-5*s,116*s);ctx.quadraticCurveTo(cx,119*s,cx+5*s,116*s);ctx.stroke();
  if(o.blush!==false){ctx.fillStyle='rgba(240,120,130,.25)';E(cx-26*s,108*s,6*s,3*s,'rgba(240,120,130,.25)',false);E(cx+26*s,108*s,6*s,3*s,'rgba(240,120,130,.25)',false);}
  // 앞머리
  ctx.fillStyle=o.hair;ctx.beginPath();ctx.moveTo(cx-46*s,88*s);ctx.quadraticCurveTo(cx-50*s,34*s,cx,30*s);ctx.quadraticCurveTo(cx+50*s,34*s,cx+46*s,88*s);
  if(o.wavy){ctx.quadraticCurveTo(cx+30*s,76*s,cx+22*s,82*s);ctx.quadraticCurveTo(cx+10*s,72*s,cx,80*s);ctx.quadraticCurveTo(cx-10*s,72*s,cx-22*s,82*s);ctx.quadraticCurveTo(cx-30*s,76*s,cx-46*s,88*s);}
  else{ctx.lineTo(cx+36*s,74*s);ctx.lineTo(cx+24*s,84*s);ctx.lineTo(cx+12*s,72*s);ctx.lineTo(cx,84*s);ctx.lineTo(cx-12*s,72*s);ctx.lineTo(cx-24*s,84*s);ctx.lineTo(cx-36*s,74*s);}
  ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle=o.hair2;ctx.beginPath();ctx.moveTo(cx-30*s,44*s);ctx.quadraticCurveTo(cx-20*s,40*s,cx-10*s,46*s);ctx.stroke();ctx.strokeStyle=o.ink||'#2a2230';
  if(o.streak){ctx.fillStyle=o.streak;ctx.beginPath();ctx.moveTo(cx-6*s,31*s);ctx.lineTo(cx+6*s,31*s);ctx.lineTo(cx+5*s,80*s);ctx.lineTo(cx,84*s);ctx.lineTo(cx-5*s,80*s);ctx.closePath();ctx.fill();
    ctx.fillRect(cx-46*s+4*s,100*s,6*s,70*s);ctx.fillRect(cx+46*s-10*s,100*s,6*s,70*s);}
  if(o.buns){E(cx-30*s,30*s,15*s,14*s,o.hair);E(cx+30*s,30*s,15*s,14*s,o.hair);ctx.strokeStyle=o.hair2;ctx.beginPath();ctx.arc(cx-30*s,30*s,8*s,3.6,5.6);ctx.stroke();ctx.beginPath();ctx.arc(cx+30*s,30*s,8*s,3.6,5.6);ctx.stroke();ctx.strokeStyle=o.ink||'#2a2230';}
  if(o.ahoge){ctx.beginPath();ctx.moveTo(cx+2*s,30*s);ctx.quadraticCurveTo(cx+14*s,12*s,cx+4*s,8*s);ctx.lineWidth=ln*1.2;ctx.strokeStyle=o.hair2;ctx.stroke();ctx.lineWidth=ln;ctx.strokeStyle=o.ink||'#2a2230';}
  if(o.headband){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(cx,38*s,44*s,12*s,0,Math.PI*1.05,Math.PI*1.95);ctx.lineWidth=7*s;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.lineWidth=ln;ctx.strokeStyle=o.ink||'#2a2230';
    for(var i=-3;i<=3;i++){E(cx+i*11*s,27*s+Math.abs(i)*2.2*s,4.5*s,4*s,'#ffffff');}}
  if(o.ribbon){var side=o.ribbon==='L'?1:-1;var rx=cx+side*44*s,ry=60*s;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-10*s,ry-7*s);ctx.lineTo(rx-10*s,ry+7*s);ctx.closePath();ctx.moveTo(rx,ry);ctx.lineTo(rx+10*s,ry-7*s);ctx.lineTo(rx+10*s,ry+7*s);ctx.closePath();ctx.fill();ctx.stroke();}
  if(o.earring){ctx.fillStyle='#c9ccd6';E(cx-39*s,108*s,2.5*s,4*s,'#c9ccd6');E(cx+39*s,108*s,2.5*s,4*s,'#c9ccd6');}
  ctx.restore();
}
function pixelate(src,dst,block){var W=dst.width,H=dst.height,ctx=dst.getContext('2d');if(block<=1){ctx.imageSmoothingEnabled=true;ctx.drawImage(src,0,0,W,H);return;}
  var t=document.createElement('canvas');t.width=Math.max(1,Math.round(W/block));t.height=Math.max(1,Math.round(H/block));var tc=t.getContext('2d');tc.imageSmoothingEnabled=true;tc.drawImage(src,0,0,t.width,t.height);
  ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,W,H);ctx.drawImage(t,0,0,W,H);ctx.imageSmoothingEnabled=true;}
function offBust(name,over,W){var c=document.createElement('canvas');c.width=W||200;c.height=W||200;drawBust(c.getContext('2d'),c.width,c.height,cfg(name,over||{}));return c;}

/* ---------- 3D 도형 마네킹 ---------- */
function limb(a,b,t,part){var dx=b[0]-a[0],dy=b[1]-a[1];return {c:[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],s:[t,Math.hypot(dx,dy),t*0.95],rz:Math.atan2(dx,dy)*-1,part:part,ends:[a,b]};}
function mannequin(pose){pose=pose||'hip';
  var B=[];function box(c,s,part){B.push({c:c,s:s,rz:0,part:part});}
  box([0,7.45,0],[0.82,1.0,0.88],'head');box([0,6.78,0],[0.32,0.36,0.32],'neck');box([0,5.95,0],[1.6,1.45,1.0],'chest');box([0,4.62,0],[1.36,1.15,0.85],'pelvis');
  var L=[0.96,6.5,0],R=[-0.96,6.5,0];
  var le=[1.12,5.0,0],lh=[1.18,3.65,0.05];
  var re,rh;if(pose==='up'){re=[-1.15,8.0,0];rh=[-1.2,9.4,0];le=[1.15,8.0,0];lh=[1.2,9.4,0];}else{re=[-1.55,5.35,-0.1];rh=[-0.82,4.75,0.15];}
  B.push(limb(L,le,0.36,'uarm'));B.push(limb(le,lh,0.3,'farm'));B.push(limb(R,re,0.36,'uarm'));B.push(limb(re,rh,0.3,'farm'));
  [0.38,-0.38].forEach(function(x){var hp=[x,4.15,0],kn=[x*1.05,2.2,0.05],an=[x*1.08,0.35,0];B.push(limb(hp,kn,0.5,'thigh'));B.push(limb(kn,an,0.38,'shin'));box([x*1.08,0.14,0.18],[0.34,0.28,0.7],'foot');});
  B.joints={head:[0,7.45,0],neck:[0,6.6,0],ls:L,rs:R,le:le,lh:lh,re:re,rh:rh,lp:[0.38,4.15,0],rp:[-0.38,4.15,0],lk:[0.4,2.2,0.05],rk:[-0.4,2.2,0.05],la:[0.41,0.35,0],ra:[-0.41,0.35,0]};
  return B;}
var FACES=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
function boxVerts(b){var w=b.s[0]/2,h=b.s[1]/2,d=b.s[2]/2,c=Math.cos(b.rz),s=Math.sin(b.rz);
  var L=[[-w,-h,-d],[w,-h,-d],[w,h,-d],[-w,h,-d],[-w,-h,d],[w,-h,d],[w,h,d],[-w,h,d]];
  return L.map(function(p){var x=p[0]*c-p[1]*s,y=p[0]*s+p[1]*c;return[x+b.c[0],y+b.c[1],p[2]+b.c[2]];});}
function rotY(p,a){var c=Math.cos(a),s=Math.sin(a);return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c];}
function sub3(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function norm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
var PARTCOL={head:'#E9909A',neck:'#F6D3B8',chest:'#A99AC8',pelvis:'#5b7fb8',uarm:'#fbfbfd',farm:'#fbfbfd',thigh:'#5b7fb8',shin:'#5b7fb8',foot:'#A99AC8'};
function renderMan(s,o){/* o: yaw, mode(shade|flat|edge|depth|blocks|sketch|line|color), W,H,scale,ox,oy, light */
  var B=mannequin(o.pose),yaw=rad(o.yaw||0),Lt=norm(o.light||[-0.55,0.65,0.55]);
  var sc=o.scale||40,ox=o.ox||o.W/2,oy=o.oy||o.H-20;var polys=[];var zmin=1e9,zmax=-1e9;
  B.forEach(function(b){var V=boxVerts(b).map(function(p){return rotY(p,yaw);});
    FACES.forEach(function(f){var a=V[f[0]],bb=V[f[1]],c=V[f[2]];var n=norm(cross(sub3(bb,a),sub3(c,a)));
      var cen=[0,0,0];f.forEach(function(i){cen[0]+=V[i][0]/4;cen[1]+=V[i][1]/4;cen[2]+=V[i][2]/4;});
      // 바깥쪽 법선으로 맞춤
      var bc=rotY(b.c,yaw);if(dot(n,sub3(cen,bc))<0)n=[-n[0],-n[1],-n[2]];
      if(n[2]<=0.001)return;zmin=Math.min(zmin,cen[2]);zmax=Math.max(zmax,cen[2]);
      polys.push({pts:f.map(function(i){return[ox+V[i][0]*sc,oy-V[i][1]*sc];}),z:cen[2],n:n,part:b.part});});});
  polys.sort(function(a,b){return a.z-b.z;});var g=el('g',{},s);var R=rng(7);
  polys.forEach(function(p){var d=p.pts.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');
    var br=0.28+0.72*Math.max(0,dot(p.n,Lt));var m=o.mode;
    if(m==='shade')el('polygon',{points:d,fill:mix('#3b3f4a','#eef1f6',br),stroke:'#2a2e38','stroke-width':0.8},g);
    else if(m==='flat')el('polygon',{points:d,fill:o.flat||'#f2d9c6',stroke:o.flat||'#f2d9c6','stroke-width':0.6},g);
    else if(m==='blocks')el('polygon',{points:d,fill:'none',stroke:C.blue,'stroke-width':1.3},g);
    else if(m==='sketch'){var q=p.pts.map(function(v){return[v[0]+(R()-.5)*3,v[1]+(R()-.5)*3];});el('polygon',{points:q.map(function(v){return v[0].toFixed(1)+','+v[1].toFixed(1);}).join(' '),fill:'none',stroke:'#8a8f99','stroke-width':1,opacity:.85},g);}
    else if(m==='line')el('polygon',{points:d,fill:'#ffffff',stroke:'#1d1a22','stroke-width':1.4},g);
    else if(m==='color'){var A=hex(PARTCOL[p.part]||'#dddddd');el('polygon',{points:d,fill:rgb(A.map(function(v){return v*(0.6+0.4*br);})),stroke:'#1d1a22','stroke-width':1.2},g);}
    else if(m==='edge')el('polygon',{points:d,fill:'#000',stroke:'#fff','stroke-width':1.1},g);
    else if(m==='depth'){var t=(p.z-zmin)/Math.max(1e-6,zmax-zmin);var v=Math.round(70+t*185);el('polygon',{points:d,fill:'rgb('+v+','+v+','+v+')',stroke:'rgb('+v+','+v+','+v+')','stroke-width':0.6},g);}
  });
  var J={};for(var k in B.joints){var r=rotY(B.joints[k],yaw);J[k]=[ox+r[0]*sc,oy-r[1]*sc,r[2]];}
  return {g:g,J:J};}


/* ===================== 공용: 얼굴(SVG) ===================== */
var HAIR={haru:['#E9909A','#D9707E'],sia:['#1E1B22','#4A4656'],moa:['#D8C09A','#B89C74'],doctor:['#3a3d44','#5a5e66']};
var EYEC={haru:'#3D8BE0',sia:'#7A7680',moa:'#B07A3E',doctor:'#4a4a52'};
var SKIN='#F6D3B8',INK='#2a2230';
/* o: who, brow(-1 안쪽 내려감=화남 … +1 안쪽 올라감=걱정·슬픔), browY(눈썹 높이 0~1), mouth(-1 입꼬리 내려감 … +1 올라감), open(0~1 입 벌림),
      eye(눈 뜬 정도 0~1.5, 1이 보통), pupil(눈동자 크기 0.3~1.1), gx,gy(시선 -1~1), unfocus(0~1 초점 어긋남), closed(''|'calm'|'smile'|'squeeze'),
      white(흰자만), wrinkle(미간 주름 수), asym(0~1 좌우 비대칭), blush, sweat, tears, red(붉은 빗금), blue(세로선), shade(얼굴 위 그늘 0~1), hairUp(머리카락 부피 0~1), roll(고개 기울기°) */
function faceS(s,cx,cy,r,o){o=o||{};var who=o.who||'haru',hc=HAIR[who]||HAIR.haru;var g=el('g',{transform:'rotate('+(o.roll||0)+' '+cx+' '+(cy+r)+')'},s);
  var id='fc'+Math.round(Math.random()*1e9);var cp=el('clipPath',{id:id},g);el('ellipse',{cx:cx,cy:cy,rx:r*0.82,ry:r},cp);
  // 뒷머리 + 부피
  var hv=o.hairUp||0;
  if(who!=='doctor')el('path',{d:'M'+(cx-r*1.0-hv*r*0.25)+','+(cy-r*0.1)+' Q'+(cx-r*1.15-hv*r*0.4)+','+(cy+r*1.1)+' '+(cx-r*0.9)+','+(cy+r*1.55)+' L'+(cx+r*0.9)+','+(cy+r*1.55)+' Q'+(cx+r*1.15+hv*r*0.4)+','+(cy+r*1.1)+' '+(cx+r*1.0+hv*r*0.25)+','+(cy-r*0.1)+' Z',fill:hc[0],stroke:INK,'stroke-width':1.6},g);
  if(who==='haru'){[-1,1].forEach(function(d){el('circle',{cx:cx+d*r*0.62,cy:cy-r*1.02-hv*r*0.15,r:r*0.32,fill:hc[0],stroke:INK,'stroke-width':1.6},g);});}
  if(hv>0.05){for(var i=0;i<7;i++){var a=-2.6+i*0.36;var x0=cx+Math.cos(a)*r*0.9,y0=cy-r*0.25+Math.sin(a)*r*0.95;el('path',{d:'M'+x0+','+y0+' l'+(Math.cos(a)*r*0.5*hv)+','+(Math.sin(a)*r*0.5*hv)+' l'+(-Math.sin(a)*r*0.12)+','+(Math.cos(a)*r*0.12)+'Z',fill:hc[0],stroke:INK,'stroke-width':1.2},g);}}
  // 얼굴
  el('ellipse',{cx:cx,cy:cy,rx:r*0.82,ry:r,fill:SKIN,stroke:INK,'stroke-width':1.8},g);
  var gf=el('g',{'clip-path':'url(#'+id+')'},g);
  if(o.shade)el('rect',{x:cx-r,y:cy-r,width:2*r,height:r*(0.6+o.shade*0.7),fill:'#3b3550',opacity:0.18+o.shade*0.25},gf);
  if(o.blue){for(var b=0;b<11;b++)el('line',{x1:cx-r*0.8+b*r*0.16,y1:cy-r,x2:cx-r*0.8+b*r*0.16,y2:cy-r*0.15+(b%3)*r*0.08,stroke:'#4a6fd0','stroke-width':1.1,opacity:0.75},gf);}
  if(o.blush||o.red){[-1,1].forEach(function(d){el('ellipse',{cx:cx+d*r*0.45,cy:cy+r*0.3,rx:r*0.17,ry:r*0.08,fill:'#f07888',opacity:o.red?0.45:0.28},gf);if(o.red)for(var k=0;k<4;k++)el('line',{x1:cx+d*r*0.34+k*r*0.06,y1:cy+r*0.36,x2:cx+d*r*0.38+k*r*0.06,y2:cy+r*0.24,stroke:'#d04858','stroke-width':1.1},gf);});}
  // 눈
  var eyeO=o.eye==null?1:o.eye,cl=o.closed||'',ey=cy+r*0.08,ew=r*0.22,eh=r*0.27*Math.max(0.05,eyeO),pu=o.pupil==null?1:o.pupil,ec=EYEC[who]||'#3D8BE0';
  [-1,1].forEach(function(d){var ex=cx+d*r*0.36,asy=(o.asym||0)*(d>0?1:-0.6);
    if(cl){var up=cl==='calm'?1:-1;el('path',{d:'M'+(ex-ew)+','+ey+' Q'+ex+','+(ey+up*r*0.12)+' '+(ex+ew)+','+ey,fill:'none',stroke:INK,'stroke-width':2.6,'stroke-linecap':'round'},g);
      if(cl==='squeeze'){el('path',{d:'M'+(ex-ew*0.9)+','+(ey+r*0.06)+' l'+(d*ew*0.5)+','+(r*0.04),fill:'none',stroke:INK,'stroke-width':1.2},g);}return;}
    var h_=eh*(1+asy*0.25);el('ellipse',{cx:ex,cy:ey,rx:ew,ry:h_,fill:'#fff',stroke:INK,'stroke-width':1.4},g);
    if(!o.white){var gx=(o.gx||0)+d*(o.unfocus||0)*0.55,gy=o.gy||0;var ix=ex+gx*ew*0.55,iy=ey+gy*h_*0.45;var sq=Math.cos(Math.min(1.2,Math.abs(gx)*0.9));
      var ic=el('clipPath',{id:id+'e'+d},g);el('ellipse',{cx:ex,cy:ey,rx:ew,ry:h_},ic);var ge=el('g',{'clip-path':'url(#'+id+'e'+d+')'},g);
      el('ellipse',{cx:ix,cy:iy,rx:ew*0.62*pu*sq,ry:r*0.2*pu,fill:ec},ge);el('ellipse',{cx:ix,cy:iy+r*0.02,rx:ew*0.3*pu*sq,ry:r*0.1*pu,fill:shade(ec,0.4)},ge);
      if(o.unfocus<0.5||!o.unfocus)el('circle',{cx:ix-ew*0.2,cy:iy-r*0.07,r:r*0.045*Math.max(0.6,pu),fill:'#fff'},ge);}
    el('path',{d:'M'+(ex-ew*1.1)+','+(ey-h_*0.55)+' Q'+ex+','+(ey-h_*1.25)+' '+(ex+ew*1.1)+','+(ey-h_*0.6),fill:'none',stroke:INK,'stroke-width':2.8,'stroke-linecap':'round'},g);
    if(o.tears)el('path',{d:'M'+(ex+d*ew*0.2)+','+(ey+h_)+' q'+(d*2)+','+(r*0.25)+' 0,'+(r*0.45),fill:'none',stroke:'#5aa0e0','stroke-width':2},g);});
  // 눈썹
  var by=cy-r*0.28-(o.browY||0)*r*0.16;[-1,1].forEach(function(d){var bi=cx+d*r*0.14,bo=cx+d*r*0.56;var inner=by-(o.brow||0)*r*0.13+(d>0?(o.asym||0)*r*0.06:0),outer=by+(o.brow||0)*r*0.05;
    el('path',{d:'M'+bi+','+inner+' Q'+((bi+bo)/2)+','+(Math.min(inner,outer)-r*0.06)+' '+bo+','+outer,fill:'none',stroke:hc[1]==='#4A4656'?'#2a2630':shade(hc[0],0.55),'stroke-width':r*0.06,'stroke-linecap':'round'},g);});
  for(var w=0;w<(o.wrinkle||0);w++){el('line',{x1:cx-r*0.05+w*r*0.05-(o.wrinkle-1)*r*0.025,y1:by-r*0.02,x2:cx-r*0.04+w*r*0.05-(o.wrinkle-1)*r*0.025,y2:by+r*0.1,stroke:INK,'stroke-width':1.1},g);}
  // 입
  var my=cy+r*0.58,mw=r*0.22*(1+(o.open||0)*0.35),cv=(o.mouth||0)*r*0.16,op=(o.open||0)*r*0.32,ma=(o.asym||0)*r*0.05;
  if(op>r*0.03){el('path',{d:'M'+(cx-mw)+','+(my-cv*0.3-ma)+' Q'+cx+','+(my+cv*0.6)+' '+(cx+mw)+','+(my-cv*0.3+ma)+' Q'+cx+','+(my+op+cv*0.4)+' '+(cx-mw)+','+(my-cv*0.3-ma)+'Z',fill:'#b8485a',stroke:INK,'stroke-width':1.6},g);}
  else el('path',{d:'M'+(cx-mw)+','+(my-cv*0.3-ma)+' Q'+cx+','+(my+cv)+' '+(cx+mw)+','+(my-cv*0.3+ma),fill:'none',stroke:INK,'stroke-width':2,'stroke-linecap':'round'},g);
  if(o.sweat)el('path',{d:'M'+(cx+r*0.78)+','+(cy-r*0.4)+' q'+(r*0.08)+','+(r*0.16)+' 0,'+(r*0.2)+' q-'+(r*0.08)+',-'+(r*0.04)+' 0,-'+(r*0.2)+'Z',fill:'#bfe0f6',stroke:'#5aa0e0','stroke-width':1.2},g);
  // 앞머리·장식
  el('path',{d:'M'+(cx-r*0.95)+','+(cy-r*0.05)+' Q'+(cx-r*1.0)+','+(cy-r*1.15-hv*r*0.2)+' '+cx+','+(cy-r*1.1-hv*r*0.2)+' Q'+(cx+r*1.0)+','+(cy-r*1.15-hv*r*0.2)+' '+(cx+r*0.95)+','+(cy-r*0.05)+' L'+(cx+r*0.7)+','+(cy-r*0.55)+' L'+(cx+r*0.45)+','+(cy-r*0.4)+' L'+(cx+r*0.25)+','+(cy-r*0.62)+' L'+cx+','+(cy-r*0.42)+' L'+(cx-r*0.25)+','+(cy-r*0.62)+' L'+(cx-r*0.45)+','+(cy-r*0.4)+' L'+(cx-r*0.7)+','+(cy-r*0.55)+'Z',fill:hc[0],stroke:INK,'stroke-width':1.6},g);
  if(who==='haru')el('path',{d:'M'+(cx-r*0.07)+','+(cy-r*1.1)+' L'+(cx+r*0.07)+','+(cy-r*1.1)+' L'+(cx+r*0.04)+','+(cy-r*0.48)+' L'+(cx-r*0.04)+','+(cy-r*0.48)+'Z',fill:'#1E2F5C'},g);
  if(who==='moa'){el('path',{d:'M'+(cx-r*0.85)+','+(cy-r*0.72)+' Q'+cx+','+(cy-r*1.28)+' '+(cx+r*0.85)+','+(cy-r*0.72),fill:'none',stroke:'#fff','stroke-width':r*0.12},g);el('path',{d:'M'+(cx-r*0.85)+','+(cy-r*0.72)+' Q'+cx+','+(cy-r*1.28)+' '+(cx+r*0.85)+','+(cy-r*0.72),fill:'none',stroke:INK,'stroke-width':0.8,'stroke-dasharray':'3 3'},g);
    var rx=cx+r*0.95,ry=cy-r*0.45;el('path',{d:'M'+rx+','+ry+' l-'+(r*0.2)+',-'+(r*0.13)+' l0,'+(r*0.26)+'Z M'+rx+','+ry+' l'+(r*0.2)+',-'+(r*0.13)+' l0,'+(r*0.26)+'Z',fill:'#fff',stroke:INK,'stroke-width':1.2},g);}
  if(who==='doctor'){el('rect',{x:cx-r*0.6,y:cy-r*0.08,width:r*0.48,height:r*0.32,rx:3,fill:'none',stroke:'#0f8f84','stroke-width':2},g);el('rect',{x:cx+r*0.12,y:cy-r*0.08,width:r*0.48,height:r*0.32,rx:3,fill:'none',stroke:'#0f8f84','stroke-width':2},g);}
  return g;}

/* ===================== 공용: 몸 자세(SVG 마네킹) ===================== */
var ARMS={side:[[0.15,0.45],[0.18,0.9]],hips:[[0.55,0.42],[0.24,0.82]],cross:[[0.22,0.55],[-0.22,0.42]],chest:[[0.2,0.6],[0.05,0.28]],back:[[0.24,0.5],[0.04,0.86]],
  headback:[[0.62,-0.45],[0.1,-0.78]],up:[[0.32,-0.55],[0.42,-1.15]],fists:[[0.2,0.45],[0.24,0.88]],face:[[0.22,0.2],[0.07,-0.5]],chin:[[0.25,0.55],[0.04,-0.2]]};
var ARMNAME={side:'Thõng tay',hips:'Tay chống hông',cross:'Khoanh tay',chest:'Hai tay trước ngực',back:'Chắp tay sau lưng',headback:'Hai tay đan sau đầu',up:'Giơ cao hai tay',fists:'Nắm tay hạ xuống',face:'Hai tay che mặt',chin:'Chống cằm bằng một tay'};
/* o: arms, lean(앞으로 숙임°, 음수는 뒤로 젖힘), roll(고개 기울기°), pitch(-1 숙임 … 1 듦), sTilt(어깨 기울기°), sUp(어깨 올림 0~1), sil(실루엣), face(얼굴 옵션), who */
function figure(s,cx,base,u,o){o=o||{};var g=el('g',{},s);var col=o.sil?'#8f97a6':'#5b7fb8',top=o.sil?'#8f97a6':'#A99AC8',skin=o.sil?'#8f97a6':SKIN;
  var hx=cx,hy=base-u*1.05,ln=rad(o.lean||0);var nx=hx+Math.sin(ln)*u,ny=hy-Math.cos(ln)*u;var st=rad(o.sTilt||0),sup=(o.sUp||0)*u*0.12;var sw=u*0.36;
  var L=[nx-Math.cos(st)*sw,ny-sup+Math.sin(st)*sw],R=[nx+Math.cos(st)*sw,ny-sup-Math.sin(st)*sw];
  // 다리
  [-1,1].forEach(function(d){var kx=hx+d*u*0.16+(o.step?d*o.step*u*0.25:0),ky=base-u*0.52;el('path',{d:'M'+(hx+d*u*0.14)+','+hy+' L'+kx+','+ky+' L'+(kx+(o.step?d*o.step*u*0.1:0))+','+base,fill:'none',stroke:col,'stroke-width':u*0.17,'stroke-linecap':'round','stroke-linejoin':'round'},g);});
  // 뒤에 가는 팔(뒷짐·깍지)
  var A=ARMS[o.arms||'side'];function arm(d,front){var sh=d<0?L:R;var e=[sh[0]+d*A[0][0]*u,sh[1]+A[0][1]*u],h_=[sh[0]+d*A[1][0]*u,sh[1]+A[1][1]*u];
    if(o.arms==='chin'&&d>0){e=[sh[0]+0.15*u,sh[1]+0.45*u];h_=[sh[0]+0.18*u,sh[1]+0.9*u];}
    el('path',{d:'M'+sh+' L'+e+' L'+h_,fill:'none',stroke:front?skin:shade(o.sil?'#8f97a6':SKIN,0.85),'stroke-width':u*0.11,'stroke-linecap':'round','stroke-linejoin':'round',opacity:front?1:0.9},g);
    if(o.arms==='fists')el('circle',{cx:h_[0],cy:h_[1],r:u*0.08,fill:skin,stroke:INK,'stroke-width':1.4},g);}
  var behind=o.arms==='back'||o.arms==='headback';if(behind){arm(-1,false);arm(1,false);}
  // 몸통
  el('path',{d:'M'+L+' L'+R+' L'+(hx+u*0.24)+','+hy+' L'+(hx-u*0.24)+','+hy+'Z',fill:top,stroke:o.sil?'none':INK,'stroke-width':1.6},g);
  el('line',{x1:L[0],y1:L[1],x2:R[0],y2:R[1],stroke:o.sil?'none':C.orange,'stroke-width':2.4,'stroke-dasharray':'5 4'},g);
  if(!behind){arm(-1,true);arm(1,true);}
  // 목·머리
  var pitch=o.pitch||0,roll=o.roll||0,hr=u*0.27;var headC=[nx+Math.sin(ln)*hr*1.25,ny-hr*1.25+pitch*0+Math.max(0,-pitch)*hr*0.25];
  el('line',{x1:nx,y1:ny-sup,x2:headC[0],y2:headC[1]+hr*0.6,stroke:skin,'stroke-width':u*0.1},g);
  if(o.sil){el('ellipse',{cx:headC[0],cy:headC[1],rx:hr*0.95,ry:hr*1.08,fill:col,transform:'rotate('+roll+' '+headC[0]+' '+(headC[1]+hr)+')'},g);if(o.arms==='face'){}}
  else{var fo={};for(var k in (o.face||{}))fo[k]=o.face[k];fo.who=o.who||'haru';fo.roll=roll;fo.gy=(fo.gy||0)-pitch*0.6;faceS(g,headC[0],headC[1]-pitch*hr*0.15,hr,fo);
    if(o.arms==='face')[-1,1].forEach(function(d){el('ellipse',{cx:headC[0]+d*hr*0.32,cy:headC[1]+hr*0.15,rx:hr*0.34,ry:hr*0.42,fill:SKIN,stroke:INK,'stroke-width':1.4},g);});}
  return {g:g,L:L,R:R,neck:[nx,ny],head:headC};}

/* 자세로 읽히는 기분 — 연습장과 1부가 함께 쓴다(설명용 규칙) */
function moodFromPose(o){var a=o.arms||'side',p=o.pitch||0,lean=o.lean||0,roll=Math.abs(o.roll||0),su=o.sUp||0,why=[];
  var k='neutral';
  if(a==='hips'){k='blame';why.push('Tay chống hông → tư thế đối đầu về phía trước');}
  else if(a==='cross'){k=(roll>=8||lean>=8)?'grumble':'cold';why.push(roll>=8||lean>=8?'Khoanh tay + thân hoặc đầu nghiêng tạo chuyển động':'Khoanh tay + đứng thẳng chính diện → yên lặng và lạnh lùng');}
  else if(a==='chest'){k=p>0.2||su>0.5?'joy':'worry';why.push(p>0.2||su>0.5?'Hai tay trước ngực + ngẩng đầu hoặc nhấc vai → Vui mừng':'Hai tay trước ngực + cúi đầu → Lo lắng');}
  else if(a==='back'){k=roll>=8?'ponder':'calm';why.push(roll>=8?'Chắp tay sau lưng + Nghiêng đầu → Trăn trở':'Chắp tay sau lưng + Đứng thẳng → Điềm tĩnh');}
  else if(a==='headback'){k='relax';why.push('Hai tay đan sau đầu → Thoải mái');}
  else if(a==='up'){k='joy';why.push('Giơ cao hai tay → Niềm vui bùng ra ngoài');}
  else if(a==='fists'){k=lean>=5||p<-0.2?'anger':'tense';why.push(lean>=5||p<-0.2?'Nắm tay + tư thế cúi về phía trước → kìm nén cơn giận':'Chỉ nắm tay → căng thẳng');}
  else if(a==='face'){k='sad';why.push('Hai tay che mặt → Buồn');}
  else if(a==='chin'){k=p<0?'ponder':'curious';why.push(p<0?'Chống cằm và cúi đầu → suy tư':'Chống cằm → tò mò');}
  else{if(lean>=12){k='curious';why.push('Nghiêng người về phía trước → Nhìn kỹ · Quan tâm');}else if(p<=-0.5){k='down';why.push('Thõng tay và cúi đầu → chìm xuống');}else if(p>=0.5){k='bright';why.push('Thõng tay và ngẩng đầu → tươi sáng');}else why.push('Thõng tay và đứng thẳng → tâm trạng chưa lộ rõ');}
  if(p>=0.4&&k!=='bright')why.push('Ngẩng đầu lên, hướng về phía sáng');if(p<=-0.4&&k!=='down')why.push('Cúi đầu xuống, hướng về phía tối');if(su>=0.6)why.push('Vai nhô lên → '+(k==='joy'?'Niềm vui tăng dần':'Căng thẳng'));
  return {k:k,name:MOODN[k],why:why};}
var MOODN={blame:'Trách móc·ngỡ ngàng',grumble:'Bất mãn đang lộ ra',cold:'Giữ khoảng cách lặng lẽ',worry:'Lo lắng',joy:'Vui mừng',ponder:'Băn khoăn',calm:'Điềm tĩnh',relax:'Thoải mái',anger:'Kìm nén cơn giận',tense:'Căng thẳng',sad:'Nỗi buồn',curious:'Quan tâm·tò mò',down:'Chìm xuống',bright:'Độ sáng',neutral:'Không lộ ra'};

/* 얼굴 값으로 감정 찾기(설명용 기준값) */
var EMO={joy:{n:'喜 Vui mừng',brow:0.1,mouth:0.9,open:0.6,eye:0.9,pupil:1},anger:{n:'怒 Giận dữ',brow:-0.9,mouth:-0.6,open:0.35,eye:1,pupil:0.7},sad:{n:'哀 Buồn',brow:0.9,mouth:-0.55,open:0.1,eye:0.75,pupil:1},
  ease:{n:'楽 Thoải mái',brow:0.15,mouth:0.4,open:0,eye:0.75,pupil:1},surprise:{n:'驚 Ngạc nhiên',brow:0.45,mouth:0,open:0.9,eye:1.4,pupil:0.5},blank:{n:'虚 Thẫn thờ',brow:0,mouth:-0.05,open:0.12,eye:0.7,pupil:0.85}};
var EMOK=['joy','anger','sad','ease','surprise','blank'];
function emoDist(o,k){var t=EMO[k];return Math.sqrt(Math.pow(o.brow-t.brow,2)+Math.pow(o.mouth-t.mouth,2)+Math.pow(o.open-t.open,2)+Math.pow((o.eye-t.eye)/1.2,2)+Math.pow((o.pupil-t.pupil)/0.8,2));}
function emoMatch(o,k){return clamp(100-emoDist(o,k)*55,0,100);}
function emoNearest(o){var best=null,bd=9;EMOK.forEach(function(k){var d=emoDist(o,k);if(d<bd){bd=d;best=k;}});return best;}

/* ===================== 공용: 빛 받는 공(캔버스) ===================== */
var LDIR={top:[0,0.95,0.3],ul:[-0.55,0.6,0.58],side:[-1,0.05,0.2],bottom:[0,-0.95,0.3],back:[0,0.2,-1]};
var LNAME={top:'Ngay phía trên',ul:'Phía trên bên trái (mặc định nên dùng nhẹ)',side:'Ngay bên cạnh',bottom:'Ngay bên dưới',back:'Ngay phía sau (ngược sáng)'};
/* lights: [{d:[x,y,z],k:세기}], amb, rim(테두리 세기), fill(아래 반사광 세기) */
function sphere(ctx,cx,cy,R,lights,o){o=o||{};var img=ctx.createImageData(2*R,2*R),D=img.data;var tones=[0,0,0];
  for(var y=0;y<2*R;y++)for(var x=0;x<2*R;x++){var nx=(x-R)/R,ny=(R-y)/R,rr=nx*nx+ny*ny;var i=(y*2*R+x)*4;if(rr>1){D[i+3]=0;continue;}var nz=Math.sqrt(1-rr),b=o.amb==null?0.12:o.amb;
    lights.forEach(function(L){var l=norm(L.d);b+=L.k*Math.max(0,nx*l[0]+ny*l[1]+nz*l[2]);});
    if(o.fill)b+=o.fill*Math.max(0,-ny)*0.6;if(o.rim)b+=o.rim*Math.pow(1-nz,3);b=clamp(b,0,1.2);
    if(o.count){var lit=0;lights.forEach(function(L){var l=norm(L.d);if(L.k>0.02&&nx*l[0]+ny*l[1]+nz*l[2]>0.05)lit++;});var ti=lit===0?0:(lit===lights.length?2:1);tones[ti]++;if(o.cel)b=[0.22,0.55,0.95][ti];}
    else{if(o.cel){b=b<0.33?0.22:b<0.7?0.55:0.95;}tones[b<0.33?0:b<0.7?1:2]++;}var v=40+b*180;D[i]=v*1.02;D[i+1]=v*0.97;D[i+2]=v*0.95;D[i+3]=255;}
  ctx.putImageData(img,cx-R,cy-R);var tot=tones[0]+tones[1]+tones[2];return tones.map(function(t){return t/tot;});}
function arrow(s,x1,y1,x2,y2,col,w){col=col||C.purple;var a=Math.atan2(y2-y1,x2-x1),L=9;var g=el('g',{},s);el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:col,'stroke-width':w||2.6,'stroke-linecap':'round'},g);
  el('path',{d:'M'+x2+','+y2+' L'+(x2-L*Math.cos(a-0.45))+','+(y2-L*Math.sin(a-0.45))+' L'+(x2-L*Math.cos(a+0.45))+','+(y2-L*Math.sin(a+0.45))+'Z',fill:col},g);return g;}

/* ===================== 1부 · 기분은 몸에서 먼저 보인다 ===================== */
function wrapT(t,n){var out=[],line='';t.split(' ').forEach(function(w){if((line+' '+w).trim().length>n&&line){out.push(line);line=w;}else line=(line+' '+w).trim();});if(line)out.push(line);return out;}
var POSE1={hips:{arms:'hips',lean:4,roll:0,pitch:0.1,sUp:0.2},cross:{arms:'cross',lean:0,roll:0,pitch:0,sUp:0},chest:{arms:'chest',lean:6,roll:6,pitch:-0.5,sUp:0.3},back:{arms:'back',lean:0,roll:10,pitch:0,sUp:0},
  headback:{arms:'headback',lean:-4,roll:6,pitch:0.4,sUp:0},chin:{arms:'chin',lean:6,roll:8,pitch:-0.3,sUp:0},up:{arms:'up',lean:0,roll:-6,pitch:0.6,sUp:0.8},fists:{arms:'fists',lean:8,roll:0,pitch:-0.4,sUp:0.7}};
var FACE1={blame:{brow:-0.7,mouth:-0.4,open:0.35},cold:{brow:-0.2,mouth:-0.1,eye:0.8},grumble:{brow:-0.5,mouth:-0.3},worry:{brow:0.8,mouth:-0.2,sweat:1},joy:{brow:0.1,mouth:0.9,open:0.6,closed:'smile'},ponder:{brow:0.4,mouth:-0.1,gx:0.6,gy:-0.4},
  calm:{brow:0.1,mouth:0.15},relax:{brow:0.1,mouth:0.3,open:0.3,eye:0.8},anger:{brow:-0.9,mouth:-0.6,wrinkle:2},tense:{brow:-0.3,mouth:-0.2},sad:{},curious:{brow:0.3,mouth:0.1,eye:1.1},down:{brow:0.5,mouth:-0.3},bright:{mouth:0.5},neutral:{}};
P.p1_sil=function(h){var c=ctl(h),pose='hips',chk=c.querySelector('input[type=checkbox]'),W=540,H=380;seg(h,'button',function(b){pose=b.dataset.a;draw();});chk.addEventListener('change',draw);
  function draw(){var o=POSE1[pose],m=moodFromPose(o);var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var fo={};for(var k in o)fo[k]=o[k];fo.sil=chk.checked;fo.face=FACE1[m.k]||{};fo.who='haru';figure(s,170,370,122,fo);
    ktxt(s,330,60,chk.checked?'Hình bóng không thấy mặt':'Bức vẽ đã vẽ cả khuôn mặt',{size:13,fill:C.muted});ktxt(s,330,95,'Tay: '+ARMNAME[o.arms],{size:15,fill:C.ink,weight:700});
    ktxt(s,330,125,'Độ nghiêng của thân '+o.lean+'° · đầu '+o.roll+'°',{size:13,fill:C.ink});ktxt(s,330,175,'Tâm trạng được đọc ra',{size:13,fill:C.muted});ktxt(s,330,205,m.name,{size:22,fill:C.teal,weight:700});
    out(h).innerHTML='<b>'+ARMNAME[o.arms]+'</b> → cảm xúc được đọc là: <b>'+m.name+'</b>. Căn cứ: '+m.why.join(' / ')+'. '+(chk.checked?'Chỉ với hình bóng cũng đọc được tâm trạng. Hãy bỏ đánh dấu để kiểm tra khuôn mặt.':'Khuôn mặt chỉ góp phần vào tâm trạng mà tư thế đã định.');}
  draw();};

P.p1_tilt=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=400;ins.forEach(function(i){onIn(i,draw);});
  function draw(){var roll=+ins[0].value,pitch=+ins[1].value/10,st=+ins[2].value,su=+ins[3].value/10;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var F=figure(s,170,392,128,{arms:'side',roll:roll,pitch:pitch,sTilt:st,sUp:su,who:'haru',face:{mouth:0.1}});
    // 얼굴 정중선
    var hc=F.head,a=rad(roll);el('line',{x1:hc[0]+Math.sin(a)*80,y1:hc[1]-Math.cos(a)*80,x2:hc[0]-Math.sin(a)*70,y2:hc[1]+Math.cos(a)*70,stroke:C.purple,'stroke-width':2.4,'stroke-dasharray':'6 4'},s);
    el('line',{x1:F.neck[0],y1:F.neck[1],x2:hc[0],y2:hc[1]+40,stroke:C.teal,'stroke-width':3},s);
    var diff=Math.abs(roll-(-st));var mood=pitch>=0.4?'Phía sáng':pitch<=-0.4?'Phía tối và yên lặng':'Giữa';
    ktxt(s,350,60,'Đường giữa mặt '+roll+'°',{size:14,fill:C.purple,weight:700});ktxt(s,350,88,'Đường vai '+st+'°',{size:14,fill:C.orange,weight:700});ktxt(s,350,116,'đầu '+(pitch>0?'Nâng lên ':pitch<0?'Cúi đầu ':'Chính diện ')+f2(Math.abs(pitch),1),{size:14,fill:C.teal,weight:700});
    ktxt(s,350,160,'Sự giao nhau của hai đường '+diff+'°',{size:13,fill:C.ink});ktxt(s,350,186,diff>=15?'→ Chuyển động và cảm xúc lớn':'→ Điềm tĩnh',{size:13,fill:C.ink});ktxt(s,350,230,'Hướng tâm trạng: '+mood,{size:15,fill:C.ink,weight:700});
    out(h).innerHTML='Đường giữa mặt '+roll+'°, đường vai '+st+'° → độ lệch của hai đường = |'+roll+' + ('+st+')| = '+diff+'° (hai góc được đo theo hai chiều ngược nhau nên cộng lại. Lấy làm ví dụ rằng từ 15° trở lên thì chuyển động trông lớn). Đầu '+(pitch>0?'Lên trên':'Xuống dưới')+' '+f2(Math.abs(pitch),1)+' → <b>'+mood+'</b>'+(su>=0.6?', nâng vai lên để làm tăng cảm xúc':'')+'. Nếu nét mặt giữ nguyên mà cảm xúc vẫn khác đi, thì đó là nhờ đầu, cổ và vai đã làm việc.';}
  draw();};

P.p1_neck=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=320,LIM=70;ins.forEach(function(i){onIn(i,draw);});
  function draw(){var body=+ins[0].value,want=+ins[1].value,pitch=+ins[2].value;var neck=clamp(want,-LIM,LIM),faceDir=body+neck,extra=want-neck;var down=Math.max(pitch,-45),bend=pitch<-45?(-45-pitch):0;
    var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);ktxt(s,20,24,'Hình dáng nhìn từ trên xuống',{size:12.5,fill:C.muted});
    var cx=140,cy=170;el('circle',{cx:cx,cy:cy,r:118,fill:'none',stroke:C.grid},s);
    var b=rad(body);el('ellipse',{cx:cx,cy:cy,rx:80,ry:28,fill:'#A99AC8',stroke:INK,'stroke-width':1.6,transform:'rotate('+body+' '+cx+' '+cy+')'},s);
    arrow(s,cx,cy,cx+Math.sin(b)*100,cy-Math.cos(b)*100,C.orange,3);var f=rad(faceDir);el('circle',{cx:cx,cy:cy,r:30,fill:SKIN,stroke:INK,'stroke-width':1.6},s);arrow(s,cx,cy,cx+Math.sin(f)*80,cy-Math.cos(f)*80,C.teal,3.2);
    [-1,1].forEach(function(d){var a=rad(body+d*LIM);el('line',{x1:cx,y1:cy,x2:cx+Math.sin(a)*116,y2:cy-Math.cos(a)*116,stroke:C.red,'stroke-width':1.4,'stroke-dasharray':'4 4'},s);});
    ktxt(s,cx,312,'Cam = hướng thân · Xanh lam = hướng mặt · Đường chấm đỏ = giới hạn của cổ',{size:11.5,anchor:'middle'});
    ktxt(s,300,24,'Đầu nhìn từ bên cạnh',{size:12.5,fill:C.muted});var hx=400,hy=170,p=rad(down);el('line',{x1:hx,y1:hy+80,x2:hx,y2:hy+20,stroke:SKIN,'stroke-width':16},s);
    el('ellipse',{cx:hx,cy:hy,rx:40,ry:46,fill:SKIN,stroke:INK,'stroke-width':1.6,transform:'rotate('+(-down)+' '+hx+' '+(hy+30)+')'},s);arrow(s,hx,hy,hx+Math.cos(p)*90,hy-Math.sin(p)*90,C.teal,3);
    if(bend)arrow(s,hx-30,hy+110,hx+20,hy+140,C.red,3);ktxt(s,hx,hy+170,bend?'Vì chỉ gật đầu không đủ nên cơ thể '+bend+'cúi °':pitch<-30?'Cúi đầu chỉ vừa đủ thấy miệng':pitch>30?'Thấy phần dưới cằm':'',{size:12.5,anchor:'middle',fill:bend?C.red:C.ink});
    out(h).innerHTML='Hướng mặt = thân '+body+'° + cổ '+neck+'° = <b>'+faceDir+'°</b>'+(extra?' — cổ '+LIM+'chỉ xoay đến ° theo yêu cầu '+want+'° trong số '+Math.abs(extra)+'° chưa đủ. Hãy xoay người thêm.':'')+(Math.abs(faceDir)>=85?' đã thành gương mặt nghiêng.':'')+' đầu '+(pitch>=0?'Nâng lên ':'Cúi đầu ')+Math.abs(down)+'°'+(bend?', kể cả thân '+bend+'đã cúi xuống °':'')+'.';}
  draw();};

P.p1_walk=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=330,t=0,raf;ins.forEach(function(i){onIn(i,function(){if(RM)draw();});});
  function draw(){var m=+ins[0].value/10,tn=+ins[1].value/10,height=160,ratio=0.35+0.15*m,stride=height*ratio;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    var u=110,gx=200,gy=270,ph=Math.sin(t),sw=ph*(0.25+0.35*(m+1)/2)*(1-tn*0.6),lean=(m<0?-m*18:0)+tn*4-(m>0?m*4:0),lr=rad(lean),hipY=gy-u*0.95+Math.abs(Math.cos(t))*(m>0?m*8:0)*-1;
    var nk=[gx+Math.sin(lr)*u*0.9,hipY-Math.cos(lr)*u*0.9];
    [-1,1].forEach(function(d){var a=d*sw*0.9*(0.6+ratio);el('path',{d:'M'+gx+','+hipY+' L'+(gx+Math.sin(a)*u*0.5)+','+(hipY+u*0.48)+' L'+(gx+Math.sin(a)*u*0.95+(m<0?-4:0))+','+(gy-(d*ph>0&&m<0?0:d*ph>0?m*10:0)),fill:'none',stroke:'#5b7fb8','stroke-width':16,'stroke-linecap':'round'},s);});
    el('path',{d:'M'+gx+','+hipY+' Q'+(gx+Math.sin(lr)*u*0.6+(m<0?-m*16:0))+','+(hipY-u*0.5)+' '+nk[0]+','+nk[1],fill:'none',stroke:'#A99AC8','stroke-width':30,'stroke-linecap':'round'},s);
    [-1,1].forEach(function(d){var a=-d*sw*1.1;var sh=[nk[0],nk[1]+10-tn*8];var hand=tn>0.5?[sh[0]+6,sh[1]+u*0.55]:[sh[0]+Math.sin(a)*u*0.6,sh[1]+Math.cos(a)*u*0.6];el('path',{d:'M'+sh+' L'+hand,fill:'none',stroke:SKIN,'stroke-width':11,'stroke-linecap':'round'},s);if(tn>0.5)el('circle',{cx:hand[0],cy:hand[1],r:8,fill:SKIN,stroke:INK,'stroke-width':1.4},s);});
    var hp=m*0.6;faceS(s,nk[0]+Math.sin(lr)*30+8,nk[1]-34+(hp<0?-hp*8:0),24,{who:'haru',mouth:m*0.8,brow:m<0?-m*0.7:tn>0.5?-0.5:0,open:m>0.5?0.4:0,closed:m>0.7?'smile':'',gy:-hp*0.8,roll:lean*0.5});
    el('line',{x1:20,y1:gy+12,x2:W-20,y2:gy+12,stroke:C.grid,'stroke-width':2},s);var px=60;for(var i=0;i<4;i++){el('ellipse',{cx:px+i*stride*1.6,cy:gy+30,rx:12,ry:5,fill:C.teal,opacity:0.7},s);if(i<3)ktxt(s,px+i*stride*1.6+stride*0.8,gy+52,f2(stride,0),{size:11.5,anchor:'middle'});}
    ktxt(s,W-20,30,'Sải bước '+f2(stride,0)+'cm (của người cao 160cm '+f2(ratio*100,0)+'%)',{size:13,anchor:'end',fill:C.ink,weight:700});
    out(h).innerHTML='Tâm trạng '+(m>0?'+':'')+f2(m,1)+' → sải bước = 160 × (0.35 + 0.15 × '+f2(m,1)+') = <b>'+f2(stride,0)+'cm</b>. '+(m>0.3?'Lưng thẳng và vung tay thật rộng (bước đi nhẹ nhàng).':m<-0.3?'Lưng khom và chân khó nhấc lên (bước đi nặng nề).':'Đây là bước trung gian.')+(tn>0.5?' Căng thẳng cao nên nắm chặt tay và vai cứng lại. Hít thở sâu sẽ thả lỏng tay.':'');}
  function loop(){t+=0.08;draw();raf=requestAnimationFrame(loop);}if(RM)draw();else loop();};

/* ===================== 2부 · 여섯 가지 기본 감정 ===================== */
function axesLabel(b,m){if(m>0.3&&b<0.4)return 'Nụ cười rạng rỡ (喜·楽)';if(m>0.3)return 'Nụ cười gượng gạo — cười nhưng trong lòng rối bời';if(m<-0.3&&b>=0.4)return '哀 Buồn·đau khổ';if(m<-0.3&&b<=-0.4)return '怒 Tức giận';if(b<=-0.4)return 'Bực bội·quyết tâm (tập trung, mím miệng)';if(b>=0.4)return 'Lo lắng·bất an';return 'Gần như vô cảm';}
P.p2_axes=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=330;ins.forEach(function(i){onIn(i,draw);});
  function draw(){var b=+ins[0].value/10,m=+ins[1].value/10;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    faceS(s,140,170,95,{who:'moa',brow:b,mouth:m,open:m>0.6?0.4:0,closed:m>0.85&&b<0.3?'smile':'',blush:m>0.5});
    var gx=300,gy=40,gw=220;el('rect',{x:gx,y:gy,width:gw,height:gw,fill:'#fff',stroke:'#d5dbe2'},s);el('line',{x1:gx+gw/2,y1:gy,x2:gx+gw/2,y2:gy+gw,stroke:C.grid},s);el('line',{x1:gx,y1:gy+gw/2,x2:gx+gw,y2:gy+gw/2,stroke:C.grid},s);
    [['喜·楽',gx+gw*0.28,gy+30],['Nụ cười gượng gạo',gx+gw*0.75,gy+30],['怒',gx+gw*0.22,gy+gw-18],['哀',gx+gw*0.8,gy+gw-18],['Lo lắng',gx+gw*0.85,gy+gw/2-8],['Bực bội',gx+gw*0.14,gy+gw/2-8]].forEach(function(q){ktxt(s,q[1],q[2],q[0],{size:12,anchor:'middle',fill:C.muted});});
    ktxt(s,gx+gw/2,gy+gw+18,'← Lông mày phía trong hạ xuống · nâng lên →',{size:11.5,anchor:'middle'});ktxt(s,gx-6,gy+10,'Khóe miệng ↑',{size:11.5,anchor:'end'});ktxt(s,gx-6,gy+gw,'↓',{size:11.5,anchor:'end'});
    el('circle',{cx:gx+gw/2+b*gw/2,cy:gy+gw/2-m*gw/2,r:9,fill:C.orange,stroke:'#fff','stroke-width':2.5},s);
    out(h).innerHTML='Phần đuôi lông mày '+num(b,1)+', khóe miệng '+num(m,1)+' → <b>'+axesLabel(b,m)+'</b>. Chỉ riêng lông mày và miệng cũng đã phân biệt được hướng chính của sáu cảm xúc. Cùng một cái miệng cười, nhưng nếu nhíu mày thì sẽ thành nụ cười phức tạp.';}
  draw();};

P.p2_anger=function(h){var inp=ctl(h).querySelector('input'),W=540,H=320;onIn(inp,draw);
  function draw(){var a=+inp.value/100,boil=a>=0.5,wr=Math.round(a*5),asy=a>0.6?(a-0.6)/0.4:0;var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
    faceS(s,150,170,100,{who:'doctor',brow:-0.3-0.7*a,mouth:boil?-0.3:-0.4-0.4*a,open:boil?(a-0.5)/0.5*0.9:0,wrinkle:wr,asym:asy,pupil:1-0.45*a,gy:boil?0:0.25,shade:a>0.8?0.6:0});
    el('rect',{x:300,y:60,width:220,height:18,rx:9,fill:'#e3e8ee'},s);el('rect',{x:300,y:60,width:220*a,height:18,rx:9,fill:boil?C.red:C.orange},s);el('line',{x1:410,y1:52,x2:410,y2:86,stroke:INK,'stroke-width':1.5},s);
    ktxt(s,300,48,'Nhẫn nhịn',{size:12.5});ktxt(s,520,48,'Bùng nổ',{size:12.5,anchor:'end'});
    [['Bước',boil?'② Bùng nổ':'① Kìm nén'],['Nếp nhăn giữa hai lông mày',wr+'Dây'],['Miệng',boil?'Há to':'Mím môi thành hình へ'],['Bất đối xứng trái phải',f2(asy*100,0)+'%'],['Con ngươi',f2((1-0.45*a)*100,0)+'%']].forEach(function(r,i){ktxt(s,300,120+i*30,r[0],{size:13,fill:C.muted});ktxt(s,420,120+i*30,r[1],{size:14,fill:C.ink,weight:700});});
    out(h).innerHTML='Phẫn nộ '+f2(a*100,0)+' → <b>'+(boil?'② Bùng nổ':'① Kìm nén')+'</b>. '+(boil?'Há miệng to, vẽ thêm nếp nhăn, mắt hơi nhỏ, và vẽ hai bên lệch nhau.':'Mím miệng thành hình へ và cúi đầu nhẹ. Nếp nhăn giữa hai lông mày '+wr+'Để dành bằng một dòng.')+' Cơn giận không phải là một khuôn mặt duy nhất mà là một diễn tiến, từ giai đoạn kìm nén đến giai đoạn bùng nổ.';}
  draw();};

var MIX={none:{},joy:{mouth:0.5,brow:0.1,blush:1},aghast:{open:0.5,brow:0.2},sad:{brow:0.9,mouth:-0.2,open:0.3,tears:1},fear:{brow:0.7,open:0.8,sweat:1,blue:1},worry:{brow:0.6,mouth:-0.2,open:0,sweat:1},anger:{brow:-0.7,open:0.6,mouth:-0.2}};
P.p2_surprise=function(h){var c=ctl(h),inp=c.querySelector('input'),sel=c.querySelector('select'),W=540,H=330;onIn(inp,draw);sel.addEventListener('change',draw);
  function draw(){var v=+inp.value/100,r=0.7-0.35*v,white=1-r*r;var o={who:'moa',eye:1+0.45*v,pupil:r/0.7,hairUp:v>=0.3?v:0,browY:v,open:0.25+0.65*v,brow:0.3};var mx=MIX[sel.value];for(var k in mx)o[k]=mx[k];if(sel.value==='none'&&v<0.2)o.open=0.1;
    var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);faceS(s,150,180,95,o);
    var ex=400,ey=110;el('circle',{cx:ex,cy:ey,r:60,fill:'#fff',stroke:INK,'stroke-width':1.6},s);el('circle',{cx:ex,cy:ey,r:60*r,fill:EYEC.moa},s);el('circle',{cx:ex-60*r*0.35,cy:ey-60*r*0.35,r:7,fill:'#fff'},s);
    ktxt(s,ex,ey+84,'Đường kính mắt 1 : con ngươi '+f2(r,2),{size:12.5,anchor:'middle'});ktxt(s,ex,ey+110,'Lòng trắng '+f2(white*100,0)+'%',{size:18,anchor:'middle',fill:C.teal,weight:700});ktxt(s,ex,ey+136,'Tăng độ phồng của tóc +'+f2(o.hairUp*100,0)+'%',{size:13,anchor:'middle'});
    out(h).innerHTML='Ngạc nhiên '+f2(v*100,0)+' → đường kính con ngươi '+f2(r,2)+', lòng trắng = 1 − '+f2(r,2)+'² = <b>'+f2(white*100,0)+'%</b>. '+(sel.value==='none'?'Sự kinh ngạc gần như phản xạ khiến mắt mở to, tròng đen co nhỏ và tóc dựng đứng.':'Cảm xúc pha trộn ('+sel.options[sel.selectedIndex].text+') được phân tách bởi lông mày và miệng. Mắt thể hiện sự ngạc nhiên, còn lông mày và miệng là cảm xúc pha trộn.');}
  draw();};

P.p2_ease=function(h){var c=ctl(h),inp=c.querySelector('input'),side='light',W=540,H=360;seg(h,'button',function(b){side=b.dataset.s;draw();});onIn(inp,draw);
  function draw(){var v=+inp.value/100,s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var f,name;
    if(side==='light'){f={brow:0.15*(1-v),mouth:0.4-0.3*v,open:v>0.5?0.15:0,eye:0.85-0.15*v,unfocus:v>0.6?(v-0.6)/0.4:0};name=v<0.6?'楽 Thoải mái':'Hư không sáng — ngẩn ngơ';}
    else{f={brow:0.9*(1-v),mouth:-0.5+0.45*v,open:v>0.6?0.15:0,eye:0.75-0.1*v,white:v>=0.85,shade:v>0.6?0.4:0};name=v<0.6?'哀 Buồn':'Hư tối — tinh thần sa sút';}
    figure(s,170,352,118,{arms:'side',lean:side==='dark'?v*10:-v*3,pitch:side==='dark'?-v*0.5:v*0.3,roll:side==='dark'?v*6:v*8,sTilt:side==='dark'&&v>0.6?6:0,sUp:0,who:'moa',face:f});
    ktxt(s,340,70,name,{size:20,fill:C.teal,weight:700});[['Lực lông mày',f2(Math.abs(f.brow)*100,0)+'%'],['Khóe miệng',num(f.mouth,2)],['Tiêu điểm',f.white?'Không có con ngươi':f.unfocus?'Lệch nhau':'Đúng'],['Vai',side==='dark'&&v>0.6?'Góc hai bên lệch nhau':'Tự nhiên']].forEach(function(r,i){ktxt(s,340,110+i*30,r[0],{size:13,fill:C.muted});ktxt(s,430,110+i*30,r[1],{size:14,fill:C.ink,weight:700});});
    out(h).innerHTML='Thả lỏng '+f2(v*100,0)+' → <b>'+name+'</b>. '+(side==='light'?'楽 là một trạng thái hơn là một cảm xúc. Khi sức lực hoàn toàn rút đi, hai mắt lệch tiêu điểm và trở thành trạng thái thẫn thờ sáng.':'Khi 哀 đi đến cùng, ngay cả sức của lông mày cũng biến mất. Đôi mắt trắng không có đồng tử và đôi vai lệch đi là trạng thái thẫn thờ tối tăm.');}
  draw();};

/* ===================== 3부 · 눈은 공 위에 그린다 ===================== */
P.p3_angle=function(h){var c=ctl(h),inp=c.querySelector('input'),pv='front',W=540,H=330;seg(h,'button',function(b){pv=b.dataset.v;draw();});onIn(inp,draw);
  function draw(){var yaw=+inp.value,s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var cx=150,cy=160,R=100;
    el('ellipse',{cx:cx,cy:cy,rx:R*0.85,ry:R,fill:SKIN,stroke:INK,'stroke-width':1.8},s);var curve=pv==='aori'?-18:pv==='fukan'?18:0;
    el('path',{d:'M'+(cx-R*0.85)+','+(cy+8)+' Q'+(cx+Math.sin(rad(yaw))*R*0.8)+','+(cy+8+curve*2)+' '+(cx+R*0.85)+','+(cy+8),fill:'none',stroke:C.purple,'stroke-width':1.4,'stroke-dasharray':'4 4'},s);
    var ws=[];[-1,1].forEach(function(d){var az=d*30+yaw,vis=Math.max(0,Math.cos(rad(az)));ws.push([d,az,vis]);if(vis<0.05)return;var x=cx+Math.sin(rad(az))*R*0.82,w=34*vis,yy=cy+8+curve*(1-Math.pow(Math.sin(rad(az)),2));
      el('rect',{x:x-w/2,y:yy-22,width:w,height:40,fill:'none',stroke:C.teal,'stroke-width':1.4},s);el('ellipse',{cx:x,cy:yy,rx:w/2*0.9,ry:16,fill:'#fff',stroke:INK,'stroke-width':1.6},s);el('ellipse',{cx:x,cy:yy+2,rx:w/2*0.55,ry:12,fill:EYEC.sia},s);
      el('path',{d:'M'+(x-w/2)+','+(yy-10)+' Q'+x+','+(yy-24)+' '+(x+w/2)+','+(yy-10),fill:'none',stroke:INK,'stroke-width':3},s);});
    var nx=cx+Math.sin(rad(yaw))*R*0.85;el('path',{d:'M'+nx+','+(cy+30)+' l'+(yaw>0?6:-6)+',18 l'+(yaw>0?-8:8)+',2',fill:'none',stroke:INK,'stroke-width':1.6},s);
    var tx=320,ty=70;ktxt(s,tx,40,'Đầu nhìn từ trên xuống',{size:12.5,fill:C.muted});el('circle',{cx:tx+80,cy:ty+40,r:50,fill:SKIN,stroke:INK,'stroke-width':1.4},s);arrow(s,tx+80,ty+170,tx+80,ty+100,C.muted,2);ktxt(s,tx+80,ty+186,'Người xem',{size:11.5,anchor:'middle'});
    ws.forEach(function(e){var a=rad(e[1]);el('circle',{cx:tx+80+Math.sin(a)*50,cy:ty+40+Math.cos(a)*50,r:7,fill:e[2]>0.05?C.teal:'#c9ced6'},s);});
    var near=ws[0][2]>=ws[1][2]?ws[0]:ws[1],far=near===ws[0]?ws[1]:ws[0];ktxt(s,tx,ty+218,'độ rộng mắt gần '+f2(near[2]*100,0)+'% · độ rộng mắt xa '+f2(far[2]*100,0)+'%',{size:13,fill:C.ink,weight:700});
    out(h).innerHTML='Mặt '+yaw+'° xoay → độ rộng nhìn thấy = cos(góc giữa hướng mắt và hướng nhìn). Mắt gần cos('+Math.abs(near[1])+'°) = '+f2(near[2],2)+', mắt xa cos('+Math.abs(far[1])+'°) = <b>'+f2(far[2],2)+'</b>. '+(far[2]<0.05?'Mắt xa không nhìn thấy (góc nghiêng).':'Mắt xa sẽ hẹp hơn và dài hơn.')+(pv!=='front'?' '+(pv==='aori'?'Khi ngước nhìn lên, đường nối đuôi mắt và đầu mắt sẽ cong lồi lên trên.':'Khi nhìn xuống, đường cong đó sẽ phình xuống dưới.'):'');}
  draw();};

P.p3_gaze=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=300;ins.forEach(function(i){onIn(i,draw);});
  function draw(){var ax=+ins[0].value*6,ay=+ins[1].value*4,s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var cx=170,cy=150,R=110;
    el('circle',{cx:cx,cy:cy,r:R,fill:'none',stroke:C.grid,'stroke-width':1.4,'stroke-dasharray':'5 5'},s);var cp=el('clipPath',{id:'gz'},s);el('ellipse',{cx:cx,cy:cy,rx:R*0.95,ry:R*0.55},cp);
    el('ellipse',{cx:cx,cy:cy,rx:R*0.95,ry:R*0.55,fill:'#fff',stroke:INK,'stroke-width':2},s);var g=el('g',{'clip-path':'url(#gz)'},s);
    var ix=cx+Math.sin(rad(ax))*R,iy=cy-Math.sin(rad(ay))*R,sx=Math.cos(rad(ax)),sy=Math.cos(rad(ay));el('ellipse',{cx:ix,cy:iy,rx:R*0.42*sx,ry:R*0.42*sy,fill:EYEC.sia,stroke:INK,'stroke-width':1.2},g);el('ellipse',{cx:ix,cy:iy,rx:R*0.2*sx,ry:R*0.2*sy,fill:'#3a3640'},g);el('circle',{cx:ix-R*0.12*sx,cy:iy-R*0.12,r:9,fill:'#fff'},g);
    el('path',{d:'M'+(cx-R*1.0)+','+(cy-R*0.28)+' Q'+cx+','+(cy-R*0.85)+' '+(cx+R*1.0)+','+(cy-R*0.3),fill:'none',stroke:INK,'stroke-width':5,'stroke-linecap':'round'},s);
    ktxt(s,330,80,'Tỷ lệ chiều ngang con ngươi',{size:13,fill:C.muted});ktxt(s,330,110,f2(sx*100,0)+'%',{size:24,fill:C.teal,weight:700});ktxt(s,330,150,'Tỷ lệ chiều dọc',{size:13,fill:C.muted});ktxt(s,330,180,f2(sy*100,0)+'%',{size:24,fill:C.teal,weight:700});
    out(h).innerHTML='Tầm nhìn ngang '+ax+'°, theo chiều dọc '+ay+'° → đồng tử là một vòng dán trên bề mặt cầu nên bị dẹt đi theo độ xoay. Độ rộng ngang = cos('+Math.abs(ax)+'°) = <b>'+f2(sx,2)+'</b>. Nhìn thẳng thì gần như hình tròn, càng nhìn nghiêng thì càng thành hình elip dài theo chiều dọc.';}
  draw();};

var LIDNAME=[[15,'Mắt mở to'],[40,'Bắt đầu nhắm'],[60,'Nhắm hờ'],[80,'Ngay trước khi nửa mắt'],[98,'Nửa mắt·mắt híp'],[101,'Nhắm mắt']];
P.p3_lid=function(h){var c=ctl(h),inp=c.querySelector('input'),mode='calm',W=540,H=300;seg(h,'button',function(b){mode=b.dataset.m;draw();});onIn(inp,draw);
  function draw(){var v=+inp.value,k=v/100,s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var cx=170,cy=150,w=120,hh=60;var nm=LIDNAME.filter(function(x){return v<x[0];})[0][1];
    var top=cy-hh+k*hh*1.05,bot=cy+hh-k*hh*0.15;
    if(v<98){var cp=el('clipPath',{id:'ld'},s);el('path',{d:'M'+(cx-w)+','+cy+' Q'+cx+','+(top-hh*0.5*(1-k))+' '+(cx+w)+','+cy+' Q'+cx+','+(bot+hh*0.3)+' '+(cx-w)+','+cy+'Z'},cp);
      el('path',{d:'M'+(cx-w)+','+cy+' Q'+cx+','+(top-hh*0.5*(1-k))+' '+(cx+w)+','+cy+' Q'+cx+','+(bot+hh*0.3)+' '+(cx-w)+','+cy+'Z',fill:'#fff'},s);var g=el('g',{'clip-path':'url(#ld)'},s);
      el('circle',{cx:cx,cy:cy+4,r:52,fill:EYEC.sia},g);el('circle',{cx:cx,cy:cy+4,r:24,fill:'#3a3640'},g);el('rect',{x:cx-w,y:cy-hh*1.6,width:2*w,height:Math.max(0,top-(cy-hh*1.6)),fill:'#3b3550',opacity:0.2},g);
      el('path',{d:'M'+(cx-w)+','+cy+' Q'+cx+','+(top-hh*0.5*(1-k))+' '+(cx+w)+','+cy,fill:'none',stroke:INK,'stroke-width':6,'stroke-linecap':'round'},s);el('path',{d:'M'+(cx-w*0.8)+','+(cy+8)+' Q'+cx+','+(bot+hh*0.3)+' '+(cx+w*0.8)+','+(cy+8),fill:'none',stroke:INK,'stroke-width':2},s);}
    else{var up=mode==='calm'?1:-1;el('path',{d:'M'+(cx-w)+','+cy+' Q'+cx+','+(cy+up*hh*0.9)+' '+(cx+w)+','+cy,fill:'none',stroke:INK,'stroke-width':7,'stroke-linecap':'round'},s);if(mode==='squeeze')for(var i=0;i<3;i++)el('path',{d:'M'+(cx-w-6)+','+(cy-10+i*10)+' l-18,'+(i-1)*8,stroke:INK,'stroke-width':2},s);}
    el('line',{x1:cx-w-20,y1:cy,x2:cx+w+20,y2:cy,stroke:C.purple,'stroke-dasharray':'4 4'},s);
    ktxt(s,340,70,nm,{size:22,fill:C.teal,weight:700});ktxt(s,340,110,'Mi trên sụp xuống '+f2(k*100,0)+'%',{size:13.5,fill:C.ink});ktxt(s,340,138,'Mi dưới nâng lên '+f2(k*15,0)+'%',{size:13.5,fill:C.ink});
    if(v>=98)ktxt(s,340,180,mode==='calm'?'Đường cong rũ xuống ‿ (nhắm nhẹ)':mode==='smile'?'Đường cong lồi lên ⌒ (mắt cười)':'Lồi lên trên + nếp nhăn khóe mắt (nhắm chặt)',{size:13,fill:C.orange,weight:700});
    out(h).innerHTML='nhắm lại '+v+' → <b>'+nm+'</b>. Mí trên chủ yếu hạ xuống và mí dưới cũng nâng lên một chút (ở đây tối đa 15%). '+(v>=98?'Với mắt nhắm hẳn, hướng đường cong quyết định tâm trạng: nhắm nhẹ nhàng thì cong xuống, cười hoặc nhắm chặt thì phình lên trên.':'Nửa mắt là trạng thái mí trên và mí dưới cùng che đi tròng đen.');}
  draw();};

var EYE6={joy:['喜','Mắt xệ với khóe mắt rũ xuống. Để có ánh lấp lánh, phần lòng trắng để rộng rãi',{closed:'smile',mouth:0.8,open:0.4}],anger:['怒','Nhướng khóe mắt lên, con ngươi nhỏ lại, nhấn mạnh lòng trắng ở ba phía',{brow:-0.9,pupil:0.55,eye:0.85,mouth:-0.5,asym:0.3}],
  sad:['哀','Đường cong mí mắt thoai thoải, mí mắt nặng trĩu mở hờ',{brow:0.9,eye:0.6,mouth:-0.4}],ease:['楽','Mí mắt có đường cong mạnh mẽ, tương phản rõ giữa trắng, đen và xám',{brow:0.1,mouth:0.35,eye:0.95}],
  surprise:['驚','Mở to với đường cong sắc nhọn hình cánh cung và đồng tử nhỏ',{eye:1.45,pupil:0.45,browY:1,open:0.8,hairUp:0.6}],blank:['虚','Mi mắt gần như thẳng, đồng tử không tương phản (hoặc mắt trắng)',{eye:0.6,unfocus:1,mouth:0}]};
P.p3_mood=function(h){var k='joy',W=540,H=300;seg(h,'button',function(b){k=b.dataset.e;draw();});
  function draw(){var e=EYE6[k],s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);var f={who:'sia'};for(var q in e[2])f[q]=e[2][q];faceS(s,140,160,100,f);
    ktxt(s,300,70,e[0],{size:44,fill:C.teal,weight:700});wrapT(e[1],17).forEach(function(w,i){ktxt(s,300,120+i*26,w,{size:13.5,fill:C.ink});});
    out(h).innerHTML='<b>'+e[0]+'</b> — '+e[1]+'. Cùng một người, cùng một đôi mắt, nhưng đường mí mắt và kích thước đồng tử vẫn thay đổi theo tâm trạng.';}
  draw();};

/* ===================== 4부 · 빛과 그림자로 기분을 더한다 ===================== */
var LMOOD={top:'Mạnh từ phía trên — nghiêm túc·nặng nề',ul:'Nhẹ nhàng từ phía trên bên trái — mặc định điềm tĩnh',side:'Ngay bên cạnh — nửa khuôn mặt tối đi, thể hiện mâu thuẫn và quyết tâm',bottom:'Ngay bên dưới — Ánh sáng không có thường ngày nên tạo cảm giác rùng rợn',back:'Ngay phía sau (ngược sáng) — Khuôn mặt tối, chỉ có viền sáng nên mang ý nghĩa sâu xa'};
function faceShade(ctx,W,H,dir,k){var d=LDIR[dir],x0=W/2-d[0]*W/2,y0=H/2+d[1]*H/2,x1=W/2+d[0]*W/2,y1=H/2-d[1]*H/2;var gr=ctx.createLinearGradient(x0,y0,x1,y1);var back=dir==='back';
  gr.addColorStop(0,'rgba(40,30,60,'+(back?0.55*k:0)+')');gr.addColorStop(0.55,'rgba(40,30,60,'+(back?0.55*k:0.15*k)+')');gr.addColorStop(1,'rgba(40,30,60,'+(back?0.6*k:0.5*k)+')');ctx.fillStyle=gr;ctx.globalCompositeOperation='multiply';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';}
P.p4_dir=function(h){var c=ctl(h),inp=c.querySelector('input'),dir='ul',W=520,H=250;seg(h,'button',function(b){dir=b.dataset.d;draw();});onIn(inp,draw);var cv=canvasOf(h,W,H,560),ctx=cv.getContext('2d');var bust=offBust('haru',{bg:'#f4f6f9'},220);
  function draw(){var k=+inp.value/10;ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);sphere(ctx,125,125,100,[{d:LDIR[dir],k:0.95*k}],{amb:0.18,rim:dir==='back'?0.6*k:0});
    var t=document.createElement('canvas');t.width=220;t.height=220;var tc=t.getContext('2d');tc.drawImage(bust,0,0);faceShade(tc,220,220,dir,k);ctx.drawImage(t,280,15);
    out(h).innerHTML='<b>'+LNAME[dir]+'</b> ánh sáng, cường độ '+f2(k*10,0)+' → '+LMOOD[dir]+'. Độ sáng của mặt = cường độ × cos(góc giữa mặt và ánh sáng): mặt đón ánh sáng trực diện thì '+f2(k,2)+', mặt nghiêng 60° có '+f2(k*0.5,2)+', từ 90° trở lên bằng 0 (bóng tối).';}
  draw();};
P.p4_multi=function(h){var c=ctl(h),ins=c.querySelectorAll('input[type=range]'),chk=c.querySelector('input[type=checkbox]'),W=520,H=240;ins.forEach(function(i){onIn(i,draw);});chk.addEventListener('change',draw);var cv=canvasOf(h,W,H,560),ctx=cv.getContext('2d');
  function draw(){var a=+ins[0].value/10,b=+ins[1].value/10;ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);var t1=sphere(ctx,120,120,95,[{d:LDIR.top,k:b}],{amb:0.12,cel:chk.checked,count:true}),t2=sphere(ctx,390,120,95,[{d:LDIR.top,k:b},{d:LDIR.ul,k:a}],{amb:0.12,cel:chk.checked,count:true});
    ctx.fillStyle='#16212b';ctx.font='13px '+KFONT;ctx.textAlign='center';ctx.fillText('Một tia sáng ngay phía trên',120,234);ctx.fillText('+ ánh sáng yếu phía trên bên trái',390,234);
    var p=function(t){return ['Tối','Vừa','sáng'].map(function(n,i){return t[i]>0.005?n+' '+f2(t[i]*100,0)+'%':null;}).filter(Boolean).join(' · ');};var three=t2[0]>0.02&&t2[1]>0.02&&t2[2]>0.02;
    out(h).innerHTML='Một nguồn sáng: '+p(t1)+' — chỉ có hai tông: chỗ nhận ánh sáng và chỗ không nhận được.<br>Hai nguồn sáng: <b>'+p(t2)+'</b> — '+(three?'Giờ có <b>ba sắc độ</b>: nơi nhận cả hai nguồn sáng (sáng), nơi chỉ nhận một nguồn (trung), và nơi không nhận được (tối). Phần sáng giảm đi nhưng sự hiện diện trở nên sâu hơn.':'Một nguồn sáng quá yếu nên hầu như không có tông trung gian. Hãy tăng ánh sáng phía trên bên trái.');}
  draw();};
P.p4_rim=function(h){var ins=ctl(h).querySelectorAll('input'),W=520,H=240;ins.forEach(function(i){onIn(i,draw);});var cv=canvasOf(h,W,H,560),ctx=cv.getContext('2d');var bust=offBust('sia',{bg:'#f4f6f9'},200);
  function draw(){var rim=+ins[0].value/10,fill=+ins[1].value/10;ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);var t=sphere(ctx,120,120,100,[{d:LDIR.back,k:0.9}],{amb:0.06,rim:rim*2.2,fill:fill});
    var tc=document.createElement('canvas');tc.width=200;tc.height=200;var x=tc.getContext('2d');x.drawImage(bust,0,0);x.fillStyle='rgba(30,24,50,'+(0.6-fill*0.25)+')';x.globalCompositeOperation='multiply';x.fillRect(0,0,200,200);x.globalCompositeOperation='source-over';
    if(rim>0){x.strokeStyle='rgba(255,255,255,'+(0.3+rim*0.7)+')';x.lineWidth=2+rim*5;x.beginPath();x.ellipse(100,78,46,52,0,Math.PI*1.05,Math.PI*1.95);x.stroke();}ctx.drawImage(tc,300,20);
    out(h).innerHTML='Chỉ có ngược sáng thì khuôn mặt phần lớn sẽ tối (tối '+f2(t[0]*100,0)+'%). Ánh sáng viền '+f2(rim*10,0)+'làm viền trắng \\\'rìa\\\' theo đường nét, và tấm phản xạ '+f2(fill*10,0)+'làm sáng nhẹ khuôn mặt bằng ánh phản xạ từ mặt đất. Dùng khi muốn thể hiện biểu cảm trong cảnh đầy ý nghĩa.';}
  draw();};
var TOUCH={joy:['red'],anger:['shade'],sad:['blue'],ease:[],surprise:['red'],blank:['blue']};var TOUCHN={red:'Vạch chéo đỏ',blue:'Đường dọc (nhợt nhạt)',shade:'Bóng đổ trên mặt'};
P.p4_touch=function(h){var c=ctl(h),cks=c.querySelectorAll('input'),k='joy',W=540,H=300;seg(h,'button',function(b){k=b.dataset.e;cks.forEach(function(x){x.checked=TOUCH[k].indexOf(x.name)>=0;});draw();});cks.forEach(function(x){x.addEventListener('change',draw);});
  function draw(){var o={who:'haru'};var e=EYE6[k][2];for(var q in e)o[q]=e[q];cks.forEach(function(x){if(x.checked)o[x.name]=x.name==='shade'?0.8:1;});var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);faceS(s,150,160,105,o);
    var on=[].filter.call(cks,function(x){return x.checked;}).map(function(x){return TOUCHN[x.name];});var rec=TOUCH[k].map(function(n){return TOUCHN[n];});var same=on.join()===rec.join();
    ktxt(s,310,70,EYE6[k][0],{size:40,fill:C.teal,weight:700});ktxt(s,310,110,'Hiện tại: '+(on.join(', ')||'Không có nét vẽ'),{size:13.5,fill:C.ink});ktxt(s,310,138,'Khuyến nghị: '+(rec.join(', ')||'Hầu như không có nét vẽ'),{size:13.5,fill:same?C.green:C.orange,weight:700});
    out(h).innerHTML=EYE6[k][0]+' trên khuôn mặt '+(on.join(', ')||'Không có nét vẽ')+'. '+(same?'Giống với tổ hợp được khuyến nghị. ':'Khuyến nghị là '+(rec.join(', ')||'Hầu như không có nét vẽ')+' . ')+'Nét vẽ này là quy ước vẽ tâm trạng, không liên quan đến tính toán ánh sáng. Hãy đổi đánh dấu để xem nét vẽ không hợp làm lay chuyển tâm trạng ra sao.';}
  draw();};

/* ===================== 5부 · AI와 VFX로 표정 바꾸기 ===================== */
var EXN={joy:'joyful',anger:'angry',sad:'sad',ease:'relaxed and content',surprise:'surprised',blank:'blank, absent-minded',worry:'worried'};
var EXFACE={joy:'eyebrows relaxed in a soft curve, corners of the mouth lifted, eyes narrowed into upward arcs',anger:'inner eyebrows pulled down with a crease between the brows, eyes narrowed with small pupils, mouth pressed into a frown',
  sad:'inner eyebrows raised and drawn together, heavy half-lowered eyelids, mouth corners turned down',ease:'gently curved relaxed eyebrows, a faint smile, calm half-open eyes',surprise:'eyebrows raised high, eyes wide open with small pupils, mouth open in a round shape',
  blank:'eyebrows and mouth almost straight, unfocused eyes looking at nothing',worry:'inner eyebrows raised, lips slightly pressed, eyes glancing aside'};
var EXBODY={joy:'head tilted slightly up, shoulders raised, hands clasped near the chest',anger:'leaning slightly forward, neck pulled in, shoulders raised, fists clenched',sad:'head lowered, shoulders dropped, back slightly rounded',
  ease:'back straight and relaxed, head tilted a little, hands loose',surprise:'shoulders jumping up, hands raised near the mouth, hair lifted',blank:'shoulders slack and uneven, face pushed slightly forward',worry:'head slightly lowered, both hands held in front of the chest'};
var EXLIGHT={joy:'soft warm light from the upper left, a light rosy blush on the cheeks',anger:'strong light from above casting a shadow over the eyes',sad:'cool dim light from above, pale bluish tone on the upper face',
  ease:'soft even daylight from the upper left',surprise:'bright light from the upper left',blank:'flat dim light, low contrast',worry:'soft light from the upper left with a faint shadow over the eyes'};
var LVL={weak:'slightly ',mid:'',strong:'very '};
function exprPrompt(o){var who={haru:'Haru',sia:'Sia',moa:'Moa'}[o.who];var t=['Upper body portrait of '+who+' (match the attached reference exactly), an adult woman in her early twenties.'];var score=0,miss=[];
  if(o.emo){t.push('Emotion: '+LVL[o.lvl||'mid']+EXN[o.emo]+'.');score++;}else miss.push('Cảm xúc');
  if(o.face){t.push('Face: '+EXFACE[o.emo||'joy']+'.');score++;}else miss.push('Khuôn mặt (lông mày·miệng)');
  if(o.eyes){t.push('Eyes: '+(o.emo==='blank'?'no clear focus':'gaze direction and eyelid shape match the emotion')+'.');score++;}else miss.push('Mắt');
  if(o.body){t.push('Body: '+EXBODY[o.emo||'joy']+'.');score++;}else miss.push('Thân (đầu · cổ · vai)');
  if(o.light){t.push('Lighting: '+EXLIGHT[o.emo||'joy']+'.');score++;}else miss.push('Ánh sáng');
  if(o.neg){t.push('Keep the face identity, hair and outfit exactly as in the reference. Adult proportions. No text, no logos, no exaggerated cartoon symbols.');score++;}else miss.push('Cấm·cố định');
  return {text:t.join('\n'),score:score,miss:miss};}
function exprForm(host,cb){var f=document.createElement('div');f.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px 14px;width:100%';host.appendChild(f);
  f.innerHTML='<label>Mô hình <select name="who"><option value="haru">Haru</option><option value="sia">Sia</option><option value="moa">Moa</option></select></label>'+
   '<label>Cảm xúc <select name="emo"><option value="">(Để trống)</option><option value="joy" selected>喜 Vui mừng</option><option value="anger">怒 Giận dữ</option><option value="sad">哀 Buồn</option><option value="ease">楽 Thư thái</option><option value="surprise">驚 Ngạc nhiên</option><option value="blank">虚 Thẫn thờ</option><option value="worry">Lo lắng</option></select></label>'+
   '<label>Cường độ <select name="lvl"><option value="weak">Yếu</option><option value="mid" selected>Vừa</option><option value="strong">Mạnh</option></select></label>'+
   '<label><input type="checkbox" name="face" checked> Khuôn mặt (lông mày·miệng)</label><label><input type="checkbox" name="eyes"> Mắt (ánh nhìn·mí mắt)</label><label><input type="checkbox" name="body"> Cơ thể (đầu·cổ·vai)</label><label><input type="checkbox" name="light"> Ánh sáng</label><label><input type="checkbox" name="neg"> Cố định·cấm</label>';
  f.querySelectorAll('select,input').forEach(function(x){x.addEventListener('change',cb);});
  return function(){var o={};f.querySelectorAll('select').forEach(function(x){o[x.name]=x.value;});f.querySelectorAll('input').forEach(function(x){o[x.name]=x.checked;});return o;};}
P.p5_prompt=function(h){h.innerHTML='';var get=exprForm(h,draw);var pb=document.createElement('div');pb.className='promptbox';pb.innerHTML='<b>Câu mô tả nét mặt đã ghép</b><pre aria-live="polite"></pre><button type="button" class="btn copy">Sao chép</button>';h.appendChild(pb);
  function draw(){var o=get(),r=exprPrompt(o);pb.querySelector('pre').textContent=r.text;out(h).innerHTML='Bảng kiểm tra <b>'+r.score+' / 6</b>'+(r.miss.length?' — mảnh còn thiếu: '+r.miss.join(', ')+'. Chỉ cần đưa một từ cảm xúc, công cụ sẽ chỉ đổi khuôn mặt và giữ nguyên cơ thể và ánh sáng như bình thường.':' — đã bao gồm cảm xúc, khuôn mặt, mắt, cơ thể, ánh sáng và các yếu tố cố định.');}
  draw();};
var MASKS={mouth:[216,352,80,50,'Miệng'],eyes:[176,286,160,60,'Mắt·lông mày'],face:[156,156,200,240,'Toàn bộ khuôn mặt'],head:[106,60,300,380,'Đến tận đầu']};
P.p5_mask=function(h){var c=ctl(h),inp=c.querySelector('input'),k='eyes',W=256,H=384;seg(h,'button',function(b){k=b.dataset.k;draw();});onIn(inp,draw);var cv=canvasOf(h,W,H,300),ctx=cv.getContext('2d');var bust=offBust('haru',{bg:'#f4f6f9'},256);
  function draw(){var fe=+inp.value,m=MASKS[k],sc=0.5;ctx.fillStyle='#f4f6f9';ctx.fillRect(0,0,W,H);ctx.drawImage(bust,0,40);ctx.fillStyle='#A99AC8';ctx.fillRect(0,296,W,88);
    ctx.save();ctx.fillStyle='rgba(232,115,26,0.45)';ctx.shadowColor='rgba(232,115,26,0.9)';ctx.shadowBlur=fe;ctx.fillRect(m[0]*sc,m[1]*sc,m[2]*sc,m[3]*sc);ctx.restore();
    var area=m[2]*m[3],tot=512*768;out(h).innerHTML='Vùng che khuất <b>'+m[4]+'</b> '+m[2]+'×'+m[3]+' = '+area+' → tỉ lệ thay đổi = '+area+' ÷ '+tot+' = <b>'+f2(area/tot*100,1)+'%</b>. '+(k==='head'?'Nếu che cả đầu, các giá trị cố định như vằn hay sọc xanh navy cũng sẽ được vẽ lại, dễ khiến nhân vật trở thành người khác.':k==='face'?'Toàn bộ khuôn mặt thay đổi biểu cảm nhiều, nhưng hình dạng mặt và màu mắt có thể bị lung lay.':'Che càng nhỏ thì phần còn lại càng giữ nguyên. Biểu cảm phần lớn thay đổi chỉ với hai vùng mắt·lông mày và miệng.')+(fe>10?' làm mờ đường viền ('+fe+'px) thì đường nối sẽ ít lộ hơn.':'');}
  draw();};
var BS=['Nụ cười','Hạ khóe miệng','Nâng phần đuôi lông mày','Hạ lông mày','Mở to mắt','Há miệng'];
P.p5_blend=function(h){var ins=ctl(h).querySelectorAll('input'),W=540,H=320;ins.forEach(function(i){onIn(i,draw);});
  function draw(){var w=[].map.call(ins,function(i){return +i.value/10;});var mouthPx=10*w[0]-8*w[1],brow=w[2]-w[3];var o={who:'sia',mouth:clamp(mouthPx/10,-1,1),brow:clamp(brow,-1,1),wrinkle:w[3]>0.5?2:0,eye:1+0.45*w[4]-0.2*w[0],pupil:1-0.4*w[4],open:w[5],browY:w[4]*0.8,closed:w[0]>0.85&&w[4]<0.2?'smile':''};
    var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);faceS(s,140,170,100,o);
    BS.forEach(function(n,i){el('rect',{x:330,y:40+i*36,width:180,height:16,rx:4,fill:'#e3e8ee'},s);el('rect',{x:330,y:40+i*36,width:180*w[i],height:16,rx:4,fill:C.purple},s);ktxt(s,330,36+i*36,n+' '+f2(w[i],1),{size:12,fill:C.ink});});
    var warn=[];if(w[2]>0.3&&w[3]>0.3)warn.push('Nâng và hạ lông mày triệt tiêu lẫn nhau');if(w[0]>0.5&&w[3]>0.5)warn.push('Cười nhưng hạ lông mày nên thành nụ cười hiểm độc');if(w[0]>0.4&&w[2]>0.6)warn.push('Cười nhưng lông mày nhướng lên nên thành nụ cười bối rối');
    var near=EMO[emoNearest({brow:o.brow,mouth:o.mouth,open:o.open,eye:o.eye,pupil:o.pupil})].n;
    out(h).innerHTML='Độ cao khóe miệng = +10px × '+f2(w[0],1)+' − 8px × '+f2(w[1],1)+' = <b>'+num(mouthPx,1)+'px</b>. Cảm xúc cơ bản gần nhất: <b>'+near+'</b>. '+(warn.length?'Lưu ý: '+warn.join(' / ')+'.':'Trộn các giá trị để tạo biểu cảm mong muốn. Trong VFX, các giá trị này được thay đổi theo thời gian để làm biểu cảm chuyển động.');}
  draw();};
var STF={pixel:[1.6,'Pixel'],anime:[1.3,'Phong cách anime'],semireal:[1.0,'Nửa thực tế'],photo:[0.7,'Phong cách hiện thực']};
P.p5_style=function(h){var c=ctl(h),inp=c.querySelector('input'),sel=c.querySelector('select'),sty='anime',W=260,H=260;seg(h,'button',function(b){sty=b.dataset.s;draw();});onIn(inp,draw);sel.addEventListener('change',draw);var cv=canvasOf(h,W,H,300),ctx=cv.getContext('2d');var tok=0;
  function draw(){var e=sel.value,v=+inp.value/10,f=STF[sty][0],eff=Math.min(1,v*f),t=EMO[e];var o={who:'moa',brow:t.brow*eff,mouth:t.mouth*eff,open:t.open*eff,eye:1+(t.eye-1)*eff,pupil:1+(t.pupil-1)*eff,hairUp:e==='surprise'&&sty!=='photo'?0.5*eff:0,red:e==='joy'&&sty==='anime'&&eff>0.6};
    var svg=document.createElementNS(NS,'svg');svg.setAttribute('xmlns',NS);svg.setAttribute('viewBox','0 0 260 260');svg.setAttribute('width',260);svg.setAttribute('height',260);el('rect',{x:0,y:0,width:260,height:260,fill:'#f4f6f9'},svg);faceS(svg,130,140,85,o);
    var img=new Image(),my=++tok;img.onload=function(){if(my!==tok)return;var t2=document.createElement('canvas');t2.width=260;t2.height=260;t2.getContext('2d').drawImage(img,0,0);pixelate(t2,cv,sty==='pixel'?8:1);
      if(sty==='photo'){ctx.fillStyle='rgba(120,100,90,0.08)';ctx.fillRect(0,0,W,H);}};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    out(h).innerHTML=STF[sty][1]+' hệ số phóng đại '+f+' × cường độ '+f2(v,1)+' = giá trị biểu cảm thực tế <b>'+f2(eff,2)+'</b>'+(v*f>1?' (dừng ở 1)':'')+'. '+(sty==='photo'?'Phong cách thực tế chỉ cử động cơ mặt một chút và truyền đạt cảm xúc qua bóng đổ và nếp nhăn.':sty==='pixel'?'Pixel chỉ có vài chấm cho mắt và miệng nên phải phóng đại mạnh mới đọc được.':'');}
  draw();};

/* ===================== 6부 · 진단 ===================== */
var CHECK=['① Cơ thể — đầu, cổ, vai, tay','② Lông mày·miệng','③ Mắt·mi mắt','④ Ánh sáng·chạm','⑤ Câu·vùng che khuất'];
var FAILAT=[0,0,1,2,2,3,4,4];
var FAILWHY=['Mặt cười nhưng thân đứng nghiêm nên tâm trạng bị đứt đoạn khỏi cơ thể.','Thân đối diện chính diện nhưng chỉ riêng khuôn mặt quay hẳn sang bên, khiến cổ trông như bị gãy.','Nói là giận nhưng phần trong lông mày nhướng lên nên trông buồn.','Nói là ngạc nhiên nhưng con ngươi mở to và lấp lánh, trông như niềm vui.','Đôi mắt đang cười nhưng đường mi cụp xuống khiến trông buồn ngủ.','Đặt ánh sáng mạnh từ phía dưới vào cảnh buồn khiến nó trông rợn người.','Chỉ ghi \\\'vô cảm\\\' nên công cụ đã thêm nụ cười mặc định.','Định chỉ đổi biểu cảm nhưng lại che cả đầu nên trở thành người khác.'];
P.p6_check=function(h){var c=ctl(h),sel=c.querySelector('select');h.innerHTML='';var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px';h.appendChild(list);var done=0;
  function build(){list.innerHTML='';done=0;CHECK.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='btn';b.style.textAlign='left';b.textContent=t;b.addEventListener('click',function(){press(i,b);});list.appendChild(b);});out(h).innerHTML='Hãy nhấn bảng kiểm tra <b>từ trên xuống</b>.';}
  function press(i,b){var f=+sel.value,at=FAILAT[f];if(i!==done){out(h).innerHTML='Làm theo thứ tự! Trước hết <b>'+CHECK[done]+'</b> để xem. Thứ tự từ khối lớn (cơ thể) đến biểu hiện nhỏ.';return;}
    if(i<at){b.style.borderColor=C.green;b.style.background='#ecf7ef';b.textContent=CHECK[i]+' — qua';done++;out(h).innerHTML=CHECK[i]+' Qua. Chuyển sang mục tiếp theo.';}
    else{b.style.borderColor=C.red;b.style.background='#fdeceb';b.textContent=CHECK[i]+' — vướng ở đây';done=99;out(h).innerHTML='<b>'+CHECK[i]+'</b> bị mắc lần đầu tại: '+FAILWHY[f]+' Thẻ lỗi bên dưới f'+(f+1)+'Hãy xem mảnh cần sửa tại .';}}
  sel.addEventListener('change',build);build();};
function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};

/* ===================== 실전 연습장 ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'stage');
  stage();faceshop();lightroom();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
var SIT={blame:['Trách móc','Vặn hỏi: "Rốt cuộc cậu định làm thế nào?"'],worry:['Lo lắng','Lo lắng hỏi: "Phải làm sao đây…"'],joy:['Vui mừng','Hào hứng hỏi: "Thật à? Cậu định làm thế nào!"'],relax:['Thoải mái','Thong thả nói: "Thì, làm thế nào cũng được thôi"'],anger:['Kìm nén cơn giận','Kìm cơn giận mà hỏi: "…Rốt cuộc cậu định làm gì"']};
function stage(){var S=document.getElementById('stage');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,got={};
  function upd(){var sit=q('sit').value,o={arms:q('arms').value,lean:+q('lean').value,roll:+q('roll').value,pitch:+q('pitch').value/10,sUp:+q('sup').value/10};var m=moodFromPose(o);
    var want={blame:['blame'],worry:['worry'],joy:['joy'],relax:['relax','calm'],anger:['anger']}[sit],ok=want.indexOf(m.k)>=0;
    if(touched&&ok)got[sit]=got[sit]||{};if(touched&&sit==='worry'&&ok&&o.pitch<=-0.3&&o.arms==='chest')got.worry2=1;if(touched&&sit==='joy'&&ok&&o.sUp>=0.6)got.joy2=1;
    board(S.querySelector('.board'),[['Cảm xúc mục tiêu',SIT[sit][0],true],['Tâm trạng được đọc ra',m.name,ok],['Đầu',o.pitch>0.2?'Nâng lên (tươi sáng)':o.pitch<-0.2?'Cúi đầu (tối đi)':'Chính diện',true],['Vai',o.sUp>=0.6?'Nâng lên':'Bình thường',true]]);
    var s=el('svg',{viewBox:'0 0 360 330',role:'img','aria-label':'Tư thế trên sân khấu'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:330,fill:'#fbfcfd'},s);
    var o2={};for(var k in o)o2[k]=o[k];o2.who='sia';o2.face=FACE1[m.k]||{};figure(s,180,322,108,o2);
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Hình bóng tư thế'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);el('rect',{x:0,y:0,width:360,height:200,fill:'#eef1f5'},s2);var o3={};for(var k2 in o)o3[k2]=o[k2];o3.sil=true;figure(s2,180,196,64,o3);ktxt(s2,10,20,'Có đọc được chỉ qua hình bóng không?',{size:12,fill:C.muted});
    var M=[!!got.blame,!!got.worry2,!!got.joy2];missions(S.querySelector('.missions'),M,touched);
    say(S.querySelector('.talk'),[['doctor','e10','Tiến sĩ','Lời thoại: '+SIT[sit][1]+'.'],['sia','e10','Sia','Tư thế hiện tại là \\\''+m.name+'\\\' được đọc là. '+m.why.join(' / ')+'.'],['fruitfly','e09','Ruồi giấm',ok?'Đã khớp với mục tiêu. Hãy kiểm tra xem cảm xúc đó có đọc được qua đường nét bóng dáng hay không.':'Hãy đổi hình dáng cánh tay trước. Trong hình bóng, cánh tay là thứ được đọc ra đầu tiên.'],['jupanbot','e16','AbaBot',ok?'Đúng rồi! Tình huống tiếp theo tôi cũng sẽ đoán đúng!':'Chỉ đổi biểu cảm là được chứ… à, thân thể đi trước rồi!']]);}
  wire(S,function(){touched=true;upd();});upd();}
function faceshop(){var S=document.getElementById('faceshop');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,best={};
  function upd(){var tg=q('target').value,o={brow:+q('brow').value/10,mouth:+q('mouth').value/10,open:+q('open').value/10,eye:+q('eye').value/10,pupil:+q('pupil').value/10};var sc=emoMatch(o,tg),near=emoNearest(o);
    if(touched)best[tg]=Math.max(best[tg]||0,sc);
    board(S.querySelector('.board'),[['Mục tiêu',EMO[tg].n,true],['Giống nhau',f2(sc,0)+'%',sc>=80],['Cảm xúc gần nhất',EMO[near].n,near===tg],['Con ngươi',f2(o.pupil*100,0)+'%',true]]);
    var s=el('svg',{viewBox:'0 0 360 330',role:'img','aria-label':'Biểu cảm do tôi tạo'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:330,fill:'#fbfcfd'},s);
    var fo={who:'moa',brow:o.brow,mouth:o.mouth,open:o.open,eye:o.eye,pupil:o.pupil,hairUp:tg==='surprise'&&o.eye>1.2?0.5:0,closed:o.eye<0.2?(o.mouth>0.3?'smile':'calm'):''};faceS(s,180,175,110,fo);
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Độ tương đồng với sáu cảm xúc'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    EMOK.forEach(function(k,i){var v=emoMatch(o,k);el('rect',{x:110,y:12+i*31,width:230*v/100,height:20,rx:4,fill:k===tg?C.teal:'#c9d3e6'},s2);ktxt(s2,104,27+i*31,EMO[k].n,{size:12.5,anchor:'end',fill:C.ink});ktxt(s2,116+230*v/100,27+i*31,f2(v,0)+'%',{size:11.5});});
    var M=[(best.joy||0)>=80,(best.anger||0)>=80,(best.surprise||0)>=80];missions(S.querySelector('.missions'),M,touched);
    var t=EMO[tg],tip=[];if(Math.abs(o.brow-t.brow)>0.4)tip.push('Phần đuôi lông mày '+(o.brow<t.brow?'Hãy nâng lên':'Hạ xuống'));if(Math.abs(o.mouth-t.mouth)>0.4)tip.push('Khóe miệng '+(o.mouth<t.mouth?'Hãy nâng lên':'Hạ xuống'));if(Math.abs(o.pupil-t.pupil)>0.3)tip.push('Con ngươi '+(o.pupil<t.pupil?'Hãy tăng lên':'Hãy giảm xuống'));
    var dd=emoDist(o,tg);say(S.querySelector('.talk'),[['doctor','e10','Tiến sĩ','Mục tiêu là '+t.n+'. Độ giống = 100 − khoảng cách × 55 = 100 − '+f2(dd,2)+' × 55 = '+f2(sc,0)+'%. Khoảng cách là căn bậc hai của tổng bình phương các chênh lệch về lông mày, khóe miệng, độ mở miệng, chênh lệch độ mở mắt ÷ 1.2 và chênh lệch đồng tử ÷ 0.8 (55, 1.2, 0.8 là các giá trị hiệu chỉnh minh họa).'],['haru','e10','Trợ lý',tip.length?tip.join(', ')+'.':'Lông mày, miệng và mắt đều đúng rồi!'],['fruitfly','e09','Ruồi giấm',tg==='surprise'?'Ngạc nhiên thì mở to mắt, con ngươi nhỏ lại. Làm ngược lại sẽ trông như niềm vui.':'Chỉnh lông mày và miệng trước sẽ nhanh hơn.'],['jupanbot','e16','AbaBot',sc>=80?'vượt 80%!':'Nâng hết lên mức tối đa thì… không ổn rồi.']]);}
  wire(S,function(){touched=true;upd();});upd();}
var SCENE={mystery:['Đầy ý nghĩa','Cảnh lật ngược, hỏi khẽ: "…Vậy, cậu định làm thế nào?"'],warm:['Niềm vui ấm áp','Cảnh nghe tin tốt và mỉm cười'],horror:['Rợn người','Cảnh kể chuyện ma'],gloom:['Chán nản','Cảnh nghe tin thất bại và cúi đầu']};
function sceneOk(sc,o){if(sc==='mystery')return o.dir==='back'&&o.rim>=5;if(sc==='warm')return (o.dir==='ul'||o.dir==='top')&&o.red&&!o.blue;if(sc==='horror')return o.dir==='bottom'&&o.k>=6;if(sc==='gloom')return (o.blue||o.shade)&&!o.red&&(o.dir==='top'||o.dir==='back');return false;}
function lightroom(){var S=document.getElementById('lightroom');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,got={};var cv=document.createElement('canvas');cv.width=360;cv.height=200;cv.style.cssText='width:100%;border-radius:10px';cv.setAttribute('role','img');cv.setAttribute('aria-label','Quả bóng đón ánh sáng');var ctx=cv.getContext('2d');
  function upd(){var sc=q('scene').value,o={dir:q('dir').value,k:+q('k').value,rim:+q('rim').value,red:q('red').checked,blue:q('blue').checked,shade:q('shade').checked};var ok=sceneOk(sc,o);if(touched&&ok)got[sc]=1;
    board(S.querySelector('.board'),[['Cảnh',SCENE[sc][0],true],['Ánh sáng',LNAME[o.dir].split('(')[0]+' · '+o.k,true],['Ánh sáng viền',o.rim,true],['Đồng bộ không khí',ok?'Đúng':'Chưa',ok]]);
    var s=el('svg',{viewBox:'0 0 360 330',role:'img','aria-label':'Khuôn mặt có ánh sáng và nét vẽ'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:330,fill:o.dir==='back'?'#2c2a3a':'#fbfcfd'},s);
    var emo={mystery:{brow:-0.1,mouth:0.2,gx:0.5},warm:{closed:'smile',mouth:0.8,open:0.4},horror:{brow:-0.2,mouth:0.3,eye:1.1,pupil:0.6},gloom:{brow:0.8,mouth:-0.4,eye:0.7}}[sc];var fo={who:'haru',red:o.red,blue:o.blue,shade:o.shade?0.8:(o.dir==='top'&&o.k>=6?0.4:0)};for(var k in emo)fo[k]=emo[k];
    faceS(s,180,170,110,fo);var d=LDIR[o.dir];var gr=el('defs',{},s);var lg=el('linearGradient',{id:'lr',x1:String(0.5-d[0]/2),y1:String(0.5+d[1]/2),x2:String(0.5+d[0]/2),y2:String(0.5-d[1]/2)},gr);el('stop',{offset:'0','stop-color':'#000','stop-opacity':o.dir==='back'?0.5*o.k/10:0},lg);el('stop',{offset:'1','stop-color':'#000','stop-opacity':0.55*o.k/10},lg);
    el('ellipse',{cx:180,cy:170,rx:90,ry:110,fill:'url(#lr)'},s);if(o.rim)el('ellipse',{cx:180,cy:170,rx:91,ry:111,fill:'none',stroke:'#fff','stroke-width':o.rim*0.7,opacity:0.85},s);
    var g2=S.querySelector('.g2');if(!g2.contains(cv)){g2.innerHTML='';g2.appendChild(cv);}ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,360,200);sphere(ctx,180,100,90,[{d:LDIR[o.dir],k:o.k/10}],{amb:0.12,rim:o.rim/10});
    var M=[!!got.mystery,!!got.horror,!!(got.warm&&got.gloom)];missions(S.querySelector('.missions'),M,touched);
    say(S.querySelector('.talk'),[['doctor','e10','Tiến sĩ','Cảnh: '+SCENE[sc][1]+'.'],['haru','e10','Trợ lý',ok?'Ánh sáng và nét vẽ đã hợp với không khí cảnh này!':'Không khí vẫn khác. '+LMOOD[o.dir]+'.'],['fruitfly','e09','Ruồi giấm',sc==='mystery'?'Hãy cho ánh sáng viền đủ nhiều khi ngược sáng.':sc==='horror'?'Hãy thử đặt ánh sáng từ phía bình thường không có.':sc==='warm'?'Vạch chéo đỏ là sự ấm áp, đường kẻ dọc là sự nhợt nhạt.':'Hãy thử dùng đường dọc nhợt nhạt hoặc bóng tối trên mặt.'],['jupanbot','e16','AbaBot',o.red&&o.blue?'Vừa đỏ vừa xanh! …Pha trộn vào nghe thật kỳ lạ nhỉ.':'Ánh sáng thì giải quyết bằng độ sáng màn hình của tôi thì sao…?']]);}
  wire(S,function(){touched=true;upd();});upd();}
var DESK_CA=['Cơ thể không khớp với cảm xúc','Bỏ qua phạm vi cử động của cổ','Hướng lông mày ngược lại','Kích thước con ngươi ngược lại','Đường cong mắt nhắm ngược lại','Hướng ánh sáng ngược với tâm trạng','Câu thiếu biểu cảm','Vùng che khuất quá nhiều'];
var DESK_SYM=['Mặt cười tươi nhưng thân cứng đơ như đứng nghiêm','Thân đối diện chính diện nhưng chỉ riêng khuôn mặt quay hẳn sang một bên','Cảnh giận dữ nhưng phần trong lông mày nhướng lên nên trông buồn','Cảnh giật mình bất ngờ nhưng đôi mắt mở to và lấp lánh','Cười và nhắm mắt nhưng đường cong mắt rũ xuống trông buồn ngủ','Chiếu ánh sáng mạnh từ phía dưới vào cảnh buồn, trông rợn người','Ghi là vô cảm nhưng lại xuất hiện một nụ cười nhẹ nhàng','Chỉ đổi biểu cảm mà kiểu tóc và khuôn mặt cũng thay đổi'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='Triệu chứng: '+SYM[cur];var o=S.querySelector('.opts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Chuỗi đáp đúng',streak,streak>=3],['Loại đã đoán trúng',n+' / 8',n===8],['Đoán trúng',right,right>0],['Sai',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Loại thất bại đã đoán trúng'});var g=S.querySelector('.g2');g.innerHTML='';g.appendChild(s);CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:seen[i]?C.green:C.muted,weight:700});});
    say(S.querySelector('.talk'),[['doctor','e10','Tiến sĩ','Thứ tự: thân → lông mày·miệng → mắt → ánh sáng·nét vẽ → câu văn·vùng che.'],['haru','e10','Trợ lý','Liên tiếp '+streak+'cái, loại đã đoán đúng '+n+' / 8.'],['x2','e09','Ban đánh giá X2',wrong?'Hãy xem lại các sai sót ở thẻ thất bại phần 6.':'Chưa có gì sai cả!'],['jupanbot','e16','AbaBot',streak>=3?'Chuỗi đáp đúng! Tôi biết rõ vì đó là bản thất bại do chính tôi làm!':'Câu tiếp theo để tôi đoán!']]);}
  next();upd();}

/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b)return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Đã sao chép';},function(){b.textContent='Hãy tự chọn và sao chép';});else b.textContent='Hãy tự chọn và sao chép';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Tìm khái niệm (ví dụ: bóng đổ, nếp nhăn, cường độ)';inp.setAttribute('aria-label','Tìm kiếm chỉ mục kiến thức');
  var TY={Concept:'Khái niệm',Method:'Phương pháp',Analogy:'Ẩn dụ',Application:'Công dụng',OpenQuestion:'Câu hỏi mở',Topic:'Lĩnh vực chủ đề'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(((n.label||{}).ko||n.id)+' '+((n.label||{}).en||'')+' '+((n.definition||{}).ko||'')).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?((m.label||{}).ko||m.id):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+((n.label||{}).ko||n.id)+'</b><span class="muted">'+((n.label||{}).en||'')+'</span><div>'+((n.definition||{}).ko||'')+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Lân cận: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+(/\.html$/.test(n.page)?'':'.html')+n.anchor+'">Xem phần giải thích →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+((n.label||{}).ko||n.id)+'"@ko , "'+((n.label||{}).en||'')+'"@en ;\n  rdfs:comment "'+((n.definition||{}).ko||'').replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,((n.label||{}).ko||n.id),((n.label||{}).en||''),n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Không thể tải thí nghiệm.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
