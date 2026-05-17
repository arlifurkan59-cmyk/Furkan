const app = document.getElementById("app");
const music = document.getElementById("bgMusic");

const config = {
  title: "Bizim Save Dosyamız",
  playerName: "Furkan",
  partnerName: "Sahra",
  dateText: "10 Mayıs",
  password: "mayıs",
  finalMessage: "Bir yıl değil, bir ömür boyu seninle..."
};

const scenes = [{"title": "Save Dosyası Açılıyor...", "story": "Bu hikaye 10 Mayıs tarihinde başladı.\nKarakterler: Furkan ve Sahra.\nLakaplar: Furkan = şapşik, Sahra = kara kız.\n\nSistem mesajı: Yeni bir save dosyası oluşturuldu.\nGörev: Bu hikayeyi bol gülümsemeli şekilde koru.", "choices": [{"text": "Hikayeye başla", "result": "Save dosyası başarıyla yüklendi. Kalp motoru çalışıyor.", "scores": {"sevgi": 10, "gulumseme": 5, "ani": 5, "trip": 0}}, {"text": "Şimdiden heyecanlan", "result": "Furkan.exe kısa süreliğine heyecandan dondu ama sistem toparladı.", "scores": {"sevgi": 8, "gulumseme": 10, "ani": 4, "trip": 0}}, {"text": "Save dosyasını yedekle", "result": "Çok mantıklı hareket. Bu hikaye kaybolmamalı.", "scores": {"sevgi": 12, "gulumseme": 3, "ani": 8, "trip": 0}}]}, {"title": "Muaythai Türkiye Şampiyonası", "story": "Bolu'ya Muaythai Türkiye Şampiyonası için gidilmişti.\nHerkesin aklında maçlar, heyecan ve şampiyona vardı.\n\nAma sistem arka planda başka bir eşleşme hazırlıyordu:\nFurkan + Sahra.", "choices": [{"text": "Şampiyonaya odaklan", "result": "Sistem: Spor modu açık. Ama kalp bildirimi arka planda çalışmaya başladı.", "scores": {"sevgi": 10, "gulumseme": 6, "ani": 14, "trip": 0}}, {"text": "Etrafı fark etmeye başla", "result": "Sahra fark edildi. Sistem: Yeni özel karakter algılandı.", "scores": {"sevgi": 15, "gulumseme": 7, "ani": 12, "trip": 0}}, {"text": "Sakin görünmeye çalış", "result": "Furkan sakin görünmeye çalıştı. Sistem: İçeride hafif heyecan tespit edildi.", "scores": {"sevgi": 12, "gulumseme": 12, "ani": 10, "trip": 0}}]}, {"title": "İlk Tanışma: Bolu", "story": "Bolu'da sıradan gibi görünen bir gün...\nAma bazı günler insanın hayatında ayrı bir klasöre kaydedilir.\n\nSahra karşındaydı.\nSistem sana ilk görevi verdi: Bu anı güzel hatırla.", "choices": [{"text": "Havalı görünmeye çalış", "result": "Furkan havalı durmaya çalıştı. Sistem: Karizma yükleniyor... %37. Sahra yine de gülümsedi.", "scores": {"sevgi": 8, "gulumseme": 14, "ani": 6, "trip": 1}}, {"text": "Ne diyeceğini unut", "result": "Bazen sessizlik bile tatlıdır. Sistem bunu 'utangaçlık bonusu' olarak saydı.", "scores": {"sevgi": 10, "gulumseme": 8, "ani": 7, "trip": 0}}, {"text": "Direkt samimi ol", "result": "Samimiyet kartı oynandı. Etki çok güçlüydü.", "scores": {"sevgi": 15, "gulumseme": 7, "ani": 10, "trip": 0}}]}, {"title": "Hikayeme Etiketler misin?", "story": "Bir anda görev bildirimi geldi:\nSahra, hikayene etiketlemeni istedi.\n\nSistem: Bu küçük istek, büyük bir anıya dönüşebilir.", "choices": [{"text": "Hemen etiketle", "result": "Etiketleme başarıyla tamamlandı. Sistem: Hikaye bağlantısı kuruldu.", "scores": {"sevgi": 14, "gulumseme": 8, "ani": 12, "trip": 0}}, {"text": "Önce biraz heyecanlan", "result": "Furkan kısa süreliğine dondu. Sistem: Heyecan seviyesi tatlı bulundu.", "scores": {"sevgi": 11, "gulumseme": 14, "ani": 8, "trip": 0}}, {"text": "Bolu hikayemiz diye kaydet", "result": "Sistem: 'Bolu hikayemiz' özel arşive eklendi.", "scores": {"sevgi": 16, "gulumseme": 7, "ani": 18, "trip": 0}}]}, {"title": "Bolu Hikayemiz", "story": "Sistemde özel bir klasör açıldı:\n\nBolu hikayemiz\n\nİçinde şampiyona heyecanı, ilk tanışma, gülümsemeler ve küçük küçük güzel detaylar var.", "choices": [{"text": "Bu klasörü koru", "result": "Bolu hikayemiz klasörü kalp simgesiyle sabitlendi.", "scores": {"sevgi": 15, "gulumseme": 5, "ani": 20, "trip": 0}}, {"text": "Bu anıyı komik tarafından anlat", "result": "Sistem: Hem nostalji hem gülümseme algılandı.", "scores": {"sevgi": 10, "gulumseme": 16, "ani": 16, "trip": 0}}, {"text": "Sessizce gülümse", "result": "Bazen en güzel cevap sessiz bir gülümsemedir.", "scores": {"sevgi": 17, "gulumseme": 7, "ani": 18, "trip": 0}}]}, {"title": "Lakaplar Kaydediliyor", "story": "Sistem ilişki içi lakapları tarıyor...\n\nSahra: kara kız\nFurkan: şapşik\n\nSistem: Bu lakaplar normal kullanıcı adlarından daha güçlü.", "choices": [{"text": "Şapşik modunu kabul et", "result": "şapşik modu aktif edildi. Gülümseme puanı yükseldi.", "scores": {"sevgi": 10, "gulumseme": 18, "ani": 8, "trip": 0}}, {"text": "Kara kız lakabını özel kaydet", "result": "kara kız özel karakter adı olarak kaydedildi.", "scores": {"sevgi": 15, "gulumseme": 10, "ani": 10, "trip": 0}}, {"text": "İki lakabı da kalp klasörüne ekle", "result": "Lakaplar kalp klasörüne eklendi. Sistem: Kişiselleştirme tamamlandı.", "scores": {"sevgi": 18, "gulumseme": 12, "ani": 12, "trip": 0}}]}, {"title": "Burger ve Cola Görevi", "story": "Yemek ekranı açıldı.\nSistemin önerisi net:\n\nBurger + Cola\n\nBu ikili, ilişki envanterinde özel eşya gibi duruyor.", "choices": [{"text": "Burger ve Cola seç", "result": "Efsane kombinasyon seçildi. Sistem: Lezzet ve anı puanı arttı.", "scores": {"sevgi": 10, "gulumseme": 8, "ani": 14, "trip": 0}}, {"text": "Önce cola iç", "result": "Sistem: Cola enerjisi alındı. Sohbet modu güçlendi.", "scores": {"sevgi": 7, "gulumseme": 12, "ani": 8, "trip": 0}}, {"text": "Burgeri paylaşmayı teklif et", "result": "Paylaşma hamlesi çok tatlı bulundu. Sevgi puanı güçlü arttı.", "scores": {"sevgi": 18, "gulumseme": 6, "ani": 10, "trip": 0}}]}, {"title": "Pizzacı Görevi", "story": "Pizzacı'ya girildi.\nMasa seçildi. Menü açıldı.\n\nŞimdi ilişkinin zorlu mini boss'u geldi:\nNe yiyeceğiz?", "choices": [{"text": "“Sen ne istersen” de", "result": "Sonsuz karar döngüsü başladı. İkiniz de 10 dakika menüye baktınız. Ama bu bile güzel bir anıya dönüştü.", "scores": {"sevgi": 10, "gulumseme": 15, "ani": 12, "trip": 3}}, {"text": "Pizza öner", "result": "Pizzacıda pizza önermek mantıklıydı. Sistem: Stratejik karar.", "scores": {"sevgi": 8, "gulumseme": 8, "ani": 8, "trip": 1}}, {"text": "Menüye ciddi ciddi bak", "result": "Furkan menüye final sınavı gibi baktı. Sahra bu ciddiyete güldü.", "scores": {"sevgi": 9, "gulumseme": 16, "ani": 7, "trip": 1}}, {"text": "Tatlı söylemeyi teklif et", "result": "Beklenmedik tatlı hamlesi. Sevgi puanı güçlü arttı.", "scores": {"sevgi": 16, "gulumseme": 6, "ani": 9, "trip": 0}}]}, {"title": "İlk Buluşma: Voleybol", "story": "İlk buluşma sahnesi açıldı.\nMekan: Voleybol alanı.\n\nSistem: Top oyunda. Kalp puanı da oyunda.", "choices": [{"text": "Voleybolda iyi oynamaya çalış", "result": "Furkan iyi oynamaya çalıştı. Sistem: Performans önemli değil, anı önemli.", "scores": {"sevgi": 12, "gulumseme": 9, "ani": 16, "trip": 0}}, {"text": "Bilerek komik hareket yap", "result": "Komik hareket tuttu. Sistem: Gülümseme bonusu kazanıldı.", "scores": {"sevgi": 9, "gulumseme": 20, "ani": 12, "trip": 0}}, {"text": "Sahra’ya pas at", "result": "Pas başarıyla gönderildi. Sistem: Takım uyumu yükseldi.", "scores": {"sevgi": 16, "gulumseme": 8, "ani": 15, "trip": 0}}]}, {"title": "Sahra'nın Sevdiği Şeyler", "story": "Sistem Sahra için özel verileri taradı:\n\nRenk: Pembe\nÇiçek: Gül\nTatlı: Sufle\n\nGörev: En doğru sürprizi seç.", "choices": [{"text": "Pembe temalı sürpriz hazırla", "result": "Pembe tema aktif edildi. Sistem: Tatlılık seviyesi yükseldi.", "scores": {"sevgi": 14, "gulumseme": 8, "ani": 10, "trip": 0}}, {"text": "Gül almayı seç", "result": "Gül seçildi. Sistem: Klasik ama çok güçlü hamle.", "scores": {"sevgi": 18, "gulumseme": 5, "ani": 12, "trip": 0}}, {"text": "Sufle planı yap", "result": "Sufle planı kaydedildi. Sistem: Tatlı final ihtimali yükseldi.", "scores": {"sevgi": 16, "gulumseme": 10, "ani": 11, "trip": 0}}, {"text": "Üçünü de yap", "result": "Pembe + gül + sufle kombosu yapıldı. Sistem: Çok güçlü yıl dönümü hamlesi.", "scores": {"sevgi": 25, "gulumseme": 12, "ani": 18, "trip": 0}}]}, {"title": "Furkan'a Görev", "story": "Ekranda özel bir bildirim belirdi:\n\nFurkan'a\n\nBu sadece bir oyun değil. Bu, Sahra için hazırlanmış küçük bir hatıra.", "choices": [{"text": "İçinden geleni yaz", "result": "Sistem: En güçlü metinler kalpten gelenlerdir.", "scores": {"sevgi": 20, "gulumseme": 5, "ani": 14, "trip": 0}}, {"text": "Biraz komik, biraz duygusal yap", "result": "Denge başarılı. Sistem: Hem gülümseme hem duygu algılandı.", "scores": {"sevgi": 16, "gulumseme": 16, "ani": 12, "trip": 0}}, {"text": "Şapşik modunda konuş", "result": "Şapşik modu açıldı. Sistem: Bu mod fazla tatlı olabilir.", "scores": {"sevgi": 14, "gulumseme": 20, "ani": 10, "trip": 0}}]}, {"title": "Geç Cevap Krizi", "story": "Telefon ekranında bir mesaj belirdi:\n“Neredesin?”\n\nSistem uyarısı: Cevap süresi kritik seviyede.", "choices": [{"text": "“Yazdım sandım” de", "result": "Bu savunma evrende 184 defa kullanıldı. Sistem inandırıcılık bulamadı ama komik saydı.", "scores": {"sevgi": 3, "gulumseme": 14, "ani": 4, "trip": 10}}, {"text": "“Haklısın, geç kaldım” de", "result": "Dürüstlük kartı oynandı. Sistem: Çok temiz hareket.", "scores": {"sevgi": 16, "gulumseme": 4, "ani": 6, "trip": -4}}, {"text": "“Telefon şarjdaydı” de", "result": "Klasik savunma seçildi. Sistem bunu 'orta riskli cevap' olarak kaydetti.", "scores": {"sevgi": 6, "gulumseme": 8, "ani": 3, "trip": 5}}]}, {"title": "Fotoğraf Çekilme Bölümü", "story": "Birlikte fotoğraf çekileceksiniz.\nKamera açıldı. Işık fena değil.\n\nAma asıl soru şu: İlk fotoğraf yeterli olacak mı?", "choices": [{"text": "Normal poz ver", "result": "Güzel bir fotoğraf çıktı. Sistem: Anı arşivine eklendi.", "scores": {"sevgi": 10, "gulumseme": 6, "ani": 16, "trip": 0}}, {"text": "Komik surat yap", "result": "Fotoğraf biraz garip çıktı ama gülme garantili. Sistem bunu efsane anı olarak kaydetti.", "scores": {"sevgi": 8, "gulumseme": 18, "ani": 12, "trip": 1}}, {"text": "27 kere tekrar çek", "result": "27 fotoğraf çekildi. En sonunda ilk fotoğraf en güzel çıktı.", "scores": {"sevgi": 9, "gulumseme": 13, "ani": 14, "trip": 3}}]}, {"title": "Küçük Tartışma Simülasyonu", "story": "Sistem küçük bir ilişki testi başlattı.\nOrtada minicik bir yanlış anlaşılma var.\n\nNasıl çözersin?", "choices": [{"text": "Sakin sakin konuş", "result": "Olgunluk seviyesi yükseldi. Sistem: Tartışma büyümeden kapandı.", "scores": {"sevgi": 18, "gulumseme": 3, "ani": 6, "trip": -6}}, {"text": "Komik bir şaka yap", "result": "Şaka tuttu. Ortam yumuşadı. Sistem kahkaha algıladı.", "scores": {"sevgi": 10, "gulumseme": 18, "ani": 7, "trip": -2}}, {"text": "Konuyu burger-cola'ya bağla", "result": "Alakasız ama etkili taktik. Sistem: Burger-cola diplomasisi başarılı.", "scores": {"sevgi": 8, "gulumseme": 16, "ani": 8, "trip": 1}}]}, {"title": "1. Yıl Yaklaşıyor", "story": "Takvim 10 Mayıs'a yaklaşırken sistem özel bir uyarı verdi:\n\n“Bu save dosyası sıradan değil.”\n\nFinalden önce son seçim:", "choices": [{"text": "Güzel bir sürpriz hazırla", "result": "Sahra için özel bölüm açılıyor...", "scores": {"sevgi": 20, "gulumseme": 8, "ani": 15, "trip": -2}}, {"text": "Komik ama tatlı bir şey yap", "result": "Romantiklik ve komiklik aynı anda çalıştı. Sistem biraz şaşırdı ama beğendi.", "scores": {"sevgi": 15, "gulumseme": 18, "ani": 12, "trip": 0}}, {"text": "Sadece içinden geleni söyle", "result": "En güçlü seçenek bazen en sade olanıdır.", "scores": {"sevgi": 22, "gulumseme": 5, "ani": 16, "trip": -3}}]}];

