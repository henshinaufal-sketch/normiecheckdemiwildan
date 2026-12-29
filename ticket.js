// All coordinates use logical pixels, with a 3x backing store for print and sharing.
function drawing(canvas) {
  const ctx = canvas.getContext('2d')
  ctx.setTransform(3,0,0,3,0,0)
  function text(str,x,y,size=12,width=500,bold=false,align='left',hand=false) {
    ctx.fillStyle=hand?'#242b88':ink
    ctx.font=hand?size+'px Caveat':(bold?'800 ':'500 ')+size+'px Manrope, Arial'
    ctx.textAlign=align
    ctx.fillText(str,x,y,width)
  }
  function wrap(str,x,y,width,size,step,hand=false) {
    let line=''
    for (const word of str.split(' ')) {
      text('',x,y,size,width,false,'left',hand)
      const next=(line+' '+word).trim()
      if (line && ctx.measureText(next).width>width) {
        text(line,x,y,size,width,false,'left',hand)
        y+=step
        line=word
      } else line=next
    }
    text(line,x,y,size,width,false,'left',hand)
    return y+step
  }
  function paper(x,y,w,h,color,tooth) {
    ctx.beginPath()
    ctx.moveTo(x,y+tooth)
    for(let i=0;i<w;i+=tooth*2) {
      ctx.lineTo(x+i+tooth,y)
      ctx.lineTo(x+i+2*tooth,y+tooth)
    }
    for(let i=w;i>0;i-=tooth*2) {
      ctx.lineTo(x+i,y+h-tooth)
      ctx.lineTo(x+i-tooth,y+h)
    }
    ctx.lineTo(x,y+h-tooth)
    ctx.closePath()
    ctx.fillStyle=color
    ctx.fill()
  }
  function stamp(x,y,level,oval) {
    ctx.save()
    ctx.translate(x,y)
    ctx.rotate(-.13)
    ctx.strokeStyle=ctx.fillStyle=level>=2?'#bd1035':'#176047'
    for(const d of [0,5]) {
      ctx.beginPath()
      ctx.lineWidth=d?1:3
      if(oval) ctx.ellipse(0,0,76-d,37-d,0,0,Math.PI*2)
      else ctx.roundRect(-72+d,-23+d,144-2*d,46-2*d,6)
      ctx.stroke()
    }
    ctx.font='bold 27px Arial'
    ctx.textAlign='center'
    ctx.fillText(level>=2?'NORMIE':'SKENA',0,9,128)
    ctx.restore()
  }
  const ink=canvas.id==='ticket'?'#112b49':'#151515'
  return {ctx,text,wrap,paper,stamp}
}

function ticket(data,example) {
  const {name,rows,score,level,verdict,violations,breakdown,big}=data
  const canvas=document.querySelector('#ticket')
  const {ctx,text,wrap,paper,stamp}=drawing(canvas)
  const center=(str,x,y,size,w)=>text(str,x,y,size,w,true,'center')
  const pen=(str,x,y,size,w)=>text(str,x,y,size,w,false,'left',true)
  ctx.clearRect(0,0,550,680)
  paper(0,0,550,680,'#95bfe0',5)
  ctx.strokeStyle='#153554'
  ctx.lineWidth=1.25
  const box=(...args)=>ctx.strokeRect(...args)
  box(14,15,522,648)
  box(350,15,186,591)
  box(350,15,186,21)
  box(350,238,186,25)
  box(350,510,186,23)
  box(14,606,522,57)
  box(149,606,247,57)
  // Gamepad emblem
  ctx.fillStyle='#142f52'
  ctx.beginPath()
  ctx.roundRect(24,34,49,29,13)
  ctx.fill()
  ctx.fillStyle='#95bfe0'
  ctx.fillRect(31,47,13,3)
  ctx.fillRect(36,42,3,13)
  for(const [x,y] of [[56,51],[63,45]]) {
    ctx.beginPath()
    ctx.arc(x,y,2.6,0,7)
    ctx.fill()
  }
  text('KESATUAN: MIMIN NORMIE CHECK'+(example?' (CONTOH)':''),83,30,10,255,true)
  text('“BUKTI KUALITAS GAMER',83,51,16,250,true)
  text('BERDASARKAN 10 GAME FAVORIT”',83,71,16,255,true)
  text('Mimin yang bertanda tangan di bawah ini menyatakan',23,92,11,318)
  text('dengan gak sebenarnya bahwa seorang:',23,107,11)
  text('NAMA',23,132,11,40,true)
  pen(name,64,132,22,269)
  text('GAME   10       DIKENALI   '+rows.length+'       PUBLISHER BESAR   '+big,23,164,12,315,true)
  box(23,181,318,55)
  box(23,181,318,21)
  center('GOLONGAN GAMER',182,196,11,300)
  ;['Gamer Skena','Sipaling Indie','Normie Fung.','Just a normie'].forEach((label,i)=>{
    box(23+i*79.5,202,79.5,34)
    text(label,63+i*79.5,223,11,73,false,'center')
  })
  ctx.save()
  ctx.strokeStyle='#242b88'
  ctx.lineWidth=2
  ctx.beginPath()
  ctx.ellipse(63+level*79.5,219,41,18,-.08,0,7)
  ctx.stroke()
  ctx.restore()
  text('JENIS PELANGGARAN:',23,256,12,300,true)
  violations.forEach(([title,active,reason],i)=>{
    let y=276+i*37
    box(23,y-11,13,13)
    if(active) pen('X',22,y+2,22,15)
    text(title,43,y,11,290,true)
    text(reason,43,y+15,10,294)
  })
  text('MAKA TELAH DISITA UNTUK BARANG BUKTI:',23,423,11,318,true)
  box(23,430,318,103)
  ;['GAME','PUBLISHER','POPULARITAS'].forEach((s,i)=>text(s,[28,178,265][i],445,10,73,true))
  rows.slice(0,4).forEach((r,i)=>{
    const y=450+i*20
    box(23,y,318,20)
    pen(r.name,28,y+15,16,143)
    pen(r.publisher||'—',178,y+15,15,80)
    pen(r.score+'/100',271,y+15,16,61)
  })
  text('SELANJUTNYA, TERDAKWA DIHUKUM:',23,551,11,310,true)
  wrap(verdict[2],23,568,315,16,16,true)
  center('RUANG TERDAKWA',443,30,11,165)
  text('KADAR NORMIE',360,56,12,155,true)
  text(score+'%',443,151,95,169,false,'center',true)
  stamp(443,188,level,true)
  center('PERNYATAAN TERDAKWA',443,255,11,172)
  text(verdict[0],360,288,16,167,true)
  wrap(verdict[1],360,312,164,16,17,true)
  box(361,398,13,13)
  pen('X',360,411,20,14)
  text('Aku ngaku '+(level>=2?'normie':'skena'),382,409,11)
  box(361,419,13,13)
  text('Aku mau banding',382,430,11)
  center('TANDA TANGAN TERDAKWA',443,463,11,166)
  pen(name,368,494,27,157)
  center('HITUNGAN SKOR',443,526,11,165)
  breakdown.forEach(([title,value],i)=>{
    text(title,360,553+21*i,11,134)
    pen(value,502,554+21*i,17,29)
  })
  center('TILANG NO. REGISTER',81,622,10,120)
  center('NORM1E',81,647,22,118)
  text('1. Satir doang ges, gak berlaku di mana pun.',156,622,10,232)
  text('2. Main aja apa yang lu suka. Gak usah ribut',156,638,10,234)
  text('    soal selera game di internet.',156,653,10,230)
  center('TANDA TANGAN MIMIN',465,623,10,127)
  pen('Mimin',428,650,27,90)
  ctx.fillStyle='#0928440b'
  for(let y=6;y<674;y+=3) ctx.fillRect(0,y,550,1)
  canvas.setAttribute('aria-label',(example?'Contoh. ':'')+name+', kadar normie '+score+'%. '+verdict.join(' ')+'. '+rows.length+' game dikenali. '+breakdown.map(r=>r.join(' ')).join(', '))
}

