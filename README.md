# 🌤️ Türkiye Hava Durumu Haritası

Türkiye'nin 81 ili için **anlık hava durumu** ve **5 günlük tahmin** sunan, interaktif harita tabanlı modern web uygulaması.

Veriler **Meteoroloji Genel Müdürlüğü (MGM)** resmi servisinden gerçek zamanlı çekilmektedir.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

---

## 📸 Ekran Görüntüleri

### 🗺️ Ana Ekran — İnteraktif Türkiye Haritası
![Ana Ekran](images/Screenshot_2.png)

### 🌦️ Hava Durumu Detayları + 5 Günlük Tahmin
![Hava Durumu Detayı](images/Screenshot_3.png)

### 📍 İl Üzerine Gelince Tooltip
![Tooltip](images/Screenshot_4.png)

---

## ✨ Özellikler

- 🗺️ **İnteraktif Harita** — Türkiye'nin 81 ili tıklanabilir
- 🌡️ **Anlık Veriler** — Sıcaklık, hissedilen, nem, rüzgar, basınç
- 📅 **5 Günlük Tahmin** — Yarından itibaren detaylı tahmin
- 🎨 **Modern UI/UX** — Glassmorphism, smooth animasyonlar
- 📱 **Responsive** — Mobil ve tablet uyumlu
- ⚡ **Hızlı** — Paralel API istekleri
- 🎯 **25+ Hava Durumu Kodu** desteği
- ⌨️ **ESC ile kapat** kısayolu

---

## 🛠️ Kullanılan Teknolojiler

**Backend:**
- Node.js
- Express.js
- Axios

**Frontend:**
- Vanilla JavaScript
- HTML5 / CSS3
- SVG

**Veri Kaynağı:**
- [Meteoroloji Genel Müdürlüğü (MGM)](https://www.mgm.gov.tr/)

---

## 🚀 Kurulum

```bash
git clone https://github.com/554960/mgm-weather-map.git
cd mgm-weather-map
npm install
node server.js
```

Tarayıcıda: `http://localhost:3000`

---

## 🔌 API Endpointleri

### GET /api/hava/:sehir
Anlık hava durumu döndürür.

### GET /api/tahmin/:sehir
5 günlük tahmin döndürür.

---

## 👨‍💻 Geliştirici

**shareyxrd**

- 📷 Instagram: [@shareyxrd](https://instagram.com/shareyxrd)
- 🐙 GitHub: [@554960](https://github.com/554960)

---

## 📄 Lisans

MIT Lisansı altında lisanslanmıştır.

---

<p align="center">Made with ❤️ in Türkiye 🇹🇷</p>
