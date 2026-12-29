"""Run python tests/check.py with Playwright, Chromium and the app served on port 5173."""
from playwright.sync_api import sync_playwright

url = "http://127.0.0.1:5173/"
cases = {
    'Absen HoYo':['Genshin Impact','HSR','ZZZ'],
    'Nasabah':['Arknights','WuWa','Blue Archive'],
    'Cari Masalah':['Dark Souls','Sekiro','Elden Ring'],
    'Administratif':['FIFA 13','FIFA 22','FC25'],
    'Perpustakaan':['Umineko','Danganronpa','Steins;Gate'],
    'Pertemanan':['FF7','Persona 5','FF16'],
    'Satu Lagi':['MLBB','Valorant','Dota 2'],
    'Lembur':['Harvest Moon Back to Nature','Stardew Valley','Hay Day'],
    'Uji Nyali':['DreadOut','Silent Hill 2','RE4'],
    'Warga Rockstar':['GTA Vice City','GTA V','RDR2'],
    'Jamur':['Pokemon Red','Pokemon Blue','Mario Kart World'],
    'Jari':['osu!','Arcaea','DEEMO'],
    'Ganti Petugas':['Iji','Hylics','Void Stranger','La-Mulana','ZeroRanger']
}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':870})
    page.goto(url)
    assert page.evaluate('catalog.length>=10000 && catalog.every(x=>games.get(normalize(x.game.name))===x.game)')
    print(page.inner_text('#stats'))
    for expected, titles in cases.items():
        result=page.evaluate("titles=>assess('Test',titles)",titles)
        assert len(result['rows'])==len(titles), titles
        assert expected in result['violations'][0][0], expected
        assert 0<=result['score']<=100
    assert page.evaluate("assess('Test',['unknown'])===null")
    for title in ['HSR','Honkai Star Rail','Genshin Impact','ZZZ','Arknights','WuWa','Blue Archive','FF7','PES 2013','GTA Vice City','BUSSID']:
        page.fill('#title',title)
        assert 1<=page.locator('option').count()<=12
        page.press('#title','Enter')
        if title=='Honkai Star Rail':
            assert 'udah masuk' in page.inner_text('#notice')
    page.click('#check')
    page.wait_for_function("file!==null")
    assert 'kewajiban harian' in page.get_attribute('#ticket','aria-label')
    assert page.evaluate("current.rows.length===10 && document.documentElement.scrollWidth<=innerWidth")
    with page.expect_download() as d:
        page.click('#tear button')
    assert d.value.path().read_bytes().startswith(b'\x89PNG')
    print('13 roast patterns, aliases, duplicate detection, PNG export passed')
