const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  "Origin": "https://www.mgm.gov.tr",
  "Referer": "https://www.mgm.gov.tr/"
};

// Şehirden il merkezini bul (ortak fonksiyon)
async function ilMerkeziniBul(sehir) {
  const merkezUrl = `https://servis.mgm.gov.tr/web/merkezler/ililcesi?il=${encodeURIComponent(sehir)}`;
  const merkezRes = await axios.get(merkezUrl, { headers });

  if (!merkezRes.data || merkezRes.data.length === 0) {
    throw new Error("Şehir bulunamadı");
  }

  const liste = merkezRes.data;

  // 1. Tercih: il adı = ilçe adı (gerçek il merkezi)
  let merkez = liste.find(m => 
    m.il && m.ilce && 
    m.il.toLocaleUpperCase("tr-TR") === m.ilce.toLocaleUpperCase("tr-TR")
  );

  // 2. Tercih: ilçe adı "MERKEZ" olan
  if (!merkez) {
    merkez = liste.find(m => 
      m.ilce && m.ilce.toLocaleUpperCase("tr-TR") === "MERKEZ"
    );
  }

  // 3. Tercih: oncelik en yüksek olan
  if (!merkez) {
    merkez = liste.reduce((onceki, simdi) =>
      (simdi.oncelik || 0) > (onceki.oncelik || 0) ? simdi : onceki
    );
  }

  return merkez;
}

// Anlık hava durumu
app.get("/api/hava/:sehir", async (req, res) => {
  try {
    const sehir = req.params.sehir.toLocaleUpperCase("tr-TR");
    const merkez = await ilMerkeziniBul(sehir);

    const havaUrl = `https://servis.mgm.gov.tr/web/sondurumlar?merkezid=${merkez.merkezId}`;
    const havaRes = await axios.get(havaUrl, { headers });
    const hava = havaRes.data[0];

    const temizle = (deger) => (deger === -9999 || deger === null) ? null : deger;

    res.json({
      sehir: merkez.il,
      ilce: merkez.ilce,
      sicaklik: temizle(hava.sicaklik),
      hissedilen: temizle(hava.hissedilenSicaklik),
      nem: temizle(hava.nem),
      ruzgarHiz: temizle(hava.ruzgarHiz),
      ruzgarYon: temizle(hava.ruzgarYon),
      basinc: temizle(hava.aktuelBasinc),
      durum: hava.hadiseKodu,
      tarih: hava.veriZamani
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Veri alınamadı: " + err.message });
  }
});

// 6 günlük tahmin (bugün dahil)
app.get("/api/tahmin/:sehir", async (req, res) => {
  try {
    const sehir = req.params.sehir.toLocaleUpperCase("tr-TR");
    const merkez = await ilMerkeziniBul(sehir);

    const tahminUrl = `https://servis.mgm.gov.tr/web/tahminler/gunluk?istno=${merkez.merkezId}`;
    const tahminRes = await axios.get(tahminUrl, { headers });
    const tahmin = tahminRes.data[0];

    if (!tahmin) {
      return res.status(404).json({ error: "Tahmin verisi bulunamadı" });
    }

    // Gün0'dan Gün5'e kadar düzenle (toplam 6 gün)
    const gunler = [];
    for (let i = 0; i <= 5; i++) {
      const tarih = tahmin[`tarihGun${i}`];
      if (!tarih) continue;
      
      gunler.push({
        tarih,
        max: tahmin[`enYuksekGun${i}`],
        min: tahmin[`enDusukGun${i}`],
        nemMax: tahmin[`enYuksekNemGun${i}`],
        nemMin: tahmin[`enDusukNemGun${i}`],
        durum: tahmin[`hadiseGun${i}`],
        ruzgarHiz: tahmin[`ruzgarHizGun${i}`],
        ruzgarYon: tahmin[`ruzgarYonGun${i}`]
      });
    }

    res.json({
      sehir: merkez.il,
      gunler
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Tahmin alınamadı: " + err.message });
  }
});

app.listen(3000, () => console.log("✅ Server: http://localhost:3000"));