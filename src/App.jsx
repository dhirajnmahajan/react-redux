import React from 'react'

import './App.css'
import AddToDO from './components/addToDo'
import Todos from './components/Todos'

function App() {


  return (
    <>
      <h2> Todo </h2>
      <AddToDO />
      <Todos />

    </>
  )
}

export default App
