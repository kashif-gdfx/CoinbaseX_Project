
import './App.css'
import { Routes, Route } from "react-router-dom";
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Services from './components/Services';
import Blog from './components/Blog';
import Contact from './components/Contact'

function App() {
 

  return (
    <>
     <Navbar/>
   <Routes>
    <Route path='/' element={<Hero/>}/>
     <Route path='/products' element={<Products/>}/>
    <Route path='/services' element={<Services/>} />
    <Route path='/blog' element={<Blog/>}/>
    <Route path='/contact' element={<Contact/>}/>
   </Routes>

    </>
  )
}

export default App
