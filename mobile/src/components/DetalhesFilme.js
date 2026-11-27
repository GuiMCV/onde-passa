import { useEffect, useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import backendClient from '../utils/backendClient'
import { formatarDuracao, formatarNota } from '../utils/formatacao'
import Carregando from './Carregando'
import Provedores from './Provedores'

export default function DetalhesFilme({ id, onVoltar }) {
  const [filme, setFilme] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativa = true
    setCarregando(true)
    setErro('')

    backendClient
      .get('/filme', { params: { id } })
      .then((resposta) => {
        if (ativa) {
          setFilme(resposta.data)
          setCarregando(false)
        }
      })
      .catch((err) => {
        if (ativa) {
          setErro(err.response?.data?.mensagem || 'Não foi possível carregar os detalhes.')
          setCarregando(false)
        }
      })

    return () => {
      ativa = false
    }
  }, [id])

  const detalhes = filme
    ? [filme.ano, formatarDuracao(filme.duracao), ...(filme.generos || [])].filter(Boolean)
    : []

  const temProvedores = Boolean(
    filme?.ondeAssistir &&
      ((filme.ondeAssistir.assinatura && filme.ondeAssistir.assinatura.length > 0) ||
        (filme.ondeAssistir.aluguel && filme.ondeAssistir.aluguel.length > 0) ||
        (filme.ondeAssistir.compra && filme.ondeAssistir.compra.length > 0))
  )

  return (
    <View style={styles.container}>
      <View style={styles.barraTopo}>
        <Pressable onPress={onVoltar} style={styles.botaoVoltar}>
          <Text style={styles.textoVoltar}>‹ Voltar</Text>
        </Pressable>
      </View>

      {carregando && <Carregando mensagem="Carregando os detalhes..." />}

      {!carregando && erro !== '' && (
        <View style={styles.centro}>
          <Text style={styles.textoErro}>{erro}</Text>
        </View>
      )}

      {!carregando && !erro && filme && (
        <ScrollView>
          {filme.fundo ? (
            <Image source={{ uri: filme.fundo }} style={styles.fundo} />
          ) : null}

          <View style={styles.conteudo}>
            <View style={styles.cabecalhoFilme}>
              {filme.poster ? (
                <Image source={{ uri: filme.poster }} style={styles.poster} />
              ) : (
                <View style={[styles.poster, styles.semPoster]}>
                  <Text style={styles.textoSemPoster}>Sem pôster</Text>
                </View>
              )}

              <View style={styles.infoPrincipal}>
                <Text style={styles.titulo}>{filme.titulo}</Text>

                {detalhes.length > 0 && (
                  <Text style={styles.linhaDetalhes}>{detalhes.join(' · ')}</Text>
                )}

                <Text style={styles.nota}>{formatarNota(filme.nota)}</Text>
              </View>
            </View>

            <Text style={styles.subtituloSecao}>Sinopse</Text>
            <Text style={styles.sinopse}>
              {filme.sinopse || 'Sinopse indisponível.'}
            </Text>

            <Text style={styles.subtituloSecao}>Onde assistir no Brasil</Text>

            {temProvedores ? (
              <View>
                <Provedores
                  titulo="Assinatura"
                  provedores={filme.ondeAssistir.assinatura}
                />
                <Provedores
                  titulo="Aluguel"
                  provedores={filme.ondeAssistir.aluguel}
                />
                <Provedores
                  titulo="Compra"
                  provedores={filme.ondeAssistir.compra}
                />
              </View>
            ) : (
              <Text style={styles.semProvedores}>
                Este filme não está disponível em nenhum serviço no Brasil no momento.
              </Text>
            )}

            <Text style={styles.atribuicao}>
              Dados de disponibilidade: JustWatch
            </Text>
          </View>
        </ScrollView>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  barraTopo: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB'
  },
  botaoVoltar: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 6
  },
  textoVoltar: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827'
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  textoErro: {
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center'
  },
  fundo: {
    width: '100%',
    height: 180,
    backgroundColor: '#E5E7EB'
  },
  conteudo: {
    padding: 16
  },
  cabecalhoFilme: {
    flexDirection: 'row'
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 8,
    backgroundColor: '#E5E7EB'
  },
  semPoster: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  textoSemPoster: {
    fontSize: 11,
    color: '#6B7280'
  },
  infoPrincipal: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827'
  },
  linhaDetalhes: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 6
  },
  nota: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
    marginTop: 6
  },
  subtituloSecao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 18,
    marginBottom: 6
  },
  sinopse: {
    fontSize: 14,
    lineHeight: 21,
    color: '#374151'
  },
  semProvedores: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4
  },
  atribuicao: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#6B7280',
    marginTop: 16
  }
})