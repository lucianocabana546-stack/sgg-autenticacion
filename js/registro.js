const f=document.getElementById('form'),btn=document.getElementById('enviar');
f.nacimiento.max=new Date().toISOString().slice(0,10);
reglas(f.clave,document.getElementById('reglas'),ok=>{btn.disabled=!ok;});
f.addEventListener('submit',e=>{
  e.preventDefault();
  const n=f.nombre.value.trim(),a=f.apellido.value.trim(),em=f.email.value.trim().toLowerCase(),er=[];
  if(!V.nombre(n))er.push('Nombre/s: solo letras, sin números ni símbolos.');
  if(!V.nombre(a))er.push('Apellido/s: solo letras, sin números ni símbolos.');
  if(!V.mayor14(f.nacimiento.value))er.push('Tenés que tener 14 años o más para registrarte.');
  if(!V.email(em))er.push('El email no tiene un formato válido (ej: nombre@dominio.com.ar).');
  else if(Store.find(em))er.push('Ese email ya está registrado.');
  if(f.clave.value!==f.clave2.value)er.push('Las contraseñas no coinciden.');
  if(er.length)return show(false,er.join(' '));
  Store.add({nombre:n,apellido:a,nacimiento:f.nacimiento.value,email:em,password:f.clave.value});
  show(true,'Registro exitoso. Te llevamos al inicio de sesión…');
  setTimeout(()=>{location.href='index.html';},1500);
});
