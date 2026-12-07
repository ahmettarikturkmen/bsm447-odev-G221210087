import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useKayit } from '../context/KayitContext';

export default function DetayEkrani({ route }) {
  // Kişi, navigasyon parametresiyle gelir (global değişken yok)
  const { kisi } = route.params;
  const { kayitliMi, kaydet, cikar } = useKayit();
  const kayitli = kayitliMi(kisi.login.uuid);

  const konum = kisi.location;
  const adres =
    konum.street.name + ' No: ' + konum.street.number + ', ' +
    konum.city + ' / ' + konum.state + ', ' + konum.country + ' ' + konum.postcode;

  function ara() {
    // Telefon numarasındaki parantez ve tireleri temizle
    const numara = kisi.phone.replace(/[^0-9+]/g, '');
    Linking.openURL('tel:' + numara);
  }

  function epostaGonder() {
    Linking.openURL('mailto:' + kisi.email);
  }

  function kaydetVeyaCikar() {
    if (kayitli) {
      cikar(kisi.login.uuid);
    } else {
      kaydet(kisi);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.kapsayici}>
      <Image source={{ uri: kisi.picture.large }} style={styles.resim} />
      <Text style={styles.ad}>
        {kisi.name.first} {kisi.name.last}
      </Text>

      <View style={styles.bilgiler}>
        <Text style={styles.etiket}>E-posta</Text>
        <Text style={styles.deger}>{kisi.email}</Text>

        <Text style={styles.etiket}>Telefon</Text>
        <Text style={styles.deger}>{kisi.phone}</Text>

        <Text style={styles.etiket}>Cep</Text>
        <Text style={styles.deger}>{kisi.cell}</Text>

        <Text style={styles.etiket}>Yaş</Text>
        <Text style={styles.deger}>{kisi.dob.age}</Text>

        <Text style={styles.etiket}>Adres</Text>
        <Text style={styles.deger}>{adres}</Text>
      </View>

      <View style={styles.dugmeler}>
        <Pressable style={styles.dugme} onPress={ara}>
          <Text style={styles.dugmeYazi}>Ara</Text>
        </Pressable>
        <Pressable style={styles.dugme} onPress={epostaGonder}>
          <Text style={styles.dugmeYazi}>E-posta gönder</Text>
        </Pressable>
      </View>

      <Pressable
        style={[styles.kaydetDugme, kayitli && styles.cikarDugme]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  resim: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
  },
  ad: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  bilgiler: {
    alignSelf: 'stretch',
    marginBottom: 20,
  },
  etiket: {
    color: '#666',
    marginTop: 10,
  },
  deger: {
    fontSize: 16,
  },
  dugmeler: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  dugme: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  kaydetDugme: {
    alignSelf: 'stretch',
    alignItems: 'center',
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    borderRadius: 8,
  },
  cikarDugme: {
    backgroundColor: '#c62828',
  },
  dugmeYazi: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
