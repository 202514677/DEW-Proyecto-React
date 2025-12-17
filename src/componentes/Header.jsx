function Header({ view, onChangeView }) {
  return (
    <header className="main-header">
      <h1>Control de Gastos Personales</h1>
      <nav className="main-nav">
        <button
          data-view="dashboard"
          className={"nav-btn " + (view === "dashboard" ? "active" : "")}
          onClick={() => onChangeView("dashboard")}
        >
          Dashboard
        </button>

        <button
          data-view="nuevo"
          className={"nav-btn " + (view === "nuevo" ? "active" : "")}
          onClick={() => onChangeView("nuevo")}
        >
          Nuevo movimiento
        </button>

        <button
          data-view="historial"
          className={"nav-btn " + (view === "historial" ? "active" : "")}
          onClick={() => onChangeView("historial")}
        >
          Historial
        </button>
      </nav>
    </header>
  )
}

export default Header
