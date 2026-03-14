# Techstarts – Anne & Çocuk Gelişim Uygulaması

Çalışan annelerin 4–8 yaş arası çocuklarının gelişimini anlamalarına yardımcı olan, yapay zeka destekli mobil uygulama.

## Proje yapısı

```
techstarts/
├── frontend/     # React Native (Expo) mobil uygulama
├── backend/      # Node.js + Express API
└── README.md
```

---

## Nasıl çalıştırılır? (Sırayla)

### Sadece uygulama (frontend)

| Adım | Klasör | Komut |
|------|--------|--------|
| 1 | `techstarts` (proje kökü) | Terminal aç, proje klasörüne gir |
| 2 | `techstarts/frontend` | `cd frontend` |
| 3 | `techstarts/frontend` | `npm install` *(ilk seferde)* |
| 4 | `techstarts/frontend` | `npm run expo` veya `npm start` |
| 5 | *(Terminalde Expo menüsü açık)* | **`a`** → Android · **`w`** → Web · **`i`** → iOS (Mac) |

**Kısa yol (proje kökünden):**

```bash
cd techstarts
cd frontend
npm install
npm run expo
```

Expo açıldıktan sonra klavyeden **`a`** (Android) veya **`w`** (Web) tuşuna bas.

---

### Expo çalışırken kısayollar

Expo başladığında terminalde aşağıdaki tuşları kullanabilirsin:

| Tuş | Açıklama |
|-----|----------|
| **`a`** | Android emülatörde / cihazda aç |
| **`w`** | Web tarayıcıda aç |
| **`i`** | iOS simülatörde aç *(sadece Mac)* |
| **`r`** | Yeniden yükle (reload) |
| **`m`** | Menüyü aç/kapat |
| **`j`** | Chrome ile debugger aç |
| **`?`** | Tüm kısayolları göster |

---

### Backend’i de çalıştırmak istersen

| Adım | Klasör | Komut |
|------|--------|--------|
| 1 | `techstarts` | Terminal aç |
| 2 | `techstarts/backend` | `cd backend` |
| 3 | `techstarts/backend` | `npm install` *(ilk seferde)* |
| 4 | `techstarts/backend` | `cp .env.example .env` *(ilk seferde)* |
| 5 | `techstarts/backend` | `npm run dev` |

Backend isteğe bağlıdır; uygulama demo modda backend olmadan çalışır.

---

## Emülatörde açılmıyorsa (Android)

**“Port 5554 bağlantı reddedildi”** hatası: `expo start --android` bazen kapalı/hayalet emülatöre (5554) bağlanmaya çalışır. Bunu kullanma; aşağıdaki yöntem 5554 hatasını engeller.

**Doğru sıra (5554 hatası olmaz):**

1. **Emülatörü önce sen başlat:** Android Studio → Device Manager → cihaz seç → **Play (▶)**. Tam açılsın.
2. **Projeyi `--android` olmadan başlat:** `frontend` klasöründe `npm run expo` veya proje kökünden `npm run android` *(artık sadece Expo’yu açar, 5554’e bağlanmaz)*.
3. **Terminalde `a` tuşuna bas** → Uygulama çalışan emülatörde açılır.

**Hâlâ hata alıyorsan ADB’yi temizle:**

```bash
%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe kill-server
%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe start-server
```

Ardından emülatörü tekrar başlat, `frontend` → `npm run expo` → **`a`**.

---

## Özet komutlar

| Ne yapmak istiyorsun? | Hangi klasör? | Komut |
|----------------------|---------------|--------|
| Uygulamayı başlat | `frontend` | `npm run expo` veya `npm start` |
| Android’de aç | Expo çalışırken | **`a`** |
| Web’de aç | Expo çalışırken | **`w`** |
| Backend’i başlat | `backend` | `npm run dev` |

**Demo giriş:** `demo@momino.com` / `demo123`

## Contributors

[Meryem Süeda Murat](https://github.com/meryemmsued)  
[Yusuf Emir Altınkaynak](https://github.com/yusufemiraltinkaynak)  
[Ata Baş](https://github.com/AtaBass)
