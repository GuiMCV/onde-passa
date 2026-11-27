import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

export default function Busca({ termo, onTermoAlterado, onLimpar, buscando }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={termo}
        onChangeText={onTermoAlterado}
        placeholder="Digite o título de um filme"
      />
      {termo !== '' && (
        <Pressable
          style={styles.botaoLimpar}
          onPress={onLimpar}
        >
          <Text style={styles.textoLimpar}>x</Text>
        </Pressable>
      )}
      {buscando && (
        <ActivityIndicator
          style={styles.indicador}
          size="small"
          color="#087EA4"
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#FFFFFF'
  },
  botaoLimpar: {
    marginLeft: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textoLimpar: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#334155'
  },
  indicador: {
    marginLeft: 8
  }
})