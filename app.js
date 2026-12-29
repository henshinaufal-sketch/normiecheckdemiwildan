// Editorial popularity bands. The first spelling is the display name.
const bands = {
  100: 'Minecraft|Roblox|Grand Theft Auto V:GTA V:GTA 5|Free Fire:FF:Garena Free Fire|PUBG Mobile|Fortnite|Valorant|FIFA 23|Candy Crush Saga:Candy Crush',
  95: 'Counter-Strike 2:CS2:CSGO:Counter Strike Global Offensive|League of Legends:LOL|Dota 2|Genshin Impact|Clash of Clans:COC|Among Us|EA Sports FC 25:FC25|EA Sports FC 26:FC26|Pokémon GO|eFootball:PES|Grand Theft Auto San Andreas:GTA SA:GTA San Andreas',
  90: 'Red Dead Redemption 2:RDR2|Elden Ring|The Witcher 3 Wild Hunt:The Witcher 3:Witcher 3|Cyberpunk 2077|Apex Legends|Overwatch 2:Overwatch|The Sims 4:Sims 4|Clash Royale|Brawl Stars|Rocket League|Call of Duty Mobile:CODM|Subway Surfers|Plants vs. Zombies:PVZ|Super Mario Bros|Mario Kart 8 Deluxe|God of War|The Last of Us|Marvel’s Spider-Man:Spider Man|Stardew Valley|Terraria',
  85: 'Honkai Star Rail:HSR|Wuthering Waves:WuWa|Zenless Zone Zero:ZZZ|Blue Archive|Point Blank:PB|Growtopia|Hogwarts Legacy|God of War Ragnarök|Forza Horizon 5:FH5|Baldur’s Gate 3:BG3|The Elder Scrolls V Skyrim:Skyrim|The Legend of Zelda Breath of the Wild:BOTW:Zelda BOTW|The Legend of Zelda Tears of the Kingdom:TOTK|Animal Crossing New Horizons|Black Myth Wukong|Resident Evil 4:RE4|Ghost of Tsushima|Fall Guys|Palworld|Left 4 Dead 2:L4D2|It Takes Two|Monster Hunter World:MHW|Monster Hunter Wilds|Assassin’s Creed IV Black Flag:AC4|FIFA 22|EA Sports FC 24:FC24|NBA 2K25|Tekken 8|Need for Speed Most Wanted:NFS Most Wanted|Geometry Dash',
  75: 'Sekiro Shadows Die Twice:Sekiro|Dark Souls III:Dark Souls 3:DS3|Dark Souls|Bloodborne|Hollow Knight|Hollow Knight Silksong:Silksong|Undertale|Hades|Cuphead|Portal 2|Portal|Half-Life 2|Team Fortress 2:TF2|Dead by Daylight:DBD|Rust|ARK Survival Evolved:ARK|Warframe|Destiny 2|Battlefield 1|Battlefield V|Rainbow Six Siege:R6|Helldivers 2|Resident Evil Village:RE8|Resident Evil 2:RE2|The Last of Us Part II:TLOU2|Grand Theft Auto IV:GTA 4:GTA IV|Metal Gear Solid V|Death Stranding|Final Fantasy VII Remake|Persona 5 Royal:P5R|Persona 5|Final Fantasy XIV:FFXIV|World of Warcraft:WOW|Diablo IV:Diablo 4|Doom Eternal|Fallout 4|Detroit Become Human|Dying Light|Subnautica|No Man’s Sky|Euro Truck Simulator 2:ETS2|Cities Skylines|The Forest|Stray|Lethal Company|Phasmophobia|Balatro|Marvel Rivals|Schedule I|Clair Obscur Expedition 33:Expedition 33',
  60: 'Hades II:Hades 2|Celeste|Dead Cells|Outer Wilds|Disco Elysium|Slay the Spire|The Binding of Isaac Rebirth:The Binding of Isaac|RimWorld|Factorio|Satisfactory|Project Zomboid|Don’t Starve Together:DST|Deep Rock Galactic|Titanfall 2|NieR Automata|Persona 3 Reload|Persona 4 Golden|Yakuza 0|Mass Effect 2|BioShock Infinite|Fallout New Vegas|The Stanley Parable|Deltarune|Omori|Doki Doki Literature Club:DDLC|Horizon Zero Dawn|Ori and the Blind Forest|A Space for the Unbound|Coffee Talk|Vampire Survivors|Lies of P|Path of Exile|Civilization VI:Civ 6|Osu!|Arknights|Fate Grand Order:FGO',
  45: 'Papers Please|Return of the Obra Dinn|Inscryption|Hotline Miami|Katana ZERO|Tunic|Risk of Rain 2|Ultrakill|Rain World|Nine Sols|Blasphemous|Noita|Divinity Original Sin 2|Kenshi|Dwarf Fortress|Kerbal Space Program|Fear and Hunger:Fear & Hunger|OneShot|Signalis|Limbus Company|Library of Ruina|Muse Dash|Enter the Gungeon|Spiritfarer|Hyper Light Drifter|The Witness|A Short Hike|Baba Is You|The Talos Principle|Darkest Dungeon',
  30: 'Pathologic 2|Cruelty Squad|Caves of Qud|Yume Nikki|OFF|LISA The Painful|The Case of the Golden Idol|Kentucky Route Zero|Gris|Citizen Sleeper|Pentiment|Into the Breach|FTL Faster Than Light:FTL|Chants of Sennaar|Animal Well|VA-11 Hall-A|World of Horror|Pizza Tower|Lobotomy Corporation|Touhou 6|Rabi-Ribi',
  10: 'LSD Dream Emulator|Dujanah|Hylics 2|La-Mulana|Iji|Space Funeral|The Void|The Silver Case|Northern Journey|Void Stranger|ZeroRanger|Environmental Station Alpha|Cataclysm Dark Days Ahead:CDDA'
}
const normalize = s => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const games = new Map()
const catalog=[]
const list = document.createElement('datalist')
list.id = 'games'
document.body.append(list)
function register(name, score, ...aliases) {
  const game = {name,score}
  if(/^FIFA Soccer /.test(name)) aliases.push(name.replace('Soccer ',''))
  if(name.startsWith('Grand Theft Auto: ')) aliases.push(name.replace('Grand Theft Auto:', 'GTA'))
  if(name.startsWith('Pro Evolution Soccer ')) aliases.push(name.replace('Pro Evolution Soccer','PES'))
  const ff=name.match(/^Final Fantasy ([IVX]+)$/i)
  if(ff) {
    const number='- I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI'.split(' ').indexOf(ff[1].toUpperCase())
    if(number>0) aliases.push('FF'+number,'FF'+ff[1],'Final Fantasy '+number)
  }
  catalog.push({game,aliases,keys:[name,...aliases].map(normalize)})
  for (const title of [name,...aliases]) {
    if (!games.has(normalize(title))) games.set(normalize(title),game)
  }
  return game
}
for (const [value, titles] of Object.entries(bands)) {
  for (const entry of titles.split('|')) {
    const [name,...aliases] = entry.split(':')
    register(name, Number(value), ...aliases)
  }
}
register('Mobile Legends: Bang Bang',100,'ML','MLBB','Mobile Legends')
register('PUBG: Battlegrounds',95,'PUBG')
register('Call of Duty: Warzone',100,'Warzone','COD Warzone')

