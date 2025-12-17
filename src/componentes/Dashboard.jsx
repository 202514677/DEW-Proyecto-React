import MovimientoRow from "./MovimientoRow"

export default function Dashboard({ resumen, ultimos }) {
  return (
    <section id="view-dashboard" className="view active">
      <h2>Resumen general</h2>

      <div className="cards">
        <div className="card card-ingresos">
          <h3>Ingresos</h3>
          <p id="total-ingresos">
            {"S/ " + resumen.ingresos.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="card card-gastos">
          <h3>Gastos</h3>
          <p id="total-gastos">
            {"S/ " + resumen.gastos.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="card card-saldo">
          <h3>Saldo</h3>
          <p id="saldo">
            {"S/ " + resumen.saldo.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <h3>Últimos movimientos</h3>
      <table className="tabla-movimientos">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Tipo</th>
            <th>Categoría</th>
            <th>Descripción</th>
            <th>Monto (S/)</th>
          </tr>
        </thead>
        <tbody id="tbody-ultimos">
          {ultimos.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: "center" }}>Sin movimientos</td></tr>
          ) : (
            ultimos.map(m => <MovimientoRow key={m.id} m={m} />)
          )}
        </tbody>
      </table>
    </section>
  )
}
