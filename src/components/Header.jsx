
function Header({ periodo }) {
  return (
    <header>
      <div className="container">
        <h1>Clima & Sol</h1>
        <p>Consulte as condições meteorológicas da sua região.</p>
        <div className="indicador-periodo">{periodo}</div>
      </div>
    </header>
  )
}

export default Header
