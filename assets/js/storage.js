(function(){
 const KEY='tarotpsychic_readings_v2', CURRENT='tarotpsychic_current_v2';
 window.TarotStorage={
  all(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}},
  save(reading){const list=this.all();list.unshift(reading);localStorage.setItem(KEY,JSON.stringify(list.slice(0,100)));localStorage.setItem(CURRENT,JSON.stringify(reading));},
  current(){try{return JSON.parse(localStorage.getItem(CURRENT)||'null')}catch(e){return null}},
  get(id){return this.all().find(x=>x.id===id)||null},
  remove(id){localStorage.setItem(KEY,JSON.stringify(this.all().filter(x=>x.id!==id)))},
  clear(){localStorage.removeItem(KEY)},
  setCurrent(reading){localStorage.setItem(CURRENT,JSON.stringify(reading))}
 };
})();