const poemLines = [
  "Sahra'ya",
  "",
  "Sesinde saklı sanki huzurlu bir bahar,",
  "Aklıma düşünce yüzümde tebessüm doğar.",
  "Her güzel anımız kalbimde ayrı bir iz,",
  "Rüyam gibi gelen bu yolculukta sen ve biz.",
  "Aynı save dosyasında nice yıllara..."
];

const photos = [
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.51 (2).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.51 (1).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.51.jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.53 (1).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.53 (2).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.53 (3).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.53 (4).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.53.jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.54 (1).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.54 (2).jpeg",
  "assets/photos/WhatsApp Image 2026-05-17 at 21.35.54.jpeg"
];

const state = {
  page: "menu",
  sceneIndex: 0,
  showingResult: false,
  currentResult: "",
  passwordInput: "",
  passwordError: "",
  galleryIndex: 0,
  scores: { sevgi: 0, gulumseme: 0, ani: 0, trip: 0 }
};

const normalize = (text) => text.toLocaleLowerCase("tr").replace(/\s+/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function resetGame() {
  state.page = "menu";
  state.sceneIndex = 0;
  state.showingResult = false;
  state.currentResult = "";
  state.passwordInput = "";
  state.passwordError = "";
  state.galleryIndex = 0;
  state.scores = { sevgi: 0, gulumseme: 0, ani: 0, trip: 0 };
  render();
}

function addScores(delta) {
  Object.entries(delta).forEach(([k, v]) => { state.scores[k] += v; });
  if (state.scores.trip < 0) state.scores.trip = 0;
}

function startMusic() {
  music.volume = 0.35;
  music.play().catch(() => {});
}

function scoreView() {
  const s = state.scores;
  return `
    <div class="badges">
      <div class="badge">Sevgi: ${s.sevgi}</div>
      <div class="badge">Gülümseme: ${s.gulumseme}</div>
      <div class="badge">Anı: ${s.ani}</div>
      <div class="badge">Trip Riski: ${s.trip}</div>
    </div>
  `;
}

function renderMenu() {
  app.innerHTML = `
    <div class="stack center">
      <h1>${config.title}</h1>
      <h2>${config.playerName} & ${config.partnerName}</h2>
      <p class="soft">Başlangıç Tarihi: ${config.dateText}</p>
      <p class="yellow">Bolu Hikayemiz</p>
      <div class="actions">
        <button class="primary" id="startBtn">Başla</button>
        <button id="playMusicBtn">Müziği Başlat</button>
      </div>
      <p class="soft">Mobil uyumlu yıl dönümü oyunu</p>
    </div>
  `;

  document.getElementById("startBtn").onclick = () => {
    startMusic();
    state.page = "scene";
    render();
  };
  document.getElementById("playMusicBtn").onclick = startMusic;
}

function renderScene() {
  const scene = scenes[state.sceneIndex];
  app.innerHTML = `
    <div class="stack">
      <h2 class="center">${scene.title}</h2>
      ${scoreView()}
      <p>${scene.story}</p>
      ${state.showingResult
        ? `<p class="green"><b>Sonuç:</b> ${state.currentResult}</p><button class="primary" id="nextBtn">Devam</button>`
        : `<div class="actions">${scene.choices.map((choice, i) => `<button data-choice="${i}">${i + 1}) ${choice.text}</button>`).join("")}</div>`
      }
      <div class="row">
        <button id="backMenuBtn">Menüye Dön</button>
      </div>
    </div>
  `;

  if (state.showingResult) {
    document.getElementById("nextBtn").onclick = () => {
      state.showingResult = false;
      state.currentResult = "";
      state.sceneIndex += 1;
      if (state.sceneIndex >= scenes.length) state.page = "password";
      render();
    };
  } else {
    app.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.onclick = () => {
        const choice = scene.choices[Number(btn.dataset.choice)];
        addScores(choice.scores);
        state.currentResult = choice.result;
        state.showingResult = true;
        render();
      };
    });
  }

  document.getElementById("backMenuBtn").onclick = () => {
    state.page = "menu";
    render();
  };
}

