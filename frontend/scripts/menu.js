document.getElementById('shop-brand').textContent = catalog.shop.brand
document.getElementById('shop-facebook').remove()

const menuParams = new URLSearchParams(window.location.search)
const selectedMenu = catalog.menus.find((item) => item.id === menuParams.get('menu'))
const menuTitle = document.getElementById('menu-title')
const menuIntro = document.getElementById('menu-intro')
// A menu is the end of the browsing path: only the originating category is linked back.
document.getElementById('menu-category-nav').remove()
const breadcrumb = document.createElement('nav')
breadcrumb.className = 'breadcrumb'
breadcrumb.setAttribute('aria-label', 'เส้นทางหน้าปัจจุบัน')
const trail = document.createElement('ol')
function addCrumb(label, href) {
  const item = document.createElement('li')
  const element = document.createElement(href ? 'a' : 'span')
  element.textContent = label
  if (href) element.href = href
  else element.setAttribute('aria-current', 'page')
  item.append(element)
  trail.append(item)
}
addCrumb('หน้าแรก', 'index.html#categories')
breadcrumb.append(trail)
document.getElementById('menu-back').replaceWith(breadcrumb)

function renderMenuList(sectionId, entries) {
  if (!entries?.length) return
  const section = document.getElementById(sectionId)
  const list = section.querySelector('ul')
  for (const entry of entries) {
    const item = document.createElement('li')
    item.textContent = entry
    list.append(item)
  }
  section.hidden = false
}
function createRecipeVideo(clip, label) {
  const media = document.createElement('figure')
  media.className = 'recipe-media'
  const player = document.createElement('video')
  player.controls = true
  player.playsInline = true
  player.preload = 'metadata'
  player.setAttribute('aria-label', label)
  player.textContent = 'เบราว์เซอร์นี้ไม่รองรับการเปิดวิดีโอ'
  if (clip.poster) player.poster = clip.poster
  const message = document.createElement('p')
  message.className = 'menu-description'
  message.textContent = 'เปิดวิดีโอนี้ไม่ได้ในขณะนี้'
  message.hidden = true
  player.addEventListener('error', () => {
    player.remove()
    message.hidden = false
  }, { once: true })
  media.append(player, message)
  if (clip.caption) {
    const caption = document.createElement('figcaption')
    caption.textContent = clip.caption
    media.append(caption)
  }
  player.src = clip.src
  return media
}
function makeSection(id, heading, text) {
  const section = document.createElement('section')
  section.className = 'menu-section editorial-section'
  section.setAttribute('aria-labelledby', id)
  const title = document.createElement('h2')
  title.id = id
  title.textContent = heading
  const paragraph = document.createElement('p')
  paragraph.textContent = text
  section.append(title, paragraph)
  return section
}

const menuDescriptions = {
  'bak-chang': 'บ๊ะจ่างห่อใบไผ่สำหรับเทศกาลไหว้บ๊ะจ่าง สอบถามรายละเอียดไส้และขนาดต่อห่อกับร้านก่อนเลือกจำนวนที่ต้องการ',
  'khanom-kheng': 'ขนมเข่งสามรสที่ใช้น้ำมะพร้าวอ่อน มีทั้งมะพร้าวอ่อน มะพร้าวอ่อนกับน้ำตาลมะพร้าว และมะพร้าวอ่อนกับข้าวเหนียวดำ ดูรายการรสชาติด้านล่างก่อนสอบถามร้าน',
  'khanom-thian': 'มีทั้งไส้เค็มและไส้หวาน สำหรับจัดโต๊ะไหว้ในเทศกาลตรุษจีนและสารทจีน แจ้งไส้และจำนวนที่ต้องการเมื่อสอบถามร้าน',
  mooncake: 'มีไส้ทุเรียน โหงวยิ้ง และงาดำ พร้อมตัวเลือกแบบล้วนและแบบมีไข่ตามรายการของร้าน กรุณาสอบถามไส้ที่เปิดรับในรอบปัจจุบัน',
  'soy-protein-ginger': 'โปรตีนเกษตรผัดกับเครื่องพริกขิงรสจัด มีคลิปการทำจากร้านให้เปิดดูเพิ่มเติมด้านล่าง',
  'shiitake-cabbage': 'กะหล่ำตุ๋นจนนุ่มกับเห็ดหอม หนึ่งในรายการกับข้าวสำหรับเทศกาลกินเจของร้าน เลือกทานร่วมกับเมนูข้าวหรือกับข้าวที่ชอบ',
  'mushroom-rice-noodles': 'ขนมจีนเสิร์ฟกับน้ำยาเห็ดสามอย่าง สอบถามขนาดของชุด ปริมาณเส้นและน้ำยา รวมถึงสิ่งที่จัดมาด้วยกับร้านก่อนสั่ง',
  'coconut-shoot-green-curry': 'แกงเขียวหวานกะทิใส่ยอดมะพร้าวอ่อน อยู่ในชุดเมนูอาหารเจของร้าน สอบถามส่วนประกอบและขนาดต่อรายการกับร้านได้โดยตรง',
  'hong-kong-noodles': 'หมี่ฮ่องกงผัดแบบเจ พร้อมผักและเห็ด เป็นตัวเลือกอาหารจานเดียวจากรายการของร้าน หรือเลือกแบ่งทานร่วมกับกับข้าวที่ชอบ',
  'yangzhou-rice': 'ข้าวอบหยางโจวจากรายการอาหารเจ สอบถามส่วนประกอบและขนาดต่อรายการกับร้าน พร้อมแจ้งจำนวนและวันที่ต้องการ',
  'vegetarian-roast-duck-curry': 'แกงเผ็ดเป็ดย่างแบบเจพร้อมผักและใบโหระพา สอบถามส่วนประกอบของเป็ดย่างเจ รสชาติ และขนาดต่อรายการกับร้านก่อนสั่ง',
}

