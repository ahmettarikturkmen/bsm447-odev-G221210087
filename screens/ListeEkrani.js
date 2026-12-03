import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// Rehber B (seed değiştirilmez, hep aynı 30 kişi gelir)
const API_ADRESI = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447b';

// Yaş aralığı süzgeci seçenekleri
const YAS_ARALIKLARI = [
  { etiket: 'Tümü', min: 0, max: 200 },
  { etiket: '18–30', min: 18, max: 30 },
  { etiket: '31–50', min: 31, max: 50 },
  { etiket: '51+', min: 51, max: 200 },
];

// Büyük/küçük harfe duyarsız arama için küçült
// (İ, I ve ı harfleri i sayılır; böylece "ELIF", "ELİF" ve "elif" aynı sonucu verir)
function kucult(metin) {
  return metin.replace(/[İIı]/g, 'i').toLowerCase();
}

export default function ListeEkrani({ navigation }) {
  const [kisiler, setKisiler] = useState([]);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [arama, setArama] = useState('');
  const [secilenAralik, setSecilenAralik] = useState(YAS_ARALIKLARI[0]);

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

  // Arama ve yaş süzgecini uygula (asıl liste bozulmaz)
  const gosterilenler = kisiler.filter((kisi) => {
    const adSoyad = kisi.name.first + ' ' + kisi.name.last;
    const aramaUyuyor = kucult(adSoyad).includes(kucult(arama.trim()));
    const yas = kisi.dob.age;
    const yasUyuyor = yas >= secilenAralik.min && yas <= secilenAralik.max;
    return aramaUyuyor && yasUyuyor;
  });

  function satirCiz({ item }) {
    return (
      <Pressable
        style={styles.satir}
        onPress={() => navigation.navigate('Detay', { kisi: item })}
      >
        <Image source={{ uri: item.picture.thumbnail }} style={styles.resim} />
        <View>
          <Text style={styles.ad}>
            {item.name.first} {item.name.last}
          </Text>
          <Text style={styles.sehir}>{item.location.city}</Text>
        </View>
      </Pressable>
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

      <View style={styles.cipler}>
        {YAS_ARALIKLARI.map((aralik) => {
          const secili = aralik.etiket === secilenAralik.etiket;
          return (
            <Pressable
              key={aralik.etiket}
              style={[styles.cip, secili && styles.cipSecili]}
              onPress={() => setSecilenAralik(aralik)}
            >
              <Text style={[styles.cipYazi, secili && styles.cipYaziSecili]}>
                {aralik.etiket}
              </Text>
            </Pressable>
          );
        })}
      </View>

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
  cipler: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    marginBottom: 8,
    gap: 8,
  },
  cip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1565c0',
  },
  cipSecili: {
    backgroundColor: '#1565c0',
  },
  cipYazi: {
    color: '#1565c0',
  },
  cipYaziSecili: {
    color: '#fff',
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
