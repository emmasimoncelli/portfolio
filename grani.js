/* Mind · grani animati (copiato dalle linee guida di Mind; qui le animazioni partono sempre): pallini tondi che prendono la forma dei tracciati originali, respirano e si raccolgono */
var Grani=(function(){
var RM=false,DPR=Math.min(2,devicePixelRatio||1),CACHE={};

/* punti dentro un tracciato, in unità del suo viewBox; più radi verso il basso a destra, come la grana del sito */
function punti(d,vb,N,fade){var k=d.length+'|'+d.slice(0,32)+'|'+N+'|'+fade;if(CACHE[k])return CACHE[k];
 var sc=320/Math.max(vb[2],vb[3]),w=Math.ceil(vb[2]*sc),h=Math.ceil(vb[3]*sc),c=document.createElement('canvas');c.width=w;c.height=h;
 var g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(-vb[0],-vb[1]);g.fill(new Path2D(d),'evenodd');
 var a=g.getImageData(0,0,w,h).data,ins=[],q;for(q=0;q<w*h;q++)if(a[q*4+3]>120)ins.push(q);
 var P=[],n=0;if(!ins.length)return [];
 while(P.length<N&&n++<N*60){var p=ins[(Math.random()*ins.length)|0],x=(p%w+Math.random())/w,y=((p/w|0)+Math.random())/h,t=(x*.4+y*.9-.1)/1.2;t=t<0?0:t>1?1:t;if(Math.random()>1-fade*t)continue;P.push([vb[0]+x*vb[2],vb[1]+y*vb[3]])}
 return CACHE[k]=P}

/* forma che sta al centro del riquadro, con un margine */
function centro(fr,dx,dy){return function(W,H,vb){var s=Math.min(W*fr/vb[2],H*fr/vb[3]);return{x:(W-vb[2]*s)/2-vb[0]*s+(dx||0)*W,y:(H-vb[3]*s)/2-vb[1]*s+(dy||0)*H,s:s}}}

function campo(cv,o){
 var x=cv.getContext('2d'),P=[],W=0,H=0,vis=false,last=0,pts=null,vb=null,pl=null,b=null,libero=!!o.libero,s=o.breathe?0:1,t0=performance.now(),mode='auto',idle=0,primo=true;
 for(var i=0;i<o.n;i++)P.push({x:0,y:0,a:Math.random()*6.283,far:Math.pow(Math.random(),2.6),k:.5+Math.random()*1.1,r:.7+Math.random()*.6,c2:Math.random()<(o.mix||0),sp:.6+Math.random()*.8,ph:Math.random()*6.283});
 function luogo(){if(pts&&W)b=pl(W,H,vb)}
 function size(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(w===W&&h===H)return;
  if(W)P.forEach(function(p){p.x*=w/W;p.y*=h/H});W=w;H=h;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);luogo();
  if(primo){primo=false;P.forEach(function(p,i){if(RM&&pts&&!libero){var t=meta(p,i,0);p.x=t[0];p.y=t[1]}else{p.x=Math.random()*W;p.y=Math.random()*H}})}
  if(RM)draw()}
 /* dove deve andare ogni pallino: dentro la forma, spostato in fuori quando espira */
 function meta(p,i,t){var f=pts[i%pts.length],tx=b.x+f[0]*b.s,ty=b.y+f[1]*b.s;
  if(o.breathe||o.apri){var L=Math.max(vb[2],vb[3])*b.s,off=(1-s)*p.far*(o.amp||.55)*L;tx+=(Math.cos(p.a)*.7+.3)*off;ty+=(Math.sin(p.a)*.7+.5)*off}
  var mo=o.mossa===undefined?1.2:o.mossa;return [tx+Math.sin(t*.7+p.ph)*mo,ty+Math.cos(t*.6+p.ph*1.3)*mo*.8]}
 function draw(){x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,0,W,H);
  [false,true].forEach(function(c2){if(c2&&!o.col2)return;x.fillStyle=c2?o.col2:o.col;x.beginPath();P.forEach(function(p){if(!!p.c2!==c2&&o.col2)return;var r=o.r*p.r;x.moveTo(p.x+r,p.y);x.arc(p.x,p.y,r,0,6.283)});x.fill()})}
 function frame(now){if(!vis)return;requestAnimationFrame(frame);var dt=Math.min(.05,(now-last)/1000);last=now;if(!W)return;var t=now/1000;
  if(o.breathe){if(mode==='auto'){var ph=((now-t0)/1000%10)/10,tg=ph<.4?(1-Math.cos(Math.PI*ph/.4))/2:(1+Math.cos(Math.PI*(ph-.4)/.6))/2;s+=(tg-s)*Math.min(1,dt*3)}
   else if(mode==='in')s+=(1-s)*dt/1.2;else{s-=s*dt/1.8;idle+=dt;if(idle>6){mode='auto';t0=now-9500}}}
  else if(o.apri)s+=((1-(o.ap||0))-s)*Math.min(1,dt*2.2);
  if(o.rt)o.r+=(o.rt-o.r)*Math.min(1,dt*3);
  P.forEach(function(p,i){
   if(!libero&&pts&&b){var m=meta(p,i,t),e=1-Math.exp(-p.k*2.2*dt);p.x+=(m[0]-p.x)*e;p.y+=(m[1]-p.y)*e}
   else{p.a+=Math.sin(t*.3+p.ph)*.6*dt;var sp=(o.vel||12)*p.sp*dt;p.x+=Math.cos(p.a)*sp;p.y+=Math.sin(p.a)*sp*.6-1*dt;if(p.x<-6)p.x=W+6;if(p.x>W+6)p.x=-6;if(p.y<-6)p.y=H+6;if(p.y>H+6)p.y=-6}});
  draw()}
 new ResizeObserver(size).observe(cv);size();
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(RM){if(v)draw();return}if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(frame)}else if(!v)vis=false}).observe(cv);
 /* tenere premuto: inspira; lasciare: espira */
 if(o.hold&&!RM){var h=o.hold;h.addEventListener('pointerdown',function(e){h.setPointerCapture&&h.setPointerCapture(e.pointerId);mode='in'});['pointerup','pointercancel','lostpointercapture'].forEach(function(k){h.addEventListener(k,function(){if(mode==='in'){mode='out';idle=0}})});
  h.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();mode='in'}});h.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter'){mode='out';idle=0}})}
 var api={
  forma:function(d,v,place){pts=punti(d,v,o.n,o.fade===undefined?.6:o.fade);vb=v;pl=place||centro(.8);luogo();P.forEach(function(p){p.k=.5+Math.random()*1.1});if(RM&&W){P.forEach(function(p,i){var t=meta(p,i,0);p.x=t[0];p.y=t[1]});draw()}return api},
  icona:function(k,place){var j=ICONE[k];return api.forma(j.d,j.v.split(' ').map(Number),place)},
  libero:function(v){libero=v;if(v)P.forEach(function(p){p.a=Math.random()*6.283});if(RM&&W){if(!v&&pts)P.forEach(function(p,i){var t=meta(p,i,0);p.x=t[0];p.y=t[1]});draw()}return api},
  ricalcola:function(){luogo();return api},
  colore:function(c,c2){o.col=c;if(c2!==undefined)o.col2=c2;if(RM&&W)draw();return api}};
 return api}
