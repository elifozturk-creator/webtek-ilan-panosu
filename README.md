# Staj ve İş İlanı Panosu

- **Geliştirici:** Elif Nur Öztürk
- **Canlı Site (GitHub Pages):** https://elifozturk-creator.github.io/webtek-ilan-panosu/

## Adım Adım Yapılanlar

- **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` adında herkese açık bir GitHub deposu oluşturdum, başlangıç `index.html` dosyasını gönderdim ve GitHub Pages üzerinden siteyi yayına aldım.
- **Adım 1 (Anlamsal İskelet):** Sayfa yapısını `header`, `nav`, `main`, `section` ve `footer` HTML5 etiketleriyle kurdum; ilan listesi ve durum mesajı alanlarını ekledim.
- **Adım 2 (Başvuru Formu):** Zorunlu alanlar, `05` ile başlayan 11 haneli telefon kuralı (`pattern`), URL doğrulaması ve onay kutusu içeren başvuru formunu oluşturdum; `form.js` ile sayfa yenilenmeden bildirim gösterilmesini sağladım.
- **Adım 3 (Tema):** `stil.css` dosyasında `:root` altında `--ton` değişkenini tanımlayarak ana rengi HSL formatında türettim ve sayfa bileşenlerine uyguladım.
- **Adım 4 (Duyarlı İlan Izgarası):** İlan listesini CSS Grid (`repeat(auto-fit, minmax(280px, 1fr))`) kullanarak mobil ekranda tek sütun, geniş ekranda çok sütunlu olacak şekilde düzenledim.
- **Adım 5 (Veriden İlan Üretme):** `ilanlar.json` dosyasına iki yeni ilan ekledim ve `app.js` içinde `fetch` ile verileri çekip durum yönetimine göre kart olarak ekrana bastım.
- **Adım 6 (Süzgeç ve Arama):** Alan seçimi (`#alan`) ve metin arama (`#arama`) denetimlerini ekleyerek pozisyon ve firma adına göre büyük/küçük harf duyarsız ortak filtreleme yaptım.
- **Adım 7 (Başvuracaklarım):** Her karta ekle/çıkar düğmesi ve üst kısma sayaç koydum; seçilen ilan kimliklerini `localStorage` üzerinde `basvuracaklarim` anahtarıyla kalıcı hale getirdim.
- **Adım 8 (ES Modülleri):** Veri çekme işlemini `veri.js` dosyasına `export` ile ayırdım ve `app.js` dosyasını `type="module"` ile bağlayarak `import` yapısına geçirdim.

## Yapay Zekâ Kullanımı

Proje geliştirme sürecinde adımların planlanması, kod yapılarının anlaşılması ve karşılaşılan Git/tarayıcı hatalarının giderilmesi konularında yapay zekâ (Gemini) desteğinden yararlandım. Tüm kodları inceleyerek uyguladım, DevTools üzerindeki "Deneyin" kontrollerini kendim gerçekleştirdim ve canlı yayını doğruladım.