import { StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani() {
  return (
    <View style={styles.kapsayici}>
      <Text>Detay ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});
