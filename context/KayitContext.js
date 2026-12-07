// Kaydedilen kişileri tutan ortak alan (Context).
// Liste, Detay ve Kaydedilenler ekranları aynı listeyi buradan okur.
import { createContext, useContext, useState } from 'react';

const KayitContext = createContext(null);

export function KayitProvider({ children }) {
  const [kaydedilenler, setKaydedilenler] = useState([]);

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
