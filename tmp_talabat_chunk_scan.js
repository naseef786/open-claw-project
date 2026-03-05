(async()=>{
  const page='https://www.talabat.com/uae/restaurant/40814/broccoli-pizza-pasta-al-khalidiya?aid=1441';
  const html=await (await fetch(page)).text();
  const chunkUrls=[...html.matchAll(new RegExp('https://prod-website-cdn-2\\\\.talabat\\\\.com[^\"\']+\\\\.js','g'))].map(m=>m[0]);
  const unique=[...new Set(chunkUrls)];
  const urlRe=new RegExp('https?:\\\\/\\\\/[^\"\'\\\\s)]+','g');
  const apiRe=new RegExp('/[a-zA-Z0-9_\\\\-\\\\/]*api[a-zA-Z0-9_\\\\-\\\\/]*','g');
  const itemRe=new RegExp('item[a-zA-Z0-9_\\\\-]*details[a-zA-Z0-9_\\\\-\\\\/]*','gi');
  for(const u of unique){
    try{
      const t=await (await fetch(u)).text();
      if(/modifier|choice|addon|add-on|itemdetails|item-details|\/api\//i.test(t)){
        console.log('\n===',u);
        const urls=[...t.matchAll(urlRe)].slice(0,40).map(m=>m[0]);
        const apis=[...t.matchAll(apiRe)].slice(0,40).map(m=>m[0]);
        const words=[...t.matchAll(itemRe)].slice(0,40).map(m=>m[0]);
        console.log([...new Set([...urls,...apis,...words])].join('\n'));
      }
    }catch(e){}
  }
})();