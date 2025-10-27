import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router'
import Stopwatch from './Pages/Stopwatch'
function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes l>
        <Route path='/' element={<Stopwatch/>}>
          </Route>
          
          </Routes></BrowserRouter>
      
    </div>
  )
}

export default App
