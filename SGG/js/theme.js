(function(){
  const K='tema_sgg',r=document.documentElement;
  let t=null;
  try{t=localStorage.getItem(K);}catch(e){}
  if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  r.dataset.theme=t;
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.getElementById('tema');
    const sync=()=>b.setAttribute('aria-checked',String(r.dataset.theme==='dark'));
    sync();
    b.addEventListener('click',()=>{
      r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';
      try{localStorage.setItem(K,r.dataset.theme);}catch(e){}
      sync();
    });
  });
})();
