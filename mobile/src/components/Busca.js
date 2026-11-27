import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

export default function Busca({ termo, onTermoAlterado, onBuscar, onLimpar }) {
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
      <Pressable
        style={styles.botao}
        onPress={onBuscar}
      >
        <Text style={styles.textoBotao}>Buscar</Text>
      </Pressable>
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
  botao: {
    marginLeft: 8,
    backgroundColor: '#087EA4',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600'
  }
})