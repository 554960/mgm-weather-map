\# 🌤️ Türkiye Hava Durumu Haritası



Türkiye'nin 81 ili için \*\*anlık hava durumu\*\* ve \*\*5 günlük tahmin\*\* sunan, interaktif harita tabanlı modern web uygulaması.



Veriler \*\*Meteoroloji Genel Müdürlüğü (MGM)\*\* resmi servisinden gerçek zamanlı çekilmektedir.



!\[Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=node.js\&logoColor=white)

!\[Express](https://img.shields.io/badge/Express-000000?style=for-the-badge\&logo=express\&logoColor=white)

!\[JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)

!\[License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)



\---



\## 📸 Ekran Görüntüleri



\### 🗺️ Ana Ekran — İnteraktif Türkiye Haritası

!\[Ana Ekran](images/Screenshot\_2.png)



\### 🌦️ Hava Durumu Detayları + 5 Günlük Tahmin

!\[Hava Durumu Detayı](images/Screenshot\_3.png)



\### 📍 İl Üzerine Gelince Tooltip

!\[Tooltip](images/Screenshot\_4.png)



\---



\## ✨ Özellikler



\- 🗺️ \*\*İnteraktif Harita\*\* — Türkiye'nin 81 ili tıklanabilir

\- 🌡️ \*\*Anlık Veriler\*\* — Sıcaklık, hissedilen, nem, rüzgar (yön + hız), basınç

\- 📅 \*\*5 Günlük Tahmin\*\* — Yarından itibaren detaylı tahmin

\- 🎨 \*\*Modern UI/UX\*\* — Glassmorphism, smooth animasyonlar

\- 📱 \*\*Responsive\*\* — Mobil ve tablet uyumlu

\- ⚡ \*\*Hızlı\*\* — Paralel API istekleri

\- 🎯 \*\*25+ Hava Durumu Kodu\*\* desteği (açık, bulutlu, yağmurlu, karlı vs.)

\- ⌨️ \*\*ESC ile kapat\*\* kısayolu

\- 🔄 \*\*Yumuşak geçişler\*\* — cubic-bezier animasyonlar



\---



\## 🛠️ Kullanılan Teknolojiler



\*\*Backend:\*\*

\- Node.js

\- Express.js

\- Axios



\*\*Frontend:\*\*

\- Vanilla JavaScript (framework yok!)

\- HTML5 / CSS3

\- SVG (Türkiye haritası)



\*\*Veri Kaynağı:\*\*

\- \[Meteoroloji Genel Müdürlüğü (MGM)](https://www.mgm.gov.tr/) — `servis.mgm.gov.tr`



\---



\## 🚀 Kurulum



\### Gereksinimler

\- \[Node.js](https://nodejs.org/) (v14 veya üzeri)

\- npm



\### Adımlar



```bash

\# 1. Repoyu klonla

git clone https://github.com/554960/mgm-weather-map.git



\# 2. Klasöre gir

cd mgm-weather-map



\# 3. Bağımlılıkları yükle

npm install



\# 4. Sunucuyu başlat

node server.js

```



Tarayıcıda aç:

```

http://localhost:3000

```



\---



\## 📂 Proje Yapısı



```

mgm-weather-map/

├── public/

│   ├── index.html        # Ana frontend dosyası

│   └── turkiye.svg       # Türkiye haritası (SVG)

├── images/

│   └── \*.png             # Ekran görüntüleri

├── server.js             # Express backend

├── package.json

├── .gitignore

├── LICENSE

└── README.md

```



\---



\## 🔌 API Endpoint'leri



\### `GET /api/hava/:sehir`

Belirtilen şehrin \*\*anlık hava durumunu\*\* döndürür.



\*\*Örnek:\*\*

```bash

curl http://localhost:3000/api/hava/Bursa

```



\*\*Cevap:\*\*

```json

{

&#x20; "sehir": "Bursa",

&#x20; "ilce": "Osmangazi",

&#x20; "sicaklik": 19.3,

&#x20; "hissedilen": 19.3,

&#x20; "nem": 34,

&#x20; "ruzgarHiz": 5.7,

&#x20; "ruzgarYon": 326,

&#x20; "basinc": 1000.7,

&#x20; "durum": "A",

&#x20; "tarih": "2026-04-26T16:35:00.000Z"

}

```



\### `GET /api/tahmin/:sehir`

Belirtilen şehrin \*\*5 günlük tahminini\*\* döndürür.



\---



\## 🎨 Hava Durumu Kodları



| Kod | Anlam | Emoji |

|-----|-------|-------|

| A | Açık | ☀️ |

| AB | Az Bulutlu | 🌤️ |

| PB | Parçalı Bulutlu | ⛅ |

| CB | Çok Bulutlu | ☁️ |

| HSY | Hafif Sağanak Yağışlı | 🌦️ |

| Y | Yağmurlu | 🌧️ |

| KY | Kuvvetli Yağmurlu | ⛈️ |

| GSY | Gök Gürültülü Sağanak | ⛈️ |

| K | Kar | ❄️ |

| SY | Sulu Kar | 🌨️ |



\_ve daha fazlası...\_



\---



\## 👨‍💻 Geliştirici



\*\*shareyxrd\*\*



\- 📷 Instagram: \[@shareyxrd](https://instagram.com/shareyxrd)

\- 🐙 GitHub: \[@554960](https://github.com/554960)



\---



\## 📄 Lisans



Bu proje \*\*MIT Lisansı\*\* altında lisanslanmıştır. Detaylar için \[LICENSE](LICENSE) dosyasına bakın.



\---



\## ⭐ Beğendiyseniz...



Projeyi beğendiyseniz \*\*yıldızlamayı\*\* unutmayın! ⭐



Sorularınız veya önerileriniz için issue açabilirsiniz.



\---



<p align="center">Made with ❤️ in Türkiye 🇹🇷</p>

