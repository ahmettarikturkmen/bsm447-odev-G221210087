import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani({ route }) {
  // Kişi, navigasyon parametresiyle gelir (global değişken yok)
  const { kisi } = route.params;

  const konum = kisi.location;
  const adres =
    konum.street.name + ' No: ' + konum.street.number + ', ' +
    konum.city + ' / ' + konum.state + ', ' + konum.country + ' ' + konum.postcode;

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
});
