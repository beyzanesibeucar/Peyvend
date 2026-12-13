# Peyvend — Kişiselleştirilmiş Hediye Öneri Uygulaması

React ve Vite tabanlı geliştirilmiş, alıcının karakterine, demografik özelliklerine ve göndericinin tarzına göre kişiselleştirilmiş hediye fikirleri sunan akıllı öneri platformu.

🌐 **Canlı Uygulama:** [https://peyvend.netlify.app](https://peyvend.netlify.app)

## 📸 Ekran Görüntüleri
<img width="907" height="890" alt="Ekran görüntüsü 2026-12-13 103127" src="https://github.com/user-attachments/assets/2bfde148-cc25-44af-bcda-3d98b5f3a278" />
<img width="812" height="875" alt="Ekran görüntüsü 2026-12-13 103224" src="https://github.com/user-attachments/assets/a7605358-5f8c-4de4-ae27-37d669da0ea3" />
<img width="862" height="877" alt="Ekran görüntüsü 2026-12-13 103245" src="https://github.com/user-attachments/assets/9d5a3e85-ea61-495e-8b31-1868f4815115" />

## 🚀 Özellikler

* ✅ 3 adımlı "Hediye Pusulası" ile çok boyutlu alıcı ve ilişki profili analizi
* ✅ Kural tabanlı çok kriterli puanlama algoritması ile akıllı hediye eşleştirme
* ✅ "Tümü" sekmesinde kategori başına maksimum 2 öneri ile dengeli 6 fikir sunumu
* ✅ Kategori sekmelerinde (ör. *Deneyim & Hobi*, *Kişisel & Manevi* vb.) doğrudan ilgili havuzdan filtreleme
* ✅ `LocalStorage` ile oluşturulan kişi profillerini ve beğenilen hediye fikirlerini tarayıcıda kalıcı olarak saklama
* ✅ Tek tıkla alternatif öneri kombinasyonları üretme
* ✅ Netlify üzerinde otomatik CI/CD dağıtımı

## 📦 Kurulum

```bash
# Depoyu klonla
git clone https://github.com/beyzanesibeucar/peyvend.git

# Proje dizinine gir
cd peyvend

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

## 🌐 Deploy (Netlify)

1. Projeyi GitHub deposuna push et
2. Netlify'da **"Import from Git"** seçeneğini seç
3. `beyzanesibeucar/peyvend` reposunu bağla
4. Build komutu: `npm run build`
5. Publish dizini: `dist`

## 📁 Proje Yapısı

```text
peyvend/
├── public/
│   ├── favicon.svg             # Site ikonu
│   └── icons.svg               # SVG ikon seti
├── src/
│   ├── assets/                 # Görsel varlıklar (hero.png vb.)
│   ├── components/
│   │   ├── FavoritesDrawer.jsx # Kaydedilen favori hediye ve kişi çekmecesi
│   │   ├── FilterForm.jsx      # 3 adımlı Hediye Pusulası formu
│   │   ├── GiftCard.jsx        # Tekil hediye öneri kartı
│   │   └── GiftList.jsx        # Kategori filtreleri ve öneri listesi
│   ├── data/
│   │   └── giftDatabase.js     # Çok kategorili hediye veri seti
│   ├── hooks/
│   │   └── useGiftMatcher.js   # Çok kriterli eşleştirme ve filtreleme kancası
│   ├── utils/
│   │   └── storage.js          # LocalStorage kişi ve favori yönetimi
│   ├── App.jsx                 # Ana uygulama bileşeni
│   ├── index.css               # Tailwind CSS ve özel stiller
│   └── main.jsx                # Uygulama giriş noktası
├── index.html                  # HTML şablonu
├── package.json                # Proje bağımlılıkları ve scriptler
└── vite.config.js              # Vite yapılandırması
```

## 🔧 Teknolojiler

* **React** — Bileşen tabanlı kullanıcı arayüzü kütüphanesi
* **Vite** — Hızlı geliştirme ortamı ve build aracı
* **Tailwind CSS** — Modern ve duyarlı (responsive) stil yönetimi
* **LocalStorage API** — Kişi profilleri ve favori hediyeler için istemci tarafı veri kalıcılığı
* **VS Code** — Kod geliştirme ve düzenleme ortamı
* **GitHub & Netlify** — Versiyon kontrolü ve otomatik canlı yayınlama (CI/CD)

## ⚙️ Öneri Motoru ve Eşleştirme Mantığı

Uygulama, harici bir API gecikmesi veya kota sınırı olmadan tamamen istemci tarafında çalışan **Kural Tabanlı Öneri Motoru (Rule-Based Recommendation Engine)** kullanır:

* **Girdi Parametreleri:** Yaş aralığı, yakınlık derecesi, karakter özellikleri, hobiler ve sevgi dili etiketleri.
* **Çıktı ve Sıralama:** `useGiftMatcher` kancası aracılığıyla ağırlıklı eşleşme puanına göre sıralanan hediye önerileri; "Tümü" görünümünde kategori çeşitliliğini korurken kategori sekmelerinde doğrudan ilgili havuzdan filtreleme uygular.

## 🤖 Geliştirme Sürecinde Yapay Zeka Kullanımı

Proje fikrinin hayata geçirilmesi ve canlıya alınması sürecinde **Google Gemini** ve **VS Code üzerinde GitHub Copilot** geliştirme araçları olarak kullanılmıştır:

* **Teknik Planlama ve Hata Çözümü (Gemini):** Belirlenen proje fikrinin adım adım geliştirme yol haritasına dönüştürülmesi, test sırasında fark edilen kategori filtreleme ve arayüz hatalarının tespit edilip çözüm yönergelerinin oluşturulması aşamalarında kullanıldı.
* **Kod Üretimi ve Düzenleme (VS Code + GitHub Copilot):** Belirlenen tasarım ve işlev yönergeleri (promptlar) doğrultusunda React bileşenlerinin (`FilterForm`, `GiftList`, `GiftCard`, `FavoritesDrawer`), hediye veri havuzunun (`giftDatabase.js`), eşleştirme kancasının (`useGiftMatcher.js`) ve `LocalStorage` kayıt yapısının (`storage.js`) doğrudan kodlanması ve revize edilmesi süreçlerinde kullanıldı.

## 👨‍💻 Geliştirici

Beyza Nesibe Uçar — Kişiselleştirilmiş Hediye Öneri Platformu Projesi
