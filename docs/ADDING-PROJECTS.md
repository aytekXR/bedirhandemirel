# Proje Ekleme Rehberi / Adding Projects

Bu belge iki dilde yazılmıştır. Önce Türkçe, sonra İngilizce — ikisi de aynı şeyi anlatır.
This document is written twice: Turkish first, then English — both halves say the same thing.

## İçindekiler / Table of contents

- [TÜRKÇE](#türkçe)
  - [1. Nasıl çalışır: bir klasör = bir proje](#1-nasıl-çalışır-bir-klasör--bir-proje)
  - [2. Klasör adı = internet adresi](#2-klasör-adı--internet-adresi)
  - [3. Yeni proje ekleme (adım adım)](#3-yeni-proje-ekleme-adım-adım)
  - [4. project.json alanları](#4-projectjson-alanları)
  - [5. Kopyala-yapıştır örnekler](#5-kopyala-yapıştır-örnekler)
  - [6. Türkçe çeviriler ("tr" bloğu)](#6-türkçe-çeviriler-tr-bloğu)
  - [7. JSON kuralları — en önemli bölüm](#7-json-kuralları--en-önemli-bölüm)
  - [8. Görseller](#8-görseller)
  - [9. Proje silme, düzenleme, sıralama](#9-proje-silme-düzenleme-sıralama)
  - [10. Sonucu görme ve yayına alma](#10-sonucu-görme-ve-yayına-alma)
  - [11. Sorun giderme tablosu](#11-sorun-giderme-tablosu)
- [ENGLISH](#english)
  - [1. How it works: one folder = one project](#1-how-it-works-one-folder--one-project)
  - [2. Folder name = web address](#2-folder-name--web-address)
  - [3. Adding a new project (step by step)](#3-adding-a-new-project-step-by-step)
  - [4. project.json fields](#4-projectjson-fields)
  - [5. Copy-paste examples](#5-copy-paste-examples)
  - [6. Turkish translations (the "tr" block)](#6-turkish-translations-the-tr-block)
  - [7. JSON rules — the most important section](#7-json-rules--the-most-important-section)
  - [8. Images](#8-images)
  - [9. Removing, editing, reordering](#9-removing-editing-reordering)
  - [10. Seeing the result and publishing](#10-seeing-the-result-and-publishing)
  - [11. Troubleshooting table](#11-troubleshooting-table)

---

# TÜRKÇE

## 1. Nasıl çalışır: bir klasör = bir proje

Sitedeki bütün işleriniz `content/projects/` klasörünün içinde durur. Oradaki **her klasör bir projedir**. Kod yok, liste yok, veritabanı yok: klasörü koyarsınız, proje sitede belirir; klasörü silersiniz, proje siteden gider.

Bir proje klasörünün içi şöyledir:

```
content/projects/atlas-coffee/
├── project.json        ← zorunlu. Projenin yazıları (başlık, yıl, müşteri...)
├── cover.jpg           ← zorunlu. Kapak görseli (cover.png veya cover.webp de olur)
└── gallery/            ← isteğe bağlı. Proje sayfasındaki diğer görseller
    ├── 01.jpg
    ├── 02.jpg
    └── 03.jpg
```

- **`project.json`** bir metin dosyasıdır. "JSON" (okunuşu: ceyson), bilgisayarın anlayacağı şekilde yazılmış düz bir bilgi listesidir — sadece kurallarına uymanız gerekir (bkz. [bölüm 7](#7-json-kuralları--en-önemli-bölüm)).
- **`cover`** dosyası kartlarda ve proje sayfasının en üstünde görünür. Adı mutlaka `cover.` ile başlamalıdır: `cover.jpg`, `cover.png` veya `cover.webp`.
- **`gallery/`** klasöründeki görseller proje sayfasında **dosya adına göre sıralanır**. Bu yüzden `01.jpg`, `02.jpg`, `03.jpg` diye adlandırın — sıralamayı böyle kontrol edersiniz. Galeri isteğe bağlıdır; sadece kapağı olan bir proje de gayet çalışır.

**Alt çizgi ile başlayan klasörler yok sayılır.** Adı `_` ile başlayan (veya `.` ile başlayan) hiçbir klasör sitede görünmez. `content/projects/_TEMPLATE/` klasörünün var olup da sitede asla çıkmamasının sebebi budur: o bir şablondur, kopyalamanız içindir.

## 2. Klasör adı = internet adresi

Klasörün adı, projenin web adresine dönüşür:

```
content/projects/atlas-coffee/   →   bedirhandemirel.beyondkaira.com/work/atlas-coffee
                                 →   bedirhandemirel.beyondkaira.com/tr/work/atlas-coffee   (Türkçe sayfa)
```

Bu yüzden klasör adında **kurallar** vardır:

- Sadece **küçük harf**.
- Sadece **İngiliz alfabesi** harfleri (a–z) ve rakamlar.
- Boşluk yerine **tire** (`-`).
- **Türkçe karakter yok**: ı, İ, ş, ğ, ç, ö, ü kullanmayın.
- **Başta alt çizgi yok** (baştaki `_` projeyi görünmez yapar).

| Doğru | Yanlış |
|---|---|
| `atlas-coffee` | `Atlas Coffee` (büyük harf + boşluk) |
| `nova-capital` | `çiçek-projesi` (Türkçe karakter) |
| `yeni-projem` | `_taslak` (baştaki alt çizgi) |
| `kinetic-fitness-2025` | `proje 1` (boşluk) |

Klasör adı yazının kendisi değildir — sadece adrestir. Projenin görünen adı `project.json` içindeki `title` alanıdır ve orada Türkçe karakter, büyük harf, boşluk serbesttir.

## 3. Yeni proje ekleme (adım adım)

1. **`content/projects/_TEMPLATE` klasörünü kopyalayın.** (Sağ tık → Kopyala, sonra aynı yere Yapıştır.)
2. **Kopyanın adını değiştirin.** Yukarıdaki kurallara uyun, örneğin `yeni-projem`.
3. **İçindeki `project.json` dosyasını açın.** Herhangi bir metin düzenleyici olur (VS Code önerilir, Word olmaz). Alanları kendi projenize göre doldurun.
4. **Kapak görselinizi klasöre koyun** ve adını `cover.jpg` yapın (şablondan gelen eski kapak varsa üzerine yazın veya silin).
5. **Diğer görselleri `gallery/` klasörüne koyun:** `01.jpg`, `02.jpg`, `03.jpg`…
6. **Şablondan kalan `README.txt` dosyasını silin** (kalırsa da zarar vermez, sitede görünmez).
7. **Sonucu kontrol edin:** [bölüm 10](#10-sonucu-görme-ve-yayına-alma).

Başka **hiçbir yeri** değiştirmenize gerek yok. Ne kodda, ne menüde, ne bir listede. Site klasörleri kendisi okur.

## 4. project.json alanları

### Zorunlu alanlar (bunlar olmazsa site açılmaz)

| Alan | Tür | Ne işe yarar |
|---|---|---|
| `title` | metin | Projenin adı. Kartlarda ve proje sayfasında görünür. |
| `year` | metin (tırnak içinde!) | Yıl, örn. `"2024"`. Sayı gibi görünse de **tırnak içinde** yazılır. |
| `client` | metin | Müşteri adı. |
| `services` | metin listesi | Etiketler, örn. `["Ambalaj", "Marka Kimliği"]`. |
| `description` | metin | **Tek cümlelik** özet. Proje kartlarında görünen yazı budur. Kısa tutun. |

### İsteğe bağlı alanlar (istemezseniz satırı hiç yazmayın)

| Alan | Tür | Ne işe yarar |
|---|---|---|
| `overview` | paragraf listesi | Proje sayfasındaki uzun anlatım. Her paragraf listede ayrı bir metindir. |
| `results` | `value` + `label` listesi | Sonuç rakamları, örn. `{ "value": "+64%", "label": "altı ayda raf satışı" }`. |
| `tools` | metin listesi | Kullandığınız yazılımlar, örn. `["Illustrator", "Photoshop"]`. |
| `links` | `label` + `href` listesi | Dış bağlantılar, örn. `{ "label": "Canlı site", "href": "https://..." }`. |
| `featured` | `true` / `false` (tırnaksız) | `true` = proje ana sayfada **büyük** gösterilir ve üstteki iş dizininde (hero listesi) yer alır. `false` veya hiç yazmazsanız aşağıdaki küçük "diğer işler" ızgarasında görünür. |
| `order` | sayı (tırnaksız) | Sıralama. **Küçük sayı önce gelir.** `order` yazmayan projeler en sona gider, kendi aralarında klasör adına göre alfabetik sıralanır. |
| `art` | nesne | Sadece sahte (placeholder) görsel üreticisi kullanır. Gerçek projelerde işe yaramaz — bırakabilir de silebilirsiniz. |
| `tr` | nesne | Türkçe çeviriler. Bkz. [bölüm 6](#6-türkçe-çeviriler-tr-bloğu). |

## 5. Kopyala-yapıştır örnekler

### En sade örnek — sadece zorunlu alanlar

Bu dosya tek başına çalışır. Yanına bir `cover.jpg` koymanız yeterlidir.

```json
{
  "title": "Meridyen Yayınları",
  "year": "2025",
  "client": "Meridyen",
  "services": ["Kitap Kapağı", "Tipografi"],
  "description": "Yirmi kitaplık bir seriyi tek bir tipografik sistemde toplayan kapak tasarımı."
}
```

### Eksiksiz örnek — bütün alanlar + Türkçe bloğu

```json
{
  "title": "Atlas Coffee Roasters",
  "year": "2024",
  "client": "Atlas Coffee Roasters",
  "services": ["Packaging", "Brand Identity", "Illustration"],
  "description": "Single-origin packaging that reads like a travel journal.",
  "overview": [
    "İlk paragraf (İngilizce): problem, brief ve yola çıktığınız fikir.",
    "İkinci paragraf (İngilizce): ne tasarladınız, ne teslim ettiniz, ne değişti."
  ],
  "results": [
    { "value": "+64%", "label": "retail shelf sell-through in six months" },
    { "value": "2.4×", "label": "subscription sign-ups after relaunch" }
  ],
  "tools": ["Adobe Illustrator", "Photoshop", "InDesign"],
  "links": [
    { "label": "Live site", "href": "https://example.com" },
    { "label": "Behance case", "href": "https://example.com" }
  ],
  "featured": true,
  "order": 3,
  "tr": {
    "title": "Atlas Coffee Roasters",
    "client": "Atlas Coffee Roasters",
    "services": ["Ambalaj", "Marka Kimliği", "İllüstrasyon"],
    "description": "Seyahat defteri gibi okunan tek kökenli kahve ambalajı.",
    "overview": [
      "İlk paragraf: problem, brief, yola çıktığınız fikir.",
      "İkinci paragraf: neyi tasarladınız ve neyi değiştirdi."
    ],
    "results": [
      { "value": "+64%", "label": "altı ayda raf satış oranı" },
      { "value": "2.4×", "label": "yeniden lansman sonrası abonelik kaydı" }
    ],
    "tools": ["Adobe Illustrator", "Photoshop", "InDesign"]
  }
}
```

## 6. Türkçe çeviriler ("tr" bloğu)

Kural basit:

- **Dosyanın üst seviyesi = İngilizce site.** En dıştaki `title`, `description`, `services`, `overview`, `results`, `tools` alanları İngilizce sitede görünür.
- **`"tr": { ... }` bloğu = Türkçe site.** İçine yazdığınız her alan, Türkçe sitede İngilizcesinin **yerine geçer**.
- **`tr` içinde yazmadığınız alan İngilizceye geri düşer.** Yani kısmi çeviri yapabilirsiniz.
- **`tr` bloğu hiç olmayan proje de sorunsuz çalışır** — sadece Türkçe sitede İngilizce metinlerini gösterir.

Not: `year`, `featured`, `order`, `links` ve `art` çevrilmez — bunlar `tr` bloğunun içine yazılmaz, yazsanız da dikkate alınmaz.

### Önce / Sonra örneği

**Önce** — `tr` bloğu yok. Türkçe sitede de İngilizce metin görünür:

```json
{
  "title": "Terra Organics",
  "year": "2023",
  "client": "Terra",
  "services": ["Packaging", "Brand Identity"],
  "description": "Honest packaging for a farm cooperative."
}
```

**Sonra** — `tr` bloğu eklendi. Türkçe sitede kart yazısı ve etiketler artık Türkçe; `title` çevrilmediği için Türkçe sitede de "Terra Organics" olarak kalır (marka adı olduğu için doğrusu da budur):

```json
{
  "title": "Terra Organics",
  "year": "2023",
  "client": "Terra",
  "services": ["Packaging", "Brand Identity"],
  "description": "Honest packaging for a farm cooperative.",
  "tr": {
    "services": ["Ambalaj", "Marka Kimliği"],
    "description": "Bir tarım kooperatifi için dürüst ambalaj tasarımı."
  }
}
```

## 7. JSON kuralları — en önemli bölüm

`project.json` bilgisayarın okuduğu bir dosyadır ve **çok titizdir**. Tek bir eksik virgül siteyi açılmaz hale getirir. Korkacak bir şey yok: hata mesajı size hangi dosyanın bozuk olduğunu açıkça söyler, siz de düzeltirsiniz. Ama şu beş kurala uyarsanız hiç hata almazsınız.

### Kural 1 — Bütün yazılar **düz çift tırnak** içinde

Word ya da Notlar uygulaması tırnakları güzelleştirir (`“ ”`) ve bu JSON'u bozar. **Bu yüzden `project.json` dosyasını asla Word'de açmayın**, VS Code gibi bir kod/metin editörü kullanın.

```json
✗ YANLIŞ:  "title": “Atlas Coffee”      ← eğri (akıllı) tırnak
✗ YANLIŞ:  'title': 'Atlas Coffee'      ← tek tırnak
✓ DOĞRU:   "title": "Atlas Coffee"      ← düz çift tırnak
```

### Kural 2 — Maddeler arasında virgül, **son maddeden sonra virgül yok**

```json
✗ YANLIŞ:
{
  "title": "Atlas Coffee",
  "year": "2024",          ← burada satır bitiyor ama...
}                          ← ...son maddeden sonra virgül kalmış

✓ DOĞRU:
{
  "title": "Atlas Coffee",
  "year": "2024"           ← sonuncuda virgül YOK
}
```

Aynı kural listelerde de geçerlidir:

```json
✗ YANLIŞ:  "services": ["Ambalaj", "Marka Kimliği",]
✓ DOĞRU:   "services": ["Ambalaj", "Marka Kimliği"]
```

### Kural 3 — `true` / `false` tırnaksız yazılır

```json
✗ YANLIŞ:  "featured": "true"
✓ DOĞRU:   "featured": true
```

### Kural 4 — Sayılar tırnaksız, ama `year` bir istisnadır

`order` bir sayıdır, tırnaksız yazılır. `year` ise **metindir**, tırnakla yazılır (şablon da böyle yapıyor).

```json
✗ YANLIŞ:  "order": "3"       "year": 2024
✓ DOĞRU:   "order": 3         "year": "2024"
```

### Kural 5 — Süslü parantez `{ }` ve köşeli parantez `[ ]` çiftleri kapanmalı

Her açılan parantez kapanmalı. Kopyaladığınız bir satırı silerken parantezini de sildiğinizden emin olun.

### Bir şey ters giderse

1. Dosyanın tamamını kopyalayın, **https://jsonlint.com** adresine yapıştırın, "Validate JSON" düğmesine basın. Site size hatanın **hangi satırda** olduğunu söyler.
2. Site zaten size düz bir dille hatayı söyler. `npm run dev` veya `npm run build` sırasında şu mesajlardan birini görürseniz:

   - `content/projects/<klasör>/project.json is not valid JSON — fix it and rebuild.`
     → JSON kuralları bozulmuş (virgül, tırnak, parantez). jsonlint.com'a yapıştırın.
   - `content/projects/<klasör>/project.json is missing required field "title".`
     → O alan (`title`, `year`, `client` veya `description`) eksik ya da boş bırakılmış.
   - `content/projects/<klasör>/project.json: "services" must be an array of strings.`
     → `services` liste olmalı: `["Ambalaj", "Tipografi"]` — köşeli parantez şart.
   - `content/projects/<klasör>/ needs a cover image (cover.jpg / cover.png / cover.webp).`
     → Klasörde `cover.` ile başlayan bir görsel yok.

   Mesaj **hangi klasörün** suçlu olduğunu her zaman yazar. Oraya gidip düzeltin.

## 8. Görseller

- **Biçimler:** `.jpg`, `.jpeg`, `.png`, `.webp`. Başka bir şey (PDF, TIFF, AI, PSD) çalışmaz.
- **Boyut:** yaklaşık **2000 piksel genişlik** ideal. Site gerekli küçültmeleri kendi yapar.
- **Dosya ağırlığı:** görsel başına **1 MB'ın altı** hedefleyin. Daha ağır dosyalar siteyi yavaşlatır.
- **Kapak:** klasörün içinde, adı `cover.jpg` (veya `.png` / `.webp`). Klasörde **tek bir** cover dosyası olsun.
- **Galeri:** `gallery/` alt klasörü. **Dosya adına göre sıralanır** — `01.jpg`, `02.jpg`, `10.jpg` gibi başına sıfır koyarak adlandırın ki sıra şaşmasın. (`1.jpg`, `2.jpg`, `10.jpg` yazarsanız sıra `1, 10, 2` olur!)
- **Görsel değiştirme:** yeni dosyayı **aynı adla** eskisinin üzerine yazmanız yeterlidir. Site bir sonraki derlemede (build) yeni dosyayı okur. Tarayıcı görselleri **bir güne kadar** hafızasında tutabilir; hemen görmek isterseniz sayfayı `Ctrl + Shift + R` ile yenileyin.
- **Yatay ve dikey görselleri karıştırmak** proje sayfasına hoş bir ritim verir; ölçüleri site kendi hesaplar.

## 9. Proje silme, düzenleme, sıralama

- **Silmek:** projenin klasörünü silin. Site, ana sayfadan ve proje sayfasından o işi tamamen kaldırır. Başka hiçbir yeri değiştirmeyin.
- **Geçici olarak gizlemek:** klasörün adının başına `_` koyun (`atlas-coffee` → `_atlas-coffee`). Alt çizgiyle başlayan klasörler yok sayılır, yani proje siteden kalkar ama dosyalarınız durur. Geri getirmek için `_` işaretini kaldırın.
- **Yazıyı düzenlemek:** `project.json` dosyasını açıp değiştirin, kaydedin.
- **Görseli değiştirmek:** dosyayı aynı adla değiştirin (bkz. bölüm 8).
- **Sıralamak:** `order` sayısını değiştirin. Küçük sayı önce gelir: `order: 1` en başta, `order: 99` sonlarda. `order` yazmayan projeler en sona gider.
- **Ana sayfada büyük göstermek:** `"featured": true`. Küçük ızgaraya almak: `"featured": false` (veya satırı hiç yazmayın).

## 10. Sonucu görme ve yayına alma

### Bilgisayarınızda önizleme

Terminali proje klasöründe açıp:

```bash
npm run dev
```

Sonra tarayıcıda **http://localhost:3000** adresini açın. Dosyaları kaydettikçe sayfa kendiliğinden yenilenir. Projenizin kendi sayfası: `http://localhost:3000/work/klasor-adi` (Türkçesi: `http://localhost:3000/tr/work/klasor-adi`).

Durdurmak için terminalde `Ctrl + C`.

### Yayına alma (canlı site)

Canlı site, önceden **derlenmiş** (build edilmiş) bir kopyayı sunar; bu yüzden yeni içeriğin görünmesi için sunucuda yeniden derleme + yeniden başlatma gerekir. Sunucudaki adımlar (`deploy/INSTALL.md`, bölüm 7 ile birebir aynıdır):

```bash
cd /home/aytek/repo/bedo
git pull
sudo systemctl stop bedirhan-portfolio
npm ci                # sadece package-lock.json değiştiyse gerekir
npm run build
sudo systemctl start bedirhan-portfolio
curl -fsSI https://bedirhandemirel.beyondkaira.com/ | head -1    # HTTP/2 200 bekleniyor
```

Önemli: **çalışan site dururken `npm run build` çalıştırmayın.** Önce servisi durdurun (yukarıdaki sırayla), sonra derleyin, sonra başlatın. Yaklaşık 1 dakika kesinti olur. Ayrıntılar için `deploy/INSTALL.md`.

## 11. Sorun giderme tablosu

| Belirti | Sebebi | Çözümü |
|---|---|---|
| `npm run dev` / `npm run build` hata verip duruyor; ekranda `... is not valid JSON` yazıyor | `project.json` içinde virgül/tırnak/parantez hatası var | Hata mesajındaki klasörü açın, dosyayı https://jsonlint.com adresine yapıştırın, işaretlenen satırı düzeltin. En sık sebep: son maddeden sonra virgül, ya da Word'den gelen eğri tırnak `“ ”` |
| Hata: `missing required field "title"` (veya `year` / `client` / `description`) | Zorunlu alan eksik ya da boş bırakılmış | O alanı dosyaya ekleyin ve içine bir metin yazın |
| Hata: `"services" must be an array of strings` | `services` liste değil | Köşeli parantez kullanın: `"services": ["Ambalaj", "Tipografi"]` |
| Hata: `needs a cover image` | Klasörde `cover.` ile başlayan görsel yok | Kapak görselini klasöre koyup adını `cover.jpg` yapın |
| Proje sitede hiç görünmüyor, hata da yok | (a) Klasör adı `_` veya `.` ile başlıyor, (b) klasörde `project.json` yok, (c) klasör `content/projects/` içinde değil | (a) baştaki `_` işaretini kaldırın, (b) `project.json` ekleyin, (c) klasörü doğru yere taşıyın |
| Proje görünüyor ama görselleri boş / kırık | Dosya adı yanlış (`Cover.JPG` yerine boşluk/Türkçe karakter içeriyor), biçim desteklenmiyor (PDF/TIFF), veya galeri görselleri `gallery/` klasöründe değil | Dosya adlarını sadeleştirin (`01.jpg`), biçimi jpg/png/webp yapın, galeri görsellerini `gallery/` içine taşıyın |
| Görseli değiştirdim ama eski görsel duruyor | Tarayıcı görseli önbelleğe almış (bir güne kadar saklar) | `Ctrl + Shift + R` ile sayfayı zorla yenileyin. Canlı sitede yeniden derleyip (build) servisi yeniden başlatın |
| Proje ana sayfada yanlış yerde / yanlış sırada | `order` sayısı yanlış ya da hiç yok; `featured` yanlış | Küçük sayı önce gelir — `order` değerlerini düzeltin. Büyük gösterim için `"featured": true`, küçük ızgara için `false` |
| Proje büyük gösterilmesini istediğim halde küçük ızgarada | `featured` yok, `false`, veya `"true"` diye **tırnak içinde** yazılmış | `"featured": true` — tırnaksız |
| Türkçe sayfada İngilizce metin görünüyor | O projede `tr` bloğu yok, ya da o alan `tr` içine yazılmamış, ya da boş bırakılmış | `project.json` içine `"tr": { ... }` bloğu ekleyin ve çevirmek istediğiniz alanları içine yazın (boş metin/boş liste yazmayın — boş alanlar İngilizceye geri düşer) |
| Türkçe metinde harfler bozuk görünüyor (Ã¼ gibi) | Dosya UTF-8 dışında bir kodlamayla kaydedilmiş | Dosyayı VS Code'da açıp "UTF-8" olarak yeniden kaydedin |
| Yeni proje bilgisayarımda görünüyor ama canlı sitede yok | Canlı site derlenmiş kopyayı sunuyor | Sunucuda [bölüm 10](#10-sonucu-görme-ve-yayına-alma)'daki yayına alma adımlarını çalıştırın |

---

# ENGLISH

## 1. How it works: one folder = one project

All your work lives inside `content/projects/`. **Every folder in there is one project.** No code, no list, no database: add a folder and the project appears on the site; delete the folder and it disappears.

A project folder looks like this:

```
content/projects/atlas-coffee/
├── project.json        ← required. The project's text (title, year, client…)
├── cover.jpg           ← required. Cover image (cover.png or cover.webp also work)
└── gallery/            ← optional. The other images on the project page
    ├── 01.jpg
    ├── 02.jpg
    └── 03.jpg
```

- **`project.json`** is a text file. "JSON" is just information written in a form the computer understands — you only have to follow its punctuation rules (see [section 7](#7-json-rules--the-most-important-section)).
- **The `cover`** image appears on cards and at the top of the project page. Its name must start with `cover.`: `cover.jpg`, `cover.png` or `cover.webp`.
- **Images in `gallery/`** appear on the project page **sorted by filename**. So name them `01.jpg`, `02.jpg`, `03.jpg` — that is how you control the order. The gallery is optional; a project with only a cover works fine.

**Folders starting with an underscore are ignored.** Any folder whose name starts with `_` (or `.`) never appears on the site. That is exactly why `content/projects/_TEMPLATE/` can exist without ever showing up online: it is a template for you to copy.

## 2. Folder name = web address

The folder name becomes the project's web address:

```
content/projects/atlas-coffee/   →   bedirhandemirel.beyondkaira.com/work/atlas-coffee
                                 →   bedirhandemirel.beyondkaira.com/tr/work/atlas-coffee   (Turkish page)
```

So the folder name has **rules**:

- **Lowercase** only.
- **English letters** (a–z) and numbers only.
- **Dashes** (`-`) instead of spaces.
- **No Turkish characters**: no ı, İ, ş, ğ, ç, ö, ü.
- **No underscore at the start** (a leading `_` hides the project).

| Right | Wrong |
|---|---|
| `atlas-coffee` | `Atlas Coffee` (capitals + space) |
| `nova-capital` | `çiçek-projesi` (Turkish characters) |
| `my-new-project` | `_draft` (leading underscore) |
| `kinetic-fitness-2025` | `project 1` (space) |

The folder name is not the visible text — it is only the address. The project's displayed name is the `title` field inside `project.json`, where capitals, spaces and Turkish characters are all fine.

## 3. Adding a new project (step by step)

1. **Copy the `content/projects/_TEMPLATE` folder.** (Right-click → Copy, then Paste in the same place.)
2. **Rename the copy** following the rules above, e.g. `my-new-project`.
3. **Open `project.json` inside it** with any text editor (VS Code recommended — never Word) and fill in the fields.
4. **Put your cover image in the folder** and name it `cover.jpg` (overwrite or delete the template's old cover).
5. **Put the other images in `gallery/`:** `01.jpg`, `02.jpg`, `03.jpg`…
6. **Delete the leftover `README.txt`** (harmless if you keep it — it never shows on the site).
7. **Check the result:** [section 10](#10-seeing-the-result-and-publishing).

You do **not** need to change anything else. No code, no menu, no list. The site reads the folders itself.

## 4. project.json fields

### Required (the site will not start without these)

| Field | Type | What it does |
|---|---|---|
| `title` | text | The project name, shown on cards and on the project page. |
| `year` | text (in quotes!) | The year, e.g. `"2024"`. It looks like a number but it is written **in quotes**. |
| `client` | text | Client name. |
| `services` | list of text | Tags, e.g. `["Packaging", "Brand Identity"]`. |
| `description` | text | A **one-line** summary. This is the text shown on the project cards. Keep it short. |

### Optional (leave the line out entirely if you don't want it)

| Field | Type | What it does |
|---|---|---|
| `overview` | list of paragraphs | The long case-study text on the project page. One entry per paragraph. |
| `results` | list of `value` + `label` | Outcome numbers, e.g. `{ "value": "+64%", "label": "shelf sell-through in six months" }`. |
| `tools` | list of text | Software you used, e.g. `["Illustrator", "Photoshop"]`. |
| `links` | list of `label` + `href` | External links, e.g. `{ "label": "Live site", "href": "https://..." }`. |
| `featured` | `true` / `false` (no quotes) | `true` = the project gets the **big** treatment on the home page and appears in the work index at the top (the hero list). `false` or absent = it sits in the smaller "more work" grid below. |
| `order` | number (no quotes) | Sort position. **Lower numbers come first.** Projects without `order` go last, sorted alphabetically by folder name among themselves. |
| `art` | object | Used only by the placeholder-art generator. Useless for real projects — keep it or delete it, it does no harm. |
| `tr` | object | Turkish translations. See [section 6](#6-turkish-translations-the-tr-block). |

## 5. Copy-paste examples

### Minimal — required fields only

This file works on its own. Just put a `cover.jpg` next to it.

```json
{
  "title": "Meridian Press",
  "year": "2025",
  "client": "Meridian",
  "services": ["Book Covers", "Typography"],
  "description": "One typographic system holding a twenty-book series together."
}
```

### Complete — every field, plus a Turkish block

```json
{
  "title": "Atlas Coffee Roasters",
  "year": "2024",
  "client": "Atlas Coffee Roasters",
  "services": ["Packaging", "Brand Identity", "Illustration"],
  "description": "Single-origin packaging that reads like a travel journal.",
  "overview": [
    "First paragraph: the problem, the brief, the insight you started from.",
    "Second paragraph: what you designed and delivered, and what it changed."
  ],
  "results": [
    { "value": "+64%", "label": "retail shelf sell-through in six months" },
    { "value": "2.4×", "label": "subscription sign-ups after relaunch" }
  ],
  "tools": ["Adobe Illustrator", "Photoshop", "InDesign"],
  "links": [
    { "label": "Live site", "href": "https://example.com" },
    { "label": "Behance case", "href": "https://example.com" }
  ],
  "featured": true,
  "order": 3,
  "tr": {
    "title": "Atlas Coffee Roasters",
    "client": "Atlas Coffee Roasters",
    "services": ["Ambalaj", "Marka Kimliği", "İllüstrasyon"],
    "description": "Seyahat defteri gibi okunan tek kökenli kahve ambalajı.",
    "overview": [
      "İlk paragraf: problem, brief, yola çıktığınız fikir.",
      "İkinci paragraf: neyi tasarladınız ve neyi değiştirdi."
    ],
    "results": [
      { "value": "+64%", "label": "altı ayda raf satış oranı" },
      { "value": "2.4×", "label": "yeniden lansman sonrası abonelik kaydı" }
    ],
    "tools": ["Adobe Illustrator", "Photoshop", "InDesign"]
  }
}
```

## 6. Turkish translations (the "tr" block)

The rule is simple:

- **The top level of the file = the English site.** The outer `title`, `description`, `services`, `overview`, `results` and `tools` are what the English site shows.
- **The `"tr": { ... }` block = the Turkish site.** Any field you put inside it **replaces** the English one on the Turkish site.
- **Anything you leave out of `tr` falls back to English.** Partial translations are fine.
- **A project with no `tr` block still works** — it simply shows its English text on the Turkish site.

Note: `year`, `featured`, `order`, `links` and `art` are not translatable — don't put them inside `tr`; they would be ignored.

### Before / after example

**Before** — no `tr` block. The Turkish site shows the English text:

```json
{
  "title": "Terra Organics",
  "year": "2023",
  "client": "Terra",
  "services": ["Packaging", "Brand Identity"],
  "description": "Honest packaging for a farm cooperative."
}
```

**After** — a `tr` block is added. On the Turkish site the card text and the tags are now Turkish; `title` was not translated, so it stays "Terra Organics" in both languages (which is correct — it is a brand name):

```json
{
  "title": "Terra Organics",
  "year": "2023",
  "client": "Terra",
  "services": ["Packaging", "Brand Identity"],
  "description": "Honest packaging for a farm cooperative.",
  "tr": {
    "services": ["Ambalaj", "Marka Kimliği"],
    "description": "Bir tarım kooperatifi için dürüst ambalaj tasarımı."
  }
}
```

## 7. JSON rules — the most important section

`project.json` is read by the computer and it is **very fussy**. A single missing comma stops the site from starting. Nothing to be afraid of: the error message tells you exactly which file is broken. But follow these five rules and you will never see one.

### Rule 1 — Every text goes in **straight double quotes**

Word and Notes "beautify" quotes into `“ ”`, and that breaks JSON. **Never open `project.json` in Word** — use a code/text editor like VS Code.

```json
✗ WRONG:  "title": “Atlas Coffee”      ← curly (smart) quotes
✗ WRONG:  'title': 'Atlas Coffee'      ← single quotes
✓ RIGHT:  "title": "Atlas Coffee"      ← straight double quotes
```

### Rule 2 — Commas between items, **never after the last one**

```json
✗ WRONG:
{
  "title": "Atlas Coffee",
  "year": "2024",          ← a comma after the LAST item
}

✓ RIGHT:
{
  "title": "Atlas Coffee",
  "year": "2024"           ← no comma on the last one
}
```

Same rule inside lists:

```json
✗ WRONG:  "services": ["Packaging", "Brand Identity",]
✓ RIGHT:  "services": ["Packaging", "Brand Identity"]
```

### Rule 3 — `true` / `false` without quotes

```json
✗ WRONG:  "featured": "true"
✓ RIGHT:  "featured": true
```

### Rule 4 — Numbers without quotes — but `year` is an exception

`order` is a number, written without quotes. `year` is **text**, written with quotes (the template does it that way too).

```json
✗ WRONG:  "order": "3"       "year": 2024
✓ RIGHT:  "order": 3         "year": "2024"
```

### Rule 5 — Braces `{ }` and brackets `[ ]` must be closed in pairs

Every opening bracket needs its closing partner. When you delete a copied line, delete its brackets too.

### If something goes wrong

1. Copy the whole file, paste it into **https://jsonlint.com**, press "Validate JSON". It tells you **which line** is wrong.
2. The site itself also tells you, in plain English. During `npm run dev` or `npm run build` you may see:

   - `content/projects/<folder>/project.json is not valid JSON — fix it and rebuild.`
     → A punctuation problem (comma, quote, bracket). Paste it into jsonlint.com.
   - `content/projects/<folder>/project.json is missing required field "title".`
     → That field (`title`, `year`, `client` or `description`) is missing or empty.
   - `content/projects/<folder>/project.json: "services" must be an array of strings.`
     → `services` must be a list: `["Packaging", "Typography"]` — square brackets required.
   - `content/projects/<folder>/ needs a cover image (cover.jpg / cover.png / cover.webp).`
     → There is no image starting with `cover.` in the folder.

   The message always names **the exact folder** at fault. Go there and fix it.

## 8. Images

- **Formats:** `.jpg`, `.jpeg`, `.png`, `.webp`. Nothing else works (no PDF, TIFF, AI, PSD).
- **Size:** around **2000px wide** is ideal. The site resizes down as needed.
- **File weight:** aim for **under ~1 MB** per image. Heavier files slow the site down.
- **Cover:** in the project folder, named `cover.jpg` (or `.png` / `.webp`). Keep **only one** cover file per folder.
- **Gallery:** the `gallery/` subfolder. **Sorted by filename** — pad with a zero (`01.jpg`, `02.jpg`, `10.jpg`) so the order is right. (`1.jpg`, `2.jpg`, `10.jpg` would sort as `1, 10, 2`!)
- **Replacing an image:** just overwrite it with a new file **of the same name**. The site re-reads it on the next build. Browsers may cache images for **up to a day**; press `Ctrl + Shift + R` to force a refresh.
- **Mixing landscape and portrait** images gives the project page a nice editorial rhythm; the site works out the dimensions itself.

## 9. Removing, editing, reordering

- **Remove:** delete the project folder. The work disappears from the home page and its project page. Change nothing else.
- **Hide temporarily:** put a `_` at the start of the folder name (`atlas-coffee` → `_atlas-coffee`). Underscore folders are ignored, so the project leaves the site but your files stay. Remove the `_` to bring it back.
- **Edit the text:** open `project.json`, change it, save.
- **Replace an image:** overwrite it with a file of the same name (see section 8).
- **Reorder:** change the `order` number. Lower first: `order: 1` leads, `order: 99` trails. Projects without `order` go last.
- **Make it big on the home page:** `"featured": true`. Put it in the small grid: `"featured": false` (or omit the line).

## 10. Seeing the result and publishing

### Preview on your machine

Open a terminal in the project folder:

```bash
npm run dev
```

Then open **http://localhost:3000** in a browser. The page reloads by itself as you save files. Your project's own page: `http://localhost:3000/work/folder-name` (Turkish: `http://localhost:3000/tr/work/folder-name`).

Press `Ctrl + C` in the terminal to stop.

### Publishing (the live site)

The live site serves a pre-**built** copy, so new content only appears after a rebuild + restart on the server. The steps on the server (identical to `deploy/INSTALL.md`, section 7):

```bash
cd /home/aytek/repo/bedo
git pull
sudo systemctl stop bedirhan-portfolio
npm ci                # only needed when package-lock.json changed
npm run build
sudo systemctl start bedirhan-portfolio
curl -fsSI https://bedirhandemirel.beyondkaira.com/ | head -1    # expect HTTP/2 200
```

Important: **never run `npm run build` while the live site is serving.** Stop the service first (order above), then build, then start. Expect ~1 minute of downtime. Full details in `deploy/INSTALL.md`.

## 11. Troubleshooting table

| Symptom | Cause | Fix |
|---|---|---|
| `npm run dev` / `npm run build` stops with `... is not valid JSON` | A comma / quote / bracket mistake in `project.json` | Open the folder named in the error, paste the file into https://jsonlint.com, fix the flagged line. Most common: a comma after the last item, or curly quotes `“ ”` pasted from Word |
| Error: `missing required field "title"` (or `year` / `client` / `description`) | A required field is missing or empty | Add the field and give it a value |
| Error: `"services" must be an array of strings` | `services` is not a list | Use square brackets: `"services": ["Packaging", "Typography"]` |
| Error: `needs a cover image` | No image starting with `cover.` in the folder | Put the cover image in the folder and name it `cover.jpg` |
| The project never shows up, and there is no error | (a) the folder name starts with `_` or `.`, (b) there is no `project.json` in it, (c) the folder is not inside `content/projects/` | (a) remove the leading `_`, (b) add `project.json`, (c) move the folder to the right place |
| The project shows but its images are blank / broken | Bad filename (spaces, Turkish characters), unsupported format (PDF/TIFF), or the gallery images are not inside `gallery/` | Simplify filenames (`01.jpg`), convert to jpg/png/webp, move gallery images into `gallery/` |
| I replaced an image but the old one still shows | The browser cached it (up to a day) | Force-refresh with `Ctrl + Shift + R`. On the live site, rebuild and restart the service |
| The project appears in the wrong place / wrong order | `order` is wrong or missing; `featured` is wrong | Lower numbers come first — fix the `order` values. Use `"featured": true` for the big treatment, `false` for the small grid |
| I want it big but it stays in the small grid | `featured` is missing, `false`, or written **in quotes** as `"true"` | `"featured": true` — no quotes |
| The Turkish page shows English text | That project has no `tr` block, or the field is not inside `tr`, or it was left empty | Add a `"tr": { ... }` block and put the fields you want translated inside it (don't use empty text / empty lists — empty fields fall back to English) |
| Turkish letters look mangled (e.g. `Ã¼`) | The file was saved in an encoding other than UTF-8 | Reopen it in VS Code and save it as "UTF-8" |
| The new project shows on my machine but not on the live site | The live site serves the built copy | Run the publishing steps from [section 10](#10-seeing-the-result-and-publishing) on the server |
