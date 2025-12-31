import { useState } from 'react'
import './App.css'
import Test from '@/pages/test'

function App() {
  const [count, setCount] = useState(0)

  return (
    <section className="App">
      <Test />
    </section>
  )
}

export default App