function renderPassword() {
  app.innerHTML = `
    <div class="stack">
      <h2 class="center">Şifreli Sürpriz Bölümü</h2>
      <p>Sevgili olma ayınız hangi ay?</p>
      <input class="input" id="passwordInput" placeholder="cevabı yaz..." value="${state.passwordInput}" />
      ${state.passwordError ? `<p style="color:var(--red)">${state.passwordError}</p>` : ""}
      <div class="actions">
        <button class="primary" id="confirmBtn">Onayla</button>
      </div>
    </div>
  `;

  const input = document.getElementById("passwordInput");
  input.oninput = (e) => { state.passwordInput = e.target.value; };

  document.getElementById("confirmBtn").onclick = () => {
    const isOk = normalize(state.passwordInput) === normalize(config.password) || normalize(state.passwordInput) === "mayis";
    if (isOk) {
      state.passwordError = "";
      state.page = "poem";
    } else {
      state.passwordError = "Yanlış cevap. İpucu: Baharın en güzel aylarından biri...";
    }
    render();
  };
}

function renderPoem() {
  app.innerHTML = `
    <div class="stack center">
      <h2>Sahra'ya Özel Şiir</h2>
      ${poemLines.map((line) => line ? `<p>${line}</p>` : `<br />`).join("")}
      <button class="primary" id="finalBtn">Finale Geç</button>
    </div>
  `;
  document.getElementById("finalBtn").onclick = () => {
    state.page = "final";
    render();
  };
}

