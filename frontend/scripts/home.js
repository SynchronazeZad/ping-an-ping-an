document.title = catalog.shop.name + ' | อาหารเทศกาลและขนมมงคล'
const shopHeading = document.getElementById('shop-name')
shopHeading.replaceChildren(...catalog.shop.name.split(/(\s+)/).map((part) => {
  if (!part.trim()) return part
  const word = document.createElement('span')
  word.textContent = part
  return word
}))
document.getElementById('shop-brand').textContent = catalog.shop.brand
document.getElementById('shop-description').textContent = catalog.shop.description
document.getElementById('shop-facebook').href = catalog.shop.facebookUrl
document.querySelector('.hero .button').remove()
document.querySelector('.hero-image figcaption')?.remove()

const categoryList = document.getElementById('category-list')
const categoryCard = document.getElementById('category-card-template')
document.getElementById('category-heading').textContent = 'อาหารตามเทศกาล'
const introduction = document.createElement('p')
introduction.className = 'section-intro'
introduction.textContent = 'เลือกเทศกาลที่ต้องการ หรือดูอาหารและขนมทั้งหมดของร้าน'
document.getElementById('category-heading').after(introduction)
categoryList.classList.add('festival-grid')
const festivalIds = ['chinese-new-year-and-ghost-festival', 'dragon-boat', 'mid-autumn', 'vegetarian']
const categorySummaries = {
  'chinese-new-year-and-ghost-festival': 'ขนมเข่ง 3 กษัตริย์และขนมเทียน',
  'dragon-boat': 'บ๊ะจ่างห่อใบไผ่',
  'mid-autumn': 'ขนมไหว้พระจันทร์ พร้อมรายการไส้',
  vegetarian: 'กับข้าว อาหารจานเดียว และเมนูเส้น',
}
for (const id of festivalIds) {
  const category = catalog.categories.find((item) => item.id === id)
  if (!category) continue
  const card = categoryCard.content.cloneNode(true)
  card.querySelector('a').href = 'category.html?' + new URLSearchParams({ category: category.id })
  card.querySelector('h3').textContent = category.name
  card.querySelector('p').textContent = categorySummaries[id] || category.description
  const count = document.createElement('span')
  count.className = 'category-count'
  count.textContent = catalog.menus.filter((menu) => menu.categoryIds.includes(id)).length + ' เมนู'
  card.querySelector('a > div').append(count)
  const representative = id === 'vegetarian'
    ? catalog.menus.find(menu => menu.id === 'shiitake-cabbage')
    : catalog.menus.find(menu => menu.categoryIds.includes(id) && menu.image)
  const arrow = card.querySelector('.arrow')
  if (representative?.image) {
    const photo = new Image()
    photo.className = 'category-photo'
    photo.alt = ''
    photo.width = 112
    photo.height = 96
    photo.loading = 'lazy'
    photo.decoding = 'async'
    photo.addEventListener('error', () => photo.remove(), { once: true })
    photo.src = representative.image.src
    arrow.replaceWith(photo)
  }
  categoryList.append(card)
}

const browse = document.createElement('nav')
browse.className = 'collection-links'
browse.setAttribute('aria-label', 'ดูรายการเมนูแบบอื่น')
browse.innerHTML = '<p>เลือกดูเพิ่มเติม</p><a href="category.html?category=festival">ดูอาหารและขนมทั้งหมด<span class="arrow" aria-hidden="true"></span></a><a href="category.html?category=auspicious-sweets">เลือกเฉพาะขนมมงคล<span class="arrow" aria-hidden="true"></span></a>'
categoryList.after(browse)

const guide = document.createElement('section')
guide.className = 'ordering-guide'
guide.id = 'contact'
guide.setAttribute('aria-labelledby', 'ordering-heading')
guide.innerHTML = '<div class="guide-intro"><h2 id="ordering-heading">สอบถามและสั่งซื้อ</h2><p>ติดต่อร้านผ่าน Facebook เพื่อสอบถามรอบรับรายการ ราคา และวิธีรับอาหาร</p></div><ol class="order-steps"><li><h3>เลือกเมนู</h3><p>ดูภาพ รายละเอียด และไส้ของเมนูที่สนใจ</p></li><li><h3>ส่งรายการให้ร้าน</h3><p>แจ้งชื่อเมนู ไส้ จำนวน และวันที่ต้องการ</p></li><li><h3>ยืนยันการสั่งซื้อ</h3><p>ตรวจสอบราคา รอบรับรายการ และวิธีรับอาหารกับร้าน</p></li></ol>'
const journalPreview = document.createElement('section');
journalPreview.className = 'home-story';
journalPreview.innerHTML = '<h2>เรื่องราวที่อยากส่งต่อ</h2><div><p>อาหารเจจานแรก ความทรงจำบนโต๊ะอาหาร และความตั้งใจในครัวของครอบครัว คือส่วนหนึ่งของอาหารทุกเทศกาลที่เราทำ</p><a href="journal.html">อ่านบันทึกจากครัว</a> · <a href="craft.html">รู้จักความพิถีพิถันของเรา</a></div>';
document.getElementById('main-content').append(journalPreview, guide);
const businessNote = document.createElement('p'); businessNote.className = 'business-note'; businessNote.innerHTML = 'ต้องการสั่งล่วงหน้า สั่งจำนวนมาก หรือสอบถามความร่วมมือทางธุรกิจ แจ้งเมนู จำนวน และวันที่ต้องการกับร้านทาง <a href="https://www.facebook.com/pingpingun" target="_blank" rel="noopener noreferrer">Facebook เผ่งอัง เผ่งอัง</a>';
guide.append(businessNote);
const footer = document.createElement('footer')
footer.className = 'site-footer page'
footer.innerHTML = '<p>เผ่งอัง เผ่งอัง</p><p>อาหารเทศกาลและขนมมงคล</p>'
document.body.append(footer)
