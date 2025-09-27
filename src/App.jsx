import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cart from './components/Cart/Cart'
import Counter from './components/Counter'
import NameForm from './components/NameForm'

function App() {
  return (
    <>
      <Cart title='CLASE DE REACT' description='Primer componente de la clase' />
      <NameForm />
      <Counter />
    </>
  )
}

export default App
