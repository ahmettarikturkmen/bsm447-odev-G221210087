import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

// Rehber B (seed değiştirilmez, hep aynı 30 kişi gelir)
const API_ADRESI = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447b';

export default function ListeEkrani() {
  const [kisiler, setKisiler] = useState([]);

  // API'den kişileri çeker
  async function veriCek() {
    try {
      const cevap = await fetch(API_ADRESI);
      const veri = await cevap.json();
      setKisiler(veri.results);
    } catch (hata) {
      console.log('Veri çekilemedi:', hata);
    }
  }

  // Ekran ilk açıldığında bir kez çek
  useEffect(() => {
    veriCek();
  }, []);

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
      <FlatList
        data={kisiler}
        keyExtractor={(item) => item.login.uuid}
        renderItem={satirCiz}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#fff',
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
