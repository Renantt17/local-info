
import { useEffect, useState } from 'react'
import Header from './components/Header'
import ClimaAtual from './components/ClimaAtual'
import Icones from './components/Icones'
import Previsao from './components/Previsao'
import Sobre from './components/Sobre'
import Footer from './components/Footer'
import '../css/style.css'

function obterCondicao(codigo) {
  if (codigo === 0) return { descricao: 'Céu limpo', icone: 'sol' }
  if (codigo <= 2) return { descricao: 'Parcialmente nublado', icone: 'sol-nuvem' }
  if (codigo === 3) return { descricao: 'Nublado', icone: 'nuvem' }
  if (codigo === 45 || codigo === 48) return { descricao: 'Neblina', icone: 'neblina' }
  if (codigo >= 51 && codigo <= 67) return { descricao: 'Chuva ou chuvisco', icone: 'chuva' }
  if (codigo >= 71 && codigo <= 77) return { descricao: 'Neve', icone: 'neve' }
  if (codigo >= 80 && codigo <= 82) return { descricao: 'Pancadas de chuva', icone: 'chuva' }
  if (codigo >= 85 && codigo <= 86) return { descricao: 'Pancadas de neve', icone: 'neve' }
  if (codigo >= 95 && codigo <= 99) return { descricao: 'Tempestade', icone: 'tempestade' }
  return { descricao: 'Condição não identificada', icone: 'nuvem' }
}

function obterPeriodo(atual, nascer, por) {
  const minutos = hora => {
    const [h, m] = hora.split(':').map(Number)
    return h * 60 + m
  }

  const a = minutos(atual)
  const n = minutos(nascer)
  const p = minutos(por)

  if (Math.abs(a - n) <= 60) return { tema: 'tema-amanhecer', descricao: 'Amanhecer' }
  if (Math.abs(a - p) <= 60) return { tema: 'tema-por-do-sol', descricao: 'Pôr do sol' }
  if (a > n && a < p) return { tema: 'tema-dia', descricao: 'Dia' }
  return { tema: 'tema-madrugada', descricao: 'Noite' }
}

function App() {
  const [clima, setClima] = useState(() => {
    const salvo = localStorage.getItem('dadosClima')
    return salvo ? JSON.parse(salvo) : null
  })

  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [periodo, setPeriodo] = useState({ tema: 'tema-dia', descricao: 'Dia' })

  useEffect(() => {
    document.body.className = periodo.tema
  }, [periodo])

  useEffect(() => {
    const nascer = localStorage.getItem('nascerSol')
    const por = localStorage.getItem('porSol')
    const fuso = localStorage.getItem('fusoHorario')

    if (nascer && por && fuso) {
      const hora = new Date().toLocaleTimeString('pt-BR', {
        timeZone: fuso,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })

      setPeriodo(obterPeriodo(hora, nascer, por))
    }
  }, [])

  async function consultarLocalizacao() {
    if (!navigator.geolocation) {
      setMensagem('Seu navegador não suporta geolocalização.')
      return
    }

    setCarregando(true)
    setMensagem('Obtendo sua localização...')

    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const { latitude, longitude } = coords

        const respostaLocal = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=pt`
        )

        if (!respostaLocal.ok) throw new Error()
        const local = await respostaLocal.json()
        const cidade = local.city || local.locality

        if (!cidade) throw new Error()

        const respostaClima = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min,weather_code&forecast_days=6&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`
        )

        if (!respostaClima.ok) throw new Error()
        const dados = await respostaClima.json()

        const nascer = dados.daily.sunrise[0].split('T')[1].slice(0, 5)
        const por = dados.daily.sunset[0].split('T')[1].slice(0, 5)

        localStorage.setItem('nascerSol', nascer)
        localStorage.setItem('porSol', por)
        localStorage.setItem('fusoHorario', dados.timezone)

        const hora = dados.current.time.split('T')[1].slice(0, 5)
        setPeriodo(obterPeriodo(hora, nascer, por))

        const resultado = {
          cidade,
          estado: local.principalSubdivision,
          latitude,
          longitude,
          temperatura: dados.current.temperature_2m,
          sensacao: dados.current.apparent_temperature,
          umidade: dados.current.relative_humidity_2m,
          vento: dados.current.wind_speed_10m,
          condicao: obterCondicao(dados.current.weather_code),
          nascer,
          por,
          previsao: dados.daily.time.slice(1, 6).map((data, i) => ({
            data,
            maxima: dados.daily.temperature_2m_max[i + 1],
            minima: dados.daily.temperature_2m_min[i + 1],
            ...obterCondicao(dados.daily.weather_code[i + 1])
          }))
        }

        setClima(resultado)
        localStorage.setItem('dadosClima', JSON.stringify(resultado))
        setMensagem('')
      } catch {
        setMensagem('Não foi possível consultar as informações.')
      } finally {
        setCarregando(false)
      }
    }, () => {
      setMensagem('Não foi possível obter sua localização.')
      setCarregando(false)
    })
  }

  return (
    <>
      <Icones />

      <Header periodo={periodo.descricao} />

      <main className="container">
        <section className="consulta">
          <h2>Consulte o clima</h2>
          <p>Permita o acesso à localização para consultar a previsão do tempo.</p>

          <button onClick={consultarLocalizacao} disabled={carregando}>
            {carregando ? 'Consultando...' : 'Consultar minha localização'}
          </button>

          <div id="resultado">
            {mensagem && <p>{mensagem}</p>}

            {clima && (
              <div className="informacoes-clima">
                <ClimaAtual clima={clima} />
                <Previsao dias={clima.previsao} />
              </div>
            )}
          </div>
        </section>

        <Sobre />
      </main>

      <Footer />
    </>
  )
}

export default App
