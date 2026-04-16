import './Listado.css'
import Cita from '../Cita/Cita.jsx'

export default function Listado({ citas }) {
  return (
    <>
      <h2>Administra tus citas</h2>
      <div className="lista-citas">
        {citas.map((cita, idx) => (
          <Cita key={idx} cita={cita} />
        ))}
      </div>
    </>
  )
}

