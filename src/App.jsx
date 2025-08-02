import { useState } from 'react'

import './App.css'
import Navbar from './Folder/Navbar'
import Body from './Folder/Body'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
      <Navbar/>
      <Body/>
    </div>
  )
}

export default App
