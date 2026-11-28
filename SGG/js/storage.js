const Store={
  KEY:'usuarios_sgg',
  all(){try{return JSON.parse(localStorage.getItem(this.KEY))||[];}catch(e){return [];}},
  save(l){localStorage.setItem(this.KEY,JSON.stringify(l));},
  find(email){return this.all().find(u=>u.email===String(email).trim().toLowerCase());},
  add(u){const l=this.all();l.push(u);this.save(l);},
  setPassword(email,p){const l=this.all(),u=l.find(x=>x.email===email);if(u){u.password=p;this.save(l);}}
};
