(function(){
  var root=document.documentElement,btn=document.getElementById('theme'),
      menu=document.getElementById('menu'),nav=document.getElementById('nav');
  root.classList.add('js');
  try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t)}catch(e){}
  btn.addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    var next=dark?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next)}catch(e){}
  });
  function setMenu(open){
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',open);
    menu.textContent=open?'Close':'Menu';
  }
  menu.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
})();