return{campo:campo,centro:centro,RM:RM}})();

/* tracciati originali di Emma (dai file in scarica/) */
var MIND_PK={v:"0 0 107.65 114.72",d:"M107.39,34.15c-.43-.99-.65-1.47-1.64-1.87-.48-.19-1.23-.04-1.84.06-14.44,3.43-16.05,14.11-26.5,14.78-12.76.82-26.84-13.82-25.18-22.31.95-4.84,6.78-6.53,7.99-14.42.65-4.24-.63-6.42-1.15-7.17-.26-.39-1.84-2.63-4.47-3.12-3.45-.65-6.93,2.05-8.63,4.26-5.89,7.71,4,17.22-1.59,27.89-1.78,3.41-4.45,5.54-8.48,8.87-3.94,3.26-8.64,6.96-13.21,3-6.71-5.66-12.5-8.78-17.64-10.2-.81-.22-2.21-.22-2.99.02-1.57.47-2.4,2.12-1.93,3.7.22.74,1.17,1.46,1.85,1.61q.33.07.64.16c15.03,4.05,23.01,30.7,25.76,39.69,1.27,4.14,3.14,11.26,8.04,20.06,7.04,12.67,12.45,14.59,14.84,15.16,5.37,1.27,9.97-.83,10.6-1.12,8.57-4.04,9.93-14.67,13.93-27.93,5.31-17.62,11.71-39.71,27.26-45.59.24-.09.84-.31,1.73-.56,1.8-.52,3.09-2.25,2.84-4.1C107.58,34.71,107.5,34.42,107.39,34.15ZM70.26,82c-.74,8.68-4.46,24.15-12.72,25.51-6.85,1.12-13.46-8.01-15.91-11.38-11.88-16.4-14.26-41.24-.99-51.69,1.49-1.17,4.66-3.66,8.74-3.45C61.34,41.62,71.95,62.19,70.26,82Z"},MIND_LOGO={v:"0 0 354.5 151",d:"M295.63,151c-4.37-.04-15.35-.14-25-6.94-6.7-4.73-8.85-9.93-20.33-36.97-8.61-20.27-13.06-30.47-20.23-33.77-9.22-4.25-18.88-.76-20.03-.33-15.55,5.88-21.95,27.97-27.26,45.59-4,13.26-5.36,23.89-13.93,27.93-.63.29-5.23,2.39-10.6,1.12-2.39-.57-7.8-2.49-14.84-15.16-4.9-8.8-6.77-15.92-8.04-20.06-2.75-8.99-10.73-35.64-25.76-39.69-13.03-3.52-32.28,9.66-37.74,25.51-6.37,18.46,5.46,31.53-1.07,35.56-.29.17-.89.54-1.6.43-3.98-.62-4.14-4.71-5.36-14.33-1.85-14.6-9.3-43.04-24.77-47.09-8.69-2.28-18.8,3.42-24.04,9.5-13.47,15.65-8.72,47.18-4.53,55.3.55,1.05,3.19,5.81,1.54,7.78-.48.57-1.28.87-1.99.82-2.16-.13-3.58-3.48-4.12-4.82-15.42-38.17,4.11-61.77,4.11-61.77,2.7-3.25,8.72-10.95,18.56-12.44,7.02-1.06,14.41-.58,25.54,6.99,3.95,2.69,8.88,6.36,13.43,6.47,19.19-.02,30.27-30.02,62.11-3.2,4.57,3.96,9.27.26,13.21-3,4.03-3.33,6.7-5.46,8.48-8.87,5.59-10.67-4.3-20.18,1.59-27.89,1.7-2.21,5.18-4.91,8.63-4.26,2.63.49,4.21,2.73,4.47,3.12.52.75,1.8,2.93,1.15,7.17-1.21,7.89-7.04,9.58-7.99,14.42-1.66,8.49,12.42,23.13,25.18,22.31,10.45-.67,12.06-11.35,26.5-14.78,2.53-.6,11.06-2.49,19.75,1.01,11.11,4.48,16.17,15.33,22.31,28.45,7.17,15.3,9.74,28.75,11.46,28.41.68-.13.69-2.33.85-4.52,0,0,.76-10.41,6.45-21.99,5.93-12.07,21.05-21.32,34.5-23.57,5.66-.95,10.05-.5,12.94-4.02,3.25-3.95,1.86-9.61.38-16.81-7.52-36.72-3.29-44.68-1.1-47.53.75-.98,3.1-4.04,7.03-4.92,0,0,3.9-.88,8.59,1.5,13.42,6.8,18.13,40.86,18.13,40.86,2.55,18.43,6.19,47.65-8.98,76.9-7.52,14.51-15.16,20.32-18.17,22.42C321.14,144.56,310.5,151.14,295.63,151ZM309.84,79.81c-8.99.27-17.68,4.03-24.49,9.98-10.36,8.95-16.06,22.83-12.63,36.42,8.77,39.61,75.25,8.85,62.24-28.38-3.35-10.8-13.61-18.49-24.92-18.03h-.2ZM156.37,74.3c-4.08-.21-7.25,2.28-8.74,3.45-13.27,10.45-10.89,35.29.99,51.69,2.45,3.37,9.06,12.5,15.91,11.38,8.26-1.36,11.98-16.83,12.72-25.51C178.94,95.5,168.33,74.93,156.37,74.3ZM328.29,4.09c-.83-.09-2.18-.23-3.63.44-13.75,6.46,7.91,67.03,13.79,83.47,1.01,2.84,2.85,7.8,4.81,7.67,3.51-.24,5.55-16.6,5.85-27.99C349.8,41.54,342.27,5.73,328.29,4.09Z"};
