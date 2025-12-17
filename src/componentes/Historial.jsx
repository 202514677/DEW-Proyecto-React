import { useMemo, useState } from "react"
import MovimientoRow from "./MovimientoRow"

export default function Historial({ movimientos }) {
  const [filtroTipo, setFiltroTipo] = useState("todos")
  const [filtroCategoria, setFiltroCategoria] = useState("todas")

  const categorias = useMemo(() => ([
    "Alimentación",
    "Transporte",
    "Vivienda",
    "Servicios",
    "Ocio",
    "Salud",
    "Ingresos varios",
  ]), [])

  const lista = useMemo(() => {
    let out = [...movimientos]
    if (filtroTipo !== "todos") out = out.filter(m => m.tipo === filtroTipo)
    if (filtroCategoria !== "todas") out = out.filter(m => m.categoria === filtroCategoria)
    out.sort((a, b) => b.id - a.id)
    return out
  }, [movimientos, filtroTipo, filtroCategoria])

  return (
    <section id="view-historial" className="view active">
      <h2>Historial</h2>

      <div className="filtros">
        <label>
          Tipo:
          <select id="filtro-tipo" value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
            <option value="todos">Todos</option>
            <option value="ingreso">Ingresos</option>
            <option value="gasto">Gastos</option>
          </select>
        </label>

        <label>
          Categoría:
          <select id="filtro-categoria" value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
            <option value="todas">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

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
        <tbody id="tbody-historial">
          {lista.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: "center" }}>No hay movimientos para ese filtro</td></tr>
          ) : (
            lista.map(m => <MovimientoRow key={m.id} m={m} />)
          )}
        </tbody>
      </table>
    </section>
  )
}
