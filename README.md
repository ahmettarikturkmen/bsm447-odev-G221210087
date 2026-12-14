# Kişi Rehberi · BSM447 Dönem Ödevi

React Native + Expo ile yazılmış, üç ekranlı (Liste → Detay → Kaydedilenler) kişi rehberi uygulaması.

| | |
|---|---|
| **Öğrenci no** | G221210087 |
| **Ders** | BSM447 Mobil Uygulama Geliştirme · 2026–2027 Güz |
| **Konu** | K31 · Kişi Rehberi (Random User, Türkçe adlar) |
| **Varyant** | b · Rehber B |
| **API** | `https://randomuser.me/api/?results=30&nat=tr&seed=bsm447b` |
| **Ek kural** | 1 · Aşağı çekince yenileme |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Kullanılan teknolojiler

- Expo (SDK 58), JavaScript
- React Navigation: Bottom Tab Navigator + Native Stack Navigator
- AsyncStorage

## Çalıştırma

```bash
npm install
npx expo start
```

## Uygulamanın özellikleri

- **Liste:** Kişiler API'den `fetch` + `useEffect` ile çekilip `FlatList` ile gösterilir (anahtar: `login.uuid`).
- **Arama:** Ad ve soyada göre, büyük/küçük harfe duyarsız.
- **Yaş aralığı süzgeci:** Tümü, 18–30, 31–50, 51+.
- **Aşağı çekince yenileme (ek kural 1):** Liste aşağı çekilince veri yeniden çekilir, bu sırada gösterge döner.
- **Detay:** Kişi `route.params` ile gelir; e-posta, telefon, cep, yaş ve adres gösterilir. **Ara** (`tel:`) ve **E-posta gönder** (`mailto:`) düğmeleri `Linking.openURL` ile çalışır.
- **Kaydedilenler:** Detaydaki Kaydet / Kaydedilenlerden çıkar düğmesiyle yönetilir; liste Context ile paylaşılır ve AsyncStorage'a yazıldığı için uygulama kapatılıp açılınca yerinde durur.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="foto-video/mobilapp1.jpeg" width="250" alt="Liste ekranı"> | <img src="foto-video/mobilapp2.jpeg" width="250" alt="Detay ekranı"> | <img src="foto-video/mobilapp3.jpeg" width="250" alt="Kaydedilenler ekranı"> |

## APK

- Build sayfası (Install düğmesi ve QR kod): https://expo.dev/accounts/ahmettarik/projects/bsm447-odev-G221210087/builds/4c6644cc-b58d-4ced-96d2-16cf3ddf40f4
- Doğrudan APK indirme: https://expo.dev/artifacts/eas/Ic_cRM-O6LSMNVjCZ-ePuDhxKbWUjarGwLJztYoob4M.apk

APK, `eas build -p android --profile preview` komutuyla üretildi.

## Ekran kaydı

Üç ekranı gösteren ekran kaydı (en fazla 1 dakika):

- Google Drive: https://drive.google.com/file/d/1dF7qlGB4qTLeSuhXQBT5nlUk3gskxB_D/view?usp=sharing
- Yedek (repodaki dosya): [foto-video/mobilappvideo.mp4](foto-video/mobilappvideo.mp4)
