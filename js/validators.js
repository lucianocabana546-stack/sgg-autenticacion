const V={
  nombre:s=>/^\p{L}+(?: \p{L}+)*$/u.test(s),
  email:s=>/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(s),
  edad(f){
    const d=new Date(f+'T00:00:00'),n=new Date();
    if(!f||isNaN(d))return -1;
    let a=n.getFullYear()-d.getFullYear();
    if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;
    return a;
  },
  mayor14:f=>{const a=V.edad(f);return a>=14&&a<=120;},
  reglas:[
    ['Mínimo 8 caracteres',p=>p.length>=8],
    ['Al menos 1 letra mayúscula',p=>/\p{Lu}/u.test(p)],
    ['Al menos 1 letra minúscula',p=>/\p{Ll}/u.test(p)],
    ['Al menos 1 número',p=>/\d/.test(p)],
    ['Al menos 1 carácter especial (!, @, #, $, %, etc.)',p=>/[^\p{L}\p{N}\s]/u.test(p)]
  ]
};
