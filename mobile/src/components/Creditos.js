import { StyleSheet, Text, View } from 'react-native'

export default function Creditos() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        Este produto utiliza a API do TMDB, mas não é endossado ou certificado pelo TMDB.
      </Text>
      <Text style={styles.texto}>
        Dados de disponibilidade de streaming fornecidos por JustWatch.
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F3F4F6',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB'
  },
  texto: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 4
  }
})