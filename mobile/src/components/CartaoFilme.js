import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { formatarNota } from '../utils/formatacao'

export default function CartaoFilme({ titulo, ano, nota, poster, onSelecionar }) {
  return (
    <Pressable onPress={onSelecionar} style={styles.cartao}>
      {poster ? (
        <Image source={{ uri: poster }} style={styles.poster} />
      ) : (
        <View style={styles.semPoster}>
          <Text style={styles.semPosterTexto}>Sem pôster</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.titulo} numberOfLines={2}>
          {titulo}
        </Text>
        {ano ? <Text style={styles.ano}>{ano}</Text> : null}
        <Text style={styles.nota}>{formatarNota(nota)}</Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  poster: {
    width: 70,
    height: 105,
    borderRadius: 6,
    backgroundColor: '#E5E7EB'
  },
  semPoster: {
    width: 70,
    height: 105,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6
  },
  semPosterTexto: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center'
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827'
  },
  ano: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 4
  },
  nota: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
    marginTop: 6
  }
})