import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useKayit } from '../context/KayitContext';

export default function KaydedilenlerEkrani({ navigation }) {
  const { kaydedilenler } = useKayit();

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
      <FlatList
        data={kaydedilenler}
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
