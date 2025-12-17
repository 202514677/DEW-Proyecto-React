export default function MovimientoRow({ m }) {
  return (
    <tr className={m.tipo === "ingreso" ? "fila-ingreso" : "fila-gasto"}>
      <td>{m.fecha}</td>
      <td className="col-tipo">{m.tipo}</td>
      <td>{m.categoria}</td>
      <td>{m.descripcion || "-"}</td>
      <td className="col-monto">
        {Number(m.monto).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </td>
    </tr>
  )
}
