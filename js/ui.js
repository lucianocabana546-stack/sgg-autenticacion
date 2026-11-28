const show=(ok,txt)=>{const m=document.getElementById('msg');m.textContent=txt;m.className=ok?'ok':'no';};

document.addEventListener('click',e=>{
  const b=e.target.closest('.ver');
  if(!b)return;
  const i=document.getElementById(b.dataset.for),ver=i.type==='password';
  i.type=ver?'text':'password';
  b.textContent=ver?'Ocultar':'Mostrar';
  b.setAttribute('aria-label',b.getAttribute('aria-label').replace(/^\w+/,b.textContent));
});

function reglas(input,ul,cb){
  ul.innerHTML=V.reglas.map(([t])=>`<li class="no"><span aria-hidden="true">✖</span> ${t}<span class="sr"> (pendiente)</span></li>`).join('');
  const li=[...ul.children];
  const upd=()=>{
    let todo=true;
    V.reglas.forEach(([,f],i)=>{
      const ok=f(input.value),el=li[i];
      todo=todo&&ok;
      if(el.classList.contains('ok')!==ok){
        el.className=ok?'ok':'no';
        el.firstChild.textContent=ok?'✔':'✖';
        el.lastChild.textContent=ok?' (cumplido)':' (pendiente)';
      }
    });
    cb(todo);
  };
  input.addEventListener('input',upd);
  upd();
}
