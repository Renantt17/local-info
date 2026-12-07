
function ClimaAtual({ clima }) {
  return (
    <>
      <div className="localizacao">
        <h3>{clima.cidade} - {clima.estado}</h3>
        <p>Condições meteorológicas atuais</p>
      </div>

      <div className="temperatura-principal">
        <svg className="icone-atual" aria-hidden="true">
          <use href={`#icone-${clima.condicao.icone}`} />
        </svg>

        <h2>{clima.temperatura} °C</h2>
        <p>{clima.condicao.descricao}</p>
      </div>

      <div className="detalhes-clima">
        <div className="info-clima">
          <h4>Sensação térmica</h4>
          <p>{clima.sensacao} °C</p>
        </div>

        <div className="info-clima">
          <h4>Umidade do ar</h4>
          <p>{clima.umidade}%</p>
        </div>

        <div className="info-clima">
          <h4>Velocidade do vento</h4>
          <p>{clima.vento} km/h</p>
        </div>
      </div>

      <div className="sol">
        <h3>Nascer e pôr do sol</h3>

        <div className="horarios-sol">
          <div className="horario nascer">
            <svg className="icone-sol" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 18h18" />
              <path d="M5 16a7 7 0 0 1 14 0" />
              <path d="M12 6v2 M6 7l2 2 M18 7l-2 2 M3 12h3 M18 12h3" />
            </svg>

            <div>
              <h4>Nascer do sol</h4>
              <p>{clima.nascer}</p>
            </div>
          </div>

          <div className="horario por-do-sol">
            <svg className="icone-sol" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 18h18" />
              <path d="M5 18a7 7 0 0 1 14 0" />
              <path d="M12 7v3 M5 11l2 2 M19 11l-2 2 M2 15h3 M19 15h3" />
            </svg>

            <div>
              <h4>Pôr do sol</h4>
              <p>{clima.por}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="coordenadas">
        <p>Latitude: {clima.latitude.toFixed(5)}</p>
        <p>Longitude: {clima.longitude.toFixed(5)}</p>
      </div>
    </>
  )
}

export default ClimaAtual
