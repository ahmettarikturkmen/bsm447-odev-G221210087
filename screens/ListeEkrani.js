import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// Rehber B (seed değiştirilmez, hep aynı 30 kişi gelir)
const API_ADRESI = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447b';

// Büyük/küçük harfe duyarsız arama için küçült
// (İ, I ve ı harfleri i sayılır; böylece "ELIF", "ELİF" ve "elif" aynı sonucu verir)
function kucult(metin) {
  return metin.replace(/[İIı]/g, 'i').toLowerCase();
}

export default function ListeEkrani() {
  const [kisiler, setKisiler] = useState([]);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [arama, setArama] = useState('');

  // API'den kişileri çeker
  async function veriCek() {
    setYenileniyor(true);
    try {
      const cevap = await fetch(API_ADRESI);
      const veri = await cevap.json();
      setKisiler(veri.results);
    } catch (hata) {
      console.log('Veri çekilemedi:', hata);
    } finally {
      setYenileniyor(false);
    }
  }

  // Ekran ilk açıldığında bir kez çek
  useEffect(() => {
    veriCek();
  }, []);

  // Aramayı uygula (asıl liste bozulmaz)
  const gosterilenler = kisiler.filter((kisi) => {
    const adSoyad = kisi.name.first + ' ' + kisi.name.last;
    return kucult(adSoyad).includes(kucult(arama.trim()));
  });

  function satirCiz({ item }) {
    return (
      <View style={styles.satir}>
        <Image source={{ uri: item.picture.thumbnail }} style={styles.resim} />
        <View>
          <Text style={styles.ad}>
            {item.name.first} {item.name.last}
          </Text>
          <Text style={styles.sehir}>{item.location.city}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.kapsayici}>
      <TextInput
        style={styles.arama}
        placeholder="İsim ara..."
        value={arama}
        onChangeText={setArama}
      />

      <FlatList
        data={gosterilenler}
        keyExtractor={(item) => item.login.uuid}
        renderItem={satirCiz}
        // Ek kural 1: aşağı çekince veri yeniden çekilir, bu sırada gösterge döner
        refreshControl={
          <RefreshControl refreshing={yenileniyor} onRefresh={veriCek} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#fff',
  },
  arama: {
    margin: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  resim: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  ad: {
    fontSize: 16,
    fontWeight: '600',
  },
  sehir: {
    color: '#666',
  },
});