function renderFinal() {
  const s = state.scores;
  const comment = s.trip <= 10
    ? "Sistem yorumu: Bu save dosyası tertemiz korunmuş."
    : s.trip <= 25
      ? "Sistem yorumu: Ufak tripler olmuş ama hikaye çok güzel ilerlemiş."
      : "Sistem yorumu: Trip riski yükselmiş ama sevgi puanı oyunu taşımış.";

  app.innerHTML = `
    <div class="stack center">
      <h2>Final</h2>
      <p>${config.dateText}'ta açılan bu save dosyası 1. yılını tamamladı.</p>
      <p>${config.playerName} + ${config.partnerName}</p>
      <p class="yellow">${config.finalMessage}</p>
      ${scoreView()}
      <p class="green">${comment}</p>
      <div class="actions">
        <button class="primary" id="galleryBtn">Fotoğraf Galerisi</button>
        <button id="restartBtn">Yeniden Oyna</button>
      </div>
    </div>
  `;

  document.getElementById("galleryBtn").onclick = () => {
    state.page = "gallery";
    render();
  };
  document.getElementById("restartBtn").onclick = resetGame;
}

function renderGallery() {
  const src = photos[state.galleryIndex];
  app.innerHTML = `
    <div class="stack center">
      <h2>Anılar Galerisi</h2>
      <img class="photo" src="${src}" alt="Anı fotoğrafı" />
      <p>${state.galleryIndex + 1} / ${photos.length}</p>
      <div class="row" style="justify-content:center;">
        <button id="prevBtn">Önceki</button>
        <button id="nextBtn">Sonraki</button>
      </div>
      <button id="backFinalBtn">Finale Dön</button>
    </div>
  `;

  document.getElementById("prevBtn").onclick = () => {
    state.galleryIndex = (state.galleryIndex - 1 + photos.length) % photos.length;
    render();
  };
  document.getElementById("nextBtn").onclick = () => {
    state.galleryIndex = (state.galleryIndex + 1) % photos.length;
    render();
  };
  document.getElementById("backFinalBtn").onclick = () => {
    state.page = "final";
    render();
  };
}