if (!selectedMenu) {
  document.title = 'ไม่พบเมนู | ' + catalog.shop.name
  menuTitle.textContent = 'ไม่พบเมนู'
  menuIntro.textContent = 'ลิงก์นี้อาจระบุเมนูไม่ถูกต้อง เลือกหน้าแรกด้านบนเพื่อดูรายการของร้านอีกครั้ง'
  addCrumb('ไม่พบเมนู')
} else {
  const canonical = document.createElement('link')
  canonical.rel = 'canonical'
  canonical.href = 'https://ping-an-ping-an.vercel.app/menu.html?menu=' + encodeURIComponent(selectedMenu.id)
  const description = document.createElement('meta')
  description.name = 'description'
  description.content = selectedMenu.name + ' จาก ' + catalog.shop.name + ' · ' + selectedMenu.description
  document.head.append(canonical, description)
  document.title = selectedMenu.name + ' | ' + catalog.shop.name
  menuTitle.textContent = selectedMenu.name
  menuIntro.textContent = selectedMenu.description.replace('ตามโพสต์ของร้าน', '')
  const categories = catalog.categories.filter((category) => selectedMenu.categoryIds.includes(category.id))
  const origin = categories.find((category) => category.id === menuParams.get('category'))
    || categories.find((category) => !['festival', 'auspicious-sweets'].includes(category.id))
    || categories[0]
  if (origin) addCrumb(origin.name, 'category.html?' + new URLSearchParams({ category: origin.id }))
  addCrumb(selectedMenu.name)

  const order = document.getElementById('menu-order')
  order.href = catalog.shop.facebookUrl
  order.replaceChildren(document.createTextNode('สอบถามสั่งซื้อทาง Facebook '))
  const arrow = document.createElement('span')
  arrow.className = 'arrow'
  arrow.setAttribute('aria-hidden', 'true')
  order.append(arrow)
  order.setAttribute('aria-label', 'สอบถามสั่งซื้อ' + selectedMenu.name + 'ทาง Facebook (เปิดแท็บใหม่)')
  document.getElementById('menu-actions').hidden = false
  const orderHint = document.createElement('p')
  orderHint.className = 'order-hint'
  orderHint.textContent = 'สอบถามราคา รอบรับรายการ และวิธีรับอาหารกับร้านโดยตรง'
  document.getElementById('menu-actions').after(orderHint)

  const hero = document.getElementById('menu-hero')
  if (selectedMenu.image) {
    const figure = document.createElement('figure')
    figure.className = 'menu-hero-photo'
    const image = new Image()
    image.alt = selectedMenu.image.alt
    image.decoding = 'async'
    if (selectedMenu.image.width && selectedMenu.image.height) {
      image.width = selectedMenu.image.width
      image.height = selectedMenu.image.height
    }
    image.addEventListener('error', () => {
      figure.remove()
      hero.classList.remove('menu-hero-with-photo')
    }, { once: true })
    figure.append(image)
    hero.append(figure)
    hero.classList.add('menu-hero-with-photo')
    image.src = selectedMenu.image.src
  }

  const story = makeSection('menu-story-heading', 'รายละเอียด', menuDescriptions[selectedMenu.id] || selectedMenu.description)
  if (selectedMenu.post && /\/(?:reel|videos)\//.test(selectedMenu.post.url)) {
    const post = document.getElementById('menu-post')
    post.href = selectedMenu.post.url
    post.textContent = 'ดูคลิปจากร้านบน Facebook (เปิดแท็บใหม่)'
    post.hidden = false
    story.append(post)
  }
  const editorial = document.createElement('div')
  editorial.className = 'menu-editorial'
  editorial.append(story)
  hero.after(editorial)
  renderMenuList('menu-varieties', selectedMenu.varieties)
  if (selectedMenu.varieties?.length) editorial.append(document.getElementById('menu-varieties'))
  renderMenuList('menu-ingredients', selectedMenu.ingredients)
  if (selectedMenu.varieties?.length) {
    const note = document.createElement('p')
    note.className = 'section-note'
    note.textContent = 'สอบถามรสชาติและไส้ที่เปิดรับในรอบปัจจุบันกับร้าน'
    document.querySelector('#menu-varieties h2').after(note)
  }

  if (selectedMenu.steps?.length) {
    const section = document.getElementById('menu-steps')
    for (const [index, step] of selectedMenu.steps.entries()) {
      const item = document.createElement('li')
      const instructions = document.createElement('p')
      instructions.textContent = step.instructions
      item.append(instructions)
      if (step.video?.src) item.append(createRecipeVideo(step.video, 'วิดีโอขั้นตอนที่ ' + (index + 1)))
      section.querySelector('ol').append(item)
    }
    section.hidden = false
  }
  if (selectedMenu.video?.src) {
    const section = document.getElementById('menu-video-section')
    section.append(createRecipeVideo(selectedMenu.video, 'วิดีโอวิธีทำ' + selectedMenu.name))
    section.hidden = false
  }

  const guidance = makeSection('menu-order-heading', 'ก่อนสั่งซื้อ', selectedMenu.orderNote || 'แจ้งชื่อเมนู จำนวน และวันที่ต้องการ')
  guidance.classList.add('order-guidance')
  if (selectedMenu.varieties?.length) document.getElementById('main-content').append(guidance)
  else editorial.append(guidance)
}
const footer = document.createElement('footer')
footer.className = 'site-footer page'
footer.innerHTML = '<p>เผ่งอัง เผ่งอัง</p><p>อาหารเทศกาลและขนมมงคล</p>'
document.body.append(footer)
