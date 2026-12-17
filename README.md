# 🏛️ Muzeycha — 3D Virtual Muzey Platformasi

`muzeycha.uz` uslubida va ishchi stoldagi `muzey.mp4` videosida ko'rsatilgan interaktiv **3D virtual romantik muzey** loyihasi.

---

## 🌟 Asosiy Imkoniyatlar va Tarkib

1. **3D Virtual Galereya Zali**:
   - Hashamatli qirollik zali (marmar pol, devorlar, shift, yorug'lik effektlari).
   - **Qizil baxmal gilam (Red Carpet)** zal markazi bo'ylab cho'zilgan.
   - **Shamlar va shamdonlar (Candles)**: Gilamning ikki chetida miltillovchi iliq nurli shamlar.
   - **Atirgul barglari (Falling Rose Petals)**: Havoda aylanib, ohista yog'iluvchi qizil atirgul barglari zarrachalari.
   - **Oq Royal Pianino (White Grand Piano)**: Zalda o'rnatilgan 3D pianino va skripka.
   - **"MARRY ME" 3D yozuvi**: Zal oxirida iliq oltin tusda yonib turuvchi 3D yozuv.
   - **10 ta Rasm Ramkasi**: Devorlarga bejirim oltin hoshiyali ramkalar osilgan va har bir rasm tepasida maxsus yoritgich (spotlight) mavjud.

2. **3D Qahramon (Avatar) va Boshqaruv**:
   - **Yigit (Boy)**, **Qiz (Girl)** va **Robot** qahramonlari.
   - Haqiqiy qadam tashlash, qo'l va oyoqlarni tebratish, gavda harakati animatsiyalari.
   - **Virtual Analog Joystik**: Mobil qurilmalar (iPhone/Android) va planshetlar uchun ekranda silliq boshqaruvchi joystik.
   - **Klaviatura va Sichqoncha**: Kompyuterda `WASD` / Strelkalar bilan harakatlanish, sichqoncha bilan kamerani burish.

3. **Muzeychani O'zgartirish (Editor / Customizer)**:
   - "Muzeychani o'zgartirish" tugmasi orqali o'z rasmlaringizni kompyuter/telefondan yuklash.
   - Muzey nomi va zal oxiridagi yozuvni o'zgartirish.
   - Qahramon (Yigit, Qiz, Robot) va mavzuni tanlash.
   - Barcha o'zgarishlar darhol saqlanadi (`config.json` va `localStorage`).

4. **Romantik Fon Musiqasi**:
   - Asl `muzeycha.mp3` pianino musiqasi.
   - Chap pastki burchakdagi tugma orqali ovozni yoqish/o'chirish.

5. **Ulashish (Share)**:
   - "Ulashish" tugmasi orqali havolani nusxalash yoki to'g'ridan-to'g'ri Telegram orqali yaqiningizga yuborish.

---

## 🚀 Ishga Tushirish

Sayt serveri allaqachon ishga tushirilgan va brauzeringizda ochilgan:
👉 **http://localhost:8080**

Kelgusida serverni qayta ishga tushirish uchun:
1. `C:\Users\REPUBLIC OF GAMERS\.gemini\antigravity\scratch\muzeycha` jildiga kiring.
2. `start.bat` faylini ikki marta bosing, yoki terminalda quyidagi buyruqni bering:
   ```powershell
   python server.py 8080
   ```
3. Brauzerda oching: `http://localhost:8080`

---

## 🎮 Boshqaruv Tugmalari

| Boshqaruv | Vazifasi |
| :--- | :--- |
| **Ekrandagi Joystik** | Oldinga, orqaga, o'ngga, chapga yurish (mobil va kompyuter) |
| **W, A, S, D / Strelkalar** | Qahramonni harakatlantirish |
| **Sichqoncha / Ekranni surish** | Kamerani atrofga burish |
| **Rasm ustiga bosish / Probel** | Rasmni to'liq ekranda (HD Lightbox) kattalashtirib tomosha qilish |
| **Escape** | Rasmni yopish |
| **Ovoz tugmasi (pastda chapda)** | Romantik fon musiqasini yoqish/o'chirish |
| **👁 10 / 10 belgisi** | Ko'rilgan rasmlar hisoblagichi |

---

## 📁 Loyiha Tuzilishi

```
muzeycha/
├── server.py              # Python HTTP REST API server
├── start.bat              # Bir bosishda ishga tushirish skripti
├── config.json            # Muzey konfiguratsiyasi va rasmlar ro'yxati
└── public/
    ├── index.html         # Asosiy veb sahifa (Safari UI dizayni)
    ├── css/
    │   └── style.css      # To'liq dizayn va animatsiyalar
    ├── js/
    │   ├── avatar.js      # 3D Avatar (protsedural geometriya va qadam animatsiyasi)
    │   ├── joystick.js    # Virtual analog sensorli joystik
    │   ├── audio.js       # Fon musiqasi boshqaruvchisi
    │   ├── museum.js      # 3D Galereya, Qizil gilam, Shamlar, Gullar, Pianino
    │   └── app.js         # Foydalanuvchi interfeysi va sozlash paneli
    ├── assets/
    │   ├── three.min.js   # Three.js 3D dvigateli
    │   ├── GLTFLoader.js  # 3D model yuklagich
    │   ├── piano.glb      # Oq royal pianino 3D modeli
    │   ├── violin.glb     # Skripka 3D modeli
    │   ├── muzeycha.mp3   # Romantik fon musiqasi
    │   ├── carpet-color.webp # Qizil gilam teksturasi
    │   └── photos/        # Galereya rasmlari (1-10)
    └── uploads/           # Foydalanuvchi yuklagan yangi rasmlar
```
