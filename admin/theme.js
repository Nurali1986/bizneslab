/* BiznesLab: kunduzgi/tungi rejim va shrift o'lchami. <head> ichida, CSS'dan oldin yuklanadi. */
(function(){
  var d=document.documentElement;
  var key=d.getAttribute('data-theme-key')||'bl-theme';
  var zoomKey=key+'-zoom';
  function load(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function save(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  var prefersDark=false;
  try{prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;}catch(e){}
  var theme=load(key)||d.getAttribute('data-default-theme')||(prefersDark?'dark':'light');
  var zoom=parseFloat(load(zoomKey))||1;
  function apply(){
    d.setAttribute('data-theme',theme);
    d.style.setProperty('--zoom',String(zoom));
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute('content',theme==='dark'?'#070d1a':'#f3f6fb');
    var buttons=document.querySelectorAll('[data-theme-toggle]');
    for(var i=0;i<buttons.length;i++){
      var dark=theme==='dark';
      buttons[i].innerHTML=dark?'<span aria-hidden="true">☀️</span><em>Kunduz</em>':'<span aria-hidden="true">🌙</span><em>Tun</em>';
      buttons[i].setAttribute('aria-pressed',String(dark));
      buttons[i].title=dark?'Kunduzgi rejimga o\'tish':'Tungi rejimga o\'tish';
    }
  }
  apply();
  document.addEventListener('click',function(event){
    var target=event.target.closest&&event.target.closest('[data-theme-toggle],[data-zoom]');
    if(!target)return;
    if(target.hasAttribute('data-theme-toggle')){
      theme=theme==='dark'?'light':'dark';save(key,theme);
    }else{
      var step=parseFloat(target.getAttribute('data-zoom'));
      zoom=step===0?1:Math.max(.8,Math.min(1.6,Math.round((zoom+step)*100)/100));
      save(zoomKey,String(zoom));
    }
    apply();
  });
  document.addEventListener('DOMContentLoaded',apply);
})();