function receipt(data) {
  const {name,rows,score,level,verdict,violations,breakdown,big}=data
  const canvas=document.createElement('canvas')
  canvas.width=332*3
  canvas.height=1600*3
  const {ctx,text,wrap,paper,stamp}=drawing(canvas)
  function render(height) {
    ctx.fillStyle='#00b3fa'
    ctx.fillRect(0,0,332,height)
    ctx.shadowColor='#0004'
    ctx.shadowBlur=30
    ctx.shadowOffsetY=15
    paper(26,26,280,height-52,'#fffefa',7)
    ctx.shadowColor='transparent'
    let y=85
    function center(s,size=12,bold=true) {
      text(s,166,y,size,243,bold,'center')
      y+=size+6
    }
    function row(title,value,bold=false) {
      text(title,45,y,12,value===name?46:205,bold)
      text(value,287,y,12,value===name?182:34,true,'right')
      y+=17
    }
    function divider() {
      ctx.beginPath()
      ctx.setLineDash([4,4])
      ctx.strokeStyle='#999'
      ctx.lineWidth=1
      ctx.moveTo(45,y-6)
      ctx.lineTo(287,y-6)
      ctx.stroke()
      ctx.setLineDash([])
      y+=16
    }
    function heading(s) {
      text(s,45,y,13,240,true)
      y+=20
    }
    center('“SIPALING GAK NORMIE”',17)
    center('DETECTOR',17)
    center('Surat tilang',12,false)
    divider()
    row('Nama',name)
    row('Game favorit',10)
    row('Game dikenali',rows.length)
    row('Dari publisher besar',big)
    divider()
    center('Kadar normie',15)
    y+=79
    text(score,score===100?219:193,y,89,145,true,'right')
    text('%',score===100?222:199,y-40,40,44,true)
    stamp(166,y+16,level,false)
    y+=81
    center(verdict[0],19)
    y=wrap(verdict[1],45,y,241,12,17)+3
    divider()
    heading('Pelanggaran')
    for(const [title,active,reason] of violations) {
      if(!active) continue
      text(title,45,y,12,240,true)
      y=wrap(reason,45,y+17,242,12,17)+6
    }
    divider()
    heading('Barang bukti')
    for(const r of rows.slice(0,5)) {
      row(r.name,'+'+Math.round((r.score*.6+(r.publisher?40:0))/rows.length),true)
      text('Popularitas '+r.score+'/100'+(r.publisher?' · '+r.publisher:''),45,y,11,242)
      y+=20
    }
    divider()
    heading('Hitungan skor')
    breakdown.forEach(r=>row(...r))
    divider()
    heading('Hukuman')
    y=wrap(verdict[2],45,y,242,12,17)+5
    divider()
    center('Main aja apa yang lu suka 😎',13)
    ctx.fillStyle='#151515'
    for(let x=72,i=0;x<259;i++) {
      const w=1+(i*13+score+i*i)%4
      ctx.fillRect(x,y-6,w,30)
      x+=w+1+i%2
    }
    y+=43
    center('Normie Check',12)
    center('Dokumen satir, gak berlaku di mana pun',10,false)
    return y+34
  }
  const height=render(1600)
  canvas.height=height*3
  ctx.scale(3,3)
  render(height)
  return canvas
}
