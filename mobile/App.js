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
  const [erro, setErro] = useState(null)
  const [termo, setTermo] = useState('')
  const [termoBuscado, setTermoBuscado] = useState('')
  const [resultados, setResultados] = useState(null)
  const [buscando, setBuscando] = useState(false)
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

  useEffect(() => {
    const termoLimpo = termo.trim()

    if (termoLimpo === '') {
      setResultados(null)
      setErro(null)
      setBuscando(false)
      return
    }

    if (termoLimpo.length < 3) {
      setBuscando(false)
      return
    }

    let ativa = true

    const idTimeout = setTimeout(() => {
      setBuscando(true)
      backendClient
        .get('/filmes', {
          params: {
            busca: termoLimpo
          }
        })
        .then((resposta) => {
          if (ativa) {
            setResultados(resposta.data)
            setTermoBuscado(termoLimpo)
            setErro(null)
          }
        })
        .catch((e) => {
          if (ativa) {
            console.log(e)
            const mensagem = e.response?.data?.mensagem || 'Não foi possível buscar os filmes.'
            setErro(mensagem)
          }
        })
        .finally(() => {
          if (ativa) {
            setBuscando(false)
          }
        })
    }, 600)

    return () => {
      ativa = false
      clearTimeout(idTimeout)
      setBuscando(false)
    }
  }, [termo])

  const limparBusca = () => {
    setTermo('')
  }

  const termoLimpo = termo.trim()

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
              onLimpar={limparBusca}
              buscando={buscando}
            />
            {termoLimpo.length > 0 && termoLimpo.length < 3 && (
              <Text style={styles.dica}>Digite pelo menos 3 letras.</Text>
            )}
            <View style={styles.conteudo}>
              {carregando ? (
                <Carregando mensagem="Buscando os filmes em alta..." />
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
  dica: {
    fontSize: 13,
    color: '#64748B',
    paddingHorizontal: 16,
    marginBottom: 4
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