import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <>
      <h1>First Component</h1>
      <Fruit></Fruit>
      <Colors />
    </>
  )
}

function Fruit(){
  return (
    <>
    <h4>Apple</h4>
    </>
  )
}

function Colors(){
  return (
    <>
    <h4>Red Colors</h4>
    </>
  )
}

export default App
