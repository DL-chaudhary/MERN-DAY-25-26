
import About from '../Component/About'
import Contact from '../Component/Contact'
import Home from '../Component/Home'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
function App() {

  return (
<BrowserRouter>
<Routes>
  <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
        
      
</Routes>
</BrowserRouter>
  )
}

export default App
