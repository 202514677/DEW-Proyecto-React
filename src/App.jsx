import { useEffect, useMemo, useState } from 'react'
import './estilo.css'
import Header from './componentes/Header'
import Dashboard from './componentes/Dashboard'
import NuevoMovimiento from './componentes/NuevoMovimiento'
import Historial from './componentes/Historial'
import Footer from './componentes/Footer'

const STORAGE_KEY = "movimientos_gastos_personales";

export default function App() {
  const [view, setView] = useState('dashboard')
  const [movimientos, setMovimientos] = useState([])

  // Cargar desde localStorage
  useEffect(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      setMovimientos(data ? JSON.parse(data) : [])
    } catch {
      setMovimientos([])
    }
  }, [])

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movimientos))
  }, [movimientos])

  const resumen = useMemo(() => {
    const ingresos = movimientos
      .filter(m => m.tipo === 'ingreso')
      .reduce((acc, m) => acc + Number(m.monto || 0), 0)

    const gastos = movimientos
      .filter(m => m.tipo === 'gasto')
      .reduce((acc, m) => acc + Number(m.monto || 0), 0)

    return {
      ingresos,
      gastos,
      saldo: ingresos - gastos,
    }
  }, [movimientos])

  const ultimos = useMemo(() => {
    return [...movimientos].sort((a, b) => b.id - a.id).slice(0, 5)
  }, [movimientos])

  function agregarMovimiento(nuevo) {
    setMovimientos(prev => [nuevo, ...prev].sort((a, b) => b.id - a.id))
    setView('dashboard')
  }

  return (
    <>
      <Header view={view} onChangeView={setView} />

      <main className="main-content">
        {view === 'dashboard' && (
          <Dashboard resumen={resumen} ultimos={ultimos} />
        )}

        {view === 'nuevo' && (
          <NuevoMovimiento onAdd={agregarMovimiento} />
        )}

        {view === 'historial' && (
          <Historial movimientos={movimientos} />
        )}
      </main>

      <Footer />
    </>
  )
}
