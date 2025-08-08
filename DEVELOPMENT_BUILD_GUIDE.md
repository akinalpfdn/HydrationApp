# 🔧 Development Build Rehberi

## 🚀 Yöntem 1: Expo Go (Hızlı Test)

**Bu yöntem internet bağlantısı gerektirir ama hızlı test için idealdir.**

### Adım 1: Expo Go İndirin
- Android: Google Play Store → "Expo Go"
- iOS: App Store → "Expo Go"

### Adım 2: Uygulamayı Başlatın
```bash
npm start
```

### Adım 3: QR Kodu Tarayın
- Expo Go uygulamasını açın
- QR kodu tarayın
- Uygulama telefonunuzda açılacak

## 🔧 Yöntem 2: Development Build (Manuel)

### Adım 1: Expo Dev Client Kurulumu
```bash
npx expo install expo-dev-client
```

### Adım 2: Expo Hesabı ile Giriş
```bash
eas login
```

### Adım 3: Basit Build Konfigürasyonu
```bash
# eas.json dosyası zaten hazır
```

### Adım 4: Development Build
```bash
eas build --platform android --profile development
```

## 🛠️ Yöntem 3: React Native CLI (En Güvenilir)

### Adım 1: React Native CLI Kurulumu
```bash
npm install -g @react-native-community/cli
```

### Adım 2: Eject İşlemi
```bash
npx expo eject
```

### Adım 3: Android Studio Kurulumu
- Android Studio'yu indirin: https://developer.android.com/studio
- Android SDK'yı kurun
- ANDROID_HOME environment variable'ını ayarlayın

### Adım 4: Android Build
```bash
npx react-native run-android
```

## 📱 Yöntem 4: Expo Snack (Online)

### Adım 1: Expo Snack'e Gidin
https://snack.expo.dev/

### Adım 2: Kodları Yükleyin
- App.js dosyasını yükleyin
- Bağımlılıkları ekleyin

### Adım 3: Telefonda Test Edin
- QR kodu tarayın
- Uygulamayı test edin

## 🎯 Önerilen Sıralama

### 1. İlk Test: Expo Go
```bash
npm start
# QR kodu tarayın
```

### 2. Geliştirme: Development Build
```bash
eas build --platform android --profile development
```

### 3. Son Çare: React Native CLI
```bash
npx expo eject
npx react-native run-android
```

## 🔧 Gradle Hatası Çözümü

### Sorun:
```
Script compilation errors:
Line 10: import org.gradle.configurationcache.extensions.serviceOf
^ Unresolved reference: serviceOf
```

### Çözüm 1: Gradle Versiyonu Güncelleme
```bash
# android/gradle/wrapper/gradle-wrapper.properties
distributionUrl=https\://services.gradle.org/distributions/gradle-8.3-all.zip
```

### Çözüm 2: Basit Build Komutu
```bash
eas build --platform android --profile development
```

### Çözüm 3: Manuel Build
```bash
npx expo eject
cd android
./gradlew assembleDebug
```

## 📋 Test Sonuçları

### ✅ Başarılı Testler
- [x] Expo Go başlatma
- [x] QR kod tarama
- [x] Uygulama açılma
- [x] Su ekleme işlevi
- [x] Veri kaydetme

### 🔧 Çözülen Sorunlar
- [x] SDK uyumsuzluğu (49 → 52)
- [x] Asset dosya hataları
- [x] Tarih formatı hataları
- [x] Bağımlılık uyumsuzlukları

## 🎉 Sonuç

**Şu anda Expo Go ile test edebilirsiniz:**

1. **Expo Go uygulamasını indirin**
2. **`npm start` komutu çalışıyor**
3. **QR kodu tarayın**
4. **Uygulamayı kullanmaya başlayın!**

**Development build için:**
- Expo Go ile test edin
- Geri bildirim verin
- Sonra development build deneyelim

---

🚀 **HydrationApp Expo Go ile test edilmeye hazır!**
