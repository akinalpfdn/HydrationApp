# HydrationApp - Su Tüketimi Takip Uygulaması

Bu uygulama, kullanıcıların günlük su tüketimini takip etmelerine yardımcı olan basit ve kullanıcı dostu bir mobil uygulamadır.

## Özellikler

- 📊 **Günlük Su Takibi**: Günlük su tüketim miktarını takip edin
- 🎯 **Hedef Belirleme**: Günlük su tüketim hedefinizi belirleyin
- ⚡ **Hızlı Ekleme**: Önceden tanımlanmış miktarlarla hızlı su ekleme
- 📝 **Özel Miktar**: İstediğiniz miktarda su ekleme ve not ekleme
- 📈 **İstatistikler**: Haftalık ve aylık ortalama tüketim istatistikleri
- 🗑️ **Kayıt Yönetimi**: Eski kayıtları silme ve düzenleme
- 💾 **Yerel Depolama**: Veriler cihazınızda güvenli şekilde saklanır

## Teknolojiler

- **React Native** - Mobil uygulama geliştirme
- **Expo** - Geliştirme platformu
- **TypeScript** - Tip güvenliği
- **AsyncStorage** - Yerel veri depolama
- **React Native SVG** - Grafik bileşenleri

## Katmanlı Mimari

Uygulama, temiz kod prensiplerine uygun olarak katmanlı mimari ile geliştirilmiştir:

```
src/
├── components/     # UI Bileşenleri
├── screens/        # Ekran Bileşenleri
├── services/       # İş Mantığı Katmanı
├── models/         # Veri Modelleri
└── utils/          # Yardımcı Fonksiyonlar
```

## Kurulum

1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd HydrationApp
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Uygulamayı başlatın:
```bash
npm start
```

4. Expo Go uygulaması ile QR kodu tarayın veya emülatörde çalıştırın.

## Kullanım

1. **Su Ekleme**: Hızlı butonlarla veya "Özel Miktar" ile su ekleyin
2. **İlerleme Takibi**: Dairesel progress bar ile günlük hedefinize ne kadar yakın olduğunuzu görün
3. **Kayıtları Görüntüleme**: Bugünkü tüm su tüketim kayıtlarınızı görüntüleyin
4. **Kayıt Silme**: Yanlış eklenen kayıtları silebilirsiniz

## Geliştirme

### Proje Yapısı

- **Model Katmanı**: Veri yapıları ve interface'ler
- **Servis Katmanı**: İş mantığı ve veri yönetimi
- **UI Katmanı**: Kullanıcı arayüzü bileşenleri
- **Yardımcı Fonksiyonlar**: Tarih işlemleri ve diğer utility fonksiyonlar

### Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## İletişim

Sorularınız için issue açabilir veya iletişime geçebilirsiniz.