const $ = selector => document.querySelector(selector)
register('FINAL FANTASY XV WINDOWS EDITION',75,'Final Fantasy XV','FFXV')
register('Far Cry 3',75)
register('The Sims Legacy Collection',75)
for (const [score,titles] of Object.entries(extraGames).reverse()) {
  for(const entry of titles.split('|')) {
    const [name,...aliases]=entry.split(':')
    if(!games.has(normalize(name))) register(name,Number(score),...aliases)
  }
}
for (const [name,score,publisher] of historicalGames) {
  const versions=/^Pokemon .+\/Pokemon /.test(name)?name.split('/'):[name]
  for(const title of versions) {
    if(!games.has(normalize(title))) register(title,score).publisher=publisher
  }
}
catalog.sort((a,b)=>b.game.score-a.game.score)
$('#stats').textContent=catalog.length.toLocaleString('id-ID')+' judul · Skor perkiraan dari penjualan lama dan kurasi lokal'
function suggest(query) {
  const key=normalize(query)
  const prefix=[],other=[]
  for(const item of catalog) {
    if(item.keys.some(k=>k.startsWith(key))) prefix.push(item)
    else if(other.length<12 && item.keys.some(k=>k.includes(key))) other.push(item)
    if(prefix.length===12) break
  }
  const results=prefix.concat(other)
  const exact=games.get(key)
  if(exact) results.unshift({game:exact,aliases:[query]})
  const seen=new Set()
  const options=[]
  for(const {game,aliases} of results) {
    if(seen.has(game)) continue
    seen.add(game)
    options.push(new Option(aliases.join(', '),game.name))
    if(options.length===12) break
  }
  list.replaceChildren(...options)
}
const publishers = [
  ['Rockstar Games',/^(Grand Theft Auto|Red Dead)/],
  ['EA',/^(EA Sports|FIFA|The Sims|Apex Legends|Battlefield|Need for Speed|Titanfall|Mass Effect|Plants vs)/],
  ['Ubisoft',/^(Far Cry|Assassin|Rainbow Six)/],
  ['Activision Blizzard',/^(Call of Duty|Overwatch|Diablo|World of Warcraft)/],
  ['Riot Games',/^(Valorant|League of Legends)/],
  ['Valve',/^(Counter-Strike|Dota|Portal|Left 4 Dead|Team Fortress|Half-Life)/],
  ['Nintendo',/^(Mario Kart|Super Mario|Animal Crossing|The Legend of Zelda)/],
  ['Sony',/^(God of War|The Last of Us|Marvel’s Spider|Ghost of Tsushima|Horizon Zero)/],
  ['Microsoft',/^(Minecraft|Forza)/], ['Epic Games',/^Fortnite/],
  ['Bandai Namco',/^(Elden Ring|Dark Souls|Tekken)/],
  ['Square Enix',/^Final Fantasy/i], ['Supercell',/^(Clash|Brawl Stars)/],
  ['HoYoverse',hoyo], ['Krafton',/^PUBG/],
  ['Garena',/^Free Fire/], ['Moonton',/^Mobile Legends/], ['Roblox Corporation',/^Roblox/]
]
function assess(name,titles) {
  const rows = titles.map(t=>games.get(normalize(t))).filter(Boolean).map(game=>({
    ...game, publisher:game.publisher || publishers.find(([,pattern])=>pattern.test(game.name))?.[0]
  })).sort((a,b)=>b.score-a.score)
  if (!rows.length) return null
  const big = rows.filter(r=>r.publisher).length
  const popular = Math.round(rows.reduce((s,r)=>s+r.score,0)*.6/rows.length)
  const corporate = Math.round(40*big/rows.length)
  const discount = rows.some(r=>r.name==='Stardew Valley') ? -5 : 0
  const score = popular+corporate+discount
  const level = score>=75?3:score>=50?2:score>=25?1:0
  const violations = [
    ['Pasal Triple A',big>0,big+' game lu dari publisher besar. CEO-nya titip salam, yacht-nya udah jadi.'],
    ['Pasal Kebanyakan Temen',rows.some(r=>r.score>=90),'Game lu rame banget. Lu pilih sendiri apa hasil voting grup?'],
    ['Pasal Anak Skena',rows.some(r=>r.score<=45),'Ada game yang judulnya aja bikin petugas buka kamus.'],
    ['Pasal Jalur Tengah',rows.every(r=>r.score>45 && r.score<90),'Pilihan lu aman semua. Takut ribut di tongkrongan?']
  ]
  const verdict = [
    ['Gamer Skena','Petugas nyerah. Lu nemu game beginian dari mana?','Ajak satu temen main game favorit lu. Jelasin dulu cara install-nya.'],
    ['Sipaling Indie','Lu masih bisa lolos dari razia, asal gak mulai ceramah soal hidden gem.','Main satu game populer tanpa bilang “overrated”.'],
    ['Normie Fungsional','Lu masih bisa berbaur sama gamer asli, asal gak ada yang buka daftar favorit lu.','Masa percobaan enam bulan. Wajib nyebut satu game indie tiap kali nongkrong, walaupun gak ditanya.'],
    ['Just a normie','Selamat, selera kamu pasaran banget. Emang boleh jadi se-normie ini?','Gelar gamer kamu dicabut, diganti jadi “lapper”. Lebih akurat sih.']
  ][level]
  personalize(rows,violations,verdict)
  const breakdown = [['Game rame (maks 60)',popular],['Publisher besar (maks 40)',corporate]]
  if(discount) breakdown.push(['Punya Stardew Valley',discount])
  return {name,rows,score,level,verdict,violations,breakdown,big}
}
const input=$('#title')
input.oninput=()=>suggest(input.value)
suggest('')
const preview=assess('Anak warnet',['Minecraft','RDR2','Valorant','Dota 2','FIFA 23','GTA V','Fortnite','Hades','Celeste','Stardew Valley'])
let titles=[]
let current=null
let file=null
try {
  titles=JSON.parse(localStorage.getItem('favorites')||'[]').filter(Boolean).slice(0,10)
  $('#name').value=localStorage.getItem('nickname')||''
} catch {}
function key(title) {
  return normalize(games.get(normalize(title))?.name||title)
}
function refresh() {
  const known=titles.filter(t=>games.has(normalize(t))).length
  $('#choices').replaceChildren()
  titles.forEach((title,i)=>{
    const chip=document.createElement('button')
    chip.type='button'
    chip.textContent=title+(games.has(normalize(title))?'':' (?)')+'  ×'
    chip.setAttribute('aria-label','Hapus '+title)
    chip.onclick=()=>{
      titles.splice(i,1)
      refresh()
      input.focus()
    }
    $('#choices').append(chip)
  })
  $('#count').textContent=titles.length+' / 10 game favorit'
  $('#reset').hidden=!titles.length
  $('#check').disabled=titles.length!==10
  input.disabled=$('#add').disabled=titles.length===10
  $('#notice').textContent=known<titles.length?'Judul bertanda (?) belum ada di katalog dan dilewati saat menghitung skor.':''
  try {localStorage.setItem('favorites',JSON.stringify(titles))} catch {}
}
refresh()
$('form').onsubmit=async e=>{
  e.preventDefault()
  if(titles.length<10) {
    const t=input.value.trim()
    if(!key(t)) return $('#notice').textContent='Ketik judul game dulu.'
    if(titles.some(other=>key(other)===key(t))) return $('#notice').textContent='Game itu udah masuk daftar.'
    suggest('')
    titles.push(games.get(normalize(t))?.name||t)
    input.value=''
    refresh()
    if(titles.length<10) input.focus()
    else $('#check').focus()
    return
  }
  file=null
  const name=$('#name').value.trim()
  try {localStorage.setItem('nickname',name)} catch {}
  current=assess(name||'Anak warnet',titles)
  if(!current) return $('#notice').textContent='Belum ada game yang dikenali. Pilih minimal satu judul dari saran.'
  await fonts
  ticket(current,false)
  $('#controls').hidden=false
  $('#tear').hidden=false
  $('#done').hidden=true
  $('section').className='ready'
  $('#ticket').className='printing'
  $('section').scrollIntoView({behavior:'smooth'})
  const printed=current
  receipt(current).toBlob(blob=>{
    if(blob && current===printed) file=new File([blob],'normie-meter-'+current.score+'.png',{type:'image/png'})
  })
}
$('#reset').onclick=()=>{
  titles=[]
  input.value=''
  refresh()
  input.focus()
}
const fonts=Promise.allSettled([document.fonts.load('500 16px Manrope'),document.fonts.load('800 16px Manrope'),document.fonts.load('20px Caveat')])
fonts.then(()=>ticket(preview,true))
function download() {
  if(!file) return
  const link=document.createElement('a')
  link.href=URL.createObjectURL(file)
  link.download=file.name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
async function share() {
  if(file && navigator.canShare?.({files:[file]})) {
    try { await navigator.share({files:[file]}) }
    catch(e) { if(e.name!=='AbortError') download() }
  } else download()
}
function tear() {
  if(!file || !$('section').classList.contains('ready')) return
  $('section').className='torn'
  $('#ticket').className=''
  $('#tear').hidden=true
  $('#done').hidden=false
  share()
}
$('#tear button').onclick=tear
$('#share').onclick=share
$('#save').onclick=download
$('#edit').onclick=()=>{
  file=current=null
  $('section').className=''
  $('#controls').hidden=true
  ticket(preview,true)
  window.scrollTo({top:0,behavior:'smooth'})
}
const sheet=$('#ticket')
let start=null
sheet.onpointerdown=e=>{
  if(!$('section').classList.contains('ready')) return
  start=e.clientY
  sheet.setPointerCapture(e.pointerId)
}
sheet.onpointermove=e=>{
  if(start===null) return
  const distance=Math.max(0,Math.min(90,e.clientY-start))
  sheet.style.transform='translateY('+distance+'px) rotate('+distance/15+'deg)'
}
sheet.onpointerup=sheet.onpointercancel=e=>{
  sheet.style.transform=''
  if(start!==null && e.type==='pointerup' && e.clientY-start>48) tear()
  start=null
}
