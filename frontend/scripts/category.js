document.getElementById('shop-brand').textContent = catalog.shop.brand
document.getElementById('shop-facebook').href = catalog.shop.facebookUrl

const categoryId = new URLSearchParams(window.location.search).get('category')
const category = catalog.categories.find((item) => item.id === categoryId)
const categoryTitle = document.getElementById('category-title')
const categoryDescription = document.getElementById('category-description')
const menuList = document.getElementById('menu-list')
const emptyMessage = document.getElementById('menu-empty')
const breadcrumb = document.createElement('nav')
breadcrumb.className = 'breadcrumb'
breadcrumb.setAttribute('aria-label', 'เส้นทางหน้าปัจจุบัน')
breadcrumb.innerHTML = '<ol><li><a href="index.html#categories">หน้าแรก</a></li><li><span aria-current="page"></span></li></ol>'
breadcrumb.querySelector('[aria-current]').textContent = category?.name || 'ไม่พบหมวดเมนู'
document.querySelector('.category-header .back-link').replaceWith(breadcrumb)

if (category) {
  const canonical = document.createElement('link')
  canonical.rel = 'canonical'
  canonical.href = 'https://ping-an-ping-an.vercel.app/category.html?category=' + encodeURIComponent(category.id)
  const description = document.createElement('meta')
  description.name = 'description'
  description.content = category.name + ' จาก ' + catalog.shop.name + ' · ' + category.description
  document.head.append(canonical, description)
  document.title = category.name + ' | ' + catalog.shop.name
  categoryTitle.textContent = category.name
  categoryDescription.textContent = category.description

  const menus = catalog.menus.filter((menu) => menu.categoryIds.includes(category.id))
  const count = document.createElement('p')
  count.className = 'result-count'
  count.textContent = menus.length + ' เมนู'
  menuList.before(count)
  const menuCard = document.getElementById('menu-card-template')
  for (const menu of menus) {
    const card = menuCard.content.cloneNode(true)
    const link = card.querySelector('.menu-detail-link')
    link.href = 'menu.html?' + new URLSearchParams({ menu: menu.id, category: category.id })
    link.classList.add('menu-row-link')
    card.querySelector('h2').textContent = menu.name
    card.querySelector('.menu-description').textContent = menu.description
    const copy = document.createElement('div')
    copy.className = 'menu-row-copy'
    copy.append(...link.childNodes)
    link.append(copy)
    if (menu.image) {
      const image = new Image()
      image.className = 'menu-thumb'
      image.alt = ''
      image.loading = 'lazy'
      image.decoding = 'async'
      if (menu.image.width && menu.image.height) {
        image.width = menu.image.width
        image.height = menu.image.height
      }
      image.addEventListener('error', () => image.remove(), { once: true })
      image.src = menu.image.src
      link.append(image)
    }
    menuList.append(card)
  }
  emptyMessage.hidden = menus.length > 0
  const guidance = document.createElement('aside')
  guidance.className = 'category-guidance'
  guidance.setAttribute('aria-labelledby', 'category-guidance-title')
  guidance.innerHTML = '<h2 id="category-guidance-title">การสั่งซื้อ</h2><p></p>'
  guidance.querySelector('p').textContent = category.note
  menuList.after(guidance)
} else {
  document.title = 'ไม่พบหมวดเมนู | ' + catalog.shop.name
  categoryTitle.textContent = 'ไม่พบหมวดเมนู'
  categoryDescription.textContent = 'ลิงก์นี้อาจระบุหมวดไม่ถูกต้อง เลือกหน้าแรกด้านบนเพื่อดูหมวดของร้านได้อีกครั้ง'
  emptyMessage.hidden = false
  emptyMessage.textContent = 'ยังไม่มีรายการให้แสดงสำหรับลิงก์นี้'
}
const footer = document.createElement('footer')
footer.className = 'site-footer page'
footer.innerHTML = '<p>เผ่งอัง เผ่งอัง</p><p>อาหารเทศกาลและขนมมงคล</p>'
document.body.append(footer)
