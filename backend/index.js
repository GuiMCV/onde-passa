require('dotenv').config()
const axios = require('axios')
const cors = require('cors')
const express = require('express')
const app = express()

app.use(cors())
app.use(express.json())

const tmdbClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${process.env.TMDB_TOKEN}`
  },
  params: {
    language: 'pt-BR'
  }
})

const simplificarFilme = (filme) => ({
  id: filme.id,
  titulo: filme.title,
  ano: filme.release_date ? filme.release_date.slice(0, 4) : null,
  nota: filme.vote_average != null ? Number(filme.vote_average.toFixed(1)) : null,
  poster: filme.poster_path ? `https://image.tmdb.org/t/p/w342${filme.poster_path}` : null
})

const simplificarProvedores = (lista) => {
  if (!lista) return []
  return lista.map((provedor) => ({
    nome: provedor.provider_name,
    logo: provedor.logo_path ? `https://image.tmdb.org/t/p/w92${provedor.logo_path}` : null
  }))
}

app.get('/', (req, res) => {
  res.json({ app: 'OndePassa', status: 'online' })
})

app.get('/em-alta', async (req, res) => {
  try {
    const result = await tmdbClient.get('/trending/movie/week')
    const filmes = result.data.results.map(simplificarFilme)
    res.json(filmes)
  } catch (erro) {
    console.log(erro)
    res.status(502).json({ mensagem: 'Não foi possível consultar o catálogo de filmes.' })
  }
})

app.get('/filmes', async (req, res) => {
  const busca = req.query.busca
  if (!busca || !busca.trim()) {
    return res.status(400).json({ mensagem: 'Informe o título de um filme.' })
  }
  const termo = busca.trim()
  console.log(`Busca: ${termo}`)
  try {
    const result = await tmdbClient.get('/search/movie', {
      params: {
        query: termo,
        include_adult: false
      }
    })
    const filmes = result.data.results.map(simplificarFilme)
    res.json(filmes)
  } catch (erro) {
    console.log(erro)
    res.status(502).json({ mensagem: 'Não foi possível consultar o catálogo de filmes.' })
  }
})

app.get('/filme', async (req, res) => {
  const id = req.query.id
  if (!id || !String(id).trim()) {
    return res.status(400).json({ mensagem: 'Informe o id do filme.' })
  }
  try {
    const result = await tmdbClient.get(`/movie/${id}`, {
      params: {
        append_to_response: 'watch/providers'
      }
    })
    const filme = result.data
    const br = filme['watch/providers']?.results?.BR || {}
    res.json({
      ...simplificarFilme(filme),
      duracao: filme.runtime || null,
      generos: (filme.genres || []).map((g) => g.name),
      sinopse: filme.overview || null,
      fundo: filme.backdrop_path ? `https://image.tmdb.org/t/p/w780${filme.backdrop_path}` : null,
      ondeAssistir: {
        assinatura: simplificarProvedores(br.flatrate),
        aluguel: simplificarProvedores(br.rent),
        compra: simplificarProvedores(br.buy)
      }
    })
  } catch (erro) {
    if (erro.response && erro.response.status === 404) {
      return res.status(404).json({ mensagem: 'Filme não encontrado.' })
    }
    console.log(erro)
    res.status(502).json({ mensagem: 'Não foi possível consultar o catálogo de filmes.' })
  }
})

const port = 3000
app.listen(port, () => {
  console.log(`backend online na porta ${port}`)
})