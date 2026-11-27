import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'

export default function Provedores({ titulo, provedores }) {
  if (!provedores || provedores.length === 0) {
    return null
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {provedores.map((item) => (
          <View key={item.nome} style={styles.item}>
            {item.logo && (
              <Image source={{ uri: item.logo }} style={styles.logo} />
            )}
            <Text style={styles.nome} numberOfLines={2}>
              {item.nome}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16
  },
  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8
  },
  item: {
    width: 72,
    alignItems: 'center',
    marginRight: 12
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#F3F4F6'
  },
  nome: {
    fontSize: 11,
    color: '#374151',
    textAlign: 'center',
    marginTop: 4
  }
})