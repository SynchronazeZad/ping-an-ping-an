const brandNav = document.createElement('nav');
brandNav.className = 'page brand-nav'; brandNav.setAttribute('aria-label','เมนูหลัก');
const brandLinks = [['index.html','หน้าแรก'],['story.html','เรื่องราวของเรา'],['index.html#categories','อาหารตามเทศกาล'],['craft.html','ความพิถีพิถัน'],['journal.html','บันทึกจากครัว'],['index.html#contact','ติดต่อและสั่งซื้อ']];
for (const [href,label] of brandLinks) { const a=document.createElement('a'); a.href=href; a.textContent=label; if (location.pathname.endsWith(href)) a.setAttribute('aria-current','page'); brandNav.append(a); }
document.querySelector('.site-header').append(brandNav);
