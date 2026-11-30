// menu mobilne
(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('menu');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('otwarte');b.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('otwarte');b.setAttribute('aria-expanded','false');}});
  }
  // przewijanie kart myszą
  document.querySelectorAll('.przewijak').forEach(function(el){
    var x0=0,s0=0,ruch=false,wcis=false;
    el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wcis=true;ruch=false;x0=e.clientX;s0=el.scrollLeft;});
    window.addEventListener('pointermove',function(e){if(!wcis)return;var d=e.clientX-x0;if(Math.abs(d)>5){ruch=true;el.classList.add('ciag');}if(ruch)el.scrollLeft=s0-d;});
    window.addEventListener('pointerup',function(){if(!wcis)return;wcis=false;el.classList.remove('ciag');});
    el.addEventListener('click',function(e){if(ruch){e.preventDefault();e.stopPropagation();ruch=false;}},true);
    el.addEventListener('dragstart',function(e){e.preventDefault();});
  });
  // formularze pokazowe
  document.querySelectorAll('form.demo').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var i=f.querySelector('.info');
      if(i)i.textContent='To podgląd strony - formularz zacznie wysyłać wiadomości po wdrożeniu.';
      else alert('To podgląd strony - zapis do newslettera zadziała po wdrożeniu.');
    });
  });
})();
