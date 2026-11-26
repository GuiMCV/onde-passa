import { StyleSheet, Text, View } from 'react-native'

export default function Cabecalho() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Onde Passa</Text>
      <Text style={styles.subtitulo}>Filmes e onde assistir</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: '#111827'
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F9FAFB'
  },
  subtitulo: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 2
  }
})