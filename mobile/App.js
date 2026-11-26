import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Cabecalho from './src/components/Cabecalho'
import Carregando from './src/components/Carregando'
import Creditos from './src/components/Creditos'
import ListaFilmes from './src/components/ListaFilmes'
import backendClient from './src/utils/backendClient'

export default function App() {
  const [emAlta, setEmAlta] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    backendClient
      .get('/em-alta')
      .then((resposta) => {
        setEmAlta(resposta.data)
      })
      .catch((e) => {
        console.log(e)
        setErro('Não foi possível carregar os filmes. Verifique se o backend está no ar.')
      })
      .finally(() => {
        setCarregando(false)
      })
  }, [])

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Cabecalho />
        <View style={styles.conteudo}>
          {carregando ? (
            <Carregando mensagem="Buscando os filmes em alta..." />
          ) : erro ? (
            <View style={styles.erroContainer}>
              <Text style={styles.erroTexto}>{erro}</Text>
            </View>
          ) : (
            <ListaFilmes
              titulo="Em alta nesta semana"
              filmes={emAlta}
            />
          )}
        </View>
        <Creditos />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  conteudo: {
    flex: 1
  },
  erroContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  erroTexto: {
    fontSize: 15,
    color: '#DC2626',
    textAlign: 'center'
  }
})