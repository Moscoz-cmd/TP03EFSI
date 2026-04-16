import { useState } from 'react'
import './App.css'
import Formulario from './components/Formulario/Formulario.jsx'
import Listado from './components/Listado/Listado.jsx'

function App() {
  // useState con datos de prueba (estática) para renderizar el listado
  const [citas, setCitas] = useState([
    {
      mascota: 'Nina',
      propietario: 'Martin',
      fecha: '2021-08-05',
      hora: '08:20',
      sintomas: 'Le duele la pierna',
    },
    {
      mascota: 'Sifon',
      propietario: 'Flecha',
      fecha: '2023-08-05',
      hora: '09:24',
      sintomas: 'Duerme mucho',
    },
    {
      mascota: 'Floki',
      propietario: 'Ari',
      fecha: '2023-08-05',
      hora: '16:15',
      sintomas: 'No está comiendo',
    },
  ])

  return (
    <>
      <h1>ADMINISTRADOR DE PACIENTES</h1>
      <div className="container">
        <div className="row">
          <div className="one-half column">
            <Formulario />
          </div>
          <div className="one-half column">
            <Listado citas={citas} setCitas={setCitas} />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
