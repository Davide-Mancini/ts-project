import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import MyNavbar from './components/MyNavbar'
import FetchComponent from './components/FetchComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MyDetails from './components/MyDetails'
function App() {


  return (
    <>
    <BrowserRouter>
  <MyNavbar/>
  <Routes>
    <Route path='/dettaglio/:id' element={<MyDetails/>}/>
    
    <Route path='/' element={<FetchComponent/>}/>
  
  </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
