import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

export default function Carregando({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2563EB" />
      <Text style={styles.texto}>{mensagem}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  texto: {
    marginTop: 12,
    fontSize: 14,
    color: '#4B5563'
  }
})