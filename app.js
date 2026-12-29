(function(){
  var shots=[].slice.call(document.querySelectorAll('.shot'));
  if(!shots.length) return;
  var lb=document.getElementById('lb'), im=document.getElementById('lbimg'), info=document.getElementById('lbinfo');
  var i=0;
  function show(n){i=(n+shots.length)%shots.length;im.src=shots[i].dataset.full;info.textContent=(i+1)+' / '+shots.length;lb.classList.add('on');}
  shots.forEach(function(s,n){s.addEventListener('click',function(e){e.preventDefault();show(n);});});
  document.getElementById('prev').onclick=function(e){e.stopPropagation();show(i-1);};
  document.getElementById('next').onclick=function(e){e.stopPropagation();show(i+1);};
  lb.addEventListener('click',function(e){if(e.target===lb||e.target===im)lb.classList.remove('on');});
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')lb.classList.remove('on');
    if(e.key==='ArrowLeft')show(i-1);
    if(e.key==='ArrowRight')show(i+1);
  });
})();