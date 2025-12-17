import { useMemo, useState } from "react"

export default function NuevoMovimiento({ onAdd }) {
  const [tipo, setTipo] = useState("")
  const [monto, setMonto] = useState("")
  const [categoria, setCategoria] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [fecha, setFecha] = useState("")
  const [mensaje, setMensaje] = useState({ text: "", kind: "" })

  const categorias = useMemo(() => ([
    "Alimentación",
    "Transporte",
    "Vivienda",
    "Servicios",
    "Ocio",
    "Salud",
    "Ingresos varios",
  ]), [])

  function mostrarMensaje(text, kind) {
    setMensaje({ text, kind })
    window.clearTimeout(mostrarMensaje._t)
    mostrarMensaje._t = window.setTimeout(() => setMensaje({ text: "", kind: "" }), 2000)
  }

  function onSubmit(e) {
    e.preventDefault()

    const montoNum = Number(monto)
    if (!tipo || !categoria || !fecha || !(montoNum > 0)) {
      mostrarMensaje("Completa los campos obligatorios.", "error")
      return
    }

    const nuevo = {
      id: Date.now(),
      tipo,
      monto: montoNum,
      categoria,
      descripcion: (descripcion || "").trim(),
      fecha,
    }

    onAdd(nuevo)

    setTipo("")
    setMonto("")
    setCategoria("")
    setDescripcion("")
    setFecha("")
    mostrarMensaje("Movimiento guardado ✅", "ok")
  }

  return (
    <section id="view-nuevo" className="view active">
      <h2>Registrar nuevo movimiento</h2>

      <form id="form-movimiento" className="form" onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="tipo">Tipo</label>
          <select id="tipo" required value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="">Seleccione...</option>
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="monto">Monto (S/)</label>
          <input
            type="number"
            id="monto"
            min="0.01"
            step="0.01"
            required
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" required value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Seleccione...</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="descripcion">Descripción</label>
          <input
            type="text"
            id="descripcion"
            maxLength={100}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="fecha">Fecha</label>
          <input
            type="date"
            id="fecha"
            required
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primario">Guardar movimiento</button>
        <p
          id="mensaje-form"
          className={"mensaje " + (mensaje.kind === "ok" ? "mensaje-ok" : mensaje.kind === "error" ? "mensaje-error" : "")}
        >
          {mensaje.text}
        </p>
      </form>
    </section>
  )
}
