import { StyleSheet, Text, View } from 'react-native';

export default function ListeEkrani() {
  return (
    <View style={styles.kapsayici}>
      <Text>Liste ekranı</Text>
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
