// Count distinct titles, not aliases. Specific patterns get priority on the slip.
const hoyo = /^(Genshin Impact|Honkai|Zenless Zone Zero|Tears of Themis)/
const gacha = /^(Genshin|Honkai|Zenless|Tears of Themis|Wuthering|Blue Archive|Arknights|Fate Grand Order|Uma Musume|Goddess of Victory|Love and Deepspace|Infinity Nikki|Punishing Gray|Azur Lane|Reverse 1999|Girls. Frontline|Tower of Fantasy|Cookie Run|Epic Seven|Summoners War|Solo Leveling|Dragon Ball Legends|Dragon Ball Z Dokkan|Project Sekai|BanG Dream|Guardian Tales|Limbus Company|Granblue Fantasy$|The Battle Cats|Mobile Legends Adventure|Persona 5 The Phantom)/i
const patterns = [
  [3,hoyo,'Pasal Absen HoYo','Terdakwa gak main game. Terdakwa menjalankan kewajiban harian.','Cuti sehari. Biar resin lu penuh dan dunia tetep muter.'],
  [3,/^(FIFA( |$)|EA Sports FC)/i,'Pasal Update Administratif','Beli game yang sama tiap tahun demi lihat orang pindah kantor.','Tunggu kiper lu pensiun dulu baru beli edisi berikutnya.'],
  [3,/^(Dark Souls|Demon.s Souls|Bloodborne|Elden Ring|Sekiro|Lies of P|Nioh|Wo Long|Lords of the Fallen|Mortal Shell|Another Crab.s Treasure|Salt and Sanctuary|Code Vein)/i,'Pasal Cari Masalah','Hidup lu kurang susah? Kok pas istirahat malah nyari bos lagi?','Wajib main di mode easy sekali tanpa bilang “ini buat riset”.'],
  [3,gacha,'Pasal Nasabah Prioritas','Lu gamer apa nasabah? Tiap ada banner baru langsung cek saldo.','Dilarang ngitung harga makan siang dalam satuan pull.'],
  [3,/^(Steins;Gate|Danganronpa|Fate\/stay|Clannad|The House in Fata|Umineko|Higurashi|Tsukihime|Katawa|Zero Escape|AI The Somnium|Doki Doki|Phoenix Wright|The Great Ace|Muv-Luv|Subarashiki|White Album|Chaos;Head|Witch on the Holy|Saya no Uta|Aokana|Ever17|Raging Loop|428 Shibuya|Slay the Princess)/i,'Pasal Perpustakaan','Katanya males baca. Giliran ada pilihan ending, tamat tiga novel.','Baca syarat dan ketentuan sampai habis. Tombol skip disita.'],
  [3,/^(Persona|Shin Megami|Final Fantasy|Xenoblade|Tales of |Metaphor|Octopath|Dragon Quest|Fire Emblem|Ys |Trails of|Bravely Default|Kingdom Hearts)/i,'Pasal Kekuatan Pertemanan','Jam pertama nyari kucing. Jam ke-90 berantem sama Tuhan.','Tamatkan satu urusan tanpa nunggu giliran.'],
  [3,/^(Valorant|Dota|League of Legends|Mobile Legends|Wild Rift|Honor of Kings|Arena of Valor|Counter-Strike|Overwatch|Apex Legends|PUBG|Free Fire|Rainbow Six)/i,'Pasal Satu Lagi','Ngaku main buat santai. Kalah dua kali langsung rapat evaluasi.','Kalau udah bilang “last”, beneran log out.'],
  [3,/^(Stardew|Harvest Moon|Story of Seasons|Animal Crossing|Fields of Mistria|Coral Island|Sun Haven|Hay Day|Slime Rancher|Farming Simulator)/i,'Pasal Lembur Virtual','Pulang kerja buka laptop buat nyiram kebun dan ngurus ternak.','Siram satu tanaman asli. Gak perlu nunggu autosave.'],
  [3,/^(Silent Hill|Resident Evil|DreadOut|Dead Space|Outlast|Amnesia|Phasmophobia|Five Nights|Pamali|Poppy Playtime|Alan Wake|Fatal Frame)/i,'Pasal Uji Nyali','Rela bayar mahal buat dikejar. Ditagih utang malah ngilang.','Tamatkan satu bab tanpa ngecilin volume.'],
  [3,/^(Grand Theft Auto|Red Dead|Bully|L.A. Noire|Max Payne)/i,'Pasal Warga Rockstar','Lu lebih hafal jalan ke rumah CJ daripada jalan ke kelurahan.','Berhenti di lampu merah. Sekali aja.'],
  [3,/^(Pok[eé]mon|Super Mario|Mario Kart|The Legend of Zelda|Kirby|Splatoon|Super Smash|Animal Crossing)/i,'Pasal Kerajaan Jamur','Tiap ada tukang ledeng pake topi, dompet lu langsung kebuka.','Wajib jelasin kerjaan Luigi ke orang rumah.'],
  [3,/^(osu!|Muse Dash|DEEMO|Cytus|Arcaea|Phigros|Malody|Rotaeno|Rhythm Doctor|A Dance of Fire|Project Sekai|BanG Dream|Guitar Hero|Rock Band)/i,'Pasal Jari Keriting','Denger lagu enak dikit langsung ngetuk meja sampai goyang.','Denger satu lagu sampai habis tanpa ngejar full combo.']
]
function personalize(rows,violations,verdict) {
  const matches=[]
  const hoyoCount=rows.filter(r=>hoyo.test(r.name)).length
  for(const [min,regex,title,line,penalty] of patterns) {
    // Once HoYo has its own charge, don't count those games again as gacha.
    const separateHoyo = hoyoCount>=3 && regex===gacha
    const count=rows.filter(r=>regex.test(r.name) && !(separateHoyo && hoyo.test(r.name))).length
    if(count>=min) matches.push({count,title,line,penalty})
  }
  const obscure=rows.filter(r=>r.score<=35).length
  if(obscure>=5) matches.push({count:obscure,title:'Pasal Ganti Petugas',
    line:'Petugas malah minta rekomendasi. Lu nemu game ini di mana?',
    penalty:'Kirim tiga rekomendasi ke petugas. Sertakan cara install.'})
  matches.sort((a,b)=>b.count-a.count)
  if(!matches.length) return
  const first=matches[0]
  verdict[1]=first.line
  verdict[2]=first.penalty
  const special=matches.slice(0,2).map((m,i)=>[m.title+' ('+m.count+' game)',true,
    i ? m.line : 'Barang bukti cukup. Pembelaan “cuma iseng” ditolak.'])
  violations.splice(0,violations.length,...[...special,...violations].slice(0,4))
}
