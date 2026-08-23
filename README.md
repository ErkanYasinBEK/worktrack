# WorkTrack - Staj Görev Takibi

WorkTrack, staj sürecindeki görevleri eklemek, takip etmek ve düzenlemek için geliştirilmiş basit bir React uygulamasıdır. Görevler tarayıcının LocalStorage alanında saklandığı için sayfa yenilendiğinde kaybolmaz.

## Özellikler

- Yeni görev ekleme
- Görevleri listeleme ve silme
- Görev durumunu başlatma, tamamlama ve yeniden açma
- Bekleyen, devam eden ve tamamlanan görev istatistikleri
- Başlık ve açıklamaya göre arama
- Duruma göre filtreleme
- Bitiş tarihi ve önceliğe göre sıralama
- Uzun başlık ve açıklamalar için devamını oku seçeneği
- LocalStorage ile kalıcı veri saklama
- Site içi silme onayı ve bildirim mesajları
- Mobil ve masaüstü ekranlara uyumlu tasarım

## Kullanılan Teknolojiler

- ReactJS
- JavaScript
- Vite
- Bootstrap 5
- Bootstrap Icons
- LocalStorage

## Ekran Görüntüsü

![WorkTrack uygulama ekranı](screenshots/worktrack.png)

## Kurulum

Projeyi bilgisayarınızda çalıştırmak için:

```bash
git clone https://github.com/ErkanYasinBEK/worktrack.git
cd worktrack
npm install
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde çalışır.

## Kontrol ve Production Build

```bash
npm run lint
npm run build
```

Production dosyaları `dist` klasöründe oluşturulur.

## Canlı Demo

[WorkTrack uygulamasını görüntüle](https://worktrackintern.netlify.app/)

- İlk ziyaretçiler için hazır örnek görevler

## Geliştirici

Erkan Yasin Bek