function render() {
  if (state.page === "menu") return renderMenu();
  if (state.page === "scene") return renderScene();
  if (state.page === "password") return renderPassword();
  if (state.page === "poem") return renderPoem();
  if (state.page === "final") return renderFinal();
  if (state.page === "gallery") return renderGallery();
}

function initHearts() {
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  let hearts = [];

  const resize = () => {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  };

  const spawn = () => {
    if (hearts.length < 55) {
      hearts.push({
        x: Math.random() * innerWidth,
        y: innerHeight + 20,
        size: 6 + Math.random() * 10,
        speed: 0.4 + Math.random() * 1.2,
        drift: (Math.random() - 0.5) * 0.9,
        alpha: 0.35 + Math.random() * 0.5
      });
    }
  };

  const drawHeart = (x, y, s, a) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s / 10, s / 10);
    ctx.fillStyle = `rgba(255,180,210,${a})`;
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(0, -3, -10, -3, -10, 3);
    ctx.bezierCurveTo(-10, 8, -4, 11, 0, 15);
    ctx.bezierCurveTo(4, 11, 10, 8, 10, 3);
    ctx.bezierCurveTo(10, -3, 0, -3, 0, 3);
    ctx.fill();
    ctx.restore();
  };

  const tick = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    spawn();
    hearts = hearts.filter((h) => h.y > -30);
    hearts.forEach((h) => {
      h.y -= h.speed;
      h.x += h.drift;
      drawHeart(h.x, h.y, h.size, h.alpha);
    });
    requestAnimationFrame(tick);
  };

  addEventListener("resize", resize);
  resize();
  tick();
}

initHearts();
render();
