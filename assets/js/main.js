(function(){
  var btn=document.getElementById('menuBtn'), nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    nav.addEventListener('click',function(e){
      if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}
    });
  }
  var f=document.getElementById('reqForm');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return (f.elements[n].value||'').trim();};
      var msg=document.getElementById('formMsg');
      if(!v('name')||!v('phone')||!v('issue')){msg.textContent='Please fill in your name, phone number and the issue.';return;}
      var body='Service request from '+v('name')+'\nPhone: '+v('phone')+(v('email')?'\nEmail: '+v('email'):'')+'\nAddress/town: '+(v('where')||'Not given')+'\nService type: '+(v('service')||'Not sure / other')+(v('home')?'\nHome: '+v('home'):'')+'\nIssue: '+v('issue')+'\nPreferred day: '+(v('day')||'No preference')+'\nPreferred time: '+(v('time')||'Any time')+'\nBest way to reach me: '+v('contact');
      var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
      window.location.href='sms:+12706926232'+(ios?'&':'?')+'body='+encodeURIComponent(body);
      msg.textContent='Opening your messages app. If nothing opens, call (270) 692-6232.';
    });
  }
})();
