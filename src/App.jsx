import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './assets/compontes/Movies/Navbar'
import Home from './assets/pages/Home'
import Moves_details from './assets/pages/Moves_details'

function App() {  
  
  return (
    <div className='overflow-x-hidden'>
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<Moves_details />} />
        <Route path="*" element={
          <div>
            not found
          </div>
        } />
      </Routes>
    </Router>
    </div>

  
  )
}

export default App
