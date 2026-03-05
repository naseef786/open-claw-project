const fs = require('fs');

async function main(){
  const url = process.argv[2];
  const outFile = process.argv[3] || 'talabat_products.csv';
  if(!url){
    console.error('Usage: node talabat_to_csv.js <talabat_restaurant_url> [out.csv]');
    process.exit(1);
  }

  const html = await (await fetch(url)).text();
  const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if(!m){
    throw new Error('Could not locate __NEXT_DATA__ in page');
  }

  const data = JSON.parse(m[1]);
  const pageProps = data?.props?.pageProps || {};
  const menuState = pageProps?.initialMenuState || {};
  const menuData = menuState?.menuData || {};
  const items = Array.isArray(menuData.items) ? menuData.items : [];
  const restaurantName = menuState?.restaurant?.name || pageProps?.gtmEventData?.restaurant?.name || 'Unknown Restaurant';

  const headers = [
    'Title',
    'Description',
    'Store Title',
    'Price',
    'Discount',
    'Category Title',
    'Restaurant',
    'Quantity',
    'Deal Titles',
    'Photo URL',
    'Status',
    'Modifier Name',
    'Modifier Category Names'
  ];

  const esc = (v) => {
    if(v === null || v === undefined) return '';
    const s = String(v).replace(/\r?\n/g,' ').trim();
    if(/[",]/.test(s)) return '"' + s.replace(/"/g,'""') + '"';
    return s;
  };

  const rows = items.map(item => {
    const price = typeof item.price === 'number' ? item.price.toFixed(2) : '';
    const discount = (typeof item.oldPrice === 'number' && item.oldPrice > item.price) ? (item.oldPrice - item.price).toFixed(2) : '';

    return [
      item.name || '',
      item.description || '',
      restaurantName,
      price,
      discount,
      item.originalSection || item.sectionName || '',
      restaurantName,
      '1',
      '',
      item.originalImage || item.image || '',
      'Active',
      item.hasChoices ? 'Available (details not exposed in listing payload)' : '',
      ''
    ];
  });

  const csv = [headers, ...rows].map(r => r.map(esc).join(',')).join('\n');
  fs.writeFileSync(outFile, csv, 'utf8');

  console.log(`Saved ${rows.length} products to ${outFile}`);
}

main().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});