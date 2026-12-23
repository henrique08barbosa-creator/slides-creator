(function(){var d=document,h=d.documentElement;h.classList.add('js');var pg=[].slice.call(d.querySelectorAll('.pg')),sc=[].slice.call(d.querySelectorAll('.sc')),sw=[].slice.call(d.querySelectorAll('.sw')),bar=d.getElementById('bar'),ct=d.getElementById('ct'),i=0,tm,x0=0;
function go(n){n=Math.max(0,Math.min(pg.length-1,n));i=n;pg.forEach(function(e,k){e.classList.toggle('on',k==n);e.classList.toggle('pv',k<n)});bar.style.width=(pg.length>1?n/(pg.length-1)*100:100)+'%';ct.textContent=(n+1)+' / '+pg.length}
function rs(){var k=Math.min(innerWidth/1920,innerHeight/1080);sc.forEach(function(e){e.style.transform='scale('+k+')'});sw.forEach(function(e){e.style.width=1920*k+'px'})}
window.fs=function(){var e=d.documentElement;d.fullscreenElement?d.exitFullscreen():(e.requestFullscreen&&e.requestFullscreen())};
addEventListener('resize',rs);addEventListener('keydown',function(e){if([' ','ArrowRight','PageDown','Enter'].indexOf(e.key)>-1){e.preventDefault();go(i+1)}else if(['ArrowLeft','PageUp','Backspace'].indexOf(e.key)>-1)go(i-1);else if(e.key=='f'||e.key=='F')fs()});
addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#ui'))return;e.clientX<innerWidth*.3?go(i-1):go(i+1)});
addEventListener('touchstart',function(e){x0=e.touches[0].clientX});addEventListener('touchend',function(e){var x=e.changedTouches[0].clientX-x0;if(x>50)go(i-1);else if(x<-50)go(i+1)});
addEventListener('mousemove',function(){h.classList.add('sh');h.classList.remove('hd');clearTimeout(tm);tm=setTimeout(function(){h.classList.remove('sh');h.classList.add('hd')},2500)});
var wl=null,wk=d.getElementById('wk');function lock(){try{if(navigator.wakeLock&&!wl){navigator.wakeLock.request('screen').then(function(l){wl=l;if(wk)wk.textContent='● Tela ativa';l.addEventListener('release',function(){wl=null;if(wk)wk.textContent=''})}).catch(function(){})}}catch(e){}}
lock();['click','keydown','touchstart','mousemove'].forEach(function(t){addEventListener(t,lock)});d.addEventListener('visibilitychange',function(){if(d.visibilityState=='visible')lock()});d.addEventListener('fullscreenchange',lock);
rs();go(window.__i||0)})();
