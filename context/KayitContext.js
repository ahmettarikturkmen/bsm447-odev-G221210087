// Kaydedilen kişileri tutan ortak alan (Context).
// Liste, Detay ve Kaydedilenler ekranları aynı listeyi buradan okur.
// Liste AsyncStorage'a yazılır; uygulama kapatılıp açılınca geri yüklenir.
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

const KayitContext = createContext(null);

export function KayitProvider({ children }) {
  const [kaydedilenler, setKaydedilenler] = useState([]);
  const [yuklendi, setYuklendi] = useState(false);

  // Uygulama açılınca kayıtlı listeyi telefondan oku
  useEffect(() => {
    async function oku() {
      try {
        const metin = await AsyncStorage.getItem(ANAHTAR);
        if (metin) {
          setKaydedilenler(JSON.parse(metin));
        }
      } catch (hata) {
        console.log('Kaydedilenler okunamadı:', hata);
      } finally {
        setYuklendi(true);
      }
    }
    oku();
  }, []);

  // Liste her değiştiğinde telefona yaz (ilk okuma bitmeden yazma, yoksa boş liste kaydı siler)
  useEffect(() => {
    if (!yuklendi) return;
    AsyncStorage.setItem(ANAHTAR, JSON.stringify(kaydedilenler)).catch((hata) =>
      console.log('Kaydedilenler yazılamadı:', hata)
    );
  }, [kaydedilenler, yuklendi]);

  function kayitliMi(uuid) {
    return kaydedilenler.some((kisi) => kisi.login.uuid === uuid);
  }

  function kaydet(kisi) {
    if (kayitliMi(kisi.login.uuid)) return;
    setKaydedilenler((onceki) => [...onceki, kisi]);
  }

  function cikar(uuid) {
    setKaydedilenler((onceki) => onceki.filter((kisi) => kisi.login.uuid !== uuid));
  }

  return (
    <KayitContext.Provider value={{ kaydedilenler, kayitliMi, kaydet, cikar }}>
      {children}
    </KayitContext.Provider>
  );
}

export function useKayit() {
  return useContext(KayitContext);
}
