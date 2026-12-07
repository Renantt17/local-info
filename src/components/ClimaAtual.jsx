
function ClimaAtual({ clima }) {
  return (
    <>
      <div className="localizacao">
        <h3>{clima.cidade} - {clima.estado}</h3>
        <p>Condições meteorológicas atuais</p>
      </div>

      <div className="temperatura-principal">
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
            <div>
              <h4>Nascer do sol</h4>
              <p>{clima.nascer}</p>
            </div>
          </div>

          <div className="horario por-do-sol">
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
