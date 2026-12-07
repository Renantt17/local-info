
function Previsao({ dias }) {
  return (
    <div className="previsao">
      <h3>Previsão dos próximos 5 dias</h3>

      <div className="previsao-dias">
        {dias.map(dia => (
          <div className="dia-previsao" key={dia.data}>
            <h4>
              {new Date(dia.data + 'T12:00:00').toLocaleDateString('pt-BR', {
                weekday: 'long',
                day: '2-digit',
                month: '2-digit'
              })}
            </h4>

            <svg className="icone-dia" aria-hidden="true">
              <use href={`#icone-${dia.icone}`} />
            </svg>

            <p className="condicao-dia">{dia.descricao}</p>
            <p className="maxima">Máx. {dia.maxima} °C</p>
            <p className="minima">Mín. {dia.minima} °C</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Previsao
