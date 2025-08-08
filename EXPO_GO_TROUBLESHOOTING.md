# 🔧 Expo Go Sorun Giderme Rehberi

## 🚨 Sorun: QR Kod Taradıktan Sonra Uygulama Açılmıyor

### 🔍 Adım 1: Temel Kontroller

#### 1. Aynı Wi-Fi Ağında mısınız?
- Bilgisayar ve telefon aynı Wi-Fi ağında olmalı
- Farklı ağlardaysanız çalışmaz

#### 2. Expo Go Uygulaması Güncel mi?
- Google Play Store'dan Expo Go'yu güncelleyin
- Eski versiyonlar sorun çıkarabilir

#### 3. Telefonunuzda Geliştirici Seçenekleri Açık mı?
- Ayarlar → Telefon Hakkında → Yapı Numarası (7 kez tıklayın)
- Ayarlar → Geliştirici Seçenekleri → USB Hata Ayıklama (açık)

### 🔧 Adım 2: Manuel IP Adresi Deneyin

#### 1. Bilgisayarınızın IP Adresini Bulun:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

#### 2. Expo Go'da Manuel Bağlantı:
- Expo Go uygulamasını açın
- "Enter URL manually" seçeneğini tıklayın
- `exp://192.168.1.75:8081` formatında IP adresini girin

### 🔄 Adım 3: Cache Temizleme

#### 1. Expo Cache Temizleme:
```bash
npx expo start -c
```

#### 2. Metro Cache Temizleme:
```bash
npx react-native start --reset-cache
```

#### 3. Expo Go Cache Temizleme:
- Telefonunuzda Expo Go uygulamasını kapatın
- Uygulama yöneticisinden Expo Go'yu kapatın
- Tekrar açın

### 🌐 Adım 4: Tunnel Modu Deneyin

#### 1. Tunnel Modu Başlatın:
```bash
npx expo start --tunnel
```

#### 2. QR Kodu Tekrar Tarayın:
- Tunnel modu internet üzerinden çalışır
- Wi-Fi ağı sorunlarını bypass eder

### 📱 Adım 5: Alternatif Yöntemler

#### 1. Expo Snack (Online):
1. https://snack.expo.dev/ adresine gidin
2. App.js dosyasını yükleyin
3. Bağımlılıkları ekleyin
4. QR kodu tarayın

#### 2. Expo Dev Tools:
1. https://expo.dev/ adresine gidin
2. Hesabınızla giriş yapın
3. Projenizi seçin
4. "Open in Expo Go" butonuna tıklayın

### 🔍 Adım 6: Detaylı Sorun Giderme

#### 1. Terminal'de Hata Mesajları Var mı?
- Terminal'de kırmızı hata mesajları olup olmadığını kontrol edin
- Hataları paylaşın

#### 2. Telefonunuzun Markası/Modeli:
- Samsung, Xiaomi, Huawei gibi markalar bazen sorun çıkarabilir
- Marka/model bilgisini paylaşın

#### 3. Android Versiyonu:
- Android 10+ önerilir
- Eski versiyonlarda sorun olabilir

### 🎯 Hızlı Çözümler

#### Çözüm 1: Tunnel Modu
```bash
npx expo start --tunnel
```

#### Çözüm 2: Manuel IP
```bash
# IP adresinizi bulun
ipconfig

# Expo Go'da manuel girin
exp://[IP_ADRESI]:8081
```

#### Çözüm 3: Expo Snack
- https://snack.expo.dev/
- Kodları yükleyin
- QR kodu tarayın

### 📋 Test Kontrol Listesi

- [ ] Aynı Wi-Fi ağında mısınız?
- [ ] Expo Go güncel mi?
- [ ] USB Hata Ayıklama açık mı?
- [ ] Terminal'de hata var mı?
- [ ] Tunnel modu denediniz mi?
- [ ] Manuel IP denediniz mi?

### 🆘 Hala Çalışmıyorsa

1. **Telefonunuzun markası/modeli nedir?**
2. **Android versiyonu nedir?**
3. **Terminal'de hangi hata mesajları görüyorsunuz?**
4. **Expo Go'da hangi hata mesajı alıyorsunuz?**

Bu bilgileri paylaşın, daha spesifik çözüm önerebilirim.

---

🚀 **HydrationApp test edilmeye hazır!**
