import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Busca from './src/components/Busca'
import Cabecalho from './src/components/Cabecalho'
import Carregando from './src/components/Carregando'
import Creditos from './src/components/Creditos'
import DetalhesFilme from './src/components/DetalhesFilme'
import ListaFilmes from './src/components/ListaFilmes'
import backendClient from './src/utils/backendClient'

export default function App() {
  const [emAlta, setEmAlta] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [mensagemCarregando, setMensagemCarregando] = useState('Buscando os filmes em alta...')
  const [erro, setErro] = useState(null)
  const [termo, setTermo] = useState('')
  const [termoBuscado, setTermoBuscado] = useState('')
  const [resultados, setResultados] = useState(null)
  const [filmeSelecionado, setFilmeSelecionado] = useState(null)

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

  const buscarFilmes = () => {
    setMensagemCarregando('Procurando filmes...')
    setCarregando(true)
    setErro(null)

    backendClient
      .get('/filmes', {
        params: {
          busca: termo
        }
      })
      .then((resposta) => {
        setResultados(resposta.data)
        setTermoBuscado(termo)
        setErro(null)
      })
      .catch((e) => {
        console.log(e)
        const mensagem = e.response?.data?.mensagem || 'Não foi possível buscar os filmes.'
        setErro(mensagem)
      })
      .finally(() => {
        setCarregando(false)
      })
  }

  const limparBusca = () => {
    setTermo('')
    setResultados(null)
    setErro(null)
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Cabecalho />
        {filmeSelecionado !== null ? (
          <DetalhesFilme
            id={filmeSelecionado}
            onVoltar={() => setFilmeSelecionado(null)}
          />
        ) : (
          <>
            <Busca
              termo={termo}
              onTermoAlterado={setTermo}
              onBuscar={buscarFilmes}
              onLimpar={limparBusca}
            />
            <View style={styles.conteudo}>
              {carregando ? (
                <Carregando mensagem={mensagemCarregando} />
              ) : erro ? (
                <View style={styles.mensagemContainer}>
                  <Text style={styles.erroTexto}>{erro}</Text>
                </View>
              ) : resultados === null ? (
                <ListaFilmes
                  titulo="Em alta nesta semana"
                  filmes={emAlta}
                  onSelecionar={setFilmeSelecionado}
                />
              ) : resultados.length === 0 ? (
                <View style={styles.mensagemContainer}>
                  <Text style={styles.vazioTexto}>
                    Nenhum filme encontrado para "{termoBuscado}".
                  </Text>
                </View>
              ) : (
                <ListaFilmes
                  titulo={`Resultados para "${termoBuscado}"`}
                  filmes={resultados}
                  onSelecionar={setFilmeSelecionado}
                />
              )}
            </View>
          </>
        )}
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
  mensagemContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  erroTexto: {
    fontSize: 15,
    color: '#DC2626',
    textAlign: 'center'
  },
  vazioTexto: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center'
  }
})