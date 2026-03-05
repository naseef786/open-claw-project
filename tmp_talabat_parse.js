(async()=>{
  const url='https://www.talabat.com/uae/restaurant/40814/broccoli-pizza-pasta-al-khalidiya?aid=1441';
  const html=await (await fetch(url)).text();
  const m=html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if(!m){ console.log('no __NEXT_DATA__'); return; }
  const data=JSON.parse(m[1]);
  const pp=data.props?.pageProps;
  console.log('top keys',Object.keys(data));
  console.log('pageProps keys',pp?Object.keys(pp):null);

  function find(obj, path='root', out=[]){
    if(!obj || typeof obj!=='object') return out;
    if(Array.isArray(obj)){
      obj.forEach((v,i)=>find(v, `${path}[${i}]`, out));
      return out;
    }
    for(const [k,v] of Object.entries(obj)){
      const p=`${path}.${k}`;
      const lk=k.toLowerCase();
      if(lk.includes('menu')||lk.includes('item')||lk.includes('category')||lk.includes('product')||lk.includes('modifier')){
        out.push(`${p}: ${Array.isArray(v)?`arr(${v.length})`:(v&&typeof v==='object'?'obj':typeof v)}`);
      }
      find(v,p,out);
    }
    return out;
  }

  const hits=find(pp).slice(0,200);
  console.log(hits.join('\n'));
})();