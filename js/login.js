const f=document.getElementById('form'),btn=document.getElementById('enviar');
let fallos=0;
f.addEventListener('submit',e=>{
  e.preventDefault();
  const u=Store.find(f.email.value);
  if(u&&u.password===f.clave.value){fallos=0;return show(true,'Ingreso exitoso. ¡Bienvenido/a, '+u.nombre+'!');}
  if(++fallos>=3){
    btn.disabled=true;
    show(false,'3 intentos fallidos: el ingreso queda bloqueado 30 segundos.');
    setTimeout(()=>{btn.disabled=false;fallos=0;show(true,'Ya podés intentar de nuevo.');},30000);
    return;
  }
  show(false,'Email o contraseña incorrectos. Intento '+fallos+' de 3.');
});
