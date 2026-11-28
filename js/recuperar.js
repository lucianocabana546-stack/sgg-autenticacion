const f=document.getElementById('form'),btn=document.getElementById('enviar');
reglas(f.clave,document.getElementById('reglas'),ok=>{btn.disabled=!ok;});
f.addEventListener('submit',e=>{
  e.preventDefault();
  const em=f.email.value.trim().toLowerCase(),u=Store.find(em),p=f.clave.value,er=[];
  if(!u)er.push('No existe una cuenta con ese email.');
  else if(u.password===p)er.push('La nueva contraseña no puede ser igual a la actual.');
  if(p!==f.clave2.value)er.push('Las contraseñas no coinciden.');
  if(er.length)return show(false,er.join(' '));
  Store.setPassword(em,p);
  show(true,'Contraseña actualizada. Te llevamos al inicio de sesión…');
  setTimeout(()=>{location.href='index.html';},1500);
});
