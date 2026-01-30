import './App.css'
import Navbar from './components/Navbar/Navbar'
import Earbuds from './components/Products_categories/Earbuds'
import Watches from './components/Products_categories/Watches'
import Glasses from './components/Products_categories/Glasses'
import Card from './components/Card/Card'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Home from './components/Home/HomePage'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Route container fills remaining space */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/earbuds" element={<Earbuds />} />
          <Route path="/watches" element={<Watches />} />
          <Route path="/glasses" element={<Glasses />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App