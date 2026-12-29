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
const list = document.createElement('datalist')
list.id = 'games'
document.body.append(list)
function register(name, score, ...aliases) {
  const game = {name,score}
  list.append(new Option(aliases.join(', '),name))
  for (const title of [name,...aliases]) games.set(normalize(title),game)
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
const form = $('form')
const result = $('#result')
const inputs = []
let saved = []
try { saved = JSON.parse(localStorage.getItem('favorites')) || [] } catch {}
for (let i=0;i<10;i++) {
  const label = document.createElement('label')
  label.innerHTML = '<span class="number">'+String(i+1).padStart(2,'0')+'</span><input required maxlength="100" list="games" autocomplete="off" placeholder="Ketik judul game...">'
  const input = label.lastChild
  input.value = saved[i] || ''
  inputs.push(input)
  $('#fields').append(label)
}
function update() {
  const seen = new Set()
  for (const input of inputs) {
    const key = normalize(input.value)
    const id = games.get(key)?.name || key
    input.setCustomValidity(!key ? 'Masukkan judul game.' : seen.has(id) ? 'Game ini sudah ada di daftar.' : '')
    if (key) seen.add(id)
    input.parentElement.classList.toggle('filled',input.validity.valid)
  }
  $('#count').textContent = seen.size+' / 10'
  try { localStorage.setItem('favorites',JSON.stringify(inputs.map(i=>i.value))) } catch {}
}
form.oninput = update
update()
$('#info').onclick = () => $('dialog').showModal()
$('#reset').onclick = () => {
  inputs.forEach(i=>i.value='')
  update()
  inputs[0].focus()
}
form.onsubmit = event => {
  event.preventDefault()
  const rows = inputs.map(i=>games.get(normalize(i.value)) || {name:i.value.trim()})
  const known = rows.filter(r=>r.score)
  const score = Math.round(known.reduce((sum,r)=>sum+r.score,0)/known.length)
  $('#label').textContent = 'Hasil normie check'
  $('#count').textContent = known.length+' / 10 dikenali'
  form.hidden = true
  result.hidden = false
  result.innerHTML = '<output></output><h2></h2><p></p><ul></ul><button class="primary">← Edit daftar</button>'
  $('output').textContent = known.length ? score+'/100' : '—'
  $('#result h2').textContent = !known.length ? 'Belum ada judul yang dikenali' : score>=85 ? 'Super normie!' : score>=70 ? 'Tim mainstream' : score>=50 ? 'Selera campuran' : 'Pemburu game niche'
  $('#result p').textContent = known.length ? 'Rata-rata popularitas dari '+known.length+' game di katalog lokal. '+(known.length<10?'Judul bertanda — tidak dihitung.':'') : 'Edit daftar dan pilih judul dari saran untuk mendapatkan skor.'
  for (const row of rows) {
    const item = document.createElement('li')
    const value = document.createElement('b')
    value.textContent = row.score || '—'
    item.append(row.name,value)
    $('#result ul').append(item)
  }
  $('#result button').onclick = () => {
    result.hidden = true
    form.hidden = false
    $('#label').textContent = '10 game favoritmu'
    update()
    $('article').scrollIntoView()
  }
  $('article').scrollIntoView()
}
