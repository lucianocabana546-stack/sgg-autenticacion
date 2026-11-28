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
  const upd=()=>{
    let todo=true;
    ul.innerHTML=V.reglas.map(([t,f])=>{
      const ok=f(input.value);todo=todo&&ok;
      return `<li class="${ok?'ok':'no'}"><span aria-hidden="true">${ok?'✔':'✖'}</span> ${t}<span class="sr"> (${ok?'cumplido':'pendiente'})</span></li>`;
    }).join('');
    cb(todo);
  };
  input.addEventListener('input',upd);
  upd();
}
