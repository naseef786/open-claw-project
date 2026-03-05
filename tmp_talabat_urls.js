(async()=>{
  const u='https://www.talabat.com/uae/restaurant/40814/broccoli-pizza-pasta-al-khalidiya?aid=1441';
  const h=await (await fetch(u)).text();
  const set=new Set();
  for(const m of h.matchAll(/https?:\/\/[^\"'\s<>]+/g)){
    const url=m[0];
    if(url.includes('api')||url.includes('talabat.com')||url.includes('deliveryhero.io')) set.add(url);
  }
  console.log([...set].slice(0,300).join('\n'));
})();