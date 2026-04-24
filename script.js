document.addEventListener("DOMContentLoaded", function() {
    
    const icerikAlani = document.querySelector('.main-content'); 
    const tumEgzersizButonlari = document.querySelectorAll('.ex-btn');

    // İlk açılış Karşılama Ekranı
    icerikAlani.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 70vh; text-align: center; animation: fadeIn 0.5s;">
            <span style="font-size: 80px; margin-bottom: 20px;">📚</span>
            <h2 style="color: #064e3b; font-size: 32px; margin-bottom: 10px;">Çalışma Alanına Hoş Geldiniz!</h2>
            <p style="color: #64748b; font-size: 18px; max-width: 500px;">Kelimelere çalışmak için sol menüden bir ünite seçin.</p>
        </div>
    `;

    function ekranaYazdir(kelimeler, baslik) {
        
        if (!kelimeler || kelimeler.length === 0) {
            icerikAlani.innerHTML = `
                <div class="content-header" style="background: white; padding: 20px; border-radius: 12px; text-align: center; color: #dc2626;">
                    <p>Bu ünite için henüz kelime listesi eklenmedi.</p>
                </div>
            `;
            return;
        }

        let htmlIcerik = `
            <div class="content-header" style="margin-bottom: 20px;">
                <h2 style="color: #064e3b;">${baslik}</h2>
            </div>
            
            <div class="tabs-container" style="padding: 20px; background: white; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
                <div style="margin-bottom: 20px;">
                    <span class="tab-badge" style="background-color: #f0fdf4; color: #064e3b; border: 1px solid #064e3b; padding: 8px 16px; border-radius: 8px; font-weight: 600; display: inline-block;">Kavramlar Listesi</span>
                </div>
                
                <div class="action-tabs" style="display: flex; gap: 10px; margin-bottom: 30px; border-bottom: 1px solid #e2e8f0; padding-bottom: 15px; overflow-x: auto;">
                    <button class="action-tab active" data-mod="kartlar" style="padding: 10px 20px; border: none; background: #064e3b; color: white; border-radius: 8px; cursor: pointer; font-weight: 600; white-space: nowrap;">Kartlar</button>
                    <button class="action-tab" data-mod="ogrenme" style="padding: 10px 20px; border: 1px solid #cbd5e1; background: white; color: #334155; border-radius: 8px; cursor: pointer; font-weight: 600; white-space: nowrap;">Öğrenme</button>
                    <button class="action-tab" data-mod="coktan_secmeli" style="padding: 10px 20px; border: 1px solid #cbd5e1; background: white; color: #334155; border-radius: 8px; cursor: pointer; font-weight: 600; white-space: nowrap;">Çoktan Seçmeli</button>
                    <button class="action-tab" data-mod="dogru_yanlis" style="padding: 10px 20px; border: 1px solid #cbd5e1; background: white; color: #334155; border-radius: 8px; cursor: pointer; font-weight: 600; white-space: nowrap;">Doğru/Yanlış</button>
                    <button class="action-tab" data-mod="eslestirme" style="padding: 10px 20px; border: 1px solid #cbd5e1; background: white; color: #334155; border-radius: 8px; cursor: pointer; font-weight: 600; white-space: nowrap;">Eşleştirme</button>
                </div>

                <div id="alistirmaIcerikAlani"></div>
            </div>
        `;
        icerikAlani.innerHTML = htmlIcerik;

        const alistirmaIcerikAlani = document.getElementById('alistirmaIcerikAlani');

        function metniTemizle(metin) {
            return metin.trim().toLocaleLowerCase('tr-TR').replace(/[.,?!]/g, '');
        }

        // --- 1. KARTLAR MODU ---
        let aktifKartIndeksi = 0;
        function kartlarModunuCiz() {
            const mevcutKelime = kelimeler[aktifKartIndeksi];
            let noktalarHtml = '';
            for(let i=0; i<kelimeler.length; i++) {
                if(i === aktifKartIndeksi) noktalarHtml += `<span class="dot active" style="height: 10px; width: 10px; background-color: #064e3b; border-radius: 50%; display: inline-block; margin: 0 4px;"></span>`;
                else if (i < aktifKartIndeksi) noktalarHtml += `<span class="dot passed" style="height: 10px; width: 10px; background-color: #10b981; border-radius: 50%; display: inline-block; margin: 0 4px;"></span>`;
                else noktalarHtml += `<span class="dot" style="height: 10px; width: 10px; background-color: #e2e8f0; border-radius: 50%; display: inline-block; margin: 0 4px;"></span>`;
            }

            alistirmaIcerikAlani.innerHTML = `
                <div class="flashcard-container" style="display: flex; flex-direction: column; align-items: center; perspective: 1000px;">
                    <div class="flashcard" id="flashcard-flip" style="width: 100%; max-width: 550px; height: 320px; border: 1px solid #e2e8f0; border-radius: 12px; position: relative; cursor: pointer; transition: transform 0.6s; transform-style: preserve-3d; background-color: transparent;">
                        <div class="front" style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: white; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
                            <span class="status-badge" style="position: absolute; top: 15px; right: 15px; background-color: #f0fdf4; color: #10b981; border: 1px solid #10b981; padding: 5px 12px; border-radius: 20px; font-size: 13px; font-weight: 600;">Çevirmek İçin Tıkla</span>
                            <h1 class="word" dir="rtl" style="font-size: 42px; color: #0f172a; margin: 0;">${mevcutKelime.arapca}</h1>
                        </div>
                        <div class="back" style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: white; border-radius: 12px; transform: rotateX(180deg); box-shadow: 0 4px 10px rgba(0,0,0,0.05); border: 2px solid #064e3b;">
                            <h1 class="word" style="font-size: 32px; color: #064e3b; margin: 0; text-align: center; padding: 20px;">${mevcutKelime.turkce}</h1>
                        </div>
                    </div>
                    <div class="bottom-controls" style="display: flex; justify-content: center; gap: 15px; margin-top: 35px; width: 100%; max-width: 550px;">
                        <button id="btn-onceki" style="flex: 1; padding: 14px; border: 1px solid #cbd5e1; background: white; border-radius: 8px; cursor: pointer; font-weight: 600; color: #64748b;">Önceki</button>
                        <button id="btn-biliyorum" style="flex: 1; padding: 14px; border: 1px solid #cbd5e1; background: white; border-radius: 8px; cursor: pointer; font-weight: 600; color: #334155;">Biliyorum</button>
                        <button id="btn-sonraki" style="flex: 1; padding: 14px; border: none; background: #064e3b; color: white; border-radius: 8px; cursor: pointer; font-weight: 600;">Sonraki</button>
                    </div>
                    <div class="progress-indicator" style="text-align: center; margin-top: 40px; width: 100%;">
                        <h2 style="color: #064e3b; margin-bottom: 20px; font-size: 20px; font-weight: 700;">Kart ${aktifKartIndeksi + 1} / ${kelimeler.length}</h2>
                        <div class="dots" style="display: flex; justify-content: center; flex-wrap: wrap; gap: 4px;">${noktalarHtml}</div>
                    </div>
                </div>
            `;

            const flashcard = document.getElementById('flashcard-flip');
            let isFlipped = false;
            flashcard.addEventListener('click', function() {
                isFlipped = !isFlipped;
                this.style.transform = isFlipped ? 'rotateX(180deg)' : 'rotateX(0deg)';
            });

            document.getElementById('btn-sonraki').addEventListener('click', () => {
                if (aktifKartIndeksi < kelimeler.length - 1) { aktifKartIndeksi++; kartlarModunuCiz(); }
            });
            document.getElementById('btn-onceki').addEventListener('click', () => {
                if (aktifKartIndeksi > 0) { aktifKartIndeksi--; kartlarModunuCiz(); }
            });
            document.getElementById('btn-biliyorum').addEventListener('click', () => {
                if (aktifKartIndeksi < kelimeler.length - 1) { aktifKartIndeksi++; kartlarModunuCiz(); }
            });
        }

        // --- 2. ÖĞRENME MODU ---
        let ogrenmeIndeksi = 0;
        let ogrenmeSkoru = 0;
        function ogrenmeModunuCiz() {
            if (ogrenmeIndeksi >= kelimeler.length) {
                alistirmaIcerikAlani.innerHTML = `<div style="text-align:center; padding:50px;"><h2>Tebrikler! 🎉 Skor: ${ogrenmeSkoru}</h2><button id="btn-ogrenme-tekrar" style="margin-top:20px; padding:10px 20px; border:none; background:#064e3b; color:white; border-radius:8px; cursor:pointer;">Tekrar Çöz</button></div>`;
                document.getElementById('btn-ogrenme-tekrar').onclick = () => { ogrenmeIndeksi=0; ogrenmeSkoru=0; ogrenmeModunuCiz(); };
                return;
            }
            const mevcutKelime = kelimeler[ogrenmeIndeksi];
            alistirmaIcerikAlani.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; margin-top: 30px;">
                    <div style="width: 100%; max-width: 550px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 40px 20px; text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,0.05); background: white;">
                        <h3 style="color:#64748b; margin-bottom:20px;">Doğru çeviriyi yazın:</h3>
                        <h2 style="font-size: 42px; color: #0f172a; margin-bottom:30px;" dir="rtl">${mevcutKelime.arapca}</h2>
                        <input type="text" id="ogrenme-input" placeholder="Türkçe çeviriyi yazın" style="width:80%; padding:15px; border:2px solid #064e3b; border-radius:8px; text-align:center; font-size:18px; outline:none; margin-bottom:20px;">
                        <div id="ogrenme-mesaj" style="margin-bottom:20px; font-weight:600;"></div>
                        <button id="btn-ogrenme-kontrol" style="padding:12px 40px; border:none; background:#064e3b; color:white; border-radius:8px; cursor:pointer; font-weight: bold;">Kontrol Et</button>
                        <button id="btn-ogrenme-sonraki" style="padding:12px 40px; border:none; background:#10b981; color:white; border-radius:8px; cursor:pointer; display:none; font-weight: bold;">Sonraki Soru</button>
                    </div>
                    <h3 style="margin-top:20px; color:#064e3b;">Skor: ${ogrenmeSkoru} | Soru: ${ogrenmeIndeksi+1}/${kelimeler.length}</h3>
                </div>
            `;
            const input = document.getElementById('ogrenme-input');
            const btnK = document.getElementById('btn-ogrenme-kontrol');
            const btnS = document.getElementById('btn-ogrenme-sonraki');
            const msg = document.getElementById('ogrenme-mesaj');
            input.focus();
            input.onkeypress = (e) => { if(e.key==='Enter') btnK.style.display==='none' ? btnS.click() : btnK.click(); };
            btnK.onclick = () => {
                if(input.value==="") return;
                btnK.style.display='none'; btnS.style.display='inline-block'; input.disabled=true;
                if(metniTemizle(input.value) === metniTemizle(mevcutKelime.turkce)) {
                    msg.innerHTML="✅ Doğru!"; msg.style.color="#10b981"; ogrenmeSkoru+=10;
                } else {
                    msg.innerHTML=`❌ Yanlış! Doğru: ${mevcutKelime.turkce}`; msg.style.color="#ef4444";
                }
            };
            btnS.onclick = () => { ogrenmeIndeksi++; ogrenmeModunuCiz(); };
        }

        // --- 3. ÇOKTAN SEÇMELİ MODU ---
        let coktanIndeksi = 0;
        let coktanSkor = 0;
        function coktanSecmeliModunuCiz() {
            if (coktanIndeksi >= kelimeler.length) {
                alistirmaIcerikAlani.innerHTML = `<div style="text-align:center; padding:50px;"><h2>Tebrikler! 🎉 Skor: ${coktanSkor}</h2><button id="btn-coktan-tekrar" style="margin-top:20px; padding:10px 20px; border:none; background:#064e3b; color:white; border-radius:8px; cursor:pointer;">Tekrar Çöz</button></div>`;
                document.getElementById('btn-coktan-tekrar').onclick = () => { coktanIndeksi=0; coktanSkor=0; coktanSecmeliModunuCiz(); };
                return;
            }
            const mevcut = kelimeler[coktanIndeksi];
            let siklar = [mevcut.turkce];
            let digerleri = kelimeler.filter(k => k.turkce !== mevcut.turkce).sort(() => 0.5 - Math.random());
            for(let i=0; i<3 && i<digerleri.length; i++) siklar.push(digerleri[i].turkce);
            siklar.sort(() => 0.5 - Math.random());

            let sikHtml = '';
            siklar.forEach(s => sikHtml += `<button class="cs-btn" data-s="${s}" style="width:46%; padding:15px; margin:2%; border:2px solid #e2e8f0; background:white; color:#334155; border-radius:8px; cursor:pointer; font-weight:600; transition: 0.2s;">${s}</button>`);

            alistirmaIcerikAlani.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; margin-top: 30px;">
                    <div style="width: 100%; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 40px 20px; text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,0.05); background: white;">
                        <h2 style="font-size: 42px; color: #0f172a; margin-bottom:30px;" dir="rtl">${mevcut.arapca}</h2>
                        <div style="display:flex; flex-wrap:wrap; justify-content:center;">${sikHtml}</div>
                        <button id="btn-coktan-sonraki" style="padding:12px 40px; border:none; background:#fcd34d; color:#0f172a; font-weight: bold; border-radius:8px; cursor:pointer; display:none; margin-top:20px;">Sonraki Soru</button>
                    </div>
                    <h3 style="margin-top:20px; color:#064e3b;">Skor: ${coktanSkor} | Soru: ${coktanIndeksi+1}/${kelimeler.length}</h3>
                </div>
            `;
            let cevaplandi = false;
            document.querySelectorAll('.cs-btn').forEach(b => {
                b.onclick = function() {
                    if(cevaplandi) return; cevaplandi=true;
                    if(this.getAttribute('data-s') === mevcut.turkce) { this.style.background="#10b981"; this.style.color="white"; this.style.borderColor="#10b981"; coktanSkor+=10; }
                    else { 
                        this.style.background="#ef4444"; this.style.color="white"; this.style.borderColor="#ef4444";
                        document.querySelectorAll('.cs-btn').forEach(b2 => { if(b2.getAttribute('data-s')===mevcut.turkce) { b2.style.background="#10b981"; b2.style.color="white"; b2.style.borderColor="#10b981"; }});
                    }
                    document.getElementById('btn-coktan-sonraki').style.display='inline-block';
                };
            });
            document.getElementById('btn-coktan-sonraki').onclick = () => { coktanIndeksi++; coktanSecmeliModunuCiz(); };
        }

        // --- 4. DOĞRU/YANLIŞ MODU ---
        let dyIndeksi = 0;
        let dySkor = 0;
        function dogruYanlisModunuCiz() {
            if (dyIndeksi >= kelimeler.length) {
                alistirmaIcerikAlani.innerHTML = `<div style="text-align:center; padding:50px;"><h2>Tebrikler! 🎉 Skor: ${dySkor}</h2><button id="btn-dy-tekrar" style="margin-top:20px; padding:10px 20px; border:none; background:#064e3b; color:white; border-radius:8px; cursor:pointer;">Tekrar Çöz</button></div>`;
                document.getElementById('btn-dy-tekrar').onclick = () => { dyIndeksi=0; dySkor=0; dogruYanlisModunuCiz(); };
                return;
            }
            const mevcut = kelimeler[dyIndeksi];
            const dogruMu = Math.random() > 0.5;
            let gosterilenTurkce = dogruMu ? mevcut.turkce : kelimeler[Math.floor(Math.random()*kelimeler.length)].turkce;
            const gercektenDogru = (gosterilenTurkce === mevcut.turkce);

            alistirmaIcerikAlani.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; margin-top: 30px;">
                    <div style="width: 100%; max-width: 550px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 40px 20px; text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,0.05); background: white;">
                        <h3 style="color:#64748b; margin-bottom:20px;">Bu çeviri doğru mu?</h3>
                        <h2 style="font-size: 42px; color: #0f172a; margin-bottom:10px;" dir="rtl">${mevcut.arapca}</h2>
                        <h1 style="color:#064e3b; margin-bottom:30px;">${gosterilenTurkce}</h1>
                        <div style="display:flex; gap:20px; justify-content:center;">
                            <button id="dy-dogru" style="padding:15px 40px; border:2px solid #10b981; background:white; color:#10b981; border-radius:8px; cursor:pointer; font-weight:bold; font-size:18px;">Doğru</button>
                            <button id="dy-yanlis" style="padding:15px 40px; border:2px solid #ef4444; background:white; color:#ef4444; border-radius:8px; cursor:pointer; font-weight:bold; font-size:18px;">Yanlış</button>
                        </div>
                        <div id="dy-mesaj" style="margin-top:20px; font-weight:600; min-height:24px;"></div>
                        <button id="btn-dy-sonraki" style="padding:12px 40px; border:none; background:#fcd34d; color:#0f172a; font-weight:bold; border-radius:8px; cursor:pointer; display:none; margin-top:20px;">Sonraki Soru</button>
                    </div>
                    <h3 style="margin-top:20px; color:#064e3b;">Skor: ${dySkor} | Soru: ${dyIndeksi+1}/${kelimeler.length}</h3>
                </div>
            `;
            const bitir = (secim) => {
                const msg = document.getElementById('dy-mesaj');
                document.getElementById('dy-dogru').disabled = true;
                document.getElementById('dy-yanlis').disabled = true;
                if(secim === gercektenDogru) {
                    msg.innerHTML="✅ Tebrikler, Doğru!"; msg.style.color="#10b981"; dySkor+=10;
                } else {
                    msg.innerHTML=`❌ Yanlış! Bu çeviri aslında ${gercektenDogru ? 'doğruydu' : 'yanlıştı'}.`; msg.style.color="#ef4444";
                }
                document.getElementById('btn-dy-sonraki').style.display='inline-block';
            };
            document.getElementById('dy-dogru').onclick = () => bitir(true);
            document.getElementById('dy-yanlis').onclick = () => bitir(false);
            document.getElementById('btn-dy-sonraki').onclick = () => { dyIndeksi++; dogruYanlisModunuCiz(); };
        }

        // --- 5. EŞLEŞTİRME MODU ---
        let eslestirmeSkoru = 0;
        let eslestirmeSayfasi = 0;
        const ciftBasinaKelime = 6; 
        
        function eslestirmeModunuCiz() {
            const baslangic = eslestirmeSayfasi * ciftBasinaKelime;
            const aktifKelimeler = kelimeler.slice(baslangic, baslangic + ciftBasinaKelime);

            if (aktifKelimeler.length === 0) {
                alistirmaIcerikAlani.innerHTML = `
                    <div style="text-align: center; padding: 50px 20px; background: white; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
                        <h2 style="color: #064e3b; font-size: 32px; margin-bottom: 15px;">Tebrikler! 🎉</h2>
                        <p style="font-size: 20px; color: #64748b;">Tüm eşleştirmeleri tamamladınız.</p>
                        <h3 style="font-size: 28px; color: #10b981; margin: 20px 0;">Toplam Skorunuz: ${eslestirmeSkoru}</h3>
                        <button id="btn-eslestirme-tekrar" style="padding: 12px 30px; font-size: 18px; border: none; background: #064e3b; color: white; border-radius: 8px; cursor: pointer; font-weight: bold;">Tekrar Oyna</button>
                    </div>
                `;
                document.getElementById('btn-eslestirme-tekrar').onclick = () => {
                    eslestirmeSayfasi = 0; eslestirmeSkoru = 0; eslestirmeModunuCiz();
                };
                return;
            }

            let kartlar = [];
            aktifKelimeler.forEach((kelime, index) => {
                kartlar.push({ metin: kelime.arapca, tur: 'ar', id: index });
                kartlar.push({ metin: kelime.turkce, tur: 'tr', id: index });
            });
            kartlar.sort(() => Math.random() - 0.5);

            let kartHtml = '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 15px; width: 100%; max-width: 800px; margin: 0 auto;">';
            kartlar.forEach((kart, i) => {
                const isAr = kart.tur === 'ar';
                kartHtml += `
                    <div class="eslestirme-karti" data-id="${kart.id}" data-index="${i}" 
                         style="background: white; border: 2px solid #e2e8f0; border-radius: 10px; padding: 20px 10px; text-align: center; cursor: pointer; font-size: ${isAr ? '22px' : '16px'}; font-weight: 600; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 80px; transition: all 0.2s ease; box-shadow: 0 2px 5px rgba(0,0,0,0.05);"
                         ${isAr ? 'dir="rtl"' : ''}>
                        ${kart.metin}
                    </div>
                `;
            });
            kartHtml += '</div>';

            alistirmaIcerikAlani.innerHTML = `
                <div style="margin-top: 20px;">
                    <h3 style="text-align:center; color:#64748b; margin-bottom: 20px;">Birbiriyle eşleşen kelimeleri bulun:</h3>
                    ${kartHtml}
                    <h3 style="text-align:center; margin-top:30px; color:#064e3b;">Skor: ${eslestirmeSkoru}</h3>
                </div>
            `;

            let ilkSecim = null;
            let eslesenSayisi = 0;
            let kilitle = false; 

            document.querySelectorAll('.eslestirme-karti').forEach(kartDiv => {
                kartDiv.addEventListener('click', function() {
                    if (kilitle) return;
                    if (this.classList.contains('eslesti')) return; 
                    if (this === ilkSecim) return; 

                    this.style.borderColor = '#064e3b';
                    this.style.backgroundColor = '#f0fdf4';

                    if (!ilkSecim) {
                        ilkSecim = this;
                    } else {
                        kilitle = true;
                        const ikinciSecim = this;

                        if (ilkSecim.getAttribute('data-id') === ikinciSecim.getAttribute('data-id')) {
                            // DOĞRU EŞLEŞME
                            ilkSecim.style.backgroundColor = '#d1fae5';
                            ilkSecim.style.borderColor = '#10b981';
                            ilkSecim.style.color = '#065f46';
                            ilkSecim.classList.add('eslesti');

                            ikinciSecim.style.backgroundColor = '#d1fae5';
                            ikinciSecim.style.borderColor = '#10b981';
                            ikinciSecim.style.color = '#065f46';
                            ikinciSecim.classList.add('eslesti');

                            eslestirmeSkoru += 10;
                            eslesenSayisi++;
                            ilkSecim = null;
                            kilitle = false;

                            if (eslesenSayisi === aktifKelimeler.length) {
                                setTimeout(() => {
                                    eslestirmeSayfasi++;
                                    eslestirmeModunuCiz();
                                }, 800);
                            }
                        } else {
                            // YANLIŞ EŞLEŞME
                            ilkSecim.style.backgroundColor = '#fee2e2';
                            ilkSecim.style.borderColor = '#ef4444';
                            ikinciSecim.style.backgroundColor = '#fee2e2';
                            ikinciSecim.style.borderColor = '#ef4444';
                            
                            ilkSecim.style.transform = 'translate(-5px, 0)';
                            ikinciSecim.style.transform = 'translate(5px, 0)';

                            setTimeout(() => {
                                ilkSecim.style.backgroundColor = 'white';
                                ilkSecim.style.borderColor = '#e2e8f0';
                                ilkSecim.style.transform = 'none';
                                
                                ikinciSecim.style.backgroundColor = 'white';
                                ikinciSecim.style.borderColor = '#e2e8f0';
                                ikinciSecim.style.transform = 'none';

                                ilkSecim = null;
                                kilitle = false;
                            }, 800);
                        }
                        alistirmaIcerikAlani.querySelector('h3:last-child').innerHTML = `Skor: ${eslestirmeSkoru}`;
                    }
                });
            });
        }

        // Sayfa İlk Açıldığında Kartlar modunu tetikle
        kartlarModunuCiz();

        // --- SEKME YÖNETİMİ ---
        const actionTabs = document.querySelectorAll('.action-tab');
        actionTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                actionTabs.forEach(t => {
                    t.style.background = 'white'; t.style.color = '#334155'; t.style.border = '1px solid #cbd5e1'; t.classList.remove('active');
                });
                this.classList.add('active'); this.style.background = '#064e3b'; this.style.color = 'white'; this.style.border = 'none';

                const mod = this.getAttribute('data-mod');
                if (mod === 'kartlar') { aktifKartIndeksi=0; kartlarModunuCiz(); }
                else if (mod === 'ogrenme') { ogrenmeIndeksi=0; ogrenmeSkoru=0; ogrenmeModunuCiz(); }
                else if (mod === 'coktan_secmeli') { coktanIndeksi=0; coktanSkor=0; coktanSecmeliModunuCiz(); }
                else if (mod === 'dogru_yanlis') { dyIndeksi=0; dySkor=0; dogruYanlisModunuCiz(); }
                else if (mod === 'eslestirme') { eslestirmeSayfasi=0; eslestirmeSkoru=0; eslestirmeModunuCiz(); }
            });
        });
    }

    // Buton Tıklama Mantığı - GÜNCELLENDİ (Doğrudan Konuyu Alır)
    tumEgzersizButonlari.forEach(buton => {
        buton.addEventListener('click', function() {
            document.querySelectorAll('.ex-btn').forEach(btn => btn.classList.remove('active-ex'));
            this.classList.add('active-ex');
            
            const secilenKonu = this.getAttribute('data-konu'); 

            // dersIcerikleri objesinden veriyi doğrudan çek
            if (typeof dersIcerikleri !== 'undefined' && dersIcerikleri[secilenKonu]) {
                const kelimeler = dersIcerikleri[secilenKonu];
                ekranaYazdir(kelimeler, `${secilenKonu} Ünitesi Kelimeleri`);
            } else {
                ekranaYazdir(null, "");
            }
        });
    });
});