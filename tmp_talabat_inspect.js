(async()=>{
  const url='https://www.talabat.com/uae/restaurant/40814/broccoli-pizza-pasta-al-khalidiya?aid=1441';
  const html=await (await fetch(url)).text();
  const m=html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  const data=JSON.parse(m[1]);
  const ms=data.props.pageProps.initialMenuState.menuData;
  console.log('menu keys', Object.keys(ms));
  console.log('items', ms.items?.length);
  const item=ms.items[0];
  console.log('item keys', Object.keys(item));
  console.log(JSON.stringify(item,null,2));
})();