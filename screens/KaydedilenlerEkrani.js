import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kapsayici}>
      <Text>Kaydedilenler ekranı</Text>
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
